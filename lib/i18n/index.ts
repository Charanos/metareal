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
  home: {
    problems: {
      title: string;
      items: string[];
    };
    solution: {
      title: string;
      benefits: string[];
    };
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
      introPrefix: 'Introduced specialized documented AI solutions to over ',
      labelIndustries: 'industries',
      connectorAnd: ' and ',
      labelCompanies: 'companies',
      introSuffix: ', with super-fast prototyping.',
      ctaPrimary: 'Request for Materials →',
      ctaSecondary: 'Contact Sales',
    },
    home: {
      problems: {
        title: 'Problems & Needs',
        items: [
          'AI initiatives stall due to unclear problem framing and data readiness.',
          'PoCs never reach production because ROI and KPI definitions are vague.',
          'Vendor lock-in and security concerns slow down decision-making.',
          'Teams lack guidance on practical, domain-specific generative AI use cases.',
        ],
      },
      solution: {
        title: 'MetaReal Solution & Benefits',
        benefits: [
          'Rapid prototyping with measurable KPIs within weeks.',
          'Secure, flexible deployment: cloud or on-prem with privacy by design.',
          'Domain-tailored LLM patterns, prompt flows, and evaluation loops.',
          'From discovery to production: hands-on guidance end-to-end.',
        ],
      },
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
    home: {
      problems: {
        title: '課題とニーズ',
        items: [
          '問題設定やデータ整備が曖昧で、AI施策が停滞する。',
          'ROI・KPIの定義が不明確で、PoCが本番化に至らない。',
          'ベンダーロックインやセキュリティ懸念で意思決定が遅れる。',
          '業界特化の実践的な生成AIユースケースの指針が不足。',
        ],
      },
      solution: {
        title: 'MetaRealの解決策とベネフィット',
        benefits: [
          '数週間で計測可能なKPIを伴う迅速なプロトタイピング。',
          'クラウド/オンプレに対応したセキュアで柔軟な導入。',
          'ドメイン特化のLLMパターン、プロンプトフロー、評価ループ。',
          'ディスカバリーから本番運用までハンズオンで伴走。',
        ],
      },
    },
  },
};

type DictionaryValue = string | { [key: string]: DictionaryValue };

export function getFromPath(
  obj: DictionaryValue,
  path: string
): string | undefined {
  const result = path
    .split('.')
    .reduce(
      (acc: DictionaryValue | undefined, key: string) =>
        acc && typeof acc === 'object' ? acc[key] : undefined,
      obj
    );

  if (typeof result === 'string') {
    return result;
  }
  return undefined;
}
