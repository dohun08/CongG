export interface YearSection {
  year: 1 | 2 | 3;
  content: string[];
}

export function parseCommentary(commentary: string): {
  intro: string[];
  yearSections: YearSection[];
  conclusion: string[];
} {
  const lines = commentary.split('\n').filter(line => line.trim());
  
  const intro: string[] = [];
  const yearSections: YearSection[] = [];
  const conclusion: string[] = [];
  
  let currentSection: 'intro' | 'year1' | 'year2' | 'year3' | 'conclusion' = 'intro';
  let currentYearContent: string[] = [];
  
  for (const line of lines) {
    const trimmed = line.trim();
    
    // 년차 키워드 감지
    const has1Year = trimmed.includes('1년차') || trimmed.includes('첫 해') || trimmed.includes('첫해');
    const has2Year = trimmed.includes('2년차') || trimmed.includes('두 번째 해') || trimmed.includes('둘째 해');
    const has3Year = trimmed.includes('3년차') || trimmed.includes('세 번째 해') || trimmed.includes('셋째 해') || trimmed.includes('마지막 해');
    const hasConclusion = trimmed.includes('최종') || trimmed.includes('결과적') || trimmed.includes('종합');
    
    // 1년차 시작
    if (has1Year && currentSection === 'intro') {
      currentSection = 'year1';
      currentYearContent = [trimmed];
      continue;
    }
    
    // 2년차 시작
    if (has2Year && currentSection === 'year1') {
      yearSections.push({ year: 1, content: currentYearContent });
      currentSection = 'year2';
      currentYearContent = [trimmed];
      continue;
    }
    
    // 3년차 시작
    if (has3Year && (currentSection === 'year2' || currentSection === 'year1')) {
      // year1에서 바로 year3로 넘어가는 경우도 처리
      if (currentSection === 'year1') {
        yearSections.push({ year: 1, content: currentYearContent });
      } else if (currentSection === 'year2') {
        yearSections.push({ year: 2, content: currentYearContent });
      }
      currentSection = 'year3';
      currentYearContent = [trimmed];
      continue;
    }
    
    // 결론 시작
    if (hasConclusion && (currentSection === 'year3' || currentSection === 'year2' || currentSection === 'year1')) {
      // 현재 년차 섹션 저장
      if (currentSection === 'year1') {
        yearSections.push({ year: 1, content: currentYearContent });
      } else if (currentSection === 'year2') {
        yearSections.push({ year: 2, content: currentYearContent });
      } else if (currentSection === 'year3') {
        yearSections.push({ year: 3, content: currentYearContent });
      }
      currentSection = 'conclusion';
      conclusion.push(trimmed);
      continue;
    }
    
    // 현재 섹션에 추가
    if (currentSection === 'intro') {
      intro.push(trimmed);
    } else if (currentSection === 'year1' || currentSection === 'year2' || currentSection === 'year3') {
      currentYearContent.push(trimmed);
    } else if (currentSection === 'conclusion') {
      conclusion.push(trimmed);
    }
  }
  
  // 마지막 년차 섹션 저장
  if (currentSection === 'year1' && currentYearContent.length > 0) {
    yearSections.push({ year: 1, content: currentYearContent });
  } else if (currentSection === 'year2' && currentYearContent.length > 0) {
    yearSections.push({ year: 2, content: currentYearContent });
  } else if (currentSection === 'year3' && currentYearContent.length > 0) {
    yearSections.push({ year: 3, content: currentYearContent });
  }
  
  return { intro, yearSections, conclusion };
}
