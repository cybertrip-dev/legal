/** 収益化モデル。サポートページの「Subscription / Purchases」節の出し分けに使う。 */
/** "both" はサブスクと買い切りの両方を売るゲーム（2026-12 時点で wire-nerve のみ）。 */
export type PurchaseModel = "subscription" | "onetime" | "both" | "none";

/** 端末機能の利用許可。プライバシーポリシーに開示義務がある項目のみ。 */
export type Permission =
  | "camera"
  | "microphone"
  | "motion"
  | "location"
  | "notifications"
  | "photos"
  | "contacts"
  | "health";

/**
 * 1ゲーム分のページ生成に必要な事実。data/games.json の各要素。
 *
 * 文面は英語（App Store 提出先が英語のため）。genre と mechanic は
 * テンプレートの穴に文法的に収まる形で書く:
 *
 *   Thanks for playing {title}, {genre}. {mechanic}
 *   Your {storedData} are saved only on your device.
 */
export interface Game {
  /** リポジトリ名 = 生成されるディレクトリ名 = URL のパス。 */
  slug: string;
  /** 表示名。各ゲームの capacitor.config.json の appName が正。 */
  title: string;
  /** "a"/"an" で始まる名詞句。末尾にピリオドを付けない。 */
  genre: string;
  /** プレイヤーが実際に何をするか。ピリオドで終わる1〜2文。 */
  mechanic: string;
  /** localStorage に保存される物の列挙。"and settings" で終える。 */
  storedData: string;
  /** ネットワーク無しで遊べるか。 */
  offlinePlayable: boolean;
  /** AdMob のバナー / インタースティシャルを出すか。 */
  hasAds: boolean;
  /** 任意視聴のリワード広告があるか。 */
  hasRewardedAds: boolean;
  purchaseModel: PurchaseModel;
  /**
   * 購入できる物を括弧に収まる形で列挙したもの。例: "Remove Ads, themes, and the bundle"。
   * "All purchases ({purchaseItems}) are one-time..." の穴に入る。
   * 列挙が不要なら空文字（括弧ごと省略される）。
   */
  purchaseItems: string;
  /**
   * サブスクが広告を消す以外にくれる物。動詞句で、末尾にピリオドを付けない。例: "unlocks the 10 pro stages"。
   * "removes all ads and {subscriptionPerk}." の穴に入る。purchaseModel が "subscription" のときだけ使える。
   * 無ければ「"Remove Ads" サブスクは広告を消す」という従来の文面のまま（他のゲームのページは変わらない）。
   */
  subscriptionPerk?: string;
  /**
   * ゲーム内とストアでのサブスクの名前。例: "Premium"。purchaseModel が "subscription" のときだけ使える。
   * 無ければ、subscriptionPerk 無しは "Remove Ads"、有りは名前なし（従来の文面のまま）。
   */
  subscriptionName?: string;
  /**
   * 広告 SDK が自動で集めるデータ（IP アドレスからのおおよその位置・操作・クラッシュ/診断・端末の識別子）を
   * 項目ごとに書く。Google Play の「データ セーフティ」の申告と内容をそろえるゲームで true にする。
   */
  adDataDetails?: boolean;
  /**
   * AdMob メディエーションの入札に Meta Audience Network と Pangle が加わっているか。
   * 渡りうるデータと、両社のポリシーへのリンクを足す。
   */
  adPartners?: boolean;
  /**
   * 欧州での広告の同意を、ゲームの中で変えられる場所。例: "Settings → Ad privacy choices"。
   * 無ければ触れない（従来の文面のまま）。
   */
  adConsentMenu?: string;
  /**
   * 広告を、日本の App Store から入れたときにだけ出すゲームで true にする。欧州の同意ダイアログの項目を、
   * 「ほかの国と地域のストアでは広告を出さず、広告 SDK も始めない」に置き換える。無ければ従来の文面のまま。
   */
  adsJapanStorefrontOnly?: boolean;
  /**
   * 「Advertising」の終わりに足す文。全画面の広告がどこで出るかや、広告の報告のしかたなど、そのゲームだけの
   * 事情を書く。大文字で始まり、ピリオドで終わる文。無ければ従来の文面のまま。
   */
  adNote?: string;
  /**
   * 「Data we store on your device」に足す段落。端末のバックアップに入ることや、前の大きな版から
   * データをどう引き継ぐかなど、そのゲームだけの事情を書く。大文字で始まり、ピリオドで終わる文。
   */
  storageNote?: string;
  /** 実際に要求する端末機能。無ければ空配列。 */
  permissions: Permission[];
  /** Google Play でも配信しているか。広告 ID・Play Billing・Play での解約方法の記述を足す。 */
  android?: boolean;
  /**
   * ページを手書きで維持していて、生成で上書きしてはいけない場合だけ true。
   *
   * games.json に載っていないディレクトリは `make generate` が孤児として削除する。
   * つまり手書きページを載せずに置いておくことはできず、載せれば上書きされる —
   * 実際 blinks の手書きページはこの板挟みで一度消えている。この旗は
   * 「載せる（索引に出る・掃除の対象外）が、生成はしない」を表す。
   */
  handWritten?: boolean;
  /**
   * このゲームのプライバシーポリシーだけ文面が変わったときの「Last updated」。
   * 無ければ games.json 全体の lastUpdated を使う。全ページの日付を動かさずに済む。
   */
  lastUpdated?: string;
}

export interface GamesFile {
  /** 全ページ共通の「Last updated」。文面を変えたときだけ更新する。 */
  lastUpdated: string;
  publisher: string;
  contactEmail: string;
  games: Game[];
}
