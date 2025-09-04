# AIゴロ帳 MVP（Next.js + OpenAI）

## セットアップ
```bash
pnpm i  # または npm i / yarn
cp .env.example .env.local
# .env.local に OPENAI_API_KEY を設定
pnpm dev
```

## 仕様（MVP）
- 単語→語呂3案→画像1枚を生成
- 履歴は localStorage に保存（最大50件）
- 無料枠：1日5回（語呂生成成功時にカウント）

## 環境変数
- `OPENAI_API_KEY`: OpenAIのAPIキー

## 注意
- 画像APIは `gpt-image-1` を使用（SDKがURLで返す場合とbase64で返す場合の両対応）。
- コスト抑制のため画像は「候補を選んだ時のみ」生成します。

## 開き方（ワンクリック起動）

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](
https://codespaces.new/pythonkaifa479-netizen/goro_mvp_share?quickstart=1
)
