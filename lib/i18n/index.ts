export type Lang = 'en' | 'ja';

export type Dictionary = {
  nav: {
    services: string;
    team: string;
    webinars: string;
    about: string;
    contact: string;
    menu: string;
  };
  footer: {
    company: string;
    services: string;
    resources: string;
    docs: string;
    blog: string;
    privacy: string;
    terms: string;
    blurb: string;
    serviceConsulting: string;
    serviceCustomAI: string;
    servicePrototyping: string;
  };
  hero: {
    badge: string;
    titleSuffix: string;
    subtitle: string;
    introPrefix: string; // text before industries number
    labelIndustries: string; // label for industries
    connectorAnd: string; // connector 'and'
    labelCompanies: string; // label for companies
    introSuffix: string; // trailing clause
    ctaPrimary: string;
    ctaSecondary: string;
  };
};

export const dictionaries: Record<Lang, Dictionary> = {
  en: {
    nav: {
      services: 'Services',
      team: 'Team',
      webinars: 'Webinars',
      about: 'About',
      contact: 'Contact',
      menu: 'Menu',
    },
    footer: {
      company: 'Company',
      services: 'Services',
      resources: 'Resources',
      docs: 'Docs',
      blog: 'Blog',
      privacy: 'Privacy',
      terms: 'Terms',
      blurb:
        "Pioneering the future of AI consulting with immersive, performance-driven digital experiences.",
      serviceConsulting: 'Consulting',
      serviceCustomAI: 'Custom AI',
      servicePrototyping: 'Prototyping',
    },
    hero: {
      badge: 'Free AI Consultation - No commitment required',
      titleSuffix: 'AI Experience',
      subtitle:
        'Consulting and custom development services for industry-specific generative AI.',
      introPrefix: 'Introducing specialized document AI to over ',
      labelIndustries: 'industries',
      connectorAnd: ' and ',
      labelCompanies: 'companies',
      introSuffix: ', with super-fast prototyping.',
      ctaPrimary: 'Request for Materials →',
      ctaSecondary: 'Contact Sales',
    },
  },
  ja: {
    nav: {
      services: 'サービス',
      team: 'チーム',
      webinars: 'ウェビナー',
      about: '会社情報',
      contact: 'お問い合わせ',
      menu: 'メニュー',
    },
    footer: {
      company: '会社',
      services: 'サービス',
      resources: 'リソース',
      docs: 'ドキュメント',
      blog: 'ブログ',
      privacy: 'プライバシー',
      terms: '利用規約',
      blurb:
        '没入感とパフォーマンスを重視したデジタル体験で、AIコンサルティングの未来を切り拓きます。',
      serviceConsulting: 'コンサルティング',
      serviceCustomAI: 'カスタムAI',
      servicePrototyping: 'プロトタイピング',
    },
    hero: {
      badge: '無料AIコンサルティング - 契約不要',
      titleSuffix: 'AIエクスペリエンス',
      subtitle: '業界特化の生成AIに関するコンサルティングとカスタム開発サービス。',
      introPrefix: '専門特化のドキュメントAIを、',
      labelIndustries: 'の業界',
      connectorAnd: '・',
      labelCompanies: '社',
      introSuffix: 'へ、超高速なプロトタイピングで提供。',
      ctaPrimary: '資料請求 →',
      ctaSecondary: '営業に問い合わせ',
    },
  },
};

export function getFromPath(obj: any, path: string): string | undefined {
  return path.split('.').reduce((acc: any, key: string) => (acc ? acc[key] : undefined), obj);
}
