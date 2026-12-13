import type { ProductCardProps } from '@/types'

export const products: ProductCardProps[] = [
  {
    slug: 'portfolio-site',
    title: 'posレジアプリケーション',
    date: '2025年10月',
    description: '学園祭の模擬店で焼き鳥を販売するために開発したposレジアプリです。レジ担当と調理担当が別々の端末で作業することを想定し、会計時に発行した注文番号で、調理、呼び出し、商品の受け渡しまでを管理できるようにしました。\n\nレジ画面では、焼き鳥の部位・味・本数を選んで注文を入力します(画像1枚目)。セット割引とお釣りは自動で計算され、会計を確定すると、お客様に渡す番号札の番号が表示されます(画像4枚目)。調理担当の画面では、注文ごとの内容に加え、調理待ちの注文を集計した部位別の本数を確認できます。次にどの部位を何本焼く必要があるかを、ひと目で把握できるようにした点が工夫です(画像5枚目)。\n\n 焼き上がった注文を「呼び出し中」に切り替えると、お客様向けのディスプレイに反映されます。ディスプレイでは「調理中」と「お渡し待ち」の番号を分けて表示し、新しく呼び出した番号は一時的に色を変えて見つけやすくしました(画像6枚目)。売上画面では、日付ごとの売上総額、平均客単価、販売本数に加え、部位ごとの販売本数も確認できます(画像7枚目)。\n\n アプリはFlutter（Dart）で開発し、カートや注文一覧の状態管理にはRiverpodを使用しました。注文データはSupabaseに保存し、Supabase Realtimeで注文の追加や状態の変更を各画面に自動で反映しています。Web版はFirebase Hostingで公開しました。',
    tags: ['Flutter','Supabase'],
    imageUrl: ['/posimg/pos1.png','/posimg/pos2.png','/posimg/pos3.png','/posimg/pos4.png','/posimg/pos5.png','/posimg/pos6.png','/posimg/pos7.png'],
    imageAlt: ['レジの画面'],
  },
]
