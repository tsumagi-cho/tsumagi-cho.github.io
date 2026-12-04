# 鳥取中部・倉吉泊1泊2日 編集確認

実行枠：2026-12-04 19:15 JST。開始実測：19:12:36.121 JST。
基準main：594e54d00a4f0c35b8f27536ced15f6f8e40a530。

## 成果の定義
- 新規記事0、実質改修1（kurayoshi.html）。既存の町並み・ガイド予約条件は保持。
- 英語・簡体中文は各言語ページの #tottori に追加。トップのコース・地域導線と都道府県一覧も変更。HTML変更5ページ。
- 日本語・英語・中国語・トップで同一の第三者写真1点を共用。原本からの人物除去はせず、人物が含まれる左側をトリミング。最終画像を目視済み。
- 47県すべてに入口あり、目的地記事50、HTML57、滋賀4・他46都道府県各1。今回は沖縄の次に鳥取を選び、滋賀は変更しない。既存記事の拡充のため数は増やさない。都道府県CSVと同日のsitemap lastmodは変更不要。

## 構成と実現性
早朝の東郷湖→燕趙園→倉吉、車を置いた後に清水庵→打吹公園・白壁→15時宿休憩→万よし夕食。翌9時出発→県立美術館→駅周辺の牛骨ラーメン→由良→コナン通り→大栄→17時観光終了。移動枠は目安で実走を装わない。日中5～7地点の検討は食事・休憩と両立し、同一敷地の施設を細分化して水増ししない。
昼酒は宿の許可した早期駐車後のみ、できなければノンアルコール。経過時間・仮眠だけで翌朝運転可としない。宿の予約・空室・料金・駐車を断定しない。白壁と駅前の別エリアを明示。

## 公式確認で解消した差異・期限
- 清水庵の古い観光情報に火曜または水曜休業の記載。店公式の月曜定休・火水昼のみを優先。料金は静的メニュー取得で出ず、価格を捏造せず予約時の確認に案内。
- ごっつお倉吉本店はチェーン全体ではなく店舗個別ページを開き、11～14時、L.O.13:30、月曜休みを確認。
- 万よしはhttp公式本文で夕食予約制・17:30～21・月休を確認。httpsはHTTP503、http本文の文字コードがlatin1誤認で文字化け。正規化後のテキストを逆変換するとUnicodeDecodeErrorだったため、同じ公式ページの生バイトを取得しUTF-8で明示的に復号して本文を照合。公式観光協会の料理・営業時間とも照合。公開には取得エラーを載せない。
- 現・青山剛昌ふるさと館の営業終了2027-01-11、1/2短縮時間、2026-05-18以降の商店街駐車不可を確認。1/12以降の代替行動を各言語に明記。
- 道の駅大栄は2026-11-16～2027春の屋根工事中も通常利用可の町公式案内。冬の市場17時閉店と年末年始休業を反映。
- 国道313号北栄IC～国道9号1.7km、供用開始までの通行止を県一次情報で確認。時刻の断定は避け公式迂回図へ案内。

## 画像権利
Saigen Jiro, Kurayoshi Shirakabe-dozo-gun, 2017-04-23、個別CC0 1.0とOwn work確認。無料・商用・加工・公開リポジトリ保存可。原本6925958bytes、6014x3998。左側人物をフレーム外にし風景の生成・追加・除去なし。最終WebP78400bytes、1200x1099、EXIFなし。公開クレジットと撮影年月を明示。漫画キャラクターや飲食店写真の転用はなし。
原本：https://upload.wikimedia.org/wikipedia/commons/3/3f/Kurayoshi%2C_Shirakabe-dozo-gun.jpg
素材ページ：https://commons.wikimedia.org/wiki/File:Kurayoshi,_Shirakabe-dozo-gun.jpg
許諾：https://creativecommons.org/publicdomain/zero/1.0/
再利用条件：https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia

## 公開文面・SEO・検証
固有タイトル・description・OG画像・canonical・言語導線・関連記事導線を確認。制作状況やエラーは本記録のみ、旅行者向け本文へ出さない。レスポンシブ画像width/height・幅100%と横スクロール可能な表、見出し・表caption・scopeを設定。公開HTML・画像のHTTP内容照合は実施記録に保存。冬の悪天候時の代替は屋内の美術館とし、燕趙園も屋外である旨を補足。モバイル実画面の操作検証は別扱いとし、HTML確認から閲覧したと主張しない。

## 参照資料（2026-12-04確認）
- はわい温泉・東郷温泉旅館組合：東郷湖と四手網：https://www.hawai-togo.jp/html/guide01_05.html
- 燕趙園：開園・料金・休園日：https://www.encho-en.com/enchoen/information/
- 燕趙園：アクセスと駐車場：https://www.encho-en.com/enchoen/access/
- 町屋清水庵：餅しゃぶと店舗の営業案内：https://seisuian.jp/
- 喜太亭万よし：夕食予約・営業案内：http://kitatei-manyoshi.com/
- 倉吉観光協会：喜太亭万よしの料理：https://www.kurayoshi-kankou.jp/manyoshi
- ごっつおらーめん：倉吉本店の店舗別営業案内：https://gottsuo.jp/ja/shop/013102/
- 倉吉観光協会：打吹公園：https://www.kurayoshi-kankou.jp/utsubuki-kouen/
- 倉吉観光協会：交通・観光駐車場：https://www.kurayoshi-kankou.jp/access/
- 鳥取県立美術館：開館・休館・観覧料：https://tottori-moa.jp/visit/info/
- 鳥取県立美術館：アクセス：https://tottori-moa.jp/visit/access/
- 青山剛昌ふるさと館：利用・料金・駐車案内：https://www.gamf.jp/42.html
- 青山剛昌ふるさと館：現館営業終了のお知らせ：https://www.gamf.jp/3814.html
- 青山剛昌ふるさと館：コナン通り：https://www.gamf.jp/1723.html
- 北栄町：道の駅大栄の店舗営業時間と工事：https://www.e-hokuei.net/soshiki/8/1692.html
- 鳥取県：国道313号の通行止め・迂回案内：https://www.pref.tottori.lg.jp/303439.htm
