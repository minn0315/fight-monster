'use strict';
// ===== 各画面 =====
const Screens = {
  // ---------- 人物（主人公・テイマー）の能力 ----------
  personInfo(p, opt = {}) {
    if (!p) return;
    const ab = p.ability || { name: 'なし', desc: '', effects: [] };
    const purl = p.portraitUrl || Sprites.portraitURL(p);
    const body = h('div', { class: 'pinfo' },
      h('div', { class: 'pihead' }, h('img', { class: 'pportrait', src: purl }),
        h('div', null, h('small', null, p.title || (opt.hero ? 'しゅじんこう' : '')), h('h3', null, p.name), p.type ? UI.typeBadge(p.type) : null)),
      h('div', { class: 'piabil' }, h('div', { class: 'pin' }, '★ スキル「', ab.name, '」'), h('p', null, ab.desc),
        h('ul', null, (ab.effects || []).map(e => h('li', null, Eng.effText(e))))),
      opt.team && opt.team.length ? h('div', { class: 'piteam' }, h('b', null, 'てもち'), h('div', { class: 'pimons' }, opt.team.map(m => h('div', { class: 'pimon' + (m.hp <= 0 ? ' down' : '') },
        UI.monImg(m, 56), h('small', null, `${DB.mon(m.sp).name} Lv${m.lv}`), h('div', null, DB.mon(m.sp).types.map(t => UI.typeBadge(t, true))))))) : null,
      opt.teamHidden ? h('p', { class: 'muted' }, `てもち: ${opt.teamHidden}体（くわしくは たたかって たしかめよう）`) : null);
    return UI.modal(body, { title: opt.hero ? 'しゅじんこうの のうりょく' : 'あいての のうりょく', closable: true, cls: 'wide' });
  },
  credits() {
    UI.modal(h('div', { class: 'help' }, h('section', null, h('h3', null, 'ファイトモンスター'), h('p', null, 'ゲームデザイン・プログラム・ドット絵・音楽: Fight Monster Project'), h('p', null, 'フォント: DotGothic16 (Google Fonts)'), h('p', null, 'Thank you for playing!'))), { title: 'クレジット', closable: true });
  },

  // ---------- タイトル ----------
  title() {
    Sound.playBgm('title');
    const dex = Save.dex();
    const regCount = DB.data.monsters.filter(m => !m.gacha && dex.reg[m.id]).length;
    const mainN = DB.data.monsters.filter(m => !m.gacha).length;
    const gOwn = GMons.owned();
    const pool = DB.data.monsters.filter(m => !m.legendary && (!m.gacha || gOwn[m.id]));
    const parade = h('div', { class: 'parade' });
    U.shuffle(pool).slice(0, 9).forEach((m, i) => {
      const im = UI.monImg(m.id, 96, 'pmon');
      const w = h('div', { class: 'walker', style: { animationDelay: (-i * 2.6) + 's' } }, im);
      // 絵が 読みこめるまでは かくしておく（名前の 文字だけが 出ないように）
      if (!(im.complete && im.naturalWidth) && !im.src.startsWith('data:')) { w.style.visibility = 'hidden'; im.addEventListener('load', () => { if (im.naturalWidth) w.style.visibility = ''; }); }
      im.style.animationDelay = (i * .17) + 's';
      parade.appendChild(w);
    });
    const has = Save.hasRun();
    const el = h('div', { class: 'title' },
      h('div', { class: 'sky' }, h('div', { class: 'sun' }), h('div', { class: 'cloud c1' }), h('div', { class: 'cloud c2' }), h('div', { class: 'cloud c3' }), h('div', { class: 'hill h1' }), h('div', { class: 'hill h2' })),
      h('div', { class: 'logo' },
        h('div', { class: 'logo-sub' }, 'ローグライク・ダイスバトル'),
        h('div', { class: 'logo-main' }, h('span', { class: 'l1' }, 'ファイト'), h('span', { class: 'l2' }, 'モンスター')),
        h('div', { class: 'logo-dice' }, UI.dieFace(3), UI.dieFace(6), UI.dieFace(1))),
      parade,
      h('div', { class: 'tmenu' },
        h('div', { class: 'tmain' },
          h('button', { class: 'btn primary big', onclick: () => Game.newRun() }, 'はじめから'),
          h('button', { class: 'btn big', disabled: !has, onclick: () => Game.continueRun() }, 'つづきから'),
          h('button', { class: 'btn gachabtn', onclick: () => Gacha.screen() }, 'ガチャ'),
          h('button', { class: 'btn', onclick: () => Screens.dex() }, 'ノート', h('small', null, `${regCount}/${mainN}`)),
          h('button', { class: 'btn', onclick: () => Screens.ranking() }, 'ランキング', h('small', null, '無限の塔'))),
        h('div', { class: 'tsub' },
          h('button', { class: 'btn', onclick: () => Screens.chars() }, '👤 キャラ'),
          h('button', { class: 'btn', onclick: () => Account.screen() }, Account.logged() ? `🔑 ${Account.meta().name}` : '🔑 アカウント'),
          h('button', { class: 'btn', onclick: () => Screens.settings() }, '⚙ せってい'),
          h('button', { class: 'btn', onclick: () => Screens.help() }, '？ あそびかた'),
          h('button', { class: 'btn', onclick: () => Screens.credits() }, '♪ クレジット'))),
      h('div', { class: 'tcoins' }, '🪙 コイン ', h('b', null, Coins.get()), (tk => tk.t1 || tk.t10 || tk.frag ? h('span', { class: 'ttk' }, `🎫${tk.t1}` + (tk.t10 ? ` 🎟${tk.t10}` : '') + (tk.frag ? ` 🧩${tk.frag}/10` : '')) : null)(Tickets.get())),
      h('div', { class: 'tfoot' }, `クリア回数 ${dex.clears} ・ 挑戦回数 ${dex.runs}`, h('span', null, "Ver.1.1  © Fight Monster Project")));
    UI.setScreen(el, 'scr-title');
    Account.onTitle();
    Game.checkVersion();
  },

  // ---------- キャラせってい（ぞくせいごとに 主人公の見た目を えらぶ） ----------
  chars() {
    const owned = Skins.owned(), eq = Skins.equipped();
    const all = DB.data.gachaChars || [];
    const grid = h('div', { class: 'ch-grid' }, DB.data.types.map(t => {
      const hero = DB.data.heroes.find(x => x.type === t.id); if (!hero) return null;
      const mine = all.filter(c => c.type === t.id && owned[c.id]).length;
      return h('button', { class: 'ch-card', style: { '--tc': t.color }, onclick: () => pick(t, hero) },
        h('img', { src: Sprites.trainerURL(hero) }), h('b', null, hero.name), UI.typeBadge(t.id, true), h('small', null, `${mine} / ${all.filter(c => c.type === t.id).length}`));
    }));
    const el = h('div', { class: 'chscr' }, h('div', { class: 'dextop' }, h('button', { class: 'btn sm cancel', onclick: () => Screens.title() }, '◀ もどる'), h('h2', null, 'キャラせってい'),
      h('button', { class: 'btn sm gachabtn', onclick: () => Gacha.screen() }, 'ガチャへ')),
      h('p', { class: 'ch-help' }, 'ぞくせいごとに しゅじんこうの みためを えらべる（ガチャで でた キャラが つかえる）'), grid);
    UI.setScreen(el, 'scr-chars', 'fade');
    function pick(t, hero) {
      const base = (DB.heroBase || {})[hero.id] || hero;
      const list = h('div', { class: 'ch-list' });
      const opt = (c, label, sub, rar) => {
        const on = (eq[t.id] || null) === (c ? c.id : null);
        const has = !c || owned[c.id];
        return h('button', { class: 'ch-opt' + (on ? ' on' : '') + (has ? '' : ' locked') + (rar ? ' r-' + rar : ''), disabled: !has, onclick: () => { Skins.equip(t.id, c ? c.id : null); m.close(); Sound.se('select'); Screens.chars(); } },
          has ? h('img', { src: c ? Sprites.portraitURL(c) : Sprites.portraitURL(Object.assign({}, hero, { portrait: base.portrait })) }) : h('div', { class: 'ch-q' }, '？'),
          h('b', null, has ? label : '？？？'), h('small', null, has ? sub : 'ガチャで てにいれよう'), rar ? h('i', { class: 'ch-rar' }, rar) : null);
      };
      list.appendChild(opt(null, base.name, 'もとの みため'));
      const order = { UR: 0, SSR: 1, SR: 2, R: 3, N: 4 };
      all.filter(c => c.type === t.id).sort((a, b) => order[a.rarity] - order[b.rarity]).forEach(c => list.appendChild(opt(c, c.name, c.title, c.rarity)));
      const m = UI.modal(list, { title: `${t.name}ぞくせいの しゅじんこう`, closable: true, cls: 'wide' });
    }
  },

  // ---------- 無限の塔 ランキング ----------
  async ranking() {
    const el = h('div', { class: 'rankscr' }, h('div', { class: 'dextop' }, h('button', { class: 'btn sm cancel', onclick: () => Screens.title() }, '◀ もどる'), h('h2', null, '無限の塔 ランキング')), h('div', { class: 'rk-load' }, 'よみこみ ちゅう…'));
    UI.setScreen(el, 'scr-rank');
    Sound.playBgm('title');
    const { list, online } = await Online.ranking(50);
    const me = Online.me(), best = Online.myBest();
    el.querySelector('.rk-load').remove();
    if (best) { const rk = await Online.rankOf(best.rate); el.appendChild(h('div', { class: 'rk-me' }, `あなた（${me.name || 'なし'}）：レート ${best.rate} ・ ${best.floor}かい とっぱ ・ ${rk}位`)); }
    else el.appendChild(h('div', { class: 'rk-me' }, 'えいゆうにんてい すると 無限の塔に ちょうせん できます'));
    el.appendChild(h('div', { class: 'rk-list' }, list.map((e, i) => {
      const hero = e.hero ? Skins.heroFor(e.hero) : null;
      return h('div', { class: 'rk-row' + (e.pid === me.pid ? ' me' : '') + (i < 3 ? ' top' + (i + 1) : '') },
        h('b', { class: 'rk-no' }, i + 1), hero ? h('img', { class: 'rk-face', src: Sprites.portraitURL(hero) }) : null,
        h('div', { class: 'rk-name' }, h('b', null, e.name), h('small', null, `${e.floor}かい とっぱ`)),
        h('div', { class: 'rk-team' }, (e.party || []).filter(m => DB.mon(m.sp)).map(m => UI.monImg(m, 36))),
        h('b', { class: 'rk-rate' }, e.rate));
    })));
    el.appendChild(h('div', { class: 'tw-off' }, online ? 'みんなの ランキング' : 'オフライン：この端末の きろく＋ 100くみの テイマー'));
  },

  // ---------- あそびかた ----------
  help() {
    const sec = (t, ...p) => h('section', null, h('h3', null, t), ...p.map(x => h('p', null, x)));
    const body = h('div', { class: 'help' },
      sec('ぼうけんの ながれ', '先生から もらった パートナーと いっしょに 4つの ステージを すすみます ステージは あみだくじの ような ロードマップに なっていて すすむ マスを じぶんで えらべます ステージの さいごには ボスが まっています'),
      sec('バトル', 'てもちの ファイモン（さいだい3体）が ぜんいん 場に でます サイコロを ふって でた目の アーツを 3体 いっせいに くりだします 相手も サイコロを ふります すばやさの 合計が 高い がわが 先攻です', 'こうげきは 基本的に 正面の 相手へ 正面が いなければ ななめの 相手を ねらいます'),
      sec('アーツスロット', '各ファイモンは 1〜6 の アーツスロットを もっています 「ミス」の 目が でると なにも しません レベルアップで あたらしい アーツを おぼえられますが 強い アーツほど「+ミス」も いっしょに おぼえる ことが あります'),
      sec('つかまえる', 'のらの ファイモンは ホカクダイスで つかまえられます HPが 少ないほど 状態異常のときほど つかまえやすく なります てもちが 4体に なったら 1体 にがします'),
      sec('マス', '🌿のら / 👤テイマー / 🛍ショップ / ✚ファイモンケアハウス（回復・はいち変更） / ？イベント / 宝箱'),
      sec('けいけんち', 'たたかいの あとの 経験値は てもち みんなで わけます てもちが すくないほど 1体あたりが おおく（1体だけなら いちばん おおい） レベルが たかい ファイモンほど おおめに もらえます たおれた ファイモンは 大きく へり（1ターン目で たおれると 1わり） 生きのこった ターンが 長いほど 多く もらえます（さいだい 5わり）'),
      sec('しんか', 'きまった レベルに なると 進化できます 進化は キャンセルも できます 進化すると つよく なりますが レベルアップに 必要な 経験値が ふえます'),
      sec('ノート', 'ゲームを クリアすると その時の てもちが ノートに とうろくされます'));
    UI.modal(body, { title: 'あそびかた', closable: true, cls: 'wide' });
  },

  // ---------- 設定 ----------
  settings(inGame) {
    const v = Settings.v;
    const row = (label, ctrl) => h('div', { class: 'srow' }, h('label', null, label), ctrl);
    const slider = key => {
      const out = h('span', { class: 'sval' }, Math.round(v[key] * 100));
      const inp = h('input', { type: 'range', min: 0, max: 1, step: .05, value: v[key] });
      inp.addEventListener('input', () => { v[key] = +inp.value; out.textContent = Math.round(v[key] * 100); Sound.applyVolume(); Settings.save(); });
      inp.addEventListener('change', () => Sound.se('cursor'));
      return h('div', { class: 'sctl' }, inp, out);
    };
    const seg = (key, opts) => {
      const box = h('div', { class: 'seg' });
      opts.forEach(([val, lab]) => box.appendChild(h('button', {
        class: 'segb' + (v[key] === val ? ' on' : ''), onclick: e => {
          v[key] = val; Settings.save(); $$('.segb', box).forEach(b => b.classList.remove('on')); e.currentTarget.classList.add('on'); UI.applyFx();
        },
      }, lab)));
      return box;
    };
    const tog = key => seg(key, [[true, 'ON'], [false, 'OFF']]);
    const body = h('div', { class: 'settings' },
      h('h4', null, 'サウンド'),
      row('マスターボリューム', slider('master')), row('BGM', slider('bgm')), row('効果音', slider('se')),
      h('h4', null, 'ゲーム'),
      row('メッセージ速度', seg('textSpeed', [[0, 'おそい'], [1, 'ふつう'], [2, 'はやい'], [3, 'しゅんかん']])),
      row('バトル速度', seg('battleSpeed', [[1, '×1'], [1.5, '×1.5'], [2, '×2'], [3, '×3']])),
      row('メッセージ自動送り', tog('autoText')),
      row('ダメージ表示', tog('damageNum')),
      row('アーツエフェクト', tog('fx')),
      h('h4', null, '表示・アクセシビリティ'),
      row('画面のゆれ', tog('shake')),
      row('フラッシュ演出', tog('flash')),
      row('ブラウン管フィルター', tog('crt')),
      row('フルスクリーン', h('button', { class: 'btn sm', onclick: () => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => { }); } }, '切りかえ')),
      h('h4', null, 'データ'),
      h('div', { class: 'sdata' },
        h('button', { class: 'btn sm', onclick: async () => { if (await UI.confirm('ノート・記録を すべて けしますか？')) { localStorage.removeItem('fm_dex'); UI.toast('ノートを リセットしました'); } } }, 'ノートリセット'),
        !inGame ? h('button', { class: 'btn sm', onclick: async () => { if (await UI.confirm('中断データを けしますか？')) { Save.clearRun(); UI.toast('中断データを けしました'); } } }, '中断データ削除') : null,
        h('button', { class: 'btn sm', onclick: () => { Settings.v = Object.assign({}, Settings.def); Settings.save(); Sound.applyVolume(); m.close(); Screens.settings(inGame); } }, '設定を初期化')));
    const m = UI.modal(body, { title: 'せってい', closable: true, cls: 'wide' });
    m.onclose = () => { if (!inGame && UI.screen.className === 'scr-title') Screens.title(); };
  },

  // ---------- ノート ----------
  dex() {
    const dex = Save.dex();
    const list = DB.data.monsters.slice().sort((a, b) => a.no - b.no);
    const gOwn = GMons.owned();
    // ガチャファイモンは ガチャで でた時点で 中身が わかる
    const known = m => !!dex.reg[m.id] || !!(m.gacha && gOwn[m.id]);
    const cnt = h('span', { class: 'dcount' });
    let filter = 'all';
    const grid = h('div', { class: 'dexgrid' });
    const detail = h('div', { class: 'dexdetail' }, h('div', { class: 'dexempty' }, 'ファイモンを えらんでね'));
    const draw = () => {
      grid.innerHTML = '';
      const g = filter === 'gacha';
      const sub = list.filter(m => g ? m.gacha : !m.gacha);
      cnt.textContent = g ? `でた ${sub.filter(m => gOwn[m.id]).length} / ${sub.length}` : `とうろく ${sub.filter(m => dex.reg[m.id]).length} / ${sub.length}`;
      sub.filter(m => filter === 'all' || g || (filter === 'reg' && dex.reg[m.id]) || (filter === 'leg' && m.legendary)).forEach(m => {
        const reg = known(m);
        const cell = h('button', { class: 'dexcell' + (reg ? ' reg' : '') + (m.legendary ? ' leg' : ''), onclick: () => show(m) },
          h('span', { class: 'dno' }, m.gacha ? 'G' + String(m.gno).padStart(3, '0') : String(m.no).padStart(3, '0')),
          UI.monImg(m.id, 48, reg ? '' : 'sil'),
          h('span', { class: 'dnm' }, reg ? m.name : '？？？'));
        grid.appendChild(cell);
      });
    };
    const show = m => {
      const reg = known(m);
      const noTxt = m.gacha ? 'G' + String(m.gno).padStart(3, '0') : String(m.no).padStart(3, '0');
      detail.innerHTML = '';
      if (!reg) {
        detail.append(h('div', { class: 'dexhead' }, UI.monImg(m.id, 160, 'sil')), h('h3', null, `No.${noTxt} ？？？`),
          h('p', { class: 'muted' }, m.gacha ? 'ガチャで でると わかる' : dex.seen[m.id] ? 'みかけた ことが ある クリアした ときの てもちに いれると とうろく される' : 'まだ データが ない'));
        return;
      }
      const b = m.base;
      const bar = (k, v) => h('div', { class: 'statrow' }, h('span', null, Eng.STAT_JP[k]), h('div', { class: 'sbar' }, h('i', { style: { width: Math.min(100, v / 1.6) + '%' } })), h('b', null, v));
      const chain = DB.evoChain(m.id);
      detail.append(
        h('div', { class: 'dexhead' }, UI.monImg(m.id, 160), (dex.shiny || {})[m.id] ? h('div', { class: 'dexshiny' }, UI.monImg(m.id, 80, '', false, { shiny: true }), h('small', null, '★レアカラー')) : null),
        h('h3', null, `No.${noTxt} ${m.name}`, m.legendary ? h('span', { class: 'legtag' }, 'しんわ') : null, m.gacha ? h('span', { class: 'legtag gtag' }, 'ガチャ ' + m.gacha) : null),
        h('div', { class: 'dtypes' }, m.types.map(t => UI.typeBadge(t)), h('span', { class: 'rar' }, 'レア度 ', UI.stars(m.rarity))),
        h('p', { class: 'ddesc' }, m.desc),
        h('div', { class: 'stats' }, ['hp', 'atk', 'def', 'spd'].map(k => bar(k, b[k]))),
        chain.length > 1 ? h('div', { class: 'evochain' }, chain.map((id, i) => [i ? h('span', { class: 'arr' }, `→Lv${DB.mon(chain[i - 1]).evo.level}`) : null, h('div', { class: 'evo' }, UI.monImg(id, 48, known(DB.mon(id)) ? '' : 'sil'), h('small', null, known(DB.mon(id)) ? DB.mon(id).name : '？？？'))])) : '',
        h('div', { class: 'dlearn' }, h('b', null, 'おぼえる アーツ: '), m.learnset.slice(0, 40).map(id => { const mv = DB.move(id); return h('span', { class: 'lchip', style: { borderColor: DB.type(mv.type).color } }, mv.name); })));
    };
    const tabs = h('div', { class: 'seg' }, [['all', 'すべて'], ['reg', 'とうろくずみ'], ['leg', 'しんわ'], ['gacha', 'ガチャ']].map(([k, l]) => h('button', {
      class: 'segb' + (k === filter ? ' on' : ''), onclick: e => { filter = k; $$('.segb', tabs).forEach(b => b.classList.remove('on')); e.currentTarget.classList.add('on'); draw(); },
    }, l)));
    const hof = h('button', { class: 'btn sm', onclick: () => Screens.hof() }, 'えいゆうにんてい');
    const el = h('div', { class: 'dexscr' },
      h('div', { class: 'dextop' }, h('button', { class: 'btn sm cancel', onclick: () => Screens.title() }, '◀ もどる'), h('h2', null, 'ファイモンノート'),
        cnt, tabs, hof),
      h('div', { class: 'dexbody' }, grid, detail));
    UI.setScreen(el, 'scr-dex');
    draw();
  },
  hof() {
    const dex = Save.dex();
    const body = h('div', { class: 'hof' });
    if (!dex.hof.length) body.appendChild(h('p', { class: 'muted' }, 'まだ えいゆうにんていの きろくは ない'));
    dex.hof.slice().reverse().forEach((r, i) => {
      const hero = DB.heroMap[r.hero];
      body.appendChild(h('div', { class: 'hofrow' }, h('b', null, `#${dex.hof.length - i}`), h('span', null, r.date), hero ? h('img', { src: Sprites.portraitURL(hero), class: 'hofp' }) : null,
        r.party.map(p => DB.mon(p.sp) ? h('div', { class: 'hofm' }, UI.monImg(p, 48), h('small', null, `${DB.mon(p.sp).name} Lv${p.lv}`)) : null)));
    });
    UI.modal(body, { title: 'えいゆうにんてい', closable: true, cls: 'wide' });
  },

  // ---------- 主人公選択 ----------
  pickHero(candidates) {
    return new Promise(resolve => {
      const cards = candidates.map(hr => h('button', { class: 'herocard', onclick: () => resolve(hr.id) },
        h('img', { class: 'hp', src: Sprites.trainerURL(hr) }),
        h('div', { class: 'hname' }, hr.name), UI.typeBadge(hr.type),
        h('div', { class: 'habil' }, h('b', null, '★ ', hr.ability.name), h('p', null, hr.ability.desc))));
      const el = h('div', { class: 'pickscr' }, h('h2', null, 'あなたは だれ？'), h('p', { class: 'muted' }, '18人の なかから ランダムに えらばれた 3人 それぞれ ぞくせいに あった スキルを もっている'), h('div', { class: 'herorow' }, cards));
      UI.setScreen(el, 'scr-pick');
    });
  },
  pickStarter(ids) {
    return new Promise(resolve => {
      const cards = ids.map(id => {
        const sp = DB.mon(id);
        const chain = DB.evoChain(id);
        return h('button', { class: 'startercard', style: { '--tc': DB.type(sp.types[0]).color }, onclick: () => resolve(id) },
          h('div', { class: 'ball' }), UI.monImg(id, 128, 'bob'),
          h('div', { class: 'sname' }, sp.name), h('div', null, sp.types.map(t => UI.typeBadge(t))),
          h('p', { class: 'sdesc' }, sp.desc),
          h('small', { class: 'muted' }, `${chain.length}だんかい しんか`));
      });
      const el = h('div', { class: 'pickscr starter' }, h('h2', null, 'さいしょの パートナーを えらぼう！'), h('div', { class: 'herorow' }, cards));
      UI.setScreen(el, 'scr-pick');
    });
  },

  // ---------- ファイモン詳細 ----------
  monDetail(mon, opt = {}) {
    const sp = DB.mon(mon.sp);
    const st = Eng.stats(mon);
    const need = Eng.expToNext(mon);
    const box = h('div', { class: 'mondetail' });
    const held = mon.held ? DB.item(mon.held) : null;
    box.append(
      h('div', { class: 'mdleft' },
        UI.monImg(mon, 144),
        h('h3', null, sp.name, mon.shiny ? h('span', { class: 'shinymark', title: 'レアカラー：のうりょくが すこし たかく ほんらい おぼえない アーツも おぼえる' }, '★') : null, h('small', null, ' Lv', mon.lv)),
        mon.shiny ? h('div', { class: 'shinynote' }, '★ レアカラー：のうりょく UP・ほかの ぞくせいの アーツも おぼえる') : null,
        h('div', null, sp.types.map(t => UI.typeBadge(t)), mon.status ? UI.statusBadge(mon.status) : null, mon.fileus ? h('span', { class: 'fbadge big', title: 'ハッスルきん感染中：経験値1.2倍' }, 'ハッスルきん') : null),
        UI.hpBar(mon.hp, st.hp, true), h('div', { class: 'hpnum' }, `HP ${mon.hp} / ${st.hp}`),
        h('div', { class: 'expbar' }, h('span', null, 'EXP'), h('div', { class: 'track' }, h('i', { style: { width: (mon.exp / need * 100) + '%' } })), h('small', null, `${mon.exp}/${need}`)),
        h('table', { class: 'sttable' }, ['hp', 'atk', 'def', 'spd'].map(k => h('tr', null, h('td', null, Eng.STAT_JP[k]), h('td', null, st[k], (mon.bonus || {})[k] ? h('small', { class: 'dope' }, ` (+${mon.bonus[k]})`) : null)))),
        h('div', { class: 'helditem' }, h('b', null, 'もちもの: '), held ? held.name : 'なし',
          opt.editable ? h('div', { class: 'hbtns' },
            held ? h('button', { class: 'btn sm', onclick: () => { Game.giveItem(mon.held); mon.held = null; opt.onChange && opt.onChange(); } }, 'はずす') : null,
            h('button', { class: 'btn sm', onclick: async () => { await Screens.giveHeld(mon); opt.onChange && opt.onChange(); } }, 'もたせる')) : null),
        sp.evo && DB.mon(sp.evo.to) ? h('small', { class: 'muted' }, `Lv${sp.evo.level}で しんか`) : null),
      h('div', { class: 'mdright' }, h('div', { class: 'mvhead' }, 'アーツスロット（サイコロの目）'), h('div', { class: 'mcards' }, mon.moves.map((id, i) => UI.moveCard(id, i + 1)))));
    return box;
  },
  async giveHeld(mon) {
    const run = Game.run;
    const ids = Object.keys(run.bag).filter(id => run.bag[id] > 0 && DB.item(id) && DB.item(id).cat === 'held');
    if (!ids.length) { UI.toast('もたせられる どうぐが ない'); return; }
    const id = await UI.choose('なにを もたせる？', ids.map(id => ({ label: `${DB.item(id).name} ×${run.bag[id]}`, desc: DB.item(id).desc, value: id })), { cancel: 'やめる', cls: 'wide' });
    if (!id) return;
    if (mon.held) Game.giveItem(mon.held);
    Game.takeItem(id); mon.held = id;
    const oldMax = Eng.maxHp(mon); mon.hp = Math.min(mon.hp, oldMax);
    UI.toast(`${DB.item(id).name}を もたせた`);
  },

  // ---------- てもち ----------
  party(mode = 'view') {
    return new Promise(resolve => {
      const run = Game.run;
      let sel = run.party[0] ? run.party[0].uid : null;
      let swapFrom = null;
      const body = h('div', { class: 'partyscr' });
      const m = UI.modal(body, { title: mode === 'center' ? 'はいち へんこう（2つ えらんで 入れかえ）' : 'てもち ファイモン', closable: true, cls: 'xwide' });
      m.onclose = () => resolve();
      const draw = () => {
        body.innerHTML = '';
        const form = h('div', { class: 'formation' });
        ['ひだり', 'まんなか', 'みぎ'].forEach((lab, slot) => {
          const mon = run.party.find(p => p.slot === slot);
          const card = h('button', {
            class: 'fslot' + (mon && mon.uid === sel ? ' sel' : '') + (swapFrom === slot ? ' swap' : '') + (mon && mon.hp <= 0 ? ' fainted' : ''),
            onclick: () => {
              if (mode === 'center') {
                if (swapFrom == null) { swapFrom = slot; if (mon) sel = mon.uid; }
                else {
                  const a = run.party.find(p => p.slot === swapFrom), b = run.party.find(p => p.slot === slot);
                  if (a) a.slot = slot; if (b) b.slot = swapFrom;
                  swapFrom = null; Sound.se('select');
                }
              } else if (mon) sel = mon.uid;
              draw();
            },
          }, h('div', { class: 'flab' }, lab),
            mon ? [UI.monImg(mon, 72), h('div', { class: 'fname' }, DB.mon(mon.sp).name), h('div', { class: 'flv' }, 'Lv' + mon.lv), UI.hpBar(mon.hp, Eng.maxHp(mon)), UI.moveStrip(mon)] : h('div', { class: 'fempty' }, 'あき'));
          form.appendChild(card);
        });
        body.appendChild(h('div', { class: 'formwrap' }, h('div', { class: 'enemyhint' }, '▲ 相手がわ（正面の 相手を こうげき）'), form));
        const mon = run.party.find(p => p.uid === sel);
        if (mon) {
          body.appendChild(Screens.monDetail(mon, { editable: mode !== 'locked', onChange: draw }));
          if (mode === 'locked') body.appendChild(h('small', { class: 'muted' }, 'とうを のぼりはじめたので もちものの へんこうや ならびかえは できません'));
          else if (run.party.length > 1) body.appendChild(h('div', { class: 'relbox' }, h('button', {
            class: 'btn sm cancel', onclick: async () => {
              if (await UI.confirm(`${DB.mon(mon.sp).name}を にがしますか？\n（もちものは バッグに もどります）`)) {
                if (mon.held) Game.giveItem(mon.held);
                run.party = run.party.filter(p => p !== mon); sel = run.party[0].uid; draw(); Game.refreshHud && Game.refreshHud();
              }
            },
          }, 'にがす')));
        }
      };
      draw();
    });
  },

  // ---------- バッグ ----------
  bag(opt = {}) {
    return new Promise(resolve => {
      const run = Game.run;
      const cats = [['dice', 'ダイス'], ['heal', 'かいふく'], ['status', 'じょうたい'], ['battle', 'バトル'], ['held', 'もちもの'], ['special', 'とくべつ']].filter(([k]) => !opt.cats || opt.cats.includes(k));
      let cat = opt.cats ? opt.cats[0] : 'heal';
      const body = h('div', { class: 'bagscr' });
      const m = UI.modal(body, { title: 'バッグ', closable: true, cls: 'wide' });
      m.onclose = () => { Game.refreshHud && Game.refreshHud(); resolve(); };
      const draw = () => {
        body.innerHTML = '';
        body.appendChild(h('div', { class: 'seg' }, cats.map(([k, l]) => h('button', { class: 'segb' + (k === cat ? ' on' : ''), onclick: () => { cat = k; draw(); } }, l))));
        const ids = Object.keys(run.bag).filter(id => run.bag[id] > 0 && DB.item(id) && DB.item(id).cat === cat);
        const list = h('div', { class: 'baglist' });
        if (!ids.length) list.appendChild(h('p', { class: 'muted' }, 'なにも もっていない'));
        ids.forEach(id => {
          const it = DB.item(id);
          const usable = ['heal', 'status', 'special', 'held'].includes(cat);
          list.appendChild(h('div', { class: 'bagrow' }, h('div', { class: 'bi' }, h('b', null, it.name), h('small', null, it.desc)), h('span', { class: 'cnt' }, '×' + run.bag[id]),
            usable ? h('button', { class: 'btn sm', onclick: async () => { await Game.useItemOnMap(id); draw(); } }, cat === 'held' ? 'もたせる' : 'つかう') : h('small', { class: 'muted' }, 'バトルで つかう')));
        });
        body.appendChild(list);
      };
      draw();
    });
  },

  // ---------- ショップ ----------
  shop() {
    return new Promise(resolve => {
      const run = Game.run;
      Sound.playBgm('shop');
      const disc = Eng.sumEff(Eng.effList(DB.heroMap[run.hero]), 'shopDiscount', 'pct', 0, 'add');
      const pool = DB.data.items.filter(i => i.shop && i.rarity <= run.stage + 1);
      const fixed = ['dice_basic', 'potion', 'antidote'].concat(run.stage >= 2 ? ['revive', 'potion2', 'dice_super'] : []).concat(run.stage >= 3 ? ['dice_hyper', 'fullheal'] : []);
      const offers = fixed.filter(id => DB.item(id));
      const rnd = U.shuffle(pool.filter(i => !offers.includes(i.id)));
      while (offers.length < 12 && rnd.length) { const i = U.weighted(rnd, x => ({ 1: 10, 2: 6, 3: 3, 4: 1, 5: .3 }[x.rarity] || 1)); offers.push(i.id); rnd.splice(rnd.indexOf(i), 1); }
      const price = it => Math.max(10, Math.round(it.price * (1 - disc) / 10) * 10);
      const body = h('div', { class: 'shopscr' });
      const draw = () => {
        body.innerHTML = '';
        body.append(h('div', { class: 'shophead' }, h('div', { class: 'clerk' }, 'いらっしゃいませ！'), h('div', { class: 'money' }, `所持金 ¥${run.money}`), disc ? h('small', null, `スキルで ${Math.round(disc * 100)}%OFF`) : null));
        const list = h('div', { class: 'shoplist' });
        offers.forEach(id => {
          const it = DB.item(id); const p = price(it);
          list.appendChild(h('div', { class: 'shoprow r' + it.rarity }, h('div', { class: 'bi' }, h('b', null, it.name), h('small', null, it.desc)),
            h('span', { class: 'own' }, `もちもの ${run.bag[id] || 0}`),
            h('button', { class: 'btn sm', disabled: run.money < p, 'data-nosnd': '1', onclick: () => { if (run.money < p) return; run.money -= p; Game.giveItem(id); Sound.se('buy'); draw(); } }, `¥${p}`)));
        });
        body.appendChild(list);
        body.appendChild(h('div', { class: 'shopfoot' }, h('button', { class: 'btn cancel', onclick: () => { m.close(); } }, 'みせを でる')));
      };
      const m = UI.modal(body, { title: 'アイテムショップ', cls: 'wide' });
      m.onclose = () => resolve();
      draw();
    });
  },

  // ---------- ファイモンケアハウス ----------
  center() {
    return new Promise(resolve => {
      const run = Game.run;
      Sound.playBgm('center');
      let healed = false;
      const body = h('div', { class: 'centerscr' });
      const m = UI.modal(body, { title: 'ファイモンケアハウス', cls: 'wide' });
      m.onclose = () => resolve();
      const draw = () => {
        body.innerHTML = '';
        body.append(h('div', { class: 'nurse' }, h('div', { class: 'nurseicon' }, '✚'), h('p', null, healed ? 'おまちどうさま！ あなたの ファイモンは げんきに なりましたよ！' : 'ファイモンケアハウスへ ようこそ！ ファイモンを かいふく しますか？')),
          h('div', { class: 'cparty' }, run.party.slice().sort((a, b) => a.slot - b.slot).map(p => h('div', { class: 'cmon' + (p.hp <= 0 ? ' fainted' : '') }, UI.monImg(p, 64), h('small', null, DB.mon(p.sp).name), UI.hpBar(p.hp, Eng.maxHp(p)), p.fileus ? h('span', { class: 'fbadge' }, 'ハッスルきん') : null))),
          h('div', { class: 'cbtns' },
            h('button', {
              class: 'btn primary', disabled: healed, onclick: async () => {
                healed = true;
                run.party.forEach(p => { p.hp = Eng.maxHp(p); p.status = null; p.sleepT = 0; });
                Sound.se('heal'); UI.flash('#ffd6e7');
                draw();
                const cand = run.party.filter(p => !p.fileus);
                if (cand.length && Math.random() < (DB.bal.fileusRate || .04)) {
                  const p = U.pick(cand); p.fileus = true;
                  await UI.dialog([`…あら？ ${DB.mon(p.sp).name}が ハッスルきんに かんせん しているみたい！`, 'ハッスルきんは わるい ものじゃ ないの けいけんちが 1.2ばい もらえるように なるのよ！'], { name: 'ケアハウスの おねえさん' });
                  draw();
                }
              },
            }, healed ? 'かいふく ずみ' : 'かいふく する'),
            h('button', { class: 'btn', onclick: async () => { await Screens.party('center'); draw(); } }, 'はいちを かえる'),
            h('button', { class: 'btn cancel', onclick: () => m.close() }, 'でる')));
      };
      draw();
    });
  },
};
