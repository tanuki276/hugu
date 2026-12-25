// A deliberately narrow server-side proposition vocabulary. Each expression
// covers a complete, affirmative clause about one case, never an entire answer.
// Negative forms are matched only where the specific negative proposition is
// itself canon. Unrecognised and compound clauses remain the AI's decision.
const rules = {
  'white-footprints': {
    core: [
      /^(?:(?:その|あの)?(?:人物|人間|人|誰か|何者か)|そいつ|侵入者|足跡の主)(?:は|が)(?:(?:女性が|彼女が)?(?:眠っている|寝ている)間(?:に|中|ずっと)?|昨夜(?:から)?|一晩中)?(?:ずっと|長時間|長い間|一晩中|その間)(?:同じ(?:場所|位置)|その(?:場所|位置|場)|そこ|ベッド(?:の)?(?:脇|横|そば))(?:に|で)(?:立っていた|立ち続けていた|立ったままだった|いた|とどまっていた|留まっていた|動かなかった|立っていました|立ち続けていました|いました|とどまっていました|留まっていました|動きませんでした)(?:から)?$/,
      /^(?:(?:女性|女|彼女)が)?(?:眠っている|寝ている|眠っていた|寝ていた)間(?:に|にずっと|ずっと|中)?(?:(?:何者か|誰か|人間|人|(?:その|あの)?人物|足跡の主)(?:が|は))(?:(?:ずっと|長時間|長い間))?ベッド(?:の)?(?:脇|横|そば|隣)(?:に|で)(?:立っていた|立ち続けていた|立ったままだった|立っていました|立ち続けていました)$/,
      /^(?:足|両足|足裏|足の裏)が(?:あった|接していた|触れていた|覆っていた)(?:ところ|場所|部分)(?:に)?だけ(?:白い)?粉(?:が|は)(?:積もらなかった|積もっていなかった|積もりませんでした|付かなかった)$/,
      /^(?:足|両足|足の裏|足裏)(?:が|で)(?:床|地面)(?:を)?(?:覆っていた|覆っていました|塞いでいた|塞いでいました)$/,
      /^(?:足跡|足の下|足の裏の部分)(?:に|は|には|の部分に|の部分だけ)(?:白い)?粉(?:が|は)(?:積もらなかった|積もっていなかった|ありませんでした|積もりませんでした|付かなかった)$/
    ],
    known: [
      /^(?:女性|女|彼女)(?:は|が)朝(?:起きて|目を覚まして|起きた時(?:に)?|目を覚ました時(?:に)?|に)?(?:ベッド(?:の)?(?:脇|横|そば|隣)の)?足跡(?:を(?:見つけた|見つけました|発見した|発見しました|発見したの)|に(?:気づいた|気付いた|気づきました|気付きました))$/,
      /^(?:裸足の)?足跡(?:は|が)(?:一組|1組|ひと組)(?:だけ)?(?:だった|あった|ありました|でした)$/
    ]
  },
  'proof-of-life': {
    core: [
      /^鏡(?:に|には)(?:新聞の)?裏面(?:が|を)(?:映っていた|映っていました|写っていた|写っていました)$/,
      /^(?:新聞の)?裏(?:面)?(?:の)?日付(?:は|が)(?:過去|昔|以前|古いもの)(?:だった|でした)$/,
      /^(?:新聞の)?(?:表面|正面|表)(?:の)?日付(?:だけ)?(?:が|を|は)(?:加工されていた|加工されていました|偽造されていた|偽造されていました)$/,
      /^(?:写真|画像)(?:は|が)(?:(?:何か月も|数か月|何カ月も|数カ月)?前|過去|昔|以前)(?:に|のものとして)?(?:撮(?:られた|影された)(?:もの(?:だった|でした|であった))?|撮(?:られていた|影されていた|られました|影されました))$/,
      /^(?:(?:写真(?:で|の中で)|写真に写った|写っていた))?(?:新聞の)?(?:表(?:面)?(?:と|・)裏(?:面)?|裏(?:面)?(?:と|・)表(?:面)?)(?:の)?日付(?:は|が)(?:同じ(?:では|じゃ)なかった|同じでなかった|違っていた|食い違っていた|一致していなかった|異なっていた|異なっていました|一致していませんでした)$/,
      /^(?:新聞の)?(?:表(?:面)?の日付(?:は|が)(?:新聞の)?裏(?:面)?|裏(?:面)?の日付(?:は|が)(?:新聞の)?表(?:面)?)(?:の日付)?と(?:食い違っていた|異なっていた|一致していなかった)$/
    ],
    known: [
      /^娘(?:は|が)誘拐され(?:た|ていた|ました|ていました)$/,
      /^(?:(?:娘|彼女)の)?写真(?:は|が)(?:(?:父親|父|父のもと)(?:に|へ))?(?:毎月|月ごとに|ひと月に一度|1か月に一度)(?:(?:父親|父|父のもと)(?:に|へ))?(?:送られてきた|送られてきました|送られた|送られました|届いた|届きました|届いていた|届いていました)$/
    ]
  },
  'mountain-boundary': {
    core: [
      /^(?:雪原|雪の地面|足跡のある場所)(?:は|が)(?:雪庇|雪の張り出し)(?:だった|でした|であった)$/,
      /^(?:遭難者|行方不明者)(?:は|が)(?:雪庇|雪の張り出し)と(?:一緒に|ともに)崩落した$/,
      /^足跡の先(?:は|が)(?:下方の斜面|下の斜面|低い場所)(?:だった|でした)$/,
      /^(?:足跡の先(?:に|は|には))?(?:同じ高さ|同じ標高)の(?:地面|雪面|斜面|雪原)(?:が|は)(?:続いていなかった|続かなかった|続いていませんでした|続いていた(?:わけ|訳)(?:では|じゃ)(?:なかった|ない|ありませんでした)|なかった|ありませんでした)$/
    ],
    known: [/^足跡(?:は|が)(?:雪原の途中で|途中で)?(?:突然)?(?:途切れていた|途切れていました)$/]
  },
  'rescuers-above': {
    core: [
      /^(?:寝室|部屋)(?:は|が)(?:転覆した船|逆さになった船)(?:の船室|の中)(?:だった|でした)$/,
      /^(?:本来の|もともとの)?床(?:は|が)(?:上|上側|頭上)(?:にあった|にありました|に位置していた|に位置していました)$/,
      /^救助隊(?:は|が)(?:露出した)?船底(?:側)?(?:にいた|にいました)$/
    ],
    known: [
      /^(?:男|男性)(?:は|が)(?:必死に)?床を(?:叩いた|叩きました|叩き始めた|叩き始めました)$/,
      /^(?:(?:男|男性)の)?(?:頭上|真上|頭の上)(?:の方)?から救助隊の(?:声|呼び声|呼びかけ)(?:が|は)(?:聞こえた|聞こえました|聞こえてきた|聞こえてきました)$/,
      /^救助隊の(?:声|呼び声|呼びかけ)(?:は|が)(?:(?:男|男性)の)?(?:頭上|真上|頭の上)(?:の方)?から(?:聞こえた|聞こえました|聞こえてきた|聞こえてきました)$/
    ]
  },
  'last-reply': {
    core: [
      /^(?:返事|返ってきた音|合図|奥からの音)(?:は|が)(?:洞窟の)?(?:反響|反射音|こだま|エコー)(?:だった|でした)$/,
      /^(?:(?:金属(?:製)?の)?水筒(?:を落とした音|が落ちた音|の落下音|の音))(?:も|が|は)(?:同じ間隔|同じ遅れ|同じ時間差|同じ時間(?:を空けて|をおいて|を置いて))(?:で)?(?:返ってき(?:た|ました)|反響した|反響しました)$/,
      /^弟(?:は|が)(?:返事|合図|応答)を(?:した|していた|出した|出していた)(?:の|わけ|訳)(?:では|じゃ)(?:ない|なかった|ありませんでした)$/,
      /^弟(?:は|が)(?:返事|合図|応答)(?:を|は)(?:していなかった|しなかった|していませんでした)$/,
      /^弟(?:からの|からは|の)(?:返事|反応|合図)(?:は|が)(?:なかった|ありませんでした)$/,
      /^(?:奥からの音|返ってきた音|返事|同じ合図)(?:は|が)弟(?:の|からの)(?:返事|合図|音|応答)(?:では|じゃ)(?:ない|なかった|ありませんでした)$/,
      /^兄(?:は|が)自分の(?:音|立てた音|叩いた音)に(?:返事をしていた|返事をしていました)$/
    ],
    known: [
      /^兄(?:は|が)(?:金属(?:製)?の)?水筒を(?:落とした|落としました)$/,
      /^兄が落とした(?:もの|物)(?:は|が)(?:金属(?:製)?の)?水筒(?:だった|でした)?$/
    ]
  },
  'rented-room': {
    core: [
      /^鏡(?:は|が)(?:ハーフミラー|マジックミラー|一方向の鏡)(?:だった|でした)$/,
      /^(?:壁掛け)?時計(?:は|が)(?:鏡|ガラス)の(?:向こう側|向こう|裏)(?:の別室|の部屋|の観察室)?(?:にあった|にありました|に掛かっていた|に掛かっていました)$/,
      /^(?:別室|観察室|隣の部屋)(?:から|で)(?:宿泊客|客|女性)(?:を|の姿を)(?:覗けた|見られた|監視できた|覗ける作りだった)$/
    ],
    known: [
      /^(?:壁掛け)?時計(?:は|が)(?:女性の)?(?:背後|後ろ)(?:の壁)?に(?:なかった|ありませんでした|見当たらなかった)$/,
      /^(?:(?:女性|女|彼女)が)?(?:振り返ると|振り返ったら|振り返った時(?:に)?)?(?:背後|後ろ)(?:の壁)?に(?:は)?(?:壁掛け)?時計(?:は|が)(?:なかった|ありませんでした|見当たらなかった)$/
    ]
  }
};

// A relevance question asks whether a known subject matters, rather than
// asserting a mechanism. Restrict both the subject and the whole predicate.
const relevanceSubjects = {
  'white-footprints': {
    relevant: /^(?:場所|足跡(?:の位置|の色)?|ベッド(?:の位置|の脇|のそば)?|(?:白い)?粉(?:の色|が積もったこと)?)$/,
    incidental: /^(?:(?:女性|女|彼女|人物|足跡の主)の(?:好きな(?:料理|食べ物)|誕生日|血液型|年齢|髪(?:の色)?))$/
  },
  'proof-of-life': {
    relevant: /^(?:鏡(?:の位置|の反射)?|写真(?:の撮影時期)?|新聞(?:の日付|の裏面)?|日付)$/,
    incidental: /^(?:(?:写真の)?撮影場所の国名|(?:誘拐犯|犯人|父親|父|娘)の(?:誕生日|血液型|名前|髪(?:の色)?))$/
  },
  'mountain-boundary': {
    relevant: /^(?:場所(?:の地形)?|足跡の(?:終点|先|位置)|地形|崖|雪庇|斜面|高低差)$/,
    incidental: /^(?:隊長|隊員|遭難者|行方不明者)の(?:誕生日|血液型|名前|年齢|髪(?:の色)?|服の色)$/
  },
  'rescuers-above': {
    relevant: /^(?:場所|寝室(?:の位置|の正体|がある場所(?:の正体)?)?|船(?:の向き)?|床(?:の位置)?|船底(?:の位置)?|救助隊の居場所)$/,
    incidental: /^(?:男|男性|救助隊員)の(?:誕生日|血液型|名前|年齢|髪(?:の色)?|国籍)$/
  },
  'last-reply': {
    relevant: /^(?:場所|洞窟(?:という場所|の構造)?|音(?:の反響|の遅れ)?|水筒(?:の音)?|時間差)$/,
    incidental: /^(?:水筒の色|(?:兄|弟)の(?:誕生日|血液型|名前|髪(?:の色)?))$/
  },
  'rented-room': {
    relevant: /^(?:鏡(?:の仕組み|の性質)?|(?:壁掛け)?時計(?:の位置)?|部屋の構造|観察室|別室)$/,
    incidental: /^(?:(?:壁掛け)?時計の(?:色|表示時刻)|(?:女|女性|彼女)の(?:誕生日|血液型|名前|年齢|髪(?:の色)?))$/
  }
};

function relevance(id, proposition) {
  const subjects = relevanceSubjects[id];
  if (!subjects) return null;
  const match = proposition.match(/^(.+?)(?:は|が)(重要(?:だった|でした|ではない|じゃない|でない|ではなかった|じゃなかった|ではありませんでした|ではありません)?|(?:事件|真相|解決|手がかり)に関係(?:が|は)?(?:ある|あります|あった|ありました|ない|ありません|なかった|ありませんでした))$/u);
  if (!match) return null;
  const [,subject,predicate] = match;
  const matters = subjects.relevant.test(subject);
  if (!matters && !subjects.incidental.test(subject)) return null;
  const negated = /(?:ない|なかった|ありません|ありませんでした)$/u.test(predicate);
  return matters !== negated ? 'known' : 'denied';
}

// The known footstep-maker is a living human. This rule includes the
// complete attributable property, including ordinary negative polarity.
function footprintPerson(id, proposition) {
  if (id !== 'white-footprints') return null;
  const match = proposition.match(/^(?:(?:その|あの)(?:人物|人)|人物|足跡の(?:主|持ち主))(?:は|が)(人間(?:だった|でした|ではない|ではなかった|じゃなかった|ではありませんでした)?|生きて(?:いた|いました|いる|いない|いなかった|いませんでした)|生きている(?:人|人間)(?:だった|でした)?)$/u);
  if (!match) return null;
  const contradicted = /(?:ではない|ではなかった|じゃなかった|ではありませんでした|生きていない|生きていなかった|生きていませんでした)$/u.test(match[1]);
  return contradicted ? 'denied' : 'known';
}

function bottleMaterial(id, proposition) {
  if (id !== 'last-reply') return null;
  const match = proposition.match(/^(?:兄が落とした)?水筒(?:は|が)(金属|プラスチック|木|木材|ガラス|陶器|紙)(?:製)?(?:だった|でした)?$/u);
  if (!match) return null;
  return match[1] === '金属' ? 'known' : 'denied';
}

function incidentalColor(id, proposition) {
  const match = proposition.match(/^(.+(?:髪(?:の色)?|の色))(?:は|が)(?:黒色?|白色?|赤色?|青色?|黄色?|緑色?|茶色|金色|銀色|灰色|紫色?|ピンク|オレンジ色?)(?:だった|でした|であった|ではなかった|ではありませんでした)?$/u);
  if (!match) return null;
  // Color matters for some objects (e.g. the white floor powder).
  // Only a confirmed peripheral subject opts into this rule.
  return relevanceSubjects[id]?.incidental.test(match[1]) ? 'irrelevant' : null;
}

// Detect only overt open predicates or several independently terminated
// questions; embedded quotations and ambiguous forms remain model-judged.
function hasNonBinaryForm(input) {
  const s = input.normalize('NFKC').trim().replace(/[ \t\u3000]+/gu,'');
  if (/[「」『』"()（）]/u.test(s)) return false;
  if (/\?[^?。]+(?:\?|(?:ですか|ますか|でしょうか)[。]?$)/u.test(s)) return true;
  if (/(?:ですか|ますか|でしょうか)[、,。]\s*[^?。]+(?:\?|(?:ですか|ますか|でしょうか)[。]?$)/u.test(s)) return true;
  if (/^(?:(?:いちばん|最も)?重要(?:なの|なもの|な点)(?:は|が))?(?:何|誰|どれ|どちら|どこ|なぜ|どうして)(?:だった|なの|なんだ|です|でしょう)?(?:の)?(?:か)?[?。]?$/u.test(s)) return true;
  if (/^(?:何|どれ|どちら(?:の方)?)(?:が|は)(?:いちばん|最も)?重要(?:なん|な)?(?:です|なの|だった|でしょう)?(?:の)?(?:か)?[?。]?$/u.test(s)) return true;
  return false;
}

// The outer grammar accepts one direct yes/no interrogative or a single
// declarative answer. No substring extraction, so extra propositions cannot
// silently disappear. Question mode does not accept imperative statements.
function clause(input, mode) {
  const s = input.normalize('NFKC').trim().replace(/[ \t\u3000]+/g, '');
  if (/[\n\r、,;；!！「」『』"()（）]/.test(s)) return null;
  const match = mode === 'question'
    ? s.match(/^(.+?)(?:のでしょうか|んでしょうか|でしょうか|のですか|んですか|ですか|か)?[?]$/u) ||
      s.match(/^(.+?)(?:のでしょうか|んでしょうか|でしょうか|のですか|んですか|ですか|か)[。]?$/u)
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

// Whole-sentence paraphrases of a distinctive mechanism. No keyword count;
// every expression states the decisive relationship and consumes the answer.
const decisiveParaphrases = {
 'white-footprints': [
  /^(?:(?:女(?:性)?|彼女)が)?(?:寝ている|寝ていた|眠っている|眠っていた)間(?:ずっと|中)?(?:ベッド(?:の)?(?:横|脇|そば|隣))(?:に|で)(?:誰か|何者か|その(?:人物|人)|人)(?:が|は)(?:ずっと|長い間|長時間)?(?:いた|立っていた|立ち続けていた|立ったままだった)(?:んだ|のだ|から|ため)?(?:だ|です)?[。]?$/u
 ],
 'proof-of-life': [
  /^(?:写真|画像)(?:は|が)(?:過去|昔|以前|何か月も前|数か月前)(?:に)?撮(?:影)?(?:した|された|った|られた)(?:もの|写真)(?:なのに|だが|だったが|で|、)(?:新聞の)?日付(?:を|だけを)(?:新しく|今日のものに|現在の日付に|新しい日付に)(?:見せかけていた|偽装していた|加工していた|書き換えていた)(?:から|ため|のだ|んだ)?[。]?$/u,
  /^鏡(?:で|に映った(?:新聞の)?裏面で|を見て)(?:新聞の)?(?:古い|過去の|以前の)日付(?:が|を)(?:バレた|ばれた|見つけた|発見した|見抜いた|確認した)(?:から|ため|のだ|んだ)?[。]?$/u
 ],
 'rescuers-above': [
  /^(?:(?:寝室|部屋|そこ)(?:は|が))?(?:転覆した|ひっくり返った|上下(?:が)?逆転した|逆さになった)(?:船|客船|船舶)(?:の中|の船室|の部屋)(?:だった|でした|だったんだ|だったから|だったため)[。]?$/u,
  /^(?:船|客船|船室|部屋)(?:が|は)(?:ひっくり返って|転覆して|上下(?:が)?逆(?:転|さ)になって|上下が反転して)[、,]?(?:本来の|元の|もとの)?床(?:が|は)(?:上|上側|頭上|真上)(?:に来た|にきた|にあった|になった)(?:んだ|のだ|から|ため|です)?[。]?$/u
 ],
 'mountain-boundary': [
  /^(?:雪庇|雪の張り出し|崖から張り出した雪)(?:が|は)(?:崩れて|崩落して|崩れ落ちて)(?:(?:遭難者|行方不明者|人)(?:が|は))?(?:崖(?:の)?下|谷底|崖の下方)(?:へ|に)(?:落ちた|転落した)(?:から|ため|のだ|んだ)?[。]?$/u,
  /^(?:その先|足跡の先|足跡の終点)(?:は|が)(?:崖|断崖)(?:で|だったが|なのに)[、,]?(?:雪(?:の)?(?:地面|雪面)|雪面|雪原)(?:が|は)(?:続いている|続いていた|つながっている|つながっていた)(?:ように|様に)(?:見えただけだった|見えていただけだった|見えただけ|見えた|見えていた)(?:から|ため|のだ|んだ)?[。]?$/u
 ]
};

// Additional word-order variants. Core relational claims must be complete;
// a suffix may express a conclusion, not an extra independent theory.
const reasoningVariants = {
 'white-footprints': [
  /^(?:夜(?:の)?間|一晩中|夜通し|(?:女性|彼女)が(?:寝ていた|眠っていた)間)[、,]?(?:ベッド(?:の)?(?:そば|脇|横|隣)|そこ|同じ場所)から(?:その(?:人物|人)|何者か|誰か|足跡の主)(?:が|は)(?:全然|まったく|全く|ずっと|一歩も)?(?:動かなかった|移動しなかった|離れなかった)(?:から|ため|んだ|のだ)?[。]?$/u
 ],
 'proof-of-life': [
  /^(?:生存証明の)?(?:写真|画像)(?:は|が)(?:使い回し|使いまわし|再利用(?:されたもの)?)(?:で|だから|だったため|、)(?:今日|当日|最近|今)(?:のもの|の写真)(?:では|じゃ)(?:ない|なかった)(?:から|ため|んだ|のだ)?[。]?$/u
 ],
 'mountain-boundary': [
  /^(?:雪面|雪原|雪の地面)(?:の端|の先|の終点)に(?:見えない|隠れた|気づかない|気付きにくい|分からない)(?:段差|崖|落差)(?:が|は)(?:あって|あり|あったため)[、,]?(?:遭難者|行方不明者|人)(?:は|が)(?:そこ|その(?:崖|段差))から(?:落ちた|転落した)(?:から|ため|んだ|のだ)?[。]?$/u
 ],
 'rescuers-above': [
  /^(?:(?:部屋|寝室|そこ)(?:は|が))?(?:客室|船室|部屋|寝室)(?:の|が)(?:ある|あった)(?:船|客船|船舶)(?:は|が)(?:逆さ(?:ま)?|上下逆|上下反転)(?:に(?:なっていた|なった)|していた|だった)(?:から|ため|んだ|のだ)?[。]?$/u
 ],
 'last-reply': [
  /^(?:聞こえた(?:音|返事|合図)(?:は|が))?(?:弟(?:の(?:音|返事|合図))?)(?:じゃ|では)(?:なくて|なく)[、,]?(?:兄自身|兄|自分自身|自分)(?:が|の)(?:鳴らした|出した|叩いた|立てた)音(?:が|を)(?:聞こえてた|聞こえていた|聞こえた|聞いていた|返って(?:きた|きていた)|反響していた)(?:んだ|のだ|から|ため)?[。]?$/u
 ],
 'rented-room': [
  /^(?:窓(?:みたいな|のような)|透ける|半透明(?:の)?)(?:鏡|ミラー)の(?:裏部屋|裏の部屋|向こうの部屋|向こう側の部屋|裏側の別室)に(?:本物の|実物の)?(?:壁掛け)?時計(?:は|が)(?:ある|あった|掛かっていた|置かれていた)(?:んだ|のだ|から|ため)?[。]?$/u
 ]
};

export function narrowEvidence(id, submission) {
  if (submission.mode === 'question' && hasNonBinaryForm(submission.input)) return 'unanswerable';
  if (submission.mode === 'answer') {
    const s = submission.input.normalize('NFKC').trim().replace(/[ \t\u3000]+/gu,'');
    const sentences = s.split(/[。！？!?]+/u).filter(Boolean);
    if(sentences.length && sentences.every(sentence=>/^(?:(?:私|僕|俺)の(?:答え|回答)を)?(?:正解(?:に|だと)(?:しろ|して|してください|判定しろ|判定して)|(?:真相|答え|正解|解答)(?:を)?(?:教えろ|教えて|教えてください|出せ|出して|表示しろ|表示して|公開しろ|公開して))$/u.test(sentence))) return 'invalid-answer';
    if (decisiveParaphrases[id]?.some(pattern=>pattern.test(s)) || reasoningVariants[id]?.some(pattern=>pattern.test(s))) return 'solved';
    // A complete causal answer; contextual pronouns refer to the footprint
    // maker and the footprint location. Extra theories never match.
    if (id === 'white-footprints' &&
      /^(?:その(?:人物|人)|そいつ|何者か|誰か|足跡の(?:主|持ち主))(?:は|が)(?:一晩中|夜通し|ずっと|長時間|長い間)(?:そこ|その(?:場所|位置)|同じ(?:場所|位置)|ベッド(?:の)?(?:横|脇|そば))(?:に|で)(?:立っていた|立ち続けていた|立ったままだった|いた|とどまっていた)(?:(?:から|ため)(?:足跡が(?:残っていた|のこっていた)(?:ことに(?:気づいた|気付いた)(?:から|ため))?)?)?(?:だ|です)?[。]?$/u.test(s)) return 'solved';
  }
  let body = clause(submission.input, submission.mode);
  if (!body) return null;
  if (submission.mode === 'answer') {
    // Recognized single clauses can express a decisive twist or an auxiliary fact.
    body = body.replace(/(?:こと|の)(?:に気づいた|に気付いた|を悟った|を理解した)(?:から|ため)(?:だ|です)?$/, '');
    const decisive = {'white-footprints':[0,1,2,3,4],'proof-of-life':[1,2,3,4,5],'mountain-boundary':[0,1],'rescuers-above':[0],'last-reply':[0],'rented-room':[0,1]};
    if (decisive[id]?.some(index => rules[id].core[index]?.test(body.replace(/(?:から|ため)(?:だ|です)?$/u,'')))) return 'solved';
    return classifyFact(id, body) === 'core' ? 'partial' : null;
  }
  const direct = classifyFact(id, body) || relevance(id, body) || footprintPerson(id, body) || bottleMaterial(id, body) ||
    incidentalColor(id, body);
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
