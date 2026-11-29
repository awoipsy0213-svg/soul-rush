# Web公開記録

2026-11-27 / v0.2.0

- ゲーム本体、戦闘テスト、README、変更履歴、manifest、Service Worker、テストワークフロー、.nojekyll は配布元 v0.2.0 と Git blob SHA が一致。
- ホーム画面用の PNG 2点は、転送上の制約により元の図柄を減色・再構成した版（192px / 512px）。ゲーム画面内のキャラクター・魂アイコンには変更なし。
- ローカルの Node.js テスト：11/11 合格。
- GitHub Pages は Settings > Pages > Deploy from a branch > main / (root) で有効化する。
- 公開URL予定：https://awoipsy0213-svg.github.io/soul-rush/
- GitHub Actionsの結果、公開URLの表示、iPhone実機、オフライン動作は公開後に確認する。

## 本番統合 v0.6.2

- ルートURLは24秒CLASSICへ遷移。旧版は /legacy.html または /?mode=legacy。
- CLASSICは soul_rush_classic_v9、旧版は soul_rush_prototype_v9 とそれぞれの旧キーを保持。起動ルーターはストレージに触れない。異版JSONの読み込みを拒否。
- root manifestのid/start_url/scopeは従来の ./ のまま。両版・既存素材をroot workerにキャッシュし、classic workerも維持。初回・更新時はオンライン接続が必要。旧キャッシュのみのオフライン端末はオンライン再起動で更新する。
- CI: node scripts/sync-balance.cjs --check / node scripts/check-classic.cjs / node --test tests/*.test.cjs / 両版の Chromium UI試験 / 本番ルートとオフライン往復を試験。
- 切り戻しは統合コミットを revert（非破壊）し、キャッシュバージョンを新規に進める。セーブキーの削除・初期化は不要。旧版直接URLは既存端末の避難先。
- GitHub Pagesのmain自動公開は既存通り。CIとPagesの完了はActionsを確認。原作実機・iPhone実機は別途検証。

## 本番改修 v0.6.3
- 本番入口・旧版URL・両セーブキーを維持。結果画面のみ変更。root/classicキャッシュを更新。新規フィルタ・集約の回帰とChromium結果画面を確認対象に追加。
