'use strict';
// ===== ファイトモンスター データエディタ =====
const ED = { data: null, tab: 'monsters', sel: null, q: '', dirty: false };

const TYPE_OPTS = () => ED.data.types.map(t => [t.id, t.name]);
const MON_OPTS = () => ED.data.monsters.map(m => [m.id, `${String(m.no).padStart(3, '0')} ${m.name}`]);
const MOVE_OPTS = () => ED.data.moves.map(m => [m.id, `${m.name}（${(DB.type(m.type) || {}).name || m.type}・${m.power || '-'}）`]);
const STATUS_OPTS = [['', 'なし'], ['poison', 'どく'], ['burn', 'やけど'], ['paralyze', 'まひ'], ['sleep', 'ねむり'], ['freeze', 'こおり']];
const GENDER = [['m', 'おとこ'], ['f', 'おんな']];
const EFFECT_HELP = `【アビリティ効果 effects の書き方】 [{"k":"効果キー", ...パラメータ}]
typePower {type, mult}     … 指定タイプ技の威力倍率
allPower {mult}            … 全技の威力倍率
startStage {stat, n}       … 戦闘開始時 味方の能力段階（stat: atk/def/spd）
enemyStartStage {stat, n}  … 戦闘開始時 相手の能力段階（nはマイナス）
turnHeal {pct}             … 毎ターン味方HP回復（0.05=5%）
afterBattleHeal {pct}      … 戦闘後回復（主人公のみ）
shopDiscount {pct}         … ショップ割引（主人公のみ）
expMult / moneyMult / catchMult / healItemMult {mult}（主人公のみ）
critUp {n}                 … 急所率アップ（1段階=+6.25%）
inflictOnHit {status, chance} … 攻撃時に状態異常
damageTaken {mult}         … 受けるダメージ倍率
endure {chance}            … 倒れるダメージをHP1で耐える確率
statusImmune {statuses:[...]} … 状態異常無効
reroll {n} / chooseDice {n} … 1戦闘あたりの振り直し / 目の指定回数（主人公のみ）
missReroll {chance}        … ミスの目で別の技を出す確率
firstStrike {}             … 常に先攻`;
const ITEM_HELP = `【アイテム effect の書き方】
dice: {"mult":1.5} / {"types":["grass"],"typeMult":3.5} / {"quickMult":4} / {"pinchMult":3} / {"rareMult":3} / {"levelUp":3} / {"heal":true} / {"mult":999}=必中
heal: {"pct":0.3} / {"pct":0.4,"all":true} / {"revive":0.5}
status: {"cure":["poison","burn"],"clearDebuff":true}
battle: {"stats":{"atk":1}} / {"chooseDice":true} / {"reroll":true}
special: {"levelUp":1} / {"learnMove":true} / {"eraseMiss":true}
held: {"statMult":{"atk":1.15}} / {"typePower":{"type":"fire","mult":1.25}} / {"turnHeal":0.0625} / {"sash":true} / {"expMult":1.3} / {"moneyMult":1.5} / {"missDodge":0.5} / {"critUp":2} / {"allPower":1.2,"selfDmg":0.0625}`;

// ---------- スキーマ ----------
const personFields = (pre = '') => [
  [pre + 'name', '名前', 'text'], [pre + 'title', '肩書き', 'text'], [pre + 'type', '得意タイプ', 'select', TYPE_OPTS], [pre + 'gender', '性別', 'select', GENDER],
  [pre + 'ability.name', 'とくせい名', 'text'], [pre + 'ability.desc', 'とくせい説明', 'textarea'], [pre + 'ability.effects', 'とくせい効果(JSON)', 'json', null, EFFECT_HELP],
  [pre + 'team', '手持ち（進化はレベルで自動調整）', 'idlist', MON_OPTS], [pre + 'intro', '戦闘前セリフ', 'textarea'], [pre + 'lose', '敗北セリフ', 'textarea'],
  [pre + 'portrait.seed', '顔グラ シード', 'seed'], [pre + 'portrait.image', '顔グラ画像パス（空=自動生成）', 'text'], [pre, '顔グラ プレビュー', 'portrait'],
];
const SCHEMAS = {
  monsters: {
    label: 'ファイモン', list: 'monsters', title: m => `${String(m.no).padStart(3, '0')} ${m.name}`, sub: m => m.types.map(t => (DB.type(t) || {}).name).join('/') + (m.legendary ? ' ★伝説' : ''),
    icon: m => Sprites.monURL(m),
    fields: [
      ['', 'プレビュー', 'monpreview'],
      ['id', 'ID（変更非推奨）', 'text'], ['no', '図鑑No.', 'number'], ['name', '名前', 'text'],
      ['types', 'タイプ（1〜2）', 'multi', TYPE_OPTS], ['rarity', '内部レアリティ(1=よく出る〜5=激レア)', 'number'],
      ['legendary', '伝説（ステージ3ボス専用）', 'check'], ['starter', '御三家候補', 'check'],
      ['base.hp', 'たいりょく', 'number'], ['base.atk', 'こうげき', 'number'], ['base.def', 'ぼうぎょ', 'number'], ['base.spd', 'すばやさ', 'number'],
      ['expYield', '倒した時の経験値係数', 'number'],
      ['evo.to', '進化先', 'select', () => [['', '（進化しない）']].concat(MON_OPTS())], ['evo.level', '進化レベル', 'number'],
      ['learnset', '覚えるわざ', 'idlist', MOVE_OPTS], ['desc', '図鑑説明', 'textarea'],
      ['sprite.seed', 'ドット絵シード', 'seed'], ['sprite.plan', '体型', 'select', () => ['blob', 'biped', 'quad', 'bird', 'serpent', 'floaty', 'bug', 'fish'].map(x => [x, x])],
      ['sprite.size', 'サイズ(1〜4)', 'number'], ['sprite.image', '画像パス（例: assets/img/m001.png 空=自動生成）', 'text'],
    ],
    make: () => { const no = Math.max(0, ...ED.data.monsters.map(m => m.no)) + 1; return { id: newId('m', ED.data.monsters), no, name: 'シンファイモン', types: ['normal'], rarity: 2, legendary: false, base: { hp: 50, atk: 50, def: 50, spd: 50 }, evo: null, stage: 1, learnset: ['normal_01'], desc: '', expYield: 20, sprite: { seed: rint(), plan: 'blob', size: 1, image: '' } }; },
  },
  moves: {
    label: 'わざ', list: 'moves', title: m => m.name, sub: m => `${(DB.type(m.type) || {}).name || m.type} ${m.kind} 威力${m.power} ★${m.tier}`,
    fields: [
      ['id', 'ID', 'text'], ['name', '名前', 'text'], ['type', 'タイプ', 'select', TYPE_OPTS],
      ['kind', '種類', 'select', () => [['attack', 'こうげき'], ['buff', '能力アップ'], ['debuff', '能力ダウン'], ['heal', 'かいふく'], ['inflict', '状態異常'], ['miss', 'ミス']]],
      ['power', '威力', 'number'], ['tier', '強さランク(1〜5：高いほど覚えにくい)', 'number'], ['missRisk', '+ミス同時習得の確率(0〜1)', 'number'],
      ['target', '対象', 'select', () => [['front', '正面の相手'], ['all', '相手全体'], ['lowest', 'HP最小の相手'], ['random', 'ランダムな相手'], ['self', '自分'], ['allies', '味方全体']]],
      ['status', '状態異常', 'select', () => STATUS_OPTS], ['chance', '状態異常の確率(0〜1)', 'number'],
      ['drain', '吸収率(0〜1)', 'number'], ['recoil', '反動率(0〜1)', 'number'], ['crit', '急所に当たりやすい', 'check'],
      ['pct', '回復割合(0〜1)', 'number'], ['stats', '能力変化(JSON) 例 {"atk":1}', 'json'], ['targetDebuff', '追加効果(JSON) 例 {"stat":"def","n":-1,"chance":0.2}', 'json'],
      ['desc', '説明', 'textarea'],
    ],
    make: () => ({ id: newId('mv_', ED.data.moves), name: 'あたらしいわざ', type: 'normal', kind: 'attack', power: 40, tier: 1, target: 'front', missRisk: 0, desc: '' }),
  },
  items: {
    label: 'アイテム', list: 'items', title: m => m.name, sub: m => `${m.cat} ¥${m.price}${m.shop ? '' : ' 非売品'}`,
    fields: [
      ['id', 'ID', 'text'], ['name', '名前', 'text'],
      ['cat', '分類', 'select', () => [['dice', 'ホカクダイス'], ['heal', 'かいふく'], ['status', '状態異常回復'], ['battle', 'バトル用'], ['special', 'とくべつ'], ['held', 'もちもの']]],
      ['price', '価格', 'number'], ['shop', 'ショップで売る', 'check'], ['rarity', 'レア度(1〜5)', 'number'], ['desc', '説明', 'textarea'],
      ['effect', '効果(JSON)', 'json', null, ITEM_HELP],
    ],
    make: () => ({ id: newId('it_', ED.data.items), name: 'あたらしいどうぐ', cat: 'heal', price: 300, desc: '', shop: true, rarity: 1, effect: { pct: .3 } }),
  },
  heroes: {
    label: '主人公', list: 'heroes', title: m => m.name, sub: m => (DB.type(m.type) || {}).name + ' ' + m.ability.name,
    fields: [['id', 'ID', 'text'], ['name', '名前', 'text'], ['type', 'タイプ', 'select', TYPE_OPTS], ['gender', '性別', 'select', GENDER],
      ['ability.name', 'とくせい名', 'text'], ['ability.desc', 'とくせい説明', 'textarea'], ['ability.effects', 'とくせい効果(JSON)', 'json', null, EFFECT_HELP],
      ['portrait.seed', '顔グラ シード', 'seed'], ['portrait.image', '顔グラ画像パス', 'text'], ['', 'プレビュー', 'portrait']],
    make: () => ({ id: newId('hero_', ED.data.heroes), name: 'ナナシ', type: 'normal', gender: 'm', ability: { name: 'とくせい', desc: '', effects: [] }, portrait: { seed: rint(), image: '' } }),
  },
  gymLeaders: { label: 'ジムリーダー', list: 'gymLeaders', title: m => m.name, sub: m => m.title, fields: [['id', 'ID', 'text'], ...personFields()], make: () => mkPerson('gym_', 'ジムリーダー') },
  eliteFour: { label: 'してんのう', list: 'eliteFour', title: m => m.name, sub: m => m.title, fields: [['id', 'ID', 'text'], ...personFields()], make: () => mkPerson('elite_', 'してんのう') },
  champions: { label: 'チャンピオン', list: 'champions', title: m => m.name, sub: m => (DB.type(m.type) || {}).name, fields: [['id', 'ID', 'text'], ...personFields()], make: () => mkPerson('champ_', 'チャンピオン') },
  evilOrgs: {
    label: 'あくのそしき', list: 'evilOrgs', title: m => m.org, sub: m => `${m.exec.name} / ${m.boss.name}`,
    fields: [['id', 'ID', 'text'], ['org', '組織名', 'text'], ['goal', '目的', 'text'], ['types', '組織のタイプ', 'multi', TYPE_OPTS],
      ['#', '── かんぶ ──', 'head'], ...personFields('exec.'), ['exec.intro2', '再戦時セリフ', 'textarea'], ['exec.lose2', '再戦敗北セリフ', 'textarea'],
      ['#', '── ボス ──', 'head'], ...personFields('boss.')],
    make: () => ({ id: newId('org_', ED.data.evilOrgs), org: 'ナゾ団', goal: '', types: ['dark'], exec: mkPerson('x', 'かんぶ'), boss: mkPerson('x', 'ボス') }),
  },
  trainerClasses: {
    label: 'トレーナー種別', list: 'trainerClasses', title: m => m.title, sub: m => m.types.map(t => (DB.type(t) || {}).name).join('/') || 'ランダム',
    fields: [['id', 'ID', 'text'], ['title', '肩書き', 'text'], ['types', '使うタイプ（空=ランダム）', 'multi', TYPE_OPTS], ['gender', '性別', 'select', GENDER]],
    make: () => ({ id: newId('cls_', ED.data.trainerClasses), title: 'たびびと', types: [], gender: 'm' }),
  },
  stages: {
    label: 'ステージ', list: 'stages', title: m => `STAGE ${m.id} ${m.name}`, sub: m => `Lv${m.lv[0]}〜${m.lv[1]}`, fixed: true,
    fields: [['name', '名前', 'text'], ['sub', 'サブタイトル', 'text'], ['theme', '見た目', 'select', () => [['nature', '自然'], ['city', '街'], ['ruins', '遺跡'], ['cave', '洞窟・聖殿']]],
      ['rows', 'マス数（行数）', 'number'], ['wildTypes', '出現しやすいタイプ', 'multi', TYPE_OPTS], ['lv.0', '野生Lv（開始）', 'number'], ['lv.1', '野生Lv（終盤）', 'number'],
      ['bosses', 'ボス(JSON) kind: gym/evilExec/evilBoss/legend/elite/champ', 'json']],
  },
  types: {
    label: 'タイプ', list: 'types', title: m => m.name, sub: m => m.id, fixed: true,
    fields: [['', 'タイプ相性表', 'chart'], ['name', '表示名', 'text'], ['color', '色', 'color']],
  },
};
const SPECIAL = { story: 'ストーリー', balance: 'バランス', audio: 'サウンド' };

function rint() { return Math.floor(Math.random() * 2 ** 31); }
function newId(pre, list) { let i = list.length + 1; while (list.some(x => x.id === pre + i)) i++; return pre + i; }
function mkPerson(pre, title) { return { id: pre ? newId(pre, ED.data[{ gym_: 'gymLeaders', elite_: 'eliteFour', champ_: 'champions' }[pre]] || []) : '', name: 'ナナシ', title, type: 'normal', gender: 'm', ability: { name: 'とくせい', desc: '', effects: [] }, team: [], intro: 'しょうぶだ！', lose: 'まけた…', portrait: { seed: rint(), image: '' } }; }
function getP(o, p) { if (!p) return o; return p.split('.').reduce((a, k) => a == null ? undefined : a[k], o); }
function setP(o, p, v) {
  const ks = p.split('.'); let a = o;
  for (let i = 0; i < ks.length - 1; i++) { if (a[ks[i]] == null || typeof a[ks[i]] !== 'object') a[ks[i]] = /^\d+$/.test(ks[i + 1]) ? [] : {}; a = a[ks[i]]; }
  a[ks[ks.length - 1]] = v;
}
function mark() { ED.dirty = true; $('#dirty').textContent = '● 未保存の変更あり'; DB.reindex(); }

// ---------- 起動 ----------
function boot() {
  let src = window.FM_DATA;
  const custom = localStorage.getItem('fm_custom_data');
  ED.data = U.clone(src);
  DB.data = ED.data; DB.reindex();
  render();
  if (custom) {
    $('#status').textContent = 'ゲームにカスタムデータが適用中です。';
    const b = h('button', { class: 'ebtn', onclick: () => { ED.data = JSON.parse(custom); DB.data = ED.data; DB.reindex(); Sprites.clear(); render(); b.remove(); $('#status').textContent = '適用中のカスタムデータを読み込みました'; } }, '適用中のデータを読み込む');
    $('#status').appendChild(b);
  }
  window.addEventListener('beforeunload', e => { if (ED.dirty) { e.preventDefault(); e.returnValue = ''; } });
}

function render() {
  const nav = $('#nav'); nav.innerHTML = '';
  Object.entries(SCHEMAS).forEach(([k, s]) => nav.appendChild(h('button', { class: 'nav' + (ED.tab === k ? ' on' : ''), onclick: () => { ED.tab = k; ED.sel = null; ED.q = ''; render(); } }, s.label, h('small', null, ED.data[s.list].length))));
  Object.entries(SPECIAL).forEach(([k, l]) => nav.appendChild(h('button', { class: 'nav' + (ED.tab === k ? ' on' : ''), onclick: () => { ED.tab = k; ED.sel = null; render(); } }, l)));
  if (SCHEMAS[ED.tab]) renderList(); else renderSpecial();
}

function renderList() {
  const s = SCHEMAS[ED.tab];
  const arr = ED.data[s.list];
  const listEl = $('#list'); listEl.innerHTML = '';
  $('#list').style.display = '';
  const q = h('input', { class: 'search', placeholder: '検索…', value: ED.q });
  q.addEventListener('input', () => { ED.q = q.value; draw(); });
  const tools = h('div', { class: 'ltools' }, q,
    !s.fixed ? h('button', { class: 'ebtn sm', onclick: () => { const it = s.make(); arr.push(it); ED.sel = arr.length - 1; mark(); render(); } }, '＋追加') : null);
  const ul = h('div', { class: 'items' });
  listEl.append(tools, ul);
  const draw = () => {
    ul.innerHTML = '';
    arr.forEach((it, i) => {
      const t = s.title(it), sub = s.sub ? s.sub(it) : '';
      if (ED.q && !(t + sub + (it.id || '')).includes(ED.q)) return;
      ul.appendChild(h('div', { class: 'li' + (ED.sel === i ? ' on' : ''), onclick: () => { ED.sel = i; render(); } },
        s.icon ? h('img', { src: s.icon(it) }) : null, h('div', null, h('b', null, t), h('small', null, sub))));
    });
  };
  draw();
  const on = ul.querySelector('.li.on'); if (on) on.scrollIntoView({ block: 'center' });
  renderForm();
}

function renderForm() {
  const s = SCHEMAS[ED.tab];
  const f = $('#form'); f.innerHTML = '';
  const arr = ED.data[s.list];
  const it = arr[ED.sel];
  if (!it) { f.appendChild(h('p', { class: 'hint' }, '左のリストから えらんでください。')); return; }
  const head = h('div', { class: 'fhead' }, h('h2', null, s.title(it)),
    !s.fixed ? h('button', { class: 'ebtn sm', onclick: () => { const c = U.clone(it); c.id = newId((it.id || 'x').replace(/\d+$/, ''), arr); if (c.no != null) c.no = Math.max(...arr.map(x => x.no)) + 1; arr.push(c); ED.sel = arr.length - 1; mark(); render(); } }, '複製') : null,
    !s.fixed ? h('button', { class: 'ebtn sm danger', onclick: () => delItem(s, it) }, '削除') : null);
  f.appendChild(head);
  s.fields.forEach(fd => f.appendChild(field(it, fd)));
}

function delItem(s, it) {
  if (!confirm(`「${s.title(it)}」を削除しますか？`)) return;
  const arr = ED.data[s.list];
  arr.splice(arr.indexOf(it), 1);
  // 参照の掃除
  if (s.list === 'monsters') {
    ED.data.monsters.forEach(m => { if (m.evo && m.evo.to === it.id) m.evo = null; });
    const clean = p => { if (p && p.team) p.team = p.team.filter(x => x !== it.id); };
    ['gymLeaders', 'eliteFour', 'champions'].forEach(k => ED.data[k].forEach(clean));
    ED.data.evilOrgs.forEach(o => { clean(o.exec); clean(o.boss); });
  }
  if (s.list === 'moves') ED.data.monsters.forEach(m => m.learnset = m.learnset.filter(x => x !== it.id));
  ED.sel = null; mark(); render();
}

function field(it, [path, label, type, opts, help]) {
  const row = h('div', { class: 'frow ' + type });
  const lab = h('label', null, label);
  const val = getP(it, path);
  const set = v => { setP(it, path, v); mark(); if (['name', 'types', 'sprite.seed', 'sprite.plan', 'sprite.size', 'no', 'legendary'].includes(path)) refreshTitle(); };
  const refreshTitle = () => { Sprites.clear(); const keep = ED.sel; renderList(); ED.sel = keep; };
  let ctl;
  switch (type) {
    case 'head': return h('h3', { class: 'fsec' }, label);
    case 'text': ctl = h('input', { value: val ?? '' }); ctl.addEventListener('change', () => set(ctl.value)); break;
    case 'color': ctl = h('input', { type: 'color', value: val || '#999999' }); ctl.addEventListener('change', () => { set(ctl.value); Sprites.clear(); }); break;
    case 'textarea': ctl = h('textarea', { rows: 3 }, val ?? ''); ctl.addEventListener('change', () => set(ctl.value)); break;
    case 'number': ctl = h('input', { type: 'number', step: 'any', value: val ?? '' }); ctl.addEventListener('change', () => {
      if (ctl.value === '') { set(path.startsWith('evo.') ? undefined : 0); return; }
      if (path === 'evo.level' && !it.evo) it.evo = { to: '', level: 0 };
      set(+ctl.value);
    }); break;
    case 'check': ctl = h('input', { type: 'checkbox' }); ctl.checked = !!val; ctl.addEventListener('change', () => set(ctl.checked)); break;
    case 'seed': {
      const inp = h('input', { type: 'number', value: val ?? 0 });
      inp.addEventListener('change', () => set(+inp.value));
      ctl = h('div', { class: 'inl' }, inp, h('button', { class: 'ebtn sm', onclick: () => { inp.value = rint(); set(+inp.value); Sprites.clear(); renderForm(); refreshTitle(); } }, '🎲 ランダム'));
      break;
    }
    case 'select': {
      ctl = h('select');
      const o = typeof opts === 'function' ? opts() : opts;
      o.forEach(([v, l]) => { const op = h('option', { value: v }, l); if ((val ?? '') === v) op.selected = true; ctl.appendChild(op); });
      ctl.addEventListener('change', () => {
        if (path === 'evo.to') { if (!ctl.value) { it.evo = null; mark(); renderForm(); return; } if (!it.evo) it.evo = { to: '', level: 20 }; }
        set(ctl.value || (path === 'status' ? undefined : ctl.value));
        if (path.endsWith('type')) renderForm();
      });
      break;
    }
    case 'multi': {
      ctl = h('div', { class: 'chips' });
      const o = typeof opts === 'function' ? opts() : opts;
      const cur = val || [];
      o.forEach(([v, l]) => {
        const c = h('button', { class: 'chip' + (cur.includes(v) ? ' on' : ''), style: { '--c': (DB.type(v) || {}).color || '#888' } }, l);
        c.addEventListener('click', () => {
          let nv = (getP(it, path) || []).slice();
          if (nv.includes(v)) nv = nv.filter(x => x !== v); else { nv.push(v); if (path === 'types' && nv.length > 2) nv.shift(); }
          if (path === 'types' && !nv.length) return;
          set(nv); renderForm();
        });
        ctl.appendChild(c);
      });
      break;
    }
    case 'idlist': {
      const o = typeof opts === 'function' ? opts() : opts;
      const names = Object.fromEntries(o);
      const cur = val || [];
      ctl = h('div', { class: 'idlist' });
      cur.forEach((id, i) => ctl.appendChild(h('span', { class: 'idchip' + (names[id] ? '' : ' bad') }, names[id] || `不明(${id})`, h('i', { onclick: () => { const nv = cur.slice(); nv.splice(i, 1); set(nv); renderForm(); } }, '×'))));
      const sel = h('select', null, h('option', { value: '' }, '＋ 追加…'), o.map(([v, l]) => h('option', { value: v }, l)));
      sel.addEventListener('change', () => { if (!sel.value) return; set(cur.concat([sel.value])); renderForm(); });
      ctl.appendChild(sel);
      break;
    }
    case 'json': {
      ctl = h('textarea', { rows: 4, class: 'mono' }, val === undefined ? '' : JSON.stringify(val, null, 0));
      const err = h('div', { class: 'err' });
      ctl.addEventListener('change', () => {
        if (ctl.value.trim() === '') { set(undefined); err.textContent = ''; return; }
        try { set(JSON.parse(ctl.value)); err.textContent = ''; ctl.classList.remove('bad'); }
        catch (e) { err.textContent = 'JSONの書き方が正しくありません: ' + e.message; ctl.classList.add('bad'); }
      });
      ctl = h('div', null, ctl, err, help ? h('details', null, h('summary', null, '書き方ヘルプ'), h('pre', null, help)) : null);
      break;
    }
    case 'monpreview': {
      const sizes = [128, 64];
      const box = h('div', { class: 'prev' }, sizes.map(z => h('img', { src: Sprites.monURL(it), width: z, height: z })));
      const chain = DB.evoChain(it.id);
      box.appendChild(h('div', { class: 'chain' }, chain.map(id => h('span', { class: id === it.id ? 'cur' : '', onclick: () => { ED.sel = ED.data.monsters.findIndex(m => m.id === id); render(); } }, h('img', { src: Sprites.monURL(DB.mon(id)) }), DB.mon(id).name))));
      const tot = ['hp', 'atk', 'def', 'spd'].reduce((a, k) => a + ((it.base || {})[k] || 0), 0);
      box.appendChild(h('small', null, `種族値合計 ${tot}`));
      return h('div', { class: 'frow' }, box);
    }
    case 'portrait': {
      const p = path ? getP(it, path.replace(/\.$/, '')) : it;
      return h('div', { class: 'frow' }, h('label', null, label), h('img', { class: 'pprev', src: Sprites.portraitURL(p, p.type), width: 96, height: 96 }));
    }
    case 'chart': return chartEditor();
  }
  row.append(lab, ctl);
  return row;
}

function chartEditor() {
  const T = ED.data.types, C = ED.data.typeChart;
  const tbl = h('table', { class: 'chart' });
  tbl.appendChild(h('tr', null, h('th', null, '攻＼防'), T.map(t => h('th', { style: { background: t.color } }, t.name.slice(0, 2)))));
  T.forEach(a => {
    tbl.appendChild(h('tr', null, h('th', { style: { background: a.color } }, a.name), T.map(d => {
      const v = (C[a.id] || {})[d.id] ?? 1;
      const td = h('td', { class: 'v' + String(v).replace('.', '') }, v === 1 ? '' : v === .5 ? '½' : String(v));
      td.addEventListener('click', () => {
        const cyc = [1, 2, .5, 0]; const nv = cyc[(cyc.indexOf(v) + 1) % 4];
        C[a.id] = C[a.id] || {}; if (nv === 1) delete C[a.id][d.id]; else C[a.id][d.id] = nv;
        mark(); renderForm();
      });
      return td;
    })));
  });
  return h('div', { class: 'frow' }, h('p', { class: 'hint' }, 'セルをクリックで 1 → 2 → ½ → 0 と切り替わります（行=攻撃側, 列=防御側）'), tbl);
}

function renderSpecial() {
  $('#list').style.display = 'none';
  const f = $('#form'); f.innerHTML = '';
  if (ED.tab === 'story') {
    f.appendChild(h('h2', null, 'ストーリー'));
    f.appendChild(h('p', { class: 'hint' }, '1行 = 1メッセージ。{hero} {starter} {org} {legend} が名前に置き換わります。'));
    const st = ED.data.story;
    const add = (label, get, setv) => {
      const ta = h('textarea', { rows: 4 }, (get() || []).join('\n'));
      ta.addEventListener('change', () => { setv(ta.value.split('\n').filter(x => x.trim())); mark(); });
      f.appendChild(h('div', { class: 'frow textarea' }, h('label', null, label), ta));
    };
    const pr = h('input', { value: st.professor || '' }); pr.addEventListener('change', () => { st.professor = pr.value; mark(); });
    f.appendChild(h('div', { class: 'frow' }, h('label', null, '博士の名前'), pr));
    [['intro', 'オープニング'], ['afterStarter', 'パートナー選択後'], ['legendIntro', '伝説戦の前'], ['legendWin', '伝説を倒した'], ['legendCaught', '伝説を捕まえた'], ['ending', 'エンディング'], ['gameover', 'ゲームオーバー']]
      .forEach(([k, l]) => add(l, () => st[k], v => st[k] = v));
    ['1', '2', '3', '4'].forEach(n => add(`ステージ${n} 開始`, () => st.stage[n], v => st.stage[n] = v));
    f.appendChild(h('h3', { class: 'fsec' }, 'トレーナーのセリフ候補'));
    add('一般トレーナー 戦闘前', () => ED.data.trainerLines.intro, v => ED.data.trainerLines.intro = v);
    add('一般トレーナー 敗北', () => ED.data.trainerLines.lose, v => ED.data.trainerLines.lose = v);
    add('名前候補（男）', () => ED.data.trainerNames.m, v => ED.data.trainerNames.m = v);
    add('名前候補（女）', () => ED.data.trainerNames.f, v => ED.data.trainerNames.f = v);
  }
  if (ED.tab === 'balance') {
    f.appendChild(h('h2', null, 'バランス調整'));
    const B = ED.data.balance;
    const desc = {
      expMult: '経験値倍率', moneyMult: 'お金倍率', catchMult: '捕獲率倍率', fileusRate: 'センターでファイルス感染する確率', fileusExp: 'ファイルスの経験値倍率',
      startMoney: '初期所持金', startItems: '初期アイテム(JSON)', partyMax: '手持ち上限', missCountWild: '(未使用)野生のミス数', missCountTrainer: 'トレーナーのミス数', missCountBoss: 'ボスのミス数',
      legendHpMult: '伝説戦のHP倍率', legendActions: '伝説の1ターン行動回数', bossHpMult: '(予備)ボスHP倍率', critBase: '急所の基本確率', nodeWeights: 'マスの出現比率(JSON)',
      postBattleRegen: '戦闘後の自然回復(割合)', damageDiv: 'ダメージ計算の除数（小さいほど高火力）', starterLevel: '最初のパートナーのレベル', ownStatMult: '手持ちの能力倍率（トレーナーボーナス）',
    };
    Object.keys(B).forEach(k => {
      const v = B[k];
      let ctl;
      if (typeof v === 'object') { ctl = h('textarea', { rows: 3, class: 'mono' }, JSON.stringify(v)); ctl.addEventListener('change', () => { try { B[k] = JSON.parse(ctl.value); mark(); ctl.classList.remove('bad'); } catch (e) { ctl.classList.add('bad'); } }); }
      else { ctl = h('input', { type: 'number', step: 'any', value: v }); ctl.addEventListener('change', () => { B[k] = +ctl.value; mark(); }); }
      f.appendChild(h('div', { class: 'frow' }, h('label', null, `${desc[k] || k}（${k}）`), ctl));
    });
  }
  if (ED.tab === 'audio') {
    f.appendChild(h('h2', null, 'サウンド差し替え'));
    f.appendChild(h('p', { class: 'hint' }, 'ファイルを assets/bgm/ や assets/se/ に置き、パスを入力してください（例: assets/bgm/battle.mp3）。空欄なら内蔵のチップチューンが鳴ります。'));
    const A = ED.data.audio;
    [['bgm', 'BGM'], ['se', '効果音']].forEach(([g, l]) => {
      f.appendChild(h('h3', { class: 'fsec' }, l));
      Object.keys(A[g]).forEach(k => {
        const inp = h('input', { value: A[g][k] || '', placeholder: '（内蔵音源）' });
        inp.addEventListener('change', () => { A[g][k] = inp.value.trim(); mark(); });
        f.appendChild(h('div', { class: 'frow' }, h('label', null, k), inp));
      });
    });
  }
}

// ---------- 検証 ----------
function validate() {
  const d = ED.data, out = [];
  const ids = (arr, name) => { const s = new Set(); arr.forEach(x => { if (s.has(x.id)) out.push(`${name}: IDが重複 ${x.id}`); s.add(x.id); }); };
  ids(d.monsters, 'ファイモン'); ids(d.moves, 'わざ'); ids(d.items, 'アイテム'); ids(d.heroes, '主人公');
  const T = new Set(d.types.map(t => t.id));
  d.monsters.forEach(m => {
    if (!m.types || !m.types.length || m.types.some(t => !T.has(t))) out.push(`${m.name}: タイプが不正`);
    if (m.evo && m.evo.to && !DB.mon(m.evo.to)) out.push(`${m.name}: 進化先が存在しない`);
    if (m.evo && m.evo.to && !(m.evo.level > 0)) out.push(`${m.name}: 進化レベル未設定`);
    if (!m.learnset || !m.learnset.length) out.push(`${m.name}: 覚える技がない`);
    (m.learnset || []).forEach(x => { if (!DB.moveMap[x]) out.push(`${m.name}: 存在しない技 ${x}`); });
    ['hp', 'atk', 'def', 'spd'].forEach(k => { if (!(m.base && m.base[k] > 0)) out.push(`${m.name}: 種族値${k}が不正`); });
  });
  const teams = [['ジム', d.gymLeaders], ['四天王', d.eliteFour], ['チャンピオン', d.champions]];
  teams.forEach(([n, a]) => a.forEach(p => (p.team || []).forEach(x => { if (!DB.mon(x)) out.push(`${n} ${p.name}: 存在しないファイモン ${x}`); })));
  if (d.monsters.filter(m => m.legendary).length < 1) out.push('伝説のファイモンが1体もいません');
  if (d.eliteFour.length < 4) out.push('してんのうは4人以上必要です');
  if (d.heroes.length < 3) out.push('主人公は3人以上必要です');
  if (!d.gymLeaders.length || !d.champions.length || !d.evilOrgs.length) out.push('ジムリーダー/チャンピオン/悪の組織が最低1つずつ必要です');
  return out;
}

// ---------- 入出力 ----------
function download(name, text, type) {
  const a = h('a', { href: URL.createObjectURL(new Blob([text], { type })), download: name });
  document.body.appendChild(a); a.click(); a.remove();
}
function exportJs() {
  download('gamedata.js', '// ファイトモンスター ゲームデータ（editor.html で編集できます）\nwindow.FM_DATA = ' + JSON.stringify(ED.data, null, 1) + ';\n', 'text/javascript');
  ED.dirty = false; $('#dirty').textContent = '';
  toast('gamedata.js をダウンロードしました。data/ フォルダの同名ファイルと差し替えてください。');
}
function importFile(file) {
  const r = new FileReader();
  r.onload = () => {
    try {
      let t = String(r.result);
      const i = t.indexOf('{'); const j = t.lastIndexOf('}');
      const d = JSON.parse(t.slice(i, j + 1));
      if (!d.monsters || !d.moves) throw new Error('ゲームデータではありません');
      ED.data = d; DB.data = d; DB.reindex(); Sprites.clear(); ED.sel = null; mark(); render();
      toast('読み込みました');
    } catch (e) { alert('読み込みに失敗しました: ' + e.message); }
  };
  r.readAsText(file);
}
function toast(m) { const t = h('div', { class: 'etoast' }, m); document.body.appendChild(t); setTimeout(() => t.remove(), 3500); }

window.addEventListener('DOMContentLoaded', () => {
  $('#btnExport').onclick = exportJs;
  $('#btnJson').onclick = () => download('gamedata.json', JSON.stringify(ED.data, null, 1), 'application/json');
  $('#btnImport').onclick = () => $('#file').click();
  $('#file').onchange = e => { if (e.target.files[0]) importFile(e.target.files[0]); e.target.value = ''; };
  $('#btnApply').onclick = () => {
    const errs = validate();
    if (errs.length && !confirm(`問題が ${errs.length} 件あります。それでも適用しますか？\n\n` + errs.slice(0, 15).join('\n'))) return;
    try { localStorage.setItem('fm_custom_data', JSON.stringify(ED.data)); toast('ゲームに適用しました。ゲーム画面を再読み込みすると反映されます。'); }
    catch (e) { alert('保存に失敗: ' + e.message); }
  };
  $('#btnUnapply').onclick = () => { if (confirm('ゲームに適用したカスタムデータを解除しますか？')) { localStorage.removeItem('fm_custom_data'); toast('解除しました（標準データに戻ります）'); } };
  $('#btnValidate').onclick = () => { const e = validate(); alert(e.length ? `問題 ${e.length} 件:\n\n` + e.slice(0, 40).join('\n') : '問題は見つかりませんでした！'); };
  $('#btnReset').onclick = () => { if (confirm('編集内容を破棄して data/gamedata.js の状態に戻しますか？')) { ED.data = U.clone(window.FM_DATA); DB.data = ED.data; DB.reindex(); Sprites.clear(); ED.sel = null; ED.dirty = false; $('#dirty').textContent = ''; render(); } };
  boot();
});
