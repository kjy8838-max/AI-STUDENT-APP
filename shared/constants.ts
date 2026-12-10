// Choices shared by the server (validation) and the app (form options).
export const INDUSTRIES = [
  'IT·소프트웨어', 'AI·데이터', '커머스·유통', '식음료·외식', '교육', '헬스케어·바이오',
  '금융·핀테크', '제조·하드웨어', '콘텐츠·미디어', '라이프스타일', '기타',
] as const;

export const STATUSES = [
  '예비 창업자', '초기 창업자', '운영 중인 사업가', '투자자', '전문가·프리랜서', '학생', '기타',
] as const;

export const PARTNER_TYPES = ['공동 창업자', '투자자', '협력업체'] as const;

export const CONTACT_TYPES = ['카톡 ID', '오픈채팅 링크', '이메일'] as const;

export const LIMITS = {
  name: 30, intro: 80, skills: 60, education: 60, career: 80, bio: 300, contact: 80,
  title: 50, description: 400, message: 200,
} as const;
