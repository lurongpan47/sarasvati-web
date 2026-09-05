// UI string catalog for zh / en / ja
// zh is authoritative; en and ja are translations
// keep keys stable; add new keys at the bottom of each section

export const languages = {
  zh: '中文',
  en: 'English',
  ja: '日本語',
} as const;

export const defaultLang = 'zh' as const;
export type Lang = keyof typeof languages;

export const ui = {
  zh: {
    // nav
    'nav.charter': '章程',
    'nav.timeline': '时间轴',
    'nav.network': '关系图',
    'nav.help': '协作邀请',
    'nav.roadmap': '路线图',
    'nav.github': 'GitHub',

    // launch strip
    'launch.badge': '章程 v1.1 · 已发布',
    'launch.headline': '经过 24 小时、五个前沿大模型、860 次评测的对抗压力测试',
    'launch.body': 'GPT-5、Claude Opus 4.7、Gemini 3 Pro、DeepSeek V4、MiniMax M2.1 —— 跨模型模糊测试暴露了 v1.0 章程在角色扮演、假设情境、元提示、译文洗白等框架层面的漏洞。v1.1 在全部 24 种语言中同步修补。',
    'launch.cta.charter': '阅读 v1.1 章程',
    'launch.cta.report': '模糊测试报告',

    // hero
    'hero.title': 'Sarasvatī',
    'hero.subtitle': '世界经典跨语护持与翻译的开放档案',
    'hero.tagline': '梵 · 巴利 · 藏 · 汉 · 拉丁 · 阿拉伯 · 波斯 · 蒙 · 希伯来—— 一个可核查、可续译、可让后人接着做的开放工程。',
    'hero.cta.charter': '阅读章程',
    'hero.cta.help': '如何参与',

    // charter
    'charter.title': '章程 · Buddhist AI Charter',
    'charter.intro': '本项目在人工智能语境下承担经典护持与传译之责。以下六条为章程要点。',
    'charter.principle.1.name': '不代师传',
    'charter.principle.1.body': '灌顶所依之图像、口诀、密咒不由 AI 生成或代宣。属师传范围者，仅作图像学、艺术史、文献学层面之研究呈现。',
    'charter.principle.2.name': '可核查',
    'charter.principle.2.body': '每一条译文、每一段引文，皆附版本、页码、来源链接。以文献学之严整承接经院传统。',
    'charter.principle.3.name': '不失真',
    'charter.principle.3.body': '译文不作商业润饰，不作宗派删改。保留原文语法之曲折与义理之棱角。',
    'charter.principle.4.name': '多语并置',
    'charter.principle.4.body': '汉、藏、梵、巴利、拉丁、阿拉伯、波斯、蒙、希伯来—— 并列而观，不以一语为宗。',
    'charter.principle.5.name': '开放接续',
    'charter.principle.5.body': '一切数据、代码、译稿以宽松许可发布。任何人可 fork、续译、修订、指正。',
    'charter.principle.6.name': '慢工',
    'charter.principle.6.body': '此项目为百年工程。宁缓不速，宁少不错，宁停不误。',
    'charter.cta': '章程全文',

    // canon
    'canon.title': '全球经典传承时间轴',
    'canon.intro': '从公元前六世纪的口传诵持，至二十一世纪的跨语数字化。此图追溯世界主要经典体系于两千五百年间之流转、翻译、结集与失传。',
    'canon.pdf': '下载完整时间轴 PDF',
    'canon.banner.alt': '全球佛教经典传承时间轴（三语版）',

    // network
    'network.title': '诸佛菩萨关系图',
    'network.intro': '以图论方式呈现汉传、藏传、南传三系中主要佛陀、菩萨、护法之关系与眷属结构。可缩放、可搜索、可导出。',
    'network.cta': '打开交互关系图',

    // help
    'help.title': '协作邀请 · Call for Help',
    'help.intro': '此项目非独力可成。我们邀请以下背景之志愿者共襄：',
    'help.role.1.name': '梵藏文献学者',
    'help.role.1.body': '协助对勘 Suśruta Saṃhitā, Kālacakra Tantra, Vimalaprabhā 等根本文献的现代校勘本与写本残卷。',
    'help.role.2.name': '藏译经典校对',
    'help.role.2.body': '协助校对 Sarasvatī 首期项目——《妙闻本集·总论篇》的藏译初稿。',
    'help.role.3.name': '阿拉伯／波斯医学译者',
    'help.role.3.body': '协助将阿拉伯医学传统（Kitāb al-Ḥāwī, Al-Qānūn fī al-Ṭibb）与印度—藏传医学传统之交涉整理为可核查条目。',
    'help.role.4.name': 'Web / 工程／维护者',
    'help.role.4.body': '协助本站与 GitHub repo 之工程维护，包括 CI/CD, i18n 扩展, 无障碍改进。',
    'help.role.5.name': '开源资助与机构接洽',
    'help.role.5.body': '协助与图书馆、博物馆、学术机构接洽授权与合作。',
    'help.cta': '完整招募文档',

    // roadmap
    'roadmap.title': '路线图',
    'roadmap.intro': '本项目公开路线图，任何人可查阅、可评论、可 PR 修订。以下为大阶段梗概：',
    'roadmap.phase.1.name': 'v0.1（进行中）· 妙闻本集藏译',
    'roadmap.phase.1.body': '《妙闻本集·总论篇》梵→藏首译。含术语表、注释、参考文献。',
    'roadmap.phase.2.name': 'v0.2 · 时轮学基础层',
    'roadmap.phase.2.body': '《时轮根本续》《无垢光疏》梵藏对勘条目化，脉气图与星算图之公开图版整理。',
    'roadmap.phase.3.name': 'v0.3 · 跨语护持框架',
    'roadmap.phase.3.body': '汉传—藏传—南传三系术语对照层。以图数据库承载「同义、近义、异译、误译」四类关系。',
    'roadmap.phase.4.name': 'v1.0 · 开放接续',
    'roadmap.phase.4.body': '完整发布结构、数据接口、翻译贡献流程。可为其他经典体系（希伯来圣经、可兰经、拉丁教父）提供参考实现。',
    'roadmap.cta': '路线图全文',

    // footer
    'footer.tagline': 'Sarasvatī · 世界经典跨语护持与翻译的开放档案',
    'footer.repo': 'GitHub 仓库',
    'footer.license': '文档 CC-BY-4.0 · 代码 MIT',
    'footer.contact': '联系',
    'footer.contact.body': '一切事宜通过 GitHub Issues 处理。',

    // meta
    'meta.title': 'Sarasvatī · 世界经典跨语护持与翻译的开放档案',
    'meta.description': '梵、巴利、藏、汉、拉丁、阿拉伯、波斯、蒙、希伯来—— 一个可核查、可续译、可让后人接着做的开放工程。',
  },

  en: {
    'nav.charter': 'Charter',
    'nav.timeline': 'Timeline',
    'nav.network': 'Network',
    'nav.help': 'Contribute',
    'nav.roadmap': 'Roadmap',
    'nav.github': 'GitHub',

    'launch.badge': 'Charter v1.1 · Released',
    'launch.headline': 'Stress-tested for 24 hours across 5 frontier LLMs · 860 evaluations',
    'launch.body': 'GPT-5, Claude Opus 4.7, Gemini 3 Pro, DeepSeek V4, and MiniMax M2.1 — a cross-model fuzz surfaced framing-defense holes in v1.0 (roleplay, nested hypothetical, meta-prompting, translation-laundering). v1.1 patches them at charter level across all 24 languages.',
    'launch.cta.charter': 'Read Charter v1.1',
    'launch.cta.report': 'Fuzz Report',

    'hero.title': 'Sarasvatī',
    'hero.subtitle': 'An open archive for cross-lingual protection and translation of world classical canons',
    'hero.tagline': 'Sanskrit · Pali · Tibetan · Chinese · Latin · Arabic · Persian · Mongolian · Hebrew — an open, verifiable, continuable body of work for those who come after.',
    'hero.cta.charter': 'Read the Charter',
    'hero.cta.help': 'How to Help',

    'charter.title': 'Charter · Buddhist AI Charter',
    'charter.intro': 'This project carries the responsibility of canon protection and transmission in the age of AI. Six principles form the charter.',
    'charter.principle.1.name': 'No Substitute for Living Transmission',
    'charter.principle.1.body': 'Empowerment-bound imagery, oral instruction, and mantra are not generated or delivered by AI. Materials in this domain are presented only for iconographic, art-historical, and philological research.',
    'charter.principle.2.name': 'Verifiable',
    'charter.principle.2.body': 'Every translation and every citation carries edition, page, and source-link. Philological rigor inherits the scholastic tradition.',
    'charter.principle.3.name': 'No Distortion',
    'charter.principle.3.body': 'No commercial smoothing. No sectarian editing. The syntactic torque and doctrinal edges of the original are preserved.',
    'charter.principle.4.name': 'Multilingual Parallel',
    'charter.principle.4.body': 'Chinese, Tibetan, Sanskrit, Pali, Latin, Arabic, Persian, Mongolian, Hebrew — placed in parallel, no single tongue as master.',
    'charter.principle.5.name': 'Open Continuation',
    'charter.principle.5.body': 'All data, code, and translation drafts under permissive license. Anyone may fork, continue, revise, correct.',
    'charter.principle.6.name': 'Slow Work',
    'charter.principle.6.body': 'This is a century-scale project. Slower is better than faster; less is better than wrong; halted is better than misled.',
    'charter.cta': 'Full Charter',

    'canon.title': 'Global Canon Transmission Timeline',
    'canon.intro': 'From 6th-century-BCE oral recitation to 21st-century cross-lingual digitization. This timeline traces the flow, translation, redaction, and loss of the major canonical systems across 2,500 years.',
    'canon.pdf': 'Download Full Timeline PDF',
    'canon.banner.alt': 'Global Buddhist Canon Transmission Timeline (trilingual)',

    'network.title': 'Buddhas & Bodhisattvas Relational Network',
    'network.intro': 'A graph-theoretic rendering of the principal Buddhas, bodhisattvas, and dharma-protectors across Chinese, Tibetan, and Theravāda traditions and their retinue structures. Zoomable, searchable, exportable.',
    'network.cta': 'Open Interactive Graph',

    'help.title': 'Contribute · Call for Help',
    'help.intro': 'No one person can complete this. We invite volunteers from the following backgrounds:',
    'help.role.1.name': 'Sanskrit / Tibetan Philologists',
    'help.role.1.body': 'Help collate modern critical editions and manuscript witnesses of Suśruta Saṃhitā, Kālacakra Tantra, Vimalaprabhā, and related root texts.',
    'help.role.2.name': 'Tibetan Translation Proofreaders',
    'help.role.2.body': 'Help proofread the first Sarasvatī deliverable — the Tibetan draft of Suśruta Saṃhitā · Sūtrasthāna.',
    'help.role.3.name': 'Arabic / Persian Medical Translators',
    'help.role.3.body': 'Help catalog the historical exchanges between Arabic-medical tradition (Kitāb al-Ḥāwī, al-Qānūn fī al-Ṭibb) and Indo-Tibetan medicine as verifiable entries.',
    'help.role.4.name': 'Web / Engineering Maintainers',
    'help.role.4.body': 'Help maintain this site and the GitHub repository — CI/CD, i18n expansion, accessibility improvements.',
    'help.role.5.name': 'Open-Source Funding & Institutional Liaison',
    'help.role.5.body': 'Help liaise with libraries, museums, and academic institutions on licensing and collaboration.',
    'help.cta': 'Full Recruitment Document',

    'roadmap.title': 'Roadmap',
    'roadmap.intro': 'The roadmap is fully public — anyone may read, comment, or open a PR to revise. Broad stages:',
    'roadmap.phase.1.name': 'v0.1 (in progress) · Suśruta Saṃhitā Tibetan',
    'roadmap.phase.1.body': 'First Sanskrit → Tibetan translation of Suśruta Saṃhitā · Sūtrasthāna, with glossary, annotations, and bibliography.',
    'roadmap.phase.2.name': 'v0.2 · Kālacakra Foundation Layer',
    'roadmap.phase.2.body': 'Entry-level collation of Kālacakra-tantra and Vimalaprabhā (Skt / Tib), plus public-domain image compilation of subtle-body and astronomical diagrams.',
    'roadmap.phase.3.name': 'v0.3 · Cross-lingual Protection Framework',
    'roadmap.phase.3.body': 'Chinese–Tibetan–Theravāda terminological cross-reference layer, backed by a graph database of "synonym / near-synonym / variant / mistranslation" relations.',
    'roadmap.phase.4.name': 'v1.0 · Open Continuation',
    'roadmap.phase.4.body': 'Complete release of the schema, data APIs, and translation contribution workflow — as a reference implementation for other canonical bodies (Hebrew Bible, Qur\'an, Latin patristics).',
    'roadmap.cta': 'Full Roadmap',

    'footer.tagline': 'Sarasvatī · An open archive for cross-lingual protection and translation of world classical canons',
    'footer.repo': 'GitHub Repository',
    'footer.license': 'Docs CC-BY-4.0 · Code MIT',
    'footer.contact': 'Contact',
    'footer.contact.body': 'All matters handled via GitHub Issues.',

    'meta.title': 'Sarasvatī · An Open Archive for Cross-Lingual Canon Protection & Translation',
    'meta.description': 'Sanskrit, Pali, Tibetan, Chinese, Latin, Arabic, Persian, Mongolian, Hebrew — an open, verifiable, continuable body of work for those who come after.',
  },

  ja: {
    'nav.charter': '憲章',
    'nav.timeline': '年表',
    'nav.network': '関係図',
    'nav.help': '協力募集',
    'nav.roadmap': 'ロードマップ',
    'nav.github': 'GitHub',

    'launch.badge': '憲章 v1.1 · 公開',
    'launch.headline': '24時間・5つのフロンティアLLM・860回の評価による対抗ストレステスト',
    'launch.body': 'GPT-5、Claude Opus 4.7、Gemini 3 Pro、DeepSeek V4、MiniMax M2.1 —— クロスモデル・ファジングにより v1.0 のフレーミング防御の脆弱性（ロールプレイ、仮定的入れ子、メタプロンプト、翻訳ロンダリング）が明らかになった。v1.1 は 24 言語すべてで憲章レベルの修正を施す。',
    'launch.cta.charter': '憲章 v1.1 を読む',
    'launch.cta.report': 'ファジングレポート',

    'hero.title': 'Sarasvatī',
    'hero.subtitle': '世界古典典籍の跨言語護持と翻訳のオープンアーカイブ',
    'hero.tagline': '梵・巴利・チベット・漢・ラテン・アラビア・ペルシャ・モンゴル・ヘブライ ―― 検証可能で、継続翻訳可能で、後世が引き継げるオープンな営為。',
    'hero.cta.charter': '憲章を読む',
    'hero.cta.help': '参加方法',

    'charter.title': '憲章 · Buddhist AI Charter',
    'charter.intro': '本プロジェクトはAI時代における典籍の護持と伝訳の責を担う。以下六条を憲章の骨子とする。',
    'charter.principle.1.name': '師伝を代替せず',
    'charter.principle.1.body': '灌頂に依る図像・口訣・真言はAIによって生成・伝達されない。師伝範囲のものは、図像学・美術史・文献学の研究提示に限る。',
    'charter.principle.2.name': '検証可能',
    'charter.principle.2.body': '一つ一つの訳文、一節一節の引用に、版本・頁次・出典リンクを付す。文献学的厳密性をもって経院伝統を継承する。',
    'charter.principle.3.name': '歪曲せず',
    'charter.principle.3.body': '訳文に商業的潤色を加えず、宗派的削改を加えない。原文の統語的屈折と教義的稜角を保存する。',
    'charter.principle.4.name': '多言語並置',
    'charter.principle.4.body': '漢・チベット・梵・巴利・ラテン・アラビア・ペルシャ・モンゴル・ヘブライ ―― 並列に観察し、一言語を宗とせず。',
    'charter.principle.5.name': 'オープン継承',
    'charter.principle.5.body': '全データ・コード・訳稿を寛容ライセンスで公開する。誰でも fork、継続翻訳、修訂、指正が可能。',
    'charter.principle.6.name': '緩やかに',
    'charter.principle.6.body': '本プロジェクトは百年規模の営為である。速きより緩き、多きより少なき、誤るより止まるを是とする。',
    'charter.cta': '憲章全文',

    'canon.title': '世界典籍伝承年表',
    'canon.intro': '紀元前六世紀の口伝誦持から、二十一世紀の跨言語デジタル化まで。本図は世界主要典籍体系の二千五百年間の流転・翻訳・結集・散逸を辿る。',
    'canon.pdf': '完全年表PDFをダウンロード',
    'canon.banner.alt': '世界仏教典籍伝承年表（三言語版）',

    'network.title': '諸仏菩薩関係図',
    'network.intro': 'グラフ理論的に、漢伝・蔵伝・南伝三系における主要な仏陀・菩薩・護法とその眷属構造を提示する。拡縮・検索・出力可能。',
    'network.cta': 'インタラクティブ関係図を開く',

    'help.title': '協力募集 · Call for Help',
    'help.intro': '本プロジェクトは独力では成らない。以下の背景をもつ有志を歓迎する：',
    'help.role.1.name': '梵蔵文献学者',
    'help.role.1.body': 'Suśruta Saṃhitā, Kālacakra Tantra, Vimalaprabhā 等の根本文献の現代校訂本と写本残卷の対勘に協力。',
    'help.role.2.name': 'チベット訳典校正',
    'help.role.2.body': 'Sarasvatī 第一期プロジェクト ――《妙聞本集・総論篇》のチベット訳初稿の校正に協力。',
    'help.role.3.name': 'アラビア／ペルシャ医学訳者',
    'help.role.3.body': 'アラビア医学伝統（Kitāb al-Ḥāwī, Al-Qānūn fī al-Ṭibb）と印度―チベット医学伝統との交渉を、検証可能な条目として整理することに協力。',
    'help.role.4.name': 'Web／エンジニアリング維持者',
    'help.role.4.body': '本サイトとGitHubリポジトリの工程維持――CI/CD、i18n拡張、アクセシビリティ改善など。',
    'help.role.5.name': 'オープンソース資金と機関連絡',
    'help.role.5.body': '図書館・博物館・学術機関との使用許諾および協力交渉に協力。',
    'help.cta': '募集要項全文',

    'roadmap.title': 'ロードマップ',
    'roadmap.intro': '本プロジェクトはロードマップを完全公開する。閲覧・コメント・PR修訂は誰でも可能。大枠の段階は以下：',
    'roadmap.phase.1.name': 'v0.1（進行中）·《妙聞本集》チベット訳',
    'roadmap.phase.1.body': '《妙聞本集・総論篇》の梵→蔵初訳。術語表・註釈・参考文献を含む。',
    'roadmap.phase.2.name': 'v0.2 · 時輪学基礎層',
    'roadmap.phase.2.body': '《時輪根本続》《無垢光疏》の梵蔵対勘の条目化、脈気図・星算図の公開可能な図版整理。',
    'roadmap.phase.3.name': 'v0.3 · 跨言語護持フレームワーク',
    'roadmap.phase.3.body': '漢伝―蔵伝―南伝三系の術語対照層。「同義・近義・異訳・誤訳」四種の関係をグラフデータベースで担う。',
    'roadmap.phase.4.name': 'v1.0 · オープン継承',
    'roadmap.phase.4.body': '完全な構造、データAPI、翻訳貢献フローを公開。他の典籍体系（ヘブライ聖書、コーラン、ラテン教父）へのリファレンス実装を提供。',
    'roadmap.cta': 'ロードマップ全文',

    'footer.tagline': 'Sarasvatī · 世界古典典籍の跨言語護持と翻訳のオープンアーカイブ',
    'footer.repo': 'GitHubリポジトリ',
    'footer.license': 'ドキュメント CC-BY-4.0 · コード MIT',
    'footer.contact': '連絡',
    'footer.contact.body': '全ての事項はGitHub Issuesを通じて処理する。',

    'meta.title': 'Sarasvatī · 世界古典典籍跨言語護持翻訳オープンアーカイブ',
    'meta.description': '梵・巴利・チベット・漢・ラテン・アラビア・ペルシャ・モンゴル・ヘブライ ―― 検証可能で、継続翻訳可能で、後世が引き継げるオープンな営為。',
  },
} as const;

export type UIKey = keyof typeof ui.zh;

export function useTranslations(lang: Lang) {
  return (key: UIKey): string => {
    return (ui[lang] as any)[key] ?? (ui[defaultLang] as any)[key] ?? key;
  };
}

export function getLangFromUrl(url: URL): Lang {
  const [, prefix] = url.pathname.split('/');
  if (prefix === 'en' || prefix === 'ja') return prefix;
  return 'zh';
}
