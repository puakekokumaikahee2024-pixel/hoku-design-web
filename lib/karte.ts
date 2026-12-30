/**
 * 『カルテに残らない言葉 ― 大森湾岸医療センター事件簿』の公開ページで使う文面。
 * プライバシーポリシーの記載は製品版 1.0 (1) の実装・設定と照合済み。
 * アプリに SDK や通信機能を足したときは、必ずここも見直すこと。
 */

export const KARTE_EMAIL = "support@hokudesign.app";
/** SITE_URL の既定値は vercel.app のため、このページ群だけ独自ドメインを正とする */
export const KARTE_ORIGIN = "https://hokudesign.app";
export const KARTE_TITLE = "カルテに残らない言葉";
export const KARTE_SUBTITLE = "大森湾岸医療センター事件簿";
export const REFUND_URL = "https://reportaproblem.apple.com/";

export type KarteLang = "ja" | "en";
export type KartePage = "" | "/support" | "/privacy";

/** 文面は日本語と英語のみ。他の言語のURLでは英語を表示する */
export function karteLang(locale: string): KarteLang {
  return locale === "ja" ? "ja" : "en";
}

type Section = { title: string; body: string[]; items?: string[] };
type Faq = { q: string; a: string[]; steps?: string[]; link?: { href: string; label: string } };
type Meta = { title: string; description: string };

type KarteContent = {
  nav: { home: string; support: string; privacy: string; label: string };
  meta: Record<"home" | "support" | "privacy", Meta>;
  home: {
    genre: string;
    /** 改行してよい位置で区切る */
    catchcopy: string[];
    titleNote?: string;
    comingSoon: string;
    platforms: string;
    storyLabel: string;
    storyHeading: string[];
    story: string[];
    heroAlt: string;
    featuresLabel: string;
    features: { image: string; label: string; heading: string[]; body: string; alt: string }[];
    screenshotNote?: string;
    priceLabel: string;
    priceHeading: string;
    plans: { chapters: string; price: string; body: string }[];
    priceNotes: string[];
    specLabel: string;
    specs: [string, string][];
    fiction: string;
  };
  support: {
    heading: string;
    lead: string;
    contactHeading: string;
    contactBody: string;
    contactItems: string[];
    contactCaution: string;
    faqs: { heading: string; items: Faq[] }[];
  };
  privacy: { heading: string; updated: string; lead: string; sections: Section[] };
};

const ja: KarteContent = {
  nav: { home: "作品紹介", support: "サポート", privacy: "プライバシー", label: "作品ページ" },
  meta: {
    home: {
      title: "カルテに残らない言葉 ― 大森湾岸医療センター事件簿 | HOKU Design",
      description:
        "その病院で、何が起きたのか。新人理学療法士の視点で描く、全12章の医療ミステリーアドベンチャー。iPhone・iPad対応。第1〜6章は無料、広告・月額課金はありません。",
    },
    support: {
      title: "サポート｜カルテに残らない言葉 | HOKU Design",
      description:
        "『カルテに残らない言葉』のお問い合わせ先と、購入方法、購入の復元、返金手続き、セーブデータについてのよくあるご質問。",
    },
    privacy: {
      title: "プライバシーポリシー｜カルテに残らない言葉 | HOKU Design",
      description: "iPhone・iPad用ゲーム『カルテに残らない言葉』のプライバシーポリシー。",
    },
  },
  home: {
    genre: "医療ミステリーアドベンチャー",
    catchcopy: ["その病院で、", "何が起きたのか。"],
    comingSoon: "App Store 公開準備中",
    platforms: "iPhone・iPad対応　全12章",
    storyLabel: "物語",
    storyHeading: ["新人理学療法士。", "病院で始まる、", "ひとつの謎。"],
    story: [
      "四月一日。主人公は、大森湾岸医療センターで理学療法士としての最初の日を迎える。",
      "新館と旧館からなる、約三百床の病院。先輩に教わり、患者と向き合い、ノートを埋めていく毎日。その日常の中で、ひとつの謎が始まる。",
      "記録に残ったものと、残らなかったもの。資料を確かめ、人の言葉に耳を傾けながら、病院で起きたことをたどっていく。",
    ],
    heroAlt: "ゲームのタイトル画面。病院の屋上ヘリポートと、湾岸の高速道路、海の向こうの空港が見える",
    featuresLabel: "調べる、確かめる",
    features: [
      {
        image: "/karte/story.jpg",
        label: "物語",
        heading: ["医療現場を舞台に描く、", "全12章。"],
        body: "リハビリテーション室、病棟、廊下。病院の一日を歩くように、物語を読み進めます。",
        alt: "ゲーム画面。平行棒や車椅子が並ぶ、朝のリハビリテーション室",
      },
      {
        image: "/karte/evidence.jpg",
        label: "証拠資料",
        heading: ["何気ない資料も、", "手がかりになる。"],
        body: "資料を開き、細部まで確かめる。手に入れた情報は記録ノートに残り、いつでも読み返せます。",
        alt: "ゲーム画面。病院の周囲を回る屋外歩行練習コースの地図",
      },
      {
        image: "/karte/deduction.jpg",
        label: "情報整理と推理",
        heading: ["記憶と証言を、", "自分の手でつなぎ合わせる。"],
        body: "集めた情報を整理し、推理を進めます。",
        alt: "ゲーム画面。情報を選択肢から選んで整理する画面",
      },
      {
        image: "/karte/map.jpg",
        label: "院内マップ",
        heading: ["病院の中を、", "自分の目で確かめる。"],
        body: "院内マップで、場所と状況を把握します。",
        alt: "ゲーム画面。病院2階を立体的に示した院内マップ",
      },
    ],
    priceLabel: "価格",
    priceHeading: "第6章まで、無料で読めます。",
    plans: [
      { chapters: "第1〜6章", price: "無料", body: "ダウンロードしてすぐに始められます。" },
      {
        chapters: "第7〜12章",
        price: "一括購入",
        body: "一度の購入で、最終章までまとめて解放されます。価格はアプリ内の購入画面でご確認ください。",
      },
    ],
    priceNotes: ["広告なし", "月額課金なし"],
    specLabel: "作品情報",
    specs: [
      ["タイトル", "カルテに残らない言葉 ― 大森湾岸医療センター事件簿"],
      ["ジャンル", "医療ミステリーアドベンチャー"],
      ["対応機種", "iPhone・iPad（iOS / iPadOS 15.0以降）"],
      ["対応言語", "日本語"],
      ["原作・脚本・企画・制作", "MIHO ADACHI"],
      ["著作権", "© 2026 HOKU Design"],
    ],
    fiction: "本作品はフィクションです。実在の人物、団体、施設、事件とは関係ありません。",
  },
  support: {
    heading: "サポート",
    lead: "ゲームの操作、購入、不具合についてのご案内です。",
    contactHeading: "お問い合わせ",
    contactBody: "下のよくあるご質問で解決しないときは、こちらのメールアドレスまでご連絡ください。次の内容を添えていただくと、状況を確認しやすくなります。",
    contactItems: [
      "お使いの機種（例：iPhone 13）",
      "iOS / iPadOS のバージョン",
      "困っている内容と、起きた章や画面",
    ],
    contactCaution: "Apple Accountのパスワードやクレジットカード番号は送らないでください。",
    faqs: [
      {
        heading: "購入について",
        items: [
          {
            q: "無料で遊べるのはどこまでですか？",
            a: ["第1章から第6章までは無料です。第7章から第12章は、一度の購入でまとめて解放されます。広告や月額課金はありません。"],
          },
          {
            q: "第7〜12章はどうやって購入しますか？",
            a: ["第6章を読み終えたときに表示される購入画面、またはタイトル画面から購入できます。"],
            steps: [
              "タイトル画面で「第7〜12章を解放」をタップします。",
              "表示された価格を確認し、購入ボタンをタップします。価格が出ないときは、通信状況を確認して「価格を取得」をタップしてください。",
              "Appleの確認画面で購入を承認します。",
            ],
          },
          {
            q: "「承認待ちです」と表示されます。",
            a: ["ファミリー共有の「承認と購入のリクエスト」などで、購入の承認を待っている状態です。承認が完了すると自動で反映されます。"],
          },
          {
            q: "機種変更や再インストールのあと、購入を復元するには？",
            a: ["購入時と同じApple Accountでサインインした端末で、次の操作をしてください。追加の料金はかかりません。"],
            steps: [
              "インターネットに接続します。",
              "タイトル画面で「購入を復元」をタップします。",
              "Apple Accountの確認を求められたら、画面の案内に従ってください。",
            ],
          },
          {
            q: "返金してほしいときは？",
            a: [
              "App Storeでの購入の返金は、Appleが受け付け、可否を判断します。HOKU Designでは返金の処理を行えません。下記のAppleのページにサインインし、「返金をリクエストする」を選んで手続きしてください。",
              "返金されると第7〜12章は再び利用できなくなります。第1〜6章は引き続き無料で遊べます。",
            ],
            link: { href: REFUND_URL, label: "Apple「問題を報告する」" },
          },
        ],
      },
      {
        heading: "セーブデータについて",
        items: [
          {
            q: "進行状況はどのように保存されますか？",
            a: ["物語の進行に合わせて、端末内に自動で保存されます。アプリを閉じるときや、別のアプリに切り替えたときにも保存されます。タイトル画面の「つづきから」で再開できます。"],
          },
          {
            q: "別の端末にセーブデータを引き継げますか？",
            a: [
              "アプリには、端末間でセーブデータを同期・転送する機能はありません。「購入を復元」で戻るのは第7〜12章の購入だけで、進行状況は戻りません。",
              "セーブデータは、お使いの端末の設定によってiCloudなどの端末バックアップに含まれる場合があります。バックアップからの復元はAppleの機能によるもので、進行状況が戻ることは保証できません。",
            ],
          },
          {
            q: "アプリを削除するとどうなりますか？",
            a: ["アプリを削除すると、端末内のセーブデータも削除されます。購入した第7〜12章は「購入を復元」で再び利用できます。"],
          },
          {
            q: "「はじめから」を選ぶと、続きのデータはどうなりますか？",
            a: ["確認画面のあと、現在の続きに代えて第1章から始まります。元の続きには戻れないため、前の章を読み返したいときは「章再プレイ」をお使いください。"],
          },
          {
            q: "「保存できませんでした」と表示されます。",
            a: ["端末の空き容量が不足している可能性があります。容量を空けてから「再試行」をタップしてください。"],
          },
        ],
      },
      {
        heading: "その他",
        items: [
          {
            q: "オフラインでも遊べますか？",
            a: ["物語はオフラインでも読み進められます。価格の取得、購入、購入の復元にはインターネット接続が必要です。"],
          },
          {
            q: "日本語以外の言語に対応していますか？",
            a: ["ゲーム本編の対応言語は日本語のみです。"],
          },
        ],
      },
    ],
  },
  privacy: {
    heading: "プライバシーポリシー",
    updated: "制定日：2026年12月30日",
    lead: "HOKU Designが提供するiPhone・iPad用ゲーム『カルテに残らない言葉 ― 大森湾岸医療センター事件簿』（以下「本アプリ」）での情報の取り扱いを説明します。",
    sections: [
      {
        title: "1. 収集する情報",
        body: [
          "本アプリは、氏名、メールアドレス、位置情報、連絡先、写真、広告識別子などの個人情報を収集しません。会員登録やログインもありません。",
          "HOKU Designは、本アプリの利用状況や進行状況を受け取るサーバーを運用していません。",
        ],
      },
      {
        title: "2. 端末内に保存する情報",
        body: ["本アプリは、ゲームを続けるために次の情報を端末内のアプリ専用領域に保存します。HOKU Designに送信することはありません。"],
        items: [
          "物語の進行状況、選択や回答、確認した資料の記録",
          "章再プレイと音楽鑑賞の解放状況",
          "文字サイズ、音量などの表示・音の設定",
        ],
      },
      {
        title: "3. 端末のバックアップ",
        body: [
          "端末内に保存した情報は、お使いの端末の設定によっては、iCloudなどの端末バックアップに含まれる場合があります。バックアップはAppleの機能であり、HOKU Designがその内容を見ることはできません。",
        ],
      },
      {
        title: "4. アプリ内購入",
        body: [
          "第7〜12章の購入と復元には、AppleのStoreKitを使用します。商品情報の取得、購入、購入状況の確認のために、端末とAppleの間で通信が行われます。",
          "決済はAppleが処理します。HOKU Designが、クレジットカード番号などの支払い情報やApple Accountのパスワードを受け取ることはありません。本アプリは、購入済みかどうかをAppleの署名付き取引情報で確認し、章の解放だけに使用します。購入状況を本アプリのセーブデータに記録したり、HOKU Designに送信したりすることはありません。",
          "HOKU Designは、Appleから開発者向けに提供される売上などの集計情報を確認することがあります。Appleでの情報の取り扱いは、Appleのプライバシーポリシーをご確認ください。",
        ],
      },
      {
        title: "5. 解析・広告・外部SDK",
        body: [
          "本アプリは、アクセス解析、広告、利用者の追跡を行いません。これらを目的とした外部SDKも組み込んでいません。",
          "本アプリはゲームエンジンUnityで制作していますが、Unityの解析機能とクラッシュ報告機能は無効にしています。",
        ],
      },
      {
        title: "6. クラッシュ情報",
        body: [
          "本アプリには、クラッシュ情報をHOKU Designへ送信する独自の機能はありません。",
          "端末の設定でアプリの開発者との解析データの共有を許可している場合、Appleが収集したクラッシュ情報などを、HOKU DesignがAppleを通じて閲覧できることがあります。共有するかどうかは、端末の設定でいつでも変更できます。",
        ],
      },
      {
        title: "7. お問い合わせでお預かりする情報",
        body: [
          "メールでお問い合わせいただいた場合、メールアドレス、お名前（記載がある場合）、お知らせいただいた内容を受け取ります。これらは、回答と不具合の確認のためだけに使用します。",
          "メールの送受信と保管には、外部のメールサービスを利用しています。そのほかには、法令に基づく場合を除き、ご本人の同意なく第三者に提供しません。",
        ],
      },
      {
        title: "8. データの保持と削除",
        body: ["情報の種類ごとの保持期間と削除方法は次のとおりです。"],
        items: [
          "端末内のセーブデータと設定：本アプリを端末から削除するまで保持されます。削除するには、本アプリを端末から削除してください。端末の設定にある「Appを取り除く」では、データは削除されずに残ります。",
          "端末バックアップ内のデータ：Appleの仕組みで保持されます。端末またはiCloudの設定から、ご自身で削除できます。",
          "購入の記録：Appleが保持します。HOKU Designでは削除できません。",
          "お問い合わせのメール：回答と不具合の確認に必要な期間保管し、不要になったら削除します。削除を希望されるときは、下記のメールアドレスまでご連絡ください。法令で保存が必要なものを除き、削除します。",
        ],
      },
      {
        title: "9. このウェブサイトについて",
        body: ["このページを掲載しているHOKU Designのウェブサイトでは、閲覧状況を把握するためにVercel Web Analyticsを使用しています。本アプリには含まれていません。"],
      },
      {
        title: "10. 改定",
        body: ["本アプリの機能や情報の取り扱いが変わるときは、このページの内容を改定し、日付を更新します。"],
      },
    ],
  },
};

const en: KarteContent = {
  nav: { home: "About the game", support: "Support", privacy: "Privacy", label: "Game pages" },
  meta: {
    home: {
      title: "カルテに残らない言葉 (Karte ni Nokoranai Kotoba) | HOKU Design",
      description:
        "What happened in that hospital? A 12-chapter medical mystery adventure for iPhone and iPad, seen through the eyes of a new physical therapist. Chapters 1–6 are free, with no ads or subscriptions. Japanese only.",
    },
    support: {
      title: "Support – カルテに残らない言葉 | HOKU Design",
      description:
        "Contact details and answers about purchases, restoring purchases, refunds, and save data for the game カルテに残らない言葉.",
    },
    privacy: {
      title: "Privacy Policy – カルテに残らない言葉 | HOKU Design",
      description: "Privacy policy for the iPhone and iPad game カルテに残らない言葉.",
    },
  },
  home: {
    genre: "A medical mystery adventure",
    catchcopy: ["What happened", "in that hospital?"],
    titleNote: "Karte ni Nokoranai Kotoba: “Words that don’t remain in the chart”",
    comingSoon: "Coming to the App Store",
    platforms: "iPhone and iPad · 12 chapters · Japanese only",
    storyLabel: "Story",
    storyHeading: ["A new physical therapist.", "A mystery that begins", "in a hospital."],
    story: [
      "April 1. The protagonist starts a first day as a physical therapist at Omori Bayside Medical Center.",
      "It is a hospital of about 300 beds, with a new wing and an old one. The days fill up with advice from senior staff, time with patients, and page after page of notes. Then, in the middle of that routine, a mystery begins.",
      "Some things were written down. Others were not. Check the documents, listen to what people say, and trace what happened in the hospital.",
    ],
    heroAlt: "The game’s title screen: a hospital rooftop helipad, a bayside expressway, and an airport across the water",
    featuresLabel: "Look closely",
    features: [
      {
        image: "/karte/story.jpg",
        label: "Story",
        heading: ["Twelve chapters", "set in a working hospital."],
        body: "The rehabilitation room, the wards, the corridors: read on as if you were walking through a day at the hospital.",
        alt: "Game screen: a rehabilitation room in the morning, with parallel bars and wheelchairs",
      },
      {
        image: "/karte/evidence.jpg",
        label: "Evidence",
        heading: ["Even an ordinary document", "can be a clue."],
        body: "Open each document and check the details. What you find is kept in your notebook, ready to reread at any time.",
        alt: "Game screen: a map of an outdoor walking course around the hospital",
      },
      {
        image: "/karte/deduction.jpg",
        label: "Deduction",
        heading: ["Piece together memory", "and testimony yourself."],
        body: "Organize the information you have gathered and work through your reasoning.",
        alt: "Game screen: sorting information by choosing from options",
      },
      {
        image: "/karte/map.jpg",
        label: "Hospital map",
        heading: ["See the hospital", "with your own eyes."],
        body: "Use the map to understand where you are and what is around you.",
        alt: "Game screen: a three-dimensional map of the hospital’s second floor",
      },
    ],
    screenshotNote: "The game’s text and interface are in Japanese only.",
    priceLabel: "Price",
    priceHeading: "Read through Chapter 6 for free.",
    plans: [
      { chapters: "Chapters 1–6", price: "Free", body: "Download the game and start right away." },
      {
        chapters: "Chapters 7–12",
        price: "One-time purchase",
        body: "A single purchase unlocks everything through the final chapter. The price is shown on the purchase screen in the app.",
      },
    ],
    priceNotes: ["No ads", "No subscription"],
    specLabel: "Details",
    specs: [
      ["Title", "カルテに残らない言葉 ― 大森湾岸医療センター事件簿"],
      ["Genre", "Medical mystery adventure"],
      ["Devices", "iPhone and iPad (iOS / iPadOS 15.0 or later)"],
      ["Language", "Japanese only"],
      ["Original story, script, planning and production", "MIHO ADACHI"],
      ["Copyright", "© 2026 HOKU Design"],
    ],
    fiction: "This is a work of fiction. It has no connection to any real person, organization, facility, or incident.",
  },
  support: {
    heading: "Support",
    lead: "Help with playing the game, purchases, and problems. The game itself is in Japanese only, so button names are given in Japanese with a translation.",
    contactHeading: "Contact us",
    contactBody: "If the answers below don’t help, email us. It is easier for us to look into a problem if you include:",
    contactItems: [
      "Your device (for example, iPhone 13)",
      "Your iOS or iPadOS version",
      "What went wrong, and in which chapter or on which screen",
    ],
    contactCaution: "Please don’t send your Apple Account password or credit card number.",
    faqs: [
      {
        heading: "Purchases",
        items: [
          {
            q: "How much of the game is free?",
            a: ["Chapters 1 to 6 are free. A single purchase unlocks Chapters 7 to 12 together. There are no ads and no subscription."],
          },
          {
            q: "How do I buy Chapters 7–12?",
            a: ["You can buy them from the purchase screen shown when you finish Chapter 6, or from the title screen."],
            steps: [
              "On the title screen, tap 「第7〜12章を解放」 (Unlock Chapters 7–12).",
              "Check the price and tap the purchase button. If no price appears, check your connection and tap 「価格を取得」 (Get price).",
              "Approve the purchase on Apple’s confirmation screen.",
            ],
          },
          {
            q: "The app says 「承認待ちです」 (Waiting for approval).",
            a: ["The purchase is waiting for approval, for example through Ask to Buy in Family Sharing. It is applied automatically once approved."],
          },
          {
            q: "How do I restore my purchase on a new device or after reinstalling?",
            a: ["Use a device signed in to the same Apple Account you bought with. You won’t be charged again."],
            steps: [
              "Connect to the internet.",
              "On the title screen, tap 「購入を復元」 (Restore purchase).",
              "If you are asked to confirm your Apple Account, follow the instructions on screen.",
            ],
          },
          {
            q: "How do I get a refund?",
            a: [
              "Apple receives and decides on refund requests for App Store purchases. HOKU Design cannot process refunds. Sign in to Apple’s page below and choose “Request a refund.”",
              "After a refund, Chapters 7–12 are locked again. Chapters 1–6 remain free to play.",
            ],
            link: { href: REFUND_URL, label: "Apple: Report a Problem" },
          },
        ],
      },
      {
        heading: "Save data",
        items: [
          {
            q: "How is my progress saved?",
            a: ["Progress is saved automatically on your device as the story advances, and also when you close the app or switch to another one. Tap 「つづきから」 (Continue) on the title screen to resume."],
          },
          {
            q: "Can I move my save data to another device?",
            a: [
              "The app has no feature for syncing or transferring save data between devices. Restoring a purchase brings back Chapters 7–12 only, not your progress.",
              "Depending on your settings, save data may be included in a device backup such as iCloud Backup. Restoring from a backup is an Apple feature, and we can’t guarantee that your progress will come back.",
            ],
          },
          {
            q: "What happens if I delete the app?",
            a: ["Deleting the app also deletes the save data on that device. You can get Chapters 7–12 back with 「購入を復元」 (Restore purchase)."],
          },
          {
            q: "What happens to my progress if I choose 「はじめから」 (New game)?",
            a: ["After a confirmation screen, the game starts from Chapter 1 in place of your current progress, and you can’t go back to it. To reread earlier chapters, use 「章再プレイ」 (Replay chapters) instead."],
          },
          {
            q: "The app says 「保存できませんでした」 (Could not save).",
            a: ["Your device may be low on storage. Free up some space, then tap 「再試行」 (Retry)."],
          },
        ],
      },
      {
        heading: "Other",
        items: [
          {
            q: "Can I play offline?",
            a: ["You can read the story offline. You need an internet connection to load the price, buy, or restore a purchase."],
          },
          {
            q: "Is the game available in English?",
            a: ["No. The game is in Japanese only."],
          },
        ],
      },
    ],
  },
  privacy: {
    heading: "Privacy Policy",
    updated: "Effective December 30, 2026",
    lead: "This policy explains how information is handled in カルテに残らない言葉 ― 大森湾岸医療センター事件簿 (the “App”), a game for iPhone and iPad provided by HOKU Design.",
    sections: [
      {
        title: "1. Information we collect",
        body: [
          "The App does not collect personal information such as your name, email address, location, contacts, photos, or advertising identifier. There is no account to create and no login.",
          "HOKU Design does not operate a server that receives your usage or progress in the App.",
        ],
      },
      {
        title: "2. Information stored on your device",
        body: ["To let you continue the game, the App stores the following in its own storage area on your device. It does not send this information to HOKU Design."],
        items: [
          "Story progress, choices and answers, and which materials you have viewed",
          "Which chapters and music tracks are unlocked for replay",
          "Display and sound settings, such as text size and volume",
        ],
      },
      {
        title: "3. Device backups",
        body: [
          "Depending on your settings, information stored on your device may be included in a device backup such as iCloud Backup. Backups are an Apple feature, and HOKU Design cannot see their contents.",
        ],
      },
      {
        title: "4. In-app purchase",
        body: [
          "The App uses Apple’s StoreKit to sell and restore Chapters 7–12. Your device communicates with Apple to load product information, make a purchase, and check its status.",
          "Apple processes the payment. HOKU Design does not receive payment details such as your credit card number, or your Apple Account password. The App checks Apple’s signed transaction information to see whether you own the purchase, and uses it only to unlock chapters. It does not record your purchase status in its save data or send it to HOKU Design.",
          "HOKU Design may view aggregated information, such as sales, that Apple provides to developers. See Apple’s privacy policy for how Apple handles your information.",
        ],
      },
      {
        title: "5. Analytics, advertising, and third-party SDKs",
        body: [
          "The App does not use analytics, show ads, or track you, and it contains no third-party SDKs for those purposes.",
          "The App is built with the Unity game engine. Unity’s analytics and crash reporting features are turned off.",
        ],
      },
      {
        title: "6. Crash information",
        body: [
          "The App has no feature of its own that sends crash information to HOKU Design.",
          "If you have allowed your device to share analytics with app developers, HOKU Design may be able to view crash information and similar data that Apple collects. You can change this at any time in your device settings.",
        ],
      },
      {
        title: "7. When you contact us",
        body: [
          "If you email us, we receive your email address, your name if you include it, and the details you send. We use them only to reply and to look into the problem.",
          "We use an external email service to send, receive, and store email. Beyond that, we do not give this information to third parties without your consent, except where required by law.",
        ],
      },
      {
        title: "8. Data retention and deletion",
        body: ["How long each type of information is kept, and how to delete it:"],
        items: [
          "Save data and settings on your device: kept until you delete the App. To delete them, delete the App from your device. The “Offload App” option in your device settings does not delete this data.",
          "Data in device backups: kept by Apple’s backup features. You can delete it yourself in your device or iCloud settings.",
          "Purchase records: kept by Apple. HOKU Design cannot delete them.",
          "Support emails: kept for as long as we need them to reply and look into the problem, then deleted. To ask us to delete them sooner, email the address below. We will delete them unless the law requires us to keep them.",
        ],
      },
      {
        title: "9. This website",
        body: ["The HOKU Design website, where this page is published, uses Vercel Web Analytics to understand how it is visited. It is not part of the App."],
      },
      {
        title: "10. Changes",
        body: ["If the App’s features or the way it handles information change, we will revise this page and update the date."],
      },
    ],
  },
};

export const KARTE: Record<KarteLang, KarteContent> = { ja, en };
