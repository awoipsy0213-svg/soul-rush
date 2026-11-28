# CLASSIC 0.3.0 原作照合台帳

比較対象: Rune Rider (111%, 2017)。主に2017年11月のVer.1.9攻略。
これは独立再構築版であり、原作データ・コード・画像の完全複製ではない。掲載値を再現したことと、内部仕様の完全一致は区別する。

## 資料
- review: 2017-11-23 当時のレビュー — https://appget.com/appli/view/70954/
- guide: 2017-11-27 Ver.1.9 プレイヤー攻略 — https://forum.gamer.com.tw/C.php?bsn=33387&snA=7
- guitar: 2017-11-30 時間ギター流の実践報告 — https://forum.gamer.com.tw/C.php?bsn=33387&snA=10
- speed: 2017-11-30 速度型の実践報告 — https://forum.gamer.com.tw/C.php?bsn=33387&snA=11
- arena: 2017-11-28 60勝までの報酬記録 — https://forum.gamer.com.tw/C.php?bsn=33387&snA=12
 
## 資料記載値（現行実装と一致するチェック対象）
| ID | 資料の範囲 | 実装値 | 資料 |
|---|---|---|---|
| normal-limit | 通常制限秒 | 24 | guide |
| sprint-limit | X80制限秒 | 6 | guide |
| barrier-count | 障壁と後方3体 | 4 | guide |
| opening-seconds | 黄金の剣の開幕効果時間 | 3 | guide |
| assassin-count | 匿名の刺客の攻撃回数 | 3 | guide |
| assassin-double | 匿名の刺客の2回攻撃 | true | guide |
| haste-base | 掲載例の常時速度+30%。Lv1への割当は仮 | 30 | review |
| tempo-count | 掲載例の発動回数 | 10 | review |
| tempo-base | 掲載例の速度+0.12。Lv1への割当は仮 | 0.12 | review |
| first-gems | 新AREA初回報酬 | 4 | guide |
| arena-fee | 入場赤宝石 | 20 | guide |
| arena-gold | 実測60勝までの増分 | 60 | arena |
| arena-runes | 実測60勝までの増分 | 7 | arena |
| arena-weapon | 実測60勝までの武器間隔 | 10 | arena |
 
## 挙動の根拠
- weapon-roles (guide): 7種、短剣が最速、ギターが最高ATK、十字架が最多枠。絶対値は仮
- lancet-role (speed): 注射器は包丁より高速・高ATK、枠が1少ない
- five-builds (review): 5装備保存
- trigger-families (review): 常時/攻撃回数/時間。金は特殊表示であり第4の発動方式ではない
- goal (review): 全敵撃破後にゴール到達
- swarm (guide): X20は300体超。310は仮
- onehit (guide): X40は一撃未満無効。AREA3040約2500は報告値
- barrier (guide): X60は後方3体撃破で解除
- random-boss (guide): X100はランダム種類。連続同種を除く抽選は仮
- timewarp (guitar): 時間型の発動周期短縮。具体倍率は仮
- shrink (guide): 敵を小さくして範囲内対象を増やす。具体倍率は仮
- drops (review): 敵撃破でランダムなルーンドロップ、初回ボス宝箱
- upgrade (review): 重複素材とゴールドによる強化。個数式と費用式は仮
- arena (guide): CPU相手、撤退で報酬、敗北で未受取消失
- helmet (guide): 物資端末連打で隠しヘルメット。回数・外観は仮
- speed-build (speed): 累積加速・ATK型の戦略報告。優劣の境界レベルは未確認
- guitar-build (guitar): 時間短縮・ATK・時間型の組合せ報告
 
## 武器別・ルーン別の根拠
- 武器7種: 相対特性の根拠あり。具体数値は未確認。
- ルーン33種: 現行実装の件数。原作の全件数や個別Lv表は未確認。掲載数値例2種、部分根拠16種、個別資料未確認15種。詳細は reference.json.evidence。
- 金色は特殊ルーンの表示分類。発動条件自体は常時/攻撃回数/時間。

## 原作攻略参考ビルド（独自の構成例）
- 時間ギター・範囲: エレキギター / 時間歪曲装置・攻撃力UP・時間攻撃力・飛行機。通常・大群。飛行機を攻撃枠の例に採用。 資料: guitar
- 時間ギター・単体: エレキギター / 時間歪曲装置・攻撃力UP・時間攻撃力・ドラゴン。高威力・障壁向け。ドラゴンを攻撃枠に採用。 資料: guitar
- 時間ギター・短時間: エレキギター / 時間歪曲装置・攻撃力UP・時間攻撃力・UFO。X80向け。飛碟を攻撃枠に採用。 資料: guitar
- 速度型・包丁: 包丁 / 累積攻撃力・累積加速・黄金の剣・攻撃速度UP・ゼウスの怒り。累積ATK/SPD、開幕加速、単体雷撃。 資料: speed
- 速度型・黒い短剣: 黒い短剣 / 累積攻撃力・累積加速・黄金の剣。3枠を累積ATK/SPDと開幕加速に集中。 資料: speed
- 速度型・注射器: 注射器 / 累積攻撃力・累積加速・黄金の剣・ゼウスの怒り。4枠。単体雷撃型。 資料: speed
- 速度型・青龍偃月刀: 青龍偃月刀 / 累積攻撃力・累積加速・黄金の剣・隕石・小型化装置。広範囲・隕石・小型化。5枠を使う独自の組合せ例。 資料: guide
 
比較は同一AREA・固定seedの現行エンジン試算。所持Lvまたは武器Lv7・ルーンLv50を使う。原作プレイヤーの戦績や当時の絶対値を再現したものではない。

## 未確認・暫定
- 原作全ルーンの正確な数・名称・レア度・個別Lv表
- 武器ATK/SPD・範囲・枠数の全数値とLv成長曲線
- 全敵の配置・HP・速度・ドロップ率
- 強化費用・重複必要数・日次報酬・全ショップ価格
- アリーナHP・相手抽選分布・対戦時刻の正確な仕様
- 原作の速度上限・内部処理順・画像・音声・画面のピクセル一致
- 原作の画像リンクは取得できなかったため、ピクセル・アイコン・画面配置の新たな実測はなし。
- 200回/秒の上限、12000イベント、310体、AREA上限10000は現行版の暫定設定。
- 60連勝を超えるアリーナ報酬は実測でなく式の外挿。
- 同じ資料の報告を独立した実測件数として数えない。

## 検証
`node scripts/check-classic.cjs` / `node --test tests/*.test.cjs` / `node tests/classic-browser-smoke.cjs`。
0.3.0ではエンジン・保存キーを変更しない。資料確認済みの値を変える場合は出典と変更理由を更新する。
