package com.congg.company.infrastructure;

import java.io.ByteArrayInputStream;
import java.time.Duration;
import java.time.Instant;
import java.util.Collections;
import java.util.List;
import java.util.Locale;
import java.util.zip.ZipEntry;
import java.util.zip.ZipInputStream;
import javax.xml.parsers.DocumentBuilderFactory;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;
import org.w3c.dom.Document;
import org.w3c.dom.NodeList;

@Component
public class CorpCodeCache {

    private static final Logger log = LoggerFactory.getLogger(CorpCodeCache.class);
    private static final Duration TTL = Duration.ofHours(24);
    private static final int MAX_SEARCH_RESULTS = 20;

    private final DartClient dartClient;

    private volatile List<CorpEntry> cache = Collections.emptyList();
    private volatile Instant lastLoaded = Instant.EPOCH;

    public CorpCodeCache(DartClient dartClient) {
        this.dartClient = dartClient;
    }

    public List<CorpEntry> search(String keyword) {
        ensureLoaded();
        if (keyword == null || keyword.isBlank()) {
            return Collections.emptyList();
        }
        String lower = keyword.trim().toLowerCase(Locale.ROOT);
        List<CorpEntry> results = cache.stream()
                .filter(e -> e.corpName().toLowerCase(Locale.ROOT).contains(lower))
                .sorted((a, b) -> {
                    boolean aListed = a.stockCode() != null && !a.stockCode().isBlank();
                    boolean bListed = b.stockCode() != null && !b.stockCode().isBlank();
                    if (aListed != bListed) return aListed ? -1 : 1;
                    return a.corpName().compareTo(b.corpName());
                })
                .limit(MAX_SEARCH_RESULTS)
                .toList();
        log.info("CorpCodeCache.search('{}') — cache size={}, results={}", keyword, cache.size(), results.size());
        return results;
    }

    private synchronized void ensureLoaded() {
        if (!cache.isEmpty() && Instant.now().isBefore(lastLoaded.plus(TTL))) {
            log.debug("CorpCodeCache: already loaded ({} entries), skipping reload", cache.size());
            return;
        }
        log.info("CorpCodeCache.ensureLoaded(): cache is empty or stale, loading from DART...");
        try {
            byte[] zipBytes = dartClient.downloadCorpCodeZip();
            log.info("CorpCodeCache.ensureLoaded(): received {} bytes from DartClient", zipBytes != null ? zipBytes.length : 0);
            if (zipBytes == null || zipBytes.length == 0) {
                log.warn("DART corp code zip is empty — cache not loaded");
                return;
            }
            cache = parseZip(zipBytes);
            lastLoaded = Instant.now();
            log.info("CorpCodeCache loaded {} entries", cache.size());
        } catch (Exception e) {
            log.error("Failed to load DART corp code cache", e);
        }
    }

    private List<CorpEntry> parseZip(byte[] zipBytes) throws Exception {
        try (ZipInputStream zis = new ZipInputStream(new ByteArrayInputStream(zipBytes))) {
            ZipEntry entry;
            while ((entry = zis.getNextEntry()) != null) {
                if (entry.getName().equalsIgnoreCase("CORPCODE.xml")) {
                    byte[] xmlBytes = zis.readAllBytes();
                    return parseXml(xmlBytes);
                }
            }
        }
        log.warn("CORPCODE.xml not found inside DART zip");
        return Collections.emptyList();
    }

    private List<CorpEntry> parseXml(byte[] xmlBytes) throws Exception {
        Document doc = DocumentBuilderFactory.newInstance()
                .newDocumentBuilder()
                .parse(new ByteArrayInputStream(xmlBytes));
        doc.getDocumentElement().normalize();

        NodeList items = doc.getElementsByTagName("list");
        List<CorpEntry> result = new java.util.ArrayList<>(items.getLength());

        for (int i = 0; i < items.getLength(); i++) {
            org.w3c.dom.Node node = items.item(i);
            if (node.getNodeType() != org.w3c.dom.Node.ELEMENT_NODE) continue;
            org.w3c.dom.Element el = (org.w3c.dom.Element) node;
            String corpCode  = textOf(el, "corp_code");
            String corpName  = textOf(el, "corp_name");
            String stockCode = textOf(el, "stock_code");
            if (corpCode != null && !corpCode.isBlank() && corpName != null && !corpName.isBlank()) {
                result.add(new CorpEntry(corpCode.trim(), corpName.trim(),
                        stockCode == null ? "" : stockCode.trim()));
            }
        }
        return Collections.unmodifiableList(result);
    }

    private String textOf(org.w3c.dom.Element el, String tagName) {
        NodeList nodes = el.getElementsByTagName(tagName);
        if (nodes.getLength() == 0) return null;
        return nodes.item(0).getTextContent();
    }

    public record CorpEntry(String corpCode, String corpName, String stockCode) {}
}
