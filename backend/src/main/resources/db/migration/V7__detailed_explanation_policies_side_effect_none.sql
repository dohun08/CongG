-- side_effect_type = 'NONE' 인 정책 중 detailed_explanation 이 비어 있던 행 보강

UPDATE policy
SET detailed_explanation = '2년차 사업 다각화는 기존 주력 외에 새로운 사업·제품·판로를 더해 수익원을 여럿 만드는 전략입니다. 한 축이 흔들려도 다른 축이 매출을 받쳐 주어 리스크가 분산됩니다. 다만 역량과 자금이 쪼개지면 핵심 사업 집중도가 떨어질 수 있어, 무엇을 먼저 키울지 우선순위를 정하고 단계적으로 확장하는 것이 좋습니다.'
WHERE name = '사업 다각화' AND year = 2 AND side_effect_type = 'NONE';

UPDATE policy
SET detailed_explanation = '3년차 구조조정은 수익성이 낮은 사업과 조직을 정리하고 핵심에만 자원을 몰아 이자를 갚을 여력을 키우는 선택입니다. 정리 과정에서 일시적 비용이나 조직 충격은 있을 수 있지만, 불필요한 고정비를 줄여 이자보상능력을 높이는 데 초점이 맞춰져 있습니다. 마지막 해에 체질을 바꾸려는 기업에 적합한, 비용 절감 중심의 결단입니다.'
WHERE name = '구조조정' AND year = 3 AND side_effect_type = 'NONE';

UPDATE policy
SET detailed_explanation = '3년차 사업 다각화는 매출과 현금흐름이 여러 축으로 나뉘어 한 가지 악재에 덜 흔들리도록 만드는 전략입니다. 신사업·신규 거래처를 통해 성장 여지를 남기면서도, 과도한 확장은 관리 비용을 키울 수 있어 실행 범위를 조절하는 것이 좋습니다. 위험을 분산하며 수익원을 넓히되, 핵심 경쟁력을 잃지 않도록 균형을 잡는 선택입니다.'
WHERE name = '사업 다각화' AND year = 3 AND side_effect_type = 'NONE';

UPDATE policy
SET detailed_explanation = '3년차 해외시장 진출은 국내 시장의 한계를 넘어 해외 고객과 매출을 늘리는 선택입니다. 환율·규제·물류 등 변수는 있지만, 성공 시 추가 매출로 성장 기회를 넓힐 수 있습니다. 현지 파트너와 제품·서비스 적합성을 점검하고, 단계적으로 투자 규모를 키우는 것이 리스크 관리에 도움이 됩니다.'
WHERE name = '해외시장 진출' AND year = 3 AND side_effect_type = 'NONE';

UPDATE policy
SET detailed_explanation = '3년차 브랜드 투자는 신뢰·이미지·고객 경험을 높여 가격·재방문·추천을 통해 매출을 끌어올리는 전략입니다. 효과는 중장기에 드러나는 경우가 많으며, 일관된 메시지와 품질 경험이 누적될 때 힘이 생깁니다. 단기 실적보다 고객 인지와 충성도를 쌓아 장기 매출로 연결하려는 선택입니다.'
WHERE name = '브랜드 투자' AND year = 3 AND side_effect_type = 'NONE';
