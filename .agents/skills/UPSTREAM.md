# スキルの取得元

取得日時: 2026-10-23T08:27:20+09:00（日本標準時）。

各Gistのリビジョンを指定しない GitHub Gist API（`GET /gists/{gist_id}`）で最新の `history[0].version` を確認し、応答内の省略されていない `files["SKILL.md"].content` をUTF-8で保存しました。両スキルの原文は改変していません。

## japanese-tech-writing

- 作者: [k16shikano](https://github.com/k16shikano)
- 取得元: [japanese-tech-writing](https://gist.github.com/k16shikano/fd287c3133457c4fd8f5601d34aa817d)
- API: [最新リビジョンの確認](https://api.github.com/gists/fd287c3133457c4fd8f5601d34aa817d)
- リビジョンSHA: `8f2d57610a73efc97d743c9b0b0ecb1002e09fa4`
- 固定版: [取得したリビジョン](https://gist.github.com/k16shikano/fd287c3133457c4fd8f5601d34aa817d/8f2d57610a73efc97d743c9b0b0ecb1002e09fa4)
- 配置先: [japanese-tech-writing/SKILL.md](japanese-tech-writing/SKILL.md)
- SHA-256: `ad350e0e6f5630fd94d8ab98a6aee194053b0096fdc944c23e271d6dfa09ee68`

## cognitive-rhythm-writing

- 作者: [k16shikano](https://github.com/k16shikano)
- 取得元: [cognitive-rhythm-writing](https://gist.github.com/k16shikano/eb2929f13ed19c97188393d297be8432)
- API: [最新リビジョンの確認](https://api.github.com/gists/eb2929f13ed19c97188393d297be8432)
- リビジョンSHA: `a3b1e26beced71d582e13314fb6f5b179b023c76`
- 固定版: [取得したリビジョン](https://gist.github.com/k16shikano/eb2929f13ed19c97188393d297be8432/a3b1e26beced71d582e13314fb6f5b179b023c76)
- 配置先: [cognitive-rhythm-writing/SKILL.md](cognitive-rhythm-writing/SKILL.md)
- SHA-256: `65486e64f33ce2ab03c5db198b1f92e2838e71abfb1a80085d1b405340c11437`

## ライセンスと参照関係

両Gistは公開されています。作者の[公開Gistへのライセンス宣言](https://gist.github.com/k16shikano/67625f2a7d96e3bbdfae8d571a936063)により、両スキルにUnlicenseが適用されます。`japanese-tech-writing` のフロントマターにも同宣言へのリンクがあります。`cognitive-rhythm-writing` 自体にはライセンス欄がありません。両スキル本文に個別の著作権表示はありません。

ライセンス宣言も同日時に[API](https://api.github.com/gists/67625f2a7d96e3bbdfae8d571a936063)から取得しました。リビジョンSHAは `1092e6b60296c760071c308624e344469ec345cf` です。[LICENSE](licenses/k16shikano/LICENSE)と適用範囲を示す[Readme.ja.md](licenses/k16shikano/Readme.ja.md)を原文のまま同梱しています。

各スキルのGistは `SKILL.md` 1ファイルのみです。`cognitive-rhythm-writing/SKILL.md` の `../japanese-tech-writing/SKILL.md` は、同階層の基本スキルを参照します。実行スクリプト、追加パッケージ、モデルの取得は不要です。

## このリポジトリでの運用

適用範囲と編集規約はリポジトリルートの [AGENTS.md](../../AGENTS.md) を参照してください。
スキルの文章表現上の規則よりリポジトリ固有の規約を優先します。更新は必要時に手動で行い、その時点の最新リビジョン、参照先、ライセンスを再確認して本記録を更新します。自動更新は行いません。

## UI 監査用スキル

[Impeccable 4.13.8](https://github.com/pbakaus/impeccable/tree/d5d8b7526ed8818e8715ae446ed60dc3d949c900/.agents/skills/impeccable)（d5d8b7526ed8818e8715ae446ed60dc3d949c900）の Codex 版を収録しました。[Apache-2.0](impeccable/LICENSE) と [第三者の権利表記](impeccable/NOTICE.md) を同梱しています。更新時は同じディレクトリと権利表記を取得し、差分と実行スクリプトを確認して、この記録を更新します。

Codex での自動選択を避けるため、各スキルの agents/openai.yaml に allow_implicit_invocation を false とする設定を追加しました。更新時もこの設定を維持します。

Impeccable の reference 内の extract.md、harden.md、optimize.md は行末の空白と末尾の空行を整理しました。実行時に専用エンジンがない場合、ランチャーは対応版のダウンロードとチェックサムの照合を行います。
