# ゆのちゃんアプリ（単独版）

キャラを育てる「そだてる」を中心に、「おうち」「とけい」「もじもじ」で勉強する幼児向けアプリ。Claudeもアカウントも不要で、一度開けばオフラインでも遊べます。

## 公開する（GitHub Pages・パソコンで1回だけ）

1. GitHubで新しいリポジトリを作る（名前は `yuno-app`、Public）。
2. 「uploading an existing file」を押し、このフォルダの中のファイルを全部ドラッグして「Commit changes」。フォルダごとではなく、中のファイルを直接入れる。
3. Settings → Pages → Branch を `main`、フォルダを `/ (root)` にして Save。
4. 数分後、`https://ユーザー名.github.io/yuno-app/` で開ける。

## 携帯に入れる

- iPhone：Safariで開く → 共有 → ホーム画面に追加
- Android：Chromeで開く → メニュー → ホーム画面に追加（またはインストール）
- 追加したアイコンから、電波のある場所で一度開く。以後はオフラインでも動く。

## ファイル

| ファイル | 内容 |
|---|---|
| `index.html` | 入口とアプリの一覧 |
| `ouchi.html` / `tokei.html` / `moji.html` / `sodate.html` | 4つのアプリ |
| `sw.js` | オフライン対応 |

新しいzipを受け取ったときは、中のファイルを全部上書きする。版の表示とオフライン用データは自動で切り替わる。

## つかいかた

アプリの「おうちのひと」を長押し →「ヘルプ・つかいかた」に、子ども向けとおうちの方向けのガイドがある。

## 写真

顔写真は各端末の中だけに保存される。このリポジトリは公開なので、写真のファイルは入れないこと。

## 書き順データ

KanjiVG（(C) Ulrich Apel, https://kanjivg.tagaini.net）のひらがなと数字を加工して使用。
数字の1は教科書の形に合わせて縦線に変え、10は1と0を組み合わせた。
書き順データ（moji.html の STROKES、index.html の YU）は、クリエイティブ・コモンズ 表示-継承 3.0 で配布する。
https://creativecommons.org/licenses/by-sa/3.0/

## 書体

Zen Maru Gothic（SIL Open Font License 1.1）を、使う文字だけに絞って同梱。ライセンスは `OFL.txt`。
