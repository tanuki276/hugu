# HUGU | ホラー水平思考クイズ

奇妙な状況を読み、短い質問を重ねて状況の裏側を推理するクイズです。全6問。UIは GPT-6.2 Astra High、判定・公開設定は GPT-6.2 Sol XHigh で分担して制作しました。

## 遊び方

1. 事件を選び、はい／いいえで答えられる質問を一つずつ送ります。
2. AIは「はい・いいえ・関係ない・答えられない」で返答します。核心を突いた「はい」は赤で強調します。
3. 手がかりのつながりが見えたら、推理を提出します。「正解」のときだけ、真相を表示します。

質問は200文字、解答は500文字までです。連続送信は短時間・1分の両方で制限しています。同じネットワーク上の利用者は枠を共有することがあります。

## Cloudflare Workersに公開する

前提は Node.js 24 と Cloudflare のアカウントです。課金なしで使うには **Workers Free** のアカウントを選びます。無料枠を超えたら判定がエラーになる設計で、有料枠には切り替えません。

```sh
npm ci
npm test
npx wrangler login
npx wrangler whoami
npm run deploy:worker
```

1. 初回は Cloudflare 側で Workers の `workers.dev` サブドメインを設定します。複数アカウントに所属する場合は対象アカウントを選びます。
2. `wrangler deploy` が表示する `https://hugu.<サブドメイン>.workers.dev/` を開きます。サイトとAPIは同じWorkerに配置されます。
3. `/api/problems` で問題が6件あること、ブラウザで質問に実際の判定が返ることを確認します。

`wrangler.toml` の `[ai]` が Workers AI を `env.AI` に結び付けます。判定用APIキーの発行やフロントエンドへのキーの設定は不要です。GitHubからデプロイする場合、Cloudflare Dashboard の **Workers & Pages → Create → Import a repository** でリポジトリを選び、デプロイコマンドを `npx wrangler deploy` にします。既に同名のWorkerがある場合は、上書きする前に対象が合っているか確認してください。

## 開発・確認

```sh
npm ci
npm test
npm run dev:worker
npx wrangler deploy --dry-run
```

ローカルでも Workers AI の呼び出しには Cloudflare へのログインが必要です。テストはモックのバインディングで、API、429、モデル切替、真相の非公開を検証します。実モデルの判定品質は実際の Worker で検証してください。

- Cloudflare 公開領域は `public/` のみです。`src/answers.js` は Worker にだけ同梱され、ブラウザに静的配信されません。ソースリポジトリを公開すると、当然リポジトリ上では真相が見えるため、ネタバレを避けるなら非公開のままにしてください。
- `GET /api/problems` は ID・題名・問題文だけを返します。
- `POST /api/judge` は JSON `{ "id": "white-footprints", "mode": "question", "input": "事件は屋内で起きましたか？" }` を受け付けます。解答提出は `"mode": "answer"` です。
- 質問と核心の判定は同一リクエスト内の別項目に分け、解答は4段階のスコアに加えて真相の開示可否を別項目で確認します。生成された文章やAIの生レスポンスはプレイヤーに返しません。
- `@cf/cloudflare/clef-flash` が通常モデル。判定に必要な確率の最大値が0.65未満であれば、1回だけ `@cf/cloudflare/clef` で見直します。まだ不確か、または異常応答の場合は真相を返しません。AI判定は誤ることがあるため、不自然な返答は言い換えて試してください。
- Workers Free の Workers AI は1日10,000 Neuronsの無料枠です。利用可能な判定回数は入力の長さや再判定率により変わり、固定ではありません。制限到達時は判定不能になります。レート制限は Cloudflare 拠点単位の近似値で、1日の消費量は Cloudflare のアカウント枠で管理されます。

参考: [Clef-flash](https://developers.cloudflare.com/workers-ai/models/clef-flash/) · [Clef](https://developers.cloudflare.com/workers-ai/models/clef/) · [Workers AIの料金と無料枠](https://developers.cloudflare.com/workers-ai/platform/pricing/).

