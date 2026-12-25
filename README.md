# HUGU | ホラー水平思考クイズ

奇妙な状況を読み、短い質問を重ねて状況の裏側を推理するクイズです。全6問。UIは GPT-6.2 Astra High、判定・公開設定は GPT-6.2 Sol XHigh で分担して制作しました。

## 遊び方

1. 事件を選び、はい／いいえで答えられる質問を一つずつ送ります。
2. AIは「はい・いいえ・関係ない・答えられない」で返答します。核心を突いた「はい」は赤で強調します。
3. 手がかりのつながりが見えたら、推理を提出します。「正解」のときだけ、真相を表示します。

質問は200文字、解答は500文字までです。連続送信は短時間・1分の両方で制限しています。同じネットワーク上の利用者は枠を共有することがあります。

## Cloudflare Workersに公開する

前提は Node.js 24 と Cloudflare のアカウントです。課金なしで使うには **Workers Free** のアカウントを選びます。無料枠を超えた場合は、設定済みの無料Groq枠を利用できることがあります。コードが有料プランへ切り替えることはありません。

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

`wrangler.toml` の `[ai]` が Workers AI を `env.AI` に結び付けます。Workers AIのみ利用するなら判定用APIキー不要です。フロントエンドへのキー設定は禁止です。GitHubからデプロイする場合、Cloudflare Dashboard の **Workers & Pages → Create → Import a repository** でリポジトリを選び、デプロイコマンドを `npx wrangler deploy` にします。既に同名のWorkerがある場合は、上書きする前に対象が合っているか確認してください。

## 任意のバックアップ：Groq

通常は Workers AI のみで判定します。補助の Groq を使う場合は Groq の Free プランで API キーを作成し、Cloudflare の hugu Worker の **Settings → Variables and Secrets → Secret** に `GROQ_API_KEY` として登録してください。CLI から設定する場合は次のコマンドで、表示される入力欄にキーを入力します。

```sh
npx wrangler secret put GROQ_API_KEY
```

APIキーをソース、`wrangler.toml`、公開ファイル、チャットなどに貼らないでください。Groqの設定は任意です。キー未設定時はこれまでと同じく Workers AI のみで動作し、Cloudflare のエラー時に外部サービスへ通信しません。

- 設定時は `openai/gpt-oss-120b` を Workers AI の通信失敗・タイムアウト・異常な返答の場合に限り1回だけ呼びます。通常判定と明確な固定判定には使いません。Groq 側も失敗または上限到達した場合はエラーを返し、自動再試行しません。
- Groqを有効にすると、問題文・真相・採点用補足と提出された質問または解答（指示語の解決に必要な直前の質問を含む）がGroqへ送られます。利用者IDやIPアドレスはリクエスト本文に入れません。個人情報を入力しないでください。
- Groq の利用枠・課金は Groq 側で管理されます。必ず Free プランのまま利用し、上限は [Groq の Rate Limits](https://console.groq.com/docs/rate-limits) で確認してください。コード自身が有料プランを設定することはできません。

参考: [Cloudflare Secrets](https://developers.cloudflare.com/workers/configuration/secrets/) · [Groq Structured Outputs](https://console.groq.com/docs/structured-outputs)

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
- 質問と核心の判定は同一リクエスト内の別項目に分け、解答は核心を言い当てたか・重大な矛盾があるか・推理の進み具合を評価し、4段階の判定を返します。生成された文章やAIの生レスポンスはプレイヤーに返しません。
- `@cf/cloudflare/clef-flash` が通常モデル。判定に必要な確率の最大値が0.65未満であれば、1回だけ `@cf/cloudflare/clef` で見直します。まだ不確かな場合は真相を返しません。異常応答時は、任意設定のGroqが利用可能なら1回の補助判定を試みます。AI判定は誤ることがあるため、不自然な返答は言い換えて試してください。
- Workers Free の Workers AI は1日10,000 Neuronsの無料枠です。利用可能な判定回数は入力の長さや再判定率により変わり、固定ではありません。制限到達時は固定判定と設定済みのGroq補助判定以外では判定不能になります。レート制限は Cloudflare 拠点単位の近似値で、1日の消費量は Cloudflare のアカウント枠で管理されます。

参考: [Clef-flash](https://developers.cloudflare.com/workers-ai/models/clef-flash/) · [Clef](https://developers.cloudflare.com/workers-ai/models/clef/) · [Workers AIの料金と無料枠](https://developers.cloudflare.com/workers-ai/platform/pricing/).

