import { renderToString } from 'react-dom/server';
import App from './App';
import { COMPANY, FAQ } from './company';

export function render() {
  return renderToString(<App />);
}

// 검색엔진·AI 검색이 회사 정보를 정확히 이해하도록 돕는 구조화 데이터(schema.org)
export function jsonLd() {
  const org: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'EducationalOrganization'],
    '@id': `${COMPANY.url}/#organization`,
    name: COMPANY.name,
    alternateName: [COMPANY.nameKo, 'Flow DX', '플로우DX'],
    url: COMPANY.url,
    logo: `${COMPANY.url}/logo.png`,
    email: COMPANY.email,
    slogan: '기술의 소외 없는 흐름을 통해, 모두를 위한 디지털 기회를 확장합니다.',
    description:
      'FlowDX는 구글 공식 PD 파트너사(Higher Education)로, 구글 인증 전문가(Google Certified Trainer·Coach) 그룹이 함께하는 AI·디지털 전환(DX) 교육 기업입니다. 학교·교육청·공공기관·기업을 대상으로 생성형 AI 교육, 교원연수, DX 컨설팅, 배리어 프리 AI 교육을 제공합니다.',
    knowsAbout: ['생성형 AI 교육', 'AI 리터러시', '디지털 전환(DX)', '교원연수', 'Google Workspace', 'Gemini', '바이브 코딩', '배리어 프리 AI 교육'],
    areaServed: { '@type': 'Country', name: 'KR' },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: COMPANY.email,
      ...(COMPANY.phone ? { telephone: COMPANY.phone } : {}),
      availableLanguage: ['Korean'],
    },
  };
  if (COMPANY.ceo) org.founder = { '@type': 'Person', name: COMPANY.ceo };
  if (COMPANY.phone) org.telephone = COMPANY.phone;
  if (COMPANY.bizNumber) org.taxID = COMPANY.bizNumber;
  if (COMPANY.address) org.address = { '@type': 'PostalAddress', streetAddress: COMPANY.address, addressCountry: 'KR' };

  const site = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'FlowDX',
    url: COMPANY.url,
    inLanguage: 'ko-KR',
    publisher: { '@id': `${COMPANY.url}/#organization` },
  };
  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  return [org, site, faq]
    .map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`)
    .join('\n    ');
}
