# ChatGPT / Codex 連携手順

対象: awoipsy0213-svg/soul-rush。2026-12-04の開始基準はCLASSIC 0.8.8、main fe5f6a72edcc6a76e8b544110ecdc7fcb51c8d9b。
基準CI: https://github.com/awoipsy0213-svg/soul-rush/actions/runs/46913546197
基準公開: https://github.com/awoipsy0213-svg/soul-rush/actions/runs/46913543857
両方成功を確認。基準は履歴であり、次の作業前には最新mainとCIを再確認する。

## 役割と進行
1. ChatGPT: 原作資料の評価・仕様整理・優先順位・Issue作成・PRレビュー・統合判断。
2. Codex: 指定タスクの調査、実装、実ブラウザを含むテスト、修正、PR作成。
3. GitHub: コード・仕様・Issue・PR・CIを共通記録にする。
4. 統合担当: 合格した候補のSHA、mainとの競合、変更の整合を確認してからmainに統合。main CIとGitHub Pages公開を別々に確認。
5. 人間: 初回のCodex/GitHub接続許可、仕様変更やリスクのある変更の判断。

現時点でChatGPTのこの会話からCodex Cloudタスクを直接作成・起動する連携は未設定。初回はCodex UIからタスクを実行し、PR URLまたはIssue番号をこの会話に返す。GitHubを介して以降の作業を引き継ぐ。

## Codex Cloudの初回設定
- https://chatgpt.com/codex を同じChatGPTアカウントで開く。デスクトップ/Webで環境を作成・公開する。
- GitHubの接続・リポジトリ利用許可を確認し、awoipsy0213-svg/soul-rush を含める。環境名は soul-rush-classic。対象は最新main。連携準備PRが未統合なら、先にそのブランチを指定してAGENTS.mdとタスク表を参照するか、統合後にmainを使用する。
- Node.js 22、Chrome/Chromiumが実行できることを環境準備時に確認。必要ならCHROME_BINを実行ファイルパスに設定。外部ネットワークは初期状態のままでよい。追加APIキー・課金設定は不要。ブラウザがない場合は準備段階で導入するかCIで検証し、ローカル実行不可と明記する。
- 現行は静的HTML/JSでpackage.jsonなし。npm installは不要。CIコマンドはAGENTS.md参照。手動表示: リポジトリルートで python -m http.server 8000 を実行して http://localhost:8000/ を開く。検証は demo=29/20/30/60/80 等の専用セーブ非書込モードを優先。
- 参考: https://help.openai.com/ja-jp/articles/20001545-using-codex-cloud 、https://developers.openai.com/codex/guides/agents-md

## 最初の作業
docs/CODEX_TASKS.md の SR-001 を1件だけ着手する。実行環境と現行テストをまず確認し、表示・ゲーム結果が変わらない小規模な分割を1PRに限定する。複数担当が同じHTMLを変更する状態を避ける。SR-002以降は依存関係を満たしてから起動。

## PRとリリース条件
- 作業開始時のbase SHA、Issue、変更範囲を明記。既存の未統合PR（古いCLASSIC開発PRを含む）は自動でマージしない。
- mainへの直接push/force push禁止。別ブランチとPRで差分レビュー。複数PRが同じ箇所を触るなら先行PRを統合後に再ベースして再テスト。
- GitHub Actions `Game engine tests` の全工程（マスター同期、原作資料整合、全Node試験、旧版/CLASSIC実ブラウザ、オフライン）を候補SHAで成功させる。スクリーンショットはCI artifactに保存。実機・原作との比較は別枠。
- 統合後に main のテスト、Pages デプロイ、公開URL、対象版表示を確認する。リリース担当のみバージョン/キャッシュを調整。
- 分割時はHTMLを直接開く既存運用、PWAキャッシュ、テストが抽出するscript id、ブラウザ試験HTTP許可パスを維持する。生成方式を採る場合は生成物と元ファイルの一致チェックを先に用意し、依存のない小さな一歩から始める。

## 結果の記録
Issue/PRを作業状況の正本とする。CODEX_TASKS.mdは優先順位と依存関係のみ、CHANGELOG.mdはリリース、classic/FIDELITY.mdは原作証拠、classic/VISUAL_AUDIT.mdは画面比較の記録を担当する。既存のlegacy仕様書をCLASSIC仕様として扱わない。
