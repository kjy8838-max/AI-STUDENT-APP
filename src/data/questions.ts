import { QuizCategory, QuizQuestion } from '../types';

export interface CategoryMeta {
  id: QuizCategory;
  name: string;
  icon: string;
  color: string;
  bgColor: string;
  borderColor: string;
  description: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'finance',
    name: '경제 · 재테크',
    icon: 'Wallet',
    color: 'text-emerald-600 dark:text-emerald-400',
    bgColor: 'bg-emerald-50 dark:bg-emerald-950/40',
    borderColor: 'border-emerald-200 dark:border-emerald-800',
    description: '청년 금융, 적금, 연말정산, 신용점수, 투자 기본기',
  },
  {
    id: 'career',
    name: '취업 · 직장 · 노동법',
    icon: 'Briefcase',
    color: 'text-blue-600 dark:text-blue-400',
    bgColor: 'bg-blue-50 dark:bg-blue-950/40',
    borderColor: 'border-blue-200 dark:border-blue-800',
    description: '주휴수당, 근로계약서, 비즈니스 매너, 칼퇴 상식',
  },
  {
    id: 'living',
    name: '자취 · 부동산 · 독립',
    icon: 'Home',
    color: 'text-amber-600 dark:text-amber-400',
    bgColor: 'bg-amber-50 dark:bg-amber-950/40',
    borderColor: 'border-amber-200 dark:border-amber-800',
    description: '전세사기 예방, 등기부등본, 분리수거, 자취 꿀팁',
  },
  {
    id: 'trend',
    name: '트렌드 · 신조어 · 밈',
    icon: 'Sparkles',
    color: 'text-violet-600 dark:text-violet-400',
    bgColor: 'bg-violet-50 dark:bg-violet-950/40',
    borderColor: 'border-violet-200 dark:border-violet-800',
    description: '요즘 핫한 신조어, 밈, 도파민, 팝컬처 트렌드',
  },
  {
    id: 'society',
    name: '시사 · 사회 · 상식',
    icon: 'Globe',
    color: 'text-rose-600 dark:text-rose-400',
    bgColor: 'bg-rose-50 dark:bg-rose-950/40',
    borderColor: 'border-rose-200 dark:border-rose-800',
    description: '정치·선거, 법률 기본권, 청년 정책, 환경 이슈',
  },
  {
    id: 'culture',
    name: '문해력 · IT · 교양',
    icon: 'BookOpen',
    color: 'text-cyan-600 dark:text-cyan-400',
    bgColor: 'bg-cyan-50 dark:bg-cyan-950/40',
    borderColor: 'border-cyan-200 dark:border-cyan-800',
    description: '헷갈리는 순우리말/한자어, 생성형 AI, 반도체 상식',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // ================= 1. 경제 · 재테크 =================
  {
    id: 'fin_01',
    category: 'finance',
    question: '만 19~34세 청년의 자산 형성을 지원하며, 5년간 매달 최대 70만 원을 납입하면 정부 기여금과 이자 비과세 혜택이 주어지는 대표적인 정부 적금 상품은?',
    options: ['청년도약계좌', '청년희망펀드', '내일배움적금', '청년내일저축통장'],
    correctIndex: 0,
    explanation: '청년도약계좌는 만 19~34세 청년을 대상으로 5년 동안 매월 최대 70만원 한도 내에서 자유롭게 납입하여 최대 5,000만원 안팎의 목돈을 마련하도록 돕는 정부 정책금융 상품입니다.',
    tip20s: '중도해지 시 감면 혜택이 축소될 수 있으니 무리하게 70만원 풀납입하기보다는 매달 안정적으로 유지 가능한 금액(예: 30~50만원)으로 시작하는 것이 유리합니다.',
    difficulty: 'easy',
  },
  {
    id: 'fin_02',
    category: 'finance',
    question: '연말정산 소득공제율에서 신용카드와 체크카드(직불카드)의 공제율 조합으로 올바른 것은?',
    options: [
      '신용카드 15% / 체크카드 30%',
      '신용카드 30% / 체크카드 15%',
      '신용카드 20% / 체크카드 20%',
      '신용카드 10% / 체크카드 40%',
    ],
    correctIndex: 0,
    explanation: '체크카드(및 현금영수증)의 소득공제율은 30%로, 신용카드 공제율(15%)의 2배입니다. 총급여의 25%까지는 포인트 혜택이 좋은 신용카드를 쓰고, 초과분부터는 체크카드를 쓰는 것이 절세 황금 공식입니다.',
    tip20s: '사회초년생 팁: 1년 총급여의 25% 채우기 전까지는 신용카드 혜택을 누리고, 그 이후로는 체크카드나 현금영수증을 집중 사용하는 것이 가장 현명합니다.',
    difficulty: 'medium',
  },
  {
    id: 'fin_03',
    category: 'finance',
    question: '주식, 채권, 펀드, ELS 등 다양한 금융상품을 한 계좌에서 굴리고, 발생한 수익에 대해 일정 한도까지 비과세 혜택을 주는 계좌는?',
    options: ['ISA (개인종합자산관리계좌)', 'CMA (종합자산관리계좌)', 'IRP (개인형퇴직연금)', '청약통장'],
    correctIndex: 0,
    explanation: 'ISA(Individual Savings Account)는 한 계좌에서 다양한 상품을 운용하며 손익 통산 및 비과세(일반형 200만원, 서민형 400만원 한도, 초과분 9.9% 분리과세) 혜택을 받는 필수 재테크 계좌입니다.',
    tip20s: '국내 주식이나 해외 ETF에 투자할 때 ISA 중개형 계좌를 활용하면 배당소득세(15.4%)를 크게 아낄 수 있어 20대 투자자들의 필수 계좌로 꼽힙니다.',
    difficulty: 'medium',
  },
  {
    id: 'fin_04',
    category: 'finance',
    question: '개인의 신용점수를 건강하게 관리하기 위한 방법으로 옳지 않은 것은?',
    options: [
      '신용카드 한도의 90% 이상을 매달 꽉 채워 쓴다.',
      '소액이라도 통신비나 공과금을 연체하지 않는다.',
      '체크카드를 월 30만 원 이상씩 6개월 이상 꾸준히 사용한다.',
      '1금융권 대출을 먼저 알아보고 성실히 상환한다.',
    ],
    correctIndex: 0,
    explanation: '신용카드 한도를 꽉 채워 쓰는 것은 신용평가사에서 자금 사정이 어려운 것으로 판단해 감점 요인이 될 수 있습니다. 신용카드 한도는 30~50% 이내로 유지하는 것이 좋습니다.',
    tip20s: '신용점수는 대출이 없을 때 체크카드 꾸준한 결제와 통신비/건강보험료 납부내역 KCB/NICE 제출만으로도 빠르게 900점 이상 올릴 수 있습니다.',
    difficulty: 'easy',
  },
  {
    id: 'fin_05',
    category: 'finance',
    question: '대출을 받을 때 차주의 연소득 대비 모든 대출의 연간 원리금 상환액 비율을 뜻하는 금융 규제 용어는?',
    options: ['DSR (총부채원리금상환비율)', 'DTI (총부채상환비율)', 'LTV (주택담보인정비율)', 'BIS (자기자본비율)'],
    correctIndex: 0,
    explanation: 'DSR(Debt Service Ratio)은 대출을 받는 사람의 모든 금융부채 원리금 부담을 연간 소득으로 나눈 비율입니다. 현재 시중은행 차주별 DSR 40% 규제가 적용됩니다.',
    tip20s: '학자금대출이나 마이너스통장 개설 시에도 DSR 한도에 잡힐 수 있으므로 사용하지 않는 마이너스 통장은 한도를 줄이거나 해지하는 것이 유리합니다.',
    difficulty: 'hard',
  },
  {
    id: 'fin_06',
    category: 'finance',
    question: '주식 시장에서 KOSPI 200이나 S&P 500 같은 특정 지수를 추종하며, 주식처럼 거래소에서 자유롭게 사고팔 수 있는 펀드는?',
    options: ['ETF (상장지수펀드)', 'REITs (부동산투자회사)', 'ELS (주가연계증권)', '채권형 펀드'],
    correctIndex: 0,
    explanation: 'ETF(Exchange Traded Fund)는 특정 지수의 성과를 추적하는 인덱스 펀드를 상장시켜 주식처럼 실시간으로 매매할 수 있게 만든 상품입니다.',
    tip20s: '개별 종목 투자가 두려운 20대 초보자라면 S&P 500이나 미국 배당 다우존스 같은 대표 지수 ETF를 모아가는 적립식 투자가 인기입니다.',
    difficulty: 'easy',
  },
  {
    id: 'fin_07',
    category: 'finance',
    question: '중앙은행(한국은행)이 기준금리를 인상할 때 일반적으로 나타나는 경제 현상으로 가장 거리가 먼 것은?',
    options: [
      '부동산 및 주식 등 자산 시장의 유동성이 급증하여 폭등한다.',
      '시중 은행의 대출 금리와 예적금 금리가 상승한다.',
      '기업과 가계의 대출 이자 부담이 커져 소비가 위축된다.',
      '통화 가치를 방어하고 치솟는 물가를 안정시키는 효과가 있다.',
    ],
    correctIndex: 0,
    explanation: '기준금리가 오르면 은행 이자가 매력적으로 변하고 대출 비용이 커지므로 시중 자금이 회수되어 자산 시장(주식, 부동산)은 일반적으로 하락하거나 조정받게 됩니다.',
    tip20s: '금리 인하기에는 성장주와 채권 ETF가, 금리 인상기에는 파킹통장이나 단기 예금이 상대적으로 매력적입니다.',
    difficulty: 'medium',
  },
  {
    id: 'fin_08',
    category: 'finance',
    question: '수시로 입출금이 가능하면서도 하루만 맡겨도 시중은행보다 높은 이자를 주는 증권사 및 인터넷은행의 통장은?',
    options: ['CMA / 파킹통장', '정기적금통장', '외화보통예금', '주택청약종합저축'],
    correctIndex: 0,
    explanation: 'CMA(종합자산관리계좌) 및 인터넷은행의 파킹통장은 하루만 돈을 넣어두어도 매일 이자가 계산되어 지급되는 비상금 보관용 필수 통장입니다.',
    tip20s: '월급을 받으면 생활비와 고정지출을 제하고 남은 잉여 자금은 일반 입출금 통장(이율 0.1%) 대신 파킹통장에 넣어두는 습관을 들이세요!',
    difficulty: 'easy',
  },

  // ================= 2. 취업 · 직장 · 노동법 =================
  {
    id: 'car_01',
    category: 'career',
    question: '근로기준법상 주 15시간 이상 근무하고 정해진 소정근로일을 개근한 근로자에게 유급휴일을 보장하기 위해 지급해야 하는 수당은?',
    options: ['주휴수당', '연장근로수당', '휴업수당', '야간근로수당'],
    correctIndex: 0,
    explanation: '근로기준법 제55조에 따라 1주일에 15시간 이상 일하기로 약정한 근로자가 약정한 근무일을 결근 없이 채우면 주 1회 이상의 유급휴일(주휴수당)을 반드시 지급해야 합니다. 아르바이트도 동일 적용됩니다.',
    tip20s: '알바를 구할 때 주 15시간 미만으로 쪼개기 계약을 하는 경우가 많으니, 시급 계산 시 주휴수당 포함 여부와 주당 근로시간을 꼭 확인하세요.',
    difficulty: 'easy',
  },
  {
    id: 'car_02',
    category: 'career',
    question: '회사 이메일 작성 시 다른 사람에게 메일 내용을 참고용으로 보내되, 수신자가 다른 수신자들의 메일 주소를 볼 수 없게 숨길 때 사용하는 기능은?',
    options: ['BCC (숨은 참조)', 'CC (참조)', 'FW (전달)', 'RE (회신)'],
    correctIndex: 0,
    explanation: 'BCC(Blind Carbon Copy, 숨은 참조)는 수신자 목록에 노출되지 않도록 비밀리에 메일을 전송할 때 사용하며, 여러 외부 고객에게 단체 메일을 보낼 때 개인정보 유출을 방지하기 위해 필수적입니다.',
    tip20s: '거래처 여러 곳에 동시에 제안서를 보낼 때 일반 CC로 넣으면 모든 고객사 이메일이 서로에게 노출되는 치명적 실수가 발생하니 꼭 숨은 참조(BCC)를 쓰세요!',
    difficulty: 'easy',
  },
  {
    id: 'car_03',
    category: 'career',
    question: '최저임금법상 1년 이상 근로계약을 체결하고 수습 기간(최대 3개월)을 둘 때 최저임금의 몇 %까지 감액 지급할 수 있을까요? (단, 단순 노무직종 제외)',
    options: ['90%', '80%', '70%', '100% (감액 절대 불가)'],
    correctIndex: 0,
    explanation: '1년 이상의 기간을 정하여 근로계약을 체결하고 수습을 시작한 지 3개월 이내인 경우 최저임금의 10%를 감액하여 90%까지 지급할 수 있습니다. 단, 편의점 알바, 패스트푸드 등 단순 노무직종은 감액이 불가합니다.',
    tip20s: '계약 기간이 1년 미만이거나 단순 노무직(음식배달, 주유, 청소, 편의점 판매 등)은 수습 기간이라도 100% 최저임금을 전액 받아야 합니다.',
    difficulty: 'medium',
  },
  {
    id: 'car_04',
    category: 'career',
    question: '스타트업과 IT 업계에서 자사 제품이 시장의 강력한 수요를 만족시키고 있음을 뜻하는 줄임말은?',
    options: ['PMF (Product-Market Fit)', 'MVP (Minimum Viable Product)', 'KPI (Key Performance Indicator)', 'IR (Investor Relations)'],
    correctIndex: 0,
    explanation: 'PMF(Product-Market Fit, 제품-시장 적합성)는 시장이 정말 원하는 제품을 만들어 고객들이 자발적으로 사용하고 추천하는 이상적인 단계를 의미합니다.',
    tip20s: '면접이나 인턴 지원 시 "고객의 페인포인트를 파악해 PMF를 찾는 과정에 기여하겠다"는 어휘를 자연스럽게 활용하면 직무 이해도가 높아 보입니다.',
    difficulty: 'medium',
  },
  {
    id: 'car_05',
    category: 'career',
    question: '우리나라 노동법상 상시 근로자 수 ‘5인 미만 사업장’에 원칙적으로 적용되지 않는 법적 규정은?',
    options: [
      '연장·야간·휴일근로 가산수당(1.5배) 및 부당해고 구제신청',
      '최저임금 지급 의무',
      '주휴수당 지급 의무',
      '근로계약서 서면 작성 및 교부 의무',
    ],
    correctIndex: 0,
    explanation: '5인 미만 사업장이라도 최저임금, 주휴수당, 근로계약서 작성, 해고예고 제도는 적용되지만, 연장·야간 1.5배 가산수당과 연차휴가, 노동위원회를 통한 부당해고 구제신청은 법적으로 강제되지 않습니다.',
    tip20s: '스타트업이나 소규모 카페/학원 등에 취업할 때 사업장의 상시 근로자 수가 5인 이상인지 미만인지 확인하는 것은 야근수당과 연차 유무에 직결됩니다.',
    difficulty: 'hard',
  },
  {
    id: 'car_06',
    category: 'career',
    question: '직장에서 동료나 상사와 사내 메신저(슬랙, 잔디, 카카오톡 등)로 소통할 때 가장 바람직한 매너는?',
    options: [
      '"대리님 계신가요?"만 보내고 상대방이 답장할 때까지 용건을 밝히지 않는다.',
      '인사와 함께 핵심 용건, 기한, 필요한 액션을 한 메시지에 명확히 담아 전송한다.',
      '모든 업무 요청은 무조건 퇴근 5분 전에 메신저로 던진다.',
      '중요한 파일은 확인 요청 멘트 없이 파일만 덩그러니 전송한다.',
    ],
    correctIndex: 1,
    explanation: '"계신가요?"만 남기는 행위는 상대방의 업무 흐름을 끊고 불안감을 줍니다. 인사와 함께 구체적인 용건, 목적, 마감 희망 시간을 1개의 완결된 문장으로 보내는 것이 비동기 커뮤니케이션의 정석입니다.',
    tip20s: '예시: "과장님 안녕하세요! 지난번 회의자료 초안 송부드립니다. 오늘 오후 4시까지 피드백 주시면 반영하여 최종본 완성하겠습니다."',
    difficulty: 'easy',
  },
  {
    id: 'car_07',
    category: 'career',
    question: '근로계약 체결 시 연장·야간근로 등 시간외 수당을 실제 근로시간과 상관없이 기본급에 미리 포함하여 고정 지급하는 임금 계약 제도는?',
    options: ['포괄임금제', '성과급제', '호봉제', '직무급제'],
    correctIndex: 0,
    explanation: '포괄임금제는 연장·야간근로 등 실제 일한 시간과 상관없이 매월 일정액의 수당을 지급하는 방식으로, 이른바 ‘공짜 야근’을 유발한다는 비판을 받아 정부 차원의 규제가 강화되고 있습니다.',
    tip20s: '계약서 서명 전 월 급여 구성 항목에 고정연장수당 몇 시간이 포함되어 있는지 확인해야 내 실제 시급이 얼마인지 제대로 파악할 수 있습니다.',
    difficulty: 'medium',
  },

  // ================= 3. 자취 · 부동산 · 독립 =================
  {
    id: 'liv_01',
    category: 'living',
    question: '원룸이나 빌라 전·월세 계약을 맺은 후, 집이 경매로 넘어갈 때 보증금을 다른 채권자보다 우선하여 돌려받기 위해 반드시 받아야 하는 두 가지는?',
    options: [
      '전입신고와 확정일자',
      '인감증명서와 재직증명서',
      '부동산 중개사 자격증 확인과 등기필증',
      '우체국 내용증명과 전세권 말소',
    ],
    correctIndex: 0,
    explanation: '주택임대차보호법상 주택의 인도(이사)와 \'전입신고\'를 마치면 대항력이 발생하고, 주민센터나 인터넷등기소에서 \'확정일자\'를 받으면 우선변제권이 생겨 보증금을 법적으로 지킬 수 있습니다.',
    tip20s: '이사 당일 짐을 풀기 전에 관할 주민센터에 방문하거나 정부24를 통해 전입신고와 확정일자를 당일에 즉시 처리하세요! 하루라도 늦추면 위험합니다.',
    difficulty: 'easy',
  },
  {
    id: 'liv_02',
    category: 'living',
    question: '부동산 등기부등본(등기사항전부증명서)에서 주택의 소유권(집주인이 누구인지)은 어느 구에서 확인할 수 있을까요?',
    options: ['갑구', '을구', '표제부', '병구'],
    correctIndex: 0,
    explanation: '등기부등본의 \'표제부\'는 건물의 위치와 면적, \'갑구\'는 소유권에 관한 사항(현재 소유자, 가압류 등), \'을구\'는 소유권 이외의 권리(근저당권, 전세권 등 빚)를 나타냅니다.',
    tip20s: '계약할 때 갑구의 명의자와 계약하러 온 임대인의 신분증이 일치하는지 확인하고, 을구에 적힌 근저당권(은행 대출) 총액을 반드시 계산하세요!',
    difficulty: 'medium',
  },
  {
    id: 'liv_03',
    category: 'living',
    question: '소위 ‘깡통전세’(집값이 전세보증금보다 낮아져 보증금을 떼일 위험이 큰 집)를 판별하는 일반적인 전세가율 기준은 매매가 대비 전세가 몇 % 이상일 때일까요?',
    options: ['80% 이상', '50% 이상', '30% 이상', '10% 이상'],
    correctIndex: 0,
    explanation: '전세가율(매매가 대비 전세보증금 비율)이 80%를 넘어가거나 대출금과 보증금을 합한 금액이 집값의 70~80%를 초과하면 깡통전세 위험군으로 분류됩니다.',
    tip20s: 'HUG(주택도시보증공사)의 전세보증금 반환보증보험 가입 가능 여부를 계약서 특약에 넣고, 보증가입이 거절될 경우 계약금을 즉시 전액 반환받는 조항을 작성하세요.',
    difficulty: 'easy',
  },
  {
    id: 'liv_04',
    category: 'living',
    question: '배달 피자를 먹고 난 후 기름과 양념이 묻어 얼룩진 종이 피자박스는 어떻게 분리수거해야 할까요?',
    options: [
      '일반쓰레기(종량제 봉투)로 배출한다.',
      '종이류 재활용 분리수거함에 그대로 버린다.',
      '비닐류로 배출한다.',
      '물로만 헹군 후 스티로폼 함에 버린다.',
    ],
    correctIndex: 0,
    explanation: '기름이나 음식물 자국이 묻은 종이상자는 재생지로 재활용할 수 없으므로 종량제 봉투에 담아 일반쓰레기로 배출해야 합니다. 얼룩이 없는 깨끗한 뚜껑 부위만 잘라냈다면 그 부분만 종이로 배출 가능합니다.',
    tip20s: '컵라면 용기(스티로폼에 붉은 국물 착색된 것), 영수증(감열지), 거울, 깨진 유리는 모두 재활용이 안 되며 일반쓰레기입니다!',
    difficulty: 'medium',
  },
  {
    id: 'liv_05',
    category: 'living',
    question: '겨울철 자취방을 비울 때 보일러 배관 동파를 방지하기 위한 가장 올바른 보일러 설정 방법은?',
    options: [
      '보일러를 완전히 끄지 않고 \'외출 모드\'나 15~18도 온도를 유지해둔다.',
      '가스비를 아끼기 위해 보일러 전원 코드를 뽑아둔다.',
      '온수를 60도 이상 최고 온도로 계속 켜둔다.',
      '보일러 실외기실 창문을 활짝 열어둔다.',
    ],
    correctIndex: 0,
    explanation: '보일러 전원을 아예 끄면 영하의 한파에 배관 속 물이 얼어 터지는 동파 사고가 발생합니다. 외출 시에는 외출 모드로 두거나 온도를 낮춰 순환펌프가 작동하도록 해야 합니다.',
    tip20s: '혹한기에는 수돗물을 아주 가늘게 졸졸졸 흐르도록 틀어놓으면 배관 동파를 99% 예방할 수 있습니다.',
    difficulty: 'easy',
  },
  {
    id: 'liv_06',
    category: 'living',
    question: '임대차 계약 시 집주인이 바뀌더라도 새로운 집주인에게 기존 계약 기간과 보증금을 그대로 주장할 수 있는 권리를 무엇이라 할까요?',
    options: ['대항력', '유치권', '질권', '환매권'],
    correctIndex: 0,
    explanation: '주택임대차보호법상 주택의 인도와 주민등록(전입신고)을 마치면 그다음 날 0시부터 대항력이 발생하며, 소유자가 변경되더라도 임차인의 권리를 주장할 수 있습니다.',
    tip20s: '대항력은 전입신고 당일이 아닌 "다음 날 0시"에 발생하므로, 악덕 집주인이 당일 대출을 받는 것을 막기 위해 "익일 대출 금지" 특약을 적는 것이 안전합니다.',
    difficulty: 'medium',
  },

  // ================= 4. 트렌드 · 신조어 · 문화 =================
  {
    id: 'tre_01',
    category: 'trend',
    question: '자신이 지향하거나 되고 싶어 하는 미적 스타일이나 이미지, 분위기를 뜻하는 요즘 20대의 대표적인 신조어는?',
    options: ['추구미', '갓생', '디깅', '분위기깡패'],
    correctIndex: 0,
    explanation: '\'추구미\'는 \'추구하다\'와 \'아름다울 미(美)\'의 합성어로, 본인이 동경하고 닮고 싶어 하는 패션, 분위기, 라이프스타일 지향점을 뜻합니다.',
    tip20s: '자신의 퍼스널 컬러나 패션 스타일을 탐색할 때 "내 추구미는 미니멀 시크야"처럼 취향을 표현하는 유행어로 자주 쓰입니다.',
    difficulty: 'easy',
  },
  {
    id: 'tre_02',
    category: 'trend',
    question: '아이돌 장원영의 초긍정적 사고방식에서 유래하여 어떤 위기나 난관이 닥쳐도 "오히려 좋아! 완전 럭키비키잖아"로 전환하는 긍정 마인드셋을 무엇이라 할까요?',
    options: ['원영적 사고', '희망 회로', '행복 바이러스', '무한 긍정론'],
    correctIndex: 0,
    explanation: '\'원영적 사고(Won-young-ism)\'는 상황을 단순히 정신승리하는 데 그치지 않고, 뜻밖의 일도 궁극적으로 나에게 가장 좋은 일로 해석하는 20대 인기 밈이자 멘탈 관리법입니다.',
    tip20s: '취업 서류 탈락했을 때: "내가 더 큰 대기업이나 찰떡같은 좋은 회사 가려고 이번에 떨어진 거잖아? 완전 럭키비키잔앙~"',
    difficulty: 'easy',
  },
  {
    id: 'tre_03',
    category: 'trend',
    question: '디지털 숏폼 영상 과다 소비에 지친 20대를 중심으로, 책을 읽고 종이책 사진을 찍어 공유하는 등 독서를 멋지고 힙한 문화로 즐기는 현상을 가리키는 말은?',
    options: ['텍스트힙 (Text Hip)', '북케이션', '디지털 디톡스', '슬로우리딩'],
    correctIndex: 0,
    explanation: '\'텍스트힙(Text Hip)\'은 글자(Text)와 멋지다는 뜻의 힙(Hip)이 합쳐진 단어로, 활자 매체와 독서를 통해 나만의 고유한 지적 취향을 과시하고 힐링하는 2030 트렌드입니다.',
    tip20s: '지하철에서 스마트폰 대신 시집이나 산문집을 읽는 모습을 인증하거나 북클럽에 참여하는 문화가 텍스트힙의 대표적 사례입니다.',
    difficulty: 'easy',
  },
  {
    id: 'tre_04',
    category: 'trend',
    question: '쾌락 호르몬을 과도하게 자극하는 숏폼, 자극적 음식, 게임 등을 의도적으로 차단하여 뇌의 보상회로를 리셋하려는 트렌드는?',
    options: ['도파민 디톡스', '세로토닌 루틴', '아드레날린 다이어트', '코르티솔 챌린지'],
    correctIndex: 0,
    explanation: '도파민 디톡스(Dopamine Detox)는 뇌를 과자극하는 알고리즘 영상, SNS, 게임 등을 일정 기간 끊고 산책, 명상, 독서 등 잔잔한 활동으로 뇌의 집중력과 평온을 되찾는 활동입니다.',
    tip20s: '스마트폰 사용 시간(스크린 타임)을 줄이고 흑백 화면 모드로 전환해두면 폰 중독을 크게 완화할 수 있습니다.',
    difficulty: 'medium',
  },
  {
    id: 'tre_05',
    category: 'trend',
    question: '생성형 AI 기술을 악용하여 특정 인물의 얼굴이나 음성을 정교하게 합성하여 조작한 가짜 영상이나 음성물을 뜻하는 용어는?',
    options: ['딥페이크 (Deepfake)', '다크웹 (Dark Web)', '랜섬웨어 (Ransomware)', '피싱 (Phishing)'],
    correctIndex: 0,
    explanation: '딥페이크는 딥러닝(Deep learning)과 가짜(Fake)의 합성어로, 최근 허위 영상물 제작 및 배포에 대한 성폭력처벌법 등 법적 처벌 수위가 대폭 강화되었습니다.',
    tip20s: '지인의 목소리로 돈을 빌려달라는 전화를 받거나 의심스러운 영상 통화가 오면 반드시 다른 메신저나 직통 유선전화로 본인 확인을 거쳐야 합니다.',
    difficulty: 'easy',
  },
  {
    id: 'tre_06',
    category: 'trend',
    question: '한 분야에 깊게 파고들어 열정적으로 탐색하고 소비하는 20대의 취향 중심 소비 행위를 일컫는 말은?',
    options: ['디깅 (Digging) 소비', '플렉스 (Flex) 소비', '얌체 소비', '보복 소비'],
    correctIndex: 0,
    explanation: '디깅(Digging)은 음악, 패션, 러닝, 애니메이션 등 자기가 좋아하는 분야를 깊숙이 파고들어 전문성과 즐거움을 추구하는 20대의 취향 탐닉 트렌드입니다.',
    tip20s: '이러한 디깅 경험은 단순한 취미를 넘어 자기소개서에서 \'한 분야에 깊게 몰입해 성과를 낸 경험\'으로 훌륭한 스펙이 되기도 합니다.',
    difficulty: 'medium',
  },

  // ================= 5. 시사 · 사회 · 상식 =================
  {
    id: 'soc_01',
    category: 'society',
    question: '대한민국 공직선거법상 대통령 선거 및 국회의원 선거에 투표할 수 있는 선거권 연령 기준은 만 몇 세 이상일까요?',
    options: ['만 18세 이상', '만 19세 이상', '만 20세 이상', '만 17세 이상'],
    correctIndex: 0,
    explanation: '대한민국 선거권 연령은 2020년 공직선거법 개정에 따라 만 19세에서 만 18세 이상으로 하향 조정되었습니다. 따라서 선거일 기준 만 18세가 되면 누구나 투표에 참여할 수 있습니다.',
    tip20s: '선거 당일 투표가 어렵다면 주소지와 상관없이 전국 어느 사전투표소에서나 신분증만 들고 사전투표를 할 수 있습니다!',
    difficulty: 'easy',
  },
  {
    id: 'soc_02',
    category: 'society',
    question: '대한민국 헌법 제33조 제1항에 규정된 근로자의 권리인 \'노동 3권\'에 해당하지 않는 것은?',
    options: ['파업보장권', '단결권', '단체교섭권', '단체행동권'],
    correctIndex: 0,
    explanation: '헌법상 노동 3권은 노동조합을 결성할 수 있는 \'단결권\', 사용자와 교섭할 수 있는 \'단체교섭권\', 파업 등 쟁의행위를 할 수 있는 \'단체행동권\'의 3가지입니다.',
    tip20s: '노동 3권은 근로자가 고용주와 대등한 위치에서 임금 및 근로조건을 협상할 수 있도록 헌법이 부여한 기본권입니다.',
    difficulty: 'medium',
  },
  {
    id: 'soc_03',
    category: 'society',
    question: '기업의 지속 가능한 발전을 평가하기 위한 비재무적 핵심 요소로 꼽히는 \'ESG 경영\'의 영단어 조합은?',
    options: [
      'Environmental, Social, Governance (친환경, 사회적 책임, 지배구조)',
      'Economic, Safety, Global (경제, 안전, 세계화)',
      'Efficiency, Security, Growth (효율성, 보안, 성장)',
      'Equality, Standard, Green (평등, 표준, 녹색)',
    ],
    correctIndex: 0,
    explanation: 'ESG는 친환경(Environment), 사회적 책임(Social), 투명한 지배구조(Governance)를 뜻하며, 최근 채용 면접과 기업 평가에서 가장 뜨거운 화두입니다.',
    tip20s: '대기업이나 공기업 취업 준비 시 희망 기업의 지속가능경영보고서를 열람해 ESG 실천 사례를 자소서에 녹여내면 경쟁력이 올라갑니다.',
    difficulty: 'easy',
  },
  {
    id: 'soc_04',
    category: 'society',
    question: '청년들의 주거비 부담을 덜어주기 위해 부모와 별도로 거주하는 무주택 청년(만 19~34세)에게 월 최대 20만 원씩 최대 12~24개월간 지원하는 정부 사업은?',
    options: ['청년월세 특별지원', '청년 주택바우처', '행복주택 지원금', '청년 디딤돌 장학금'],
    correctIndex: 0,
    explanation: '국토교통부의 \'청년월세 특별지원\' 사업은 소득 및 자산 기준을 충족하는 무주택 독립 청년에게 실제 납부하는 월세를 월 최대 20만원까지 현금으로 지원해주는 제도입니다.',
    tip20s: '복지로(bokjiro.go.kr) 사이트의 모의계산기를 이용하면 내가 청년월세 특별지원 대상인지 1분 만에 확인할 수 있습니다.',
    difficulty: 'medium',
  },
  {
    id: 'soc_05',
    category: 'society',
    question: '일상생활에서 발생하는 법률 문제에 대해 경제적 어려움으로 변호사를 선임하기 힘든 국민이나 청년에게 무료 법률 상담을 지원하는 공공기관은?',
    options: ['대한법률구조공단', '소비자보호원', '국민권익위원회', '법원행정처'],
    correctIndex: 0,
    explanation: '대한법률구조공단(국번없이 132)은 임금체불, 전세사기, 층간소음, 사기 피해 등 법률적 도움이 절실한 국민에게 무료 상담과 소송 대리를 지원합니다.',
    tip20s: '임금체불이나 보증금 미반환으로 곤란할 때 혼자 끙끙 앓지 말고 132 전화상담이나 가까운 법률구조공단 지부를 예약하세요.',
    difficulty: 'easy',
  },

  // ================= 6. 문해력 · IT · 교양 =================
  {
    id: 'cul_01',
    category: 'culture',
    question: '다음 중 날짜를 가리키는 순우리말 순서로 올바른 것은? (1일, 2일, 3일, 4일)',
    options: [
      '하루 - 이틀 - 사흘 - 나흘',
      '하루 - 이틀 - 나흘 - 사흘',
      '하루 - 그믐 - 사흘 - 나흘',
      '하루 - 이틀 - 닷새 - 사흘',
    ],
    correctIndex: 0,
    explanation: '\'사흘\'은 3일째 되는 날 또는 3일 동안을 뜻하며, \'나흘\'은 4일째 되는 날을 뜻합니다. 사흘을 4일로 오해하는 문해력 이슈가 자주 화제가 됩니다.',
    tip20s: '1일=하루, 2일=이틀, 3일=사흘, 4일=나흘, 5일=닷새, 6일=엿새, 7일=이레, 8일=여드레, 9일=아흐레, 10일=열흘입니다.',
    difficulty: 'easy',
  },
  {
    id: 'cul_02',
    category: 'culture',
    question: '"이번 일에 대해 심심(甚深)한 사과의 말씀을 드립니다."에서 \'심심한\'의 올바른 뜻은?',
    options: [
      '마음의 표현 정도가 매우 깊고 간절하다.',
      '하는 일이 없어 지루하고 따분하다.',
      '음식의 맛이 싱겁고 슴슴하다.',
      '형식적으로 가볍게 넘어가다.',
    ],
    correctIndex: 0,
    explanation: '한자 \'甚深(심심)\'은 \'심할 심\'과 \'깊을 심\'을 써서 "마음의 표현 정도가 매우 깊고 간절함"을 뜻합니다. "심심한 위로", "심심한 감사"로도 쓰입니다.',
    tip20s: '비즈니스 사과문이나 공식 입장문에서 단골로 등장하는 고급 어휘이니 지루하다는 뜻과 혼동하지 않도록 주의하세요!',
    difficulty: 'easy',
  },
  {
    id: 'cul_03',
    category: 'culture',
    question: '반도체 산업에서 자체 생산 설비(공장) 없이 오직 반도체 회로 설계만을 전문으로 하는 기업을 무엇이라 부를까요?',
    options: ['팹리스 (Fabless)', '파운드리 (Foundry)', 'OSAT (후공정)', 'IDM (종합반도체)'],
    correctIndex: 0,
    explanation: '팹리스(Fabless)는 제조공장(Fab)이 없다는 뜻으로 엔비디아, 퀄컴처럼 설계에 집중하며, 이들의 주문을 받아 위탁생산해주는 곳을 파운드리(TSMC 등)라고 부릅니다.',
    tip20s: '삼성전자는 설계와 생산을 모두 하는 종합반도체기업(IDM)이면서 파운드리 사업도 병행하고 있습니다. IT/시사 면접 단골 질문입니다!',
    difficulty: 'medium',
  },
  {
    id: 'cul_04',
    category: 'culture',
    question: '대한민국 20대(만 20세 이상) 청년이라면 누구나 2년에 한 번씩 무료로 받을 수 있는 국가 지원 건강 프로그램은?',
    options: ['국가일반건강검진', '종합암검진', '유전자 정밀검사', '스트레스 뇌파검사'],
    correctIndex: 0,
    explanation: '국민건강보험공단에서는 20대 청년의 만성질환 조기 발견을 위해 출생연도 끝자리(짝수/홀수 해)에 맞춰 2년마다 무료 일반건강검진(신체계측, 혈액검사, 흉부X선 등)을 제공합니다.',
    tip20s: '검진 대상 연도에 지정 병원을 방문하면 본인부담금 0원으로 피검사와 엑스레이를 받을 수 있으니 연말에 밀리기 전에 미리 받으세요!',
    difficulty: 'easy',
  },
  {
    id: 'cul_05',
    category: 'culture',
    question: '보고서나 업무 메일에서 "금일(今日)"이 가리키는 날짜는 언제일까요?',
    options: ['오늘', '금요일', '내일', '이번 주말'],
    correctIndex: 0,
    explanation: '금일(今日)은 이제 금(今)과 날 일(日) 자로 \'오늘\'을 뜻하는 한자어입니다. 명일(明日)은 내일, 작일(昨日)은 어제를 의미합니다.',
    tip20s: '금일을 금요일로 오해하여 업무 마감 시한을 놓치는 신입사원 실수가 잦습니다. "금일 18시"는 "오늘 오후 6시"를 의미합니다!',
    difficulty: 'easy',
  },
  {
    id: 'cul_06',
    category: 'culture',
    question: '3·1 운동의 정신을 계승하여 1919년 4월 중국 상하이에서 수립된 대한민국 최초의 민주공화제 정부는?',
    options: ['대한민국 임시정부', '조선건국준비위원회', '대한제국', '신민회'],
    correctIndex: 0,
    explanation: '대한민국 헌법 전문에도 명시되어 있듯이, 대한민국은 3·1 운동으로 건립된 대한민국 임시정부의 법통을 계승하고 있습니다.',
    tip20s: '대한민국 임시정부는 군주제를 폐지하고 주권이 국민에게 있는 \'민주공화국\' 체제를 최초로 채택했습니다.',
    difficulty: 'easy',
  },

  // 추가 심화 문제들 (각 카테고리 풍성화)
  {
    id: 'fin_09',
    category: 'finance',
    question: '주식 시장에서 기업이 이익의 일부를 주주들에게 현금 등으로 나누어 주는 것을 무엇이라 할까요?',
    options: ['배당금 (Dividend)', '공모가', '액면가', '유상증자'],
    correctIndex: 0,
    explanation: '배당금은 회사가 벌어들인 순이익 중 일부를 주식을 보유한 주주들에게 지분에 따라 배분하는 것입니다. 배당락일 전에 주식을 매수해야 받을 수 있습니다.',
    tip20s: '미국 배당성장주(SCHD 등)나 분기배당주를 모아가면 제2의 월급처럼 배당금 재투자 복리 효과를 누릴 수 있어 20대에게 큰 인기입니다.',
    difficulty: 'easy',
  },
  {
    id: 'car_08',
    category: 'career',
    question: '입사 후 계속 근로기간이 1년 미만인 근로자의 경우, 1개월 개근 시 몇 일의 유급휴가(연차)가 발생할까요?',
    options: ['1일', '1.5일', '2일', '0일 (1년 지나야 발생)'],
    correctIndex: 0,
    explanation: '근로기준법 제60조에 따라 입사 1년 미만 근로자는 매월 개근 시 1일씩 총 11일의 유급휴가가 발생합니다. 1년을 채우면 다음 해 15일이 부여됩니다.',
    tip20s: '신입사원이라도 매달 한 달을 꽉 채워 결근 없이 일하면 다음 달에 당당히 1일의 유급 연차를 사용할 수 있습니다!',
    difficulty: 'medium',
  },
  {
    id: 'liv_07',
    category: 'living',
    question: '전세 계약 만료 시 집주인이 보증금을 돌려주지 않을 때, 이사를 나가더라도 대항력과 우선변제권을 법적으로 유지하기 위해 법원에 신청하는 제도는?',
    options: ['임차권등기명령', '지급명령', '공탁 제도', '가압류 신청'],
    correctIndex: 0,
    explanation: '임차권등기명령은 계약이 종료되었음에도 보증금을 돌려받지 못했을 때, 법원에 신청하여 등기부에 임차권 사실을 등재한 뒤 이사를 가도 대항력을 잃지 않게 해주는 강력한 보호 장치입니다.',
    tip20s: '보증금을 못 받은 채 무작정 다른 집으로 전입신고를 옮겨버리면 기존 집의 우선변제권이 소멸되므로, 반드시 임차권등기명령 완료 후 주소를 옮겨야 합니다.',
    difficulty: 'hard',
  },
  {
    id: 'tre_07',
    category: 'trend',
    question: '하루하루를 허투루 보내지 않고 운동, 독서, 자격증 공부 등 규칙적이고 생산적인 루틴을 실천하며 살아가는 라이프스타일을 뜻하는 신조어는?',
    options: ['갓생 (God+生)', '미라클모닝', '워라밸', '욜로 (YOLO)'],
    correctIndex: 0,
    explanation: '\'갓생\'은 God(신)과 인생(人生)의 합성어로, 남과의 거창한 비교가 아닌 스스로 정한 소소한 일상 루틴을 성실히 지켜내는 20대의 자아실현 문화입니다.',
    tip20s: '너무 완벽하려다 번아웃 오지 않도록, "하루 물 2L 마시기", "아침 이불 개기" 같은 사소한 성취부터 체크해 나가는 것이 갓생의 비결입니다.',
    difficulty: 'easy',
  },
  {
    id: 'soc_06',
    category: 'society',
    question: '온라인 중고거래(당근마켓, 중고나라 등)에서 사기 피해를 예방하기 위해 경찰청에서 제공하는 사기 피해 신고 이력 조회 시스템의 이름은?',
    options: ['사이버캅 (The Cheat / 경찰청 사이버수사국)', '민원24', '홈택스', 'K-클린'],
    correctIndex: 0,
    explanation: '경찰청 사이버안전지킴이(사이버캅) 또는 \'더치트(The Cheat)\'를 이용하면 판매자의 전화번호나 계좌번호가 사기 범죄에 연루되었는지 직전 3개월간의 신고 이력을 무료로 조회할 수 있습니다.',
    tip20s: '고가의 전자기기나 콘서트 티켓 중고거래 전에는 반드시 더치트와 사이버캅에 계좌번호를 조회하고 가급적 직거래나 안전결제를 이용하세요.',
    difficulty: 'easy',
  },
  {
    id: 'cul_07',
    category: 'culture',
    question: '인공지능(AI)에게 원하는 정확한 결과물을 얻어내기 위해 질문이나 지시문을 효과적으로 구성하고 최적화하는 기술을 무엇이라 할까요?',
    options: ['프롬프트 엔지니어링 (Prompt Engineering)', '파인튜닝', '데이터 라벨링', '딥러닝 최적화'],
    correctIndex: 0,
    explanation: '프롬프트 엔지니어링은 LLM(대형 언어 모델) 등 생성형 AI에게 맥락, 역할, 예시, 출력 포맷을 명확히 제시하여 가장 품질 높은 답변을 이끌어내는 현대인의 필수 디지털 역량입니다.',
    tip20s: 'ChatGPT나 Gemini를 쓸 때 "너는 10년 차 마케터야. 20대 대학생 타깃으로 3줄 요약해줘"처럼 역할과 조건을 명확히 주면 답변 퀄리티가 수직 상승합니다.',
    difficulty: 'medium',
  },
];

// Helper to get questions by mode
export function getQuestionsForGame(
  mode: 'daily' | 'speed' | 'survival' | 'category',
  category?: QuizCategory
): QuizQuestion[] {
  let pool = [...QUIZ_QUESTIONS];

  if (mode === 'category' && category) {
    pool = pool.filter((q) => q.category === category);
  }

  // Shuffle pool
  const shuffled = [...pool].sort(() => Math.random() - 0.5);

  if (mode === 'daily') {
    // Daily seed based on current date so everyone gets the same 5 questions today
    const todayStr = new Date().toISOString().slice(0, 10);
    let hash = 0;
    for (let i = 0; i < todayStr.length; i++) {
      hash = (hash << 5) - hash + todayStr.charCodeAt(i);
      hash |= 0;
    }
    const absHash = Math.abs(hash);
    const dailyPool = [...QUIZ_QUESTIONS].sort((a, b) => {
      const aHash = Math.abs(hash ^ a.id.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0));
      const bHash = Math.abs(hash ^ b.id.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0));
      return aHash - bHash;
    });
    return dailyPool.slice(0, 5);
  }

  if (mode === 'speed') {
    return shuffled.slice(0, 10);
  }

  if (mode === 'category') {
    return shuffled.slice(0, 10);
  }

  // survival: provide shuffled full pool
  return shuffled;
}

// Tier evaluator for results
export function calculateTier(scorePercent: number, mode: string) {
  if (scorePercent === 100) {
    return {
      tierTitle: '상위 0.1% 갓생 만렙 챔피언',
      tierEmoji: '👑',
      tierDesc: '20대에 이 정도 상식이면 사회초년생 프리패스! 전세사기 안 당하고 재테크도 알뜰하게 굴릴 초엘리트입니다.',
    };
  }
  if (scorePercent >= 80) {
    return {
      tierTitle: '센스만점 실속파 20대',
      tierEmoji: '🌟',
      tierDesc: '사회 생활과 일상 상식에 아주 밝아요. 친구들이 자취방 구하거나 연말정산할 때 제일 먼저 물어볼 든든한 친구!',
    };
  }
  if (scorePercent >= 60) {
    return {
      tierTitle: '성장 잠재력 가득한 보통의 청춘',
      tierEmoji: '🌱',
      tierDesc: '필수 상식의 뼈대는 갖추었어요! 헷갈렸던 노동법과 부동산 꿀팁만 보완하면 무적의 20대가 될 수 있습니다.',
    };
  }
  if (scorePercent >= 40) {
    return {
      tierTitle: '금융·사회 상식 꿈나무',
      tierEmoji: '🐣',
      tierDesc: '아직은 모르는 게 있어도 괜찮아요. 지금 알아두면 몇 백만 원 아낄 수 있는 알짜 상식이 가득하니 오답 노트를 복습해 보세요!',
    };
  }
  return {
    tierTitle: '전세사기 주의보! 방구석 댕댕이',
    tierEmoji: '🐶',
    tierDesc: '위험해요! 사회의 험난한 파도를 건너려면 오늘 푼 상식 퀴즈 꿀팁을 스마트폰 메모장에 꼭 저장해 두세요.',
  };
}
