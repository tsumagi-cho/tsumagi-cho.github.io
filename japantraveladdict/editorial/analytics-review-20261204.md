# 無料アクセス計測の確認 2026-12-04
現状：訪問者計測は未設置。既存GA4 IDの所在は未確認。公開HTML全57URLの計測タグ再検査中。人数不明を0と表示しない。
GoatCounter公式 https://www.goatcounter.com/ は合理的な利用範囲の個人・中小事業サイトに無料ホスト提供。https://www.goatcounter.com/help/terms は自動での初回登録を禁止、人間の手動登録を要求。ユーザーの新規契約禁止指示もあり、本作業では登録しない。既存アカウントコードも未提供。
https://www.goatcounter.com/help/sessions はIPとUser-Agent等から最大8時間の重複を整理。実人数の厳密な測定ではなく推定訪問の計数であり、端末・回線変更等の影響がある。再読み込み数を人数と表示する方法は採らない。
https://www.goatcounter.com/help/privacy はCookie・localStorage等を訪問者のブラウザに保存しない説明。サイト名・IP・User-Agent対応をメモリ内最大8時間保持、地域等は集計。法令適合を自動保証するわけではなく利用時のポリシー反映が必要。
https://www.goatcounter.com/help/visitor-counter は公開カウンターを既定で無効、表示には明示設定が必要と説明。データは最大4時間キャッシュ。公開範囲変更禁止の現指示下では勝手に有効化しない。
既存GA4を利用する場合は実在するWebデータストリームの測定IDと受信確認が必要。https://support.google.com/analytics/answer/12270356 。IDを捏造・他サイトから流用しない。
次工程：既存計測アカウント/IDの確認可能な範囲を調査し、既存設定が確認できればサイト内限定でコード実装→公開GET→イベント受信の確認。未確認のまま偽カウンターや架空人数は表示しない。
