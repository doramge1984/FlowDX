// 회사 기본 정보. 이 파일만 고치면 사이트 하단, 검색엔진용 구조화 데이터(index.html의 JSON-LD는 별도)에 반영됩니다.
// 빈 값('')인 항목은 화면에 표시되지 않습니다.
export const COMPANY = {
  name: 'FlowDX',
  nameKo: '플로우디엑스',
  ceo: '',            // 대표자 (예: 홍길동)
  bizNumber: '',      // 사업자등록번호 (예: 000-00-00000)
  address: '',        // 사업장 주소
  phone: '',          // 대표 전화
  email: 'ai@flowdx.kr',
  url: 'https://flowdx.kr',
};

export const FAQ = [
  {
    q: 'FlowDX는 어떤 회사인가요?',
    a: 'FlowDX(플로우디엑스)는 구글 공식 PD 파트너사(Higher Education)로, 구글 인증 전문가(Google Certified Trainer·Coach) 그룹이 함께하는 AI·디지털 전환(DX) 교육 전문 기업입니다. "기술의 소외 없는 흐름을 통해, 모두를 위한 디지털 기회를 확장합니다"라는 사명 아래 학교, 교육청, 공공기관, 기업을 대상으로 AI 교육과 DX 컨설팅을 제공합니다.',
  },
  {
    q: '어떤 교육 프로그램을 운영하나요?',
    a: 'AI 리터러시 & 생성형 AI 활용, 공공 및 학교 디지털 전환(DX), 미래 인재 역량 강화 워크숍(바이브 코딩, AI 콘텐츠 제작), 배리어 프리 AI 교육, 디지털 격차 해소 & 리터러시, 기업용 AI 업무 생산성 혁신(생성형 AI + 구글 워크스페이스), 중·고등학생 대상 AI 커리어 디자인 랩(진로에서 출발하는 AI 심화 탐구, 세특 연계) 등 7개 분야의 맞춤형 프로그램을 운영합니다.',
  },
  {
    q: '교원연수나 공무원 대상 AI 강의도 가능한가요?',
    a: '네. 인천광역시교육청 학부모 아카데미, 인천시교육청 교육연수원, 경기도교육청 율곡연수원(5급 공무원 정책보고서 작성 AI 강의), 경기도교육연구원, 고려대학교 사업단, 한국과학창의재단, 구글코리아 제미나이 아카데미(Gemini Academy) 등에서 교원·공무원·연구원 대상 AI 연수를 진행했습니다.',
  },
  {
    q: '기업이나 소상공인도 교육을 받을 수 있나요?',
    a: '네. 기업 임직원, 스타트업, 소상공인을 대상으로 실제 업무 흐름을 분석해 생성형 AI(Gemini 등)와 구글 워크스페이스를 결합한 맞춤형 AI 업무 생산성 교육과 DX 로드맵을 제공합니다.',
  },
  {
    q: '교육 문의는 어떻게 하나요?',
    a: '홈페이지 하단의 문의 양식을 남겨주시거나 공식 이메일 ai@flowdx.kr로 연락해 주시면 전문가가 확인 후 빠르게 연락드립니다.',
  },
];

// 언론보도 (최신순). url이 있으면 카드가 기사 링크가 됩니다.
export const PRESS = [
  {
    media: '지디넷코리아',
    kind: '대표 칼럼 · 문화엔진',
    date: '2026. 10',
    title: '소버린 AI의 빈칸, 문화',
    summary: 'GPU와 파라미터 규모에 치우친 소버린 AI 논의에서 비어 있는 "문화 이해도"를 짚고, 문화 현장 전문가의 AI 설계 참여와 AI 결과물을 문화적으로 검증하는 교육의 확대를 제안합니다.',
    url: 'https://zdnet.co.kr/view/?no=20261028094144',
  },
  {
    media: '지디넷코리아',
    kind: '컨퍼런스 발표',
    date: '2026. 10',
    title: "문화유산 디지털 전환, 승부처는 '사용자 경험'",
    summary: '국립공주박물관에서 열린 공주 2026 디지털헤리티지 페스타 산업 컨퍼런스에 FlowDX 이애진 대표가 연사로 참여해, 문화유산 기록이 교육과 체험으로 이어지기 위한 설계를 발표했습니다.',
    url: 'https://zdnet.co.kr/view/?no=20261018153224',
  },
  {
    media: 'MEDIA TODAY ASIA',
    kind: '',
    date: '',
    title: '파주교육지원청, AI 소통 역량 강화 연수 운영',
    summary: "'2025 파주 通通통통 교육공동체'의 디지털 전환을 위해 FlowDX가 함께했습니다. 미래 교육의 새로운 패러다임을 제시하며 성공적으로 마무리되었습니다.",
    url: '',
  },
  {
    media: 'J NEWS TIMES',
    kind: '',
    date: '',
    title: '인천교육연수원, 초·중등 교실수업혁명 직무연수 성료',
    summary: '공교육 현장의 근본적 변화를 이끄는 파트너로서, 인천시교육청 교원들의 미래 교육 역량을 한층 끌어올렸다는 평가를 받았습니다.',
    url: '',
  },
];

// 주요 실적 (Impact & Records). 최신순으로 적으면 됩니다.
export const RECORDS = [
  { date: '2026. 12', title: '인천광역시교육청', desc: 'AI 시대 자녀교육을 위한 학부모 아카데미', category: 'Public & Gov' },
  { date: '2026. 11', title: '성균관대학교', desc: '제미나이 아카데미 (Gemini Academy)', category: 'University' },
  { date: '2026. 11', title: '대진대학교', desc: '교수 특강 (구글 도구·바이브코딩)', category: 'University' },
  { date: '2026. 11', title: '경기도교육청 율곡연수원', desc: '7급 직무역량 향상과정 · 교육공무직원 역량향상과정', category: 'Public & Gov' },
  { date: '2026. 10', title: '숙명여자대학교', desc: '제미나이 아카데미 (Gemini Academy)', category: 'University' },
  { date: '2026. 10', title: '순천대학교', desc: '제조 현장 업무자동화 (재직자 대상)', category: 'Industry' },
  { date: '2026. 09~10', title: '용인·이천 교육지원청 등', desc: '교육행정직·방과후 지원인력 AI 역량강화 연수', category: 'Public & Gov' },
  { date: '2026. 09', title: '고려대학교', desc: '구글 대학생 제미나이 연수 (고용노동부·Google)', category: 'University' },
  { date: '2026. 09', title: '경기도교육청 율곡연수원', desc: '6급 승진자 「제미나이 & 노트북LM, A.I라는 키」', category: 'Public & Gov' },
  { date: '2026. 04', title: '한양대학교', desc: '제미나이 아카데미 (교직원)', category: 'University' },
  { date: '2026. 01', title: '서울대학교 사범대학 국어교육과 교수', desc: 'AI 자문', category: 'University' },
  { date: '2026. 01', title: '경기도교육연구원', desc: '박사급 연구원 대상 AI 역량 강화 강의', category: 'Public & Gov' },
  { date: '2025. 12~', title: '위례중·명륜여중·송전중 등', desc: '전국 소재 중학교 교원연수', category: 'Edu & Teachers' },
  { date: '2025. 11', title: '인천시교육청 교육연수원', desc: 'AI 주도 시대, 구글로 수업하기 (초등교원)', category: 'Public & Gov' },
  { date: '2025. 10', title: '경기도교육청 율곡연수원', desc: '5급 공무원 정책보고서 작성 AI 강의', category: 'Public & Gov' },
  { date: '2025. 10', title: '파주교육청 관내 초등학교', desc: 'AI 시대 우리 아이와 함께 성장하기', category: 'Global & Spec' },
  { date: '2025. 07~08', title: '세경대학교', desc: '소상공인 마케팅 AI 연수', category: 'Industry' },
  { date: '2025. 06', title: '구글코리아 본사', desc: '제미나이 아카데미(Gemini Academy) 강의', category: 'Global & Spec' },
  { date: '2025. 06', title: '고려대학교 사업단', desc: '교원연수 강사양성과정 실전 연수 진행', category: 'Edu & Teachers' },
  { date: '2025. 02~', title: '대원외고·위례한빛고 등', desc: '특목고 및 일반고 교원연수', category: 'Edu & Teachers' },
  { date: '2025. 01~', title: '한국과학창의재단', desc: '찾아가는 학교 컨설팅', category: 'Edu & Teachers' },
];
