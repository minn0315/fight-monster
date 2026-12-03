'use strict';
// ===== ？マス イベント =====
const Events = {
  async pickMon(title, filter) {
    const run = Game.run;
    const party = run.party.slice().sort((a, b) => a.slot - b.slot);
    const uid = await UI.choose(title, party.map(p => ({ label: `${DB.mon(p.sp).name} Lv${p.lv}`, value: p.uid, disabled: filter ? !filter(p) : false })), { cancel: 'やめる' });
    return uid ? party.find(p => p.uid === uid) : null;
  },
  scene(title, text, choices, icon = 'event') {
    UI.setScreen(h('div', { class: 'eventscr th-' + DB.data.stages[Game.run.stage - 1].theme }, h('img', { class: 'evicon', src: Sprites.icon(icon) }), h('h2', null, title)), 'scr-event');
    return UI.choose(text, choices, { cls: 'wide' });
  },
  rareItem(maxR) { return U.weighted(DB.data.items.filter(i => i.id !== 'dice_master' && i.rarity >= 2 && i.rarity <= maxR), x => ({ 2: 5, 3: 3, 4: 1, 5: .2 }[x.rarity] || 1)); },
  list: [
    { id: 'shrine', w: 12, async run() {
      const run = Game.run;
      const v = await Events.scene('ダイスの ほこら', 'ふるびた ほこらに おおきな サイコロが まつられている 「ふって みよ」と かかれている…', [{ label: 'サイコロを ふる', value: 1 }, { label: 'たちさる', value: 0, cls: 'cancel' }]);
      if (!v) return true;
      const die = UI.dieFace(1, 'bigdie rolling');
      const m = UI.modal(h('div', { class: 'shrine' }, die), { title: 'コロコロ…' });
      Sound.se('dice');
      for (let i = 0; i < 12; i++) { die.replaceChildren(...UI.dieFace(U.ri(1, 6)).childNodes); await UI.sleep(70); }
      const n = U.ri(1, 6); die.replaceChildren(...UI.dieFace(n).childNodes); die.classList.remove('rolling'); Sound.se('diceLand');
      await UI.sleep(700); m.close();
      if (n === 1) { const lost = Math.floor(run.money * .15); run.money -= lost; await Game.say([`1の目… ばちが あたった！ ¥${lost} を おとしてしまった…`]); }
      else if (n === 2) { const p = U.pick(run.party.filter(p => p.hp > 0)); if (p) { p.hp = Math.max(1, Math.floor(p.hp * .6)); } await Game.say(['2の目… いしが おちてきた！ ファイモンが すこし けがを した…']); }
      else if (n <= 4) { const it = U.weighted(DB.data.items.filter(i => i.shop && i.rarity <= 2), x => 1); Game.giveItem(it.id); Sound.se('catch'); await Game.say([`${n}の目！ ほこらから ${it.name}が でてきた！`]); }
      else if (n === 5) { const it = Events.rareItem(4); Game.giveItem(it.id); Sound.se('catch'); await Game.say([`5の目！ ほこらが ひかり ${it.name}を さずかった！`]); }
      else { Game.giveItem('candy'); run.party.forEach(p => { p.hp = Eng.maxHp(p); p.status = null; }); Sound.se('fanfare'); await Game.say(['6の目！ だいきち！ ファイモンが ぜんかいふくし ' + DB.item('candy').name + 'を さずかった！']); }
      return true;
    } },
    { id: 'berry', w: 10, async run() {
      const run = Game.run;
      const v = await Events.scene('きのみの なる木', 'あまい においの する きのみが たくさん なっている', [{ label: 'みんなで たべる（HP 35%かいふく）', value: 'eat' }, { label: `もちかえる（${DB.item('potion2').name} を てにいれる）`, value: 'take' }]);
      if (v === 'eat') { run.party.forEach(p => { if (p.hp > 0) p.hp = Math.min(Eng.maxHp(p), p.hp + Math.floor(Eng.maxHp(p) * .35)); }); Sound.se('heal'); await Game.say(['ファイモンたちは おいしそうに きのみを たべた！']); }
      else if (v === 'take') { Game.giveItem('potion2'); await Game.say([`${DB.item('potion2').name}を てにいれた！`]); }
      return true;
    } },
    { id: 'lost', w: 8, async run(prog) {
      const run = Game.run;
      const mon = Eng.pickWild(run.stage, prog, { rareBoost: .6 }); mon.lv = Math.max(2, mon.lv - 1); mon.hp = Eng.maxHp(mon);
      const sp = DB.mon(mon.sp);
      UI.setScreen(h('div', { class: 'eventscr' }, UI.monImg(mon, 140, 'bob'), h('h2', null, 'まいごの ファイモン')), 'scr-event');
      const v = await UI.choose(`まいごの ${sp.name}（Lv${mon.lv}）が さみしそうに こちらを みている なかまに する？`, [{ label: 'なかまに する', value: 1 }, { label: 'くわしく みる', value: 2 }, { label: 'そっと しておく', value: 0, cls: 'cancel' }], { cls: 'wide' });
      if (v === 2) { await new Promise(r => { const m = Screens.monDetailPopup(mon); m.onclose = r; }); return Events.list.find(e => e.id === 'lostjoin').run(mon); }
      if (v === 1) { run.stats.caught++; await Game.addMon(mon); }
      return true;
    } },
    { id: 'lostjoin', w: 0, async run(mon) {
      const v = await UI.confirm(`${DB.mon(mon.sp).name}を なかまに する？`);
      if (v) { Game.run.stats.caught++; await Game.addMon(mon); }
      return true;
    } },
    { id: 'dojo', w: 8, async run() {
      const run = Game.run; const cost = 250 * run.stage;
      const v = await Events.scene('トレーニング道場', `「おす！ ¥${cost}で とっくん するか？ レベルが 1 あがるぞ！」`, [{ label: `とっくん する（¥${cost}）`, value: 1, disabled: run.money < cost }, { label: 'ことわる', value: 0, cls: 'cancel' }]);
      if (!v) return true;
      const p = await Events.pickMon('だれを とっくん させる？', p => p.lv < 100);
      if (!p) return true;
      run.money -= cost;
      await Game.addExp(p, Math.max(1, Eng.expToNext(p) - p.exp));
      return true;
    } },
    { id: 'stone', w: 8, async run() {
      const v = await Events.scene('アーツの せきひ', 'いにしえの アーツが きざまれた せきひだ ファイモンが きょうみ しんしんに みている', [{ label: 'ファイモンに みせる', value: 1 }, { label: 'たちさる', value: 0, cls: 'cancel' }]);
      if (!v) return true;
      const p = await Events.pickMon('だれに みせる？');
      if (!p) return true;
      const l = Eng.randomLearn(p);
      if (l) await Game.learnFlow(p, l);
      return true;
    } },
    { id: 'merchant', w: 8, async run() {
      const run = Game.run;
      const it = Events.rareItem(run.stage + 2); const price = Math.round(it.price * .5 / 10) * 10;
      const box = 300 * run.stage;
      const v = await Events.scene('あやしい しょうにん', `「ひっひっひ… ${it.name}を ¥${price}で ゆずって やろう それとも ¥${box}の ミステリーボックスは どうだい？」`,
        [{ label: `${it.name}を かう（¥${price}）`, desc: it.desc, value: 'item', disabled: run.money < price }, { label: `ミステリーボックス（¥${box}）`, value: 'box', disabled: run.money < box }, { label: 'ことわる', value: 0, cls: 'cancel' }]);
      if (v === 'item') { run.money -= price; Game.giveItem(it.id); Sound.se('buy'); await Game.say([`${it.name}を てにいれた！`]); }
      if (v === 'box') {
        run.money -= box; Sound.se('buy');
        if (Math.random() < .3) { await Game.say(['はこの なかは… からっぽ だった！', '「ひっひっひ… まいど あり〜」']); }
        else { const a = Events.rareItem(5), b = Events.rareItem(4); Game.giveItem(a.id); Game.giveItem(b.id); Sound.se('catch'); await Game.say([`はこの なかから ${a.name}と ${b.name}が でてきた！`]); }
      }
      return true;
    } },
    { id: 'rare', w: 9, async run(prog) {
      const v = await Events.scene('めずらしい けはい', 'くさむらの おくから ただならぬ けはいを かんじる…！', [{ label: 'ちかよって みる', value: 1 }, { label: 'さける', value: 0, cls: 'cancel' }], 'wild');
      if (!v) return true;
      return Game.wildBattle(prog, { rareBoost: 2.5, lvBonus: 1 });
    } },
    { id: 'money', w: 8, async run() {
      const run = Game.run; const m = U.ri(150, 400) * run.stage;
      await Events.scene('おとしもの', 'みちばたに なにか おちている…', [{ label: 'ひろう', value: 1 }]);
      run.money += m; Sound.se('buy');
      await Game.say([`¥${m} を ひろった！`]);
      return true;
    } },
    { id: 'fileus', w: 5, async run() {
      const run = Game.run; const cost = 400 * run.stage;
      const v = await Events.scene('ハッスルきんの けんきゅうしゃ', `「ハッスルきんは けいけんちを 1.2ばいに する ふしぎな ウイルスなのです ¥${cost}で ワクチン… いえ かんせん させて あげましょう！」`, [{ label: `おねがいする（¥${cost}）`, value: 1, disabled: run.money < cost || !run.party.some(p => !p.fileus) }, { label: 'ことわる', value: 0, cls: 'cancel' }]);
      if (!v) return true;
      const p = await Events.pickMon('だれに？', p => !p.fileus);
      if (!p) return true;
      run.money -= cost; p.fileus = true; Sound.se('levelup');
      await Game.say([`${DB.mon(p.sp).name}は ハッスルきんに かんせんした！ けいけんちが 1.2ばいに なる！`]);
      return true;
    } },
    { id: 'missgod', w: 7, async run() {
      const v = await Events.scene('ミスの かみさま', '「ミスを けしてやろうか？ ただし しっぱい すれば ミスが ふえるぞ… ほっほっほ」（せいこうりつ 60%）', [{ label: 'ちょうせん する', value: 1 }, { label: 'やめておく', value: 0, cls: 'cancel' }]);
      if (!v) return true;
      const p = await Events.pickMon('だれに？', p => p.moves.includes('miss'));
      if (!p) return true;
      const sp = DB.mon(p.sp);
      if (Math.random() < .6) {
        const i = p.moves.indexOf('miss');
        const pool = sp.learnset.filter(x => !p.moves.includes(x)).map(x => DB.move(x));
        const mv = pool.length ? U.weighted(pool, x => Eng.learnWeight(x.tier, p.lv, DB.mon(p.sp))) : DB.move(U.pick(sp.learnset));
        p.moves[i] = mv.id; Sound.se('levelup');
        await Game.say([`せいこう！ スロット${i + 1}の ミスが きえ ${mv.name}に なった！`]);
      } else {
        const idx = p.moves.map((id, i) => id !== 'miss' ? i : -1).filter(i => i >= 0);
        if (idx.length > 1) { const i = U.pick(idx); p.moves[i] = 'miss'; }
        Sound.se('miss');
        await Game.say(['しっぱい！ ミスが ふえてしまった… 「ほっほっほ」']);
      }
      return true;
    } },
  ],
  async run(prog) {
    const ev = U.weighted(Events.list, e => e.w);
    Sound.playBgm('map' + Game.run.stage);
    return ev.run(prog);
  },
};
