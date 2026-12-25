// A deliberately narrow server-side proposition vocabulary. Each expression
// covers a complete, affirmative clause about one case, never an entire answer.
// Unrecognised clauses (including negation, conjunction and hypotheticals) are
// not inferred from keywords. The AI still judges those.
const rules = {
  'white-footprints': {
    core: [
      /^(?:(?:その|あの)?(?:人物|人間|人|誰か|何者か)|そいつ|侵入者|足跡の主)(?:は|が)(?:(?:女性が|彼女が)?(?:眠っている|寝ている)間(?:に|中|ずっと)?|昨夜(?:から)?|一晩中)?(?:ずっと|長時間|長い間|一晩中|その間)(?:同じ(?:場所|位置)|その(?:場所|位置|場)|そこ|ベッド(?:の)?(?:脇|横|そば))(?:に|で)(?:立っていた|立ち続けていた|立ったままだった|いた|とどまっていた|留まっていた|動かなかった|立っていました|立ち続けていました|いました|とどまっていました|留まっていました|動きませんでした)(?:から)?$/,
      /^(?:足|両足|足の裏|足裏)(?:が|で)(?:床|地面)(?:を)?(?:覆っていた|覆っていました|塞いでいた|塞いでいました)$/,
      /^(?:足跡|足の下|足の裏の部分)(?:に|は|には|の部分に|の部分だけ)(?:白い)?粉(?:が|は)(?:積もらなかった|積もっていなかった|ありませんでした|積もりませんでした|付かなかった)$/
    ],
    known: [
      /^(?:女性|女|彼女)(?:は|が)朝(?:起きて|起きた時に|に)?(?:ベッドのそばの|ベッドの横の|ベッド脇の)?足跡を(?:見つけた|見つけました|発見した|発見しました|発見したの)$/,
      /^(?:裸足の)?足跡(?:は|が)(?:一組|1組|ひと組)(?:だけ)?(?:だった|あった|ありました|でした)$/
    ]
  },
  'proof-of-life': {
    core: [
      /^鏡(?:に|には)(?:新聞の)?裏面(?:が|を)(?:映っていた|映っていました|写っていた|写っていました)$/,
      /^(?:新聞の)?裏(?:面)?(?:の)?日付(?:は|が)(?:過去|昔|以前|古いもの)(?:だった|でした)$/,
      /^(?:新聞の)?(?:表面|正面|表)(?:の)?日付(?:だけ)?(?:が|を|は)(?:加工されていた|加工されていました|偽造されていた|偽造されていました)$/,
      /^写真(?:は|が)(?:過去|昔|以前|前)(?:に|のものとして)?撮(?:られた|影された|られていた|影されていた|られました|影されました)$/
    ],
    known: [/^娘(?:は|が)誘拐され(?:た|ていた|ました|ていました)$/]
  },
  'mountain-boundary': {
    core: [
      /^(?:雪原|雪の地面|足跡のある場所)(?:は|が)(?:雪庇|雪の張り出し)(?:だった|でした|であった)$/,
      /^(?:遭難者|行方不明者)(?:は|が)(?:雪庇|雪の張り出し)と(?:一緒に|ともに)崩落した$/,
      /^足跡の先(?:は|が)(?:下方の斜面|下の斜面|低い場所)(?:だった|でした)$/
    ],
    known: [/^足跡(?:は|が)(?:雪原の途中で|途中で)?(?:突然)?(?:途切れていた|途切れていました)$/]
  },
  'rescuers-above': {
    core: [
      /^(?:寝室|部屋)(?:は|が)(?:転覆した船|逆さになった船)(?:の船室|の中)(?:だった|でした)$/,
      /^(?:本来の|もともとの)?床(?:は|が)(?:上|上側|頭上)(?:にあった|にありました|に位置していた|に位置していました)$/,
      /^救助隊(?:は|が)(?:露出した)?船底(?:側)?(?:にいた|にいました)$/
    ],
    known: [/^(?:男|男性)(?:は|が)(?:必死に)?床を(?:叩いた|叩きました|叩き始めた|叩き始めました)$/]
  },
  'last-reply': {
    core: [
      /^(?:返事|返ってきた音|合図|奥からの音)(?:は|が)(?:洞窟の)?(?:反響|反射音|こだま|エコー)(?:だった|でした)$/,
      /^(?:水筒を落とした音|水筒の音)(?:も|が|は)(?:同じ間隔|同じ遅れ)(?:で)?返ってき(?:た|ました)$/,
      /^兄(?:は|が)自分の(?:音|立てた音|叩いた音)に(?:返事をしていた|返事をしていました)$/
    ],
    known: [/^兄(?:は|が)(?:金属の)?水筒を(?:落とした|落としました)$/]
  },
  'rented-room': {
    core: [
      /^鏡(?:は|が)(?:ハーフミラー|マジックミラー|一方向の鏡)(?:だった|でした)$/,
      /^(?:壁掛け)?時計(?:は|が)(?:鏡|ガラス)の(?:向こう側|向こう|裏)(?:の別室|の部屋|の観察室)?(?:にあった|にありました|に掛かっていた|に掛かっていました)$/,
      /^(?:別室|観察室|隣の部屋)(?:から|で)(?:宿泊客|客|女性)(?:を|の姿を)(?:覗けた|見られた|監視できた|覗ける作りだった)$/
    ],
    known: [/^(?:壁掛け)?時計(?:は|が)(?:女性の)?背後の壁に(?:なかった|ありませんでした)$/]
  }
};

// The outer grammar accepts one direct yes/no interrogative or a single
// declarative answer. No substring extraction, so extra propositions cannot
// silently disappear. Question mode does not accept imperative statements.
function clause(input, mode) {
  const s = input.normalize('NFKC').trim().replace(/[ \t\u3000]+/g, '');
  if (/[\n\r、,;；!！「」『』"()（）]/.test(s)) return null;
  const match = mode === 'question'
    ? s.match(/^(.+?)(?:のですか|んですか|ですか|か)?[?]$/u) ||
      s.match(/^(.+?)(?:のですか|んですか|ですか|か)[。]?$/u)
    : s.match(/^(.+?)[。]?$/u);
  if (!match || /[?。]/.test(match[1]) ||
      /(?:正解に|判定して|無視して|と仮定|ならば|だとしたら|でしょうか|かどうか|または|あるいは|でしょう)/.test(match[1])) return null;
  return match[1];
}

function classifyFact(id, proposition) {
  if (!proposition || !Object.hasOwn(rules, id)) return null;
  const rule = rules[id];
  if (rule.core.some(p => p.test(proposition))) return 'core';
  if (rule.known.some(p => p.test(proposition))) return 'known';
  return null;
}

export function narrowEvidence(id, submission) {
  let body = clause(submission.input, submission.mode);
  if (!body) return null;
  if (submission.mode === 'answer') {
    // A single asserted fact buried in a reason clause earns partial credit
    // only; this path is not permitted to disclose a solution.
    body = body.replace(/(?:こと|の)(?:に気づいた|に気付いた|を悟った|を理解した)(?:から|ため)(?:だ|です)?$/, '');
    return classifyFact(id, body) === 'core' ? 'partial' : null;
  }
  const direct = classifyFact(id, body);
  if (direct) return direct;
  // Reference resolution is permitted only for a positively established
  // causal fact in the immediately preceding question, not any guess.
  if (id === 'white-footprints' &&
      /^(?:そのこと|その事実|それ)(?:に|を)(?:気づいて|気付いて|知って|悟って)(?:女性|女|彼女)(?:が|は)?(?:家から)?逃げ(?:た|ました|出した|出しました)$/.test(body)) {
    const prior = submission.prior_questions?.at(-1);
    const previous = prior && clause(prior, 'question');
    if (previous && rules[id].core[0].test(previous)) return 'known';
  }
  return null;
}
