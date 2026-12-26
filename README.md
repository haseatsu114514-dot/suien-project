# 水煙プロジェクト

『水煙前線 -EN:CODE-』と『水煙VS』を紹介する[公式サイト](https://haseatsu114514-dot.github.io/suien-project/)。ゲーム本体は [shisha-game](https://github.com/haseatsu114514-dot/shisha-game) で配信しています。

## ローカル確認

リポジトリ直下で `python -m http.server 3000` を起動し、http://localhost:3000/ を開きます。ビルド工程はありません。

- PCとスマートフォンでカウンター、商店街、大会のイラストを確認します。縦長の端末では最初の2枚に縦版を使います。
- 水煙前線の各場面を選び、画像を拡大して閉じます。水煙VSでは4人の店主を選んで常連の言葉を切り替えます。JavaScriptを無効にすると、全ての場面・発言を順に読めます。
- 紹介文を変更するときは、FAQと構造化データ、llms.txt の整合性も確認します。

## 設定と素材

[本体の参照リビジョン 95225eba](https://github.com/haseatsu114514-dot/shisha-game/tree/95225eba4f7c673eee18b38b5a15c69027fe7922) から、以下を確認しました。

| サイトの内容 | 本体での参照先 |
| --- | --- |
| 橙須、tonari、見習いのはじめと登場人物 | brand/story_and_structure.md、data/characters.json、promo/index.html |
| 水煙VSの常連の発言と審査の仕組み | remake/js/versus/rules.js、remake/js/versus/entry.js |
| assets/hero | promo/img/hero/kv-counter と kv-town の通常版・縦版、promo/img/gallery/tournament.webp |
| assets/front | promo/img/logo.webp、promo/img/story/strip-ch1.webp、promo/img/gameplay の同名のゲーム画面 |
| assets/front-og.jpg | promo/ogp.jpg |
| assets/vs | remake/img/ui/versus/logo.svg、同ディレクトリの reel/ にある店主4人の画像 |

ゲーム本体のセーブデータには触れません。水煙前線と水煙VSのプレイ用URLは分けたまま維持してください。

## フォント

Noto Serif CJK JP のサブセットを使用しています。ライセンスは assets/FONT-LICENSE.txt にあります。文字を追加する場合は fonttools で再生成できます。

```sh
pyftsubset /usr/share/fonts/opentype/noto/NotoSerifCJK-Regular.ttc --font-number=0 --text-file=index.html --flavor=woff --output-file=assets/mincho.woff
pyftsubset /usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc --font-number=0 --text="水煙プロジェクト" --flavor=woff --output-file=assets/wordmark.woff
```

## 追加した素材と検証記録

- 人物画は上記 95225eba の promo/img/chara/{hajime,sumi,tsumugi}-graphic.webp。紹介文は data/characters.json に基づきます。
- assets/vs/boss-select.jpg は公開版 水煙VS（63d81f8）で「TAP TO START」を押した直後の店主選択画面です。
- 最新情報の参照先は [公式X](https://x.com/shisha_battle) です。
- [比較と差分](GAP.md)・[検証結果](STATE.md)。review/ は比較用で、サイト表示時には読み込みません。
