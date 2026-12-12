# HabitFlow

React Native / Expo / TypeScript で作成した、毎日の習慣を記録・可視化するモバイルアプリです。

シンプルな操作で習慣の達成を記録し、7日間・30日間の達成率や連続日数を確認できます。

## 主な機能

- **習慣の追加・編集・削除** — 名前・絵文字・テーマカラーを設定
- **ワンタップで記録** — 今日の画面で習慣をタップするだけで完了 / 未完了を切り替え
- **達成率の表示** — 習慣ごとに7日間 / 30日間の達成率を自動集計
- **連続日数の表示** — 現在の連続達成日数を確認
- **直近7日間の達成状況表示** — 1週間の記録をドットで一覧表示
- **ローカル保存** — AsyncStorage によるオフライン完結のデータ永続化

## 技術スタック

| カテゴリ       | 技術                         |
| -------------- | ---------------------------- |
| フレームワーク | React Native + Expo (SDK 58) |
| 言語           | TypeScript                   |
| ルーティング   | Expo Router                  |
| 状態管理       | Zustand                      |
| 永続化         | AsyncStorage                 |

## 設計上のポイント

### ストアは薄く、集計ロジックは外に分離

Zustand のストアには state と actions のみを持たせ、達成率や連続日数などの集計処理は `src/utils/selectors.ts` に分離しています。
状態管理と参照ロジックの責務を分けることで、ストアの肥大化を防いでいます。

### 追加画面と編集画面でフォームを共通化

習慣の追加と編集には同じ `HabitForm` コンポーネントを利用し、重複した UI やロジックを避けています。
ライブプレビューにより、入力内容を確認しながら操作できます。

### 機能を絞り、ローカル完結で構成

初期実装ではサーバー連携や認証機能は持たせず、AsyncStorage によるローカル完結の構成にしています。
機能を絞ることで、小規模でも破綻しにくい構成を優先しました。

## セットアップ

### 前提条件

- Node.js 26（`.nvmrc`と`package.json`の`engines`で指定しています）
- 動作確認には、Expo SDK 58に対応したExpo Go

### インストールと起動

```bash
git clone https://github.com/tsk-brc/habitflow-mobile.git
cd habitflow-mobile
npm install
npx expo start
```

Expo Go アプリで QR コードを読み取るか、`i` で iOS シミュレーター、`a` で Android エミュレーターを起動できます。

## テスト

```bash
npm test                # 全テスト実行
npm test -- --coverage  # カバレッジを計測して実行
npm run check           # lint・フォーマット・型・Expo SDKの版のチェックと、全テスト
```

テストは、タイムゾーンを`America/Los_Angeles`にして実行します。日付をUTCとして読む誤りは、日本時間では日付がずれず見つからないためです。

`--coverage`を付けると、`coverage/index.html`にレポートを出力します。CIでは、testジョブの成果物（Artifacts）の`coverage`からレポートをダウンロードできます。行と分岐のカバレッジの数字は、PRのコメントと、CIの実行結果のSummaryにも表示されます。PRのコメントは、pushのたびに最新の数字に書き換わります。

`npm run check`は、CIのlintジョブとtestジョブのチェックを手元でまとめて実行します。CIではこのほかに、`npx expo-doctor`と`npm audit`も実行します。Expo SDKの版のチェック（`npx expo install --check`）は、Expoのサーバーから正しい版を取得するため、ネットワークにつながっている必要があります。

## ライセンス

[MIT](LICENSE)
