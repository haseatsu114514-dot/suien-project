# suien-project
水煙プロジェクト公式サイト｜水煙前線 -EN:CODE- / 水煙VS

## ローカル確認
リポジトリ直下で `python -m http.server 3000` を起動し、http://localhost:3000/ を開きます。ビルド工程はありません。

## 素材
- 夜の街と店内の背景は [水煙前線の背景素材](https://github.com/haseatsu114514-dot/shisha-game/tree/4a371153e2d10be2bd011ddfbd305010c22d0c83/remake/img/backgrounds) の bg_street_night.webp と bg_tonari_inside.webp です。
- 見出しには Noto Serif CJK JP Regular のサブセットを使用しています。ライセンスは assets/FONT-LICENSE.txt にあります。文字を追加する場合は fonttools で再生成できます。

```sh
pyftsubset /usr/share/fonts/opentype/noto/NotoSerifCJK-Regular.ttc --font-number=0 --text-file=index.html --flavor=woff --output-file=assets/mincho.woff
```
