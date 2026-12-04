# 県内で完結する車旅への方針反映 2026-12-04

## 本人指示
1回の旅行は1都道府県を満喫する。観光・食事・宿泊・任意の立寄りを同じ都道府県内で構成し、地理的に近い隣県スポットを同一行程へ加えない。再訪は県内のエリア・宿泊地・季節・テーマを変える。

## 作業と実測
開始：2026-12-04 21:50:03.623 JST。記事制作・調査・公開確認の終了：2026-12-04 21:57:23.193 JST。実測439.570秒。180秒以上、sleep等による待機なし。実施記録の締めと保存は別。
接続済みGitHubでmain 710fc9a3a8d8614467136958d4b74e71d2acf800 とindexを実読。sitemap60、記事51・47県、image-policy v1.0、image-ledger、publication-policy、car-trip-standard、前回21:15成果を確認。

## 成果数
新規記事0。既存の宿泊ガイド1ページを実質改善し、県内で朝の景観から食事・宿泊・翌日の観光へつなぐ説明と秋田の別ルート例を追加。補助HTML4（トップ、福井の関連記事、英語入口、簡体中文入口）。公開HTML変更5。
永続保存10固有パス：HTML5、制作基準1、公開方針1、県内照合CSV1、本記録1、公開照合JSON1。今回写真選定0・加工0・新規掲載0、既存画像・権利表示は保持。目的地記事51・47都道府県・HTML60は不変。
5HTMLはHTTP200、配信と保存のバイト一致。未反映0。canonical保持、h1/main各1、重複IDなし、内部参照143件の対象存在と利用可能なアンカーを検査。

## 県内確認の範囲
トップで案内中の8モデルコース（滋賀2、奈良、福井、洞爺湖、倉吉、那覇、にかほ・本荘）の主な観光・宿泊候補の地域を点検。結果はsingle-prefecture-audit-20261204.csvに保存。全51記事のあらゆる行や、道路の全区間を地図上で実走照合したという意味ではない。
福井の石川・富山関連記事は「別の旅行」と明示。洞爺湖の県外リンクは元から「別の一泊」、倉吉は「次の山陰旅」とされており、同じ1泊2日の立寄りにはなっていない。滋賀2ページは読取り点検のみで追加制作・変更なし。

## 制作基準と自動実行
car-trip-standard.mdとpublication-policy.mdに県内完結条件と公開前所在地チェックを追加。前者の秋田の古い未制作説明を、21:15枠で公開済みの事実へ更新。
既存の「旅行サイト・毎時制作」のpromptへ県内完結、県内での再訪テーマ、アクセスと県外観光の区別、県外関連記事は別旅行、毎回car-trip-standardを読む、全立寄りの所属県を一次情報で確認してeditorialへ記録する条件を追記。既存prompt全文を保持、schedule・enabled・通知先等を変更せず、更新後peekで追記と既存毎時15分維持を確認。新規タスクなし。

## 県境の具体例の一次資料
2026-12-04確認。
- 天橋立観光協会：https://www.amanohashidate.jp/spot/amanohashidate/ 所在地「京都府宮津市文珠天橋立公園」。
- 兵庫県公式観光サイト：https://www.hyogo-tourism.jp/spot/detail_6486.html 所在地「兵庫県豊岡市城崎町湯島78」。
天橋立と城崎温泉を同一行程へ組み込まず、それぞれ京都府内・兵庫県内で別の旅行として制作する。今回は両地の新規コースを公開したとは計上しない。

## 保存と公開
本文・制作基準・照合CSVのコミット：7e2140a285174df657a7cf3d7be3da57bcad8250
最新mainを再確認し、既存treeへ差分だけを重ね、expected_sha指定・force=falseでmainへ保存。変更はjapantraveladdict/内のみ。ルートindex・genba・他プロジェクト変更なし。
Pages build/deployジョブ成功： https://github.com/tsumagi-cho/tsumagi-cho.github.io/actions/runs/47338761303
公開URL：
- https://tsumagi-cho.github.io/japantraveladdict/
- https://tsumagi-cho.github.io/japantraveladdict/stay.html
- https://tsumagi-cho.github.io/japantraveladdict/fukui-drive.html
- https://tsumagi-cho.github.io/japantraveladdict/en.html
- https://tsumagi-cho.github.io/japantraveladdict/zh.html

## エラーと対処
公開前の宿泊ガイド挿入で Error: stay section injection failed。原因確定：既存の「宿泊エリアを選ぶ5つの視点」がh2ではなくpだった。実際のHTMLを再読しpを起点として見出し・本文を追加する形へ修正。公開前に解決し、利用者への影響なし。GitHub保存・一般公開に未解決エラーなし。

## 次回
広島市泊・宮島など広島県内で完結する別県コースを優先。天橋立と城崎を組ませず、全国でも対象県内の昼夜の料理・宿泊・翌日17時までの観光を軸にする。追加課金・契約・権限変更・広告変更・画像権利変更なし。
