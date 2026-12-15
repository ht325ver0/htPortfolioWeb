import type { ProductCardProps } from '@/types'
const base = import.meta.env.BASE_URL

export const products: ProductCardProps[] = [
    {
    slug: 'portfolio',
    title: '個人ポートフォリオサイト',
    date: '2026年12月',
    description: `これまでに個人やチームで開発したアプリケーションや、自身の活動歴、使用経験のある技術などを紹介するために制作したポートフォリオサイトです。

フロントエンドにはVue.jsとTypeScriptを採用し、shadcn-vueとTailwind CSSを用いてUIを実装しました。

作品情報はTypeScriptの型で管理し、作品一覧と詳細ページで共通のデータを利用する構成にしています。また、Vue Routerによる動的ルーティングを利用して作品ごとのURLを設定し、詳細ページでは複数の画像をカルーセル形式で閲覧できるようにしました。

共通部分をコンポーネント化することで、作品の追加やUIの変更を容易にしています。また、パソコンとスマートフォンの両方から閲覧しやすいよう、画面サイズや操作方法に応じたレスポンシブデザインを実装しました。`,
    tags: ['Vue', 'TypeScript', 'Tailwind', 'Shadcn'],
    imageUrl: [
        `${base}portimg/po0.png`,`${base}portimg/po1.png`,`${base}portimg/po2.png`,
    ],
    imageAlt: [
        'ポートフォリオサイトの画面',
    ],
    link: ['https://github.com/ht325ver0/htPortfolioWeb']
},
  {
    slug: 'portfolio-site',
    title: 'posレジアプリケーション',
    date: '2025年10月',
    description: 
        '学園祭の模擬店で焼き鳥を販売するために個人で開発したposレジアプリです。レジ担当と調理担当が別々の端末で作業することを想定し、会計時に発行した注文番号で、調理、呼び出し、商品の受け渡しまでを管理できるようにしました。\n\n'+
        'レジ画面では、焼き鳥の部位・味・本数を選んで注文を入力します(画像1枚目)。セット割引とお釣りは自動で計算され、会計を確定すると、お客様に渡す番号札の番号が表示されます(画像4枚目)。調理担当の画面では、注文ごとの内容に加え、調理待ちの注文を集計した部位別の本数を確認できます。次にどの部位を何本焼く必要があるかを、ひと目で把握できるようにした点が工夫です(画像5枚目)。\n\n' + 
        '焼き上がった注文を「呼び出し中」に切り替えると、お客様向けのディスプレイに反映されます。ディスプレイでは「調理中」と「お渡し待ち」の番号を分けて表示し、新しく呼び出した番号は一時的に色を変えて見つけやすくしました(画像6枚目)。売上画面では、日付ごとの売上総額、平均客単価、販売本数に加え、部位ごとの販売本数も確認できます(画像7枚目)。\n\n' + 
        'アプリはFlutter（Dart）で開発し、カートや注文一覧の状態管理にはRiverpodを使用しました。注文データはSupabaseに保存し、Supabase Realtimeで注文の追加や状態の変更を各画面に自動で反映しています。Web版はFirebase Hostingで公開しました。',
    tags: ['Flutter','Dart','Supabase'],
    imageUrl: [`${base}posimg/pos0.png`,`${base}posimg/pos1.png`,`${base}posimg/pos2.png`,`${base}posimg/pos3.png`,`${base}posimg/pos4.png`,`${base}posimg/pos5.png`,`${base}posimg/pos6.png`],
    imageAlt: ['レジの画面'],
    link: ['https://github.com/ht325ver0/k3register']
  },
  {
  slug: 'pianorder',
  title: 'PianOrder',
  date: '2025年11月',
  description: 
    '学園祭でピアノ演奏を行うサークルに向けて、チームで開発したWebアプリケーションです。来場者が自身のスマートフォンからドリンクの注文や演奏曲のリクエストを行い、スタッフがそれらを管理できるようにしました。\n\n' +
    '来場者向けの画面では、ドリンクの種類・数量・温度・砂糖やミルクなどのオプションを選択できます。また、演奏可能な曲の一覧から、演奏者や予想演奏時間を確認し、第1希望と第2希望の曲をリクエストできます。ドリンクと曲のリクエストはカートでまとめて送信でき、注文履歴や今後の演奏プログラムも確認できます。\n\n' +
    'スタッフ向けの画面では、テーブルごとのドリンク注文や提供状況、来場者からの曲のリクエストを確認できます。また、管理者は演奏順の変更や演奏完了の処理を行うことができ、演奏プログラムを管理できます。\n\n' +
    '私は主に来場者向け画面の設計・実装と、APIを利用したデータベースとの連携を担当しました。また、提供後も利用者からの意見をもとに改修を行いました。\n\n' +
    'フロントエンドにはReact（TypeScript）とMantineを使用し、バックエンドにはPythonのFastAPI、データベースにはSupabaseを使用しました。React Routerを用いて席番号をURLに含めることで、注文と座席を関連付けています。フロントエンドはVercelで公開しました。',
  tags: ['React', 'TypeScript', 'Vite', 'Mantine', 'FastAPI', 'Python', 'Supabase', 'Vercel'],
  imageUrl: [`${base}pianorderimg/pia0.png`,`${base}pianorderimg/pia1.png`,`${base}pianorderimg/pia2.png`,`${base}pianorderimg/pia3.png`,`${base}pianorderimg/pia4.png`,`${base}pianorderimg/pia5.png`,`${base}pianorderimg/pia6.png`],
  imageAlt: ['PianOrderの画面'],
  link: ['https://github.com/jino106/pianorder-remaster']
},
{
    slug: 'task-manager',
    title: 'タスク管理Webアプリ',
    date: '2026年7月',
    description: `大学の授業の課題として、個人開発でDjangoを用いたタスク管理Webアプリケーションを開発しました。

    各タスクにはタイトル、メモ、締切、カテゴリー、プロジェクトなどを設定できます。カテゴリーごとにタスクを一覧表示するほか、プロジェクトによる絞り込みや締切順での表示にも対応しています。また、完了したタスクはアーカイブに移動し、必要に応じて未完了の状態に戻すことができます。

    ユーザー認証機能も実装しており、タスクの公開・非公開を設定できます。さらに、django-allauthを使用し、Googleアカウントによるログインにも対応しています。

    バックエンドにはPythonのWebフレームワークであるDjangoを採用し、データベースにはSQLiteを使用しました。フロントエンドにはBootstrapを使用しています。`,
    tags: ['Django', 'Python', 'SQLite', 'Bootstrap'],
    imageUrl: [
        `${base}taskimg/task0.png`,`${base}taskimg/task1.png`,`${base}taskimg/task2.png`,`${base}taskimg/task3.png`,`${base}taskimg/task4.png`,`${base}taskimg/task5.png`,`${base}taskimg/task6.png`,`${base}taskimg/task7.png`,`${base}taskimg/task8.png`,
    ],
    imageAlt: [
        'タスク管理アプリの画面',
    ],
    link: ['https://github.com/ht325ver0/TaskManagerApplication']
},

{
    slug: 'chrome-extension',
    title: 'Command Operation For Chrome',
    date: '2024年10月',
    description: `計算技術研究会（K3）で開催されたハッカソンにて、チームで開発したGoogle Chromeの拡張機能です。

ターミナルのような操作感でブラウザを操作することを目的として制作しました。キーボードショートカットでコマンド入力画面を表示し、コマンドを入力することでGmailやGoogle Drive、YouTubeなどのWebサービスにアクセスできます。

また、翻訳したい言語と文章を指定してGoogle翻訳を開く機能や、任意のコマンド名とURLを登録・削除する機能、登録済みのコマンド一覧を表示する機能も実装しました。

開発にはHTML、CSS、JavaScriptおよびChrome Extensions APIを使用しました。`,
    tags: ['JavaScript', 'HTML', 'CSS', 'Chrome'],
    imageUrl: [
        `${base}extensionimg/ex0.png`,`${base}extensionimg/ex1.png`,`${base}extensionimg/ex2.png`,
    ],
    imageAlt: [
        'Chrome拡張機能のコマンド入力画面',
    ],
    link: ['https://github.com/ht325ver0/hackathon_0_charie']
},

]
