import { PortfolioContent } from './types';

export const portfolioJa: PortfolioContent = {
  locale: 'ja',
  meta: {
    title: 'チョ ウエイ ヤン (K.Wai Yan) | フルスタック・EC/CMS・インフラエンジニア',
    description:
      '株式会社システムフレンド在籍。PHP (EC-CUBE / Symfony / Laravel / Drupal) を軸としたECサイト・SaaS・CMS開発からAWS / Docker / Linuxインフラ構築・運用まで一貫対応するフルスタックエンジニアのポートフォリオ・職務経歴書。',
  },
  nav: {
    about: '概要',
    strengths: '強み',
    experience: '職務経歴',
    projects: '開発実績',
    skills: 'スキル・資格',
    contact: 'お問い合わせ',
    webCv: '職務経歴書 (Web/印刷)',
    downloadPdf: '職務経歴書 PDF',
    skipToContent: 'メインコンテンツへ移動',
    themeToggleLabel: 'テーマ切り替え（ライト／ダーク）',
    languageToggleLabel: '表示言語の切り替え',
    openMenu: 'メニューを開く',
    closeMenu: 'メニューを閉じる',
  },
  hero: {
    statusBadge: '株式会社システムフレンド 在籍（2026年8月〜現在） · EC-CUBE / Drupal / AWS',
    greeting: 'Full-Stack Web, E-Commerce & Cloud Engineer',
    name: 'Kyaw Wai Yan',
    subName: 'Full-Stack Web & Cloud Engineer',
    headline: '商用EC・SaaS・CMSの堅牢な開発から、AWS・Linuxインフラ運用まで一貫して支えるエンジニア。',
    leadParagraphs: [
      '約2年半にわたり、PHP（EC-CUBE / Symfony / Laravel / Drupal）を軸とした商用ECサイト・マルチテナントSaaS・CMSの設計・開発・改修およびインフラ構築・運用に従事しています。',
      '現職の株式会社システムフレンドでは、EC-CUBE（Symfonyベース）によるEC機能拡張・不具合調査改修・安全なバージョンアップ対応に加え、Drupalを用いたWeb/CMS開発保守およびサーバー・インフラ運用を担当。React / TypeScriptやJavaを含め、アプリ・DB・インフラを横断して課題解決できる技術力を強みとしています。',
    ],
    primaryCta: '職務経歴書を見る・印刷',
    secondaryCta: '職務経歴書 PDF をダウンロード',
    projectsCta: '開発プロジェクトを見る',
    metrics: [
      { value: '2年5ヶ月+', label: 'PHP・Web・インフラ実務経験' },
      { value: 'EC-CUBE / Drupal', label: '商用EC・CMS開発・改修・保守' },
      { value: 'Laravel / AWS', label: 'マルチテナントSaaS & クラウド構築' },
      { value: 'JLPT N2 / 英語', label: '日英バイリンガル・ブリッジSE経験' },
    ],
    factsTitle: 'プロフィール概要',
    facts: [
      { label: '現職', value: '株式会社システムフレンド（2026年8月〜）' },
      { label: '拠点', value: '日本・千葉県（リモート／首都圏・全国対応可）' },
      { label: '主力技術', value: 'PHP, EC-CUBE (Symfony), Laravel, Drupal' },
      { label: 'インフラ・DB', value: 'AWS, Docker, Linux, MySQL, PostgreSQL' },
      { label: 'フロント・他', value: 'TypeScript, React, Next.js, Java' },
      { label: '保有資格', value: 'JLPT N2 / AWS AI Practitioner / TOEIC 625' },
    ],
  },
  strengthsSection: {
    eyebrow: 'Core Engineering Pillars',
    title: '実務で発揮できる4つの専門領域',
    subtitle:
      '新規SaaSのスピード開発と、売上・顧客データに直結する商用EC/CMSの安全な改修・インフラ運用の双方を実務で経験しています。',
    pillars: [
      {
        id: 'eccube-ecommerce',
        eyebrow: '01 · Commercial E-Commerce',
        title: 'EC-CUBE (Symfony) 商用ECサイトの機能拡張・改修・アップデート',
        description:
          'Symfony / Doctrine ORMベースのEC-CUBEアーキテクチャを深く理解し、業務要件に合わせたカスタマイズ開発、既存不具合の根本原因調査、本体・プラグイン・ミドルウェアのバージョンアップおよびセキュリティ更新を安全に推進します。',
        highlights: [
          '売上・注文・顧客データ整合性を守る事前影響範囲調査とステージング回帰テスト',
          '切り戻し手順（ロールバック）を意識したゼロリグレッション志向のリリース運用',
          'Customize領域・プラグイン互換性検証・決済／受注フローの安定稼働維持',
        ],
        tags: ['EC-CUBE 4', 'Symfony', 'Doctrine ORM', 'PHP 8.x', 'MySQL / PostgreSQL'],
        featured: true,
      },
      {
        id: 'saas-cms-architecture',
        eyebrow: '02 · SaaS & Enterprise CMS',
        title: 'Laravel マルチテナントSaaS設計・Drupal 高機能CMS開発保守',
        description:
          'Laravelを用いたマルチテナント型SaaS・営業支援システム（CRM／商談管理）の要件定義〜API設計・実装に加え、Drupalを活用したコンテンツ管理基盤の機能改修・モジュール調整・安定運用まで幅広く対応します。',
        highlights: [
          '正規化されたRDBMS設計と保守性の高いRESTful API・RBAC権限設計',
          'Drupalコンテンツタイプ／モジュール更新・ワークフロー改善・セキュリティ保守',
        ],
        tags: ['Laravel', 'Drupal 10/11', 'RESTful API', 'Multi-Tenant SaaS', 'RBAC'],
      },
      {
        id: 'cloud-infra-devops',
        eyebrow: '03 · Cloud, Linux & DevOps',
        title: 'アプリ・DB・インフラを横断した環境構築と障害切り分け',
        description:
          'PHPアプリケーション層だけでなく、RDBMS（MySQL / PostgreSQL）やAWS（EC2, RDS, S3, Lambda）・Linuxサーバー環境まで一貫して調査・構築。Dockerによる開発環境標準化でチームのリードタイムを短縮します。',
        highlights: [
          '検証・本番デプロイ運用および環境起因トラブルの迅速な原因切り分け・復旧',
          'Docker / Docker Composeによる開発・検証環境のコード化と属人化解消',
        ],
        tags: ['AWS (EC2/RDS/S3/Lambda)', 'Docker', 'Linux', 'Git / CI', 'Selenium E2E'],
      },
      {
        id: 'bridge-fullstack',
        eyebrow: '04 · Bridge SE & Modern Stack',
        title: '日英ブリッジエンジニアリングとモダンフロント／Java対応力',
        description:
          '日本語（JLPT N2）・英語・ミャンマー語の3言語を活かし、海外開発拠点との技術仕様すり合わせ・進捗管理・コードレビューをリード。さらにReact / TypeScriptやJava（OOP / JDBC / Stream API）にも継続的に取り組んでいます。',
        highlights: [
          '単なる翻訳ではなく仕様意図・設計背景まで伝達し、手戻りのない開発体制を構築',
          'React / TypeScript / Tailwind CSSによる操作性の高い管理画面・SPA UI実装',
        ],
        tags: ['Bridge SE (JP/EN)', 'Code Review', 'React / TypeScript', 'Next.js', 'Java'],
      },
    ],
  },
  experienceSection: {
    eyebrow: 'Career & Education',
    title: '職務経歴・学歴',
    subtitle: '要件定義・影響調査から設計、実装、テスト、インフラ運用保守まで一貫した実務経験を有しています。',
    currentBadge: '現職 (Current)',
    phasesLabel: '担当工程',
    responsibilitiesLabel: '主な業務内容',
    initiativesLabel: '技術的な取り組み・成果',
    environmentLabel: '開発・稼働環境',
    envLabels: {
      os: 'OS',
      stack: '言語・FW・CMS',
      db: 'DB',
      infra: 'インフラ・ツール',
    },
    items: [
      {
        id: 'systemfriend',
        company: '株式会社システムフレンド (SystemFriend Inc.)',
        role: 'Web・EC・インフラエンジニア（メンバー）',
        teamInfo: '組織規模：7名',
        period: '2026年8月 〜 現在',
        isCurrent: true,
        projectTitle: '商用ECサイト（EC-CUBE / Symfony）およびWeb CMS（Drupal）の機能開発・改修・アップデート・インフラ構築運用',
        summary:
          'SymfonyベースのEC-CUBEを用いた商用ECサイトの新規機能追加・不具合改修・システムアップデート対応を主軸に、Drupalを用いたWebサイト／CMSの開発・保守およびAWS・Linuxサーバー・インフラ構築運用を一貫して担当。',
        phases: ['要件確認・影響調査', '詳細設計', '実装・改修', 'テスト・ステージング検証', 'インフラ構築・運用保守'],
        responsibilities: [
          'EC-CUBE（Symfonyベース）によるECサイト開発・保守：新規機能追加、業務フローに合わせたカスタマイズ実装（Customize領域・Entity/Form拡張等）、および既存機能の不具合原因調査・改修を担当。',
          'システムアップデート・セキュリティ品質維持：EC-CUBE本体・プラグインおよびミドルウェアのバージョンアップ・セキュリティ更新に対応。事前影響調査、ステージング検証、回帰テストを実施し商用ECサイトの安定稼働を維持。',
          'Drupalを用いたCMS開発・改修：Drupalを活用したWebサイト・CMSの機能改修、コンテンツ管理機能・モジュールの更新および日常保守運用に対応。',
          'インフラ構築・デプロイ・障害対応：ECサイトおよびCMS稼働環境（AWS / Linux / Docker）のインフラ構築・設定変更、検証・本番環境へのデプロイ運用、障害発生時の原因切り分けと恒久対策を担当。',
        ],
        initiatives: [
          {
            title: 'データ整合性と安全性を最優先した改修・リリース運用',
            description:
              '売上や顧客データに直結する商用ECサイトの特性を踏まえ、不具合改修やアップデート時には既存処理・DBスキーマ／トランザクション整合性への影響範囲を事前に精査。検証環境での回帰確認と切り戻し（ロールバック）を意識した安全なリリース手順を徹底しています。',
          },
          {
            title: 'アプリ・DB・インフラを横断した原因切り分けと迅速な課題解決',
            description:
              'PHPアプリケーション層（EC-CUBE / Symfony / Drupal）だけでなく、MySQL / PostgreSQLデータベースおよびLinux・AWSサーバー環境まで一貫して調査・対応することで、環境起因の障害切り分けと迅速な復旧・安定稼働に貢献しています。',
          },
        ],
        environment: {
          os: ['Linux', 'Windows', 'macOS'],
          stack: ['PHP', 'EC-CUBE', 'Symfony', 'Drupal'],
          db: ['MySQL', 'PostgreSQL'],
          infra: ['AWS', 'Linux', 'Docker', 'Git'],
        },
      },
      {
        id: 'outward',
        company: '株式会社アウトワード (Outward Inc.)',
        role: 'バックエンドエンジニア ／ ブリッジSE（兼任）',
        teamInfo: '組織規模：9名',
        period: '2024年4月 〜 2026年3月（2年間）',
        isCurrent: false,
        projectTitle: '営業支援SaaSおよびマルチテナント型Web CMSの新規企画・開発・AWSインフラ運用',
        summary:
          'クライアントの業務効率化・デジタルマーケティングを支援するマルチテナント型SaaS・営業支援システムの新規開発を要件定義から設計・実装・テスト・AWS運用保守まで一貫担当。海外拠点（インドネシア・インド・ベトナム等）とのブリッジSEもリード。',
        phases: ['要件定義', '基本設計', '詳細設計', '実装・コードレビュー', 'テスト自動化', 'AWS構築・運用保守'],
        responsibilities: [
          'マルチテナントSaaS型CMSのバックエンド開発：Laravelを用いたマルチテナント構成CMSの設計・開発、正規化RDBMSテーブル設計、およびRESTful APIの設計・実装を主導。',
          '営業支援システム（CRM／商談管理）構築：顧客管理・商談進捗管理機能の要件定義から設計、実装、クライアント導入支援まで一貫して担当。',
          'ブリッジSE業務：海外オフショア開発拠点への英語・日本語による仕様展開、技術的質疑応答、進捗管理、受入検証およびコードレビューによる品質基準統一を実施。',
          'クラウド＆開発環境整備：AWS（EC2 / RDS / S3等）の本番・検証インフラ構築、Dockerを用いたローカル開発環境整備、およびSeleniumによるE2Eテスト自動化を推進。',
        ],
        initiatives: [
          {
            title: '海外チームとの技術仕様すり合わせ・コードレビューによる手戻り削減',
            description:
              'ブリッジエンジニアとして、単なる翻訳にとどまらずシステム背景や設計意図を補足した仕様書展開ときめ細やかなPRコードレビューを実施。認識齟齬による手戻りを防ぎ、多国籍チームのリリース速度と品質を向上させました。',
          },
          {
            title: 'Dockerコンテナ化による環境構築リードタイム短縮',
            description:
              '個人環境依存による不具合が発生していた開発環境に対し、Docker / Docker Composeによる標準化を推進。新メンバー参画時や検証時の環境構築工数を大幅に削減しました。',
          },
          {
            title: 'React / TypeScript・Tailwind CSSによるUI操作性改善',
            description:
              '管理画面の一部機能にReact / TypeScriptおよびTailwind CSSを導入・検証し、直感的で迷わないインタラクティブUIと保守しやすいコンポーネント設計を提案・実装しました。',
          },
        ],
        environment: {
          os: ['Linux', 'Windows'],
          stack: ['PHP', 'Laravel', 'TypeScript', 'React', 'Tailwind CSS'],
          db: ['MySQL'],
          infra: ['AWS (EC2 / RDS / S3)', 'Docker', 'Selenium', 'Git'],
        },
      },
    ],
    educationTitle: '学歴',
    educationSubtitle: '日本でのIT・Web専門教育と、大学院修士課程での科学的データ分析バックグラウンド。',
    education: [
      {
        id: 'chuo-joho',
        institution: '中央情報専門学校',
        degree: 'IT・Web学科 卒業',
        period: '2022年4月 〜 2024年3月',
        location: '日本',
        description:
          'Java、HTML/CSS、JavaScript、SQLを用いた実践的なWebアプリケーション開発プロジェクトを通じてソフトウェア工学の基礎を習得。PythonおよびAI基礎領域にも取り組み、論理的な問題解決力を養成。',
      },
      {
        id: 'yangon-univ',
        institution: 'ヤンゴン大学 (University of Yangon)',
        degree: '動物学 修士課程修了 (Master of Science)',
        period: '2010年12月 〜 2017年3月',
        location: 'ミャンマー',
        description:
          '魚類における天然水銀の毒性学をテーマに修士論文を執筆。実験計画・統計分析・仮説検証を通じた粘り強いリサーチ力と原因究明アプローチは、現在の不具合調査・システム設計にも活きています。',
      },
    ],
  },
  projectsSection: {
    eyebrow: 'Selected Vercel & Enterprise Projects',
    title: '厳選プロジェクト・開発実績',
    subtitle:
      'Vercel上で公開中のライブデモ（CMS・POS・EC API・技術ナレッジ基盤）および実務・フルスタック開発実績です。',
    filterLabels: {
      all: 'すべて表示',
      'ecommerce-cms': 'EC・CMS基盤',
      'saas-pos': '業務SaaS・POS',
      'api-knowledge': 'API基盤・技術ハブ',
    },
    liveDemoLabel: 'ライブデモを見る',
    sourceCodeLabel: 'GitHub コード',
    privateRepoLabel: '非公開／商用リポジトリ',
    architectureHighlightsLabel: '設計・実装ハイライト',
    emptyStateTitle: '該当カテゴリのプロジェクトがありません。',
    emptyStateAction: 'すべてのプロジェクトを表示',
    items: [
      {
        id: 'yu-drupal-cms',
        title: 'University Institutional Platform (YU-Drupal)',
        subtitle: 'Drupal 11 エンタープライズ教育機関CMS・検索基盤',
        category: 'ecommerce-cms',
        categoryLabel: 'EC・CMS基盤',
        badge: 'Drupal 11 · Enterprise CMS',
        description:
          'Drupal 11、Single Directory Components (SDC)、Tailwind CSS、Apache Solr 9、Redis 7、Docker Composeで設計・構築した多言語対応の大学公式CMSプラットフォーム。現職でのDrupal開発・保守知見を体現するリファレンス実装です。',
        highlights: [
          '10種のコンテンツタイプ・8種のタクソノミー・3段階の承認ワークフローと6ロールRBAC設計',
          'Apache Solr 9ファセット検索 + Redisキャッシュ + Dockerコンテナ構成による高速・再現可能な環境',
        ],
        techStack: ['Drupal 11', 'PHP 8.3', 'Single Directory Components', 'Tailwind CSS', 'Apache Solr 9', 'Redis 7', 'Docker'],
        imageSrc: '/images/projects/yu-drupal.png',
        isPrivateRepo: true,
        accentTone: 'blue',
      },
      {
        id: 'takumi-home-cms',
        title: 'TAKUMI HOME — 注文住宅・建築デザインB2C CMS',
        subtitle: '日本市場向け日英バイリンガル建築CMS・概算見積シミュレーター',
        category: 'ecommerce-cms',
        categoryLabel: 'EC・CMS基盤',
        badge: 'Vercel Live · PHP 8.3 / OWASP対策済',
        description:
          '日本の注文住宅・リノベーション企業向けに設計したセキュリティ強化型CMS。プラグイン非依存の高速な日英（JA/EN）切り替えエンジン、10秒概算見積＆補助金シミュレーター、郵便番号自動住所入力（EFO）を搭載。',
        highlights: [
          'Transientキャッシュ自動パージ設計（ヒット時 ~56ms）とSurrogate-Keyヘッダー制御',
          'CSP / HSTS / XML-RPC無効化 / レート制限・GitHub Actions自動検証を備えたOWASPハードニング設計',
        ],
        techStack: ['PHP 8.3', 'WordPress 6.7', 'MariaDB 11', 'Zero-Plugin JA/EN i18n', 'Japanese EFO', 'GitHub Actions'],
        liveUrl: 'https://jp-takumi-construct.vercel.app',
        imageSrc: '/images/projects/takumi-home.png',
        isPrivateRepo: true,
        accentTone: 'amber',
      },
      {
        id: 'respos-laravel',
        title: 'ResPOS — 省人化レストランPOS・セルフレジ・KDS基盤',
        subtitle: 'QRテーブル注文・キッチンディスプレイ・レジ締め統合システム',
        category: 'saas-pos',
        categoryLabel: '業務SaaS・POS',
        badge: 'Vercel Live · PHPUnit 184テスト合格',
        description:
          '飲食店現場の省人化を目的としたLaravel 13フルスタックPOSプラットフォーム。QRモバイルオーダー、セルフ会計キオスク、自動振り分けKDS（キッチン画面）、レジ締めZレポート、ポイント台帳を一元化。',
        highlights: [
          '行ロック（lockForUpdate）＋追記型台帳（Append-Only Ledger）による在庫・ポイントの厳密な並行制御',
          '184件（1,051アサーション）のPHPUnit自動テストとGitHub Actions CIによる高い品質保証',
        ],
        techStack: ['Laravel 13', 'PHP 8.3+', 'MySQL', 'Blade / Tailwind', 'PHPUnit (184 Tests)', 'GitHub Actions CI'],
        liveUrl: 'https://res-backend-pos-khaki.vercel.app',
        repoUrl: 'https://github.com/Echo-Scaler/res-backend-pos',
        imageSrc: '/images/projects/respos.png',
        accentTone: 'emerald',
      },
      {
        id: 'ecommerce-api-sandbox',
        title: 'E-Commerce REST API Docs & Interactive Sandbox',
        subtitle: 'EC向け30エンドポイント搭載・対話型API検証ポータル',
        category: 'api-knowledge',
        categoryLabel: 'API基盤・技術ハブ',
        badge: 'React 18 / TypeScript · Open Source',
        description:
          '商品・カテゴリ・注文・顧客・JWT認証・カート・全文検索・在庫の8モジュール（計30エンドポイント）を網羅したEC向けREST APIドキュメント＆ライブ検証スイート。ブラウザ上でそのままリクエスト送信・計測が可能です。',
        highlights: [
          'Bearerトークン管理（Admin/Customer/Guest）、レスポンス時間計測、HTTPステータス診断を搭載',
          '⌘K高速検索およびcURL / Fetch (TS) / Axiosコードスニペット自動生成機能を実装',
        ],
        techStack: ['React 18', 'TypeScript', 'Vite', 'REST API Design', 'JWT Bearer Auth', 'Tailwind CSS'],
        repoUrl: 'https://github.com/Echo-Scaler/ecommerce-api-free',
        imageSrc: '/images/projects/ecommerce-api.png',
        accentTone: 'indigo',
      },
      {
        id: 'learnstack-eccube-hub',
        title: 'LearnStack — EC-CUBE実践41課題 & Cloud DevOps 技術ハブ',
        subtitle: 'EC-CUBE 4カスタマイズ設計・AWS/Docker・フルスタック知識基盤',
        category: 'api-knowledge',
        categoryLabel: 'API基盤・技術ハブ',
        badge: 'Vercel Live · EC-CUBE & DevOps Docs',
        description:
          '日本のEC開発現場で頻出する「EC-CUBE 4 実務カスタマイズ41パターン」のアーキテクチャ解説をはじめ、AWS・Docker・フルスタック開発・日本語学習を体系化したAstro / Starlight製エンジニアリングポータル。',
        highlights: [
          'EC-CUBE 4（Symfony / Doctrine / Twig / Plugin）の実践的な拡張パターンと影響範囲分析を体系化',
          '高速な全文検索（Pagefind）と静的配信によりストレスのないドキュメント閲覧体験を実現',
        ],
        techStack: ['Astro', 'Starlight', 'EC-CUBE 4 Architecture', 'AWS / Docker', 'TypeScript'],
        liveUrl: 'https://learn-stack-six.vercel.app',
        repoUrl: 'https://github.com/Echo-Scaler/learn-stack',
        imageSrc: '/images/projects/learnstack.png',
        accentTone: 'teal',
      },
      {
        id: 'kirawai-ecommerce',
        title: 'Kirawai Online Store — フルスタックECプラットフォーム',
        subtitle: 'Laravel API + Next.js フロントエンドによるロイヤリティ搭載EC',
        category: 'ecommerce-cms',
        categoryLabel: 'EC・CMS基盤',
        badge: 'Full-Stack EC · Laravel + Next.js',
        description:
          'Laravel、Next.js、MySQLを用いて構築したフルスタックEコマースサイト。認証認可（RBAC）、商品・在庫・コンテンツ管理に加え、購買に応じたロイヤリティ＆リワードポイントのビジネスロジックを設計・実装。',
        highlights: [
          'フロントエンド（Next.js）とバックエンドAPI（Laravel）を分離した拡張性の高いヘッドレスEC構成',
          '管理者・スタッフ・顧客ごとのきめ細かなRBAC権限管理とクーポン／セール施策管理',
        ],
        techStack: ['Laravel', 'Next.js', 'TypeScript', 'MySQL', 'RBAC', 'REST API'],
        imageSrc: '/images/projects/kirawai-custom.png',
        isPrivateRepo: true,
        accentTone: 'indigo',
      },
      {
        id: 'golf-fitting-crm',
        title: 'ゴルフクラブ・カスタムフィッティング＆顧客管理システム',
        subtitle: 'フィッティング履歴・検索・多拠点チーム連携開発',
        category: 'saas-pos',
        categoryLabel: '業務SaaS・POS',
        badge: 'Commercial Web System · PHP / Laravel',
        description:
          'PHP（Laravel）およびMySQLを用いて、顧客カルテ管理、クラブフィッティング履歴追跡、認証機能、複合条件検索を開発。国際開発チームと仕様調整・コードレビューを行いながら品質を担保しました。',
        highlights: [
          '店舗スタッフや職人が迷わず過去フィッティング履歴を参照できる高速な複合検索クエリ設計',
          'ブリッジエンジニアリングによる明確なAPI/DB仕様共有とリグレッション防止',
        ],
        techStack: ['PHP', 'Laravel', 'MySQL', 'Docker', 'Bridge SE'],
        imageSrc: '/images/projects/miura-custom.png',
        isPrivateRepo: true,
        accentTone: 'slate',
      },
      {
        id: 'media-cms-suite',
        title: '大規模メディア・新聞社向けWeb CMS機能開発（OTTO! / 北海道）',
        subtitle: 'メディア配信・広告管理・エディタ・CSV出力モジュール実装',
        category: 'ecommerce-cms',
        categoryLabel: 'EC・CMS基盤',
        badge: 'Commercial Media CMS · PHP / MySQL',
        description:
          'スポーツメディア・地域新聞社向けWeb CMSにおいて、記事エディタ支援ツール、大容量画像・メディアアップロード、広告枠管理、非同期フォーム処理、CSVデータ出力などのコアCMS機能を開発・改修。',
        highlights: [
          '編集担当者の日常入稿オペレーション負荷を下げる直感的な管理画面UIと非同期アップロード処理',
          '大量記事データを扱うMySQLテーブル操作および安定したCSVバッチ出力処理の実装',
        ],
        techStack: ['PHP', 'MySQL', 'JavaScript / AJAX', 'CMS Architecture', 'CSV Export'],
        imageSrc: '/images/projects/otto-custom.png',
        isPrivateRepo: true,
        accentTone: 'blue',
      },
    ],
  },
  skillsSection: {
    eyebrow: 'Technical Skills & Certifications',
    title: 'テクニカルスキル・保有資格',
    subtitle: '職務経歴書（2026年12月現在）に基づく実務経験年数と対応可能領域の一覧です。',
    tableHeaders: {
      technology: '技術・ツール',
      experience: '経験年数',
      capability: 'スキルレベル・実務対応範囲',
    },
    categories: [
      {
        id: 'backend-cms',
        category: '言語・フレームワーク・EC / CMS',
        items: [
          {
            name: 'PHP',
            experience: '2年5ヶ月',
            proficiencyNote: '実務での詳細設計・実装・不具合原因調査・改修・コードレビューまで一貫対応可能',
          },
          {
            name: 'Laravel',
            experience: '2年',
            proficiencyNote: 'マルチテナント型SaaS・営業支援システム・RESTful APIの設計〜実装・チーム指導が可能',
          },
          {
            name: 'EC-CUBE / Symfony',
            experience: '5ヶ月（現職主力）',
            proficiencyNote: 'SymfonyベースのEC-CUBEを用いた機能追加・カスタマイズ・不具合改修・バージョンアップ・保守運用が可能',
          },
          {
            name: 'Drupal',
            experience: '5ヶ月（現職主力）',
            proficiencyNote: 'CMSサイトの機能改修・コンテンツ管理更新・モジュール調整・セキュリティ保守運用が可能',
          },
          {
            name: 'Java',
            experience: '2年',
            proficiencyNote: 'OOP・JDBC・マルチスレッド・Lambda式・Stream APIを用いた実践的なアプリケーション設計・開発が可能',
          },
        ],
      },
      {
        id: 'frontend',
        category: 'フロントエンド・UI開発',
        items: [
          {
            name: 'TypeScript / React',
            experience: '1年+',
            proficiencyNote: 'SPA・管理画面・対話型UIコンポーネントの設計〜実践的な実装が可能（Next.js / Vite対応）',
          },
          {
            name: 'Tailwind CSS / Bootstrap / HTML5',
            experience: '2年',
            proficiencyNote: 'アクセシビリティ（WCAG）とレスポンシブ設計を意識したモダンUI構築・CSS設計効率化が可能',
          },
        ],
      },
      {
        id: 'cloud-infra',
        category: 'クラウド・OS・インフラ・品質保証',
        items: [
          {
            name: 'Linux (Ubuntu / Amazon Linux 等)',
            experience: '2年5ヶ月',
            proficiencyNote: 'サーバー環境構築・Web/DBミドルウェア運用・ログ調査および日常開発での操作に問題なし',
          },
          {
            name: 'Docker / Docker Compose',
            experience: '2年',
            proficiencyNote: '開発・検証環境のコンテナ化・標準化およびチームへの展開が可能',
          },
          {
            name: 'AWS (EC2 / RDS / S3 / Lambda)',
            experience: '1年5ヶ月',
            proficiencyNote: '主要AWSサービスを活用したインフラ構築・デプロイ運用・障害切り分けが可能',
          },
          {
            name: 'Git / GitHub Actions / Selenium',
            experience: '2年',
            proficiencyNote: 'チーム開発のPRレビュー運用、E2Eテスト自動化（Selenium / PHPUnit）によるリグレッション防止が可能',
          },
          {
            name: 'Windows / macOS',
            experience: '2年5ヶ月 / 1年5ヶ月',
            proficiencyNote: '業務およびローカル開発環境としての通常使用に問題なし',
          },
        ],
      },
      {
        id: 'databases-languages',
        category: 'データベース・語学力',
        items: [
          {
            name: 'MySQL / MariaDB',
            experience: '3年5ヶ月',
            proficiencyNote: 'RDBMS正規化・テーブル設計・複合クエリ最適化・トランザクション制御・運用保守に問題なし',
          },
          {
            name: 'PostgreSQL',
            experience: '1年5ヶ月',
            proficiencyNote: 'EC-CUBE / Webアプリ連携、テーブル操作・検証・保守運用に問題なし',
          },
          {
            name: 'MongoDB',
            experience: '1年',
            proficiencyNote: '基本的なドキュメント設計およびCRUD・集計操作に問題なし',
          },
          {
            name: '日本語 / 英語 / ミャンマー語',
            experience: 'ビジネス〜ネイティブ',
            proficiencyNote: '日本語（JLPT N2・国内実務コミュニケーション）、英語（TOEIC 625・オフショアブリッジSE）、ミャンマー語（母語）',
          },
        ],
      },
    ],
    certificationsTitle: '取得資格・スコア',
    certificationsSubtitle: 'クラウド・AI・語学の継続的なスキル証明。',
    certifications: [
      {
        date: '2026年1月',
        name: 'TOEIC Listening & Reading Test 625点 取得',
        issuer: 'ETS / IIBC',
        badge: 'English 625',
      },
      {
        date: '2025年5月',
        name: 'AWS Certified AI Practitioner 取得',
        issuer: 'Amazon Web Services (AWS)',
        badge: 'AWS Certified',
      },
      {
        date: '2023年12月',
        name: '共通クラウド技術検定試験 合格',
        issuer: 'クラウド技術検定',
        badge: 'Cloud Tech',
      },
      {
        date: '2023年7月',
        name: '日本語能力試験 (JLPT) N2 取得',
        issuer: 'JEES / 国際交流基金',
        badge: 'JLPT N2',
      },
    ],
  },
  writingSection: {
    eyebrow: 'Technical Writing',
    title: '技術記事・ナレッジ発信',
    subtitle: 'PHP・Laravel・AWSの実践的な実装パターンをMediumにて発信しています。',
    readArticleLabel: '記事を読む',
    viewAllMediumLabel: 'Mediumですべての記事を見る',
    mediumProfileUrl: 'https://medium.com/@waiyan.toshima12',
    articles: [
      {
        id: 'laravel-aws-guide',
        title: '完全ガイド：LaravelでのAWS機能活用（初級〜実践統合まで）',
        description:
          'LaravelアプリケーションにおけるS3ストレージ連携、RDSデータベース運用、デプロイ設計まで実務視点で体系的に解説。',
        date: '2026年3月24日',
        url: 'https://medium.com/@waiyan.toshima12',
        imageSrc: '/images/blog/blog-2.png',
        tags: ['Laravel', 'AWS', 'Cloud'],
      },
      {
        id: 'php-cookies-sessions',
        title: 'PHPにおけるCookieとSession — 認証・状態管理の実践ガイド',
        description:
          'Webアプリケーションのセキュリティとユーザー認証に不可欠なCookie・Sessionの仕組みと安全な実装パターンを解説。',
        date: '2026年3月23日',
        url: 'https://medium.com/@waiyan.toshima12',
        imageSrc: '/images/blog/blog-1.png',
        tags: ['PHP', 'Security', 'Auth'],
      },
      {
        id: 'php-10-functions',
        title: '実務効率を高める必須PHP関数10選（実践コード例付き）',
        description:
          '配列操作・文字列整形・データ検証など、日々のバックエンド開発・コードレビューで役立つPHP標準関数を厳選紹介。',
        date: '2026年3月15日',
        url: 'https://medium.com/@waiyan.toshima12',
        imageSrc: '/images/blog/blog-3.png',
        tags: ['PHP', 'Clean Code'],
      },
    ],
  },
  contactSection: {
    eyebrow: 'Contact',
    title: 'お問い合わせ・ご連絡',
    subtitle:
      '採用選考・カジュアル面談・技術的なご相談など、フォームまたはメールにてお気軽にご連絡ください。迅速にご返信いたします。',
    directReachTitle: '連絡先・リンク',
    emailLabel: 'メールアドレス',
    email: 'waiyan.toshima12@gmail.com',
    copyEmailLabel: 'コピー',
    copiedEmailLabel: 'コピー済',
    locationLabel: '所在地',
    locationValue: '日本・千葉県',
    availabilityLabel: '現在の状況',
    availabilityValue: '株式会社システムフレンド在籍中（面談・ご連絡歓迎）',
    form: {
      nameLabel: 'お名前 / ご担当者様名',
      namePlaceholder: '例：山田 太郎（株式会社〇〇）',
      emailLabel: 'メールアドレス',
      emailPlaceholder: 'example@company.co.jp',
      messageLabel: 'メッセージ内容',
      messagePlaceholder: '面談のご連絡やご相談内容をご記入ください。',
      submitLabel: 'メッセージを送信する',
      submittingLabel: '送信中...',
      successMessage: 'メッセージを送信いたしました。ご連絡ありがとうございます！折り返しご返信いたします。',
      errorFallbackMessage:
        '送信中にエラーが発生しました。お手数ですが waiyan.toshima12@gmail.com まで直接メールにてご連絡ください。',
      validationError: 'お名前、有効なメールアドレス、およびメッセージ内容をご入力ください。',
    },
  },
  footer: {
    tagline: 'PHP (EC-CUBE / Symfony / Laravel / Drupal) × AWS / Docker フルスタックエンジニア',
    copyright: '© 2026 Kyaw Wai Yan. All rights reserved.',
    backToTop: 'ページ先頭へ戻る',
  },
  cvPage: {
    backToPortfolio: 'ポートフォリオへ戻る',
    printButton: 'A4 PDFとして印刷・保存',
    downloadOriginalPdf: '職務経歴書 PDF (原本) をダウンロード',
    switchLangHint: '右上の言語切替で「日本語 職務経歴書」と「English ATS Resume」を即座に切り替え・印刷できます。',
    sections: {
      summary: '職務要約',
      competencies: '得意とする分野・スキル',
      technicalSkills: 'PCスキル／テクニカルスキル',
      workHistory: '職務経歴',
      education: '学歴',
      certifications: '取得資格',
      selfPr: '自己PR',
    },
    doc: {
      documentTitle: '職 務 経 歴 書',
      asOfDate: '2026年12月19日現在',
      fullName: 'チョ ウエイ ヤン (Kyaw Wai Yan)',
      roleHeadline: 'Web・EC・CMS・インフラエンジニア（PHP / EC-CUBE / Laravel / Drupal / AWS）',
      location: '千葉県',
      email: 'waiyan.toshima12@gmail.com',
      website: 'https://www.kwaiyan.it.com',
      github: 'https://github.com/Echo-Scaler',
      executiveSummary: [
        '約2年半にわたり、PHPを軸としたWebアプリケーション・商用ECサイト・CMSの開発・改修およびクラウド／Linuxインフラ構築・運用に従事してまいりました。',
        '2024年4月より株式会社アウトワードにて、PHP / Laravelを用いたマルチテナント型SaaS・営業支援システムの新規開発を要件定義から設計・実装・テスト・AWSインフラ構築・運用保守まで一貫して担当し、ブリッジエンジニアとして海外開発チームの仕様調整・進捗管理・コードレビューもリードいたしました。',
        '2026年8月からは株式会社システムフレンドにて、EC-CUBE（Symfonyベース）を中心とした商用ECサイトの新規機能追加、既存機能の不具合調査・改修、本体／プラグイン／ミドルウェアのアップデート対応に加え、Drupalを用いたWebサイト／CMSの開発・保守およびサーバー・インフラ構築・運用を担当しております。',
        'また、React / TypeScriptによるモダンフロントエンド実装や、Java（OOP・JDBC・マルチスレッド・Stream API）を用いたアプリケーション開発にも継続的に取り組み、フロントエンドからバックエンド、DB、インフラまでシステム全体を俯瞰して課題解決できるエンジニアとして技術領域を拡大し続けています。',
      ],
      coreCompetencies: [
        {
          area: 'ECサイト開発・改修・保守（EC-CUBE / Symfony）',
          detail:
            'Symfony / Doctrine ORMベースのEC-CUBEを用いた商用ECサイトの新規機能追加・Customize拡張開発、既存不具合の根本原因調査・改修、事前影響調査と回帰テストを伴う安全なバージョンアップおよび保守改善。',
        },
        {
          area: 'PHPフレームワーク・CMS開発（Laravel / Drupal）',
          detail:
            'Laravelを用いたMVC・マルチテナントSaaS／RESTful APIの設計・実装、およびDrupalを活用した高機能CMS・Webサイトの機能改修・モジュール調整・運用保守。',
        },
        {
          area: 'インフラ構築・開発環境整備（AWS / Linux / Docker）',
          detail:
            'AWS（EC2、RDS、S3、Lambda等）およびLinux環境でのサーバー・インフラ構築・検証／本番デプロイ運用、環境起因障害の切り分け、Docker / Docker Composeによる開発環境のコンテナ化・標準化。',
        },
        {
          area: 'ブリッジエンジニアリング・チーム開発推進',
          detail:
            '海外開発拠点（オフショアチーム）との英語・日本語を用いた技術仕様のすり合わせ、設計意図の伝達、進捗管理、受入検証、およびコードレビューによる品質担保。',
        },
        {
          area: 'データベース設計・運用（MySQL / PostgreSQL / MongoDB）',
          detail:
            'MySQL・PostgreSQLを中心としたRDBMSの正規化・テーブル設計・トランザクション整合性管理・クエリ実装、およびMongoDB等のNoSQLデータベース操作。',
        },
        {
          area: 'モダンフロントエンド・Java開発・テスト自動化',
          detail:
            'React / TypeScript / Next.js / Tailwind CSSを用いたSPA・管理画面UI構築、Java（OOP・JDBC・Stream API）開発、およびSelenium / PHPUnitを用いた回帰テスト・E2E自動化によるリグレッション防止。',
        },
      ],
      selfPr: [
        {
          title: 'EC・SaaS・CMSを支える「堅牢な開発・改修とインフラ対応力」',
          body: '前職でのLaravelを用いたマルチテナントSaaS・営業支援システムのゼロからの構築経験に加え、現職ではEC-CUBE（Symfony）を用いた商用ECサイトの機能追加・不具合改修・アップデート対応およびDrupalによるCMS開発に携わっています。新規開発のスピード感と、売上・顧客データに直結する既存ECサイトの安定稼働を守りながら安全に機能拡張・アップデートを行う保守開発の双方を経験しており、さらにAWS・Linux・Docker等のインフラ領域まで一貫して対応できる点が強みです。',
        },
        {
          title: '異文化をつなぐ「ブリッジエンジニアリングと仕様調整力」',
          body: '新規SaaSプロジェクトにおいて、海外開発チームとの架け橋となるブリッジエンジニアを担当しました。単なる通訳・翻訳ではなく、技術的な背景やシステム仕様を深く理解した上で開発意図を正確に伝え、コードレビューを通じて品質基準を統一しました。文化や作業スタイルの違いを乗り越え、チームの一体感を醸成しながらプロジェクトを成功に導く調整力には自信があります。',
        },
        {
          title: '領域を広げる「フルスタック志向と自走力」',
          body: 'PHP（Laravel / Symfony / EC-CUBE / Drupal）を軸としつつ、変化の速い開発ニーズに応えるため、React / TypeScript / Next.jsによるモダンフロントエンド開発や、Java（OOP、JDBC、マルチスレッド、Lambda式、Stream API）を用いたアプリケーション開発、さらにはAWS認定資格の取得やTOEICスコア向上など継続的に技術領域を広げています。フロントエンドからバックエンド、インフラまでシステム全体を俯瞰し、本質的な課題解決ができるエンジニアを目指しています。',
        },
        {
          title: 'ユーザーの使い勝手とチームの生産性を高める「UI/UX・環境改善」',
          body: '管理画面やEC・業務システムの開発において、「機能要件を満たすだけでなく、ユーザーが心地よく迷わず操作できるか」を常に意識し、エンジニア視点からUI改善を提案・実装してきました。また、日々の業務における「不便」を見逃さず、Dockerによる環境構築のコード化やSelenium / PHPUnitを用いたテスト自動化の推進など、チーム全体が本質的な開発業務に集中できる環境づくりに尽力しています。',
        },
      ],
      closingNote: '是非、面接の機会をいただければ幸いです。何卒よろしくお願い申し上げます。',
    },
  },
};
