# -*- coding: utf-8 -*-
"""
ファイトモンスター 初期データ生成スクリプト
python tools/gen_data.py  →  data/gamedata.js を出力
（以降の調整は editor.html で行うことを想定。再実行すると上書きされるので注意）
"""
import json, random, os

R = random.Random(20261201)

TYPES = [
    ('normal', 'ノーマル', '#A8A77A'), ('fire', 'ほのお', '#EE8130'), ('water', 'みず', '#6390F0'),
    ('grass', 'くさ', '#7AC74C'), ('electric', 'でんき', '#F7D02C'), ('ice', 'こおり', '#96D9D6'),
    ('fighting', 'かくとう', '#C22E28'), ('poison', 'どく', '#A33EA1'), ('ground', 'じめん', '#E2BF65'),
    ('flying', 'ひこう', '#A98FF3'), ('psychic', 'エスパー', '#F95587'), ('bug', 'むし', '#A6B91A'),
    ('rock', 'いわ', '#B6A136'), ('ghost', 'ゴースト', '#735797'), ('dragon', 'ドラゴン', '#6F35FC'),
    ('dark', 'あく', '#705746'), ('steel', 'はがね', '#B7B7CE'), ('fairy', 'フェアリー', '#D685AD'),
]
TID = [t[0] for t in TYPES]

CHART = {
    'normal': {'rock': .5, 'ghost': 0, 'steel': .5},
    'fire': {'fire': .5, 'water': .5, 'grass': 2, 'ice': 2, 'bug': 2, 'rock': .5, 'dragon': .5, 'steel': 2},
    'water': {'fire': 2, 'water': .5, 'grass': .5, 'ground': 2, 'rock': 2, 'dragon': .5},
    'electric': {'water': 2, 'electric': .5, 'grass': .5, 'ground': 0, 'flying': 2, 'dragon': .5},
    'grass': {'fire': .5, 'water': 2, 'grass': .5, 'poison': .5, 'ground': 2, 'flying': .5, 'bug': .5, 'rock': 2, 'dragon': .5, 'steel': .5},
    'ice': {'fire': .5, 'water': .5, 'grass': 2, 'ice': .5, 'ground': 2, 'flying': 2, 'dragon': 2, 'steel': .5},
    'fighting': {'normal': 2, 'ice': 2, 'poison': .5, 'flying': .5, 'psychic': .5, 'bug': .5, 'rock': 2, 'ghost': 0, 'dark': 2, 'steel': 2, 'fairy': .5},
    'poison': {'grass': 2, 'poison': .5, 'ground': .5, 'rock': .5, 'ghost': .5, 'steel': 0, 'fairy': 2},
    'ground': {'fire': 2, 'electric': 2, 'grass': .5, 'poison': 2, 'flying': 0, 'bug': .5, 'rock': 2, 'steel': 2},
    'flying': {'electric': .5, 'grass': 2, 'fighting': 2, 'bug': 2, 'rock': .5, 'steel': .5},
    'psychic': {'fighting': 2, 'poison': 2, 'psychic': .5, 'dark': 0, 'steel': .5},
    'bug': {'fire': .5, 'grass': 2, 'fighting': .5, 'poison': .5, 'flying': .5, 'psychic': 2, 'ghost': .5, 'dark': 2, 'steel': .5, 'fairy': .5},
    'rock': {'fire': 2, 'ice': 2, 'fighting': .5, 'ground': .5, 'flying': 2, 'bug': 2, 'steel': .5},
    'ghost': {'normal': 0, 'psychic': 2, 'ghost': 2, 'dark': .5},
    'dragon': {'dragon': 2, 'steel': .5, 'fairy': 0},
    'dark': {'fighting': .5, 'psychic': 2, 'ghost': 2, 'dark': .5, 'fairy': .5},
    'steel': {'fire': .5, 'water': .5, 'electric': .5, 'ice': 2, 'rock': 2, 'steel': .5, 'fairy': 2},
    'fairy': {'fire': .5, 'fighting': 2, 'poison': .5, 'dragon': 2, 'dark': 2, 'steel': .5},
}

STATUS_JP = {'poison': 'どく', 'burn': 'やけど', 'paralyze': 'まひ', 'sleep': 'ねむり', 'freeze': 'こおり'}
STAT_JP = {'atk': 'こうげき', 'def': 'ぼうぎょ', 'spd': 'すばやさ'}

# ---------------------------------------------------------------- わざ
# (名前, kind, 威力, tier, target, extra)
# kind: attack / buff / debuff / heal / inflict
# target(attack): front / all / lowest / random
M = {
 'normal': [
  ('どすこいアタック', 'attack', 40, 1, 'front', {}),
  ('れんぞくビンタ', 'attack', 45, 1, 'random', {}),
  ('ねらいうち', 'attack', 50, 2, 'lowest', {}),
  ('ぐるぐるパンチ', 'attack', 60, 2, 'front', {}),
  ('ちからいっぱい', 'attack', 75, 3, 'front', {}),
  ('メガトンボディ', 'attack', 90, 4, 'front', {'targetDebuff': {'stat': 'spd', 'n': -1, 'chance': .3}}),
  ('ぜんりょくダッシュ', 'attack', 120, 5, 'front', {'recoil': .25}),
  ('きあいをためる', 'buff', 0, 1, 'self', {'stats': {'atk': 1}}),
  ('まもりのかまえ', 'buff', 0, 2, 'allies', {'stats': {'def': 1}}),
  ('ひとやすみ', 'heal', 0, 3, 'self', {'pct': .45}),
 ],
 'fire': [
  ('ひのこだま', 'attack', 40, 1, 'front', {'status': 'burn', 'chance': .1}),
  ('ほのおのツメ', 'attack', 55, 2, 'front', {'status': 'burn', 'chance': .1}),
  ('ねっぷうブレス', 'attack', 50, 2, 'all', {}),
  ('フレイムラッシュ', 'attack', 75, 3, 'front', {'status': 'burn', 'chance': .15}),
  ('ばくねつだん', 'attack', 90, 4, 'front', {'status': 'burn', 'chance': .2}),
  ('ヒートウェーブ', 'attack', 75, 4, 'all', {'status': 'burn', 'chance': .1}),
  ('メテオフレア', 'attack', 120, 5, 'front', {'recoil': .25}),
  ('あつくなる', 'buff', 0, 3, 'self', {'stats': {'atk': 2}}),
  ('あおいひだま', 'inflict', 0, 2, 'front', {'status': 'burn', 'chance': .85}),
 ],
 'water': [
  ('みずしぶき', 'attack', 40, 1, 'front', {}),
  ('アクアカッター', 'attack', 55, 2, 'front', {'crit': True}),
  ('うずしお', 'attack', 50, 3, 'all', {'targetDebuff': {'stat': 'spd', 'n': -1, 'chance': .2}}),
  ('ハイドロブラスト', 'attack', 90, 4, 'front', {}),
  ('しおふきアタック', 'attack', 70, 3, 'front', {}),
  ('タイダルウェーブ', 'attack', 85, 5, 'all', {}),
  ('しずくのいやし', 'heal', 0, 3, 'allies', {'pct': .25}),
  ('アワのまく', 'debuff', 0, 2, 'all', {'stats': {'spd': -1}}),
 ],
 'grass': [
  ('このはスラッシュ', 'attack', 40, 1, 'front', {'crit': True}),
  ('すいとりのは', 'attack', 45, 2, 'front', {'drain': .5}),
  ('いばらのムチ', 'attack', 55, 2, 'front', {}),
  ('はなふぶき', 'attack', 60, 3, 'all', {}),
  ('いのちのね', 'attack', 75, 3, 'front', {'drain': .5}),
  ('じゅかいのいかり', 'attack', 90, 4, 'front', {}),
  ('ソーラーキャノン', 'attack', 115, 5, 'front', {}),
  ('おおきなきのみ', 'heal', 0, 3, 'self', {'pct': .5}),
  ('ねむりのかふん', 'inflict', 0, 3, 'front', {'status': 'sleep', 'chance': .75}),
 ],
 'electric': [
  ('ピリッとタッチ', 'attack', 40, 1, 'front', {'status': 'paralyze', 'chance': .1}),
  ('スパークボール', 'attack', 55, 2, 'front', {}),
  ('でんげきウェーブ', 'attack', 55, 3, 'all', {'status': 'paralyze', 'chance': .1}),
  ('いなずまキック', 'attack', 70, 3, 'front', {'status': 'paralyze', 'chance': .1}),
  ('ライトニングボルト', 'attack', 90, 4, 'front', {'status': 'paralyze', 'chance': .1}),
  ('ギガボルテージ', 'attack', 120, 5, 'front', {'recoil': .25}),
  ('じゅうでん', 'buff', 0, 3, 'self', {'stats': {'atk': 1, 'spd': 1}}),
  ('まひのひかり', 'inflict', 0, 2, 'front', {'status': 'paralyze', 'chance': .9}),
 ],
 'ice': [
  ('つららパンチ', 'attack', 45, 1, 'front', {}),
  ('フロストブレス', 'attack', 55, 2, 'front', {'status': 'freeze', 'chance': .1}),
  ('ダイヤモンドダスト', 'attack', 55, 3, 'all', {'status': 'freeze', 'chance': .1}),
  ('こおりのやいば', 'attack', 70, 3, 'front', {'crit': True}),
  ('アイスバーグ', 'attack', 90, 4, 'front', {'status': 'freeze', 'chance': .1}),
  ('コキュートス', 'attack', 115, 5, 'front', {'status': 'freeze', 'chance': .2}),
  ('ゆきげしょう', 'buff', 0, 2, 'self', {'stats': {'def': 2}}),
  ('こおりつくいき', 'debuff', 0, 2, 'all', {'stats': {'spd': -1}}),
 ],
 'fighting': [
  ('パンチラッシュ', 'attack', 40, 1, 'front', {}),
  ('すねげり', 'attack', 45, 1, 'front', {'targetDebuff': {'stat': 'spd', 'n': -1, 'chance': .3}}),
  ('せいけんづき', 'attack', 60, 2, 'front', {}),
  ('まわしげり', 'attack', 75, 3, 'front', {'crit': True}),
  ('はどうしょうてい', 'attack', 90, 4, 'front', {}),
  ('れっぷうれんげき', 'attack', 70, 4, 'all', {}),
  ('ちょうひっさつパンチ', 'attack', 125, 5, 'front', {'recoil': .3}),
  ('きたえる', 'buff', 0, 2, 'self', {'stats': {'atk': 1, 'def': 1}}),
 ],
 'poison': [
  ('どくのトゲ', 'attack', 40, 1, 'front', {'status': 'poison', 'chance': .3}),
  ('ヘドロだま', 'attack', 55, 2, 'front', {'status': 'poison', 'chance': .2}),
  ('どくガスばくはつ', 'attack', 50, 3, 'all', {'status': 'poison', 'chance': .2}),
  ('ポイズンファング', 'attack', 80, 4, 'front', {'status': 'poison', 'chance': .3}),
  ('ヘドロのうみ', 'attack', 85, 5, 'all', {'status': 'poison', 'chance': .3}),
  ('もうどくのきり', 'inflict', 0, 3, 'all', {'status': 'poison', 'chance': .6}),
  ('とけるからだ', 'buff', 0, 2, 'self', {'stats': {'def': 2}}),
 ],
 'ground': [
  ('どろだんご', 'attack', 40, 1, 'front', {'targetDebuff': {'stat': 'spd', 'n': -1, 'chance': .2}}),
  ('じわれパンチ', 'attack', 55, 2, 'front', {}),
  ('サンドストーム', 'attack', 55, 3, 'all', {}),
  ('ホネブーメラン', 'attack', 70, 3, 'random', {}),
  ('グランドクラッシュ', 'attack', 90, 4, 'front', {}),
  ('だいちのいかり', 'attack', 95, 5, 'all', {}),
  ('すなのよろい', 'buff', 0, 2, 'self', {'stats': {'def': 2}}),
 ],
 'flying': [
  ('かぜきり', 'attack', 40, 1, 'front', {}),
  ('そよかぜカッター', 'attack', 55, 2, 'front', {'crit': True}),
  ('ハンターダイブ', 'attack', 65, 3, 'lowest', {}),
  ('きゅうこうか', 'attack', 75, 3, 'front', {}),
  ('スカイダイブ', 'attack', 90, 4, 'front', {}),
  ('ストームブレイカー', 'attack', 90, 5, 'all', {}),
  ('かぜにのる', 'buff', 0, 2, 'allies', {'stats': {'spd': 1}}),
 ],
 'psychic': [
  ('サイコタッチ', 'attack', 40, 1, 'front', {}),
  ('マインドショット', 'attack', 55, 2, 'front', {}),
  ('ミラクルビーム', 'attack', 75, 3, 'front', {'targetDebuff': {'stat': 'def', 'n': -1, 'chance': .2}}),
  ('ねんどうウェーブ', 'attack', 60, 3, 'all', {}),
  ('サイコバースト', 'attack', 90, 4, 'front', {}),
  ('オーバーマインド', 'attack', 120, 5, 'front', {}),
  ('せいしんとういつ', 'buff', 0, 2, 'self', {'stats': {'atk': 1, 'spd': 1}}),
  ('ねむりのじゅもん', 'inflict', 0, 3, 'front', {'status': 'sleep', 'chance': .7}),
 ],
 'bug': [
  ('むしのかみつき', 'attack', 40, 1, 'front', {}),
  ('はさみぎり', 'attack', 55, 2, 'front', {'crit': True}),
  ('はねのざわめき', 'attack', 55, 3, 'all', {}),
  ('どくばりダーツ', 'attack', 65, 3, 'random', {'status': 'poison', 'chance': .2}),
  ('ギガホーン', 'attack', 90, 4, 'front', {}),
  ('むれのいかり', 'attack', 110, 5, 'front', {}),
  ('いとまき', 'debuff', 0, 1, 'front', {'stats': {'spd': -2}}),
  ('さなぎのから', 'buff', 0, 2, 'self', {'stats': {'def': 2}}),
 ],
 'rock': [
  ('いしころなげ', 'attack', 40, 1, 'random', {}),
  ('がんせきおとし', 'attack', 55, 2, 'front', {}),
  ('がけくずれ', 'attack', 60, 3, 'all', {}),
  ('とがりいわ', 'attack', 90, 4, 'front', {'crit': True}),
  ('ころがりタックル', 'attack', 70, 3, 'front', {}),
  ('メテオインパクト', 'attack', 120, 5, 'front', {'recoil': .25}),
  ('いわのよろい', 'buff', 0, 2, 'self', {'stats': {'def': 2}}),
 ],
 'ghost': [
  ('ひやっとタッチ', 'attack', 40, 1, 'front', {}),
  ('ゆうれいだま', 'attack', 55, 2, 'front', {}),
  ('のろいのうた', 'attack', 55, 3, 'all', {}),
  ('うしろからドン', 'attack', 70, 3, 'lowest', {}),
  ('シャドーブラスト', 'attack', 90, 4, 'front', {}),
  ('ナイトメアゲート', 'attack', 115, 5, 'front', {}),
  ('ふきつなひかり', 'debuff', 0, 2, 'all', {'stats': {'atk': -1}}),
  ('あおいおにび', 'inflict', 0, 2, 'front', {'status': 'burn', 'chance': .85}),
 ],
 'dragon': [
  ('ちびりゅうパンチ', 'attack', 40, 1, 'front', {}),
  ('りゅうのツメあと', 'attack', 60, 2, 'front', {}),
  ('りゅうびのいちげき', 'attack', 75, 3, 'front', {}),
  ('りゅうのほうこう', 'attack', 75, 4, 'all', {}),
  ('ドラゴンダイブ', 'attack', 95, 4, 'front', {}),
  ('ドラゴンフィナーレ', 'attack', 125, 5, 'front', {'recoil': .3}),
  ('りゅうのいかく', 'buff', 0, 3, 'self', {'stats': {'atk': 1, 'spd': 1}}),
 ],
 'dark': [
  ('こっそりキック', 'attack', 40, 1, 'front', {}),
  ('ダークファング', 'attack', 55, 2, 'front', {'crit': True}),
  ('とどめのいちげき', 'attack', 70, 3, 'lowest', {}),
  ('やみのひっかき', 'attack', 70, 3, 'front', {}),
  ('ブラックホール', 'attack', 80, 4, 'all', {}),
  ('ダークネスエンド', 'attack', 120, 5, 'front', {}),
  ('おどしもんく', 'debuff', 0, 1, 'all', {'stats': {'def': -1}}),
  ('あくだくみ', 'buff', 0, 3, 'self', {'stats': {'atk': 2}}),
 ],
 'steel': [
  ('てつのこぶし', 'attack', 45, 1, 'front', {}),
  ('はがねのツメ', 'attack', 55, 2, 'front', {}),
  ('てっこうスピン', 'attack', 55, 3, 'all', {}),
  ('ギアブレード', 'attack', 75, 3, 'front', {'crit': True}),
  ('メタルキャノン', 'attack', 90, 4, 'front', {'targetDebuff': {'stat': 'def', 'n': -1, 'chance': .2}}),
  ('ギガントプレス', 'attack', 120, 5, 'front', {}),
  ('てっぺきのかまえ', 'buff', 0, 3, 'allies', {'stats': {'def': 1}}),
 ],
 'fairy': [
  ('キラキラタッチ', 'attack', 40, 1, 'front', {}),
  ('ほしくずシャワー', 'attack', 45, 2, 'all', {}),
  ('マジカルリボン', 'attack', 65, 3, 'front', {'targetDebuff': {'stat': 'atk', 'n': -1, 'chance': .3}}),
  ('ムーンライトビーム', 'attack', 90, 4, 'front', {}),
  ('ドリームフラッシュ', 'attack', 120, 5, 'front', {}),
  ('いやしのうた', 'heal', 0, 3, 'allies', {'pct': .3}),
  ('あまえるこえ', 'debuff', 0, 1, 'front', {'stats': {'atk': -2}}),
 ],
}

MISS_RISK = {1: 0.0, 2: 0.1, 3: 0.3, 4: 0.55, 5: 0.8}

def move_desc(m):
    k = m['kind']
    t = {'front': '正面の相手', 'all': '相手全体', 'lowest': '一番HPが少ない相手', 'random': 'ランダムな相手'}
    if k == 'attack':
        s = f"{t[m['target']]}に威力{m['power']}の攻撃。"
        if m.get('status'):
            s += f"{int(m['chance']*100)}%で{STATUS_JP[m['status']]}にする。"
        if m.get('drain'):
            s += f"与えたダメージの{int(m['drain']*100)}%回復。"
        if m.get('recoil'):
            s += f"与えたダメージの{int(m['recoil']*100)}%を受ける。"
        if m.get('crit'):
            s += "急所に当たりやすい。"
        if m.get('targetDebuff'):
            d = m['targetDebuff']
            s += f"{int(d['chance']*100)}%で{STAT_JP[d['stat']]}を下げる。"
        return s
    if k == 'buff':
        who = '自分' if m['target'] == 'self' else '味方全員'
        return f"{who}の" + '・'.join(f"{STAT_JP[s]}を{n}段階" for s, n in m['stats'].items()) + "上げる。"
    if k == 'debuff':
        who = '正面の相手' if m['target'] == 'front' else '相手全員'
        return f"{who}の" + '・'.join(f"{STAT_JP[s]}を{-n}段階" for s, n in m['stats'].items()) + "下げる。"
    if k == 'heal':
        who = '自分' if m['target'] == 'self' else '味方全員'
        return f"{who}のHPを{int(m['pct']*100)}%回復する。"
    if k == 'inflict':
        who = '正面の相手' if m['target'] == 'front' else '相手全員'
        return f"{who}を{int(m['chance']*100)}%の確率で{STATUS_JP[m['status']]}にする。"
    return ''

moves = [{'id': 'miss', 'name': 'ミス', 'type': 'normal', 'kind': 'miss', 'power': 0, 'tier': 0, 'target': 'front',
          'missRisk': 0, 'desc': 'なにも おこらない。スカ。'}]
MOVES_BY_TYPE = {t: [] for t in TID}
for t in TID:
    for i, (name, kind, power, tier, target, ex) in enumerate(M[t]):
        mid = f"{t}_{i+1:02d}"
        m = {'id': mid, 'name': name, 'type': t, 'kind': kind, 'power': power, 'tier': tier, 'target': target,
             'missRisk': MISS_RISK[tier]}
        m.update(ex)
        m['desc'] = move_desc(m)
        moves.append(m)
        MOVES_BY_TYPE[t].append(m)

# ---------------------------------------------------------------- ファイモン
ROOTS = {
 'normal': ['ポコ', 'モフ', 'ズンダ', 'クルリ', 'ノラ', 'ペタ', 'ムック', 'ホロ'],
 'fire': ['ヒノ', 'ボルカ', 'カエン', 'ホムラ', 'スス', 'グレン', 'マグ', 'アグニ'],
 'water': ['ミズ', 'アクア', 'シズ', 'ナミ', 'ラグ', 'ウズ', 'セイレ', 'ポチャ'],
 'grass': ['モリ', 'ハッパ', 'ツボミ', 'コケ', 'ジュモ', 'ネム', 'フキ', 'タネ'],
 'electric': ['ピリ', 'ボルト', 'ライ', 'ビリ', 'エレキ', 'パチ', 'ジジ', 'イナズ'],
 'ice': ['ユキ', 'ツララ', 'コオリ', 'フブ', 'シモ', 'グラシ', 'ヒョウ', 'ミゾレ'],
 'fighting': ['ゴン', 'リキ', 'ケンパ', 'ドウ', 'ガッツ', 'ブドー', 'カラテ', 'スモウ'],
 'poison': ['ドク', 'ヘドロ', 'ベノ', 'トキシ', 'ポイズ', 'ドロン', 'ガス', 'ムラサ'],
 'ground': ['ツチ', 'モグ', 'サバ', 'ドロ', 'ガイア', 'ホネ', 'スナ', 'ジシ'],
 'flying': ['ハネ', 'ソラ', 'ツバ', 'フワ', 'カゼ', 'ピヨ', 'タカ', 'クモ'],
 'psychic': ['ユメ', 'サイ', 'ミラ', 'ネンド', 'ルナ', 'ゲンソ', 'ヨチ', 'テレ'],
 'bug': ['ムシ', 'イモ', 'カブ', 'チョウ', 'ハチ', 'クワ', 'テント', 'ミノ'],
 'rock': ['イシ', 'ゴロ', 'ガン', 'ロック', 'ジャリ', 'セキ', 'カコウ', 'ゴツ'],
 'ghost': ['ユウ', 'オバ', 'カゲ', 'ヒュウ', 'レイス', 'ノロ', 'ボウレ', 'ミタマ'],
 'dragon': ['リュウ', 'ドラ', 'ワイ', 'タツ', 'ガルド', 'ヴリト', 'ナーガ', 'ウロコ'],
 'dark': ['ヤミ', 'クロ', 'ノワ', 'ダク', 'カラス', 'ワル', 'シノビ', 'ヨル'],
 'steel': ['テツ', 'メタ', 'ギア', 'ハガ', 'ネジ', 'コウテ', 'スチル', 'ボルツ'],
 'fairy': ['キラ', 'ルル', 'ポワ', 'ティア', 'ミルフ', 'リボ', 'ハート', 'フェリ'],
}
SUF1 = ['ピィ', 'チュ', 'コ', 'ポン', 'モ', 'ル', 'ッチ', 'ノン', 'ミ', 'ピコ', 'タン', 'プー']
SUF2 = ['ガル', 'ドン', 'リオ', 'バス', 'ラン', 'ザー', 'ロス', 'ガー', 'ネス', 'ジン', 'ボー', 'ダム']
SUF3 = ['ガイオス', 'ドラス', 'レクス', 'ギガント', 'ヴァーン', 'ゴルド', 'オーガ', 'カイザー', 'ノヴァ', 'ジェネラ', 'ディオス', 'マキシ']
SUFS = ['リン', 'ゴン', 'ラ', 'ット', 'ミー', 'ドル', 'ナス', 'ビー', 'グル', 'ヤン']

PLANS = {
 'normal': ['blob', 'biped', 'quad'], 'fire': ['quad', 'biped', 'blob'], 'water': ['fish', 'blob', 'serpent'],
 'grass': ['blob', 'quad', 'biped'], 'electric': ['quad', 'blob', 'biped'], 'ice': ['quad', 'blob', 'floaty'],
 'fighting': ['biped', 'biped', 'blob'], 'poison': ['blob', 'serpent', 'bug'], 'ground': ['quad', 'biped', 'blob'],
 'flying': ['bird'], 'psychic': ['floaty', 'biped', 'blob'], 'bug': ['bug', 'bug', 'blob'],
 'rock': ['blob', 'biped', 'quad'], 'ghost': ['floaty', 'floaty', 'blob'], 'dragon': ['serpent', 'quad', 'biped', 'bird'],
 'dark': ['quad', 'biped', 'bird'], 'steel': ['biped', 'blob', 'floaty'], 'fairy': ['floaty', 'blob', 'biped'],
}
# 能力傾向 (hp, atk, def, spd)
TEND = {
 'normal': (1.25, 1, 1, 1), 'fire': (.95, 1.2, .9, 1.1), 'water': (1.1, 1, 1.05, .95), 'grass': (1.05, 1, 1.05, .9),
 'electric': (.9, 1.05, .9, 1.3), 'ice': (1, 1.05, 1, 1), 'fighting': (1.05, 1.3, .95, .95), 'poison': (1.05, 1, 1.05, 1),
 'ground': (1.1, 1.1, 1.15, .8), 'flying': (.95, 1.05, .9, 1.25), 'psychic': (.95, 1.15, .9, 1.1), 'bug': (.95, 1.05, 1, 1.05),
 'rock': (1, 1.1, 1.35, .7), 'ghost': (.9, 1.1, 1, 1.1), 'dragon': (1.1, 1.2, 1.05, 1.05), 'dark': (.95, 1.15, .9, 1.15),
 'steel': (.95, 1.05, 1.4, .75), 'fairy': (1.1, 1, 1.05, 1),
}
# 第2タイプにつきやすい組み合わせ
SUBT = {
 'normal': ['flying', 'fairy', 'fighting'], 'fire': ['fighting', 'ground', 'dragon', 'flying'], 'water': ['ice', 'ground', 'dark', 'fairy'],
 'grass': ['poison', 'fairy', 'bug', 'ground'], 'electric': ['steel', 'flying', 'normal'], 'ice': ['water', 'psychic', 'flying'],
 'fighting': ['steel', 'dark', 'psychic'], 'poison': ['dark', 'bug', 'ghost'], 'ground': ['rock', 'steel', 'dragon'],
 'flying': ['normal', 'dark', 'fire', 'electric'], 'psychic': ['fairy', 'ghost', 'flying'], 'bug': ['flying', 'poison', 'steel', 'rock'],
 'rock': ['ground', 'water', 'steel'], 'ghost': ['dark', 'fire', 'poison', 'fairy'], 'dragon': ['flying', 'fire', 'water', 'ground'],
 'dark': ['ghost', 'fighting', 'flying'], 'steel': ['electric', 'psychic', 'rock'], 'fairy': ['psychic', 'normal', 'flying'],
}
HABITAT = {
 'normal': ['くさむら', 'まちはずれ', 'ひろい野原', 'ひとざとの近く'], 'fire': ['かざんのふもと', 'あたたかい岩場', 'たき火のそば', 'さばくの奥'],
 'water': ['きよらかな川', 'みずうみ', 'うみべ', 'いずみの底'], 'grass': ['ふかい森', 'はなばたけ', 'たんぼのあぜ', 'こけむした林'],
 'electric': ['はつでんしょ', 'かみなり雲の下', 'でんせんの上', 'ネオン街'], 'ice': ['ゆきやま', 'ひょうがの裂け目', 'つめたい洞窟', 'こおった湖'],
 'fighting': ['やまの道場', 'がけの上', 'ふるい修行場', 'たきつぼ'], 'poison': ['ぬまち', 'ごみすてば', 'どくの湿地', 'くらい下水道'],
 'ground': ['こうや', 'すなはま', 'あなぐら', 'がけの地層'], 'flying': ['たかい空', 'ふうしゃの丘', 'ひろい草原の上空', 'がけの巣'],
 'psychic': ['しずかな神社', 'ほしのみえる丘', 'ゆめのなか', 'ふるい図書館'], 'bug': ['くさむら', 'じゅえきのでる木', 'はなばたけ', 'もりの奥'],
 'rock': ['いわやま', 'いせき', 'がけ', 'どうくつ'], 'ghost': ['はいおく', 'ぼち', 'よるの遺跡', 'きりの深い森'],
 'dragon': ['けわしい峡谷', 'くものうえ', 'しんぴの湖', 'いにしえの遺跡'], 'dark': ['うらろじ', 'よるの森', 'すてられた倉庫', 'つきのない夜道'],
 'steel': ['こうじょう', 'てっこうざん', 'ふるい線路', 'ジャンクヤード'], 'fairy': ['ようせいの泉', 'にじのふもと', 'おはなばたけ', 'つきあかりの庭'],
}
TRAIT = {
 'normal': ['なにを たべても げんき。', 'ひとなつっこく すぐに なつく。', 'まるい からだで ころがって いどうする。', 'げんきな なきごえで なかまを よぶ。'],
 'fire': ['しっぽの ほのおは きもちで いろが かわる。', 'おこると からだが まっかに もえあがる。', 'たいおんは 400ど いじょう。', 'ひばなを ちらして なわばりを しめす。'],
 'water': ['みずを はじく つやつやの ひふ。', 'ひとばんで みずうみを ひとまわり およぐ。', 'くちから すいてきを とばして えものを とる。', 'あめの ひは とても きげんが いい。'],
 'grass': ['せなかの はっぱで ひかりを たべる。', 'ねむると からだから あまい においが する。', 'あめあがりに おおきく せいちょうする。', 'つちの なかで ふゆを こす。'],
 'electric': ['ほおぶくろに でんきを ためる。', 'かみなりの よるは おおはしゃぎ。', 'ふれると ピリッと しびれる。', 'でんぱで なかまと はなしを する。'],
 'ice': ['いきを はくと あたりが こおりつく。', 'あたたかい ばしょが にがて。', 'からだの けっしょうは とけない。', 'ゆきを まとって すがたを かくす。'],
 'fighting': ['まいにち 1000かい せいけんづきを する。', 'つよい あいてを みると わくわくする。', 'きんにくが じまん。', 'しゅぎょうの ために たびを する。'],
 'poison': ['からだの もようは もうどくの しるし。', 'くさった ものが だいこうぶつ。', 'ふれた くさが たちまち かれる。', 'どくガスで みを まもる。'],
 'ground': ['じめんに もぐって ねむる。', 'じしんを よちできる という。', 'すなを まきあげて てきを まどわす。', 'ほねを だいじに もちあるく。'],
 'flying': ['かぜを よんで そらを まう。', 'たかい ところから えものを さがす。', 'わたりの きせつに なると むれを つくる。', 'はねの おとが ここちよい。'],
 'psychic': ['すこし さきの みらいが みえる。', 'ねんりきで ものを うかせる。', 'ひとの ゆめに はいりこむ。', 'めを とじて めいそうを する。'],
 'bug': ['なんども だっぴを くりかえす。', 'じゅえきを もとめて あつまる。', 'かたい からで みを まもる。', 'ちいさな はねで すばやく とぶ。'],
 'rock': ['からだは とても おもい。', 'なんぜんねんも ねむっていた。', 'いわを たべて おおきくなる。', 'ぶつかると いしの かけらが とびちる。'],
 'ghost': ['よるに なると すがたを あらわす。', 'うしろに たっていても きづかない。', 'ふしぎな わらいごえが きこえる。', 'さわろうとすると すりぬける。'],
 'dragon': ['でんせつに うたわれる りゅうの すえ。', 'ほこりたかく めったに ひとに なつかない。', 'うろこは どんな やいばも とおさない。', 'くもを つきやぶって とぶ。'],
 'dark': ['くらやみで めが ひかる。', 'ひとの ものを こっそり もちさる。', 'ずるがしこく わなを しかける。', 'つきのない よるに かりを する。'],
 'steel': ['からだは はがねで できている。', 'さびないように ていれを かかさない。', 'じしゃくに すいよせられる。', 'ギアの おとで きもちを つたえる。'],
 'fairy': ['あまい かおりで ひとを いやす。', 'つきの ひかりを あびて おどる。', 'みたものを しあわせに する。', 'ほしくずを まとって とぶ。'],
}

def bst_split(total, t1, t2=None):
    tend = list(TEND[t1])
    if t2:
        tend = [(a * 2 + b) / 3 for a, b in zip(tend, TEND[t2])]
    ws = [tend[i] * R.uniform(.8, 1.2) for i in range(4)]
    s = sum(ws)
    vals = [max(15, round(total * w / s)) for w in ws]
    return {'hp': vals[0], 'atk': vals[1], 'def': vals[2], 'spd': vals[3]}

def scale_stats(base, ratio):
    return {k: max(15, round(v * ratio * R.uniform(.95, 1.06))) for k, v in base.items()}

TIER_CAP = {'b3': 3, 'm3': 4, 'f3': 5, 'b2': 3, 'f2': 5, 's': 5, 'L': 5}

def learnset(types, cap):
    ls = []
    for t in types:
        ls += [m['id'] for m in MOVES_BY_TYPE[t] if m['tier'] <= cap]
    # ノーマル技
    nm = [m for m in MOVES_BY_TYPE['normal'] if m['tier'] <= min(cap, 4)]
    for m in R.sample(nm, min(3, len(nm))):
        ls.append(m['id'])
    # サブウェポン
    others = [t for t in TID if t not in types and t != 'normal']
    for t in R.sample(others, R.choice([1, 2, 2, 3])):
        cand = [m for m in MOVES_BY_TYPE[t] if m['tier'] <= min(cap, 4)]
        for m in R.sample(cand, min(2, len(cand))):
            ls.append(m['id'])
    seen = []
    for x in ls:
        if x not in seen:
            seen.append(x)
    return seen

used_names = set()
def uniq(name):
    base = name
    i = 0
    while name in used_names:
        i += 1
        name = base + ['ン', 'ー', 'ス', 'ル', 'ア', 'ゾ'][i % 6]
    used_names.add(name)
    return name

monsters = []
def add_mon(name, types, stage_key, stats, rarity, plan, seed, size, legendary=False, desc=None):
    no = len(monsters) + 1
    mid = f"m{no:03d}"
    t = types[0]
    if desc is None:
        desc = f"{R.choice(HABITAT[t])}に すむ。{R.choice(TRAIT[t])}"
        if len(types) > 1:
            desc += R.choice(TRAIT[types[1]])
    m = {'id': mid, 'no': no, 'name': name, 'types': types, 'rarity': rarity, 'legendary': legendary,
         'base': stats, 'evo': None, 'stage': {'b3': 1, 'm3': 2, 'f3': 3, 'b2': 1, 'f2': 2, 's': 1, 'L': 1}[stage_key],
         'learnset': learnset(types, TIER_CAP[stage_key]), 'desc': desc,
         'sprite': {'seed': seed, 'plan': plan, 'size': size, 'image': ''}}
    monsters.append(m)
    return m

for t in TID:
    roots = ROOTS[t][:]
    R.shuffle(roots)
    fams = ['3', '3', '2', '2', '2', 's', 's', 's']
    for fi, kind in enumerate(fams):
        root = roots[fi]
        plan = R.choice(PLANS[t])
        seed = R.randint(1, 2**31 - 1)
        sub = R.choice(SUBT[t]) if R.random() < .5 else None
        if kind == '3':
            r0 = R.choice([1, 1, 2, 2, 3])
            st1 = bst_split(R.randint(190, 215), t)
            sub_at = R.choice([2, 3]) if sub else None
            t1 = [t]
            t2 = [t, sub] if sub_at == 2 else [t]
            t3 = [t, sub] if sub else [t]
            m1 = add_mon(uniq(root + R.choice(SUF1)), t1, 'b3', st1, r0, plan, seed, 1)
            m2 = add_mon(uniq(root + R.choice(SUF2)), t2, 'm3', scale_stats(st1, 1.38), min(5, r0 + 1), plan, seed, 2)
            m3 = add_mon(uniq(root + R.choice(SUF3)), t3, 'f3', scale_stats(st1, 1.78), min(5, r0 + 2), plan, seed, 3)
            m2['learnset'] = list(dict.fromkeys(m1['learnset'] + m2['learnset']))
            m3['learnset'] = list(dict.fromkeys(m2['learnset'] + m3['learnset']))
            m1['evo'] = {'to': m2['id'], 'level': R.randint(14, 18)}
            m2['evo'] = {'to': m3['id'], 'level': R.randint(30, 36)}
            m1['starter'] = True
        elif kind == '2':
            r0 = R.choice([1, 1, 1, 2, 2, 3])
            st1 = bst_split(R.randint(215, 245), t)
            t2 = [t, sub] if sub else [t]
            m1 = add_mon(uniq(root + R.choice(SUF1)), [t], 'b2', st1, r0, plan, seed, 1)
            m2 = add_mon(uniq(root + R.choice(SUF2 + SUF3)), t2, 'f2', scale_stats(st1, 1.5), min(5, r0 + 2), plan, seed, 3)
            m2['learnset'] = list(dict.fromkeys(m1['learnset'] + m2['learnset']))
            m1['evo'] = {'to': m2['id'], 'level': R.randint(18, 28)}
        else:
            tot = R.randint(280, 350)
            rar = 2 if tot < 300 else 3 if tot < 325 else R.choice([4, 4, 5])
            ty = [t, sub] if sub else [t]
            add_mon(uniq(root + R.choice(SUFS)), ty, 's', bst_split(tot, t, sub), rar, plan, seed, 2)

# 伝説 30
LEGENDS = [
 ('アマテラギア', ['fire', 'psychic'], 'たいようの けしん。めざめると ちじょうに ひかりの あめが ふる。'),
 ('ツクヨミール', ['psychic', 'ghost'], 'つきの うらがわから やってくる と いわれる。'),
 ('オオワダツミ', ['water', 'dragon'], 'うみの すべてを つかさどる だいりゅう。'),
 ('ライジンガ', ['electric', 'flying'], 'かみなりぐもを したがえ てんを かける。'),
 ('フウジンガ', ['flying', 'dragon'], 'ひとはばたきで たいふうを おこす。'),
 ('ガイアロード', ['ground', 'rock'], 'たいりくを つくった と いわれる きょじん。'),
 ('ヒョウガクロス', ['ice', 'steel'], 'ひょうがきに めざめ せかいを こおらせた。'),
 ('ヨミノオウ', ['ghost', 'dark'], 'ししゃの くにの もんを まもる。'),
 ('ミドリノカミ', ['grass', 'fairy'], 'あるいた あとに もりが うまれる。'),
 ('テンクウリュウ', ['dragon', 'flying'], 'そらの もっとも たかい ところに すむ。'),
 ('クロガネオウ', ['steel', 'fighting'], 'はがねの からだを もつ いくさの かみ。'),
 ('ホシヨミ', ['psychic', 'fairy'], 'ほしの うごきから すべての みらいを よむ。'),
 ('ムゲンリュウ', ['dragon'], 'じかんの はざまを およぐ りゅう。'),
 ('ジゴクビ', ['fire', 'dark'], 'けっして きえない くろい ほのおを まとう。'),
 ('アオイイカズチ', ['electric', 'water'], 'あらしの うみに あらわれる あおい いなずま。'),
 ('ハジマリノケモノ', ['normal'], 'すべての ファイモンの そせん と いわれる。'),
 ('ドクリュウオウ', ['poison', 'dragon'], 'ふれた だいちを どくの ぬまに かえる。'),
 ('コンゴウジン', ['rock', 'steel'], 'こんごうせきの からだは けっして くだけない。'),
 ('ムシノオウ', ['bug', 'steel'], 'すべての むしファイモンを したがえる。'),
 ('ケンセイ', ['fighting'], 'せんねん しゅぎょうを つづけた ぶじんの たましい。'),
 ('ユキミコ', ['ice', 'fairy'], 'ゆきを ふらせ ひとびとに しゅくふくを あたえる。'),
 ('カゲボウシ', ['ghost'], 'かげの なかに すむ。みたものの かげを ぬすむ。'),
 ('ダイチノカナメ', ['ground'], 'ちかく ふかくで せかいを ささえている。'),
 ('ソウテンオウ', ['flying', 'normal'], 'そらの おう。そのはねは にじいろに かがやく。'),
 ('アクノミカド', ['dark', 'psychic'], 'ひとの こころの やみから うまれた。'),
 ('ホウオウガ', ['fire', 'flying'], 'もえつきても はいから よみがえる。'),
 ('ウミナリ', ['water'], 'しんかいの そこで うたう。そのうたは つなみを よぶ。'),
 ('イカズチノヨロイ', ['electric', 'steel'], 'てんの いかりを みに まとった きしん。'),
 ('ハナミコト', ['grass', 'psychic'], 'さくらの さく ころ だけ すがたを みせる。'),
 ('ラストフェアリス', ['fairy', 'dragon'], 'さいごの ようせい と よばれる まぼろしの そんざい。'),
]
LEG_PLANS = {'fire': 'quad', 'psychic': 'floaty', 'water': 'serpent', 'electric': 'bird', 'flying': 'bird', 'ground': 'biped',
             'ice': 'quad', 'ghost': 'floaty', 'grass': 'quad', 'dragon': 'serpent', 'steel': 'biped', 'normal': 'quad',
             'poison': 'serpent', 'rock': 'biped', 'bug': 'bug', 'fighting': 'biped', 'dark': 'quad', 'fairy': 'floaty'}
for name, ty, desc in LEGENDS:
    st = bst_split(R.randint(440, 480), ty[0], ty[1] if len(ty) > 1 else None)
    m = add_mon(uniq(name), ty, 'L', st, 5, LEG_PLANS[ty[0]], R.randint(1, 2**31 - 1), 4, legendary=True, desc=desc)

for m in monsters:
    bst = sum(m['base'].values())
    m['expYield'] = round(bst / 10)

# ---------------------------------------------------------------- アイテム
items = []
def item(id, name, cat, price, desc, shop=True, rarity=1, **eff):
    items.append({'id': id, 'name': name, 'cat': cat, 'price': price, 'desc': desc, 'shop': shop, 'rarity': rarity, 'effect': eff})

item('dice_basic', 'ホカクダイス', 'dice', 200, '野生のファイモンを捕まえるダイス。', mult=1.0)
item('dice_super', 'スーパーダイス', 'dice', 600, 'ホカクダイスより捕まえやすい。', rarity=2, mult=1.5)
item('dice_hyper', 'ハイパーダイス', 'dice', 1200, 'とても捕まえやすい高性能ダイス。', rarity=3, mult=2.0)
item('dice_master', 'マスターダイス', 'dice', 9999, 'かならず捕まえられる究極のダイス。', shop=False, rarity=5, mult=999)
item('dice_nature', 'ネイチャーダイス', 'dice', 500, 'くさ・むし・ひこうタイプが とても捕まえやすい。', rarity=2, mult=1.0, types=['grass', 'bug', 'flying'], typeMult=3.5)
item('dice_marine', 'マリンダイス', 'dice', 500, 'みず・こおりタイプが とても捕まえやすい。', rarity=2, mult=1.0, types=['water', 'ice'], typeMult=3.5)
item('dice_night', 'ナイトダイス', 'dice', 500, 'ゴースト・あく・エスパーが とても捕まえやすい。', rarity=2, mult=1.0, types=['ghost', 'dark', 'psychic'], typeMult=3.5)
item('dice_stone', 'ストーンダイス', 'dice', 500, 'いわ・じめん・はがねが とても捕まえやすい。', rarity=2, mult=1.0, types=['rock', 'ground', 'steel'], typeMult=3.5)
item('dice_heat', 'ヒートダイス', 'dice', 500, 'ほのお・でんき・かくとうが とても捕まえやすい。', rarity=2, mult=1.0, types=['fire', 'electric', 'fighting'], typeMult=3.5)
item('dice_dream', 'ドリームダイス', 'dice', 500, 'ノーマル・フェアリー・ドラゴン・どくが とても捕まえやすい。', rarity=2, mult=1.0, types=['normal', 'fairy', 'dragon', 'poison'], typeMult=3.0)
item('dice_quick', 'クイックダイス', 'dice', 700, '戦闘の1ターン目に使うと とても捕まえやすい。', rarity=2, mult=1.0, quickMult=4.0)
item('dice_pinch', 'ピンチダイス', 'dice', 700, '相手のHPが25%以下だと とても捕まえやすい。', rarity=2, mult=1.0, pinchMult=3.0)
item('dice_grow', 'グロウダイス', 'dice', 1000, '捕まえたファイモンのレベルが3上がる。', rarity=3, mult=1.2, levelUp=3)
item('dice_heal', 'ヒールダイス', 'dice', 450, '捕まえたファイモンが全回復する。', rarity=2, mult=1.1, heal=True)
item('dice_rare', 'レアダイス', 'dice', 1500, 'めずらしい(レアリティ4以上)ファイモンが捕まえやすい。', rarity=3, mult=1.0, rareMult=3.0)

item('potion', 'きずぐすり', 'heal', 150, 'HPを30%回復する。', pct=.3)
item('potion2', 'いいきずぐすり', 'heal', 400, 'HPを60%回復する。', rarity=2, pct=.6)
item('potion3', 'すごいきずぐすり', 'heal', 900, 'HPを全回復する。', rarity=3, pct=1.0)
item('potion_all', 'みんなのくすり', 'heal', 800, '味方全員のHPを40%回復する。', rarity=2, pct=.4, all=True)
item('revive', 'げんきのかけら', 'heal', 700, 'ひんしのファイモンをHP50%で復活させる。', rarity=2, revive=.5)
item('revive2', 'げんきのかたまり', 'heal', 2000, 'ひんしのファイモンをHP全快で復活させる。', shop=False, rarity=4, revive=1.0)
item('antidote', 'どくけし', 'status', 100, 'どく状態を治す。', cure=['poison'])
item('burnheal', 'やけどなおし', 'status', 100, 'やけど状態を治す。', cure=['burn'])
item('paraheal', 'まひなおし', 'status', 100, 'まひ状態を治す。', cure=['paralyze'])
item('fullheal', 'なんでもなおし', 'status', 400, 'すべての状態異常と能力ダウンを治す。', rarity=2, cure=['poison', 'burn', 'paralyze', 'sleep', 'freeze'], clearDebuff=True)
item('xatk', 'プラスパワー', 'battle', 350, '戦闘中、味方全員のこうげきを1段階上げる。', stats={'atk': 1})
item('xdef', 'ディフェンダー', 'battle', 350, '戦闘中、味方全員のぼうぎょを1段階上げる。', stats={'def': 1})
item('xspd', 'スピーダー', 'battle', 350, '戦闘中、味方全員のすばやさを1段階上げる。', stats={'spd': 1})
item('xall', 'ぜんぶアップ', 'battle', 1200, '戦闘中、味方全員の全能力を1段階上げる。', rarity=3, stats={'atk': 1, 'def': 1, 'spd': 1})
item('dice_fix', 'きめうちダイス', 'battle', 800, 'このターンのサイコロの目を好きに決められる。', rarity=2, chooseDice=True)
item('dice_re', 'ふりなおしダイス', 'battle', 300, 'このターン、サイコロを振り直せるようになる。', reroll=True)
item('candy', 'ふしぎなアメ', 'special', 1200, 'ファイモン1体のレベルを1上げる。', rarity=3, levelUp=1)
item('tm', 'わざのひでんしょ', 'special', 700, 'ファイモン1体が新しいわざを覚えるチャンス。', rarity=2, learnMove=True)
item('erase', 'ミスけしゴム', 'special', 900, 'わざスロットの「ミス」を1つ消して新しいわざにする。', rarity=2, eraseMiss=True)

item('h_atk', 'パワーバンド', 'held', 600, '持たせると こうげきが1.15倍。', rarity=2, statMult={'atk': 1.15})
item('h_def', 'ガードベスト', 'held', 600, '持たせると ぼうぎょが1.15倍。', rarity=2, statMult={'def': 1.15})
item('h_spd', 'かるいはね', 'held', 600, '持たせると すばやさが1.2倍。', rarity=2, statMult={'spd': 1.2})
item('h_hp', 'たいりょくのハチマキ', 'held', 600, '持たせると たいりょくが1.15倍。', rarity=2, statMult={'hp': 1.15})
item('h_lefto', 'もりのリンゴ', 'held', 900, '毎ターンHPが少しずつ(1/16)回復する。', rarity=3, turnHeal=1/16)
item('h_sash', 'がんばりハチマキ', 'held', 900, 'HP満タンから倒れるダメージを受けても1度だけ耐える。', rarity=3, sash=True)
item('h_exp', 'しあわせのすず', 'held', 800, '持たせると もらえる経験値が1.3倍。', rarity=2, expMult=1.3)
item('h_coin', 'きんのコイン', 'held', 800, '持たせて戦うと もらえるお金が1.5倍。', rarity=2, moneyMult=1.5)
item('h_miss', 'ミスよけのおまもり', 'held', 1000, '「ミス」が出たとき50%で別のわざを出す。', rarity=3, missDodge=.5)
item('h_crit', 'するどいキバ', 'held', 700, '急所に当たりやすくなる。', rarity=2, critUp=2)
item('h_power', 'ちからのツノ', 'held', 1400, '持たせると わざの威力が1.2倍。ただし反動で毎ターン1/16ダメージ。', rarity=4, allPower=1.2, selfDmg=1/16)
GEM_NAMES = {'normal': 'ふつうのしずく', 'fire': 'ほのおのしずく', 'water': 'みずのしずく', 'grass': 'くさのしずく',
             'electric': 'でんきのしずく', 'ice': 'こおりのしずく', 'fighting': 'かくとうのしずく', 'poison': 'どくのしずく',
             'ground': 'じめんのしずく', 'flying': 'ひこうのしずく', 'psychic': 'エスパーのしずく', 'bug': 'むしのしずく',
             'rock': 'いわのしずく', 'ghost': 'ゴーストのしずく', 'dragon': 'ドラゴンのしずく', 'dark': 'あくのしずく',
             'steel': 'はがねのしずく', 'fairy': 'フェアリーのしずく'}
TJ = {t[0]: t[1] for t in TYPES}
for t in TID:
    item('gem_' + t, GEM_NAMES[t], 'held', 500, f'持たせると {TJ[t]}タイプのわざの威力が1.25倍。', rarity=2, typePower={'type': t, 'mult': 1.25})

# ---------------------------------------------------------------- 主人公・トレーナー
EXTRA = {  # 主人公用
 'normal': ('まんべんなく', 'ショップの値段が20%やすくなる。', [{'k': 'shopDiscount', 'pct': .2}]),
 'fire': ('ねっけつ', '戦闘開始時、味方のこうげきが1段階上がる。', [{'k': 'startStage', 'stat': 'atk', 'n': 1}]),
 'water': ('うるおいボディ', '戦闘のあと味方のHPが15%回復する。', [{'k': 'afterBattleHeal', 'pct': .15}]),
 'grass': ('こうごうせい', '毎ターン終了時、味方のHPが5%回復する。', [{'k': 'turnHeal', 'pct': .05}]),
 'electric': ('じんそく', '戦闘開始時、味方のすばやさが1段階上がる。', [{'k': 'startStage', 'stat': 'spd', 'n': 1}]),
 'ice': ('こごえるいき', '戦闘開始時、相手のすばやさが1段階下がる。', [{'k': 'enemyStartStage', 'stat': 'spd', 'n': -1}]),
 'fighting': ('かんせい', '味方のわざが急所に当たりやすい。', [{'k': 'critUp', 'n': 2}]),
 'poison': ('どくのて', '味方の攻撃が12%で相手をどくにする。', [{'k': 'inflictOnHit', 'status': 'poison', 'chance': .12}]),
 'ground': ('だいちのまもり', '戦闘開始時、味方のぼうぎょが1段階上がる。', [{'k': 'startStage', 'stat': 'def', 'n': 1}]),
 'flying': ('かざよみ', '1回の戦闘で1度、サイコロを振り直せる。', [{'k': 'reroll', 'n': 1}]),
 'psychic': ('よちむ', '1回の戦闘で1度、サイコロの目を自由に選べる。', [{'k': 'chooseDice', 'n': 1}]),
 'bug': ('むしとりめいじん', 'ファイモンを捕まえやすい(1.35倍)。', [{'k': 'catchMult', 'mult': 1.35}]),
 'rock': ('がんじょう', '味方の受けるダメージが12%へる。', [{'k': 'damageTaken', 'mult': .88}]),
 'ghost': ('ふしぎなちから', '味方が倒れるダメージを受けても30%でHP1で耐える。', [{'k': 'endure', 'chance': .3}]),
 'dragon': ('りゅうのちすじ', 'もらえる経験値が1.2倍。', [{'k': 'expMult', 'mult': 1.2}]),
 'dark': ('ぬけめなさ', 'もらえるお金が1.35倍。', [{'k': 'moneyMult', 'mult': 1.35}]),
 'steel': ('てっぺき', '味方は どく・やけど にならない。', [{'k': 'statusImmune', 'statuses': ['poison', 'burn']}]),
 'fairy': ('いやしのこころ', '回復アイテムの効果が1.5倍。', [{'k': 'healItemMult', 'mult': 1.5}]),
}
EXTRA_T = {  # トレーナー用
 'normal': ('ぜんりょく', '味方のわざの威力が1.1倍。', [{'k': 'allPower', 'mult': 1.1}]),
 'fire': ('もえあがる', '戦闘開始時、こうげき+1。', [{'k': 'startStage', 'stat': 'atk', 'n': 1}]),
 'water': ('みずのころも', '毎ターンHPが4%回復。', [{'k': 'turnHeal', 'pct': .04}]),
 'grass': ('しんりょく', '毎ターンHPが5%回復。', [{'k': 'turnHeal', 'pct': .05}]),
 'electric': ('でんこうせっか', 'つねに先攻をとる。', [{'k': 'firstStrike'}]),
 'ice': ('ひょうけつ', '相手のすばやさ-1で開始。', [{'k': 'enemyStartStage', 'stat': 'spd', 'n': -1}]),
 'fighting': ('かんせい', '急所に当たりやすい。', [{'k': 'critUp', 'n': 2}]),
 'poison': ('どくのて', '攻撃が15%で相手をどくにする。', [{'k': 'inflictOnHit', 'status': 'poison', 'chance': .15}]),
 'ground': ('だいちのまもり', 'ぼうぎょ+1で開始。', [{'k': 'startStage', 'stat': 'def', 'n': 1}]),
 'flying': ('おいかぜ', 'すばやさ+1で開始。', [{'k': 'startStage', 'stat': 'spd', 'n': 1}]),
 'psychic': ('プレッシャー', '相手のこうげき-1で開始。', [{'k': 'enemyStartStage', 'stat': 'atk', 'n': -1}]),
 'bug': ('むれのちから', '「ミス」が出ても50%で別のわざを出す。', [{'k': 'missReroll', 'chance': .5}]),
 'rock': ('がんじょう', '受けるダメージが15%へる。', [{'k': 'damageTaken', 'mult': .85}]),
 'ghost': ('ふしぎなちから', '倒れるダメージを30%でHP1で耐える。', [{'k': 'endure', 'chance': .3}]),
 'dragon': ('りゅうのいげん', 'わざの威力が1.1倍。', [{'k': 'allPower', 'mult': 1.1}]),
 'dark': ('ふいうちのこころえ', '急所に当たりやすい。', [{'k': 'critUp', 'n': 2}]),
 'steel': ('はがねのからだ', '状態異常にならず、受けるダメージ10%減。', [{'k': 'statusImmune', 'statuses': ['poison', 'burn', 'paralyze', 'sleep', 'freeze']}, {'k': 'damageTaken', 'mult': .9}]),
 'fairy': ('メロメロオーラ', '相手のこうげき-1で開始。', [{'k': 'enemyStartStage', 'stat': 'atk', 'n': -1}]),
}

HERO_NAMES = {
 'normal': ('ユウキ', 'm'), 'fire': ('アカネ', 'f'), 'water': ('ミナト', 'm'), 'grass': ('ハル', 'f'), 'electric': ('ライカ', 'f'),
 'ice': ('シロウ', 'm'), 'fighting': ('ゴウ', 'm'), 'poison': ('シオン', 'f'), 'ground': ('ダイチ', 'm'), 'flying': ('ソラ', 'f'),
 'psychic': ('ミコ', 'f'), 'bug': ('コウタ', 'm'), 'rock': ('ガンテツ', 'm'), 'ghost': ('レイ', 'f'), 'dragon': ('リュウジ', 'm'),
 'dark': ('クロエ', 'f'), 'steel': ('テツヤ', 'm'), 'fairy': ('ユメ', 'f'),
}
heroes = []
for t in TID:
    n, g = HERO_NAMES[t]
    an, ad, eff = EXTRA[t]
    heroes.append({'id': 'hero_' + t, 'name': n, 'type': t, 'gender': g,
                   'ability': {'name': an, 'desc': f'{TJ[t]}タイプのわざの威力1.2倍。' + ad,
                               'effects': [{'k': 'typePower', 'type': t, 'mult': 1.2}] + eff},
                   'portrait': {'seed': R.randint(1, 2**31 - 1), 'image': ''}})

def mons_of(t, final=True):
    out = []
    for m in monsters:
        if m['legendary'] or t not in m['types']:
            continue
        if final and m['evo']:
            continue
        out.append(m['id'])
    return out

def pick_team(types, n):
    pool = []
    for t in types:
        pool += mons_of(t)
    pool = list(dict.fromkeys(pool))
    R.shuffle(pool)
    while len(pool) < n:
        pool += pool
    return pool[:n]

GYM = {
 'normal': ('ツネオ', 'm', 'ふつうが いちばん つよいって ことを おしえてあげよう！', 'まいった！ きみの ふつうは とくべつだったね。'),
 'fire': ('カグラ', 'f', 'あたしの ほのおで まるこげに してあげる！', 'あっつい バトルだったわ… みとめてあげる！'),
 'water': ('ナギサ', 'f', 'しずかな うみほど おそろしいのよ。', 'なみに のまれたのは わたしの ほうだったのね。'),
 'grass': ('モリヒコ', 'm', 'もりの ちからを あなどるでないぞ。', 'ほっほっ… わかい めが よく そだっておる。'),
 'electric': ('ビリコ', 'f', 'シビれる バトルに しようぜ！', 'くぅ〜っ！ さいこうに シビれた！'),
 'ice': ('ユキナ', 'f', 'こおりの ように つめたく いかせてもらうわ。', 'わたしの こころまで とかされるなんて…'),
 'fighting': ('タケル', 'm', 'おす！ ちからと ちからの ぶつかりあいだ！', 'おす… きみの きあい、ほんものだ！'),
 'poison': ('ムラサキ', 'f', 'じわじわと くるしめて あげるわ。', 'どくが まわったのは わたしの ほうね…'),
 'ground': ('ガンジ', 'm', 'だいちの ように どっしりと うけとめてやる！', 'じひびきが するほどの つよさだ！'),
 'flying': ('ツバサ', 'm', 'おおぞらの したで いざ しょうぶ！', 'きみは もっと たかく とべる！'),
 'psychic': ('サヨ', 'f', 'あなたの まけは もう みえているわ。', 'みらいが… かわった…？'),
 'bug': ('ハチロウ', 'm', 'むしは ちいさいけど すごいんだぞ！', 'むしの ように ねばりづよいね、きみ！'),
 'rock': ('イワオ', 'm', 'おれの いわの かべは くずせんぞ！', 'がははっ！ いわを くだくとはな！'),
 'ghost': ('トバリ', 'f', 'うふふ… いっしょに あそびましょ…', 'あら… つれていかれるのは わたしね…'),
 'dragon': ('リンドウ', 'm', 'りゅうの いかりに ふれる かくごは あるか。', 'りゅうが きみを みとめたようだ。'),
 'dark': ('ジャッカル', 'm', 'ルールなんて しったこっちゃ ねえ！', 'ちっ… やるじゃねえか。'),
 'steel': ('カナエ', 'f', 'はがねの いしで うけとめるわ。', 'わたしの よろいに ひびが はいるなんて…'),
 'fairy': ('ミルキー', 'f', 'かわいさも つよさの うちよ♪', 'まけちゃった… でも たのしかった♪'),
}
ELITE = {
 'normal': ('ゲンスイ', 'm'), 'fire': ('エンジ', 'm'), 'water': ('マリン', 'f'), 'grass': ('コノハ', 'f'), 'electric': ('ボルト', 'm'),
 'ice': ('セツナ', 'f'), 'fighting': ('ゴウキ', 'm'), 'poison': ('アゲハ', 'f'), 'ground': ('ドルガ', 'm'), 'flying': ('ハヤテ', 'm'),
 'psychic': ('カゲロウ', 'f'), 'bug': ('スズムシ', 'f'), 'rock': ('ゲンブ', 'm'), 'ghost': ('ヨミ', 'f'), 'dragon': ('ガリュウ', 'm'),
 'dark': ('ヤイバ', 'm'), 'steel': ('クロム', 'm'), 'fairy': ('ティアラ', 'f'),
}
CHAMP = {
 'normal': ('アルト', 'm'), 'fire': ('グレンダ', 'f'), 'water': ('カイリ', 'm'), 'grass': ('シルヴァ', 'f'), 'electric': ('ジン', 'm'),
 'ice': ('フリージア', 'f'), 'fighting': ('ケンシン', 'm'), 'poison': ('ベラドンナ', 'f'), 'ground': ('タイガ', 'm'), 'flying': ('アマネ', 'f'),
 'psychic': ('シオリ', 'f'), 'bug': ('ジョウ', 'm'), 'rock': ('ゴウセキ', 'm'), 'ghost': ('ミレイ', 'f'), 'dragon': ('ワタル', 'm'),
 'dark': ('ノクト', 'm'), 'steel': ('セイジ', 'm'), 'fairy': ('アリア', 'f'),
}
CHAMP['dragon'] = ('タツミ', 'm')

def tr_ability(t, rank):
    an, ad, eff = EXTRA_T[t]
    mult = {'gym': 1.15, 'elite': 1.2, 'champ': 1.25, 'evil': 1.2}[rank]
    e = [{'k': 'typePower', 'type': t, 'mult': mult}] + eff
    desc = f'{TJ[t]}わざの威力{mult}倍。' + ad
    if rank in ('elite', 'champ'):
        ch = .3 if rank == 'elite' else .5
        e.append({'k': 'missReroll', 'chance': ch})
        if 'missReroll' not in ad:
            desc += f'「ミス」が出ても{int(ch*100)}%で別のわざ。'
    return {'name': an, 'desc': desc, 'effects': e}

gyms, elites, champs = [], [], []
for t in TID:
    n, g, intro, lose = GYM[t]
    gyms.append({'id': 'gym_' + t, 'name': n, 'title': f'{TJ[t]}ジムリーダー', 'type': t, 'gender': g,
                 'ability': tr_ability(t, 'gym'), 'team': pick_team([t], 3), 'intro': intro, 'lose': lose,
                 'portrait': {'seed': R.randint(1, 2**31 - 1), 'image': ''}})
    n, g = ELITE[t]
    elites.append({'id': 'elite_' + t, 'name': n, 'title': f'してんのう（{TJ[t]}）', 'type': t, 'gender': g,
                   'ability': tr_ability(t, 'elite'), 'team': pick_team([t, R.choice(SUBT[t])], 3),
                   'intro': f'ようこそ してんのうの まへ。{TJ[t]}タイプの しんずいを みせてあげよう。',
                   'lose': 'みごとだ。さきへ すすむが いい。',
                   'portrait': {'seed': R.randint(1, 2**31 - 1), 'image': ''}})
    n, g = CHAMP[t]
    champs.append({'id': 'champ_' + t, 'name': n, 'title': 'チャンピオン', 'type': t, 'gender': g,
                   'ability': tr_ability(t, 'champ'), 'team': pick_team([t, R.choice(SUBT[t]), R.choice(TID)], 4),
                   'intro': f'よく ここまで きたね。ぼくが この ちほうの チャンピオンだ。さいこうの バトルを しよう！',
                   'lose': 'きみこそが あたらしい チャンピオンだ…！ おめでとう！',
                   'portrait': {'seed': R.randint(1, 2**31 - 1), 'image': ''}})
for c in champs:
    if c['gender'] == 'f':
        c['intro'] = 'よく ここまで きたわね。わたしが この ちほうの チャンピオン。さいこうの バトルを しましょう！'
        c['lose'] = 'あなたこそが あたらしい チャンピオンよ…！ おめでとう！'

EVIL = [
 {'id': 'org_dusk', 'org': 'ダスク団', 'types': ['dark', 'poison'], 'goal': 'せかいを えいえんの よるで つつむ',
  'exec': ('カラスバ', 'm', 'dark'), 'boss': ('ノクティス', 'm', 'dark')},
 {'id': 'org_gear', 'org': 'ギア・コンツェルン', 'types': ['steel', 'electric'], 'goal': 'すべての ファイモンを きかいで しはいする',
  'exec': ('ボルトマン', 'm', 'electric'), 'boss': ('ドクター・ギアス', 'm', 'steel')},
 {'id': 'org_blaze', 'org': 'ブレイズ教団', 'types': ['fire', 'ground'], 'goal': 'だいちを ほのおで やきつくし つくりなおす',
  'exec': ('ヒムロ', 'f', 'fire'), 'boss': ('だいしきょう カザン', 'm', 'ground')},
 {'id': 'org_abyss', 'org': 'アビス・シンジケート', 'types': ['water', 'ghost', 'psychic'], 'goal': 'うみの そこに ねむる ちからで せかいを しずめる',
  'exec': ('ミオ', 'f', 'ghost'), 'boss': ('リヴァイア', 'f', 'water')},
]
evil = []
for o in EVIL:
    en, eg, et = o['exec']
    bn, bg, bt = o['boss']
    evil.append({
        'id': o['id'], 'org': o['org'], 'goal': o['goal'], 'types': o['types'],
        'exec': {'name': en, 'title': f"{o['org']} かんぶ", 'type': et, 'gender': eg, 'ability': tr_ability(et, 'evil'),
                 'team': pick_team(o['types'], 3),
                 'intro': f"われわれ {o['org']}の けいかくの じゃまは させない！",
                 'lose': 'くっ… おぼえていなさい！',
                 'intro2': 'また あんたなの！？ こんどこそ ここで おわりよ！', 'lose2': 'そんな… ボス、あとは たのみます…！',
                 'portrait': {'seed': R.randint(1, 2**31 - 1), 'image': ''}},
        'boss': {'name': bn, 'title': f"{o['org']} ボス", 'type': bt, 'gender': bg, 'ability': tr_ability(bt, 'elite'),
                 'team': pick_team(o['types'] + [bt], 4),
                 'intro': f"わたしこそが {o['org']}の ボス。でんせつの ファイモンの ちからで {o['goal']}のだ！",
                 'lose': 'ばかな… わたしの けいかくが… こんな こどもに…！',
                 'portrait': {'seed': R.randint(1, 2**31 - 1), 'image': ''}},
    })

CLASSES = [
 ('むしとりボーイ', ['bug', 'grass'], 'm'), ('つりびと', ['water'], 'm'), ('やまおとこ', ['rock', 'ground'], 'm'),
 ('バードウォッチャー', ['flying', 'normal'], 'f'), ('からておう', ['fighting'], 'm'), ('サイキッカー', ['psychic'], 'f'),
 ('オカルトマニア', ['ghost', 'dark'], 'f'), ('エリートトレーナー', [], 'm'), ('ドラゴンつかい', ['dragon'], 'm'),
 ('スキーヤー', ['ice'], 'f'), ('けんきゅういん', ['electric', 'steel'], 'm'), ('バンドマン', ['electric', 'poison'], 'm'),
 ('おじょうさま', ['fairy', 'normal'], 'f'), ('ひのたまボーイ', ['fire'], 'm'), ('ふりょう', ['dark', 'poison'], 'm'),
 ('ガーデナー', ['grass', 'fairy'], 'f'), ('こうざんマン', ['steel', 'rock'], 'm'), ('ふなのり', ['water', 'fighting'], 'm'),
 ('ジョギングガール', ['normal', 'flying'], 'f'), ('たんけんか', ['ground', 'rock', 'bug'], 'm'),
 ('みこさん', ['psychic', 'ghost', 'fairy'], 'f'), ('ダンサー', ['fighting', 'fairy', 'normal'], 'f'),
]
NAMES_M = ['タロウ', 'ケンジ', 'ショウ', 'ヒロ', 'マサト', 'リク', 'カイ', 'ユウト', 'ハヤト', 'ジロウ', 'ダイスケ', 'コウジ', 'トオル', 'ゲン', 'シュン']
NAMES_F = ['サクラ', 'ミキ', 'アヤ', 'ユイ', 'ナナ', 'カナ', 'リサ', 'エミ', 'ハナ', 'モモ', 'アオイ', 'ヒカリ', 'ノゾミ', 'マユ', 'チカ']
LINES = ['めと めが あったら バトルの あいず！', 'ぼくの ファイモンは つよいよ！', 'サイコロの かみさま、たのむ！', 'いちど しょうぶ してみたかったんだ！',
         'ここを とおりたければ わたしを たおしていきなさい！', 'きょうの ラッキーナンバーは 6！', 'まけないぞー！', 'ちょうど たいくつ してたんだ！']
LOSE_LINES = ['うわー まけた！', 'サイコロの めが わるかった…', 'つよいなー きみ！', 'くやしいけど みとめるよ。', 'つぎは まけないからね！']
common = [{'id': f'cls_{i}', 'title': c[0], 'types': c[1], 'gender': c[2]} for i, c in enumerate(CLASSES)]

STAGES = [
 {'id': 1, 'name': 'ミドリノ街道', 'sub': 'はじまりの森を ぬけて', 'theme': 'nature', 'rows': 15,
  'wildTypes': ['grass', 'bug', 'normal', 'flying', 'water', 'electric', 'fairy', 'poison'], 'lv': [2, 11],
  'bosses': [{'kind': 'gym', 'lv': 13}]},
 {'id': 2, 'name': 'ネオンシティ', 'sub': 'ねむらない まちの かげ', 'theme': 'city', 'rows': 15,
  'wildTypes': ['normal', 'electric', 'poison', 'steel', 'psychic', 'fighting', 'dark', 'fire'], 'lv': [13, 24],
  'bosses': [{'kind': 'evilExec', 'lv': 26}]},
 {'id': 3, 'name': 'アマツ古代遺跡', 'sub': 'ねむれる でんせつ', 'theme': 'ruins', 'rows': 14,
  'wildTypes': ['rock', 'ground', 'ghost', 'psychic', 'dragon', 'fire', 'fairy', 'grass'], 'lv': [25, 35],
  'bosses': [{'kind': 'evilExec', 'lv': 36}, {'kind': 'evilBoss', 'lv': 38}, {'kind': 'legend', 'lv': 42}]},
 {'id': 4, 'name': '天空の聖殿', 'sub': 'くらやみ洞窟の さきへ', 'theme': 'cave', 'rows': 12,
  'wildTypes': ['rock', 'ground', 'ice', 'dark', 'dragon', 'steel', 'water', 'ghost'], 'lv': [36, 46],
  'bosses': [{'kind': 'elite', 'lv': 48}, {'kind': 'elite', 'lv': 50}, {'kind': 'elite', 'lv': 52}, {'kind': 'elite', 'lv': 54},
             {'kind': 'champ', 'lv': 56}]},
]

STORY = {
 'professor': 'ツクモはかせ',
 'intro': [
  'やあ、よく きたね！ わたしは ツクモ。ファイトモンスターの けんきゅうを している はかせだ。',
  'この ロクメン地方には ファイトモンスター… りゃくして ファイモン と よばれる いきものが すんでいる。',
  'ファイモンたちは サイコロの めに あわせて わざを くりだす ふしぎな いきものなんだ。',
  'きみは {hero}くん だね。きょうから きみも ファイモントレーナーだ！',
  'さあ、さいしょの パートナーを えらんでくれ！',
 ],
 'afterStarter': [
  '{starter}を えらんだんだね！ いい コンビに なりそうだ！',
  'この さきの ミドリノ街道を ぬけた まちには ジムリーダーが いる。',
  'たびの とちゅうで ファイモンを つかまえるなら ホカクダイスを つかうといい。すこし わけてあげよう！',
  'それと、てもちは 3たいまで。なかまを ふやしたら はいちを くふうするんだよ。',
  'では いってらっしゃい！ きみの ぼうけんが いま はじまる！',
 ],
 'stage': {
  '1': ['はじまりの森を ぬけて ジムの ある まちを めざそう！'],
  '2': ['ネオンシティに ついた。なにやら まちが さわがしい…', 'うわさでは {org}という あやしい だんたいが うごいているらしい。'],
  '3': ['{org}は アマツ古代遺跡で でんせつの ファイモンを めざめさせようと している！', 'いそいで あとを おいかけよう！'],
  '4': ['でんせつの さわぎは おさまった。', 'のこるは ファイモンリーグ… くらやみ洞窟の さきに ある 天空の聖殿だ！', 'してんのうと チャンピオンが まっている！'],
 },
 'legendIntro': ['いせきの おくで {legend}が めを さました！', 'すさまじい ちからが あふれだしている…！ しずめなければ！'],
 'legendWin': ['{legend}は しずかに ねむりについた…', 'いせきに へいわが もどった。'],
 'legendCaught': ['{legend}が なかまに なった！ でんせつの ちからが きみと ともに ある！'],
 'ending': [
  'おめでとう！ {hero}は ロクメン地方の あたらしい チャンピオンに なった！',
  'ともに たたかった ファイモンたちの なまえは でんどういりとして ずかんに きろくされる。',
  '…でも ぼうけんは まだ おわらない。サイコロを ふれば、また あたらしい たびが はじまる！',
 ],
 'gameover': ['めのまえが まっしろに なった…'],
}

BALANCE = {
 'expMult': 1.0, 'moneyMult': 1.0, 'catchMult': 1.0, 'fileusRate': 0.04, 'fileusExp': 1.2,
 'startMoney': 1000, 'startItems': {'dice_basic': 5, 'potion': 3},
 'partyMax': 3, 'missCountWild': 2, 'missCountTrainer': 2, 'missCountBoss': 1,
 'legendHpMult': 3.0, 'postBattleRegen': 0.15, 'damageDiv': 42, 'starterLevel': 6, 'ownStatMult': 1.25, 'legendActions': 2, 'bossHpMult': 1.0, 'critBase': 0.0625,
 'nodeWeights': {'wild': 36, 'trainer': 26, 'shop': 11, 'center': 10, 'event': 12, 'treasure': 5},
}
AUDIO = {'bgm': {k: '' for k in ['title', 'map1', 'map2', 'map3', 'map4', 'battle', 'trainer', 'boss', 'legend', 'champion', 'victory', 'center', 'shop', 'ending', 'gameover']},
         'se': {k: '' for k in ['cursor', 'select', 'cancel', 'hit', 'super', 'weak', 'faint', 'dice', 'diceLand', 'shake', 'catch', 'levelup', 'heal', 'buy', 'miss', 'evolve', 'buff', 'debuff']}}

DATA = {
 'version': 1,
 'title': 'ファイトモンスター',
 'types': [{'id': a, 'name': b, 'color': c} for a, b, c in TYPES],
 'typeChart': CHART,
 'moves': moves,
 'monsters': monsters,
 'items': items,
 'heroes': heroes,
 'gymLeaders': gyms,
 'eliteFour': elites,
 'champions': champs,
 'evilOrgs': evil,
 'trainerClasses': common,
 'trainerNames': {'m': NAMES_M, 'f': NAMES_F},
 'trainerLines': {'intro': LINES, 'lose': LOSE_LINES},
 'stages': STAGES,
 'story': STORY,
 'balance': BALANCE,
 'audio': AUDIO,
}

out = os.path.join(os.path.dirname(__file__), '..', 'data', 'gamedata.js')
with open(out, 'w', encoding='utf-8') as f:
    f.write('// ファイトモンスター ゲームデータ（editor.html で編集できます）\n')
    f.write('window.FM_DATA = ')
    f.write(json.dumps(DATA, ensure_ascii=False, indent=1))
    f.write(';\n')

print('monsters', len(monsters), 'legend', sum(1 for m in monsters if m['legendary']), 'moves', len(moves), 'items', len(items))
print('starters', sum(1 for m in monsters if m.get('starter')))
