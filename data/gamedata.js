// ファイトモンスター ゲームデータ（editor.html で編集できます）
window.FM_DATA = {
 "version": 1,
 "title": "ファイトモンスター",
 "types": [
  {
   "id": "normal",
   "name": "ノーマル",
   "color": "#A8A77A"
  },
  {
   "id": "fire",
   "name": "ほのお",
   "color": "#EE8130"
  },
  {
   "id": "water",
   "name": "みず",
   "color": "#6390F0"
  },
  {
   "id": "grass",
   "name": "くさ",
   "color": "#7AC74C"
  },
  {
   "id": "electric",
   "name": "でんき",
   "color": "#F7D02C"
  },
  {
   "id": "ice",
   "name": "こおり",
   "color": "#96D9D6"
  },
  {
   "id": "fighting",
   "name": "かくとう",
   "color": "#C22E28"
  },
  {
   "id": "poison",
   "name": "どく",
   "color": "#A33EA1"
  },
  {
   "id": "ground",
   "name": "じめん",
   "color": "#E2BF65"
  },
  {
   "id": "flying",
   "name": "ひこう",
   "color": "#A98FF3"
  },
  {
   "id": "psychic",
   "name": "エスパー",
   "color": "#F95587"
  },
  {
   "id": "bug",
   "name": "むし",
   "color": "#A6B91A"
  },
  {
   "id": "rock",
   "name": "いわ",
   "color": "#B6A136"
  },
  {
   "id": "ghost",
   "name": "ゴースト",
   "color": "#735797"
  },
  {
   "id": "dragon",
   "name": "ドラゴン",
   "color": "#6F35FC"
  },
  {
   "id": "dark",
   "name": "あく",
   "color": "#705746"
  },
  {
   "id": "steel",
   "name": "はがね",
   "color": "#B7B7CE"
  },
  {
   "id": "fairy",
   "name": "フェアリー",
   "color": "#D685AD"
  }
 ],
 "typeChart": {
  "normal": {
   "rock": 0.5,
   "ghost": 0,
   "steel": 0.5
  },
  "fire": {
   "fire": 0.5,
   "water": 0.5,
   "grass": 2,
   "ice": 2,
   "bug": 2,
   "rock": 0.5,
   "dragon": 0.5,
   "steel": 2
  },
  "water": {
   "fire": 2,
   "water": 0.5,
   "grass": 0.5,
   "ground": 2,
   "rock": 2,
   "dragon": 0.5
  },
  "electric": {
   "water": 2,
   "electric": 0.5,
   "grass": 0.5,
   "ground": 0,
   "flying": 2,
   "dragon": 0.5
  },
  "grass": {
   "fire": 0.5,
   "water": 2,
   "grass": 0.5,
   "poison": 0.5,
   "ground": 2,
   "flying": 0.5,
   "bug": 0.5,
   "rock": 2,
   "dragon": 0.5,
   "steel": 0.5
  },
  "ice": {
   "fire": 0.5,
   "water": 0.5,
   "grass": 2,
   "ice": 0.5,
   "ground": 2,
   "flying": 2,
   "dragon": 2,
   "steel": 0.5
  },
  "fighting": {
   "normal": 2,
   "ice": 2,
   "poison": 0.5,
   "flying": 0.5,
   "psychic": 0.5,
   "bug": 0.5,
   "rock": 2,
   "ghost": 0,
   "dark": 2,
   "steel": 2,
   "fairy": 0.5
  },
  "poison": {
   "grass": 2,
   "poison": 0.5,
   "ground": 0.5,
   "rock": 0.5,
   "ghost": 0.5,
   "steel": 0,
   "fairy": 2
  },
  "ground": {
   "fire": 2,
   "electric": 2,
   "grass": 0.5,
   "poison": 2,
   "flying": 0,
   "bug": 0.5,
   "rock": 2,
   "steel": 2
  },
  "flying": {
   "electric": 0.5,
   "grass": 2,
   "fighting": 2,
   "bug": 2,
   "rock": 0.5,
   "steel": 0.5
  },
  "psychic": {
   "fighting": 2,
   "poison": 2,
   "psychic": 0.5,
   "dark": 0,
   "steel": 0.5
  },
  "bug": {
   "fire": 0.5,
   "grass": 2,
   "fighting": 0.5,
   "poison": 0.5,
   "flying": 0.5,
   "psychic": 2,
   "ghost": 0.5,
   "dark": 2,
   "steel": 0.5,
   "fairy": 0.5
  },
  "rock": {
   "fire": 2,
   "ice": 2,
   "fighting": 0.5,
   "ground": 0.5,
   "flying": 2,
   "bug": 2,
   "steel": 0.5
  },
  "ghost": {
   "normal": 0,
   "psychic": 2,
   "ghost": 2,
   "dark": 0.5
  },
  "dragon": {
   "dragon": 2,
   "steel": 0.5,
   "fairy": 0
  },
  "dark": {
   "fighting": 0.5,
   "psychic": 2,
   "ghost": 2,
   "dark": 0.5,
   "fairy": 0.5
  },
  "steel": {
   "fire": 0.5,
   "water": 0.5,
   "electric": 0.5,
   "ice": 2,
   "rock": 2,
   "steel": 0.5,
   "fairy": 2
  },
  "fairy": {
   "fire": 0.5,
   "fighting": 2,
   "poison": 0.5,
   "dragon": 2,
   "dark": 2,
   "steel": 0.5
  }
 },
 "moves": [
  {
   "id": "miss",
   "name": "ミス",
   "type": "normal",
   "kind": "miss",
   "power": 0,
   "tier": 0,
   "target": "front",
   "missRisk": 0,
   "desc": "なにも おこらない。スカ。"
  },
  {
   "id": "normal_01",
   "name": "どすこいアタック",
   "type": "normal",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "desc": "正面の相手に威力40の攻撃。",
   "fx": "star"
  },
  {
   "id": "normal_02",
   "name": "れんぞくビンタ",
   "type": "normal",
   "kind": "attack",
   "power": 45,
   "tier": 1,
   "target": "random",
   "missRisk": 0.0,
   "desc": "ランダムな相手に威力45の攻撃。",
   "fx": "star"
  },
  {
   "id": "normal_03",
   "name": "ねらいうち",
   "type": "normal",
   "kind": "attack",
   "power": 50,
   "tier": 2,
   "target": "lowest",
   "missRisk": 0.1,
   "desc": "一番HPが少ない相手に威力50の攻撃。",
   "fx": "star"
  },
  {
   "id": "normal_04",
   "name": "ぐるぐるパンチ",
   "type": "normal",
   "kind": "attack",
   "power": 60,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "desc": "正面の相手に威力60の攻撃。",
   "fx": "punch"
  },
  {
   "id": "normal_05",
   "name": "ちからいっぱい",
   "type": "normal",
   "kind": "attack",
   "power": 75,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "desc": "正面の相手に威力75の攻撃。",
   "fx": "star"
  },
  {
   "id": "normal_06",
   "name": "メガトンボディ",
   "type": "normal",
   "kind": "attack",
   "power": 90,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.3
   },
   "desc": "正面の相手に威力90の攻撃。30%ですばやさを下げる。",
   "fx": "star"
  },
  {
   "id": "normal_07",
   "name": "ぜんりょくダッシュ",
   "type": "normal",
   "kind": "attack",
   "power": 120,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "recoil": 0.25,
   "desc": "正面の相手に威力120の攻撃。与えたダメージの25%を受ける。",
   "fx": "star"
  },
  {
   "id": "normal_08",
   "name": "きあいをためる",
   "type": "normal",
   "kind": "buff",
   "power": 0,
   "tier": 1,
   "target": "self",
   "missRisk": 0.0,
   "stats": {
    "atk": 1
   },
   "desc": "自分のこうげきを1段階上げる。",
   "fx": "buff"
  },
  {
   "id": "normal_09",
   "name": "まもりのかまえ",
   "type": "normal",
   "kind": "buff",
   "power": 0,
   "tier": 2,
   "target": "allies",
   "missRisk": 0.1,
   "stats": {
    "def": 1
   },
   "desc": "味方全員のぼうぎょを1段階上げる。",
   "fx": "buff"
  },
  {
   "id": "normal_10",
   "name": "ひとやすみ",
   "type": "normal",
   "kind": "heal",
   "power": 0,
   "tier": 3,
   "target": "self",
   "missRisk": 0.3,
   "pct": 0.45,
   "desc": "自分のHPを45%回復する。",
   "fx": "heal"
  },
  {
   "id": "fire_01",
   "name": "ひのこだま",
   "type": "fire",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "status": "burn",
   "chance": 0.1,
   "desc": "正面の相手に威力40の攻撃。10%でやけどにする。",
   "fx": "fireball"
  },
  {
   "id": "fire_02",
   "name": "ほのおのツメ",
   "type": "fire",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "status": "burn",
   "chance": 0.1,
   "desc": "正面の相手に威力55の攻撃。10%でやけどにする。",
   "fx": "claw"
  },
  {
   "id": "fire_03",
   "name": "ねっぷうブレス",
   "type": "fire",
   "kind": "attack",
   "power": 50,
   "tier": 2,
   "target": "all",
   "missRisk": 0.1,
   "desc": "相手全体に威力50の攻撃。",
   "fx": "flame"
  },
  {
   "id": "fire_04",
   "name": "フレイムラッシュ",
   "type": "fire",
   "kind": "attack",
   "power": 75,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "status": "burn",
   "chance": 0.15,
   "desc": "正面の相手に威力75の攻撃。15%でやけどにする。",
   "fx": "fireball"
  },
  {
   "id": "fire_05",
   "name": "ばくねつだん",
   "type": "fire",
   "kind": "attack",
   "power": 90,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "status": "burn",
   "chance": 0.2,
   "desc": "正面の相手に威力90の攻撃。20%でやけどにする。",
   "fx": "blast"
  },
  {
   "id": "fire_06",
   "name": "ヒートウェーブ",
   "type": "fire",
   "kind": "attack",
   "power": 75,
   "tier": 4,
   "target": "all",
   "missRisk": 0.55,
   "status": "burn",
   "chance": 0.1,
   "desc": "相手全体に威力75の攻撃。10%でやけどにする。",
   "fx": "flame"
  },
  {
   "id": "fire_07",
   "name": "メテオフレア",
   "type": "fire",
   "kind": "attack",
   "power": 120,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "recoil": 0.25,
   "desc": "正面の相手に威力120の攻撃。与えたダメージの25%を受ける。",
   "fx": "blast"
  },
  {
   "id": "fire_08",
   "name": "あつくなる",
   "type": "fire",
   "kind": "buff",
   "power": 0,
   "tier": 3,
   "target": "self",
   "missRisk": 0.3,
   "stats": {
    "atk": 2
   },
   "desc": "自分のこうげきを2段階上げる。",
   "fx": "buff"
  },
  {
   "id": "fire_09",
   "name": "あおいひだま",
   "type": "fire",
   "kind": "inflict",
   "power": 0,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "status": "burn",
   "chance": 0.85,
   "desc": "正面の相手を85%の確率でやけどにする。",
   "fx": "status"
  },
  {
   "id": "water_01",
   "name": "みずしぶき",
   "type": "water",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "desc": "正面の相手に威力40の攻撃。",
   "fx": "bubble"
  },
  {
   "id": "water_02",
   "name": "アクアカッター",
   "type": "water",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "crit": true,
   "desc": "正面の相手に威力55の攻撃。急所に当たりやすい。",
   "fx": "slash"
  },
  {
   "id": "water_03",
   "name": "うずしお",
   "type": "water",
   "kind": "attack",
   "power": 50,
   "tier": 3,
   "target": "all",
   "missRisk": 0.3,
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "desc": "相手全体に威力50の攻撃。20%ですばやさを下げる。",
   "fx": "wave"
  },
  {
   "id": "water_04",
   "name": "ハイドロブラスト",
   "type": "water",
   "kind": "attack",
   "power": 90,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "desc": "正面の相手に威力90の攻撃。",
   "fx": "blast"
  },
  {
   "id": "water_05",
   "name": "しおふきアタック",
   "type": "water",
   "kind": "attack",
   "power": 70,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "desc": "正面の相手に威力70の攻撃。",
   "fx": "bubble"
  },
  {
   "id": "water_06",
   "name": "タイダルウェーブ",
   "type": "water",
   "kind": "attack",
   "power": 85,
   "tier": 5,
   "target": "all",
   "missRisk": 0.8,
   "desc": "相手全体に威力85の攻撃。",
   "fx": "wave"
  },
  {
   "id": "water_07",
   "name": "しずくのいやし",
   "type": "water",
   "kind": "heal",
   "power": 0,
   "tier": 3,
   "target": "allies",
   "missRisk": 0.3,
   "pct": 0.25,
   "desc": "味方全員のHPを25%回復する。",
   "fx": "heal"
  },
  {
   "id": "water_08",
   "name": "アワのまく",
   "type": "water",
   "kind": "debuff",
   "power": 0,
   "tier": 2,
   "target": "all",
   "missRisk": 0.1,
   "stats": {
    "spd": -1
   },
   "desc": "相手全員のすばやさを1段階下げる。",
   "fx": "debuff"
  },
  {
   "id": "grass_01",
   "name": "このはスラッシュ",
   "type": "grass",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "crit": true,
   "desc": "正面の相手に威力40の攻撃。急所に当たりやすい。",
   "fx": "slash"
  },
  {
   "id": "grass_02",
   "name": "すいとりのは",
   "type": "grass",
   "kind": "attack",
   "power": 45,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "drain": 0.5,
   "desc": "正面の相手に威力45の攻撃。与えたダメージの50%回復。",
   "fx": "drain"
  },
  {
   "id": "grass_03",
   "name": "いばらのムチ",
   "type": "grass",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "desc": "正面の相手に威力55の攻撃。",
   "fx": "leaf"
  },
  {
   "id": "grass_04",
   "name": "はなふぶき",
   "type": "grass",
   "kind": "attack",
   "power": 60,
   "tier": 3,
   "target": "all",
   "missRisk": 0.3,
   "desc": "相手全体に威力60の攻撃。",
   "fx": "petal"
  },
  {
   "id": "grass_05",
   "name": "いのちのね",
   "type": "grass",
   "kind": "attack",
   "power": 75,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "drain": 0.5,
   "desc": "正面の相手に威力75の攻撃。与えたダメージの50%回復。",
   "fx": "drain"
  },
  {
   "id": "grass_06",
   "name": "じゅかいのいかり",
   "type": "grass",
   "kind": "attack",
   "power": 90,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "desc": "正面の相手に威力90の攻撃。",
   "fx": "leaf"
  },
  {
   "id": "grass_07",
   "name": "ソーラーキャノン",
   "type": "grass",
   "kind": "attack",
   "power": 115,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "desc": "正面の相手に威力115の攻撃。",
   "fx": "beam"
  },
  {
   "id": "grass_08",
   "name": "おおきなきのみ",
   "type": "grass",
   "kind": "heal",
   "power": 0,
   "tier": 3,
   "target": "self",
   "missRisk": 0.3,
   "pct": 0.5,
   "desc": "自分のHPを50%回復する。",
   "fx": "heal"
  },
  {
   "id": "grass_09",
   "name": "ねむりのかふん",
   "type": "grass",
   "kind": "inflict",
   "power": 0,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "status": "sleep",
   "chance": 0.75,
   "desc": "正面の相手を75%の確率でねむりにする。",
   "fx": "status"
  },
  {
   "id": "electric_01",
   "name": "ピリッとタッチ",
   "type": "electric",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "status": "paralyze",
   "chance": 0.1,
   "desc": "正面の相手に威力40の攻撃。10%でまひにする。",
   "fx": "spark"
  },
  {
   "id": "electric_02",
   "name": "スパークボール",
   "type": "electric",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "desc": "正面の相手に威力55の攻撃。",
   "fx": "spark"
  },
  {
   "id": "electric_03",
   "name": "でんげきウェーブ",
   "type": "electric",
   "kind": "attack",
   "power": 55,
   "tier": 3,
   "target": "all",
   "missRisk": 0.3,
   "status": "paralyze",
   "chance": 0.1,
   "desc": "相手全体に威力55の攻撃。10%でまひにする。",
   "fx": "thunder"
  },
  {
   "id": "electric_04",
   "name": "いなずまキック",
   "type": "electric",
   "kind": "attack",
   "power": 70,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "status": "paralyze",
   "chance": 0.1,
   "desc": "正面の相手に威力70の攻撃。10%でまひにする。",
   "fx": "kick"
  },
  {
   "id": "electric_05",
   "name": "ライトニングボルト",
   "type": "electric",
   "kind": "attack",
   "power": 90,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "status": "paralyze",
   "chance": 0.1,
   "desc": "正面の相手に威力90の攻撃。10%でまひにする。",
   "fx": "beam"
  },
  {
   "id": "electric_06",
   "name": "ギガボルテージ",
   "type": "electric",
   "kind": "attack",
   "power": 120,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "recoil": 0.25,
   "desc": "正面の相手に威力120の攻撃。与えたダメージの25%を受ける。",
   "fx": "spark"
  },
  {
   "id": "electric_07",
   "name": "じゅうでん",
   "type": "electric",
   "kind": "buff",
   "power": 0,
   "tier": 3,
   "target": "self",
   "missRisk": 0.3,
   "stats": {
    "atk": 1,
    "spd": 1
   },
   "desc": "自分のこうげきを1段階・すばやさを1段階上げる。",
   "fx": "buff"
  },
  {
   "id": "electric_08",
   "name": "まひのひかり",
   "type": "electric",
   "kind": "inflict",
   "power": 0,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "status": "paralyze",
   "chance": 0.9,
   "desc": "正面の相手を90%の確率でまひにする。",
   "fx": "status"
  },
  {
   "id": "ice_01",
   "name": "つららパンチ",
   "type": "ice",
   "kind": "attack",
   "power": 45,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "desc": "正面の相手に威力45の攻撃。",
   "fx": "punch"
  },
  {
   "id": "ice_02",
   "name": "フロストブレス",
   "type": "ice",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "status": "freeze",
   "chance": 0.1,
   "desc": "正面の相手に威力55の攻撃。10%でこおりにする。",
   "fx": "ice"
  },
  {
   "id": "ice_03",
   "name": "ダイヤモンドダスト",
   "type": "ice",
   "kind": "attack",
   "power": 55,
   "tier": 3,
   "target": "all",
   "missRisk": 0.3,
   "status": "freeze",
   "chance": 0.1,
   "desc": "相手全体に威力55の攻撃。10%でこおりにする。",
   "fx": "snow"
  },
  {
   "id": "ice_04",
   "name": "こおりのやいば",
   "type": "ice",
   "kind": "attack",
   "power": 70,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "crit": true,
   "desc": "正面の相手に威力70の攻撃。急所に当たりやすい。",
   "fx": "slash"
  },
  {
   "id": "ice_05",
   "name": "アイスバーグ",
   "type": "ice",
   "kind": "attack",
   "power": 90,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "status": "freeze",
   "chance": 0.1,
   "desc": "正面の相手に威力90の攻撃。10%でこおりにする。",
   "fx": "ice"
  },
  {
   "id": "ice_06",
   "name": "コキュートス",
   "type": "ice",
   "kind": "attack",
   "power": 115,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "status": "freeze",
   "chance": 0.2,
   "desc": "正面の相手に威力115の攻撃。20%でこおりにする。",
   "fx": "ice"
  },
  {
   "id": "ice_07",
   "name": "ゆきげしょう",
   "type": "ice",
   "kind": "buff",
   "power": 0,
   "tier": 2,
   "target": "self",
   "missRisk": 0.1,
   "stats": {
    "def": 2
   },
   "desc": "自分のぼうぎょを2段階上げる。",
   "fx": "buff"
  },
  {
   "id": "ice_08",
   "name": "こおりつくいき",
   "type": "ice",
   "kind": "debuff",
   "power": 0,
   "tier": 2,
   "target": "all",
   "missRisk": 0.1,
   "stats": {
    "spd": -1
   },
   "desc": "相手全員のすばやさを1段階下げる。",
   "fx": "debuff"
  },
  {
   "id": "fighting_01",
   "name": "パンチラッシュ",
   "type": "fighting",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "desc": "正面の相手に威力40の攻撃。",
   "fx": "punch"
  },
  {
   "id": "fighting_02",
   "name": "すねげり",
   "type": "fighting",
   "kind": "attack",
   "power": 45,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.3
   },
   "desc": "正面の相手に威力45の攻撃。30%ですばやさを下げる。",
   "fx": "kick"
  },
  {
   "id": "fighting_03",
   "name": "せいけんづき",
   "type": "fighting",
   "kind": "attack",
   "power": 60,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "desc": "正面の相手に威力60の攻撃。",
   "fx": "punch"
  },
  {
   "id": "fighting_04",
   "name": "まわしげり",
   "type": "fighting",
   "kind": "attack",
   "power": 75,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "crit": true,
   "desc": "正面の相手に威力75の攻撃。急所に当たりやすい。",
   "fx": "kick"
  },
  {
   "id": "fighting_05",
   "name": "はどうしょうてい",
   "type": "fighting",
   "kind": "attack",
   "power": 90,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "desc": "正面の相手に威力90の攻撃。",
   "fx": "punch"
  },
  {
   "id": "fighting_06",
   "name": "れっぷうれんげき",
   "type": "fighting",
   "kind": "attack",
   "power": 70,
   "tier": 4,
   "target": "all",
   "missRisk": 0.55,
   "desc": "相手全体に威力70の攻撃。",
   "fx": "punch"
  },
  {
   "id": "fighting_07",
   "name": "ちょうひっさつパンチ",
   "type": "fighting",
   "kind": "attack",
   "power": 125,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "recoil": 0.3,
   "desc": "正面の相手に威力125の攻撃。与えたダメージの30%を受ける。",
   "fx": "punch"
  },
  {
   "id": "fighting_08",
   "name": "きたえる",
   "type": "fighting",
   "kind": "buff",
   "power": 0,
   "tier": 2,
   "target": "self",
   "missRisk": 0.1,
   "stats": {
    "atk": 1,
    "def": 1
   },
   "desc": "自分のこうげきを1段階・ぼうぎょを1段階上げる。",
   "fx": "buff"
  },
  {
   "id": "poison_01",
   "name": "どくのトゲ",
   "type": "poison",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "status": "poison",
   "chance": 0.3,
   "desc": "正面の相手に威力40の攻撃。30%でどくにする。",
   "fx": "sludge"
  },
  {
   "id": "poison_02",
   "name": "ヘドロだま",
   "type": "poison",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "status": "poison",
   "chance": 0.2,
   "desc": "正面の相手に威力55の攻撃。20%でどくにする。",
   "fx": "sludge"
  },
  {
   "id": "poison_03",
   "name": "どくガスばくはつ",
   "type": "poison",
   "kind": "attack",
   "power": 50,
   "tier": 3,
   "target": "all",
   "missRisk": 0.3,
   "status": "poison",
   "chance": 0.2,
   "desc": "相手全体に威力50の攻撃。20%でどくにする。",
   "fx": "blast"
  },
  {
   "id": "poison_04",
   "name": "ポイズンファング",
   "type": "poison",
   "kind": "attack",
   "power": 80,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "status": "poison",
   "chance": 0.3,
   "desc": "正面の相手に威力80の攻撃。30%でどくにする。",
   "fx": "bite"
  },
  {
   "id": "poison_05",
   "name": "ヘドロのうみ",
   "type": "poison",
   "kind": "attack",
   "power": 85,
   "tier": 5,
   "target": "all",
   "missRisk": 0.8,
   "status": "poison",
   "chance": 0.3,
   "desc": "相手全体に威力85の攻撃。30%でどくにする。",
   "fx": "poison"
  },
  {
   "id": "poison_06",
   "name": "もうどくのきり",
   "type": "poison",
   "kind": "inflict",
   "power": 0,
   "tier": 3,
   "target": "all",
   "missRisk": 0.3,
   "status": "poison",
   "chance": 0.6,
   "desc": "相手全員を60%の確率でどくにする。",
   "fx": "status"
  },
  {
   "id": "poison_07",
   "name": "とけるからだ",
   "type": "poison",
   "kind": "buff",
   "power": 0,
   "tier": 2,
   "target": "self",
   "missRisk": 0.1,
   "stats": {
    "def": 2
   },
   "desc": "自分のぼうぎょを2段階上げる。",
   "fx": "buff"
  },
  {
   "id": "ground_01",
   "name": "どろだんご",
   "type": "ground",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "desc": "正面の相手に威力40の攻撃。20%ですばやさを下げる。",
   "fx": "mud"
  },
  {
   "id": "ground_02",
   "name": "じわれパンチ",
   "type": "ground",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "desc": "正面の相手に威力55の攻撃。",
   "fx": "punch"
  },
  {
   "id": "ground_03",
   "name": "サンドストーム",
   "type": "ground",
   "kind": "attack",
   "power": 55,
   "tier": 3,
   "target": "all",
   "missRisk": 0.3,
   "desc": "相手全体に威力55の攻撃。",
   "fx": "quake"
  },
  {
   "id": "ground_04",
   "name": "ホネブーメラン",
   "type": "ground",
   "kind": "attack",
   "power": 70,
   "tier": 3,
   "target": "random",
   "missRisk": 0.3,
   "desc": "ランダムな相手に威力70の攻撃。",
   "fx": "mud"
  },
  {
   "id": "ground_05",
   "name": "グランドクラッシュ",
   "type": "ground",
   "kind": "attack",
   "power": 90,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "desc": "正面の相手に威力90の攻撃。",
   "fx": "blast"
  },
  {
   "id": "ground_06",
   "name": "だいちのいかり",
   "type": "ground",
   "kind": "attack",
   "power": 95,
   "tier": 5,
   "target": "all",
   "missRisk": 0.8,
   "desc": "相手全体に威力95の攻撃。",
   "fx": "quake"
  },
  {
   "id": "ground_07",
   "name": "すなのよろい",
   "type": "ground",
   "kind": "buff",
   "power": 0,
   "tier": 2,
   "target": "self",
   "missRisk": 0.1,
   "stats": {
    "def": 2
   },
   "desc": "自分のぼうぎょを2段階上げる。",
   "fx": "buff"
  },
  {
   "id": "flying_01",
   "name": "かぜきり",
   "type": "flying",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "desc": "正面の相手に威力40の攻撃。",
   "fx": "wind"
  },
  {
   "id": "flying_02",
   "name": "そよかぜカッター",
   "type": "flying",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "crit": true,
   "desc": "正面の相手に威力55の攻撃。急所に当たりやすい。",
   "fx": "slash"
  },
  {
   "id": "flying_03",
   "name": "ハンターダイブ",
   "type": "flying",
   "kind": "attack",
   "power": 65,
   "tier": 3,
   "target": "lowest",
   "missRisk": 0.3,
   "desc": "一番HPが少ない相手に威力65の攻撃。",
   "fx": "wind"
  },
  {
   "id": "flying_04",
   "name": "きゅうこうか",
   "type": "flying",
   "kind": "attack",
   "power": 75,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "desc": "正面の相手に威力75の攻撃。",
   "fx": "wind"
  },
  {
   "id": "flying_05",
   "name": "スカイダイブ",
   "type": "flying",
   "kind": "attack",
   "power": 90,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "desc": "正面の相手に威力90の攻撃。",
   "fx": "wind"
  },
  {
   "id": "flying_06",
   "name": "ストームブレイカー",
   "type": "flying",
   "kind": "attack",
   "power": 90,
   "tier": 5,
   "target": "all",
   "missRisk": 0.8,
   "desc": "相手全体に威力90の攻撃。",
   "fx": "storm"
  },
  {
   "id": "flying_07",
   "name": "かぜにのる",
   "type": "flying",
   "kind": "buff",
   "power": 0,
   "tier": 2,
   "target": "allies",
   "missRisk": 0.1,
   "stats": {
    "spd": 1
   },
   "desc": "味方全員のすばやさを1段階上げる。",
   "fx": "buff"
  },
  {
   "id": "psychic_01",
   "name": "サイコタッチ",
   "type": "psychic",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "desc": "正面の相手に威力40の攻撃。",
   "fx": "psy"
  },
  {
   "id": "psychic_02",
   "name": "マインドショット",
   "type": "psychic",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "desc": "正面の相手に威力55の攻撃。",
   "fx": "psy"
  },
  {
   "id": "psychic_03",
   "name": "ミラクルビーム",
   "type": "psychic",
   "kind": "attack",
   "power": 75,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "targetDebuff": {
    "stat": "def",
    "n": -1,
    "chance": 0.2
   },
   "desc": "正面の相手に威力75の攻撃。20%でぼうぎょを下げる。",
   "fx": "beam"
  },
  {
   "id": "psychic_04",
   "name": "ねんどうウェーブ",
   "type": "psychic",
   "kind": "attack",
   "power": 60,
   "tier": 3,
   "target": "all",
   "missRisk": 0.3,
   "desc": "相手全体に威力60の攻撃。",
   "fx": "psy"
  },
  {
   "id": "psychic_05",
   "name": "サイコバースト",
   "type": "psychic",
   "kind": "attack",
   "power": 90,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "desc": "正面の相手に威力90の攻撃。",
   "fx": "blast"
  },
  {
   "id": "psychic_06",
   "name": "オーバーマインド",
   "type": "psychic",
   "kind": "attack",
   "power": 120,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "desc": "正面の相手に威力120の攻撃。",
   "fx": "psy"
  },
  {
   "id": "psychic_07",
   "name": "せいしんとういつ",
   "type": "psychic",
   "kind": "buff",
   "power": 0,
   "tier": 2,
   "target": "self",
   "missRisk": 0.1,
   "stats": {
    "atk": 1,
    "spd": 1
   },
   "desc": "自分のこうげきを1段階・すばやさを1段階上げる。",
   "fx": "buff"
  },
  {
   "id": "psychic_08",
   "name": "ねむりのじゅもん",
   "type": "psychic",
   "kind": "inflict",
   "power": 0,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "status": "sleep",
   "chance": 0.7,
   "desc": "正面の相手を70%の確率でねむりにする。",
   "fx": "status"
  },
  {
   "id": "bug_01",
   "name": "むしのかみつき",
   "type": "bug",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "desc": "正面の相手に威力40の攻撃。",
   "fx": "bite"
  },
  {
   "id": "bug_02",
   "name": "はさみぎり",
   "type": "bug",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "crit": true,
   "desc": "正面の相手に威力55の攻撃。急所に当たりやすい。",
   "fx": "slash"
  },
  {
   "id": "bug_03",
   "name": "はねのざわめき",
   "type": "bug",
   "kind": "attack",
   "power": 55,
   "tier": 3,
   "target": "all",
   "missRisk": 0.3,
   "desc": "相手全体に威力55の攻撃。",
   "fx": "swarm"
  },
  {
   "id": "bug_04",
   "name": "どくばりダーツ",
   "type": "bug",
   "kind": "attack",
   "power": 65,
   "tier": 3,
   "target": "random",
   "missRisk": 0.3,
   "status": "poison",
   "chance": 0.2,
   "desc": "ランダムな相手に威力65の攻撃。20%でどくにする。",
   "fx": "sting"
  },
  {
   "id": "bug_05",
   "name": "ギガホーン",
   "type": "bug",
   "kind": "attack",
   "power": 90,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "desc": "正面の相手に威力90の攻撃。",
   "fx": "sting"
  },
  {
   "id": "bug_06",
   "name": "むれのいかり",
   "type": "bug",
   "kind": "attack",
   "power": 110,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "desc": "正面の相手に威力110の攻撃。",
   "fx": "sting"
  },
  {
   "id": "bug_07",
   "name": "いとまき",
   "type": "bug",
   "kind": "debuff",
   "power": 0,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "stats": {
    "spd": -2
   },
   "desc": "正面の相手のすばやさを2段階下げる。",
   "fx": "debuff"
  },
  {
   "id": "bug_08",
   "name": "さなぎのから",
   "type": "bug",
   "kind": "buff",
   "power": 0,
   "tier": 2,
   "target": "self",
   "missRisk": 0.1,
   "stats": {
    "def": 2
   },
   "desc": "自分のぼうぎょを2段階上げる。",
   "fx": "buff"
  },
  {
   "id": "rock_01",
   "name": "いしころなげ",
   "type": "rock",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "random",
   "missRisk": 0.0,
   "desc": "ランダムな相手に威力40の攻撃。",
   "fx": "rock"
  },
  {
   "id": "rock_02",
   "name": "がんせきおとし",
   "type": "rock",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "desc": "正面の相手に威力55の攻撃。",
   "fx": "rock"
  },
  {
   "id": "rock_03",
   "name": "がけくずれ",
   "type": "rock",
   "kind": "attack",
   "power": 60,
   "tier": 3,
   "target": "all",
   "missRisk": 0.3,
   "desc": "相手全体に威力60の攻撃。",
   "fx": "rockfall"
  },
  {
   "id": "rock_04",
   "name": "とがりいわ",
   "type": "rock",
   "kind": "attack",
   "power": 90,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "crit": true,
   "desc": "正面の相手に威力90の攻撃。急所に当たりやすい。",
   "fx": "rock"
  },
  {
   "id": "rock_05",
   "name": "ころがりタックル",
   "type": "rock",
   "kind": "attack",
   "power": 70,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "desc": "正面の相手に威力70の攻撃。",
   "fx": "rock"
  },
  {
   "id": "rock_06",
   "name": "メテオインパクト",
   "type": "rock",
   "kind": "attack",
   "power": 120,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "recoil": 0.25,
   "desc": "正面の相手に威力120の攻撃。与えたダメージの25%を受ける。",
   "fx": "blast"
  },
  {
   "id": "rock_07",
   "name": "いわのよろい",
   "type": "rock",
   "kind": "buff",
   "power": 0,
   "tier": 2,
   "target": "self",
   "missRisk": 0.1,
   "stats": {
    "def": 2
   },
   "desc": "自分のぼうぎょを2段階上げる。",
   "fx": "buff"
  },
  {
   "id": "ghost_01",
   "name": "ひやっとタッチ",
   "type": "ghost",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "desc": "正面の相手に威力40の攻撃。",
   "fx": "shadow"
  },
  {
   "id": "ghost_02",
   "name": "ゆうれいだま",
   "type": "ghost",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "desc": "正面の相手に威力55の攻撃。",
   "fx": "shadow"
  },
  {
   "id": "ghost_03",
   "name": "のろいのうた",
   "type": "ghost",
   "kind": "attack",
   "power": 55,
   "tier": 3,
   "target": "all",
   "missRisk": 0.3,
   "desc": "相手全体に威力55の攻撃。",
   "fx": "shadow"
  },
  {
   "id": "ghost_04",
   "name": "うしろからドン",
   "type": "ghost",
   "kind": "attack",
   "power": 70,
   "tier": 3,
   "target": "lowest",
   "missRisk": 0.3,
   "desc": "一番HPが少ない相手に威力70の攻撃。",
   "fx": "shadow"
  },
  {
   "id": "ghost_05",
   "name": "シャドーブラスト",
   "type": "ghost",
   "kind": "attack",
   "power": 90,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "desc": "正面の相手に威力90の攻撃。",
   "fx": "blast"
  },
  {
   "id": "ghost_06",
   "name": "ナイトメアゲート",
   "type": "ghost",
   "kind": "attack",
   "power": 115,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "desc": "正面の相手に威力115の攻撃。",
   "fx": "shadow"
  },
  {
   "id": "ghost_07",
   "name": "ふきつなひかり",
   "type": "ghost",
   "kind": "debuff",
   "power": 0,
   "tier": 2,
   "target": "all",
   "missRisk": 0.1,
   "stats": {
    "atk": -1
   },
   "desc": "相手全員のこうげきを1段階下げる。",
   "fx": "debuff"
  },
  {
   "id": "ghost_08",
   "name": "あおいおにび",
   "type": "ghost",
   "kind": "inflict",
   "power": 0,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "status": "burn",
   "chance": 0.85,
   "desc": "正面の相手を85%の確率でやけどにする。",
   "fx": "status"
  },
  {
   "id": "dragon_01",
   "name": "ちびりゅうパンチ",
   "type": "dragon",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "desc": "正面の相手に威力40の攻撃。",
   "fx": "punch"
  },
  {
   "id": "dragon_02",
   "name": "りゅうのツメあと",
   "type": "dragon",
   "kind": "attack",
   "power": 60,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "desc": "正面の相手に威力60の攻撃。",
   "fx": "claw"
  },
  {
   "id": "dragon_03",
   "name": "りゅうびのいちげき",
   "type": "dragon",
   "kind": "attack",
   "power": 75,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "desc": "正面の相手に威力75の攻撃。",
   "fx": "slash"
  },
  {
   "id": "dragon_04",
   "name": "りゅうのほうこう",
   "type": "dragon",
   "kind": "attack",
   "power": 75,
   "tier": 4,
   "target": "all",
   "missRisk": 0.55,
   "desc": "相手全体に威力75の攻撃。",
   "fx": "dragon"
  },
  {
   "id": "dragon_05",
   "name": "ドラゴンダイブ",
   "type": "dragon",
   "kind": "attack",
   "power": 95,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "desc": "正面の相手に威力95の攻撃。",
   "fx": "dragon"
  },
  {
   "id": "dragon_06",
   "name": "ドラゴンフィナーレ",
   "type": "dragon",
   "kind": "attack",
   "power": 125,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "recoil": 0.3,
   "desc": "正面の相手に威力125の攻撃。与えたダメージの30%を受ける。",
   "fx": "blast"
  },
  {
   "id": "dragon_07",
   "name": "りゅうのいかく",
   "type": "dragon",
   "kind": "buff",
   "power": 0,
   "tier": 3,
   "target": "self",
   "missRisk": 0.3,
   "stats": {
    "atk": 1,
    "spd": 1
   },
   "desc": "自分のこうげきを1段階・すばやさを1段階上げる。",
   "fx": "buff"
  },
  {
   "id": "dark_01",
   "name": "こっそりキック",
   "type": "dark",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "desc": "正面の相手に威力40の攻撃。",
   "fx": "kick"
  },
  {
   "id": "dark_02",
   "name": "ダークファング",
   "type": "dark",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "crit": true,
   "desc": "正面の相手に威力55の攻撃。急所に当たりやすい。",
   "fx": "bite"
  },
  {
   "id": "dark_03",
   "name": "とどめのいちげき",
   "type": "dark",
   "kind": "attack",
   "power": 70,
   "tier": 3,
   "target": "lowest",
   "missRisk": 0.3,
   "desc": "一番HPが少ない相手に威力70の攻撃。",
   "fx": "slash"
  },
  {
   "id": "dark_04",
   "name": "やみのひっかき",
   "type": "dark",
   "kind": "attack",
   "power": 70,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "desc": "正面の相手に威力70の攻撃。",
   "fx": "claw"
  },
  {
   "id": "dark_05",
   "name": "ブラックホール",
   "type": "dark",
   "kind": "attack",
   "power": 80,
   "tier": 4,
   "target": "all",
   "missRisk": 0.55,
   "desc": "相手全体に威力80の攻撃。",
   "fx": "dark"
  },
  {
   "id": "dark_06",
   "name": "ダークネスエンド",
   "type": "dark",
   "kind": "attack",
   "power": 120,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "desc": "正面の相手に威力120の攻撃。",
   "fx": "blast"
  },
  {
   "id": "dark_07",
   "name": "おどしもんく",
   "type": "dark",
   "kind": "debuff",
   "power": 0,
   "tier": 1,
   "target": "all",
   "missRisk": 0.0,
   "stats": {
    "def": -1
   },
   "desc": "相手全員のぼうぎょを1段階下げる。",
   "fx": "debuff"
  },
  {
   "id": "dark_08",
   "name": "あくだくみ",
   "type": "dark",
   "kind": "buff",
   "power": 0,
   "tier": 3,
   "target": "self",
   "missRisk": 0.3,
   "stats": {
    "atk": 2
   },
   "desc": "自分のこうげきを2段階上げる。",
   "fx": "buff"
  },
  {
   "id": "steel_01",
   "name": "てつのこぶし",
   "type": "steel",
   "kind": "attack",
   "power": 45,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "desc": "正面の相手に威力45の攻撃。",
   "fx": "punch"
  },
  {
   "id": "steel_02",
   "name": "はがねのツメ",
   "type": "steel",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "desc": "正面の相手に威力55の攻撃。",
   "fx": "claw"
  },
  {
   "id": "steel_03",
   "name": "てっこうスピン",
   "type": "steel",
   "kind": "attack",
   "power": 55,
   "tier": 3,
   "target": "all",
   "missRisk": 0.3,
   "desc": "相手全体に威力55の攻撃。",
   "fx": "metal"
  },
  {
   "id": "steel_04",
   "name": "ギアブレード",
   "type": "steel",
   "kind": "attack",
   "power": 75,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "crit": true,
   "desc": "正面の相手に威力75の攻撃。急所に当たりやすい。",
   "fx": "slash"
  },
  {
   "id": "steel_05",
   "name": "メタルキャノン",
   "type": "steel",
   "kind": "attack",
   "power": 90,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "targetDebuff": {
    "stat": "def",
    "n": -1,
    "chance": 0.2
   },
   "desc": "正面の相手に威力90の攻撃。20%でぼうぎょを下げる。",
   "fx": "beam"
  },
  {
   "id": "steel_06",
   "name": "ギガントプレス",
   "type": "steel",
   "kind": "attack",
   "power": 120,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "desc": "正面の相手に威力120の攻撃。",
   "fx": "blast"
  },
  {
   "id": "steel_07",
   "name": "てっぺきのかまえ",
   "type": "steel",
   "kind": "buff",
   "power": 0,
   "tier": 3,
   "target": "allies",
   "missRisk": 0.3,
   "stats": {
    "def": 1
   },
   "desc": "味方全員のぼうぎょを1段階上げる。",
   "fx": "buff"
  },
  {
   "id": "fairy_01",
   "name": "キラキラタッチ",
   "type": "fairy",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "desc": "正面の相手に威力40の攻撃。",
   "fx": "sparkle"
  },
  {
   "id": "fairy_02",
   "name": "ほしくずシャワー",
   "type": "fairy",
   "kind": "attack",
   "power": 45,
   "tier": 2,
   "target": "all",
   "missRisk": 0.1,
   "desc": "相手全体に威力45の攻撃。",
   "fx": "sparkle"
  },
  {
   "id": "fairy_03",
   "name": "マジカルリボン",
   "type": "fairy",
   "kind": "attack",
   "power": 65,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "targetDebuff": {
    "stat": "atk",
    "n": -1,
    "chance": 0.3
   },
   "desc": "正面の相手に威力65の攻撃。30%でこうげきを下げる。",
   "fx": "sparkle"
  },
  {
   "id": "fairy_04",
   "name": "ムーンライトビーム",
   "type": "fairy",
   "kind": "attack",
   "power": 90,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "desc": "正面の相手に威力90の攻撃。",
   "fx": "beam"
  },
  {
   "id": "fairy_05",
   "name": "ドリームフラッシュ",
   "type": "fairy",
   "kind": "attack",
   "power": 120,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "desc": "正面の相手に威力120の攻撃。",
   "fx": "beam"
  },
  {
   "id": "fairy_06",
   "name": "いやしのうた",
   "type": "fairy",
   "kind": "heal",
   "power": 0,
   "tier": 3,
   "target": "allies",
   "missRisk": 0.3,
   "pct": 0.3,
   "desc": "味方全員のHPを30%回復する。",
   "fx": "heal"
  },
  {
   "id": "fairy_07",
   "name": "あまえるこえ",
   "type": "fairy",
   "kind": "debuff",
   "power": 0,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "stats": {
    "atk": -2
   },
   "desc": "正面の相手のこうげきを2段階下げる。",
   "fx": "debuff"
  },
  {
   "id": "normal_x01",
   "name": "ノーマルダイス",
   "type": "normal",
   "kind": "attack",
   "power": 20,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "diceScale": 5,
   "fx": "dice",
   "desc": "正面の相手に威力20＋出目×5の攻撃。"
  },
  {
   "id": "normal_x02",
   "name": "ノーマルアロー",
   "type": "normal",
   "kind": "attack",
   "power": 20,
   "tier": 1,
   "target": "random",
   "missRisk": 0.0,
   "fx": "star",
   "hits": [
    2,
    3
   ],
   "desc": "ランダムな相手に威力20の攻撃。2〜3回連続で攻撃。"
  },
  {
   "id": "normal_x03",
   "name": "マッハファング",
   "type": "normal",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "bite",
   "desc": "正面の相手に威力40の攻撃。"
  },
  {
   "id": "normal_x04",
   "name": "まっすぐキック",
   "type": "normal",
   "kind": "attack",
   "power": 45,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "kick",
   "desc": "正面の相手に威力45の攻撃。"
  },
  {
   "id": "normal_x05",
   "name": "ドタバタショット",
   "type": "normal",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "star",
   "desc": "正面の相手に威力55の攻撃。"
  },
  {
   "id": "normal_x06",
   "name": "ハイパードレイン",
   "type": "normal",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "drain",
   "drain": 0.5,
   "desc": "正面の相手に威力55の攻撃。与えたダメージの50%回復。"
  },
  {
   "id": "normal_x07",
   "name": "ハイパーラッシュ",
   "type": "normal",
   "kind": "attack",
   "power": 20,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "multi",
   "hits": [
    2,
    4
   ],
   "desc": "正面の相手に威力20の攻撃。2〜4回連続で攻撃。"
  },
  {
   "id": "normal_x08",
   "name": "ドタバタスナイプ",
   "type": "normal",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "lowest",
   "missRisk": 0.1,
   "fx": "star",
   "desc": "一番HPが少ない相手に威力55の攻撃。"
  },
  {
   "id": "normal_x09",
   "name": "マッハクラッシュ",
   "type": "normal",
   "kind": "attack",
   "power": 65,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "blast",
   "statusBoost": true,
   "desc": "正面の相手に威力65の攻撃。相手が状態異常だと威力2倍。"
  },
  {
   "id": "normal_x10",
   "name": "ガッツスラッシュ",
   "type": "normal",
   "kind": "attack",
   "power": 65,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "slash",
   "crit": true,
   "desc": "正面の相手に威力65の攻撃。急所に当たりやすい。"
  },
  {
   "id": "normal_x11",
   "name": "ヘビーウェーブ",
   "type": "normal",
   "kind": "attack",
   "power": 60,
   "tier": 3,
   "target": "all",
   "missRisk": 0.3,
   "fx": "blast",
   "desc": "相手全体に威力60の攻撃。"
  },
  {
   "id": "normal_x12",
   "name": "ドタバタパンチ",
   "type": "normal",
   "kind": "attack",
   "power": 85,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "punch",
   "desc": "正面の相手に威力85の攻撃。"
  },
  {
   "id": "normal_x13",
   "name": "マッハボム",
   "type": "normal",
   "kind": "attack",
   "power": 95,
   "tier": 4,
   "target": "random",
   "missRisk": 0.55,
   "fx": "blast",
   "desc": "ランダムな相手に威力95の攻撃。"
  },
  {
   "id": "normal_x14",
   "name": "ぜんりょくビーム",
   "type": "normal",
   "kind": "attack",
   "power": 120,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "beam",
   "desc": "正面の相手に威力120の攻撃。"
  },
  {
   "id": "normal_x15",
   "name": "ワイルドストーム",
   "type": "normal",
   "kind": "attack",
   "power": 100,
   "tier": 5,
   "target": "all",
   "missRisk": 0.8,
   "fx": "blast",
   "desc": "相手全体に威力100の攻撃。"
  },
  {
   "id": "normal_x16",
   "name": "ハイパーケア",
   "type": "normal",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "heal",
   "target": "lowestAlly",
   "pct": 0.45,
   "fx": "heal",
   "desc": "いちばんHPが少ない味方のHPを45%回復する。"
  },
  {
   "id": "normal_x17",
   "name": "ガッツミスト",
   "type": "normal",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "debuff",
   "target": "all",
   "stats": {
    "def": -1
   },
   "fx": "debuff",
   "desc": "相手全員のぼうぎょを1段階下げる。"
  },
  {
   "id": "fire_x01",
   "name": "マグマパンチ",
   "type": "fire",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "punch",
   "status": "burn",
   "chance": 0.2,
   "desc": "正面の相手に威力40の攻撃。20%でやけどにする。"
  },
  {
   "id": "fire_x02",
   "name": "ほむらスピン",
   "type": "fire",
   "kind": "attack",
   "power": 30,
   "tier": 1,
   "target": "all",
   "missRisk": 0.0,
   "fx": "flame",
   "desc": "相手全体に威力30の攻撃。"
  },
  {
   "id": "fire_x03",
   "name": "ほのおアロー",
   "type": "fire",
   "kind": "attack",
   "power": 15,
   "tier": 1,
   "target": "random",
   "missRisk": 0.0,
   "fx": "fireball",
   "hits": [
    2,
    3
   ],
   "desc": "ランダムな相手に威力15の攻撃。2〜3回連続で攻撃。"
  },
  {
   "id": "fire_x04",
   "name": "かえんダイス",
   "type": "fire",
   "kind": "attack",
   "power": 20,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "diceScale": 4,
   "fx": "dice",
   "status": "burn",
   "chance": 0.1,
   "desc": "正面の相手に威力20＋出目×4の攻撃。10%でやけどにする。"
  },
  {
   "id": "fire_x05",
   "name": "ほむらキック",
   "type": "fire",
   "kind": "attack",
   "power": 60,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "kick",
   "desc": "正面の相手に威力60の攻撃。"
  },
  {
   "id": "fire_x06",
   "name": "バーンスナイプ",
   "type": "fire",
   "kind": "attack",
   "power": 50,
   "tier": 2,
   "target": "lowest",
   "missRisk": 0.1,
   "fx": "fireball",
   "desc": "一番HPが少ない相手に威力50の攻撃。"
  },
  {
   "id": "fire_x07",
   "name": "フレアクラッシュ",
   "type": "fire",
   "kind": "attack",
   "power": 60,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "blast",
   "statusBoost": true,
   "status": "burn",
   "chance": 0.2,
   "desc": "正面の相手に威力60の攻撃。20%でやけどにする。相手が状態異常だと威力2倍。"
  },
  {
   "id": "fire_x08",
   "name": "バーンラッシュ",
   "type": "fire",
   "kind": "attack",
   "power": 20,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "multi",
   "hits": [
    2,
    4
   ],
   "desc": "正面の相手に威力20の攻撃。2〜4回連続で攻撃。"
  },
  {
   "id": "fire_x09",
   "name": "かえんレベルアタック",
   "type": "fire",
   "kind": "attack",
   "power": 1,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "fireball",
   "fixedLevel": true,
   "desc": "正面の相手に自分のレベルと同じダメージを与える攻撃。"
  },
  {
   "id": "fire_x10",
   "name": "しゃくねつドレイン",
   "type": "fire",
   "kind": "attack",
   "power": 60,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "drain",
   "drain": 0.5,
   "status": "burn",
   "chance": 0.2,
   "desc": "正面の相手に威力60の攻撃。20%でやけどにする。与えたダメージの50%回復。"
  },
  {
   "id": "fire_x11",
   "name": "かえんビーム",
   "type": "fire",
   "kind": "attack",
   "power": 75,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "beam",
   "status": "burn",
   "chance": 0.1,
   "desc": "正面の相手に威力75の攻撃。10%でやけどにする。"
  },
  {
   "id": "fire_x12",
   "name": "バーンストーム",
   "type": "fire",
   "kind": "attack",
   "power": 80,
   "tier": 4,
   "target": "all",
   "missRisk": 0.55,
   "fx": "flame",
   "status": "burn",
   "chance": 0.2,
   "desc": "相手全体に威力80の攻撃。20%でやけどにする。"
  },
  {
   "id": "fire_x13",
   "name": "しゃくねつブレイク",
   "type": "fire",
   "kind": "attack",
   "power": 105,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "blast",
   "selfStats": {
    "def": -1
   },
   "desc": "正面の相手に威力105の攻撃。使うと自分のぼうぎょが1段階下がる。"
  },
  {
   "id": "fire_x14",
   "name": "バーンスラッシュ",
   "type": "fire",
   "kind": "attack",
   "power": 115,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "slash",
   "crit": true,
   "desc": "正面の相手に威力115の攻撃。急所に当たりやすい。"
  },
  {
   "id": "fire_x15",
   "name": "ほむらインパクト",
   "type": "fire",
   "kind": "attack",
   "power": 150,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "blast",
   "recoil": 0.33,
   "desc": "正面の相手に威力150の攻撃。与えたダメージの33%を受ける。"
  },
  {
   "id": "fire_x16",
   "name": "バーンケア",
   "type": "fire",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "heal",
   "target": "lowestAlly",
   "pct": 0.45,
   "fx": "heal",
   "desc": "いちばんHPが少ない味方のHPを45%回復する。"
  },
  {
   "id": "fire_x17",
   "name": "しゃくねつヒール",
   "type": "fire",
   "power": 0,
   "tier": 3,
   "missRisk": 0.3,
   "kind": "heal",
   "target": "allies",
   "pct": 0.25,
   "fx": "heal",
   "desc": "味方全員のHPを25%回復する。"
  },
  {
   "id": "water_x01",
   "name": "アクアアロー",
   "type": "water",
   "kind": "attack",
   "power": 20,
   "tier": 1,
   "target": "random",
   "missRisk": 0.0,
   "fx": "bubble",
   "hits": [
    2,
    3
   ],
   "desc": "ランダムな相手に威力20の攻撃。2〜3回連続で攻撃。"
  },
  {
   "id": "water_x02",
   "name": "しんかいラッシュ",
   "type": "water",
   "kind": "attack",
   "power": 15,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "multi",
   "hits": [
    2,
    4
   ],
   "desc": "正面の相手に威力15の攻撃。2〜4回連続で攻撃。"
  },
  {
   "id": "water_x03",
   "name": "しんかいスピン",
   "type": "water",
   "kind": "attack",
   "power": 25,
   "tier": 1,
   "target": "all",
   "missRisk": 0.0,
   "fx": "wave",
   "desc": "相手全体に威力25の攻撃。"
  },
  {
   "id": "water_x04",
   "name": "うずまきショット",
   "type": "water",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "bubble",
   "desc": "正面の相手に威力40の攻撃。"
  },
  {
   "id": "water_x05",
   "name": "うずまきドレイン",
   "type": "water",
   "kind": "attack",
   "power": 50,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "drain",
   "drain": 0.5,
   "desc": "正面の相手に威力50の攻撃。与えたダメージの50%回復。"
  },
  {
   "id": "water_x06",
   "name": "うしおファング",
   "type": "water",
   "kind": "attack",
   "power": 60,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "bite",
   "desc": "正面の相手に威力60の攻撃。"
  },
  {
   "id": "water_x07",
   "name": "マリンスラッシュ",
   "type": "water",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "slash",
   "crit": true,
   "desc": "正面の相手に威力55の攻撃。急所に当たりやすい。"
  },
  {
   "id": "water_x08",
   "name": "マリンクラッシュ",
   "type": "water",
   "kind": "attack",
   "power": 60,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "blast",
   "statusBoost": true,
   "desc": "正面の相手に威力60の攻撃。相手が状態異常だと威力2倍。"
  },
  {
   "id": "water_x09",
   "name": "アクアダイス",
   "type": "water",
   "kind": "attack",
   "power": 40,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "diceScale": 8,
   "fx": "dice",
   "desc": "正面の相手に威力40＋出目×8の攻撃。"
  },
  {
   "id": "water_x10",
   "name": "アワストーム",
   "type": "water",
   "kind": "attack",
   "power": 60,
   "tier": 3,
   "target": "all",
   "missRisk": 0.3,
   "fx": "wave",
   "desc": "相手全体に威力60の攻撃。"
  },
  {
   "id": "water_x11",
   "name": "しぶきパンチ",
   "type": "water",
   "kind": "attack",
   "power": 75,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "punch",
   "desc": "正面の相手に威力75の攻撃。"
  },
  {
   "id": "water_x12",
   "name": "マリンカウンター",
   "type": "water",
   "kind": "attack",
   "power": 95,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "punch",
   "lowHpBoost": true,
   "desc": "正面の相手に威力95の攻撃。自分のHPが1/3以下だと威力2倍。"
  },
  {
   "id": "water_x13",
   "name": "うずまきインパクト",
   "type": "water",
   "kind": "attack",
   "power": 110,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "blast",
   "recoil": 0.33,
   "desc": "正面の相手に威力110の攻撃。与えたダメージの33%を受ける。"
  },
  {
   "id": "water_x14",
   "name": "うしおビーム",
   "type": "water",
   "kind": "attack",
   "power": 115,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "beam",
   "desc": "正面の相手に威力115の攻撃。"
  },
  {
   "id": "water_x15",
   "name": "しぶきブレイク",
   "type": "water",
   "kind": "attack",
   "power": 135,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "blast",
   "selfStats": {
    "def": -1
   },
   "desc": "正面の相手に威力135の攻撃。使うと自分のぼうぎょが1段階下がる。"
  },
  {
   "id": "water_x16",
   "name": "しぶきのろい",
   "type": "water",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "debuff",
   "target": "all",
   "stats": {
    "atk": -1
   },
   "fx": "debuff",
   "desc": "相手全員のこうげきを1段階下げる。"
  },
  {
   "id": "water_x17",
   "name": "スプラッシュヒール",
   "type": "water",
   "power": 0,
   "tier": 3,
   "missRisk": 0.3,
   "kind": "heal",
   "target": "allies",
   "pct": 0.25,
   "fx": "heal",
   "desc": "味方全員のHPを25%回復する。"
  },
  {
   "id": "grass_x01",
   "name": "いばらショット",
   "type": "grass",
   "kind": "attack",
   "power": 35,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "leaf",
   "desc": "正面の相手に威力35の攻撃。"
  },
  {
   "id": "grass_x02",
   "name": "もりのパンチ",
   "type": "grass",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "punch",
   "desc": "正面の相手に威力40の攻撃。"
  },
  {
   "id": "grass_x03",
   "name": "たねファング",
   "type": "grass",
   "kind": "attack",
   "power": 45,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "bite",
   "status": "sleep",
   "chance": 0.1,
   "desc": "正面の相手に威力45の攻撃。10%でねむりにする。"
  },
  {
   "id": "grass_x04",
   "name": "もりのタックル",
   "type": "grass",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "hit",
   "desc": "正面の相手に威力40の攻撃。"
  },
  {
   "id": "grass_x05",
   "name": "ジャングルクラッシュ",
   "type": "grass",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "blast",
   "statusBoost": true,
   "desc": "正面の相手に威力55の攻撃。相手が状態異常だと威力2倍。"
  },
  {
   "id": "grass_x06",
   "name": "ジャングルボム",
   "type": "grass",
   "kind": "attack",
   "power": 65,
   "tier": 2,
   "target": "random",
   "missRisk": 0.1,
   "fx": "blast",
   "desc": "ランダムな相手に威力65の攻撃。"
  },
  {
   "id": "grass_x07",
   "name": "はなびらスピン",
   "type": "grass",
   "kind": "attack",
   "power": 40,
   "tier": 2,
   "target": "all",
   "missRisk": 0.1,
   "fx": "petal",
   "desc": "相手全体に威力40の攻撃。"
  },
  {
   "id": "grass_x08",
   "name": "たねクロー",
   "type": "grass",
   "kind": "attack",
   "power": 50,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "claw",
   "crit": true,
   "status": "sleep",
   "chance": 0.2,
   "desc": "正面の相手に威力50の攻撃。20%でねむりにする。急所に当たりやすい。"
  },
  {
   "id": "grass_x09",
   "name": "ジャングルスラッシュ",
   "type": "grass",
   "kind": "attack",
   "power": 65,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "slash",
   "crit": true,
   "status": "sleep",
   "chance": 0.2,
   "desc": "正面の相手に威力65の攻撃。20%でねむりにする。急所に当たりやすい。"
  },
  {
   "id": "grass_x10",
   "name": "たねドレイン",
   "type": "grass",
   "kind": "attack",
   "power": 70,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "drain",
   "drain": 0.5,
   "desc": "正面の相手に威力70の攻撃。与えたダメージの50%回復。"
  },
  {
   "id": "grass_x11",
   "name": "ねっこアロー",
   "type": "grass",
   "kind": "attack",
   "power": 35,
   "tier": 3,
   "target": "random",
   "missRisk": 0.3,
   "fx": "leaf",
   "hits": [
    2,
    3
   ],
   "desc": "ランダムな相手に威力35の攻撃。2〜3回連続で攻撃。"
  },
  {
   "id": "grass_x12",
   "name": "はっぱラッシュ",
   "type": "grass",
   "kind": "attack",
   "power": 30,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "multi",
   "hits": [
    2,
    4
   ],
   "desc": "正面の相手に威力30の攻撃。2〜4回連続で攻撃。"
  },
  {
   "id": "grass_x13",
   "name": "リーフウェーブ",
   "type": "grass",
   "kind": "attack",
   "power": 70,
   "tier": 4,
   "target": "all",
   "missRisk": 0.55,
   "fx": "petal",
   "desc": "相手全体に威力70の攻撃。"
  },
  {
   "id": "grass_x14",
   "name": "リーフインパクト",
   "type": "grass",
   "kind": "attack",
   "power": 135,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "blast",
   "recoil": 0.33,
   "status": "sleep",
   "chance": 0.2,
   "desc": "正面の相手に威力135の攻撃。20%でねむりにする。与えたダメージの33%を受ける。"
  },
  {
   "id": "grass_x15",
   "name": "ツタブレイク",
   "type": "grass",
   "kind": "attack",
   "power": 140,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "blast",
   "selfStats": {
    "def": -1
   },
   "desc": "正面の相手に威力140の攻撃。使うと自分のぼうぎょが1段階下がる。"
  },
  {
   "id": "grass_x16",
   "name": "ねっこヒール",
   "type": "grass",
   "power": 0,
   "tier": 3,
   "missRisk": 0.3,
   "kind": "heal",
   "target": "allies",
   "pct": 0.25,
   "fx": "heal",
   "desc": "味方全員のHPを25%回復する。"
  },
  {
   "id": "grass_x17",
   "name": "もりのリフレッシュ",
   "type": "grass",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "cleanse",
   "target": "allies",
   "fx": "cleanse",
   "desc": "味方全員の状態異常と能力ダウンを治す。"
  },
  {
   "id": "electric_x01",
   "name": "いなずまパンチ",
   "type": "electric",
   "kind": "attack",
   "power": 45,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "punch",
   "status": "paralyze",
   "chance": 0.1,
   "desc": "正面の相手に威力45の攻撃。10%でまひにする。"
  },
  {
   "id": "electric_x02",
   "name": "ライトニングキック",
   "type": "electric",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "kick",
   "desc": "正面の相手に威力40の攻撃。"
  },
  {
   "id": "electric_x03",
   "name": "ボルトラッシュ",
   "type": "electric",
   "kind": "attack",
   "power": 15,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "multi",
   "hits": [
    2,
    4
   ],
   "desc": "正面の相手に威力15の攻撃。2〜4回連続で攻撃。"
  },
  {
   "id": "electric_x04",
   "name": "スパークタックル",
   "type": "electric",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "hit",
   "desc": "正面の相手に威力40の攻撃。"
  },
  {
   "id": "electric_x05",
   "name": "ボルトカウンター",
   "type": "electric",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "punch",
   "lowHpBoost": true,
   "desc": "正面の相手に威力55の攻撃。自分のHPが1/3以下だと威力2倍。"
  },
  {
   "id": "electric_x06",
   "name": "でんきクロー",
   "type": "electric",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "claw",
   "crit": true,
   "desc": "正面の相手に威力55の攻撃。急所に当たりやすい。"
  },
  {
   "id": "electric_x07",
   "name": "ボルトダイス",
   "type": "electric",
   "kind": "attack",
   "power": 35,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "diceScale": 7,
   "fx": "dice",
   "desc": "正面の相手に威力35＋出目×7の攻撃。"
  },
  {
   "id": "electric_x08",
   "name": "でんきスナイプ",
   "type": "electric",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "lowest",
   "missRisk": 0.1,
   "fx": "spark",
   "status": "paralyze",
   "chance": 0.1,
   "desc": "一番HPが少ない相手に威力55の攻撃。10%でまひにする。"
  },
  {
   "id": "electric_x09",
   "name": "でんきスラッシュ",
   "type": "electric",
   "kind": "attack",
   "power": 75,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "slash",
   "crit": true,
   "desc": "正面の相手に威力75の攻撃。急所に当たりやすい。"
  },
  {
   "id": "electric_x10",
   "name": "いなずまビーム",
   "type": "electric",
   "kind": "attack",
   "power": 80,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "beam",
   "status": "paralyze",
   "chance": 0.2,
   "desc": "正面の相手に威力80の攻撃。20%でまひにする。"
  },
  {
   "id": "electric_x11",
   "name": "ビリビリスピン",
   "type": "electric",
   "kind": "attack",
   "power": 50,
   "tier": 3,
   "target": "all",
   "missRisk": 0.3,
   "fx": "thunder",
   "status": "paralyze",
   "chance": 0.15,
   "desc": "相手全体に威力50の攻撃。15%でまひにする。"
  },
  {
   "id": "electric_x12",
   "name": "ビリビリクラッシュ",
   "type": "electric",
   "kind": "attack",
   "power": 95,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "blast",
   "statusBoost": true,
   "desc": "正面の相手に威力95の攻撃。相手が状態異常だと威力2倍。"
  },
  {
   "id": "electric_x13",
   "name": "サンダーファング",
   "type": "electric",
   "kind": "attack",
   "power": 85,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "bite",
   "status": "paralyze",
   "chance": 0.2,
   "desc": "正面の相手に威力85の攻撃。20%でまひにする。"
  },
  {
   "id": "electric_x14",
   "name": "らいめいインパクト",
   "type": "electric",
   "kind": "attack",
   "power": 140,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "blast",
   "recoil": 0.33,
   "desc": "正面の相手に威力140の攻撃。与えたダメージの33%を受ける。"
  },
  {
   "id": "electric_x15",
   "name": "プラズマボム",
   "type": "electric",
   "kind": "attack",
   "power": 135,
   "tier": 5,
   "target": "random",
   "missRisk": 0.8,
   "fx": "blast",
   "desc": "ランダムな相手に威力135の攻撃。"
  },
  {
   "id": "electric_x16",
   "name": "ライトニングのまい",
   "type": "electric",
   "power": 0,
   "tier": 3,
   "missRisk": 0.3,
   "kind": "buff",
   "target": "self",
   "stats": {
    "atk": 1,
    "spd": 1
   },
   "fx": "buff",
   "desc": "自分のこうげきを1段階・すばやさを1段階上げる。"
  },
  {
   "id": "electric_x17",
   "name": "ライトニングリフレッシュ",
   "type": "electric",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "cleanse",
   "target": "allies",
   "fx": "cleanse",
   "desc": "味方全員の状態異常と能力ダウンを治す。"
  },
  {
   "id": "ice_x01",
   "name": "ダイヤファング",
   "type": "ice",
   "kind": "attack",
   "power": 45,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "bite",
   "desc": "正面の相手に威力45の攻撃。"
  },
  {
   "id": "ice_x02",
   "name": "ポーラーパンチ",
   "type": "ice",
   "kind": "attack",
   "power": 35,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "punch",
   "desc": "正面の相手に威力35の攻撃。"
  },
  {
   "id": "ice_x03",
   "name": "ポーラーショット",
   "type": "ice",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "ice",
   "desc": "正面の相手に威力40の攻撃。"
  },
  {
   "id": "ice_x04",
   "name": "つららアロー",
   "type": "ice",
   "kind": "attack",
   "power": 15,
   "tier": 1,
   "target": "random",
   "missRisk": 0.0,
   "fx": "ice",
   "hits": [
    2,
    3
   ],
   "desc": "ランダムな相手に威力15の攻撃。2〜3回連続で攻撃。"
  },
  {
   "id": "ice_x05",
   "name": "ゆきのスピン",
   "type": "ice",
   "kind": "attack",
   "power": 35,
   "tier": 2,
   "target": "all",
   "missRisk": 0.1,
   "fx": "snow",
   "status": "freeze",
   "chance": 0.2,
   "desc": "相手全体に威力35の攻撃。20%でこおりにする。"
  },
  {
   "id": "ice_x06",
   "name": "れいきカウンター",
   "type": "ice",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "punch",
   "lowHpBoost": true,
   "desc": "正面の相手に威力55の攻撃。自分のHPが1/3以下だと威力2倍。"
  },
  {
   "id": "ice_x07",
   "name": "ひょうがクラッシュ",
   "type": "ice",
   "kind": "attack",
   "power": 50,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "blast",
   "statusBoost": true,
   "desc": "正面の相手に威力50の攻撃。相手が状態異常だと威力2倍。"
  },
  {
   "id": "ice_x08",
   "name": "ゆきのスラッシュ",
   "type": "ice",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "slash",
   "crit": true,
   "desc": "正面の相手に威力55の攻撃。急所に当たりやすい。"
  },
  {
   "id": "ice_x09",
   "name": "ひょうがキック",
   "type": "ice",
   "kind": "attack",
   "power": 70,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "kick",
   "status": "freeze",
   "chance": 0.1,
   "desc": "正面の相手に威力70の攻撃。10%でこおりにする。"
  },
  {
   "id": "ice_x10",
   "name": "アイスダイス",
   "type": "ice",
   "kind": "attack",
   "power": 40,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "diceScale": 9,
   "fx": "dice",
   "status": "freeze",
   "chance": 0.1,
   "desc": "正面の相手に威力40＋出目×9の攻撃。10%でこおりにする。"
  },
  {
   "id": "ice_x11",
   "name": "ひょうがラッシュ",
   "type": "ice",
   "kind": "attack",
   "power": 30,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "multi",
   "hits": [
    2,
    4
   ],
   "desc": "正面の相手に威力30の攻撃。2〜4回連続で攻撃。"
  },
  {
   "id": "ice_x12",
   "name": "れいきビーム",
   "type": "ice",
   "kind": "attack",
   "power": 95,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "beam",
   "desc": "正面の相手に威力95の攻撃。"
  },
  {
   "id": "ice_x13",
   "name": "こおりスナイプ",
   "type": "ice",
   "kind": "attack",
   "power": 90,
   "tier": 4,
   "target": "lowest",
   "missRisk": 0.55,
   "fx": "ice",
   "desc": "一番HPが少ない相手に威力90の攻撃。"
  },
  {
   "id": "ice_x14",
   "name": "ゆきのインパクト",
   "type": "ice",
   "kind": "attack",
   "power": 145,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "blast",
   "recoil": 0.33,
   "desc": "正面の相手に威力145の攻撃。与えたダメージの33%を受ける。"
  },
  {
   "id": "ice_x15",
   "name": "ひょうがウェーブ",
   "type": "ice",
   "kind": "attack",
   "power": 90,
   "tier": 5,
   "target": "all",
   "missRisk": 0.8,
   "fx": "snow",
   "status": "freeze",
   "chance": 0.1,
   "desc": "相手全体に威力90の攻撃。10%でこおりにする。"
  },
  {
   "id": "ice_x16",
   "name": "ゆきのミスト",
   "type": "ice",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "debuff",
   "target": "all",
   "stats": {
    "def": -1
   },
   "fx": "debuff",
   "desc": "相手全員のぼうぎょを1段階下げる。"
  },
  {
   "id": "ice_x17",
   "name": "ゆきのオーラ",
   "type": "ice",
   "power": 0,
   "tier": 4,
   "missRisk": 0.55,
   "kind": "buff",
   "target": "allies",
   "stats": {
    "atk": 1
   },
   "fx": "buff",
   "desc": "味方全員のこうげきを1段階上げる。"
  },
  {
   "id": "fighting_x01",
   "name": "カンフータックル",
   "type": "fighting",
   "kind": "attack",
   "power": 35,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "hit",
   "desc": "正面の相手に威力35の攻撃。"
  },
  {
   "id": "fighting_x02",
   "name": "ファイトラッシュ",
   "type": "fighting",
   "kind": "attack",
   "power": 15,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "multi",
   "hits": [
    2,
    4
   ],
   "desc": "正面の相手に威力15の攻撃。2〜4回連続で攻撃。"
  },
  {
   "id": "fighting_x03",
   "name": "ブシドーキック",
   "type": "fighting",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "kick",
   "desc": "正面の相手に威力40の攻撃。"
  },
  {
   "id": "fighting_x04",
   "name": "ファイトスピン",
   "type": "fighting",
   "kind": "attack",
   "power": 25,
   "tier": 1,
   "target": "all",
   "missRisk": 0.0,
   "fx": "kick",
   "desc": "相手全体に威力25の攻撃。"
  },
  {
   "id": "fighting_x05",
   "name": "きあいスナイプ",
   "type": "fighting",
   "kind": "attack",
   "power": 50,
   "tier": 2,
   "target": "lowest",
   "missRisk": 0.1,
   "fx": "punch",
   "desc": "一番HPが少ない相手に威力50の攻撃。"
  },
  {
   "id": "fighting_x06",
   "name": "カンフーウェーブ",
   "type": "fighting",
   "kind": "attack",
   "power": 45,
   "tier": 2,
   "target": "all",
   "missRisk": 0.1,
   "fx": "kick",
   "desc": "相手全体に威力45の攻撃。"
  },
  {
   "id": "fighting_x07",
   "name": "ばくれつファング",
   "type": "fighting",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "bite",
   "desc": "正面の相手に威力55の攻撃。"
  },
  {
   "id": "fighting_x08",
   "name": "ちょうぜつドレイン",
   "type": "fighting",
   "kind": "attack",
   "power": 50,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "drain",
   "drain": 0.5,
   "desc": "正面の相手に威力50の攻撃。与えたダメージの50%回復。"
  },
  {
   "id": "fighting_x09",
   "name": "せいけんスラッシュ",
   "type": "fighting",
   "kind": "attack",
   "power": 70,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "slash",
   "crit": true,
   "desc": "正面の相手に威力70の攻撃。急所に当たりやすい。"
  },
  {
   "id": "fighting_x10",
   "name": "ばくれつボム",
   "type": "fighting",
   "kind": "attack",
   "power": 80,
   "tier": 3,
   "target": "random",
   "missRisk": 0.3,
   "fx": "blast",
   "desc": "ランダムな相手に威力80の攻撃。"
  },
  {
   "id": "fighting_x11",
   "name": "ちょうぜつクロー",
   "type": "fighting",
   "kind": "attack",
   "power": 65,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "claw",
   "crit": true,
   "desc": "正面の相手に威力65の攻撃。急所に当たりやすい。"
  },
  {
   "id": "fighting_x12",
   "name": "きあいパンチ",
   "type": "fighting",
   "kind": "attack",
   "power": 90,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "punch",
   "desc": "正面の相手に威力90の攻撃。"
  },
  {
   "id": "fighting_x13",
   "name": "せいけんダイス",
   "type": "fighting",
   "kind": "attack",
   "power": 50,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "diceScale": 11,
   "fx": "dice",
   "desc": "正面の相手に威力50＋出目×11の攻撃。"
  },
  {
   "id": "fighting_x14",
   "name": "もうれつクラッシュ",
   "type": "fighting",
   "kind": "attack",
   "power": 105,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "blast",
   "statusBoost": true,
   "desc": "正面の相手に威力105の攻撃。相手が状態異常だと威力2倍。"
  },
  {
   "id": "fighting_x15",
   "name": "きあいインパクト",
   "type": "fighting",
   "kind": "attack",
   "power": 135,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "blast",
   "recoil": 0.33,
   "desc": "正面の相手に威力135の攻撃。与えたダメージの33%を受ける。"
  },
  {
   "id": "fighting_x16",
   "name": "ちょうぜつガード",
   "type": "fighting",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "buff",
   "target": "allies",
   "stats": {
    "def": 1
   },
   "fx": "buff",
   "desc": "味方全員のぼうぎょを1段階上げる。"
  },
  {
   "id": "fighting_x17",
   "name": "てっけんヒール",
   "type": "fighting",
   "power": 0,
   "tier": 3,
   "missRisk": 0.3,
   "kind": "heal",
   "target": "allies",
   "pct": 0.25,
   "fx": "heal",
   "desc": "味方全員のHPを25%回復する。"
  },
  {
   "id": "poison_x01",
   "name": "もうどくショット",
   "type": "poison",
   "kind": "attack",
   "power": 35,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "sludge",
   "status": "poison",
   "chance": 0.1,
   "desc": "正面の相手に威力35の攻撃。10%でどくにする。"
  },
  {
   "id": "poison_x02",
   "name": "どくダイス",
   "type": "poison",
   "kind": "attack",
   "power": 20,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "diceScale": 5,
   "fx": "dice",
   "status": "poison",
   "chance": 0.15,
   "desc": "正面の相手に威力20＋出目×5の攻撃。15%でどくにする。"
  },
  {
   "id": "poison_x03",
   "name": "ヘドロパンチ",
   "type": "poison",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "punch",
   "status": "poison",
   "chance": 0.2,
   "desc": "正面の相手に威力40の攻撃。20%でどくにする。"
  },
  {
   "id": "poison_x04",
   "name": "ドロドロファング",
   "type": "poison",
   "kind": "attack",
   "power": 35,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "bite",
   "status": "poison",
   "chance": 0.2,
   "desc": "正面の相手に威力35の攻撃。20%でどくにする。"
  },
  {
   "id": "poison_x05",
   "name": "トキシックアロー",
   "type": "poison",
   "kind": "attack",
   "power": 25,
   "tier": 2,
   "target": "random",
   "missRisk": 0.1,
   "fx": "sludge",
   "hits": [
    2,
    3
   ],
   "desc": "ランダムな相手に威力25の攻撃。2〜3回連続で攻撃。"
  },
  {
   "id": "poison_x06",
   "name": "ヘドロクラッシュ",
   "type": "poison",
   "kind": "attack",
   "power": 60,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "blast",
   "statusBoost": true,
   "desc": "正面の相手に威力60の攻撃。相手が状態異常だと威力2倍。"
  },
  {
   "id": "poison_x07",
   "name": "どくどくウェーブ",
   "type": "poison",
   "kind": "attack",
   "power": 45,
   "tier": 2,
   "target": "all",
   "missRisk": 0.1,
   "fx": "poison",
   "desc": "相手全体に威力45の攻撃。"
  },
  {
   "id": "poison_x08",
   "name": "ポイズンキック",
   "type": "poison",
   "kind": "attack",
   "power": 60,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "kick",
   "desc": "正面の相手に威力60の攻撃。"
  },
  {
   "id": "poison_x09",
   "name": "どくどくスナイプ",
   "type": "poison",
   "kind": "attack",
   "power": 80,
   "tier": 3,
   "target": "lowest",
   "missRisk": 0.3,
   "fx": "sludge",
   "status": "poison",
   "chance": 0.15,
   "desc": "一番HPが少ない相手に威力80の攻撃。15%でどくにする。"
  },
  {
   "id": "poison_x10",
   "name": "トキシックラッシュ",
   "type": "poison",
   "kind": "attack",
   "power": 30,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "multi",
   "hits": [
    2,
    4
   ],
   "desc": "正面の相手に威力30の攻撃。2〜4回連続で攻撃。"
  },
  {
   "id": "poison_x11",
   "name": "ようえきボム",
   "type": "poison",
   "kind": "attack",
   "power": 70,
   "tier": 3,
   "target": "random",
   "missRisk": 0.3,
   "fx": "blast",
   "status": "poison",
   "chance": 0.2,
   "desc": "ランダムな相手に威力70の攻撃。20%でどくにする。"
  },
  {
   "id": "poison_x12",
   "name": "ヘドロストーム",
   "type": "poison",
   "kind": "attack",
   "power": 80,
   "tier": 4,
   "target": "all",
   "missRisk": 0.55,
   "fx": "poison",
   "desc": "相手全体に威力80の攻撃。"
  },
  {
   "id": "poison_x13",
   "name": "もうどくインパクト",
   "type": "poison",
   "kind": "attack",
   "power": 110,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "blast",
   "recoil": 0.33,
   "status": "poison",
   "chance": 0.2,
   "desc": "正面の相手に威力110の攻撃。20%でどくにする。与えたダメージの33%を受ける。"
  },
  {
   "id": "poison_x14",
   "name": "ガススラッシュ",
   "type": "poison",
   "kind": "attack",
   "power": 120,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "slash",
   "crit": true,
   "desc": "正面の相手に威力120の攻撃。急所に当たりやすい。"
  },
  {
   "id": "poison_x15",
   "name": "ようえきビーム",
   "type": "poison",
   "kind": "attack",
   "power": 105,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "beam",
   "status": "poison",
   "chance": 0.2,
   "desc": "正面の相手に威力105の攻撃。20%でどくにする。"
  },
  {
   "id": "poison_x16",
   "name": "どくどくのまい",
   "type": "poison",
   "power": 0,
   "tier": 3,
   "missRisk": 0.3,
   "kind": "buff",
   "target": "self",
   "stats": {
    "atk": 1,
    "spd": 1
   },
   "fx": "buff",
   "desc": "自分のこうげきを1段階・すばやさを1段階上げる。"
  },
  {
   "id": "poison_x17",
   "name": "どくどくリフレッシュ",
   "type": "poison",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "cleanse",
   "target": "allies",
   "fx": "cleanse",
   "desc": "味方全員の状態異常と能力ダウンを治す。"
  },
  {
   "id": "ground_x01",
   "name": "アースパンチ",
   "type": "ground",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "punch",
   "desc": "正面の相手に威力40の攻撃。"
  },
  {
   "id": "ground_x02",
   "name": "アースショット",
   "type": "ground",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "mud",
   "desc": "正面の相手に威力40の攻撃。"
  },
  {
   "id": "ground_x03",
   "name": "グランドアロー",
   "type": "ground",
   "kind": "attack",
   "power": 15,
   "tier": 1,
   "target": "random",
   "missRisk": 0.0,
   "fx": "mud",
   "hits": [
    2,
    3
   ],
   "desc": "ランダムな相手に威力15の攻撃。2〜3回連続で攻撃。"
  },
  {
   "id": "ground_x04",
   "name": "じわれダイス",
   "type": "ground",
   "kind": "attack",
   "power": 20,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "diceScale": 4,
   "fx": "dice",
   "desc": "正面の相手に威力20＋出目×4の攻撃。"
  },
  {
   "id": "ground_x05",
   "name": "じしんスピン",
   "type": "ground",
   "kind": "attack",
   "power": 35,
   "tier": 2,
   "target": "all",
   "missRisk": 0.1,
   "fx": "quake",
   "desc": "相手全体に威力35の攻撃。"
  },
  {
   "id": "ground_x06",
   "name": "グランドボム",
   "type": "ground",
   "kind": "attack",
   "power": 65,
   "tier": 2,
   "target": "random",
   "missRisk": 0.1,
   "fx": "blast",
   "desc": "ランダムな相手に威力65の攻撃。"
  },
  {
   "id": "ground_x07",
   "name": "だいちクラッシュ",
   "type": "ground",
   "kind": "attack",
   "power": 60,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "blast",
   "statusBoost": true,
   "desc": "正面の相手に威力60の攻撃。相手が状態異常だと威力2倍。"
  },
  {
   "id": "ground_x08",
   "name": "ガイアタックル",
   "type": "ground",
   "kind": "attack",
   "power": 60,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "hit",
   "desc": "正面の相手に威力60の攻撃。"
  },
  {
   "id": "ground_x09",
   "name": "ガイアラッシュ",
   "type": "ground",
   "kind": "attack",
   "power": 30,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "multi",
   "hits": [
    2,
    4
   ],
   "desc": "正面の相手に威力30の攻撃。2〜4回連続で攻撃。"
  },
  {
   "id": "ground_x10",
   "name": "じわれクロー",
   "type": "ground",
   "kind": "attack",
   "power": 75,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "claw",
   "crit": true,
   "desc": "正面の相手に威力75の攻撃。急所に当たりやすい。"
  },
  {
   "id": "ground_x11",
   "name": "だいちスナイプ",
   "type": "ground",
   "kind": "attack",
   "power": 80,
   "tier": 3,
   "target": "lowest",
   "missRisk": 0.3,
   "fx": "mud",
   "desc": "一番HPが少ない相手に威力80の攻撃。"
  },
  {
   "id": "ground_x12",
   "name": "ガイアファング",
   "type": "ground",
   "kind": "attack",
   "power": 95,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "bite",
   "desc": "正面の相手に威力95の攻撃。"
  },
  {
   "id": "ground_x13",
   "name": "だいちビーム",
   "type": "ground",
   "kind": "attack",
   "power": 90,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "beam",
   "desc": "正面の相手に威力90の攻撃。"
  },
  {
   "id": "ground_x14",
   "name": "じわれウェーブ",
   "type": "ground",
   "kind": "attack",
   "power": 100,
   "tier": 5,
   "target": "all",
   "missRisk": 0.8,
   "fx": "quake",
   "desc": "相手全体に威力100の攻撃。"
  },
  {
   "id": "ground_x15",
   "name": "ガイアストーム",
   "type": "ground",
   "kind": "attack",
   "power": 100,
   "tier": 5,
   "target": "all",
   "missRisk": 0.8,
   "fx": "quake",
   "desc": "相手全体に威力100の攻撃。"
  },
  {
   "id": "ground_x16",
   "name": "グランドオーラ",
   "type": "ground",
   "power": 0,
   "tier": 4,
   "missRisk": 0.55,
   "kind": "buff",
   "target": "allies",
   "stats": {
    "atk": 1
   },
   "fx": "buff",
   "desc": "味方全員のこうげきを1段階上げる。"
  },
  {
   "id": "ground_x17",
   "name": "だいちのろい",
   "type": "ground",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "debuff",
   "target": "all",
   "stats": {
    "atk": -1
   },
   "fx": "debuff",
   "desc": "相手全員のこうげきを1段階下げる。"
  },
  {
   "id": "flying_x01",
   "name": "かぜファング",
   "type": "flying",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "bite",
   "desc": "正面の相手に威力40の攻撃。"
  },
  {
   "id": "flying_x02",
   "name": "ウイングショット",
   "type": "flying",
   "kind": "attack",
   "power": 45,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "wind",
   "desc": "正面の相手に威力45の攻撃。"
  },
  {
   "id": "flying_x03",
   "name": "ウイングスピン",
   "type": "flying",
   "kind": "attack",
   "power": 30,
   "tier": 1,
   "target": "all",
   "missRisk": 0.0,
   "fx": "storm",
   "desc": "相手全体に威力30の攻撃。"
  },
  {
   "id": "flying_x04",
   "name": "スカイアロー",
   "type": "flying",
   "kind": "attack",
   "power": 15,
   "tier": 1,
   "target": "random",
   "missRisk": 0.0,
   "fx": "wind",
   "hits": [
    2,
    3
   ],
   "desc": "ランダムな相手に威力15の攻撃。2〜3回連続で攻撃。"
  },
  {
   "id": "flying_x05",
   "name": "スカイキック",
   "type": "flying",
   "kind": "attack",
   "power": 50,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "kick",
   "desc": "正面の相手に威力50の攻撃。"
  },
  {
   "id": "flying_x06",
   "name": "エアロダイス",
   "type": "flying",
   "kind": "attack",
   "power": 30,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "diceScale": 6,
   "fx": "dice",
   "desc": "正面の相手に威力30＋出目×6の攻撃。"
  },
  {
   "id": "flying_x07",
   "name": "スカイスラッシュ",
   "type": "flying",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "slash",
   "crit": true,
   "desc": "正面の相手に威力55の攻撃。急所に当たりやすい。"
  },
  {
   "id": "flying_x08",
   "name": "はやてパンチ",
   "type": "flying",
   "kind": "attack",
   "power": 50,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "punch",
   "desc": "正面の相手に威力50の攻撃。"
  },
  {
   "id": "flying_x09",
   "name": "エアロラッシュ",
   "type": "flying",
   "kind": "attack",
   "power": 25,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "multi",
   "hits": [
    2,
    4
   ],
   "desc": "正面の相手に威力25の攻撃。2〜4回連続で攻撃。"
  },
  {
   "id": "flying_x10",
   "name": "かぜドレイン",
   "type": "flying",
   "kind": "attack",
   "power": 70,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "drain",
   "drain": 0.5,
   "desc": "正面の相手に威力70の攻撃。与えたダメージの50%回復。"
  },
  {
   "id": "flying_x11",
   "name": "はやてクラッシュ",
   "type": "flying",
   "kind": "attack",
   "power": 65,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "blast",
   "statusBoost": true,
   "desc": "正面の相手に威力65の攻撃。相手が状態異常だと威力2倍。"
  },
  {
   "id": "flying_x12",
   "name": "つばさストーム",
   "type": "flying",
   "kind": "attack",
   "power": 80,
   "tier": 4,
   "target": "all",
   "missRisk": 0.55,
   "fx": "storm",
   "desc": "相手全体に威力80の攻撃。"
  },
  {
   "id": "flying_x13",
   "name": "エアロインパクト",
   "type": "flying",
   "kind": "attack",
   "power": 105,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "blast",
   "recoil": 0.33,
   "desc": "正面の相手に威力105の攻撃。与えたダメージの33%を受ける。"
  },
  {
   "id": "flying_x14",
   "name": "つばさボム",
   "type": "flying",
   "kind": "attack",
   "power": 125,
   "tier": 5,
   "target": "random",
   "missRisk": 0.8,
   "fx": "blast",
   "desc": "ランダムな相手に威力125の攻撃。"
  },
  {
   "id": "flying_x15",
   "name": "かぜブレイク",
   "type": "flying",
   "kind": "attack",
   "power": 120,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "blast",
   "selfStats": {
    "def": -1
   },
   "desc": "正面の相手に威力120の攻撃。使うと自分のぼうぎょが1段階下がる。"
  },
  {
   "id": "flying_x16",
   "name": "そらリフレッシュ",
   "type": "flying",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "cleanse",
   "target": "allies",
   "fx": "cleanse",
   "desc": "味方全員の状態異常と能力ダウンを治す。"
  },
  {
   "id": "flying_x17",
   "name": "そらオーラ",
   "type": "flying",
   "power": 0,
   "tier": 4,
   "missRisk": 0.55,
   "kind": "buff",
   "target": "allies",
   "stats": {
    "atk": 1
   },
   "fx": "buff",
   "desc": "味方全員のこうげきを1段階上げる。"
  },
  {
   "id": "psychic_x01",
   "name": "ミスティックアロー",
   "type": "psychic",
   "kind": "attack",
   "power": 15,
   "tier": 1,
   "target": "random",
   "missRisk": 0.0,
   "fx": "psy",
   "hits": [
    2,
    3
   ],
   "desc": "ランダムな相手に威力15の攻撃。2〜3回連続で攻撃。"
  },
  {
   "id": "psychic_x02",
   "name": "サイコファング",
   "type": "psychic",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "bite",
   "desc": "正面の相手に威力40の攻撃。"
  },
  {
   "id": "psychic_x03",
   "name": "サイコタックル",
   "type": "psychic",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "hit",
   "desc": "正面の相手に威力40の攻撃。"
  },
  {
   "id": "psychic_x04",
   "name": "ミラクルラッシュ",
   "type": "psychic",
   "kind": "attack",
   "power": 15,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "multi",
   "hits": [
    2,
    4
   ],
   "desc": "正面の相手に威力15の攻撃。2〜4回連続で攻撃。"
  },
  {
   "id": "psychic_x05",
   "name": "ちょうのうスピン",
   "type": "psychic",
   "kind": "attack",
   "power": 40,
   "tier": 2,
   "target": "all",
   "missRisk": 0.1,
   "fx": "psy",
   "status": "sleep",
   "chance": 0.2,
   "desc": "相手全体に威力40の攻撃。20%でねむりにする。"
  },
  {
   "id": "psychic_x06",
   "name": "ミラクルクロー",
   "type": "psychic",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "claw",
   "crit": true,
   "desc": "正面の相手に威力55の攻撃。急所に当たりやすい。"
  },
  {
   "id": "psychic_x07",
   "name": "ミラクルウェーブ",
   "type": "psychic",
   "kind": "attack",
   "power": 40,
   "tier": 2,
   "target": "all",
   "missRisk": 0.1,
   "fx": "psy",
   "status": "sleep",
   "chance": 0.15,
   "desc": "相手全体に威力40の攻撃。15%でねむりにする。"
  },
  {
   "id": "psychic_x08",
   "name": "ミスティックスナイプ",
   "type": "psychic",
   "kind": "attack",
   "power": 50,
   "tier": 2,
   "target": "lowest",
   "missRisk": 0.1,
   "fx": "psy",
   "desc": "一番HPが少ない相手に威力50の攻撃。"
  },
  {
   "id": "psychic_x09",
   "name": "コズミックキック",
   "type": "psychic",
   "kind": "attack",
   "power": 75,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "kick",
   "status": "sleep",
   "chance": 0.15,
   "desc": "正面の相手に威力75の攻撃。15%でねむりにする。"
  },
  {
   "id": "psychic_x10",
   "name": "マインドレベルアタック",
   "type": "psychic",
   "kind": "attack",
   "power": 1,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "psy",
   "fixedLevel": true,
   "desc": "正面の相手に自分のレベルと同じダメージを与える攻撃。"
  },
  {
   "id": "psychic_x11",
   "name": "コズミックカウンター",
   "type": "psychic",
   "kind": "attack",
   "power": 70,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "punch",
   "lowHpBoost": true,
   "desc": "正面の相手に威力70の攻撃。自分のHPが1/3以下だと威力2倍。"
  },
  {
   "id": "psychic_x12",
   "name": "ルナパンチ",
   "type": "psychic",
   "kind": "attack",
   "power": 90,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "punch",
   "desc": "正面の相手に威力90の攻撃。"
  },
  {
   "id": "psychic_x13",
   "name": "テレパスダイス",
   "type": "psychic",
   "kind": "attack",
   "power": 50,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "diceScale": 11,
   "fx": "dice",
   "desc": "正面の相手に威力50＋出目×11の攻撃。"
  },
  {
   "id": "psychic_x14",
   "name": "ちょうのうブレイク",
   "type": "psychic",
   "kind": "attack",
   "power": 135,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "blast",
   "selfStats": {
    "def": -1
   },
   "status": "sleep",
   "chance": 0.2,
   "desc": "正面の相手に威力135の攻撃。20%でねむりにする。使うと自分のぼうぎょが1段階下がる。"
  },
  {
   "id": "psychic_x15",
   "name": "ルナボム",
   "type": "psychic",
   "kind": "attack",
   "power": 135,
   "tier": 5,
   "target": "random",
   "missRisk": 0.8,
   "fx": "blast",
   "status": "sleep",
   "chance": 0.1,
   "desc": "ランダムな相手に威力135の攻撃。10%でねむりにする。"
  },
  {
   "id": "psychic_x16",
   "name": "テレパスリフレッシュ",
   "type": "psychic",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "cleanse",
   "target": "allies",
   "fx": "cleanse",
   "desc": "味方全員の状態異常と能力ダウンを治す。"
  },
  {
   "id": "psychic_x17",
   "name": "マインドケア",
   "type": "psychic",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "heal",
   "target": "lowestAlly",
   "pct": 0.45,
   "fx": "heal",
   "desc": "いちばんHPが少ない味方のHPを45%回復する。"
  },
  {
   "id": "bug_x01",
   "name": "スウォームダイス",
   "type": "bug",
   "kind": "attack",
   "power": 25,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "diceScale": 5,
   "fx": "dice",
   "desc": "正面の相手に威力25＋出目×5の攻撃。"
  },
  {
   "id": "bug_x02",
   "name": "シザーファング",
   "type": "bug",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "bite",
   "status": "poison",
   "chance": 0.1,
   "desc": "正面の相手に威力40の攻撃。10%でどくにする。"
  },
  {
   "id": "bug_x03",
   "name": "ホーンキック",
   "type": "bug",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "kick",
   "desc": "正面の相手に威力40の攻撃。"
  },
  {
   "id": "bug_x04",
   "name": "むしタックル",
   "type": "bug",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "hit",
   "desc": "正面の相手に威力40の攻撃。"
  },
  {
   "id": "bug_x05",
   "name": "ホーンラッシュ",
   "type": "bug",
   "kind": "attack",
   "power": 20,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "multi",
   "hits": [
    2,
    4
   ],
   "desc": "正面の相手に威力20の攻撃。2〜4回連続で攻撃。"
  },
  {
   "id": "bug_x06",
   "name": "はりのパンチ",
   "type": "bug",
   "kind": "attack",
   "power": 60,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "punch",
   "desc": "正面の相手に威力60の攻撃。"
  },
  {
   "id": "bug_x07",
   "name": "カマキリアロー",
   "type": "bug",
   "kind": "attack",
   "power": 20,
   "tier": 2,
   "target": "random",
   "missRisk": 0.1,
   "fx": "sting",
   "hits": [
    2,
    3
   ],
   "desc": "ランダムな相手に威力20の攻撃。2〜3回連続で攻撃。"
  },
  {
   "id": "bug_x08",
   "name": "ホーンスラッシュ",
   "type": "bug",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "slash",
   "crit": true,
   "desc": "正面の相手に威力55の攻撃。急所に当たりやすい。"
  },
  {
   "id": "bug_x09",
   "name": "カマキリスナイプ",
   "type": "bug",
   "kind": "attack",
   "power": 75,
   "tier": 3,
   "target": "lowest",
   "missRisk": 0.3,
   "fx": "sting",
   "status": "poison",
   "chance": 0.2,
   "desc": "一番HPが少ない相手に威力75の攻撃。20%でどくにする。"
  },
  {
   "id": "bug_x10",
   "name": "むしレベルアタック",
   "type": "bug",
   "kind": "attack",
   "power": 1,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "sting",
   "fixedLevel": true,
   "desc": "正面の相手に自分のレベルと同じダメージを与える攻撃。"
  },
  {
   "id": "bug_x11",
   "name": "ホーンボム",
   "type": "bug",
   "kind": "attack",
   "power": 80,
   "tier": 3,
   "target": "random",
   "missRisk": 0.3,
   "fx": "blast",
   "status": "poison",
   "chance": 0.15,
   "desc": "ランダムな相手に威力80の攻撃。15%でどくにする。"
  },
  {
   "id": "bug_x12",
   "name": "はりのクロー",
   "type": "bug",
   "kind": "attack",
   "power": 85,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "claw",
   "crit": true,
   "desc": "正面の相手に威力85の攻撃。急所に当たりやすい。"
  },
  {
   "id": "bug_x13",
   "name": "クモインパクト",
   "type": "bug",
   "kind": "attack",
   "power": 105,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "blast",
   "recoil": 0.33,
   "status": "poison",
   "chance": 0.2,
   "desc": "正面の相手に威力105の攻撃。20%でどくにする。与えたダメージの33%を受ける。"
  },
  {
   "id": "bug_x14",
   "name": "バグブレイク",
   "type": "bug",
   "kind": "attack",
   "power": 125,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "blast",
   "selfStats": {
    "def": -1
   },
   "desc": "正面の相手に威力125の攻撃。使うと自分のぼうぎょが1段階下がる。"
  },
  {
   "id": "bug_x15",
   "name": "ビートルストーム",
   "type": "bug",
   "kind": "attack",
   "power": 100,
   "tier": 5,
   "target": "all",
   "missRisk": 0.8,
   "fx": "swarm",
   "desc": "相手全体に威力100の攻撃。"
  },
  {
   "id": "bug_x16",
   "name": "スウォームオーラ",
   "type": "bug",
   "power": 0,
   "tier": 4,
   "missRisk": 0.55,
   "kind": "buff",
   "target": "allies",
   "stats": {
    "atk": 1
   },
   "fx": "buff",
   "desc": "味方全員のこうげきを1段階上げる。"
  },
  {
   "id": "bug_x17",
   "name": "シザーガード",
   "type": "bug",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "buff",
   "target": "allies",
   "stats": {
    "def": 1
   },
   "fx": "buff",
   "desc": "味方全員のぼうぎょを1段階上げる。"
  },
  {
   "id": "rock_x01",
   "name": "かせきキック",
   "type": "rock",
   "kind": "attack",
   "power": 45,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "kick",
   "desc": "正面の相手に威力45の攻撃。"
  },
  {
   "id": "rock_x02",
   "name": "がけショット",
   "type": "rock",
   "kind": "attack",
   "power": 35,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "rock",
   "desc": "正面の相手に威力35の攻撃。"
  },
  {
   "id": "rock_x03",
   "name": "かせきタックル",
   "type": "rock",
   "kind": "attack",
   "power": 35,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "hit",
   "desc": "正面の相手に威力35の攻撃。"
  },
  {
   "id": "rock_x04",
   "name": "メテオアロー",
   "type": "rock",
   "kind": "attack",
   "power": 20,
   "tier": 1,
   "target": "random",
   "missRisk": 0.0,
   "fx": "rock",
   "hits": [
    2,
    3
   ],
   "desc": "ランダムな相手に威力20の攻撃。2〜3回連続で攻撃。"
  },
  {
   "id": "rock_x05",
   "name": "ロッククラッシュ",
   "type": "rock",
   "kind": "attack",
   "power": 60,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "blast",
   "statusBoost": true,
   "desc": "正面の相手に威力60の攻撃。相手が状態異常だと威力2倍。"
  },
  {
   "id": "rock_x06",
   "name": "ストーンドレイン",
   "type": "rock",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "drain",
   "drain": 0.5,
   "desc": "正面の相手に威力55の攻撃。与えたダメージの50%回復。"
  },
  {
   "id": "rock_x07",
   "name": "がんせきスラッシュ",
   "type": "rock",
   "kind": "attack",
   "power": 50,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "slash",
   "crit": true,
   "desc": "正面の相手に威力50の攻撃。急所に当たりやすい。"
  },
  {
   "id": "rock_x08",
   "name": "ストーンクロー",
   "type": "rock",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "claw",
   "crit": true,
   "desc": "正面の相手に威力55の攻撃。急所に当たりやすい。"
  },
  {
   "id": "rock_x09",
   "name": "ボルダーダイス",
   "type": "rock",
   "kind": "attack",
   "power": 45,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "diceScale": 10,
   "fx": "dice",
   "desc": "正面の相手に威力45＋出目×10の攻撃。"
  },
  {
   "id": "rock_x10",
   "name": "ボルダーボム",
   "type": "rock",
   "kind": "attack",
   "power": 70,
   "tier": 3,
   "target": "random",
   "missRisk": 0.3,
   "fx": "blast",
   "desc": "ランダムな相手に威力70の攻撃。"
  },
  {
   "id": "rock_x11",
   "name": "メテオレベルアタック",
   "type": "rock",
   "kind": "attack",
   "power": 1,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "rock",
   "fixedLevel": true,
   "desc": "正面の相手に自分のレベルと同じダメージを与える攻撃。"
  },
  {
   "id": "rock_x12",
   "name": "いしころファング",
   "type": "rock",
   "kind": "attack",
   "power": 95,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "bite",
   "desc": "正面の相手に威力95の攻撃。"
  },
  {
   "id": "rock_x13",
   "name": "ストーンウェーブ",
   "type": "rock",
   "kind": "attack",
   "power": 70,
   "tier": 4,
   "target": "all",
   "missRisk": 0.55,
   "fx": "rockfall",
   "desc": "相手全体に威力70の攻撃。"
  },
  {
   "id": "rock_x14",
   "name": "ストーンインパクト",
   "type": "rock",
   "kind": "attack",
   "power": 150,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "blast",
   "recoil": 0.33,
   "desc": "正面の相手に威力150の攻撃。与えたダメージの33%を受ける。"
  },
  {
   "id": "rock_x15",
   "name": "ストーンブレイク",
   "type": "rock",
   "kind": "attack",
   "power": 120,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "blast",
   "selfStats": {
    "def": -1
   },
   "desc": "正面の相手に威力120の攻撃。使うと自分のぼうぎょが1段階下がる。"
  },
  {
   "id": "rock_x16",
   "name": "メテオミスト",
   "type": "rock",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "debuff",
   "target": "all",
   "stats": {
    "def": -1
   },
   "fx": "debuff",
   "desc": "相手全員のぼうぎょを1段階下げる。"
  },
  {
   "id": "rock_x17",
   "name": "ストーンのまい",
   "type": "rock",
   "power": 0,
   "tier": 3,
   "missRisk": 0.3,
   "kind": "buff",
   "target": "self",
   "stats": {
    "atk": 1,
    "spd": 1
   },
   "fx": "buff",
   "desc": "自分のこうげきを1段階・すばやさを1段階上げる。"
  },
  {
   "id": "ghost_x01",
   "name": "ファントムダイス",
   "type": "ghost",
   "kind": "attack",
   "power": 20,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "diceScale": 4,
   "fx": "dice",
   "desc": "正面の相手に威力20＋出目×4の攻撃。"
  },
  {
   "id": "ghost_x02",
   "name": "ファントムタックル",
   "type": "ghost",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "hit",
   "desc": "正面の相手に威力40の攻撃。"
  },
  {
   "id": "ghost_x03",
   "name": "ゴーストキック",
   "type": "ghost",
   "kind": "attack",
   "power": 45,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "kick",
   "desc": "正面の相手に威力45の攻撃。"
  },
  {
   "id": "ghost_x04",
   "name": "ソウルスピン",
   "type": "ghost",
   "kind": "attack",
   "power": 25,
   "tier": 1,
   "target": "all",
   "missRisk": 0.0,
   "fx": "shadow",
   "desc": "相手全体に威力25の攻撃。"
  },
  {
   "id": "ghost_x05",
   "name": "ソウルスラッシュ",
   "type": "ghost",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "slash",
   "crit": true,
   "status": "burn",
   "chance": 0.1,
   "desc": "正面の相手に威力55の攻撃。10%でやけどにする。急所に当たりやすい。"
  },
  {
   "id": "ghost_x06",
   "name": "かげドレイン",
   "type": "ghost",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "drain",
   "drain": 0.5,
   "status": "burn",
   "chance": 0.1,
   "desc": "正面の相手に威力55の攻撃。10%でやけどにする。与えたダメージの50%回復。"
  },
  {
   "id": "ghost_x07",
   "name": "よみアロー",
   "type": "ghost",
   "kind": "attack",
   "power": 25,
   "tier": 2,
   "target": "random",
   "missRisk": 0.1,
   "fx": "shadow",
   "hits": [
    2,
    3
   ],
   "desc": "ランダムな相手に威力25の攻撃。2〜3回連続で攻撃。"
  },
  {
   "id": "ghost_x08",
   "name": "シャドーウェーブ",
   "type": "ghost",
   "kind": "attack",
   "power": 40,
   "tier": 2,
   "target": "all",
   "missRisk": 0.1,
   "fx": "shadow",
   "status": "burn",
   "chance": 0.15,
   "desc": "相手全体に威力40の攻撃。15%でやけどにする。"
  },
  {
   "id": "ghost_x09",
   "name": "ゴーストラッシュ",
   "type": "ghost",
   "kind": "attack",
   "power": 30,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "multi",
   "hits": [
    2,
    4
   ],
   "desc": "正面の相手に威力30の攻撃。2〜4回連続で攻撃。"
  },
  {
   "id": "ghost_x10",
   "name": "ソウルショット",
   "type": "ghost",
   "kind": "attack",
   "power": 80,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "shadow",
   "desc": "正面の相手に威力80の攻撃。"
  },
  {
   "id": "ghost_x11",
   "name": "かげクラッシュ",
   "type": "ghost",
   "kind": "attack",
   "power": 80,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "blast",
   "statusBoost": true,
   "status": "burn",
   "chance": 0.2,
   "desc": "正面の相手に威力80の攻撃。20%でやけどにする。相手が状態異常だと威力2倍。"
  },
  {
   "id": "ghost_x12",
   "name": "シャドーパンチ",
   "type": "ghost",
   "kind": "attack",
   "power": 85,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "punch",
   "status": "burn",
   "chance": 0.1,
   "desc": "正面の相手に威力85の攻撃。10%でやけどにする。"
  },
  {
   "id": "ghost_x13",
   "name": "ファントムクロー",
   "type": "ghost",
   "kind": "attack",
   "power": 90,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "claw",
   "crit": true,
   "status": "burn",
   "chance": 0.1,
   "desc": "正面の相手に威力90の攻撃。10%でやけどにする。急所に当たりやすい。"
  },
  {
   "id": "ghost_x14",
   "name": "よみブレイク",
   "type": "ghost",
   "kind": "attack",
   "power": 135,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "blast",
   "selfStats": {
    "def": -1
   },
   "status": "burn",
   "chance": 0.1,
   "desc": "正面の相手に威力135の攻撃。10%でやけどにする。使うと自分のぼうぎょが1段階下がる。"
  },
  {
   "id": "ghost_x15",
   "name": "ソウルビーム",
   "type": "ghost",
   "kind": "attack",
   "power": 105,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "beam",
   "status": "burn",
   "chance": 0.15,
   "desc": "正面の相手に威力105の攻撃。15%でやけどにする。"
  },
  {
   "id": "ghost_x16",
   "name": "かげリフレッシュ",
   "type": "ghost",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "cleanse",
   "target": "allies",
   "fx": "cleanse",
   "desc": "味方全員の状態異常と能力ダウンを治す。"
  },
  {
   "id": "ghost_x17",
   "name": "おばけケア",
   "type": "ghost",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "heal",
   "target": "lowestAlly",
   "pct": 0.45,
   "fx": "heal",
   "desc": "いちばんHPが少ない味方のHPを45%回復する。"
  },
  {
   "id": "dragon_x01",
   "name": "ドレイクラッシュ",
   "type": "dragon",
   "kind": "attack",
   "power": 15,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "multi",
   "hits": [
    2,
    4
   ],
   "desc": "正面の相手に威力15の攻撃。2〜4回連続で攻撃。"
  },
  {
   "id": "dragon_x02",
   "name": "りゅうこつスピン",
   "type": "dragon",
   "kind": "attack",
   "power": 25,
   "tier": 1,
   "target": "all",
   "missRisk": 0.0,
   "fx": "dragon",
   "desc": "相手全体に威力25の攻撃。"
  },
  {
   "id": "dragon_x03",
   "name": "りゅうせいパンチ",
   "type": "dragon",
   "kind": "attack",
   "power": 45,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "punch",
   "desc": "正面の相手に威力45の攻撃。"
  },
  {
   "id": "dragon_x04",
   "name": "りゅうおうアロー",
   "type": "dragon",
   "kind": "attack",
   "power": 20,
   "tier": 1,
   "target": "random",
   "missRisk": 0.0,
   "fx": "dragon",
   "hits": [
    2,
    3
   ],
   "desc": "ランダムな相手に威力20の攻撃。2〜3回連続で攻撃。"
  },
  {
   "id": "dragon_x05",
   "name": "りゅうこつクロー",
   "type": "dragon",
   "kind": "attack",
   "power": 60,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "claw",
   "crit": true,
   "desc": "正面の相手に威力60の攻撃。急所に当たりやすい。"
  },
  {
   "id": "dragon_x06",
   "name": "りゅうせいスラッシュ",
   "type": "dragon",
   "kind": "attack",
   "power": 50,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "slash",
   "crit": true,
   "desc": "正面の相手に威力50の攻撃。急所に当たりやすい。"
  },
  {
   "id": "dragon_x07",
   "name": "ワイバーンスナイプ",
   "type": "dragon",
   "kind": "attack",
   "power": 60,
   "tier": 2,
   "target": "lowest",
   "missRisk": 0.1,
   "fx": "dragon",
   "desc": "一番HPが少ない相手に威力60の攻撃。"
  },
  {
   "id": "dragon_x08",
   "name": "ワイバーンボム",
   "type": "dragon",
   "kind": "attack",
   "power": 60,
   "tier": 2,
   "target": "random",
   "missRisk": 0.1,
   "fx": "blast",
   "desc": "ランダムな相手に威力60の攻撃。"
  },
  {
   "id": "dragon_x09",
   "name": "ドラゴンタックル",
   "type": "dragon",
   "kind": "attack",
   "power": 70,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "hit",
   "desc": "正面の相手に威力70の攻撃。"
  },
  {
   "id": "dragon_x10",
   "name": "ドラゴンビーム",
   "type": "dragon",
   "kind": "attack",
   "power": 65,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "beam",
   "desc": "正面の相手に威力65の攻撃。"
  },
  {
   "id": "dragon_x11",
   "name": "りゅうこつドレイン",
   "type": "dragon",
   "kind": "attack",
   "power": 60,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "drain",
   "drain": 0.5,
   "desc": "正面の相手に威力60の攻撃。与えたダメージの50%回復。"
  },
  {
   "id": "dragon_x12",
   "name": "ワイバーンファング",
   "type": "dragon",
   "kind": "attack",
   "power": 95,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "bite",
   "desc": "正面の相手に威力95の攻撃。"
  },
  {
   "id": "dragon_x13",
   "name": "りゅうじんダイス",
   "type": "dragon",
   "kind": "attack",
   "power": 50,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "diceScale": 11,
   "fx": "dice",
   "desc": "正面の相手に威力50＋出目×11の攻撃。"
  },
  {
   "id": "dragon_x14",
   "name": "ドレイクブレイク",
   "type": "dragon",
   "kind": "attack",
   "power": 145,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "blast",
   "selfStats": {
    "def": -1
   },
   "desc": "正面の相手に威力145の攻撃。使うと自分のぼうぎょが1段階下がる。"
  },
  {
   "id": "dragon_x15",
   "name": "りゅうおうインパクト",
   "type": "dragon",
   "kind": "attack",
   "power": 125,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "blast",
   "recoil": 0.33,
   "desc": "正面の相手に威力125の攻撃。与えたダメージの33%を受ける。"
  },
  {
   "id": "dragon_x16",
   "name": "りゅうこつガード",
   "type": "dragon",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "buff",
   "target": "allies",
   "stats": {
    "def": 1
   },
   "fx": "buff",
   "desc": "味方全員のぼうぎょを1段階上げる。"
  },
  {
   "id": "dragon_x17",
   "name": "りゅうケア",
   "type": "dragon",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "heal",
   "target": "lowestAlly",
   "pct": 0.45,
   "fx": "heal",
   "desc": "いちばんHPが少ない味方のHPを45%回復する。"
  },
  {
   "id": "dark_x01",
   "name": "しっこくパンチ",
   "type": "dark",
   "kind": "attack",
   "power": 45,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "punch",
   "desc": "正面の相手に威力45の攻撃。"
  },
  {
   "id": "dark_x02",
   "name": "しっこくスピン",
   "type": "dark",
   "kind": "attack",
   "power": 30,
   "tier": 1,
   "target": "all",
   "missRisk": 0.0,
   "fx": "dark",
   "desc": "相手全体に威力30の攻撃。"
  },
  {
   "id": "dark_x03",
   "name": "しっこくラッシュ",
   "type": "dark",
   "kind": "attack",
   "power": 15,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "multi",
   "hits": [
    2,
    4
   ],
   "desc": "正面の相手に威力15の攻撃。2〜4回連続で攻撃。"
  },
  {
   "id": "dark_x04",
   "name": "あんこくタックル",
   "type": "dark",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "hit",
   "desc": "正面の相手に威力40の攻撃。"
  },
  {
   "id": "dark_x05",
   "name": "わるのウェーブ",
   "type": "dark",
   "kind": "attack",
   "power": 50,
   "tier": 2,
   "target": "all",
   "missRisk": 0.1,
   "fx": "dark",
   "desc": "相手全体に威力50の攻撃。"
  },
  {
   "id": "dark_x06",
   "name": "ブラックスラッシュ",
   "type": "dark",
   "kind": "attack",
   "power": 60,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "slash",
   "crit": true,
   "desc": "正面の相手に威力60の攻撃。急所に当たりやすい。"
  },
  {
   "id": "dark_x07",
   "name": "ずるがしショット",
   "type": "dark",
   "kind": "attack",
   "power": 50,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "dark",
   "desc": "正面の相手に威力50の攻撃。"
  },
  {
   "id": "dark_x08",
   "name": "ずるがしクラッシュ",
   "type": "dark",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "blast",
   "statusBoost": true,
   "desc": "正面の相手に威力55の攻撃。相手が状態異常だと威力2倍。"
  },
  {
   "id": "dark_x09",
   "name": "イビルクロー",
   "type": "dark",
   "kind": "attack",
   "power": 70,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "claw",
   "crit": true,
   "desc": "正面の相手に威力70の攻撃。急所に当たりやすい。"
  },
  {
   "id": "dark_x10",
   "name": "わるのカウンター",
   "type": "dark",
   "kind": "attack",
   "power": 65,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "punch",
   "lowHpBoost": true,
   "desc": "正面の相手に威力65の攻撃。自分のHPが1/3以下だと威力2倍。"
  },
  {
   "id": "dark_x11",
   "name": "ダークスナイプ",
   "type": "dark",
   "kind": "attack",
   "power": 75,
   "tier": 3,
   "target": "lowest",
   "missRisk": 0.3,
   "fx": "dark",
   "desc": "一番HPが少ない相手に威力75の攻撃。"
  },
  {
   "id": "dark_x12",
   "name": "ずるがしインパクト",
   "type": "dark",
   "kind": "attack",
   "power": 115,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "blast",
   "recoil": 0.33,
   "desc": "正面の相手に威力115の攻撃。与えたダメージの33%を受ける。"
  },
  {
   "id": "dark_x13",
   "name": "ならくボム",
   "type": "dark",
   "kind": "attack",
   "power": 95,
   "tier": 4,
   "target": "random",
   "missRisk": 0.55,
   "fx": "blast",
   "desc": "ランダムな相手に威力95の攻撃。"
  },
  {
   "id": "dark_x14",
   "name": "やみビーム",
   "type": "dark",
   "kind": "attack",
   "power": 125,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "beam",
   "desc": "正面の相手に威力125の攻撃。"
  },
  {
   "id": "dark_x15",
   "name": "ダークストーム",
   "type": "dark",
   "kind": "attack",
   "power": 100,
   "tier": 5,
   "target": "all",
   "missRisk": 0.8,
   "fx": "dark",
   "desc": "相手全体に威力100の攻撃。"
  },
  {
   "id": "dark_x16",
   "name": "イビルオーラ",
   "type": "dark",
   "power": 0,
   "tier": 4,
   "missRisk": 0.55,
   "kind": "buff",
   "target": "allies",
   "stats": {
    "atk": 1
   },
   "fx": "buff",
   "desc": "味方全員のこうげきを1段階上げる。"
  },
  {
   "id": "dark_x17",
   "name": "ならくガード",
   "type": "dark",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "buff",
   "target": "allies",
   "stats": {
    "def": 1
   },
   "fx": "buff",
   "desc": "味方全員のぼうぎょを1段階上げる。"
  },
  {
   "id": "steel_x01",
   "name": "はがねラッシュ",
   "type": "steel",
   "kind": "attack",
   "power": 15,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "multi",
   "hits": [
    2,
    4
   ],
   "desc": "正面の相手に威力15の攻撃。2〜4回連続で攻撃。"
  },
  {
   "id": "steel_x02",
   "name": "てっこうパンチ",
   "type": "steel",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "punch",
   "desc": "正面の相手に威力40の攻撃。"
  },
  {
   "id": "steel_x03",
   "name": "アイアンアロー",
   "type": "steel",
   "kind": "attack",
   "power": 20,
   "tier": 1,
   "target": "random",
   "missRisk": 0.0,
   "fx": "metal",
   "hits": [
    2,
    3
   ],
   "desc": "ランダムな相手に威力20の攻撃。2〜3回連続で攻撃。"
  },
  {
   "id": "steel_x04",
   "name": "ぎんのキック",
   "type": "steel",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "kick",
   "desc": "正面の相手に威力40の攻撃。"
  },
  {
   "id": "steel_x05",
   "name": "ぎんのスピン",
   "type": "steel",
   "kind": "attack",
   "power": 40,
   "tier": 2,
   "target": "all",
   "missRisk": 0.1,
   "fx": "metal",
   "desc": "相手全体に威力40の攻撃。"
  },
  {
   "id": "steel_x06",
   "name": "てっこうカウンター",
   "type": "steel",
   "kind": "attack",
   "power": 60,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "punch",
   "lowHpBoost": true,
   "desc": "正面の相手に威力60の攻撃。自分のHPが1/3以下だと威力2倍。"
  },
  {
   "id": "steel_x07",
   "name": "ミスリルタックル",
   "type": "steel",
   "kind": "attack",
   "power": 60,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "hit",
   "desc": "正面の相手に威力60の攻撃。"
  },
  {
   "id": "steel_x08",
   "name": "はがねダイス",
   "type": "steel",
   "kind": "attack",
   "power": 35,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "diceScale": 7,
   "fx": "dice",
   "desc": "正面の相手に威力35＋出目×7の攻撃。"
  },
  {
   "id": "steel_x09",
   "name": "アイアンクラッシュ",
   "type": "steel",
   "kind": "attack",
   "power": 70,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "blast",
   "statusBoost": true,
   "desc": "正面の相手に威力70の攻撃。相手が状態異常だと威力2倍。"
  },
  {
   "id": "steel_x10",
   "name": "アイアンドレイン",
   "type": "steel",
   "kind": "attack",
   "power": 65,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "drain",
   "drain": 0.5,
   "desc": "正面の相手に威力65の攻撃。与えたダメージの50%回復。"
  },
  {
   "id": "steel_x11",
   "name": "アイアンショット",
   "type": "steel",
   "kind": "attack",
   "power": 75,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "metal",
   "desc": "正面の相手に威力75の攻撃。"
  },
  {
   "id": "steel_x12",
   "name": "アイアンビーム",
   "type": "steel",
   "kind": "attack",
   "power": 90,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "beam",
   "desc": "正面の相手に威力90の攻撃。"
  },
  {
   "id": "steel_x13",
   "name": "てっこうインパクト",
   "type": "steel",
   "kind": "attack",
   "power": 110,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "blast",
   "recoil": 0.33,
   "desc": "正面の相手に威力110の攻撃。与えたダメージの33%を受ける。"
  },
  {
   "id": "steel_x14",
   "name": "ミスリルブレイク",
   "type": "steel",
   "kind": "attack",
   "power": 135,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "blast",
   "selfStats": {
    "def": -1
   },
   "desc": "正面の相手に威力135の攻撃。使うと自分のぼうぎょが1段階下がる。"
  },
  {
   "id": "steel_x15",
   "name": "メタルボム",
   "type": "steel",
   "kind": "attack",
   "power": 135,
   "tier": 5,
   "target": "random",
   "missRisk": 0.8,
   "fx": "blast",
   "desc": "ランダムな相手に威力135の攻撃。"
  },
  {
   "id": "steel_x16",
   "name": "アイアンミスト",
   "type": "steel",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "debuff",
   "target": "all",
   "stats": {
    "def": -1
   },
   "fx": "debuff",
   "desc": "相手全員のぼうぎょを1段階下げる。"
  },
  {
   "id": "steel_x17",
   "name": "ギアガード",
   "type": "steel",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "buff",
   "target": "allies",
   "stats": {
    "def": 1
   },
   "fx": "buff",
   "desc": "味方全員のぼうぎょを1段階上げる。"
  },
  {
   "id": "fairy_x01",
   "name": "ほしのラッシュ",
   "type": "fairy",
   "kind": "attack",
   "power": 10,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "multi",
   "hits": [
    2,
    4
   ],
   "desc": "正面の相手に威力10の攻撃。2〜4回連続で攻撃。"
  },
  {
   "id": "fairy_x02",
   "name": "プリズムタックル",
   "type": "fairy",
   "kind": "attack",
   "power": 35,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "hit",
   "desc": "正面の相手に威力35の攻撃。"
  },
  {
   "id": "fairy_x03",
   "name": "キラキラキック",
   "type": "fairy",
   "kind": "attack",
   "power": 35,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "kick",
   "desc": "正面の相手に威力35の攻撃。"
  },
  {
   "id": "fairy_x04",
   "name": "ハートアロー",
   "type": "fairy",
   "kind": "attack",
   "power": 20,
   "tier": 1,
   "target": "random",
   "missRisk": 0.0,
   "fx": "sparkle",
   "hits": [
    2,
    3
   ],
   "desc": "ランダムな相手に威力20の攻撃。2〜3回連続で攻撃。"
  },
  {
   "id": "fairy_x05",
   "name": "ミルキースピン",
   "type": "fairy",
   "kind": "attack",
   "power": 35,
   "tier": 2,
   "target": "all",
   "missRisk": 0.1,
   "fx": "sparkle",
   "desc": "相手全体に威力35の攻撃。"
  },
  {
   "id": "fairy_x06",
   "name": "ピクシーウェーブ",
   "type": "fairy",
   "kind": "attack",
   "power": 40,
   "tier": 2,
   "target": "all",
   "missRisk": 0.1,
   "fx": "sparkle",
   "desc": "相手全体に威力40の攻撃。"
  },
  {
   "id": "fairy_x07",
   "name": "ミルキースナイプ",
   "type": "fairy",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "lowest",
   "missRisk": 0.1,
   "fx": "sparkle",
   "desc": "一番HPが少ない相手に威力55の攻撃。"
  },
  {
   "id": "fairy_x08",
   "name": "プリズムドレイン",
   "type": "fairy",
   "kind": "attack",
   "power": 50,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "drain",
   "drain": 0.5,
   "desc": "正面の相手に威力50の攻撃。与えたダメージの50%回復。"
  },
  {
   "id": "fairy_x09",
   "name": "ようせいダイス",
   "type": "fairy",
   "kind": "attack",
   "power": 40,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "diceScale": 9,
   "fx": "dice",
   "desc": "正面の相手に威力40＋出目×9の攻撃。"
  },
  {
   "id": "fairy_x10",
   "name": "ようせいボム",
   "type": "fairy",
   "kind": "attack",
   "power": 80,
   "tier": 3,
   "target": "random",
   "missRisk": 0.3,
   "fx": "blast",
   "desc": "ランダムな相手に威力80の攻撃。"
  },
  {
   "id": "fairy_x11",
   "name": "ようせいクラッシュ",
   "type": "fairy",
   "kind": "attack",
   "power": 70,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "blast",
   "statusBoost": true,
   "desc": "正面の相手に威力70の攻撃。相手が状態異常だと威力2倍。"
  },
  {
   "id": "fairy_x12",
   "name": "ようせいスラッシュ",
   "type": "fairy",
   "kind": "attack",
   "power": 85,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "slash",
   "crit": true,
   "desc": "正面の相手に威力85の攻撃。急所に当たりやすい。"
  },
  {
   "id": "fairy_x13",
   "name": "ピクシーファング",
   "type": "fairy",
   "kind": "attack",
   "power": 85,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "bite",
   "desc": "正面の相手に威力85の攻撃。"
  },
  {
   "id": "fairy_x14",
   "name": "フェアリーブレイク",
   "type": "fairy",
   "kind": "attack",
   "power": 130,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "blast",
   "selfStats": {
    "def": -1
   },
   "desc": "正面の相手に威力130の攻撃。使うと自分のぼうぎょが1段階下がる。"
  },
  {
   "id": "fairy_x15",
   "name": "プリズムインパクト",
   "type": "fairy",
   "kind": "attack",
   "power": 140,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "blast",
   "recoil": 0.33,
   "desc": "正面の相手に威力140の攻撃。与えたダメージの33%を受ける。"
  },
  {
   "id": "fairy_x16",
   "name": "ピクシーケア",
   "type": "fairy",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "heal",
   "target": "lowestAlly",
   "pct": 0.45,
   "fx": "heal",
   "desc": "いちばんHPが少ない味方のHPを45%回復する。"
  },
  {
   "id": "fairy_x17",
   "name": "ほしのヒール",
   "type": "fairy",
   "power": 0,
   "tier": 3,
   "missRisk": 0.3,
   "kind": "heal",
   "target": "allies",
   "pct": 0.25,
   "fx": "heal",
   "desc": "味方全員のHPを25%回復する。"
  }
 ],
 "monsters": [
  {
   "id": "m001",
   "no": 1,
   "name": "クルリピコ",
   "types": [
    "normal"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 58,
    "atk": 37,
    "def": 49,
    "spd": 51
   },
   "evo": {
    "to": "m002",
    "level": 14
   },
   "stage": 1,
   "learnset": [
    "normal_01",
    "normal_02",
    "normal_03",
    "normal_04",
    "normal_05",
    "normal_08",
    "normal_09",
    "normal_10",
    "fairy_03",
    "fairy_06",
    "normal_x08",
    "normal_x01",
    "normal_x04",
    "normal_x03",
    "normal_x10",
    "normal_x09",
    "ghost_x08",
    "ghost_x03"
   ],
   "desc": "ひろい野原に すむ。げんきな なきごえで なかまを よぶ。",
   "sprite": {
    "seed": 493020052,
    "plan": "blob",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 20
  },
  {
   "id": "m002",
   "no": 2,
   "name": "クルリガル",
   "types": [
    "normal"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 82,
    "atk": 50,
    "def": 71,
    "spd": 68
   },
   "evo": {
    "to": "m003",
    "level": 34
   },
   "stage": 2,
   "learnset": [
    "normal_01",
    "normal_02",
    "normal_03",
    "normal_04",
    "normal_05",
    "normal_08",
    "normal_09",
    "normal_10",
    "fairy_03",
    "fairy_06",
    "normal_x08",
    "normal_x01",
    "normal_x04",
    "normal_x03",
    "normal_x10",
    "normal_x09",
    "ghost_x08",
    "ghost_x03",
    "normal_06",
    "steel_02",
    "steel_05",
    "electric_04",
    "electric_07",
    "normal_x17",
    "normal_x12",
    "normal_x02",
    "ghost_x17",
    "ghost_x01"
   ],
   "desc": "ひとざとの近くに すむ。なにを たべても げんき。",
   "sprite": {
    "seed": 493020052,
    "plan": "blob",
    "size": 2,
    "image": ""
   },
   "expYield": 27
  },
  {
   "id": "m003",
   "no": 3,
   "name": "クルリゴルド",
   "types": [
    "normal",
    "flying"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 106,
    "atk": 65,
    "def": 85,
    "spd": 91
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "normal_01",
    "normal_02",
    "normal_03",
    "normal_04",
    "normal_05",
    "normal_08",
    "normal_09",
    "normal_10",
    "fairy_03",
    "fairy_06",
    "normal_x08",
    "normal_x01",
    "normal_x04",
    "normal_x03",
    "normal_x10",
    "normal_x09",
    "ghost_x08",
    "ghost_x03",
    "normal_06",
    "steel_02",
    "steel_05",
    "electric_04",
    "electric_07",
    "normal_x17",
    "normal_x12",
    "normal_x02",
    "ghost_x17",
    "ghost_x01",
    "normal_07",
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_05",
    "flying_06",
    "flying_07",
    "steel_03",
    "fire_02",
    "fire_05",
    "normal_x16",
    "normal_x15",
    "normal_x14",
    "flying_x09",
    "flying_x04",
    "flying_x01",
    "flying_x13",
    "flying_x12",
    "rock_x08",
    "rock_x04"
   ],
   "desc": "ひろい野原に すむ。げんきな なきごえで なかまを よぶ。はねの おとが ここちよい。",
   "sprite": {
    "seed": 493020052,
    "plan": "blob",
    "size": 3,
    "image": ""
   },
   "expYield": 35
  },
  {
   "id": "m004",
   "no": 4,
   "name": "ホロチュ",
   "types": [
    "normal"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 61,
    "atk": 45,
    "def": 45,
    "spd": 48
   },
   "evo": {
    "to": "m005",
    "level": 15
   },
   "stage": 1,
   "learnset": [
    "normal_01",
    "normal_02",
    "normal_03",
    "normal_04",
    "normal_05",
    "normal_08",
    "normal_09",
    "normal_10",
    "poison_03",
    "poison_01",
    "dark_02",
    "dark_07",
    "electric_02",
    "electric_01",
    "normal_x02",
    "normal_x16",
    "normal_x07",
    "normal_x09",
    "normal_x03",
    "grass_x01",
    "grass_x09"
   ],
   "desc": "ひとざとの近くに すむ。ひとなつっこく すぐに なつく。",
   "sprite": {
    "seed": 1691637001,
    "plan": "quad",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 20
  },
  {
   "id": "m005",
   "no": 5,
   "name": "ホロガー",
   "types": [
    "normal"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 89,
    "atk": 63,
    "def": 62,
    "spd": 63
   },
   "evo": {
    "to": "m006",
    "level": 32
   },
   "stage": 2,
   "learnset": [
    "normal_01",
    "normal_02",
    "normal_03",
    "normal_04",
    "normal_05",
    "normal_08",
    "normal_09",
    "normal_10",
    "poison_03",
    "poison_01",
    "dark_02",
    "dark_07",
    "electric_02",
    "electric_01",
    "normal_x02",
    "normal_x16",
    "normal_x07",
    "normal_x09",
    "normal_x03",
    "grass_x01",
    "grass_x09",
    "normal_06",
    "bug_02",
    "bug_08",
    "ice_08",
    "ice_01",
    "psychic_01",
    "psychic_03",
    "normal_x05",
    "normal_x17",
    "normal_x12",
    "normal_x08",
    "normal_x11",
    "normal_x10",
    "normal_x01",
    "electric_x06",
    "electric_x01"
   ],
   "desc": "くさむらに すむ。まるい からだで ころがって いどうする。",
   "sprite": {
    "seed": 1691637001,
    "plan": "quad",
    "size": 2,
    "image": ""
   },
   "expYield": 28
  },
  {
   "id": "m006",
   "no": 6,
   "name": "ホロドラス",
   "types": [
    "normal"
   ],
   "rarity": 5,
   "legendary": false,
   "base": {
    "hp": 110,
    "atk": 79,
    "def": 80,
    "spd": 88
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "normal_01",
    "normal_02",
    "normal_03",
    "normal_04",
    "normal_05",
    "normal_08",
    "normal_09",
    "normal_10",
    "poison_03",
    "poison_01",
    "dark_02",
    "dark_07",
    "electric_02",
    "electric_01",
    "normal_x02",
    "normal_x16",
    "normal_x07",
    "normal_x09",
    "normal_x03",
    "grass_x01",
    "grass_x09",
    "normal_06",
    "bug_02",
    "bug_08",
    "ice_08",
    "ice_01",
    "psychic_01",
    "psychic_03",
    "normal_x05",
    "normal_x17",
    "normal_x12",
    "normal_x08",
    "normal_x11",
    "normal_x10",
    "normal_x01",
    "electric_x06",
    "electric_x01",
    "normal_07",
    "ground_04",
    "ground_03",
    "fairy_02",
    "fairy_06",
    "ghost_08",
    "ghost_03",
    "normal_x06",
    "normal_x15",
    "normal_x13",
    "fairy_x08",
    "fairy_x04"
   ],
   "desc": "ひとざとの近くに すむ。げんきな なきごえで なかまを よぶ。",
   "sprite": {
    "seed": 1691637001,
    "plan": "quad",
    "size": 3,
    "image": ""
   },
   "expYield": 36
  },
  {
   "id": "m007",
   "no": 7,
   "name": "ポコタン",
   "types": [
    "normal"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 65,
    "atk": 57,
    "def": 49,
    "spd": 44
   },
   "evo": {
    "to": "m008",
    "level": 28
   },
   "stage": 1,
   "learnset": [
    "normal_01",
    "normal_02",
    "normal_03",
    "normal_04",
    "normal_05",
    "normal_08",
    "normal_09",
    "normal_10",
    "dragon_03",
    "dragon_07",
    "electric_03",
    "electric_08",
    "normal_x11",
    "normal_x07",
    "normal_x02",
    "normal_x06",
    "normal_x04",
    "steel_x11",
    "steel_x04"
   ],
   "desc": "ひろい野原に すむ。げんきな なきごえで なかまを よぶ。",
   "sprite": {
    "seed": 172906435,
    "plan": "biped",
    "size": 1,
    "image": ""
   },
   "expYield": 22
  },
  {
   "id": "m008",
   "no": 8,
   "name": "ポコギガント",
   "types": [
    "normal",
    "flying"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 103,
    "atk": 85,
    "def": 78,
    "spd": 66
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "normal_01",
    "normal_02",
    "normal_03",
    "normal_04",
    "normal_05",
    "normal_08",
    "normal_09",
    "normal_10",
    "dragon_03",
    "dragon_07",
    "electric_03",
    "electric_08",
    "normal_x11",
    "normal_x07",
    "normal_x02",
    "normal_x06",
    "normal_x04",
    "steel_x11",
    "steel_x04",
    "normal_06",
    "normal_07",
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_05",
    "flying_06",
    "flying_07",
    "fire_06",
    "fire_04",
    "normal_x03",
    "normal_x01",
    "normal_x05",
    "normal_x17",
    "flying_x08",
    "flying_x13",
    "flying_x06",
    "flying_x05",
    "flying_x02",
    "flying_x15",
    "flying_x17",
    "flying_x16",
    "bug_x13",
    "bug_x03"
   ],
   "desc": "ひとざとの近くに すむ。げんきな なきごえで なかまを よぶ。はねの おとが ここちよい。",
   "sprite": {
    "seed": 172906435,
    "plan": "biped",
    "size": 3,
    "image": ""
   },
   "expYield": 33
  },
  {
   "id": "m009",
   "no": 9,
   "name": "ノラル",
   "types": [
    "normal"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 69,
    "atk": 52,
    "def": 53,
    "spd": 46
   },
   "evo": {
    "to": "m010",
    "level": 27
   },
   "stage": 1,
   "learnset": [
    "normal_01",
    "normal_02",
    "normal_03",
    "normal_04",
    "normal_05",
    "normal_08",
    "normal_09",
    "normal_10",
    "electric_01",
    "electric_07",
    "normal_x11",
    "normal_x09",
    "normal_x07",
    "normal_x03",
    "normal_x01",
    "normal_x17",
    "normal_x06",
    "grass_x07",
    "grass_x16"
   ],
   "desc": "ひとざとの近くに すむ。ひとなつっこく すぐに なつく。",
   "sprite": {
    "seed": 601922032,
    "plan": "quad",
    "size": 1,
    "image": ""
   },
   "expYield": 22
  },
  {
   "id": "m010",
   "no": 10,
   "name": "ノラオーガ",
   "types": [
    "normal"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 102,
    "atk": 79,
    "def": 80,
    "spd": 69
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "normal_01",
    "normal_02",
    "normal_03",
    "normal_04",
    "normal_05",
    "normal_08",
    "normal_09",
    "normal_10",
    "electric_01",
    "electric_07",
    "normal_x11",
    "normal_x09",
    "normal_x07",
    "normal_x03",
    "normal_x01",
    "normal_x17",
    "normal_x06",
    "grass_x07",
    "grass_x16",
    "normal_06",
    "normal_07",
    "rock_07",
    "rock_01",
    "fairy_01",
    "fairy_03",
    "normal_x14",
    "normal_x10",
    "normal_x15",
    "normal_x04",
    "normal_x05",
    "fire_x01",
    "fire_x13"
   ],
   "desc": "まちはずれに すむ。まるい からだで ころがって いどうする。",
   "sprite": {
    "seed": 601922032,
    "plan": "quad",
    "size": 3,
    "image": ""
   },
   "expYield": 33
  },
  {
   "id": "m011",
   "no": 11,
   "name": "ペタッチ",
   "types": [
    "normal"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 81,
    "atk": 49,
    "def": 55,
    "spd": 55
   },
   "evo": {
    "to": "m012",
    "level": 27
   },
   "stage": 1,
   "learnset": [
    "normal_01",
    "normal_02",
    "normal_03",
    "normal_04",
    "normal_05",
    "normal_08",
    "normal_09",
    "normal_10",
    "psychic_01",
    "psychic_08",
    "water_01",
    "water_08",
    "fairy_02",
    "fairy_03",
    "normal_x10",
    "normal_x07",
    "normal_x09",
    "normal_x06",
    "normal_x04",
    "normal_x11",
    "normal_x03",
    "normal_x16",
    "ground_x06",
    "ground_x05"
   ],
   "desc": "くさむらに すむ。ひとなつっこく すぐに なつく。",
   "sprite": {
    "seed": 1869937969,
    "plan": "blob",
    "size": 1,
    "image": ""
   },
   "expYield": 24
  },
  {
   "id": "m012",
   "no": 12,
   "name": "ペタラン",
   "types": [
    "normal",
    "flying"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 117,
    "atk": 75,
    "def": 86,
    "spd": 84
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "normal_01",
    "normal_02",
    "normal_03",
    "normal_04",
    "normal_05",
    "normal_08",
    "normal_09",
    "normal_10",
    "psychic_01",
    "psychic_08",
    "water_01",
    "water_08",
    "fairy_02",
    "fairy_03",
    "normal_x10",
    "normal_x07",
    "normal_x09",
    "normal_x06",
    "normal_x04",
    "normal_x11",
    "normal_x03",
    "normal_x16",
    "ground_x06",
    "ground_x05",
    "normal_06",
    "normal_07",
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_05",
    "flying_06",
    "flying_07",
    "rock_05",
    "rock_02",
    "ice_05",
    "ice_02",
    "normal_x05",
    "normal_x13",
    "normal_x17",
    "flying_x11",
    "flying_x12",
    "flying_x05",
    "flying_x07",
    "flying_x01",
    "fire_x17",
    "fire_x06"
   ],
   "desc": "ひとざとの近くに すむ。なにを たべても げんき。わたりの きせつに なると むれを つくる。",
   "sprite": {
    "seed": 1869937969,
    "plan": "blob",
    "size": 3,
    "image": ""
   },
   "expYield": 36
  },
  {
   "id": "m013",
   "no": 13,
   "name": "ムックット",
   "types": [
    "normal"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 90,
    "atk": 68,
    "def": 70,
    "spd": 76
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "normal_01",
    "normal_02",
    "normal_03",
    "normal_04",
    "normal_05",
    "normal_06",
    "normal_07",
    "normal_08",
    "normal_09",
    "normal_10",
    "bug_04",
    "bug_08",
    "flying_04",
    "flying_05",
    "psychic_05",
    "psychic_07",
    "normal_x17",
    "normal_x08",
    "normal_x06",
    "normal_x01",
    "normal_x14",
    "normal_x16",
    "normal_x05",
    "bug_x13",
    "bug_x02"
   ],
   "desc": "ひとざとの近くに すむ。まるい からだで ころがって いどうする。",
   "sprite": {
    "seed": 294157418,
    "plan": "biped",
    "size": 2,
    "image": ""
   },
   "expYield": 30
  },
  {
   "id": "m014",
   "no": 14,
   "name": "モフミー",
   "types": [
    "normal",
    "fairy"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 112,
    "atk": 85,
    "def": 66,
    "spd": 67
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "normal_01",
    "normal_02",
    "normal_03",
    "normal_04",
    "normal_05",
    "normal_06",
    "normal_07",
    "normal_08",
    "normal_09",
    "normal_10",
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_04",
    "fairy_05",
    "fairy_06",
    "fairy_07",
    "electric_02",
    "electric_01",
    "poison_02",
    "poison_01",
    "ground_03",
    "ground_07",
    "normal_x16",
    "normal_x12",
    "normal_x07",
    "normal_x13",
    "normal_x02",
    "normal_x11",
    "normal_x09",
    "normal_x04",
    "fairy_x15",
    "fairy_x03",
    "fairy_x12",
    "fairy_x07",
    "fairy_x13",
    "fairy_x01",
    "fairy_x16",
    "fairy_x09",
    "water_x04",
    "water_x03"
   ],
   "desc": "ひろい野原に すむ。ひとなつっこく すぐに なつく。みたものを しあわせに する。",
   "sprite": {
    "seed": 2113189691,
    "plan": "quad",
    "size": 2,
    "image": ""
   },
   "expYield": 33
  },
  {
   "id": "m015",
   "no": 15,
   "name": "ズンダグル",
   "types": [
    "normal"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 86,
    "atk": 73,
    "def": 69,
    "spd": 62
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "normal_01",
    "normal_02",
    "normal_03",
    "normal_04",
    "normal_05",
    "normal_06",
    "normal_07",
    "normal_08",
    "normal_09",
    "normal_10",
    "poison_06",
    "poison_02",
    "fairy_03",
    "fairy_01",
    "normal_x11",
    "normal_x07",
    "normal_x10",
    "normal_x17",
    "normal_x09",
    "normal_x01",
    "normal_x14",
    "fighting_x07",
    "fighting_x16"
   ],
   "desc": "まちはずれに すむ。ひとなつっこく すぐに なつく。",
   "sprite": {
    "seed": 1961320478,
    "plan": "quad",
    "size": 2,
    "image": ""
   },
   "expYield": 29
  },
  {
   "id": "m016",
   "no": 16,
   "name": "アグニノン",
   "types": [
    "fire"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 51,
    "atk": 63,
    "def": 44,
    "spd": 45
   },
   "evo": {
    "to": "m017",
    "level": 18
   },
   "stage": 1,
   "learnset": [
    "fire_01",
    "fire_02",
    "fire_03",
    "fire_04",
    "fire_08",
    "fire_09",
    "normal_03",
    "normal_01",
    "normal_04",
    "ghost_01",
    "ghost_04",
    "fire_x11",
    "fire_x07",
    "fire_x10",
    "fire_x04",
    "fire_x01",
    "ground_x17",
    "ground_x10"
   ],
   "desc": "あたたかい岩場に すむ。ひばなを ちらして なわばりを しめす。",
   "sprite": {
    "seed": 1690422015,
    "plan": "quad",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 20
  },
  {
   "id": "m017",
   "no": 17,
   "name": "アグニバス",
   "types": [
    "fire"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 68,
    "atk": 90,
    "def": 59,
    "spd": 66
   },
   "evo": {
    "to": "m018",
    "level": 35
   },
   "stage": 2,
   "learnset": [
    "fire_01",
    "fire_02",
    "fire_03",
    "fire_04",
    "fire_08",
    "fire_09",
    "normal_03",
    "normal_01",
    "normal_04",
    "ghost_01",
    "ghost_04",
    "fire_x11",
    "fire_x07",
    "fire_x10",
    "fire_x04",
    "fire_x01",
    "ground_x17",
    "ground_x10",
    "fire_05",
    "fire_06",
    "normal_08",
    "grass_02",
    "grass_09",
    "fire_x09",
    "fire_x02",
    "fire_x17",
    "flying_x04",
    "flying_x02"
   ],
   "desc": "かざんのふもとに すむ。たいおんは 400ど いじょう。",
   "sprite": {
    "seed": 1690422015,
    "plan": "quad",
    "size": 2,
    "image": ""
   },
   "expYield": 28
  },
  {
   "id": "m018",
   "no": 18,
   "name": "アグニジェネラ",
   "types": [
    "fire",
    "ground"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 92,
    "atk": 112,
    "def": 81,
    "spd": 82
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "fire_01",
    "fire_02",
    "fire_03",
    "fire_04",
    "fire_08",
    "fire_09",
    "normal_03",
    "normal_01",
    "normal_04",
    "ghost_01",
    "ghost_04",
    "fire_x11",
    "fire_x07",
    "fire_x10",
    "fire_x04",
    "fire_x01",
    "ground_x17",
    "ground_x10",
    "fire_05",
    "fire_06",
    "normal_08",
    "grass_02",
    "grass_09",
    "fire_x09",
    "fire_x02",
    "fire_x17",
    "flying_x04",
    "flying_x02",
    "fire_07",
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_05",
    "ground_06",
    "ground_07",
    "normal_05",
    "normal_02",
    "ghost_02",
    "ghost_05",
    "dark_05",
    "dark_03",
    "water_03",
    "water_08",
    "fire_x14",
    "fire_x03",
    "fire_x06",
    "fire_x15",
    "fire_x16",
    "ground_x14",
    "ground_x06",
    "ground_x05",
    "ground_x09",
    "ground_x02",
    "ground_x01",
    "bug_x13",
    "bug_x04"
   ],
   "desc": "さばくの奥に すむ。たいおんは 400ど いじょう。じめんに もぐって ねむる。",
   "sprite": {
    "seed": 1690422015,
    "plan": "quad",
    "size": 3,
    "image": ""
   },
   "expYield": 37
  },
  {
   "id": "m019",
   "no": 19,
   "name": "ボルカコ",
   "types": [
    "fire"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 41,
    "atk": 57,
    "def": 48,
    "spd": 51
   },
   "evo": {
    "to": "m020",
    "level": 17
   },
   "stage": 1,
   "learnset": [
    "fire_01",
    "fire_02",
    "fire_03",
    "fire_04",
    "fire_08",
    "fire_09",
    "normal_10",
    "normal_01",
    "normal_05",
    "fighting_01",
    "fighting_04",
    "ice_04",
    "ice_03",
    "fire_x10",
    "fire_x17",
    "fire_x06",
    "fire_x07",
    "fire_x02",
    "fire_x04",
    "dragon_x03",
    "dragon_x02"
   ],
   "desc": "あたたかい岩場に すむ。しっぽの ほのおは きもちで いろが かわる。",
   "sprite": {
    "seed": 129126298,
    "plan": "blob",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 20
  },
  {
   "id": "m020",
   "no": 20,
   "name": "ボルカドン",
   "types": [
    "fire"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 59,
    "atk": 82,
    "def": 65,
    "spd": 70
   },
   "evo": {
    "to": "m021",
    "level": 32
   },
   "stage": 2,
   "learnset": [
    "fire_01",
    "fire_02",
    "fire_03",
    "fire_04",
    "fire_08",
    "fire_09",
    "normal_10",
    "normal_01",
    "normal_05",
    "fighting_01",
    "fighting_04",
    "ice_04",
    "ice_03",
    "fire_x10",
    "fire_x17",
    "fire_x06",
    "fire_x07",
    "fire_x02",
    "fire_x04",
    "dragon_x03",
    "dragon_x02",
    "fire_05",
    "fire_06",
    "normal_09",
    "normal_03",
    "normal_06",
    "dragon_01",
    "dragon_02",
    "steel_03",
    "steel_07",
    "fire_x05",
    "fire_x11",
    "fire_x13",
    "fire_x01",
    "fire_x09",
    "flying_x13",
    "flying_x16"
   ],
   "desc": "さばくの奥に すむ。ひばなを ちらして なわばりを しめす。",
   "sprite": {
    "seed": 129126298,
    "plan": "blob",
    "size": 2,
    "image": ""
   },
   "expYield": 28
  },
  {
   "id": "m021",
   "no": 21,
   "name": "ボルカカイザー",
   "types": [
    "fire",
    "fighting"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 75,
    "atk": 102,
    "def": 88,
    "spd": 94
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "fire_01",
    "fire_02",
    "fire_03",
    "fire_04",
    "fire_08",
    "fire_09",
    "normal_10",
    "normal_01",
    "normal_05",
    "fighting_01",
    "fighting_04",
    "ice_04",
    "ice_03",
    "fire_x10",
    "fire_x17",
    "fire_x06",
    "fire_x07",
    "fire_x02",
    "fire_x04",
    "dragon_x03",
    "dragon_x02",
    "fire_05",
    "fire_06",
    "normal_09",
    "normal_03",
    "normal_06",
    "dragon_01",
    "dragon_02",
    "steel_03",
    "steel_07",
    "fire_x05",
    "fire_x11",
    "fire_x13",
    "fire_x01",
    "fire_x09",
    "flying_x13",
    "flying_x16",
    "fire_07",
    "fighting_02",
    "fighting_03",
    "fighting_05",
    "fighting_06",
    "fighting_07",
    "fighting_08",
    "normal_04",
    "dark_08",
    "dark_05",
    "fire_x14",
    "fire_x16",
    "fire_x08",
    "fighting_x02",
    "fighting_x14",
    "fighting_x10",
    "fighting_x11",
    "fighting_x01",
    "fighting_x09",
    "fighting_x16",
    "fighting_x06",
    "rock_x13",
    "rock_x01"
   ],
   "desc": "たき火のそばに すむ。たいおんは 400ど いじょう。つよい あいてを みると わくわくする。",
   "sprite": {
    "seed": 129126298,
    "plan": "blob",
    "size": 3,
    "image": ""
   },
   "expYield": 36
  },
  {
   "id": "m022",
   "no": 22,
   "name": "カエンプー",
   "types": [
    "fire"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 56,
    "atk": 69,
    "def": 54,
    "spd": 49
   },
   "evo": {
    "to": "m023",
    "level": 26
   },
   "stage": 1,
   "learnset": [
    "fire_01",
    "fire_02",
    "fire_03",
    "fire_04",
    "fire_08",
    "fire_09",
    "normal_02",
    "normal_08",
    "normal_01",
    "rock_07",
    "rock_05",
    "fairy_07",
    "fairy_03",
    "fire_x05",
    "fire_x09",
    "fire_x03",
    "fire_x08",
    "fire_x17",
    "fire_x01",
    "rock_x17",
    "rock_x02"
   ],
   "desc": "たき火のそばに すむ。しっぽの ほのおは きもちで いろが かわる。",
   "sprite": {
    "seed": 1419965284,
    "plan": "quad",
    "size": 1,
    "image": ""
   },
   "expYield": 23
  },
  {
   "id": "m023",
   "no": 23,
   "name": "カエンザー",
   "types": [
    "fire",
    "dragon"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 83,
    "atk": 103,
    "def": 83,
    "spd": 74
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "fire_01",
    "fire_02",
    "fire_03",
    "fire_04",
    "fire_08",
    "fire_09",
    "normal_02",
    "normal_08",
    "normal_01",
    "rock_07",
    "rock_05",
    "fairy_07",
    "fairy_03",
    "fire_x05",
    "fire_x09",
    "fire_x03",
    "fire_x08",
    "fire_x17",
    "fire_x01",
    "rock_x17",
    "rock_x02",
    "fire_05",
    "fire_06",
    "fire_07",
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_04",
    "dragon_05",
    "dragon_06",
    "dragon_07",
    "normal_06",
    "normal_09",
    "ghost_08",
    "ghost_02",
    "flying_03",
    "flying_05",
    "steel_04",
    "steel_03",
    "fire_x06",
    "fire_x10",
    "fire_x11",
    "fire_x15",
    "dragon_x16",
    "dragon_x10",
    "dragon_x08",
    "dragon_x17",
    "dragon_x12",
    "dragon_x04",
    "dragon_x15",
    "dragon_x01",
    "steel_x09",
    "steel_x12"
   ],
   "desc": "さばくの奥に すむ。おこると からだが まっかに もえあがる。くもを つきやぶって とぶ。",
   "sprite": {
    "seed": 1419965284,
    "plan": "quad",
    "size": 3,
    "image": ""
   },
   "expYield": 34
  },
  {
   "id": "m024",
   "no": 24,
   "name": "ヒノチュ",
   "types": [
    "fire"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 52,
    "atk": 60,
    "def": 55,
    "spd": 60
   },
   "evo": {
    "to": "m025",
    "level": 27
   },
   "stage": 1,
   "learnset": [
    "fire_01",
    "fire_02",
    "fire_03",
    "fire_04",
    "fire_08",
    "fire_09",
    "normal_04",
    "normal_09",
    "normal_08",
    "ghost_08",
    "ghost_04",
    "fire_x05",
    "fire_x10",
    "fire_x04",
    "fire_x06",
    "fire_x08",
    "fire_x09",
    "psychic_x10",
    "psychic_x05"
   ],
   "desc": "たき火のそばに すむ。しっぽの ほのおは きもちで いろが かわる。",
   "sprite": {
    "seed": 873391999,
    "plan": "quad",
    "size": 1,
    "image": ""
   },
   "expYield": 23
  },
  {
   "id": "m025",
   "no": 25,
   "name": "ヒノガイオス",
   "types": [
    "fire"
   ],
   "rarity": 5,
   "legendary": false,
   "base": {
    "hp": 78,
    "atk": 88,
    "def": 84,
    "spd": 90
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "fire_01",
    "fire_02",
    "fire_03",
    "fire_04",
    "fire_08",
    "fire_09",
    "normal_04",
    "normal_09",
    "normal_08",
    "ghost_08",
    "ghost_04",
    "fire_x05",
    "fire_x10",
    "fire_x04",
    "fire_x06",
    "fire_x08",
    "fire_x09",
    "psychic_x10",
    "psychic_x05",
    "fire_05",
    "fire_06",
    "fire_07",
    "normal_06",
    "normal_10",
    "poison_07",
    "poison_01",
    "grass_04",
    "grass_06",
    "ice_02",
    "ice_08",
    "fire_x17",
    "fire_x02",
    "fire_x01",
    "normal_x10",
    "normal_x04"
   ],
   "desc": "あたたかい岩場に すむ。ひばなを ちらして なわばりを しめす。",
   "sprite": {
    "seed": 873391999,
    "plan": "quad",
    "size": 3,
    "image": ""
   },
   "expYield": 34
  },
  {
   "id": "m026",
   "no": 26,
   "name": "ススチュ",
   "types": [
    "fire"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 44,
    "atk": 68,
    "def": 60,
    "spd": 69
   },
   "evo": {
    "to": "m027",
    "level": 24
   },
   "stage": 1,
   "learnset": [
    "fire_01",
    "fire_02",
    "fire_03",
    "fire_04",
    "fire_08",
    "fire_09",
    "normal_04",
    "normal_09",
    "normal_01",
    "poison_01",
    "poison_06",
    "rock_07",
    "rock_03",
    "fire_x03",
    "fire_x10",
    "fire_x06",
    "fire_x17",
    "fire_x08",
    "fire_x05",
    "fire_x02",
    "fighting_x04",
    "fighting_x11"
   ],
   "desc": "あたたかい岩場に すむ。たいおんは 400ど いじょう。",
   "sprite": {
    "seed": 52798572,
    "plan": "biped",
    "size": 1,
    "image": ""
   },
   "expYield": 24
  },
  {
   "id": "m027",
   "no": 27,
   "name": "ススバス",
   "types": [
    "fire"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 69,
    "atk": 105,
    "def": 92,
    "spd": 108
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "fire_01",
    "fire_02",
    "fire_03",
    "fire_04",
    "fire_08",
    "fire_09",
    "normal_04",
    "normal_09",
    "normal_01",
    "poison_01",
    "poison_06",
    "rock_07",
    "rock_03",
    "fire_x03",
    "fire_x10",
    "fire_x06",
    "fire_x17",
    "fire_x08",
    "fire_x05",
    "fire_x02",
    "fighting_x04",
    "fighting_x11",
    "fire_05",
    "fire_06",
    "fire_07",
    "normal_10",
    "normal_06",
    "ghost_01",
    "ghost_02",
    "steel_05",
    "steel_01",
    "fairy_04",
    "fairy_06",
    "fire_x09",
    "fire_x16",
    "fire_x14",
    "electric_x05",
    "electric_x02"
   ],
   "desc": "さばくの奥に すむ。おこると からだが まっかに もえあがる。",
   "sprite": {
    "seed": 52798572,
    "plan": "biped",
    "size": 3,
    "image": ""
   },
   "expYield": 37
  },
  {
   "id": "m028",
   "no": 28,
   "name": "マグミー",
   "types": [
    "fire"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 79,
    "atk": 83,
    "def": 58,
    "spd": 79
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "fire_01",
    "fire_02",
    "fire_03",
    "fire_04",
    "fire_05",
    "fire_06",
    "fire_07",
    "fire_08",
    "fire_09",
    "normal_06",
    "normal_01",
    "normal_05",
    "ice_07",
    "ice_05",
    "fire_x08",
    "fire_x03",
    "fire_x05",
    "fire_x12",
    "fire_x10",
    "fire_x17",
    "fire_x01",
    "fire_x06",
    "water_x10",
    "water_x06"
   ],
   "desc": "かざんのふもとに すむ。しっぽの ほのおは きもちで いろが かわる。",
   "sprite": {
    "seed": 1587902,
    "plan": "blob",
    "size": 2,
    "image": ""
   },
   "expYield": 30
  },
  {
   "id": "m029",
   "no": 29,
   "name": "グレンドル",
   "types": [
    "fire"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 76,
    "atk": 101,
    "def": 55,
    "spd": 95
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "fire_01",
    "fire_02",
    "fire_03",
    "fire_04",
    "fire_05",
    "fire_06",
    "fire_07",
    "fire_08",
    "fire_09",
    "normal_05",
    "normal_06",
    "normal_02",
    "poison_02",
    "poison_04",
    "fire_x07",
    "fire_x12",
    "fire_x13",
    "fire_x01",
    "fire_x03",
    "fire_x11",
    "fire_x04",
    "grass_x02",
    "grass_x05"
   ],
   "desc": "たき火のそばに すむ。おこると からだが まっかに もえあがる。",
   "sprite": {
    "seed": 69957454,
    "plan": "blob",
    "size": 2,
    "image": ""
   },
   "expYield": 33
  },
  {
   "id": "m030",
   "no": 30,
   "name": "ホムララ",
   "types": [
    "fire"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 71,
    "atk": 85,
    "def": 70,
    "spd": 87
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "fire_01",
    "fire_02",
    "fire_03",
    "fire_04",
    "fire_05",
    "fire_06",
    "fire_07",
    "fire_08",
    "fire_09",
    "normal_09",
    "normal_04",
    "normal_06",
    "grass_08",
    "grass_06",
    "ground_03",
    "ground_05",
    "dragon_01",
    "dragon_04",
    "fire_x12",
    "fire_x15",
    "fire_x01",
    "fire_x10",
    "fire_x17",
    "fire_x06",
    "fire_x02",
    "water_x04",
    "water_x01"
   ],
   "desc": "あたたかい岩場に すむ。ひばなを ちらして なわばりを しめす。",
   "sprite": {
    "seed": 1691309287,
    "plan": "biped",
    "size": 2,
    "image": ""
   },
   "expYield": 31
  },
  {
   "id": "m031",
   "no": 31,
   "name": "ナミチュ",
   "types": [
    "water"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 54,
    "atk": 50,
    "def": 52,
    "spd": 38
   },
   "evo": {
    "to": "m032",
    "level": 16
   },
   "stage": 1,
   "learnset": [
    "water_01",
    "water_02",
    "water_03",
    "water_05",
    "water_07",
    "water_08",
    "normal_09",
    "normal_05",
    "normal_02",
    "poison_02",
    "poison_01",
    "water_x08",
    "water_x01",
    "water_x09",
    "water_x03",
    "water_x04",
    "water_x05",
    "normal_x11",
    "normal_x17"
   ],
   "desc": "みずうみに すむ。みずを はじく つやつやの ひふ。",
   "sprite": {
    "seed": 2015318558,
    "plan": "fish",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 19
  },
  {
   "id": "m032",
   "no": 32,
   "name": "ナミジン",
   "types": [
    "water"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 78,
    "atk": 68,
    "def": 68,
    "spd": 52
   },
   "evo": {
    "to": "m033",
    "level": 34
   },
   "stage": 2,
   "learnset": [
    "water_01",
    "water_02",
    "water_03",
    "water_05",
    "water_07",
    "water_08",
    "normal_09",
    "normal_05",
    "normal_02",
    "poison_02",
    "poison_01",
    "water_x08",
    "water_x01",
    "water_x09",
    "water_x03",
    "water_x04",
    "water_x05",
    "normal_x11",
    "normal_x17",
    "water_04",
    "normal_01",
    "normal_03",
    "fairy_04",
    "fairy_03",
    "water_x13",
    "water_x16",
    "water_x17",
    "water_x11",
    "psychic_x05",
    "psychic_x11"
   ],
   "desc": "きよらかな川に すむ。みずを はじく つやつやの ひふ。",
   "sprite": {
    "seed": 2015318558,
    "plan": "fish",
    "size": 2,
    "image": ""
   },
   "expYield": 27
  },
  {
   "id": "m033",
   "no": 33,
   "name": "ナミマキシ",
   "types": [
    "water",
    "ground"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 93,
    "atk": 87,
    "def": 94,
    "spd": 67
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "water_01",
    "water_02",
    "water_03",
    "water_05",
    "water_07",
    "water_08",
    "normal_09",
    "normal_05",
    "normal_02",
    "poison_02",
    "poison_01",
    "water_x08",
    "water_x01",
    "water_x09",
    "water_x03",
    "water_x04",
    "water_x05",
    "normal_x11",
    "normal_x17",
    "water_04",
    "normal_01",
    "normal_03",
    "fairy_04",
    "fairy_03",
    "water_x13",
    "water_x16",
    "water_x17",
    "water_x11",
    "psychic_x05",
    "psychic_x11",
    "water_06",
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_05",
    "ground_06",
    "ground_07",
    "normal_08",
    "psychic_05",
    "psychic_08",
    "ghost_08",
    "ghost_07",
    "flying_02",
    "flying_03",
    "water_x14",
    "water_x07",
    "ground_x13",
    "ground_x03",
    "ground_x09",
    "ground_x16",
    "ground_x10",
    "psychic_x12",
    "psychic_x02"
   ],
   "desc": "うみべに すむ。ひとばんで みずうみを ひとまわり およぐ。じしんを よちできる という。",
   "sprite": {
    "seed": 2015318558,
    "plan": "fish",
    "size": 3,
    "image": ""
   },
   "expYield": 34
  },
  {
   "id": "m034",
   "no": 34,
   "name": "ラグピィ",
   "types": [
    "water"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 49,
    "atk": 44,
    "def": 50,
    "spd": 57
   },
   "evo": {
    "to": "m035",
    "level": 17
   },
   "stage": 1,
   "learnset": [
    "water_01",
    "water_02",
    "water_03",
    "water_05",
    "water_07",
    "water_08",
    "normal_05",
    "normal_03",
    "normal_04",
    "bug_02",
    "bug_04",
    "ghost_04",
    "ghost_02",
    "water_x03",
    "water_x05",
    "water_x09",
    "water_x16",
    "water_x07",
    "water_x08",
    "water_x02",
    "water_x10",
    "flying_x05",
    "flying_x11"
   ],
   "desc": "きよらかな川に すむ。ひとばんで みずうみを ひとまわり およぐ。",
   "sprite": {
    "seed": 389705882,
    "plan": "fish",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 20
  },
  {
   "id": "m035",
   "no": 35,
   "name": "ラグバス",
   "types": [
    "water"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 64,
    "atk": 62,
    "def": 72,
    "spd": 76
   },
   "evo": {
    "to": "m036",
    "level": 32
   },
   "stage": 2,
   "learnset": [
    "water_01",
    "water_02",
    "water_03",
    "water_05",
    "water_07",
    "water_08",
    "normal_05",
    "normal_03",
    "normal_04",
    "bug_02",
    "bug_04",
    "ghost_04",
    "ghost_02",
    "water_x03",
    "water_x05",
    "water_x09",
    "water_x16",
    "water_x07",
    "water_x08",
    "water_x02",
    "water_x10",
    "flying_x05",
    "flying_x11",
    "water_04",
    "normal_09",
    "fighting_03",
    "fighting_05",
    "ground_04",
    "ground_01",
    "water_x17",
    "water_x13",
    "water_x11",
    "fighting_x08",
    "fighting_x01"
   ],
   "desc": "いずみの底に すむ。あめの ひは とても きげんが いい。",
   "sprite": {
    "seed": 389705882,
    "plan": "fish",
    "size": 2,
    "image": ""
   },
   "expYield": 27
  },
  {
   "id": "m036",
   "no": 36,
   "name": "ラグヴァーン",
   "types": [
    "water"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 86,
    "atk": 75,
    "def": 93,
    "spd": 107
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "water_01",
    "water_02",
    "water_03",
    "water_05",
    "water_07",
    "water_08",
    "normal_05",
    "normal_03",
    "normal_04",
    "bug_02",
    "bug_04",
    "ghost_04",
    "ghost_02",
    "water_x03",
    "water_x05",
    "water_x09",
    "water_x16",
    "water_x07",
    "water_x08",
    "water_x02",
    "water_x10",
    "flying_x05",
    "flying_x11",
    "water_04",
    "normal_09",
    "fighting_03",
    "fighting_05",
    "ground_04",
    "ground_01",
    "water_x17",
    "water_x13",
    "water_x11",
    "fighting_x08",
    "fighting_x01",
    "water_06",
    "normal_10",
    "normal_02",
    "electric_01",
    "electric_05",
    "dragon_04",
    "dragon_03",
    "fire_x03",
    "fire_x16"
   ],
   "desc": "みずうみに すむ。ひとばんで みずうみを ひとまわり およぐ。",
   "sprite": {
    "seed": 389705882,
    "plan": "fish",
    "size": 3,
    "image": ""
   },
   "expYield": 36
  },
  {
   "id": "m037",
   "no": 37,
   "name": "アクアポン",
   "types": [
    "water"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 72,
    "atk": 54,
    "def": 48,
    "spd": 52
   },
   "evo": {
    "to": "m038",
    "level": 28
   },
   "stage": 1,
   "learnset": [
    "water_01",
    "water_02",
    "water_03",
    "water_05",
    "water_07",
    "water_08",
    "normal_01",
    "normal_09",
    "normal_10",
    "psychic_04",
    "psychic_07",
    "water_x06",
    "water_x08",
    "water_x11",
    "water_x16",
    "water_x03",
    "water_x01",
    "ghost_x03",
    "ghost_x11"
   ],
   "desc": "きよらかな川に すむ。ひとばんで みずうみを ひとまわり およぐ。",
   "sprite": {
    "seed": 2064180947,
    "plan": "serpent",
    "size": 1,
    "image": ""
   },
   "expYield": 23
  },
  {
   "id": "m038",
   "no": 38,
   "name": "アクアザー",
   "types": [
    "water"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 110,
    "atk": 82,
    "def": 75,
    "spd": 76
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "water_01",
    "water_02",
    "water_03",
    "water_05",
    "water_07",
    "water_08",
    "normal_01",
    "normal_09",
    "normal_10",
    "psychic_04",
    "psychic_07",
    "water_x06",
    "water_x08",
    "water_x11",
    "water_x16",
    "water_x03",
    "water_x01",
    "ghost_x03",
    "ghost_x11",
    "water_04",
    "water_06",
    "normal_02",
    "normal_08",
    "fairy_03",
    "fairy_06",
    "water_x17",
    "water_x04",
    "water_x13",
    "water_x05",
    "grass_x01",
    "grass_x09"
   ],
   "desc": "うみべに すむ。ひとばんで みずうみを ひとまわり およぐ。",
   "sprite": {
    "seed": 2064180947,
    "plan": "serpent",
    "size": 3,
    "image": ""
   },
   "expYield": 34
  },
  {
   "id": "m039",
   "no": 39,
   "name": "ポチャピコ",
   "types": [
    "water"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 55,
    "atk": 49,
    "def": 72,
    "spd": 61
   },
   "evo": {
    "to": "m040",
    "level": 27
   },
   "stage": 1,
   "learnset": [
    "water_01",
    "water_02",
    "water_03",
    "water_05",
    "water_07",
    "water_08",
    "normal_04",
    "normal_10",
    "normal_01",
    "psychic_08",
    "psychic_02",
    "water_x06",
    "water_x16",
    "water_x09",
    "water_x03",
    "water_x04",
    "water_x01",
    "dragon_x03",
    "dragon_x05"
   ],
   "desc": "みずうみに すむ。くちから すいてきを とばして えものを とる。",
   "sprite": {
    "seed": 321510353,
    "plan": "fish",
    "size": 1,
    "image": ""
   },
   "expYield": 24
  },
  {
   "id": "m040",
   "no": 40,
   "name": "ポチャレクス",
   "types": [
    "water",
    "ice"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 84,
    "atk": 73,
    "def": 113,
    "spd": 94
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "water_01",
    "water_02",
    "water_03",
    "water_05",
    "water_07",
    "water_08",
    "normal_04",
    "normal_10",
    "normal_01",
    "psychic_08",
    "psychic_02",
    "water_x06",
    "water_x16",
    "water_x09",
    "water_x03",
    "water_x04",
    "water_x01",
    "dragon_x03",
    "dragon_x05",
    "water_04",
    "water_06",
    "ice_01",
    "ice_02",
    "ice_03",
    "ice_04",
    "ice_05",
    "ice_06",
    "ice_07",
    "ice_08",
    "normal_08",
    "normal_02",
    "grass_01",
    "grass_09",
    "poison_06",
    "poison_01",
    "water_x05",
    "water_x07",
    "water_x12",
    "water_x08",
    "water_x02",
    "ice_x14",
    "ice_x17",
    "ice_x13",
    "ice_x05",
    "ice_x04",
    "ice_x03",
    "fighting_x11",
    "fighting_x12"
   ],
   "desc": "うみべに すむ。くちから すいてきを とばして えものを とる。いきを はくと あたりが こおりつく。",
   "sprite": {
    "seed": 321510353,
    "plan": "fish",
    "size": 3,
    "image": ""
   },
   "expYield": 36
  },
  {
   "id": "m041",
   "no": 41,
   "name": "ウズミ",
   "types": [
    "water"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 60,
    "atk": 56,
    "def": 76,
    "spd": 52
   },
   "evo": {
    "to": "m042",
    "level": 24
   },
   "stage": 1,
   "learnset": [
    "water_01",
    "water_02",
    "water_03",
    "water_05",
    "water_07",
    "water_08",
    "normal_04",
    "normal_09",
    "normal_10",
    "dragon_01",
    "dragon_02",
    "ghost_04",
    "ghost_02",
    "water_x01",
    "water_x08",
    "water_x03",
    "water_x02",
    "water_x09",
    "water_x06",
    "psychic_x11",
    "psychic_x04"
   ],
   "desc": "きよらかな川に すむ。あめの ひは とても きげんが いい。",
   "sprite": {
    "seed": 1399526742,
    "plan": "fish",
    "size": 1,
    "image": ""
   },
   "expYield": 24
  },
  {
   "id": "m042",
   "no": 42,
   "name": "ウズギガント",
   "types": [
    "water"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 93,
    "atk": 87,
    "def": 114,
    "spd": 82
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "water_01",
    "water_02",
    "water_03",
    "water_05",
    "water_07",
    "water_08",
    "normal_04",
    "normal_09",
    "normal_10",
    "dragon_01",
    "dragon_02",
    "ghost_04",
    "ghost_02",
    "water_x01",
    "water_x08",
    "water_x03",
    "water_x02",
    "water_x09",
    "water_x06",
    "psychic_x11",
    "psychic_x04",
    "water_04",
    "water_06",
    "normal_03",
    "normal_06",
    "dragon_05",
    "poison_03",
    "poison_06",
    "grass_04",
    "grass_02",
    "water_x05",
    "water_x11",
    "water_x04",
    "water_x16",
    "poison_x16",
    "poison_x12"
   ],
   "desc": "みずうみに すむ。くちから すいてきを とばして えものを とる。",
   "sprite": {
    "seed": 1399526742,
    "plan": "fish",
    "size": 3,
    "image": ""
   },
   "expYield": 38
  },
  {
   "id": "m043",
   "no": 43,
   "name": "ミズット",
   "types": [
    "water"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 73,
    "atk": 76,
    "def": 79,
    "spd": 82
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "water_01",
    "water_02",
    "water_03",
    "water_04",
    "water_05",
    "water_06",
    "water_07",
    "water_08",
    "normal_04",
    "normal_03",
    "normal_09",
    "ghost_03",
    "ghost_04",
    "flying_02",
    "flying_04",
    "psychic_01",
    "psychic_04",
    "water_x15",
    "water_x16",
    "water_x13",
    "water_x11",
    "water_x08",
    "ice_x13",
    "ice_x10"
   ],
   "desc": "きよらかな川に すむ。ひとばんで みずうみを ひとまわり およぐ。",
   "sprite": {
    "seed": 155171838,
    "plan": "blob",
    "size": 2,
    "image": ""
   },
   "expYield": 31
  },
  {
   "id": "m044",
   "no": 44,
   "name": "セイレヤン",
   "types": [
    "water"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 83,
    "atk": 72,
    "def": 84,
    "spd": 73
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "water_01",
    "water_02",
    "water_03",
    "water_04",
    "water_05",
    "water_06",
    "water_07",
    "water_08",
    "normal_02",
    "normal_04",
    "normal_09",
    "dark_04",
    "dark_03",
    "water_x04",
    "water_x06",
    "water_x09",
    "water_x12",
    "water_x03",
    "rock_x12",
    "rock_x16"
   ],
   "desc": "みずうみに すむ。あめの ひは とても きげんが いい。",
   "sprite": {
    "seed": 316669005,
    "plan": "serpent",
    "size": 2,
    "image": ""
   },
   "expYield": 31
  },
  {
   "id": "m045",
   "no": 45,
   "name": "シズヤン",
   "types": [
    "water",
    "dark"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 93,
    "atk": 64,
    "def": 61,
    "spd": 67
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "water_01",
    "water_02",
    "water_03",
    "water_04",
    "water_05",
    "water_06",
    "water_07",
    "water_08",
    "dark_01",
    "dark_02",
    "dark_03",
    "dark_04",
    "dark_05",
    "dark_06",
    "dark_07",
    "dark_08",
    "normal_08",
    "normal_05",
    "normal_10",
    "fire_04",
    "fire_08",
    "water_x09",
    "water_x15",
    "water_x04",
    "water_x08",
    "water_x12",
    "water_x07",
    "dark_x16",
    "dark_x12",
    "dark_x14",
    "dark_x02",
    "dark_x08",
    "dark_x15",
    "dark_x03",
    "bug_x12",
    "bug_x08"
   ],
   "desc": "みずうみに すむ。くちから すいてきを とばして えものを とる。ひとの ものを こっそり もちさる。",
   "sprite": {
    "seed": 1628159491,
    "plan": "blob",
    "size": 2,
    "image": ""
   },
   "expYield": 28
  },
  {
   "id": "m046",
   "no": 46,
   "name": "ハッパノン",
   "types": [
    "grass"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 58,
    "atk": 44,
    "def": 58,
    "spd": 43
   },
   "evo": {
    "to": "m047",
    "level": 15
   },
   "stage": 1,
   "learnset": [
    "grass_01",
    "grass_02",
    "grass_03",
    "grass_04",
    "grass_05",
    "grass_08",
    "grass_09",
    "normal_08",
    "normal_04",
    "normal_01",
    "fire_03",
    "fire_02",
    "fairy_06",
    "fairy_03",
    "fighting_01",
    "fighting_08",
    "grass_x08",
    "grass_x11",
    "grass_x05",
    "grass_x17",
    "grass_x06",
    "ice_x10",
    "ice_x05"
   ],
   "desc": "はなばたけに すむ。せなかの はっぱで ひかりを たべる。",
   "sprite": {
    "seed": 1704780295,
    "plan": "quad",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 20
  },
  {
   "id": "m047",
   "no": 47,
   "name": "ハッパバス",
   "types": [
    "grass"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 79,
    "atk": 64,
    "def": 79,
    "spd": 60
   },
   "evo": {
    "to": "m048",
    "level": 33
   },
   "stage": 2,
   "learnset": [
    "grass_01",
    "grass_02",
    "grass_03",
    "grass_04",
    "grass_05",
    "grass_08",
    "grass_09",
    "normal_08",
    "normal_04",
    "normal_01",
    "fire_03",
    "fire_02",
    "fairy_06",
    "fairy_03",
    "fighting_01",
    "fighting_08",
    "grass_x08",
    "grass_x11",
    "grass_x05",
    "grass_x17",
    "grass_x06",
    "ice_x10",
    "ice_x05",
    "grass_06",
    "normal_02",
    "normal_09",
    "water_03",
    "water_07",
    "bug_08",
    "bug_03",
    "grass_x03",
    "grass_x04",
    "grass_x12",
    "grass_x02",
    "grass_x10",
    "fighting_x07",
    "fighting_x01"
   ],
   "desc": "たんぼのあぜに すむ。つちの なかで ふゆを こす。",
   "sprite": {
    "seed": 1704780295,
    "plan": "quad",
    "size": 2,
    "image": ""
   },
   "expYield": 28
  },
  {
   "id": "m048",
   "no": 48,
   "name": "ハッパマキシ",
   "types": [
    "grass"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 103,
    "atk": 76,
    "def": 104,
    "spd": 74
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "grass_01",
    "grass_02",
    "grass_03",
    "grass_04",
    "grass_05",
    "grass_08",
    "grass_09",
    "normal_08",
    "normal_04",
    "normal_01",
    "fire_03",
    "fire_02",
    "fairy_06",
    "fairy_03",
    "fighting_01",
    "fighting_08",
    "grass_x08",
    "grass_x11",
    "grass_x05",
    "grass_x17",
    "grass_x06",
    "ice_x10",
    "ice_x05",
    "grass_06",
    "normal_02",
    "normal_09",
    "water_03",
    "water_07",
    "bug_08",
    "bug_03",
    "grass_x03",
    "grass_x04",
    "grass_x12",
    "grass_x02",
    "grass_x10",
    "fighting_x07",
    "fighting_x01",
    "grass_07",
    "normal_10",
    "normal_05",
    "bug_05",
    "grass_x01",
    "grass_x09",
    "grass_x16",
    "dark_x06",
    "dark_x05"
   ],
   "desc": "たんぼのあぜに すむ。つちの なかで ふゆを こす。",
   "sprite": {
    "seed": 1704780295,
    "plan": "quad",
    "size": 3,
    "image": ""
   },
   "expYield": 36
  },
  {
   "id": "m049",
   "no": 49,
   "name": "ネムチュ",
   "types": [
    "grass"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 52,
    "atk": 49,
    "def": 48,
    "spd": 43
   },
   "evo": {
    "to": "m050",
    "level": 14
   },
   "stage": 1,
   "learnset": [
    "grass_01",
    "grass_02",
    "grass_03",
    "grass_04",
    "grass_05",
    "grass_08",
    "grass_09",
    "normal_01",
    "normal_05",
    "normal_09",
    "ghost_02",
    "ghost_08",
    "water_01",
    "water_03",
    "fire_03",
    "fire_01",
    "grass_x04",
    "grass_x01",
    "grass_x11",
    "grass_x02",
    "grass_x06",
    "grass_x03",
    "grass_x17",
    "bug_x11",
    "bug_x04"
   ],
   "desc": "たんぼのあぜに すむ。あめあがりに おおきく せいちょうする。",
   "sprite": {
    "seed": 1951072812,
    "plan": "blob",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 19
  },
  {
   "id": "m050",
   "no": 50,
   "name": "ネムジン",
   "types": [
    "grass"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 73,
    "atk": 65,
    "def": 63,
    "spd": 58
   },
   "evo": {
    "to": "m051",
    "level": 35
   },
   "stage": 2,
   "learnset": [
    "grass_01",
    "grass_02",
    "grass_03",
    "grass_04",
    "grass_05",
    "grass_08",
    "grass_09",
    "normal_01",
    "normal_05",
    "normal_09",
    "ghost_02",
    "ghost_08",
    "water_01",
    "water_03",
    "fire_03",
    "fire_01",
    "grass_x04",
    "grass_x01",
    "grass_x11",
    "grass_x02",
    "grass_x06",
    "grass_x03",
    "grass_x17",
    "bug_x11",
    "bug_x04",
    "grass_06",
    "normal_03",
    "normal_02",
    "psychic_07",
    "psychic_04",
    "rock_04",
    "rock_05",
    "dark_08",
    "dark_01",
    "grass_x09",
    "grass_x08",
    "grass_x16",
    "grass_x12",
    "grass_x13",
    "ghost_x04",
    "ghost_x06"
   ],
   "desc": "たんぼのあぜに すむ。ねむると からだから あまい においが する。",
   "sprite": {
    "seed": 1951072812,
    "plan": "blob",
    "size": 2,
    "image": ""
   },
   "expYield": 26
  },
  {
   "id": "m051",
   "no": 51,
   "name": "ネムゴルド",
   "types": [
    "grass",
    "fairy"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 92,
    "atk": 84,
    "def": 85,
    "spd": 78
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "grass_01",
    "grass_02",
    "grass_03",
    "grass_04",
    "grass_05",
    "grass_08",
    "grass_09",
    "normal_01",
    "normal_05",
    "normal_09",
    "ghost_02",
    "ghost_08",
    "water_01",
    "water_03",
    "fire_03",
    "fire_01",
    "grass_x04",
    "grass_x01",
    "grass_x11",
    "grass_x02",
    "grass_x06",
    "grass_x03",
    "grass_x17",
    "bug_x11",
    "bug_x04",
    "grass_06",
    "normal_03",
    "normal_02",
    "psychic_07",
    "psychic_04",
    "rock_04",
    "rock_05",
    "dark_08",
    "dark_01",
    "grass_x09",
    "grass_x08",
    "grass_x16",
    "grass_x12",
    "grass_x13",
    "ghost_x04",
    "ghost_x06",
    "grass_07",
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_04",
    "fairy_05",
    "fairy_06",
    "fairy_07",
    "psychic_05",
    "psychic_08",
    "ghost_01",
    "grass_x10",
    "fairy_x08",
    "fairy_x09",
    "fairy_x05",
    "fairy_x10",
    "fairy_x15",
    "dark_x09",
    "dark_x06"
   ],
   "desc": "はなばたけに すむ。つちの なかで ふゆを こす。あまい かおりで ひとを いやす。",
   "sprite": {
    "seed": 1951072812,
    "plan": "blob",
    "size": 3,
    "image": ""
   },
   "expYield": 34
  },
  {
   "id": "m052",
   "no": 52,
   "name": "コケタン",
   "types": [
    "grass"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 69,
    "atk": 57,
    "def": 59,
    "spd": 42
   },
   "evo": {
    "to": "m053",
    "level": 23
   },
   "stage": 1,
   "learnset": [
    "grass_01",
    "grass_02",
    "grass_03",
    "grass_04",
    "grass_05",
    "grass_08",
    "grass_09",
    "normal_02",
    "normal_04",
    "normal_05",
    "electric_03",
    "electric_02",
    "ghost_07",
    "ghost_01",
    "grass_x17",
    "grass_x08",
    "grass_x05",
    "grass_x07",
    "grass_x09",
    "grass_x06",
    "grass_x10",
    "ground_x17",
    "ground_x05"
   ],
   "desc": "たんぼのあぜに すむ。つちの なかで ふゆを こす。",
   "sprite": {
    "seed": 988832301,
    "plan": "blob",
    "size": 1,
    "image": ""
   },
   "expYield": 23
  },
  {
   "id": "m053",
   "no": 53,
   "name": "コケマキシ",
   "types": [
    "grass",
    "ground"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 101,
    "atk": 87,
    "def": 90,
    "spd": 64
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "grass_01",
    "grass_02",
    "grass_03",
    "grass_04",
    "grass_05",
    "grass_08",
    "grass_09",
    "normal_02",
    "normal_04",
    "normal_05",
    "electric_03",
    "electric_02",
    "ghost_07",
    "ghost_01",
    "grass_x17",
    "grass_x08",
    "grass_x05",
    "grass_x07",
    "grass_x09",
    "grass_x06",
    "grass_x10",
    "ground_x17",
    "ground_x05",
    "grass_06",
    "grass_07",
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_05",
    "ground_06",
    "ground_07",
    "normal_01",
    "normal_06",
    "rock_01",
    "rock_04",
    "dark_03",
    "dark_01",
    "dragon_05",
    "dragon_07",
    "grass_x04",
    "grass_x15",
    "grass_x14",
    "grass_x02",
    "ground_x13",
    "ground_x04",
    "ground_x08",
    "ground_x06",
    "ground_x01",
    "ice_x05",
    "ice_x13"
   ],
   "desc": "ふかい森に すむ。あめあがりに おおきく せいちょうする。すなを まきあげて てきを まどわす。",
   "sprite": {
    "seed": 988832301,
    "plan": "blob",
    "size": 3,
    "image": ""
   },
   "expYield": 34
  },
  {
   "id": "m054",
   "no": 54,
   "name": "モリル",
   "types": [
    "grass"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 71,
    "atk": 57,
    "def": 60,
    "spd": 49
   },
   "evo": {
    "to": "m055",
    "level": 20
   },
   "stage": 1,
   "learnset": [
    "grass_01",
    "grass_02",
    "grass_03",
    "grass_04",
    "grass_05",
    "grass_08",
    "grass_09",
    "normal_03",
    "normal_08",
    "normal_02",
    "steel_01",
    "steel_07",
    "fire_03",
    "fire_08",
    "grass_x09",
    "grass_x05",
    "grass_x16",
    "grass_x01",
    "grass_x06",
    "grass_x04",
    "grass_x10",
    "normal_x09",
    "normal_x17"
   ],
   "desc": "ふかい森に すむ。あめあがりに おおきく せいちょうする。",
   "sprite": {
    "seed": 2147061541,
    "plan": "quad",
    "size": 1,
    "image": ""
   },
   "expYield": 24
  },
  {
   "id": "m055",
   "no": 55,
   "name": "モリジン",
   "types": [
    "grass"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 107,
    "atk": 87,
    "def": 86,
    "spd": 73
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "grass_01",
    "grass_02",
    "grass_03",
    "grass_04",
    "grass_05",
    "grass_08",
    "grass_09",
    "normal_03",
    "normal_08",
    "normal_02",
    "steel_01",
    "steel_07",
    "fire_03",
    "fire_08",
    "grass_x09",
    "grass_x05",
    "grass_x16",
    "grass_x01",
    "grass_x06",
    "grass_x04",
    "grass_x10",
    "normal_x09",
    "normal_x17",
    "grass_06",
    "grass_07",
    "normal_04",
    "normal_05",
    "normal_01",
    "water_07",
    "water_08",
    "ice_05",
    "ice_04",
    "rock_01",
    "rock_05",
    "grass_x07",
    "electric_x16",
    "electric_x06"
   ],
   "desc": "はなばたけに すむ。つちの なかで ふゆを こす。",
   "sprite": {
    "seed": 2147061541,
    "plan": "quad",
    "size": 3,
    "image": ""
   },
   "expYield": 35
  },
  {
   "id": "m056",
   "no": 56,
   "name": "フキポン",
   "types": [
    "grass"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 59,
    "atk": 53,
    "def": 59,
    "spd": 50
   },
   "evo": {
    "to": "m057",
    "level": 25
   },
   "stage": 1,
   "learnset": [
    "grass_01",
    "grass_02",
    "grass_03",
    "grass_04",
    "grass_05",
    "grass_08",
    "grass_09",
    "normal_10",
    "normal_01",
    "normal_09",
    "fire_02",
    "fire_03",
    "steel_07",
    "steel_04",
    "bug_01",
    "bug_04",
    "grass_x05",
    "grass_x03",
    "grass_x16",
    "grass_x08",
    "grass_x07",
    "grass_x11",
    "grass_x17",
    "flying_x11",
    "flying_x07"
   ],
   "desc": "ふかい森に すむ。せなかの はっぱで ひかりを たべる。",
   "sprite": {
    "seed": 911688121,
    "plan": "biped",
    "size": 1,
    "image": ""
   },
   "expYield": 22
  },
  {
   "id": "m057",
   "no": 57,
   "name": "フキカイザー",
   "types": [
    "grass"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 94,
    "atk": 77,
    "def": 91,
    "spd": 72
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "grass_01",
    "grass_02",
    "grass_03",
    "grass_04",
    "grass_05",
    "grass_08",
    "grass_09",
    "normal_10",
    "normal_01",
    "normal_09",
    "fire_02",
    "fire_03",
    "steel_07",
    "steel_04",
    "bug_01",
    "bug_04",
    "grass_x05",
    "grass_x03",
    "grass_x16",
    "grass_x08",
    "grass_x07",
    "grass_x11",
    "grass_x17",
    "flying_x11",
    "flying_x07",
    "grass_06",
    "grass_07",
    "normal_04",
    "normal_02",
    "steel_01",
    "steel_02",
    "poison_01",
    "poison_02",
    "fighting_04",
    "fighting_05",
    "grass_x02",
    "grass_x12",
    "grass_x15",
    "ice_x12",
    "ice_x07"
   ],
   "desc": "たんぼのあぜに すむ。せなかの はっぱで ひかりを たべる。",
   "sprite": {
    "seed": 911688121,
    "plan": "biped",
    "size": 3,
    "image": ""
   },
   "expYield": 33
  },
  {
   "id": "m058",
   "no": 58,
   "name": "ジュモグル",
   "types": [
    "grass"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 68,
    "atk": 66,
    "def": 82,
    "spd": 72
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "grass_01",
    "grass_02",
    "grass_03",
    "grass_04",
    "grass_05",
    "grass_06",
    "grass_07",
    "grass_08",
    "grass_09",
    "normal_05",
    "normal_10",
    "normal_01",
    "fighting_01",
    "fighting_08",
    "dragon_03",
    "dragon_05",
    "grass_x11",
    "grass_x06",
    "grass_x02",
    "grass_x05",
    "grass_x15",
    "grass_x16",
    "grass_x17",
    "dragon_x13",
    "dragon_x05"
   ],
   "desc": "はなばたけに すむ。ねむると からだから あまい においが する。",
   "sprite": {
    "seed": 1398562965,
    "plan": "biped",
    "size": 2,
    "image": ""
   },
   "expYield": 29
  },
  {
   "id": "m059",
   "no": 59,
   "name": "ツボミグル",
   "types": [
    "grass"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 99,
    "atk": 81,
    "def": 86,
    "spd": 75
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "grass_01",
    "grass_02",
    "grass_03",
    "grass_04",
    "grass_05",
    "grass_06",
    "grass_07",
    "grass_08",
    "grass_09",
    "normal_02",
    "normal_01",
    "normal_04",
    "fire_03",
    "fire_02",
    "grass_x01",
    "grass_x15",
    "grass_x10",
    "grass_x04",
    "grass_x06",
    "ghost_x17",
    "ghost_x05"
   ],
   "desc": "はなばたけに すむ。つちの なかで ふゆを こす。",
   "sprite": {
    "seed": 1960979418,
    "plan": "biped",
    "size": 2,
    "image": ""
   },
   "expYield": 34
  },
  {
   "id": "m060",
   "no": 60,
   "name": "タネナス",
   "types": [
    "grass"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 97,
    "atk": 71,
    "def": 83,
    "spd": 61
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "grass_01",
    "grass_02",
    "grass_03",
    "grass_04",
    "grass_05",
    "grass_06",
    "grass_07",
    "grass_08",
    "grass_09",
    "normal_05",
    "normal_10",
    "normal_04",
    "psychic_08",
    "psychic_01",
    "steel_03",
    "steel_02",
    "grass_x04",
    "grass_x12",
    "grass_x03",
    "grass_x02",
    "grass_x10",
    "grass_x15",
    "grass_x17",
    "rock_x04",
    "rock_x09"
   ],
   "desc": "たんぼのあぜに すむ。せなかの はっぱで ひかりを たべる。",
   "sprite": {
    "seed": 1169886698,
    "plan": "biped",
    "size": 2,
    "image": ""
   },
   "expYield": 31
  },
  {
   "id": "m061",
   "no": 61,
   "name": "パチコ",
   "types": [
    "electric"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 44,
    "atk": 45,
    "def": 43,
    "spd": 67
   },
   "evo": {
    "to": "m062",
    "level": 16
   },
   "stage": 1,
   "learnset": [
    "electric_01",
    "electric_02",
    "electric_03",
    "electric_04",
    "electric_07",
    "electric_08",
    "normal_09",
    "normal_04",
    "normal_02",
    "dragon_01",
    "dragon_02",
    "psychic_07",
    "psychic_04",
    "electric_x01",
    "electric_x07",
    "electric_x03",
    "electric_x05",
    "electric_x10",
    "electric_x09",
    "electric_x06",
    "electric_x16",
    "steel_x06",
    "steel_x04"
   ],
   "desc": "かみなり雲の下に すむ。ほおぶくろに でんきを ためる。",
   "sprite": {
    "seed": 800269996,
    "plan": "biped",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 20
  },
  {
   "id": "m062",
   "no": 62,
   "name": "パチロス",
   "types": [
    "electric"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 58,
    "atk": 61,
    "def": 60,
    "spd": 89
   },
   "evo": {
    "to": "m063",
    "level": 32
   },
   "stage": 2,
   "learnset": [
    "electric_01",
    "electric_02",
    "electric_03",
    "electric_04",
    "electric_07",
    "electric_08",
    "normal_09",
    "normal_04",
    "normal_02",
    "dragon_01",
    "dragon_02",
    "psychic_07",
    "psychic_04",
    "electric_x01",
    "electric_x07",
    "electric_x03",
    "electric_x05",
    "electric_x10",
    "electric_x09",
    "electric_x06",
    "electric_x16",
    "steel_x06",
    "steel_x04",
    "electric_05",
    "normal_08",
    "normal_06",
    "normal_10",
    "psychic_01",
    "psychic_05",
    "electric_x02",
    "electric_x13",
    "flying_x09",
    "flying_x04"
   ],
   "desc": "ネオン街に すむ。ほおぶくろに でんきを ためる。",
   "sprite": {
    "seed": 800269996,
    "plan": "biped",
    "size": 2,
    "image": ""
   },
   "expYield": 27
  },
  {
   "id": "m063",
   "no": 63,
   "name": "パチカイザー",
   "types": [
    "electric"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 78,
    "atk": 78,
    "def": 75,
    "spd": 121
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "electric_01",
    "electric_02",
    "electric_03",
    "electric_04",
    "electric_07",
    "electric_08",
    "normal_09",
    "normal_04",
    "normal_02",
    "dragon_01",
    "dragon_02",
    "psychic_07",
    "psychic_04",
    "electric_x01",
    "electric_x07",
    "electric_x03",
    "electric_x05",
    "electric_x10",
    "electric_x09",
    "electric_x06",
    "electric_x16",
    "steel_x06",
    "steel_x04",
    "electric_05",
    "normal_08",
    "normal_06",
    "normal_10",
    "psychic_01",
    "psychic_05",
    "electric_x02",
    "electric_x13",
    "flying_x09",
    "flying_x04",
    "electric_06",
    "normal_05",
    "normal_01",
    "flying_04",
    "flying_02",
    "ground_05",
    "ground_03",
    "electric_x08",
    "electric_x11",
    "electric_x04",
    "grass_x16",
    "grass_x09"
   ],
   "desc": "はつでんしょに すむ。ふれると ピリッと しびれる。",
   "sprite": {
    "seed": 800269996,
    "plan": "biped",
    "size": 3,
    "image": ""
   },
   "expYield": 35
  },
  {
   "id": "m064",
   "no": 64,
   "name": "ライッチ",
   "types": [
    "electric"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 34,
    "atk": 55,
    "def": 44,
    "spd": 70
   },
   "evo": {
    "to": "m065",
    "level": 16
   },
   "stage": 1,
   "learnset": [
    "electric_01",
    "electric_02",
    "electric_03",
    "electric_04",
    "electric_07",
    "electric_08",
    "normal_05",
    "normal_10",
    "normal_01",
    "psychic_01",
    "psychic_04",
    "ground_01",
    "ground_03",
    "ice_08",
    "ice_04",
    "electric_x05",
    "electric_x09",
    "electric_x01",
    "electric_x17",
    "electric_x02",
    "electric_x07",
    "normal_x05",
    "normal_x01"
   ],
   "desc": "かみなり雲の下に すむ。ほおぶくろに でんきを ためる。",
   "sprite": {
    "seed": 686548494,
    "plan": "blob",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 20
  },
  {
   "id": "m065",
   "no": 65,
   "name": "ライボー",
   "types": [
    "electric"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 46,
    "atk": 77,
    "def": 61,
    "spd": 97
   },
   "evo": {
    "to": "m066",
    "level": 36
   },
   "stage": 2,
   "learnset": [
    "electric_01",
    "electric_02",
    "electric_03",
    "electric_04",
    "electric_07",
    "electric_08",
    "normal_05",
    "normal_10",
    "normal_01",
    "psychic_01",
    "psychic_04",
    "ground_01",
    "ground_03",
    "ice_08",
    "ice_04",
    "electric_x05",
    "electric_x09",
    "electric_x01",
    "electric_x17",
    "electric_x02",
    "electric_x07",
    "normal_x05",
    "normal_x01",
    "electric_05",
    "normal_03",
    "fairy_04",
    "fairy_07",
    "electric_x04",
    "electric_x08",
    "electric_x03",
    "electric_x12",
    "fairy_x17",
    "fairy_x09"
   ],
   "desc": "かみなり雲の下に すむ。ほおぶくろに でんきを ためる。",
   "sprite": {
    "seed": 686548494,
    "plan": "blob",
    "size": 2,
    "image": ""
   },
   "expYield": 28
  },
  {
   "id": "m066",
   "no": 66,
   "name": "ライレクス",
   "types": [
    "electric",
    "flying"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 62,
    "atk": 93,
    "def": 77,
    "spd": 126
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "electric_01",
    "electric_02",
    "electric_03",
    "electric_04",
    "electric_07",
    "electric_08",
    "normal_05",
    "normal_10",
    "normal_01",
    "psychic_01",
    "psychic_04",
    "ground_01",
    "ground_03",
    "ice_08",
    "ice_04",
    "electric_x05",
    "electric_x09",
    "electric_x01",
    "electric_x17",
    "electric_x02",
    "electric_x07",
    "normal_x05",
    "normal_x01",
    "electric_05",
    "normal_03",
    "fairy_04",
    "fairy_07",
    "electric_x04",
    "electric_x08",
    "electric_x03",
    "electric_x12",
    "fairy_x17",
    "fairy_x09",
    "electric_06",
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_05",
    "flying_06",
    "flying_07",
    "normal_04",
    "ground_07",
    "ground_02",
    "fairy_06",
    "fairy_02",
    "electric_x11",
    "electric_x15",
    "electric_x14",
    "electric_x16",
    "flying_x15",
    "flying_x07",
    "flying_x03",
    "flying_x05",
    "flying_x14",
    "flying_x02",
    "steel_x06",
    "steel_x07"
   ],
   "desc": "かみなり雲の下に すむ。でんぱで なかまと はなしを する。わたりの きせつに なると むれを つくる。",
   "sprite": {
    "seed": 686548494,
    "plan": "blob",
    "size": 3,
    "image": ""
   },
   "expYield": 36
  },
  {
   "id": "m067",
   "no": 67,
   "name": "ジジポン",
   "types": [
    "electric"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 48,
    "atk": 60,
    "def": 50,
    "spd": 66
   },
   "evo": {
    "to": "m068",
    "level": 25
   },
   "stage": 1,
   "learnset": [
    "electric_01",
    "electric_02",
    "electric_03",
    "electric_04",
    "electric_07",
    "electric_08",
    "normal_05",
    "normal_10",
    "normal_04",
    "rock_05",
    "rock_02",
    "grass_03",
    "grass_02",
    "electric_x09",
    "electric_x02",
    "electric_x01",
    "electric_x16",
    "electric_x06",
    "ground_x07",
    "ground_x09"
   ],
   "desc": "ネオン街に すむ。かみなりの よるは おおはしゃぎ。",
   "sprite": {
    "seed": 57276073,
    "plan": "blob",
    "size": 1,
    "image": ""
   },
   "expYield": 22
  },
  {
   "id": "m068",
   "no": 68,
   "name": "ジジガル",
   "types": [
    "electric",
    "normal"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 74,
    "atk": 87,
    "def": 72,
    "spd": 100
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "electric_01",
    "electric_02",
    "electric_03",
    "electric_04",
    "electric_07",
    "electric_08",
    "normal_05",
    "normal_10",
    "normal_04",
    "rock_05",
    "rock_02",
    "grass_03",
    "grass_02",
    "electric_x09",
    "electric_x02",
    "electric_x01",
    "electric_x16",
    "electric_x06",
    "ground_x07",
    "ground_x09",
    "electric_05",
    "electric_06",
    "normal_01",
    "normal_02",
    "normal_03",
    "normal_06",
    "normal_07",
    "normal_08",
    "normal_09",
    "fairy_01",
    "fairy_07",
    "dragon_04",
    "dragon_01",
    "electric_x13",
    "electric_x11",
    "electric_x17",
    "electric_x04",
    "electric_x08",
    "normal_x10",
    "normal_x15",
    "normal_x06",
    "normal_x16",
    "normal_x04",
    "normal_x12",
    "normal_x05",
    "normal_x11",
    "ground_x10"
   ],
   "desc": "でんせんの上に すむ。ほおぶくろに でんきを ためる。げんきな なきごえで なかまを よぶ。",
   "sprite": {
    "seed": 57276073,
    "plan": "blob",
    "size": 3,
    "image": ""
   },
   "expYield": 33
  },
  {
   "id": "m069",
   "no": 69,
   "name": "ビリポン",
   "types": [
    "electric"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 44,
    "atk": 58,
    "def": 46,
    "spd": 78
   },
   "evo": {
    "to": "m070",
    "level": 23
   },
   "stage": 1,
   "learnset": [
    "electric_01",
    "electric_02",
    "electric_03",
    "electric_04",
    "electric_07",
    "electric_08",
    "normal_08",
    "normal_01",
    "normal_03",
    "fairy_02",
    "fairy_06",
    "electric_x06",
    "electric_x01",
    "electric_x07",
    "electric_x10",
    "electric_x09",
    "ghost_x08",
    "ghost_x01"
   ],
   "desc": "かみなり雲の下に すむ。ふれると ピリッと しびれる。",
   "sprite": {
    "seed": 1740365420,
    "plan": "blob",
    "size": 1,
    "image": ""
   },
   "expYield": 23
  },
  {
   "id": "m070",
   "no": 70,
   "name": "ビリディオス",
   "types": [
    "electric",
    "steel"
   ],
   "rarity": 5,
   "legendary": false,
   "base": {
    "hp": 68,
    "atk": 86,
    "def": 71,
    "spd": 115
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "electric_01",
    "electric_02",
    "electric_03",
    "electric_04",
    "electric_07",
    "electric_08",
    "normal_08",
    "normal_01",
    "normal_03",
    "fairy_02",
    "fairy_06",
    "electric_x06",
    "electric_x01",
    "electric_x07",
    "electric_x10",
    "electric_x09",
    "ghost_x08",
    "ghost_x01",
    "electric_05",
    "electric_06",
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_05",
    "steel_06",
    "steel_07",
    "normal_05",
    "normal_04",
    "poison_01",
    "poison_02",
    "dragon_04",
    "dragon_02",
    "electric_x17",
    "electric_x03",
    "electric_x14",
    "steel_x11",
    "steel_x13",
    "steel_x06",
    "steel_x01",
    "steel_x05",
    "steel_x03",
    "rock_x16",
    "rock_x04"
   ],
   "desc": "かみなり雲の下に すむ。ほおぶくろに でんきを ためる。さびないように ていれを かかさない。",
   "sprite": {
    "seed": 1740365420,
    "plan": "blob",
    "size": 3,
    "image": ""
   },
   "expYield": 34
  },
  {
   "id": "m071",
   "no": 71,
   "name": "ピリノン",
   "types": [
    "electric"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 45,
    "atk": 60,
    "def": 57,
    "spd": 73
   },
   "evo": {
    "to": "m072",
    "level": 20
   },
   "stage": 1,
   "learnset": [
    "electric_01",
    "electric_02",
    "electric_03",
    "electric_04",
    "electric_07",
    "electric_08",
    "normal_01",
    "normal_02",
    "normal_09",
    "ice_07",
    "ice_03",
    "steel_01",
    "steel_07",
    "electric_x07",
    "electric_x09",
    "electric_x02",
    "electric_x08",
    "electric_x16",
    "electric_x05",
    "poison_x17",
    "poison_x04"
   ],
   "desc": "はつでんしょに すむ。ふれると ピリッと しびれる。",
   "sprite": {
    "seed": 1097794231,
    "plan": "quad",
    "size": 1,
    "image": ""
   },
   "expYield": 24
  },
  {
   "id": "m072",
   "no": 72,
   "name": "ピリダム",
   "types": [
    "electric"
   ],
   "rarity": 5,
   "legendary": false,
   "base": {
    "hp": 66,
    "atk": 92,
    "def": 86,
    "spd": 112
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "electric_01",
    "electric_02",
    "electric_03",
    "electric_04",
    "electric_07",
    "electric_08",
    "normal_01",
    "normal_02",
    "normal_09",
    "ice_07",
    "ice_03",
    "steel_01",
    "steel_07",
    "electric_x07",
    "electric_x09",
    "electric_x02",
    "electric_x08",
    "electric_x16",
    "electric_x05",
    "poison_x17",
    "poison_x04",
    "electric_05",
    "electric_06",
    "normal_10",
    "normal_08",
    "normal_06",
    "dragon_01",
    "dragon_02",
    "bug_07",
    "bug_05",
    "electric_x15",
    "electric_x06",
    "electric_x01",
    "electric_x03",
    "electric_x10",
    "fire_x04",
    "fire_x08"
   ],
   "desc": "はつでんしょに すむ。ふれると ピリッと しびれる。",
   "sprite": {
    "seed": 1097794231,
    "plan": "quad",
    "size": 3,
    "image": ""
   },
   "expYield": 36
  },
  {
   "id": "m073",
   "no": 73,
   "name": "ボルトビー",
   "types": [
    "electric",
    "normal"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 81,
    "atk": 67,
    "def": 67,
    "spd": 107
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "electric_01",
    "electric_02",
    "electric_03",
    "electric_04",
    "electric_05",
    "electric_06",
    "electric_07",
    "electric_08",
    "normal_01",
    "normal_02",
    "normal_03",
    "normal_04",
    "normal_05",
    "normal_06",
    "normal_07",
    "normal_08",
    "normal_09",
    "normal_10",
    "psychic_01",
    "psychic_08",
    "grass_01",
    "grass_06",
    "electric_x16",
    "electric_x04",
    "electric_x02",
    "electric_x08",
    "electric_x12",
    "electric_x09",
    "electric_x14",
    "electric_x06",
    "normal_x01",
    "normal_x09",
    "normal_x05",
    "normal_x03",
    "normal_x10",
    "normal_x12",
    "normal_x02",
    "fire_x03",
    "fire_x07"
   ],
   "desc": "ネオン街に すむ。かみなりの よるは おおはしゃぎ。げんきな なきごえで なかまを よぶ。",
   "sprite": {
    "seed": 1953780702,
    "plan": "quad",
    "size": 2,
    "image": ""
   },
   "expYield": 32
  },
  {
   "id": "m074",
   "no": 74,
   "name": "エレキラ",
   "types": [
    "electric",
    "normal"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 73,
    "atk": 83,
    "def": 59,
    "spd": 75
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "electric_01",
    "electric_02",
    "electric_03",
    "electric_04",
    "electric_05",
    "electric_06",
    "electric_07",
    "electric_08",
    "normal_01",
    "normal_02",
    "normal_03",
    "normal_04",
    "normal_05",
    "normal_06",
    "normal_07",
    "normal_08",
    "normal_09",
    "normal_10",
    "rock_07",
    "rock_05",
    "electric_x15",
    "electric_x14",
    "electric_x03",
    "electric_x09",
    "electric_x04",
    "electric_x17",
    "electric_x05",
    "normal_x11",
    "normal_x09",
    "normal_x12",
    "normal_x03",
    "normal_x05",
    "normal_x04",
    "normal_x10",
    "normal_x13",
    "fighting_x13",
    "fighting_x05"
   ],
   "desc": "ネオン街に すむ。ふれると ピリッと しびれる。なにを たべても げんき。",
   "sprite": {
    "seed": 1411141555,
    "plan": "blob",
    "size": 2,
    "image": ""
   },
   "expYield": 29
  },
  {
   "id": "m075",
   "no": 75,
   "name": "イナズラ",
   "types": [
    "electric",
    "flying"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 76,
    "atk": 80,
    "def": 63,
    "spd": 120
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "electric_01",
    "electric_02",
    "electric_03",
    "electric_04",
    "electric_05",
    "electric_06",
    "electric_07",
    "electric_08",
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_05",
    "flying_06",
    "flying_07",
    "normal_02",
    "normal_06",
    "normal_10",
    "rock_01",
    "rock_03",
    "ghost_02",
    "ghost_01",
    "electric_x06",
    "electric_x11",
    "electric_x16",
    "electric_x10",
    "electric_x08",
    "electric_x12",
    "electric_x05",
    "flying_x09",
    "flying_x01",
    "flying_x12",
    "flying_x02",
    "flying_x06",
    "flying_x04",
    "flying_x08",
    "rock_x11",
    "rock_x04"
   ],
   "desc": "かみなり雲の下に すむ。かみなりの よるは おおはしゃぎ。はねの おとが ここちよい。",
   "sprite": {
    "seed": 240876416,
    "plan": "quad",
    "size": 2,
    "image": ""
   },
   "expYield": 34
  },
  {
   "id": "m076",
   "no": 76,
   "name": "シモチュ",
   "types": [
    "ice"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 43,
    "atk": 62,
    "def": 56,
    "spd": 54
   },
   "evo": {
    "to": "m077",
    "level": 17
   },
   "stage": 1,
   "learnset": [
    "ice_01",
    "ice_02",
    "ice_03",
    "ice_04",
    "ice_07",
    "ice_08",
    "normal_05",
    "normal_04",
    "normal_08",
    "grass_09",
    "grass_01",
    "fairy_07",
    "fairy_06",
    "psychic_07",
    "psychic_04",
    "ice_x10",
    "ice_x07",
    "ice_x11",
    "ice_x09",
    "ice_x16",
    "ice_x04",
    "ice_x08",
    "ice_x03",
    "electric_x16",
    "electric_x05"
   ],
   "desc": "つめたい洞窟に すむ。いきを はくと あたりが こおりつく。",
   "sprite": {
    "seed": 412229386,
    "plan": "floaty",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 22
  },
  {
   "id": "m077",
   "no": 77,
   "name": "シモボー",
   "types": [
    "ice",
    "flying"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 59,
    "atk": 82,
    "def": 77,
    "spd": 72
   },
   "evo": {
    "to": "m078",
    "level": 33
   },
   "stage": 2,
   "learnset": [
    "ice_01",
    "ice_02",
    "ice_03",
    "ice_04",
    "ice_07",
    "ice_08",
    "normal_05",
    "normal_04",
    "normal_08",
    "grass_09",
    "grass_01",
    "fairy_07",
    "fairy_06",
    "psychic_07",
    "psychic_04",
    "ice_x10",
    "ice_x07",
    "ice_x11",
    "ice_x09",
    "ice_x16",
    "ice_x04",
    "ice_x08",
    "ice_x03",
    "electric_x16",
    "electric_x05",
    "ice_05",
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_05",
    "flying_07",
    "normal_09",
    "normal_02",
    "fighting_06",
    "fighting_01",
    "ice_x05",
    "flying_x08",
    "flying_x04",
    "flying_x03",
    "flying_x16",
    "flying_x12",
    "fairy_x10",
    "fairy_x07"
   ],
   "desc": "つめたい洞窟に すむ。ゆきを まとって すがたを かくす。たかい ところから えものを さがす。",
   "sprite": {
    "seed": 412229386,
    "plan": "floaty",
    "size": 2,
    "image": ""
   },
   "expYield": 29
  },
  {
   "id": "m078",
   "no": 78,
   "name": "シモヴァーン",
   "types": [
    "ice",
    "flying"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 79,
    "atk": 111,
    "def": 100,
    "spd": 95
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "ice_01",
    "ice_02",
    "ice_03",
    "ice_04",
    "ice_07",
    "ice_08",
    "normal_05",
    "normal_04",
    "normal_08",
    "grass_09",
    "grass_01",
    "fairy_07",
    "fairy_06",
    "psychic_07",
    "psychic_04",
    "ice_x10",
    "ice_x07",
    "ice_x11",
    "ice_x09",
    "ice_x16",
    "ice_x04",
    "ice_x08",
    "ice_x03",
    "electric_x16",
    "electric_x05",
    "ice_05",
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_05",
    "flying_07",
    "normal_09",
    "normal_02",
    "fighting_06",
    "fighting_01",
    "ice_x05",
    "flying_x08",
    "flying_x04",
    "flying_x03",
    "flying_x16",
    "flying_x12",
    "fairy_x10",
    "fairy_x07",
    "ice_06",
    "flying_06",
    "normal_03",
    "normal_01",
    "steel_07",
    "steel_05",
    "ice_x14",
    "ice_x01",
    "flying_x09",
    "flying_x07",
    "flying_x11",
    "flying_x06",
    "flying_x14",
    "flying_x05",
    "water_x09",
    "water_x06"
   ],
   "desc": "こおった湖に すむ。あたたかい ばしょが にがて。たかい ところから えものを さがす。",
   "sprite": {
    "seed": 412229386,
    "plan": "floaty",
    "size": 3,
    "image": ""
   },
   "expYield": 38
  },
  {
   "id": "m079",
   "no": 79,
   "name": "フブチュ",
   "types": [
    "ice"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 52,
    "atk": 49,
    "def": 47,
    "spd": 47
   },
   "evo": {
    "to": "m080",
    "level": 14
   },
   "stage": 1,
   "learnset": [
    "ice_01",
    "ice_02",
    "ice_03",
    "ice_04",
    "ice_07",
    "ice_08",
    "normal_09",
    "normal_03",
    "normal_08",
    "dragon_02",
    "dragon_07",
    "bug_04",
    "bug_02",
    "fairy_02",
    "fairy_03",
    "ice_x06",
    "ice_x09",
    "ice_x02",
    "ice_x01",
    "ice_x05",
    "fighting_x02",
    "fighting_x05"
   ],
   "desc": "ゆきやまに すむ。ゆきを まとって すがたを かくす。",
   "sprite": {
    "seed": 980439456,
    "plan": "floaty",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 20
  },
  {
   "id": "m080",
   "no": 80,
   "name": "フブダム",
   "types": [
    "ice",
    "flying"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 69,
    "atk": 65,
    "def": 69,
    "spd": 63
   },
   "evo": {
    "to": "m081",
    "level": 33
   },
   "stage": 2,
   "learnset": [
    "ice_01",
    "ice_02",
    "ice_03",
    "ice_04",
    "ice_07",
    "ice_08",
    "normal_09",
    "normal_03",
    "normal_08",
    "dragon_02",
    "dragon_07",
    "bug_04",
    "bug_02",
    "fairy_02",
    "fairy_03",
    "ice_x06",
    "ice_x09",
    "ice_x02",
    "ice_x01",
    "ice_x05",
    "fighting_x02",
    "fighting_x05",
    "ice_05",
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_05",
    "flying_07",
    "normal_02",
    "normal_01",
    "fighting_05",
    "fighting_02",
    "ice_x07",
    "ice_x12",
    "ice_x10",
    "ice_x08",
    "ice_x03",
    "flying_x17",
    "flying_x06",
    "flying_x04",
    "flying_x10",
    "flying_x07",
    "flying_x01",
    "fire_x16",
    "fire_x09"
   ],
   "desc": "こおった湖に すむ。いきを はくと あたりが こおりつく。かぜを よんで そらを まう。",
   "sprite": {
    "seed": 980439456,
    "plan": "floaty",
    "size": 2,
    "image": ""
   },
   "expYield": 27
  },
  {
   "id": "m081",
   "no": 81,
   "name": "フブマキシ",
   "types": [
    "ice",
    "flying"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 94,
    "atk": 85,
    "def": 83,
    "spd": 85
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "ice_01",
    "ice_02",
    "ice_03",
    "ice_04",
    "ice_07",
    "ice_08",
    "normal_09",
    "normal_03",
    "normal_08",
    "dragon_02",
    "dragon_07",
    "bug_04",
    "bug_02",
    "fairy_02",
    "fairy_03",
    "ice_x06",
    "ice_x09",
    "ice_x02",
    "ice_x01",
    "ice_x05",
    "fighting_x02",
    "fighting_x05",
    "ice_05",
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_05",
    "flying_07",
    "normal_02",
    "normal_01",
    "fighting_05",
    "fighting_02",
    "ice_x07",
    "ice_x12",
    "ice_x10",
    "ice_x08",
    "ice_x03",
    "flying_x17",
    "flying_x06",
    "flying_x04",
    "flying_x10",
    "flying_x07",
    "flying_x01",
    "fire_x16",
    "fire_x09",
    "ice_06",
    "flying_06",
    "normal_06",
    "normal_05",
    "steel_05",
    "steel_07",
    "ice_x13",
    "ice_x11",
    "flying_x15",
    "flying_x03",
    "flying_x09",
    "flying_x05",
    "flying_x08",
    "bug_x08",
    "bug_x04"
   ],
   "desc": "つめたい洞窟に すむ。からだの けっしょうは とけない。はねの おとが ここちよい。",
   "sprite": {
    "seed": 980439456,
    "plan": "floaty",
    "size": 3,
    "image": ""
   },
   "expYield": 35
  },
  {
   "id": "m082",
   "no": 82,
   "name": "ミゾレル",
   "types": [
    "ice"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 52,
    "atk": 67,
    "def": 52,
    "spd": 65
   },
   "evo": {
    "to": "m083",
    "level": 21
   },
   "stage": 1,
   "learnset": [
    "ice_01",
    "ice_02",
    "ice_03",
    "ice_04",
    "ice_07",
    "ice_08",
    "normal_08",
    "normal_09",
    "normal_04",
    "rock_07",
    "rock_02",
    "poison_01",
    "poison_07",
    "ice_x07",
    "ice_x06",
    "ice_x08",
    "ice_x01",
    "ice_x05",
    "electric_x03",
    "electric_x01"
   ],
   "desc": "こおった湖に すむ。からだの けっしょうは とけない。",
   "sprite": {
    "seed": 950506940,
    "plan": "quad",
    "size": 1,
    "image": ""
   },
   "expYield": 24
  },
  {
   "id": "m083",
   "no": 83,
   "name": "ミゾレノヴァ",
   "types": [
    "ice"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 81,
    "atk": 106,
    "def": 80,
    "spd": 97
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "ice_01",
    "ice_02",
    "ice_03",
    "ice_04",
    "ice_07",
    "ice_08",
    "normal_08",
    "normal_09",
    "normal_04",
    "rock_07",
    "rock_02",
    "poison_01",
    "poison_07",
    "ice_x07",
    "ice_x06",
    "ice_x08",
    "ice_x01",
    "ice_x05",
    "electric_x03",
    "electric_x01",
    "ice_05",
    "ice_06",
    "normal_05",
    "flying_05",
    "flying_02",
    "electric_04",
    "electric_01",
    "dark_04",
    "dark_01",
    "ice_x13",
    "ice_x10",
    "ice_x09",
    "ice_x17",
    "ice_x02",
    "ice_x11",
    "dragon_x09",
    "dragon_x16"
   ],
   "desc": "つめたい洞窟に すむ。からだの けっしょうは とけない。",
   "sprite": {
    "seed": 950506940,
    "plan": "quad",
    "size": 3,
    "image": ""
   },
   "expYield": 36
  },
  {
   "id": "m084",
   "no": 84,
   "name": "ツララピコ",
   "types": [
    "ice"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 64,
    "atk": 60,
    "def": 65,
    "spd": 54
   },
   "evo": {
    "to": "m085",
    "level": 18
   },
   "stage": 1,
   "learnset": [
    "ice_01",
    "ice_02",
    "ice_03",
    "ice_04",
    "ice_07",
    "ice_08",
    "normal_09",
    "normal_05",
    "normal_02",
    "fire_01",
    "fire_04",
    "psychic_02",
    "psychic_04",
    "ice_x02",
    "ice_x03",
    "ice_x04",
    "ice_x09",
    "ice_x05",
    "ice_x08",
    "fire_x03",
    "fire_x06"
   ],
   "desc": "ひょうがの裂け目に すむ。いきを はくと あたりが こおりつく。",
   "sprite": {
    "seed": 2102127306,
    "plan": "blob",
    "size": 1,
    "image": ""
   },
   "expYield": 24
  },
  {
   "id": "m085",
   "no": 85,
   "name": "ツララレクス",
   "types": [
    "ice"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 96,
    "atk": 86,
    "def": 100,
    "spd": 77
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "ice_01",
    "ice_02",
    "ice_03",
    "ice_04",
    "ice_07",
    "ice_08",
    "normal_09",
    "normal_05",
    "normal_02",
    "fire_01",
    "fire_04",
    "psychic_02",
    "psychic_04",
    "ice_x02",
    "ice_x03",
    "ice_x04",
    "ice_x09",
    "ice_x05",
    "ice_x08",
    "fire_x03",
    "fire_x06",
    "ice_05",
    "ice_06",
    "normal_08",
    "normal_01",
    "normal_03",
    "fire_06",
    "fire_05",
    "bug_02",
    "bug_05",
    "ice_x01",
    "ice_x17",
    "ice_x13",
    "ice_x07",
    "ice_x10",
    "dragon_x04",
    "dragon_x17"
   ],
   "desc": "ひょうがの裂け目に すむ。からだの けっしょうは とけない。",
   "sprite": {
    "seed": 2102127306,
    "plan": "blob",
    "size": 3,
    "image": ""
   },
   "expYield": 36
  },
  {
   "id": "m086",
   "no": 86,
   "name": "ヒョウミ",
   "types": [
    "ice"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 62,
    "atk": 53,
    "def": 57,
    "spd": 63
   },
   "evo": {
    "to": "m087",
    "level": 22
   },
   "stage": 1,
   "learnset": [
    "ice_01",
    "ice_02",
    "ice_03",
    "ice_04",
    "ice_07",
    "ice_08",
    "normal_10",
    "normal_01",
    "normal_08",
    "fighting_04",
    "fighting_03",
    "poison_07",
    "poison_03",
    "ice_x06",
    "ice_x03",
    "ice_x07",
    "ice_x16",
    "ice_x05",
    "ice_x08",
    "poison_x07",
    "poison_x01"
   ],
   "desc": "ゆきやまに すむ。いきを はくと あたりが こおりつく。",
   "sprite": {
    "seed": 539225151,
    "plan": "blob",
    "size": 1,
    "image": ""
   },
   "expYield": 24
  },
  {
   "id": "m087",
   "no": 87,
   "name": "ヒョウレクス",
   "types": [
    "ice",
    "psychic"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 91,
    "atk": 80,
    "def": 88,
    "spd": 96
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "ice_01",
    "ice_02",
    "ice_03",
    "ice_04",
    "ice_07",
    "ice_08",
    "normal_10",
    "normal_01",
    "normal_08",
    "fighting_04",
    "fighting_03",
    "poison_07",
    "poison_03",
    "ice_x06",
    "ice_x03",
    "ice_x07",
    "ice_x16",
    "ice_x05",
    "ice_x08",
    "poison_x07",
    "poison_x01",
    "ice_05",
    "ice_06",
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_05",
    "psychic_06",
    "psychic_07",
    "psychic_08",
    "normal_09",
    "normal_05",
    "poison_02",
    "poison_04",
    "flying_02",
    "flying_07",
    "ice_x10",
    "ice_x12",
    "ice_x09",
    "ice_x02",
    "ice_x01",
    "psychic_x07",
    "psychic_x16",
    "psychic_x02",
    "psychic_x04",
    "psychic_x15",
    "fighting_x02",
    "fighting_x09"
   ],
   "desc": "つめたい洞窟に すむ。いきを はくと あたりが こおりつく。すこし さきの みらいが みえる。",
   "sprite": {
    "seed": 539225151,
    "plan": "blob",
    "size": 3,
    "image": ""
   },
   "expYield": 36
  },
  {
   "id": "m088",
   "no": 88,
   "name": "コオリナス",
   "types": [
    "ice"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 82,
    "atk": 93,
    "def": 89,
    "spd": 78
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "ice_01",
    "ice_02",
    "ice_03",
    "ice_04",
    "ice_05",
    "ice_06",
    "ice_07",
    "ice_08",
    "normal_03",
    "normal_05",
    "normal_08",
    "psychic_03",
    "psychic_01",
    "ghost_05",
    "ghost_04",
    "ice_x08",
    "ice_x13",
    "ice_x06",
    "ice_x05",
    "ice_x04",
    "ice_x16",
    "ice_x11",
    "bug_x04",
    "bug_x12"
   ],
   "desc": "ゆきやまに すむ。あたたかい ばしょが にがて。",
   "sprite": {
    "seed": 315561351,
    "plan": "floaty",
    "size": 2,
    "image": ""
   },
   "expYield": 34
  },
  {
   "id": "m089",
   "no": 89,
   "name": "ユキリン",
   "types": [
    "ice"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 77,
    "atk": 90,
    "def": 72,
    "spd": 72
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "ice_01",
    "ice_02",
    "ice_03",
    "ice_04",
    "ice_05",
    "ice_06",
    "ice_07",
    "ice_08",
    "normal_08",
    "normal_09",
    "normal_05",
    "rock_04",
    "rock_07",
    "ghost_07",
    "ghost_02",
    "ice_x11",
    "ice_x13",
    "ice_x14",
    "ice_x09",
    "ice_x03",
    "bug_x17",
    "bug_x13"
   ],
   "desc": "ゆきやまに すむ。あたたかい ばしょが にがて。",
   "sprite": {
    "seed": 159509782,
    "plan": "blob",
    "size": 2,
    "image": ""
   },
   "expYield": 31
  },
  {
   "id": "m090",
   "no": 90,
   "name": "グラシゴン",
   "types": [
    "ice",
    "flying"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 87,
    "atk": 64,
    "def": 58,
    "spd": 83
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "ice_01",
    "ice_02",
    "ice_03",
    "ice_04",
    "ice_05",
    "ice_06",
    "ice_07",
    "ice_08",
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_05",
    "flying_06",
    "flying_07",
    "normal_06",
    "normal_04",
    "normal_05",
    "steel_01",
    "steel_04",
    "rock_07",
    "rock_05",
    "dragon_07",
    "dragon_04",
    "ice_x13",
    "ice_x07",
    "ice_x09",
    "ice_x15",
    "ice_x16",
    "ice_x17",
    "ice_x06",
    "ice_x14",
    "flying_x12",
    "flying_x09",
    "flying_x05",
    "flying_x15",
    "flying_x14",
    "flying_x08",
    "electric_x02",
    "electric_x10"
   ],
   "desc": "こおった湖に すむ。あたたかい ばしょが にがて。たかい ところから えものを さがす。",
   "sprite": {
    "seed": 1994935802,
    "plan": "floaty",
    "size": 2,
    "image": ""
   },
   "expYield": 29
  },
  {
   "id": "m091",
   "no": 91,
   "name": "ケンパノン",
   "types": [
    "fighting"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 60,
    "atk": 60,
    "def": 44,
    "spd": 49
   },
   "evo": {
    "to": "m092",
    "level": 17
   },
   "stage": 1,
   "learnset": [
    "fighting_01",
    "fighting_02",
    "fighting_03",
    "fighting_04",
    "fighting_08",
    "normal_10",
    "normal_03",
    "normal_08",
    "ice_04",
    "ice_03",
    "bug_02",
    "bug_07",
    "fighting_x07",
    "fighting_x16",
    "fighting_x10",
    "fighting_x06",
    "fighting_x03",
    "dark_x07",
    "dark_x03"
   ],
   "desc": "たきつぼに すむ。しゅぎょうの ために たびを する。",
   "sprite": {
    "seed": 1581203241,
    "plan": "blob",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 21
  },
  {
   "id": "m092",
   "no": 92,
   "name": "ケンパガル",
   "types": [
    "fighting"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 80,
    "atk": 86,
    "def": 60,
    "spd": 64
   },
   "evo": {
    "to": "m093",
    "level": 36
   },
   "stage": 2,
   "learnset": [
    "fighting_01",
    "fighting_02",
    "fighting_03",
    "fighting_04",
    "fighting_08",
    "normal_10",
    "normal_03",
    "normal_08",
    "ice_04",
    "ice_03",
    "bug_02",
    "bug_07",
    "fighting_x07",
    "fighting_x16",
    "fighting_x10",
    "fighting_x06",
    "fighting_x03",
    "dark_x07",
    "dark_x03",
    "fighting_05",
    "fighting_06",
    "normal_04",
    "normal_05",
    "fire_09",
    "fire_03",
    "ghost_02",
    "ghost_05",
    "fighting_x12",
    "fighting_x13",
    "fighting_x02",
    "fairy_x02",
    "fairy_x03"
   ],
   "desc": "ふるい修行場に すむ。きんにくが じまん。",
   "sprite": {
    "seed": 1581203241,
    "plan": "blob",
    "size": 2,
    "image": ""
   },
   "expYield": 29
  },
  {
   "id": "m093",
   "no": 93,
   "name": "ケンパヴァーン",
   "types": [
    "fighting",
    "steel"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 102,
    "atk": 104,
    "def": 77,
    "spd": 86
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "fighting_01",
    "fighting_02",
    "fighting_03",
    "fighting_04",
    "fighting_08",
    "normal_10",
    "normal_03",
    "normal_08",
    "ice_04",
    "ice_03",
    "bug_02",
    "bug_07",
    "fighting_x07",
    "fighting_x16",
    "fighting_x10",
    "fighting_x06",
    "fighting_x03",
    "dark_x07",
    "dark_x03",
    "fighting_05",
    "fighting_06",
    "normal_04",
    "normal_05",
    "fire_09",
    "fire_03",
    "ghost_02",
    "ghost_05",
    "fighting_x12",
    "fighting_x13",
    "fighting_x02",
    "fairy_x02",
    "fairy_x03",
    "fighting_07",
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_05",
    "steel_06",
    "steel_07",
    "normal_02",
    "ice_07",
    "ice_08",
    "electric_04",
    "electric_02",
    "fighting_x04",
    "steel_x04",
    "steel_x12",
    "steel_x08",
    "steel_x17",
    "steel_x13",
    "bug_x11",
    "bug_x02"
   ],
   "desc": "がけの上に すむ。しゅぎょうの ために たびを する。ギアの おとで きもちを つたえる。",
   "sprite": {
    "seed": 1581203241,
    "plan": "blob",
    "size": 3,
    "image": ""
   },
   "expYield": 37
  },
  {
   "id": "m094",
   "no": 94,
   "name": "スモウプー",
   "types": [
    "fighting"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 54,
    "atk": 59,
    "def": 54,
    "spd": 48
   },
   "evo": {
    "to": "m095",
    "level": 17
   },
   "stage": 1,
   "learnset": [
    "fighting_01",
    "fighting_02",
    "fighting_03",
    "fighting_04",
    "fighting_08",
    "normal_03",
    "normal_09",
    "normal_05",
    "poison_02",
    "poison_01",
    "water_08",
    "water_02",
    "steel_01",
    "steel_04",
    "fighting_x11",
    "fighting_x08",
    "fighting_x09",
    "fighting_x04",
    "fighting_x07",
    "fighting_x01",
    "fighting_x17",
    "poison_x02",
    "poison_x08"
   ],
   "desc": "ふるい修行場に すむ。つよい あいてを みると わくわくする。",
   "sprite": {
    "seed": 2143635443,
    "plan": "biped",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 22
  },
  {
   "id": "m095",
   "no": 95,
   "name": "スモウダム",
   "types": [
    "fighting"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 77,
    "atk": 82,
    "def": 74,
    "spd": 68
   },
   "evo": {
    "to": "m096",
    "level": 34
   },
   "stage": 2,
   "learnset": [
    "fighting_01",
    "fighting_02",
    "fighting_03",
    "fighting_04",
    "fighting_08",
    "normal_03",
    "normal_09",
    "normal_05",
    "poison_02",
    "poison_01",
    "water_08",
    "water_02",
    "steel_01",
    "steel_04",
    "fighting_x11",
    "fighting_x08",
    "fighting_x09",
    "fighting_x04",
    "fighting_x07",
    "fighting_x01",
    "fighting_x17",
    "poison_x02",
    "poison_x08",
    "fighting_05",
    "fighting_06",
    "normal_08",
    "normal_04",
    "steel_02",
    "fighting_x06",
    "fighting_x10",
    "fighting_x16",
    "fighting_x02",
    "bug_x10",
    "bug_x08"
   ],
   "desc": "やまの道場に すむ。まいにち 1000かい せいけんづきを する。",
   "sprite": {
    "seed": 2143635443,
    "plan": "biped",
    "size": 2,
    "image": ""
   },
   "expYield": 30
  },
  {
   "id": "m096",
   "no": 96,
   "name": "スモウギガント",
   "types": [
    "fighting"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 93,
    "atk": 111,
    "def": 97,
    "spd": 84
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "fighting_01",
    "fighting_02",
    "fighting_03",
    "fighting_04",
    "fighting_08",
    "normal_03",
    "normal_09",
    "normal_05",
    "poison_02",
    "poison_01",
    "water_08",
    "water_02",
    "steel_01",
    "steel_04",
    "fighting_x11",
    "fighting_x08",
    "fighting_x09",
    "fighting_x04",
    "fighting_x07",
    "fighting_x01",
    "fighting_x17",
    "poison_x02",
    "poison_x08",
    "fighting_05",
    "fighting_06",
    "normal_08",
    "normal_04",
    "steel_02",
    "fighting_x06",
    "fighting_x10",
    "fighting_x16",
    "fighting_x02",
    "bug_x10",
    "bug_x08",
    "fighting_07",
    "normal_02",
    "dragon_05",
    "dragon_01",
    "fire_01",
    "fire_04",
    "fighting_x05",
    "fighting_x15",
    "fighting_x03",
    "fighting_x12",
    "water_x11",
    "water_x16"
   ],
   "desc": "やまの道場に すむ。つよい あいてを みると わくわくする。",
   "sprite": {
    "seed": 2143635443,
    "plan": "biped",
    "size": 3,
    "image": ""
   },
   "expYield": 38
  },
  {
   "id": "m097",
   "no": 97,
   "name": "ゴンッチ",
   "types": [
    "fighting"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 60,
    "atk": 68,
    "def": 53,
    "spd": 47
   },
   "evo": {
    "to": "m098",
    "level": 23
   },
   "stage": 1,
   "learnset": [
    "fighting_01",
    "fighting_02",
    "fighting_03",
    "fighting_04",
    "fighting_08",
    "normal_03",
    "normal_08",
    "normal_05",
    "water_05",
    "water_07",
    "electric_01",
    "electric_08",
    "dragon_07",
    "dragon_03",
    "fighting_x01",
    "fighting_x11",
    "fighting_x06",
    "fighting_x08",
    "fighting_x10",
    "fire_x04",
    "fire_x10"
   ],
   "desc": "がけの上に すむ。つよい あいてを みると わくわくする。",
   "sprite": {
    "seed": 1953435027,
    "plan": "biped",
    "size": 1,
    "image": ""
   },
   "expYield": 23
  },
  {
   "id": "m098",
   "no": 98,
   "name": "ゴンゴルド",
   "types": [
    "fighting",
    "steel"
   ],
   "rarity": 5,
   "legendary": false,
   "base": {
    "hp": 95,
    "atk": 101,
    "def": 78,
    "spd": 72
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "fighting_01",
    "fighting_02",
    "fighting_03",
    "fighting_04",
    "fighting_08",
    "normal_03",
    "normal_08",
    "normal_05",
    "water_05",
    "water_07",
    "electric_01",
    "electric_08",
    "dragon_07",
    "dragon_03",
    "fighting_x01",
    "fighting_x11",
    "fighting_x06",
    "fighting_x08",
    "fighting_x10",
    "fire_x04",
    "fire_x10",
    "fighting_05",
    "fighting_06",
    "fighting_07",
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_05",
    "steel_06",
    "steel_07",
    "normal_09",
    "normal_06",
    "bug_07",
    "bug_04",
    "water_02",
    "fairy_02",
    "fairy_06",
    "fighting_x09",
    "fighting_x03",
    "fighting_x17",
    "fighting_x02",
    "steel_x04",
    "steel_x02",
    "steel_x13",
    "steel_x01",
    "steel_x17",
    "steel_x09",
    "fairy_x12",
    "fairy_x09"
   ],
   "desc": "やまの道場に すむ。しゅぎょうの ために たびを する。じしゃくに すいよせられる。",
   "sprite": {
    "seed": 1953435027,
    "plan": "biped",
    "size": 3,
    "image": ""
   },
   "expYield": 35
  },
  {
   "id": "m099",
   "no": 99,
   "name": "ドウル",
   "types": [
    "fighting"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 57,
    "atk": 69,
    "def": 44,
    "spd": 52
   },
   "evo": {
    "to": "m100",
    "level": 21
   },
   "stage": 1,
   "learnset": [
    "fighting_01",
    "fighting_02",
    "fighting_03",
    "fighting_04",
    "fighting_08",
    "normal_10",
    "normal_05",
    "normal_04",
    "steel_03",
    "steel_01",
    "ghost_01",
    "ghost_03",
    "fighting_x03",
    "fighting_x05",
    "fighting_x08",
    "fighting_x07",
    "fighting_x01",
    "fighting_x11",
    "fighting_x10",
    "fighting_x16",
    "ghost_x05",
    "ghost_x17"
   ],
   "desc": "がけの上に すむ。しゅぎょうの ために たびを する。",
   "sprite": {
    "seed": 869742786,
    "plan": "blob",
    "size": 1,
    "image": ""
   },
   "expYield": 22
  },
  {
   "id": "m100",
   "no": 100,
   "name": "ドウガー",
   "types": [
    "fighting"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 87,
    "atk": 102,
    "def": 66,
    "spd": 82
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "fighting_01",
    "fighting_02",
    "fighting_03",
    "fighting_04",
    "fighting_08",
    "normal_10",
    "normal_05",
    "normal_04",
    "steel_03",
    "steel_01",
    "ghost_01",
    "ghost_03",
    "fighting_x03",
    "fighting_x05",
    "fighting_x08",
    "fighting_x07",
    "fighting_x01",
    "fighting_x11",
    "fighting_x10",
    "fighting_x16",
    "ghost_x05",
    "ghost_x17",
    "fighting_05",
    "fighting_06",
    "fighting_07",
    "normal_03",
    "normal_06",
    "normal_08",
    "ice_04",
    "ice_01",
    "grass_02",
    "grass_05",
    "water_04",
    "water_07",
    "fighting_x06",
    "fighting_x13",
    "fighting_x04",
    "fighting_x15",
    "ice_x17",
    "ice_x16"
   ],
   "desc": "ふるい修行場に すむ。つよい あいてを みると わくわくする。",
   "sprite": {
    "seed": 869742786,
    "plan": "blob",
    "size": 3,
    "image": ""
   },
   "expYield": 34
  },
  {
   "id": "m101",
   "no": 101,
   "name": "リキノン",
   "types": [
    "fighting"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 53,
    "atk": 61,
    "def": 51,
    "spd": 63
   },
   "evo": {
    "to": "m102",
    "level": 21
   },
   "stage": 1,
   "learnset": [
    "fighting_01",
    "fighting_02",
    "fighting_03",
    "fighting_04",
    "fighting_08",
    "normal_08",
    "normal_10",
    "normal_09",
    "psychic_03",
    "psychic_02",
    "fighting_x07",
    "fighting_x16",
    "fighting_x02",
    "fighting_x06",
    "fighting_x17",
    "fighting_x05",
    "normal_x06",
    "normal_x08"
   ],
   "desc": "たきつぼに すむ。しゅぎょうの ために たびを する。",
   "sprite": {
    "seed": 1767951345,
    "plan": "blob",
    "size": 1,
    "image": ""
   },
   "expYield": 23
  },
  {
   "id": "m102",
   "no": 102,
   "name": "リキノヴァ",
   "types": [
    "fighting",
    "psychic"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 76,
    "atk": 88,
    "def": 74,
    "spd": 94
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "fighting_01",
    "fighting_02",
    "fighting_03",
    "fighting_04",
    "fighting_08",
    "normal_08",
    "normal_10",
    "normal_09",
    "psychic_03",
    "psychic_02",
    "fighting_x07",
    "fighting_x16",
    "fighting_x02",
    "fighting_x06",
    "fighting_x17",
    "fighting_x05",
    "normal_x06",
    "normal_x08",
    "fighting_05",
    "fighting_06",
    "fighting_07",
    "psychic_01",
    "psychic_04",
    "psychic_05",
    "psychic_06",
    "psychic_07",
    "psychic_08",
    "normal_06",
    "normal_05",
    "grass_09",
    "grass_01",
    "dragon_01",
    "dragon_02",
    "ground_03",
    "ground_01",
    "fighting_x04",
    "fighting_x12",
    "fighting_x15",
    "fighting_x13",
    "fighting_x10",
    "psychic_x03",
    "psychic_x16",
    "psychic_x08",
    "psychic_x15",
    "psychic_x17",
    "psychic_x14",
    "psychic_x09",
    "ice_x06",
    "ice_x08"
   ],
   "desc": "たきつぼに すむ。つよい あいてを みると わくわくする。めを とじて めいそうを する。",
   "sprite": {
    "seed": 1767951345,
    "plan": "blob",
    "size": 3,
    "image": ""
   },
   "expYield": 33
  },
  {
   "id": "m103",
   "no": 103,
   "name": "ガッツミー",
   "types": [
    "fighting",
    "psychic"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 69,
    "atk": 83,
    "def": 87,
    "spd": 68
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "fighting_01",
    "fighting_02",
    "fighting_03",
    "fighting_04",
    "fighting_05",
    "fighting_06",
    "fighting_07",
    "fighting_08",
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_05",
    "psychic_06",
    "psychic_07",
    "psychic_08",
    "normal_03",
    "normal_01",
    "normal_04",
    "ground_03",
    "ground_04",
    "ice_08",
    "ice_02",
    "dark_01",
    "dark_02",
    "fighting_x01",
    "fighting_x02",
    "fighting_x17",
    "fighting_x03",
    "fighting_x12",
    "fighting_x11",
    "psychic_x04",
    "psychic_x09",
    "psychic_x03",
    "psychic_x13",
    "psychic_x14",
    "ice_x08",
    "ice_x10"
   ],
   "desc": "がけの上に すむ。まいにち 1000かい せいけんづきを する。ねんりきで ものを うかせる。",
   "sprite": {
    "seed": 126524781,
    "plan": "blob",
    "size": 2,
    "image": ""
   },
   "expYield": 31
  },
  {
   "id": "m104",
   "no": 104,
   "name": "カラテドル",
   "types": [
    "fighting"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 61,
    "atk": 104,
    "def": 70,
    "spd": 62
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "fighting_01",
    "fighting_02",
    "fighting_03",
    "fighting_04",
    "fighting_05",
    "fighting_06",
    "fighting_07",
    "fighting_08",
    "normal_03",
    "normal_08",
    "normal_01",
    "fire_04",
    "fire_03",
    "electric_04",
    "electric_08",
    "fighting_x01",
    "fighting_x16",
    "fighting_x06",
    "fighting_x13",
    "fighting_x03",
    "fighting_x11",
    "fighting_x17",
    "fighting_x07",
    "ghost_x17",
    "ghost_x12"
   ],
   "desc": "ふるい修行場に すむ。きんにくが じまん。",
   "sprite": {
    "seed": 1983883871,
    "plan": "biped",
    "size": 2,
    "image": ""
   },
   "expYield": 30
  },
  {
   "id": "m105",
   "no": 105,
   "name": "ブドービー",
   "types": [
    "fighting"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 62,
    "atk": 110,
    "def": 60,
    "spd": 72
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "fighting_01",
    "fighting_02",
    "fighting_03",
    "fighting_04",
    "fighting_05",
    "fighting_06",
    "fighting_07",
    "fighting_08",
    "normal_01",
    "normal_04",
    "normal_02",
    "ice_04",
    "ice_03",
    "ground_02",
    "ground_07",
    "fighting_x04",
    "fighting_x10",
    "fighting_x12",
    "fighting_x05",
    "fighting_x02",
    "poison_x10",
    "poison_x03"
   ],
   "desc": "ふるい修行場に すむ。きんにくが じまん。",
   "sprite": {
    "seed": 443337540,
    "plan": "blob",
    "size": 2,
    "image": ""
   },
   "expYield": 30
  },
  {
   "id": "m106",
   "no": 106,
   "name": "ポイズポン",
   "types": [
    "poison"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 53,
    "atk": 52,
    "def": 47,
    "spd": 59
   },
   "evo": {
    "to": "m107",
    "level": 15
   },
   "stage": 1,
   "learnset": [
    "poison_01",
    "poison_02",
    "poison_03",
    "poison_06",
    "poison_07",
    "normal_02",
    "normal_08",
    "normal_09",
    "ghost_02",
    "ghost_07",
    "poison_x05",
    "poison_x01",
    "poison_x02",
    "poison_x08",
    "poison_x04",
    "poison_x03",
    "poison_x06",
    "steel_x11",
    "steel_x01"
   ],
   "desc": "くらい下水道に すむ。くさった ものが だいこうぶつ。",
   "sprite": {
    "seed": 1799733189,
    "plan": "blob",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 21
  },
  {
   "id": "m107",
   "no": 107,
   "name": "ポイズジン",
   "types": [
    "poison"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 73,
    "atk": 73,
    "def": 67,
    "spd": 80
   },
   "evo": {
    "to": "m108",
    "level": 31
   },
   "stage": 2,
   "learnset": [
    "poison_01",
    "poison_02",
    "poison_03",
    "poison_06",
    "poison_07",
    "normal_02",
    "normal_08",
    "normal_09",
    "ghost_02",
    "ghost_07",
    "poison_x05",
    "poison_x01",
    "poison_x02",
    "poison_x08",
    "poison_x04",
    "poison_x03",
    "poison_x06",
    "steel_x11",
    "steel_x01",
    "poison_04",
    "normal_05",
    "rock_03",
    "rock_05",
    "water_04",
    "water_05",
    "poison_x07",
    "poison_x12",
    "poison_x10",
    "poison_x11",
    "rock_x02",
    "rock_x08"
   ],
   "desc": "ごみすてばに すむ。くさった ものが だいこうぶつ。",
   "sprite": {
    "seed": 1799733189,
    "plan": "blob",
    "size": 2,
    "image": ""
   },
   "expYield": 29
  },
  {
   "id": "m108",
   "no": 108,
   "name": "ポイズマキシ",
   "types": [
    "poison"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 94,
    "atk": 95,
    "def": 82,
    "spd": 109
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "poison_01",
    "poison_02",
    "poison_03",
    "poison_06",
    "poison_07",
    "normal_02",
    "normal_08",
    "normal_09",
    "ghost_02",
    "ghost_07",
    "poison_x05",
    "poison_x01",
    "poison_x02",
    "poison_x08",
    "poison_x04",
    "poison_x03",
    "poison_x06",
    "steel_x11",
    "steel_x01",
    "poison_04",
    "normal_05",
    "rock_03",
    "rock_05",
    "water_04",
    "water_05",
    "poison_x07",
    "poison_x12",
    "poison_x10",
    "poison_x11",
    "rock_x02",
    "rock_x08",
    "poison_05",
    "normal_06",
    "normal_10",
    "normal_03",
    "dark_07",
    "dark_05",
    "poison_x17",
    "poison_x16",
    "poison_x15",
    "dragon_x01",
    "dragon_x06"
   ],
   "desc": "どくの湿地に すむ。ふれた くさが たちまち かれる。",
   "sprite": {
    "seed": 1799733189,
    "plan": "blob",
    "size": 3,
    "image": ""
   },
   "expYield": 38
  },
  {
   "id": "m109",
   "no": 109,
   "name": "ドクポン",
   "types": [
    "poison"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 50,
    "atk": 45,
    "def": 55,
    "spd": 49
   },
   "evo": {
    "to": "m110",
    "level": 18
   },
   "stage": 1,
   "learnset": [
    "poison_01",
    "poison_02",
    "poison_03",
    "poison_06",
    "poison_07",
    "normal_04",
    "normal_03",
    "normal_09",
    "grass_09",
    "grass_01",
    "ghost_03",
    "ghost_08",
    "poison_x01",
    "poison_x06",
    "poison_x07",
    "poison_x02",
    "poison_x04",
    "poison_x11",
    "fighting_x05",
    "fighting_x02"
   ],
   "desc": "ぬまちに すむ。くさった ものが だいこうぶつ。",
   "sprite": {
    "seed": 461693755,
    "plan": "serpent",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 20
  },
  {
   "id": "m110",
   "no": 110,
   "name": "ドクロス",
   "types": [
    "poison"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 72,
    "atk": 64,
    "def": 73,
    "spd": 65
   },
   "evo": {
    "to": "m111",
    "level": 31
   },
   "stage": 2,
   "learnset": [
    "poison_01",
    "poison_02",
    "poison_03",
    "poison_06",
    "poison_07",
    "normal_04",
    "normal_03",
    "normal_09",
    "grass_09",
    "grass_01",
    "ghost_03",
    "ghost_08",
    "poison_x01",
    "poison_x06",
    "poison_x07",
    "poison_x02",
    "poison_x04",
    "poison_x11",
    "fighting_x05",
    "fighting_x02",
    "poison_04",
    "normal_05",
    "normal_08",
    "dark_04",
    "dark_08",
    "water_01",
    "water_04",
    "poison_x12",
    "poison_x10",
    "poison_x16",
    "poison_x13",
    "electric_x05",
    "electric_x11"
   ],
   "desc": "ぬまちに すむ。ふれた くさが たちまち かれる。",
   "sprite": {
    "seed": 461693755,
    "plan": "serpent",
    "size": 2,
    "image": ""
   },
   "expYield": 27
  },
  {
   "id": "m111",
   "no": 111,
   "name": "ドクオーガ",
   "types": [
    "poison"
   ],
   "rarity": 5,
   "legendary": false,
   "base": {
    "hp": 87,
    "atk": 76,
    "def": 101,
    "spd": 86
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "poison_01",
    "poison_02",
    "poison_03",
    "poison_06",
    "poison_07",
    "normal_04",
    "normal_03",
    "normal_09",
    "grass_09",
    "grass_01",
    "ghost_03",
    "ghost_08",
    "poison_x01",
    "poison_x06",
    "poison_x07",
    "poison_x02",
    "poison_x04",
    "poison_x11",
    "fighting_x05",
    "fighting_x02",
    "poison_04",
    "normal_05",
    "normal_08",
    "dark_04",
    "dark_08",
    "water_01",
    "water_04",
    "poison_x12",
    "poison_x10",
    "poison_x16",
    "poison_x13",
    "electric_x05",
    "electric_x11",
    "poison_05",
    "normal_02",
    "normal_01",
    "bug_03",
    "bug_08",
    "steel_04",
    "steel_05",
    "poison_x09",
    "poison_x15",
    "poison_x05",
    "poison_x03",
    "normal_x01",
    "normal_x02"
   ],
   "desc": "ぬまちに すむ。くさった ものが だいこうぶつ。",
   "sprite": {
    "seed": 461693755,
    "plan": "serpent",
    "size": 3,
    "image": ""
   },
   "expYield": 35
  },
  {
   "id": "m112",
   "no": 112,
   "name": "トキシル",
   "types": [
    "poison"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 60,
    "atk": 46,
    "def": 60,
    "spd": 59
   },
   "evo": {
    "to": "m113",
    "level": 25
   },
   "stage": 1,
   "learnset": [
    "poison_01",
    "poison_02",
    "poison_03",
    "poison_06",
    "poison_07",
    "normal_02",
    "normal_05",
    "normal_08",
    "bug_03",
    "bug_04",
    "fighting_02",
    "fighting_08",
    "poison_x06",
    "poison_x03",
    "poison_x08",
    "poison_x05",
    "poison_x11",
    "poison_x07",
    "bug_x01",
    "bug_x11"
   ],
   "desc": "くらい下水道に すむ。からだの もようは もうどくの しるし。",
   "sprite": {
    "seed": 935170250,
    "plan": "serpent",
    "size": 1,
    "image": ""
   },
   "expYield": 22
  },
  {
   "id": "m113",
   "no": 113,
   "name": "トキシディオス",
   "types": [
    "poison"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 94,
    "atk": 71,
    "def": 88,
    "spd": 88
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "poison_01",
    "poison_02",
    "poison_03",
    "poison_06",
    "poison_07",
    "normal_02",
    "normal_05",
    "normal_08",
    "bug_03",
    "bug_04",
    "fighting_02",
    "fighting_08",
    "poison_x06",
    "poison_x03",
    "poison_x08",
    "poison_x05",
    "poison_x11",
    "poison_x07",
    "bug_x01",
    "bug_x11",
    "poison_04",
    "poison_05",
    "normal_01",
    "normal_03",
    "normal_10",
    "fire_09",
    "fire_04",
    "poison_x13",
    "poison_x09",
    "poison_x10",
    "poison_x04",
    "poison_x17",
    "normal_x05",
    "normal_x13"
   ],
   "desc": "どくの湿地に すむ。ふれた くさが たちまち かれる。",
   "sprite": {
    "seed": 935170250,
    "plan": "serpent",
    "size": 3,
    "image": ""
   },
   "expYield": 34
  },
  {
   "id": "m114",
   "no": 114,
   "name": "ベノモ",
   "types": [
    "poison"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 58,
    "atk": 62,
    "def": 55,
    "spd": 68
   },
   "evo": {
    "to": "m115",
    "level": 26
   },
   "stage": 1,
   "learnset": [
    "poison_01",
    "poison_02",
    "poison_03",
    "poison_06",
    "poison_07",
    "normal_02",
    "normal_08",
    "normal_10",
    "water_08",
    "water_05",
    "dark_01",
    "dark_02",
    "poison_x09",
    "poison_x10",
    "poison_x01",
    "poison_x04",
    "poison_x17",
    "poison_x03",
    "poison_x16",
    "steel_x03",
    "steel_x07"
   ],
   "desc": "くらい下水道に すむ。どくガスで みを まもる。",
   "sprite": {
    "seed": 1591879339,
    "plan": "blob",
    "size": 1,
    "image": ""
   },
   "expYield": 24
  },
  {
   "id": "m115",
   "no": 115,
   "name": "ベノギガント",
   "types": [
    "poison",
    "ghost"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 84,
    "atk": 94,
    "def": 83,
    "spd": 108
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "poison_01",
    "poison_02",
    "poison_03",
    "poison_06",
    "poison_07",
    "normal_02",
    "normal_08",
    "normal_10",
    "water_08",
    "water_05",
    "dark_01",
    "dark_02",
    "poison_x09",
    "poison_x10",
    "poison_x01",
    "poison_x04",
    "poison_x17",
    "poison_x03",
    "poison_x16",
    "steel_x03",
    "steel_x07",
    "poison_04",
    "poison_05",
    "ghost_01",
    "ghost_02",
    "ghost_03",
    "ghost_04",
    "ghost_05",
    "ghost_06",
    "ghost_07",
    "ghost_08",
    "rock_03",
    "rock_07",
    "grass_09",
    "grass_05",
    "electric_04",
    "electric_02",
    "poison_x15",
    "poison_x14",
    "poison_x13",
    "poison_x05",
    "ghost_x06",
    "ghost_x17",
    "ghost_x08",
    "ghost_x09",
    "ghost_x12",
    "ghost_x11",
    "fairy_x10",
    "fairy_x06"
   ],
   "desc": "ぬまちに すむ。くさった ものが だいこうぶつ。さわろうとすると すりぬける。",
   "sprite": {
    "seed": 1591879339,
    "plan": "blob",
    "size": 3,
    "image": ""
   },
   "expYield": 37
  },
  {
   "id": "m116",
   "no": 116,
   "name": "ムラサチュ",
   "types": [
    "poison"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 65,
    "atk": 63,
    "def": 53,
    "spd": 57
   },
   "evo": {
    "to": "m117",
    "level": 22
   },
   "stage": 1,
   "learnset": [
    "poison_01",
    "poison_02",
    "poison_03",
    "poison_06",
    "poison_07",
    "normal_10",
    "normal_08",
    "normal_04",
    "electric_08",
    "electric_02",
    "dragon_03",
    "dragon_02",
    "fairy_01",
    "fairy_02",
    "poison_x03",
    "poison_x01",
    "poison_x08",
    "poison_x16",
    "poison_x06",
    "poison_x05",
    "poison_x07",
    "poison_x02",
    "rock_x11",
    "rock_x04"
   ],
   "desc": "どくの湿地に すむ。からだの もようは もうどくの しるし。",
   "sprite": {
    "seed": 109276765,
    "plan": "serpent",
    "size": 1,
    "image": ""
   },
   "expYield": 24
  },
  {
   "id": "m117",
   "no": 117,
   "name": "ムラサディオス",
   "types": [
    "poison"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 101,
    "atk": 94,
    "def": 77,
    "spd": 85
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "poison_01",
    "poison_02",
    "poison_03",
    "poison_06",
    "poison_07",
    "normal_10",
    "normal_08",
    "normal_04",
    "electric_08",
    "electric_02",
    "dragon_03",
    "dragon_02",
    "fairy_01",
    "fairy_02",
    "poison_x03",
    "poison_x01",
    "poison_x08",
    "poison_x16",
    "poison_x06",
    "poison_x05",
    "poison_x07",
    "poison_x02",
    "rock_x11",
    "rock_x04",
    "poison_04",
    "poison_05",
    "normal_09",
    "electric_05",
    "electric_03",
    "bug_02",
    "bug_07",
    "grass_09",
    "grass_05",
    "poison_x13",
    "poison_x11",
    "poison_x12",
    "poison_x10",
    "poison_x09",
    "rock_x08",
    "rock_x06"
   ],
   "desc": "くらい下水道に すむ。からだの もようは もうどくの しるし。",
   "sprite": {
    "seed": 109276765,
    "plan": "serpent",
    "size": 3,
    "image": ""
   },
   "expYield": 36
  },
  {
   "id": "m118",
   "no": 118,
   "name": "ドロンドル",
   "types": [
    "poison"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 65,
    "atk": 66,
    "def": 86,
    "spd": 75
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "poison_01",
    "poison_02",
    "poison_03",
    "poison_04",
    "poison_05",
    "poison_06",
    "poison_07",
    "normal_04",
    "normal_06",
    "normal_02",
    "rock_07",
    "rock_01",
    "poison_x07",
    "poison_x14",
    "poison_x16",
    "poison_x05",
    "poison_x08",
    "dark_x08",
    "dark_x11"
   ],
   "desc": "ごみすてばに すむ。くさった ものが だいこうぶつ。",
   "sprite": {
    "seed": 750432837,
    "plan": "bug",
    "size": 2,
    "image": ""
   },
   "expYield": 29
  },
  {
   "id": "m119",
   "no": 119,
   "name": "ヘドロラ",
   "types": [
    "poison"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 78,
    "atk": 81,
    "def": 79,
    "spd": 74
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "poison_01",
    "poison_02",
    "poison_03",
    "poison_04",
    "poison_05",
    "poison_06",
    "poison_07",
    "normal_04",
    "normal_01",
    "normal_08",
    "steel_02",
    "steel_04",
    "psychic_08",
    "psychic_02",
    "poison_x17",
    "poison_x07",
    "poison_x16",
    "poison_x14",
    "poison_x15",
    "grass_x04",
    "grass_x10"
   ],
   "desc": "ぬまちに すむ。ふれた くさが たちまち かれる。",
   "sprite": {
    "seed": 1893933515,
    "plan": "serpent",
    "size": 2,
    "image": ""
   },
   "expYield": 31
  },
  {
   "id": "m120",
   "no": 120,
   "name": "ガスビー",
   "types": [
    "poison",
    "bug"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 70,
    "atk": 87,
    "def": 80,
    "spd": 86
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "poison_01",
    "poison_02",
    "poison_03",
    "poison_04",
    "poison_05",
    "poison_06",
    "poison_07",
    "bug_01",
    "bug_02",
    "bug_03",
    "bug_04",
    "bug_05",
    "bug_06",
    "bug_07",
    "bug_08",
    "normal_08",
    "normal_03",
    "normal_01",
    "fighting_06",
    "fighting_03",
    "steel_04",
    "steel_01",
    "poison_x08",
    "poison_x04",
    "poison_x07",
    "poison_x16",
    "poison_x17",
    "bug_x14",
    "bug_x15",
    "bug_x05",
    "bug_x08",
    "bug_x06",
    "bug_x01",
    "bug_x07",
    "rock_x05",
    "rock_x12"
   ],
   "desc": "ごみすてばに すむ。からだの もようは もうどくの しるし。じゅえきを もとめて あつまる。",
   "sprite": {
    "seed": 1839369173,
    "plan": "serpent",
    "size": 2,
    "image": ""
   },
   "expYield": 32
  },
  {
   "id": "m121",
   "no": 121,
   "name": "ガイアッチ",
   "types": [
    "ground"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 52,
    "atk": 58,
    "def": 67,
    "spd": 34
   },
   "evo": {
    "to": "m122",
    "level": 15
   },
   "stage": 1,
   "learnset": [
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_07",
    "normal_10",
    "normal_04",
    "normal_05",
    "grass_05",
    "grass_08",
    "ground_x04",
    "ground_x07",
    "ground_x17",
    "ground_x11",
    "ground_x05",
    "ground_x08",
    "fighting_x09",
    "fighting_x03"
   ],
   "desc": "こうやに すむ。ほねを だいじに もちあるく。",
   "sprite": {
    "seed": 967888893,
    "plan": "quad",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 21
  },
  {
   "id": "m122",
   "no": 122,
   "name": "ガイアボー",
   "types": [
    "ground"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 74,
    "atk": 81,
    "def": 90,
    "spd": 49
   },
   "evo": {
    "to": "m123",
    "level": 30
   },
   "stage": 2,
   "learnset": [
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_07",
    "normal_10",
    "normal_04",
    "normal_05",
    "grass_05",
    "grass_08",
    "ground_x04",
    "ground_x07",
    "ground_x17",
    "ground_x11",
    "ground_x05",
    "ground_x08",
    "fighting_x09",
    "fighting_x03",
    "ground_05",
    "normal_03",
    "normal_09",
    "fairy_07",
    "fairy_03",
    "ghost_08",
    "ghost_03",
    "ground_x01",
    "ground_x03",
    "ground_x12",
    "fairy_x12",
    "fairy_x02"
   ],
   "desc": "すなはまに すむ。じしんを よちできる という。",
   "sprite": {
    "seed": 967888893,
    "plan": "quad",
    "size": 2,
    "image": ""
   },
   "expYield": 29
  },
  {
   "id": "m123",
   "no": 123,
   "name": "ガイアディオス",
   "types": [
    "ground"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 94,
    "atk": 101,
    "def": 122,
    "spd": 59
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_07",
    "normal_10",
    "normal_04",
    "normal_05",
    "grass_05",
    "grass_08",
    "ground_x04",
    "ground_x07",
    "ground_x17",
    "ground_x11",
    "ground_x05",
    "ground_x08",
    "fighting_x09",
    "fighting_x03",
    "ground_05",
    "normal_03",
    "normal_09",
    "fairy_07",
    "fairy_03",
    "ghost_08",
    "ghost_03",
    "ground_x01",
    "ground_x03",
    "ground_x12",
    "fairy_x12",
    "fairy_x02",
    "ground_06",
    "normal_02",
    "normal_01",
    "ice_02",
    "ice_08",
    "ground_x09",
    "dark_x05",
    "dark_x10"
   ],
   "desc": "こうやに すむ。じしんを よちできる という。",
   "sprite": {
    "seed": 967888893,
    "plan": "quad",
    "size": 3,
    "image": ""
   },
   "expYield": 38
  },
  {
   "id": "m124",
   "no": 124,
   "name": "スナッチ",
   "types": [
    "ground"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 51,
    "atk": 61,
    "def": 50,
    "spd": 48
   },
   "evo": {
    "to": "m125",
    "level": 14
   },
   "stage": 1,
   "learnset": [
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_07",
    "normal_05",
    "normal_03",
    "normal_09",
    "fighting_01",
    "fighting_03",
    "ground_x11",
    "ground_x06",
    "ground_x17",
    "ground_x02",
    "ground_x04",
    "dragon_x08",
    "dragon_x16"
   ],
   "desc": "すなはまに すむ。じめんに もぐって ねむる。",
   "sprite": {
    "seed": 835046457,
    "plan": "biped",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 21
  },
  {
   "id": "m125",
   "no": 125,
   "name": "スナネス",
   "types": [
    "ground"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 68,
    "atk": 88,
    "def": 68,
    "spd": 64
   },
   "evo": {
    "to": "m126",
    "level": 36
   },
   "stage": 2,
   "learnset": [
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_07",
    "normal_05",
    "normal_03",
    "normal_09",
    "fighting_01",
    "fighting_03",
    "ground_x11",
    "ground_x06",
    "ground_x17",
    "ground_x02",
    "ground_x04",
    "dragon_x08",
    "dragon_x16",
    "ground_05",
    "normal_01",
    "normal_02",
    "bug_08",
    "bug_04",
    "grass_05",
    "grass_02",
    "ground_x01",
    "ground_x03",
    "psychic_x04",
    "psychic_x13"
   ],
   "desc": "こうやに すむ。じめんに もぐって ねむる。",
   "sprite": {
    "seed": 835046457,
    "plan": "biped",
    "size": 2,
    "image": ""
   },
   "expYield": 29
  },
  {
   "id": "m126",
   "no": 126,
   "name": "スナゴルド",
   "types": [
    "ground"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 95,
    "atk": 105,
    "def": 91,
    "spd": 88
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_07",
    "normal_05",
    "normal_03",
    "normal_09",
    "fighting_01",
    "fighting_03",
    "ground_x11",
    "ground_x06",
    "ground_x17",
    "ground_x02",
    "ground_x04",
    "dragon_x08",
    "dragon_x16",
    "ground_05",
    "normal_01",
    "normal_02",
    "bug_08",
    "bug_04",
    "grass_05",
    "grass_02",
    "ground_x01",
    "ground_x03",
    "psychic_x04",
    "psychic_x13",
    "ground_06",
    "normal_08",
    "grass_08",
    "grass_03",
    "dark_05",
    "dark_08",
    "ground_x09",
    "ground_x05",
    "ground_x08",
    "fairy_x01",
    "fairy_x17"
   ],
   "desc": "あなぐらに すむ。ほねを だいじに もちあるく。",
   "sprite": {
    "seed": 835046457,
    "plan": "biped",
    "size": 3,
    "image": ""
   },
   "expYield": 38
  },
  {
   "id": "m127",
   "no": 127,
   "name": "ジシポン",
   "types": [
    "ground"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 57,
    "atk": 71,
    "def": 72,
    "spd": 41
   },
   "evo": {
    "to": "m128",
    "level": 23
   },
   "stage": 1,
   "learnset": [
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_07",
    "normal_10",
    "normal_08",
    "normal_01",
    "dark_04",
    "dark_08",
    "ground_x01",
    "ground_x02",
    "ground_x17",
    "ground_x05",
    "ground_x07",
    "ground_x10",
    "ground_x06",
    "ground_x09",
    "fire_x08",
    "fire_x09"
   ],
   "desc": "こうやに すむ。ほねを だいじに もちあるく。",
   "sprite": {
    "seed": 449267302,
    "plan": "quad",
    "size": 1,
    "image": ""
   },
   "expYield": 24
  },
  {
   "id": "m128",
   "no": 128,
   "name": "ジシヴァーン",
   "types": [
    "ground",
    "steel"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 89,
    "atk": 102,
    "def": 114,
    "spd": 61
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_07",
    "normal_10",
    "normal_08",
    "normal_01",
    "dark_04",
    "dark_08",
    "ground_x01",
    "ground_x02",
    "ground_x17",
    "ground_x05",
    "ground_x07",
    "ground_x10",
    "ground_x06",
    "ground_x09",
    "fire_x08",
    "fire_x09",
    "ground_05",
    "ground_06",
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_05",
    "steel_06",
    "steel_07",
    "normal_04",
    "normal_05",
    "psychic_04",
    "psychic_07",
    "ground_x03",
    "ground_x04",
    "ground_x14",
    "ground_x12",
    "steel_x08",
    "steel_x10",
    "steel_x05",
    "steel_x01",
    "steel_x16",
    "steel_x13",
    "steel_x11",
    "steel_x12",
    "ice_x03",
    "ice_x12"
   ],
   "desc": "こうやに すむ。ほねを だいじに もちあるく。ギアの おとで きもちを つたえる。",
   "sprite": {
    "seed": 449267302,
    "plan": "quad",
    "size": 3,
    "image": ""
   },
   "expYield": 37
  },
  {
   "id": "m129",
   "no": 129,
   "name": "ホネチュ",
   "types": [
    "ground"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 64,
    "atk": 73,
    "def": 55,
    "spd": 43
   },
   "evo": {
    "to": "m130",
    "level": 28
   },
   "stage": 1,
   "learnset": [
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_07",
    "normal_05",
    "normal_08",
    "normal_04",
    "electric_04",
    "electric_07",
    "ground_x07",
    "ground_x01",
    "ground_x03",
    "ground_x10",
    "ground_x04",
    "ground_x05",
    "ground_x06",
    "ground_x08",
    "flying_x10",
    "flying_x01"
   ],
   "desc": "こうやに すむ。じめんに もぐって ねむる。",
   "sprite": {
    "seed": 1859815262,
    "plan": "biped",
    "size": 1,
    "image": ""
   },
   "expYield": 24
  },
  {
   "id": "m130",
   "no": 130,
   "name": "ホネザー",
   "types": [
    "ground"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 92,
    "atk": 108,
    "def": 83,
    "spd": 65
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_07",
    "normal_05",
    "normal_08",
    "normal_04",
    "electric_04",
    "electric_07",
    "ground_x07",
    "ground_x01",
    "ground_x03",
    "ground_x10",
    "ground_x04",
    "ground_x05",
    "ground_x06",
    "ground_x08",
    "flying_x10",
    "flying_x01",
    "ground_05",
    "ground_06",
    "normal_09",
    "normal_02",
    "normal_06",
    "bug_05",
    "bug_07",
    "psychic_04",
    "psychic_08",
    "ground_x16",
    "ground_x15",
    "ground_x12",
    "ground_x13",
    "fire_x01",
    "fire_x12"
   ],
   "desc": "こうやに すむ。すなを まきあげて てきを まどわす。",
   "sprite": {
    "seed": 1859815262,
    "plan": "biped",
    "size": 3,
    "image": ""
   },
   "expYield": 35
  },
  {
   "id": "m131",
   "no": 131,
   "name": "サバポン",
   "types": [
    "ground"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 76,
    "atk": 60,
    "def": 59,
    "spd": 45
   },
   "evo": {
    "to": "m132",
    "level": 28
   },
   "stage": 1,
   "learnset": [
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_07",
    "normal_10",
    "normal_09",
    "normal_01",
    "flying_04",
    "flying_03",
    "rock_02",
    "rock_07",
    "ground_x01",
    "ground_x11",
    "ground_x02",
    "ground_x10",
    "ground_x07",
    "ground_x04",
    "ground_x03",
    "ground_x17",
    "bug_x05",
    "bug_x03"
   ],
   "desc": "あなぐらに すむ。ほねを だいじに もちあるく。",
   "sprite": {
    "seed": 2047523953,
    "plan": "biped",
    "size": 1,
    "image": ""
   },
   "expYield": 24
  },
  {
   "id": "m132",
   "no": 132,
   "name": "サバジェネラ",
   "types": [
    "ground"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 110,
    "atk": 86,
    "def": 89,
    "spd": 69
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_07",
    "normal_10",
    "normal_09",
    "normal_01",
    "flying_04",
    "flying_03",
    "rock_02",
    "rock_07",
    "ground_x01",
    "ground_x11",
    "ground_x02",
    "ground_x10",
    "ground_x07",
    "ground_x04",
    "ground_x03",
    "ground_x17",
    "bug_x05",
    "bug_x03",
    "ground_05",
    "ground_06",
    "normal_03",
    "rock_05",
    "ground_x05",
    "ground_x09",
    "ground_x16",
    "normal_x12",
    "normal_x03"
   ],
   "desc": "がけの地層に すむ。ほねを だいじに もちあるく。",
   "sprite": {
    "seed": 2047523953,
    "plan": "biped",
    "size": 3,
    "image": ""
   },
   "expYield": 35
  },
  {
   "id": "m133",
   "no": 133,
   "name": "ツチドル",
   "types": [
    "ground",
    "rock"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 94,
    "atk": 72,
    "def": 111,
    "spd": 69
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_05",
    "ground_06",
    "ground_07",
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_04",
    "rock_05",
    "rock_06",
    "rock_07",
    "normal_01",
    "normal_03",
    "normal_04",
    "steel_04",
    "steel_02",
    "grass_09",
    "grass_04",
    "ground_x12",
    "ground_x04",
    "ground_x14",
    "ground_x17",
    "ground_x07",
    "ground_x09",
    "rock_x13",
    "rock_x06",
    "rock_x11",
    "rock_x07",
    "rock_x15",
    "rock_x09",
    "rock_x04",
    "fairy_x06",
    "fairy_x11"
   ],
   "desc": "あなぐらに すむ。ほねを だいじに もちあるく。なんぜんねんも ねむっていた。",
   "sprite": {
    "seed": 103005446,
    "plan": "biped",
    "size": 2,
    "image": ""
   },
   "expYield": 35
  },
  {
   "id": "m134",
   "no": 134,
   "name": "ドロナス",
   "types": [
    "ground",
    "steel"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 89,
    "atk": 86,
    "def": 87,
    "spd": 66
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_05",
    "ground_06",
    "ground_07",
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_05",
    "steel_06",
    "steel_07",
    "normal_09",
    "normal_08",
    "normal_05",
    "fighting_08",
    "fighting_05",
    "ground_x17",
    "ground_x05",
    "ground_x15",
    "ground_x08",
    "ground_x11",
    "ground_x09",
    "ground_x06",
    "steel_x17",
    "steel_x09",
    "steel_x11",
    "steel_x13",
    "steel_x15",
    "steel_x10",
    "dark_x11",
    "dark_x04"
   ],
   "desc": "あなぐらに すむ。じめんに もぐって ねむる。さびないように ていれを かかさない。",
   "sprite": {
    "seed": 493770516,
    "plan": "quad",
    "size": 2,
    "image": ""
   },
   "expYield": 33
  },
  {
   "id": "m135",
   "no": 135,
   "name": "モグゴン",
   "types": [
    "ground",
    "rock"
   ],
   "rarity": 5,
   "legendary": false,
   "base": {
    "hp": 72,
    "atk": 93,
    "def": 104,
    "spd": 68
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_05",
    "ground_06",
    "ground_07",
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_04",
    "rock_05",
    "rock_06",
    "rock_07",
    "normal_06",
    "normal_10",
    "normal_02",
    "steel_01",
    "steel_03",
    "ghost_04",
    "ghost_08",
    "ground_x02",
    "ground_x10",
    "ground_x16",
    "ground_x01",
    "ground_x04",
    "ground_x08",
    "ground_x15",
    "rock_x09",
    "rock_x17",
    "rock_x07",
    "rock_x14",
    "rock_x15",
    "rock_x12",
    "rock_x11",
    "rock_x03",
    "ghost_x13",
    "ghost_x07"
   ],
   "desc": "こうやに すむ。ほねを だいじに もちあるく。いわを たべて おおきくなる。",
   "sprite": {
    "seed": 1355074521,
    "plan": "blob",
    "size": 2,
    "image": ""
   },
   "expYield": 34
  },
  {
   "id": "m136",
   "no": 136,
   "name": "タカピィ",
   "types": [
    "flying"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 47,
    "atk": 52,
    "def": 45,
    "spd": 61
   },
   "evo": {
    "to": "m137",
    "level": 15
   },
   "stage": 1,
   "learnset": [
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_07",
    "normal_10",
    "normal_02",
    "normal_08",
    "bug_01",
    "bug_03",
    "ghost_07",
    "ghost_01",
    "fighting_03",
    "fighting_04",
    "flying_x07",
    "flying_x06",
    "flying_x05",
    "flying_x03",
    "flying_x16",
    "flying_x11",
    "flying_x10",
    "ghost_x04",
    "ghost_x03"
   ],
   "desc": "ふうしゃの丘に すむ。かぜを よんで そらを まう。",
   "sprite": {
    "seed": 207175637,
    "plan": "bird",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 20
  },
  {
   "id": "m137",
   "no": 137,
   "name": "タカダム",
   "types": [
    "flying"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 66,
    "atk": 68,
    "def": 59,
    "spd": 83
   },
   "evo": {
    "to": "m138",
    "level": 35
   },
   "stage": 2,
   "learnset": [
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_07",
    "normal_10",
    "normal_02",
    "normal_08",
    "bug_01",
    "bug_03",
    "ghost_07",
    "ghost_01",
    "fighting_03",
    "fighting_04",
    "flying_x07",
    "flying_x06",
    "flying_x05",
    "flying_x03",
    "flying_x16",
    "flying_x11",
    "flying_x10",
    "ghost_x04",
    "ghost_x03",
    "flying_05",
    "normal_05",
    "normal_01",
    "normal_04",
    "ground_02",
    "ground_07",
    "dark_05",
    "dark_07",
    "flying_x12",
    "flying_x01",
    "flying_x04",
    "flying_x13",
    "flying_x08",
    "rock_x13",
    "rock_x02"
   ],
   "desc": "がけの巣に すむ。はねの おとが ここちよい。",
   "sprite": {
    "seed": 207175637,
    "plan": "bird",
    "size": 2,
    "image": ""
   },
   "expYield": 28
  },
  {
   "id": "m138",
   "no": 138,
   "name": "タカレクス",
   "types": [
    "flying"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 81,
    "atk": 97,
    "def": 80,
    "spd": 113
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_07",
    "normal_10",
    "normal_02",
    "normal_08",
    "bug_01",
    "bug_03",
    "ghost_07",
    "ghost_01",
    "fighting_03",
    "fighting_04",
    "flying_x07",
    "flying_x06",
    "flying_x05",
    "flying_x03",
    "flying_x16",
    "flying_x11",
    "flying_x10",
    "ghost_x04",
    "ghost_x03",
    "flying_05",
    "normal_05",
    "normal_01",
    "normal_04",
    "ground_02",
    "ground_07",
    "dark_05",
    "dark_07",
    "flying_x12",
    "flying_x01",
    "flying_x04",
    "flying_x13",
    "flying_x08",
    "rock_x13",
    "rock_x02",
    "flying_06",
    "normal_09",
    "grass_05",
    "grass_08",
    "electric_02",
    "electric_04",
    "dark_04",
    "dark_08",
    "flying_x14",
    "rock_x09"
   ],
   "desc": "がけの巣に すむ。はねの おとが ここちよい。",
   "sprite": {
    "seed": 207175637,
    "plan": "bird",
    "size": 3,
    "image": ""
   },
   "expYield": 37
  },
  {
   "id": "m139",
   "no": 139,
   "name": "フワッチ",
   "types": [
    "flying"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 43,
    "atk": 54,
    "def": 53,
    "spd": 57
   },
   "evo": {
    "to": "m140",
    "level": 14
   },
   "stage": 1,
   "learnset": [
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_07",
    "normal_09",
    "normal_02",
    "normal_10",
    "fairy_06",
    "fairy_03",
    "rock_07",
    "rock_01",
    "flying_x10",
    "flying_x08",
    "flying_x05",
    "flying_x03",
    "flying_x11",
    "flying_x09",
    "rock_x17",
    "rock_x04"
   ],
   "desc": "がけの巣に すむ。たかい ところから えものを さがす。",
   "sprite": {
    "seed": 1544386775,
    "plan": "bird",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 21
  },
  {
   "id": "m140",
   "no": 140,
   "name": "フワダム",
   "types": [
    "flying"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 60,
    "atk": 71,
    "def": 70,
    "spd": 75
   },
   "evo": {
    "to": "m141",
    "level": 34
   },
   "stage": 2,
   "learnset": [
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_07",
    "normal_09",
    "normal_02",
    "normal_10",
    "fairy_06",
    "fairy_03",
    "rock_07",
    "rock_01",
    "flying_x10",
    "flying_x08",
    "flying_x05",
    "flying_x03",
    "flying_x11",
    "flying_x09",
    "rock_x17",
    "rock_x04",
    "flying_05",
    "normal_08",
    "normal_01",
    "dark_05",
    "dark_03",
    "flying_x06",
    "flying_x04",
    "bug_x17",
    "bug_x16"
   ],
   "desc": "ふうしゃの丘に すむ。かぜを よんで そらを まう。",
   "sprite": {
    "seed": 1544386775,
    "plan": "bird",
    "size": 2,
    "image": ""
   },
   "expYield": 28
  },
  {
   "id": "m141",
   "no": 141,
   "name": "フワギガント",
   "types": [
    "flying"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 76,
    "atk": 96,
    "def": 99,
    "spd": 105
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_07",
    "normal_09",
    "normal_02",
    "normal_10",
    "fairy_06",
    "fairy_03",
    "rock_07",
    "rock_01",
    "flying_x10",
    "flying_x08",
    "flying_x05",
    "flying_x03",
    "flying_x11",
    "flying_x09",
    "rock_x17",
    "rock_x04",
    "flying_05",
    "normal_08",
    "normal_01",
    "dark_05",
    "dark_03",
    "flying_x06",
    "flying_x04",
    "bug_x17",
    "bug_x16",
    "flying_06",
    "dragon_07",
    "dragon_04",
    "fighting_01",
    "fighting_03",
    "bug_03",
    "bug_01",
    "flying_x17",
    "flying_x16",
    "flying_x07",
    "water_x11",
    "water_x07"
   ],
   "desc": "ふうしゃの丘に すむ。わたりの きせつに なると むれを つくる。",
   "sprite": {
    "seed": 1544386775,
    "plan": "bird",
    "size": 3,
    "image": ""
   },
   "expYield": 38
  },
  {
   "id": "m142",
   "no": 142,
   "name": "カゼピコ",
   "types": [
    "flying"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 50,
    "atk": 64,
    "def": 47,
    "spd": 57
   },
   "evo": {
    "to": "m143",
    "level": 27
   },
   "stage": 1,
   "learnset": [
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_07",
    "normal_05",
    "normal_10",
    "normal_08",
    "water_02",
    "water_03",
    "dark_02",
    "dark_07",
    "flying_x01",
    "flying_x06",
    "flying_x08",
    "flying_x05",
    "flying_x02",
    "flying_x11",
    "bug_x07",
    "bug_x10"
   ],
   "desc": "がけの巣に すむ。たかい ところから えものを さがす。",
   "sprite": {
    "seed": 1008026553,
    "plan": "bird",
    "size": 1,
    "image": ""
   },
   "expYield": 22
  },
  {
   "id": "m143",
   "no": 143,
   "name": "カゼガル",
   "types": [
    "flying"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 76,
    "atk": 93,
    "def": 73,
    "spd": 90
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_07",
    "normal_05",
    "normal_10",
    "normal_08",
    "water_02",
    "water_03",
    "dark_02",
    "dark_07",
    "flying_x01",
    "flying_x06",
    "flying_x08",
    "flying_x05",
    "flying_x02",
    "flying_x11",
    "bug_x07",
    "bug_x10",
    "flying_05",
    "flying_06",
    "normal_09",
    "normal_02",
    "electric_01",
    "electric_08",
    "grass_01",
    "grass_03",
    "dark_01",
    "dark_08",
    "flying_x07",
    "flying_x12",
    "flying_x15",
    "flying_x04",
    "psychic_x12",
    "psychic_x03"
   ],
   "desc": "ふうしゃの丘に すむ。わたりの きせつに なると むれを つくる。",
   "sprite": {
    "seed": 1008026553,
    "plan": "bird",
    "size": 3,
    "image": ""
   },
   "expYield": 33
  },
  {
   "id": "m144",
   "no": 144,
   "name": "クモポン",
   "types": [
    "flying"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 60,
    "atk": 56,
    "def": 57,
    "spd": 66
   },
   "evo": {
    "to": "m145",
    "level": 20
   },
   "stage": 1,
   "learnset": [
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_07",
    "normal_10",
    "normal_05",
    "normal_09",
    "fire_01",
    "fire_02",
    "rock_02",
    "rock_01",
    "flying_x05",
    "flying_x11",
    "flying_x08",
    "flying_x04",
    "flying_x02",
    "psychic_x02",
    "psychic_x09"
   ],
   "desc": "がけの巣に すむ。はねの おとが ここちよい。",
   "sprite": {
    "seed": 561013243,
    "plan": "bird",
    "size": 1,
    "image": ""
   },
   "expYield": 24
  },
  {
   "id": "m145",
   "no": 145,
   "name": "クモラン",
   "types": [
    "flying"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 86,
    "atk": 86,
    "def": 90,
    "spd": 98
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_07",
    "normal_10",
    "normal_05",
    "normal_09",
    "fire_01",
    "fire_02",
    "rock_02",
    "rock_01",
    "flying_x05",
    "flying_x11",
    "flying_x08",
    "flying_x04",
    "flying_x02",
    "psychic_x02",
    "psychic_x09",
    "flying_05",
    "flying_06",
    "normal_02",
    "fairy_02",
    "fairy_01",
    "bug_04",
    "bug_02",
    "flying_x09",
    "flying_x03",
    "flying_x17",
    "flying_x10",
    "dragon_x05",
    "dragon_x12"
   ],
   "desc": "ひろい草原の上空に すむ。はねの おとが ここちよい。",
   "sprite": {
    "seed": 561013243,
    "plan": "bird",
    "size": 3,
    "image": ""
   },
   "expYield": 36
  },
  {
   "id": "m146",
   "no": 146,
   "name": "ソラタン",
   "types": [
    "flying"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 44,
    "atk": 67,
    "def": 51,
    "spd": 64
   },
   "evo": {
    "to": "m147",
    "level": 21
   },
   "stage": 1,
   "learnset": [
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_07",
    "normal_10",
    "normal_02",
    "normal_09",
    "water_07",
    "water_05",
    "dragon_01",
    "dragon_07",
    "flying_x11",
    "flying_x08",
    "flying_x16",
    "flying_x02",
    "flying_x09",
    "flying_x03",
    "ghost_x09",
    "ghost_x02"
   ],
   "desc": "がけの巣に すむ。たかい ところから えものを さがす。",
   "sprite": {
    "seed": 339581447,
    "plan": "bird",
    "size": 1,
    "image": ""
   },
   "expYield": 23
  },
  {
   "id": "m147",
   "no": 147,
   "name": "ソラザー",
   "types": [
    "flying"
   ],
   "rarity": 5,
   "legendary": false,
   "base": {
    "hp": 64,
    "atk": 101,
    "def": 77,
    "spd": 96
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_07",
    "normal_10",
    "normal_02",
    "normal_09",
    "water_07",
    "water_05",
    "dragon_01",
    "dragon_07",
    "flying_x11",
    "flying_x08",
    "flying_x16",
    "flying_x02",
    "flying_x09",
    "flying_x03",
    "ghost_x09",
    "ghost_x02",
    "flying_05",
    "flying_06",
    "normal_03",
    "normal_01",
    "normal_06",
    "fighting_04",
    "fighting_05",
    "flying_x04",
    "flying_x12",
    "flying_x07",
    "flying_x14",
    "flying_x10",
    "fire_x16",
    "fire_x11"
   ],
   "desc": "ひろい草原の上空に すむ。はねの おとが ここちよい。",
   "sprite": {
    "seed": 339581447,
    "plan": "bird",
    "size": 3,
    "image": ""
   },
   "expYield": 34
  },
  {
   "id": "m148",
   "no": 148,
   "name": "ハネット",
   "types": [
    "flying"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 82,
    "atk": 80,
    "def": 68,
    "spd": 114
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_05",
    "flying_06",
    "flying_07",
    "normal_03",
    "normal_08",
    "normal_01",
    "ground_05",
    "ground_04",
    "flying_x16",
    "flying_x06",
    "flying_x07",
    "flying_x14",
    "flying_x01",
    "flying_x09",
    "flying_x08",
    "fairy_x16",
    "fairy_x01"
   ],
   "desc": "がけの巣に すむ。わたりの きせつに なると むれを つくる。",
   "sprite": {
    "seed": 744898874,
    "plan": "bird",
    "size": 2,
    "image": ""
   },
   "expYield": 34
  },
  {
   "id": "m149",
   "no": 149,
   "name": "ツバゴン",
   "types": [
    "flying"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 76,
    "atk": 74,
    "def": 55,
    "spd": 98
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_05",
    "flying_06",
    "flying_07",
    "normal_08",
    "normal_05",
    "normal_03",
    "dragon_04",
    "dragon_02",
    "grass_01",
    "grass_03",
    "flying_x15",
    "flying_x02",
    "flying_x16",
    "flying_x08",
    "flying_x12",
    "flying_x03",
    "flying_x01",
    "bug_x06",
    "bug_x04"
   ],
   "desc": "ひろい草原の上空に すむ。かぜを よんで そらを まう。",
   "sprite": {
    "seed": 1077655627,
    "plan": "bird",
    "size": 2,
    "image": ""
   },
   "expYield": 30
  },
  {
   "id": "m150",
   "no": 150,
   "name": "ピヨビー",
   "types": [
    "flying"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 73,
    "atk": 79,
    "def": 90,
    "spd": 91
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_05",
    "flying_06",
    "flying_07",
    "normal_05",
    "normal_01",
    "normal_10",
    "grass_02",
    "grass_05",
    "steel_01",
    "steel_03",
    "flying_x03",
    "flying_x15",
    "flying_x16",
    "flying_x17",
    "flying_x14",
    "flying_x05",
    "flying_x11",
    "rock_x17",
    "rock_x10"
   ],
   "desc": "たかい空に すむ。はねの おとが ここちよい。",
   "sprite": {
    "seed": 538000196,
    "plan": "bird",
    "size": 2,
    "image": ""
   },
   "expYield": 33
  },
  {
   "id": "m151",
   "no": 151,
   "name": "サイミ",
   "types": [
    "psychic"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 46,
    "atk": 47,
    "def": 49,
    "spd": 56
   },
   "evo": {
    "to": "m152",
    "level": 15
   },
   "stage": 1,
   "learnset": [
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_07",
    "psychic_08",
    "normal_08",
    "normal_09",
    "normal_01",
    "ground_04",
    "ground_07",
    "ghost_04",
    "ghost_07",
    "rock_02",
    "rock_05",
    "psychic_x03",
    "psychic_x06",
    "psychic_x08",
    "psychic_x17",
    "psychic_x16",
    "psychic_x04",
    "psychic_x10",
    "psychic_x05",
    "electric_x16",
    "electric_x17"
   ],
   "desc": "ゆめのなかに すむ。ひとの ゆめに はいりこむ。",
   "sprite": {
    "seed": 958114946,
    "plan": "blob",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 20
  },
  {
   "id": "m152",
   "no": 152,
   "name": "サイドン",
   "types": [
    "psychic"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 63,
    "atk": 66,
    "def": 65,
    "spd": 75
   },
   "evo": {
    "to": "m153",
    "level": 36
   },
   "stage": 2,
   "learnset": [
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_07",
    "psychic_08",
    "normal_08",
    "normal_09",
    "normal_01",
    "ground_04",
    "ground_07",
    "ghost_04",
    "ghost_07",
    "rock_02",
    "rock_05",
    "psychic_x03",
    "psychic_x06",
    "psychic_x08",
    "psychic_x17",
    "psychic_x16",
    "psychic_x04",
    "psychic_x10",
    "psychic_x05",
    "electric_x16",
    "electric_x17",
    "psychic_05",
    "normal_04",
    "normal_05",
    "ice_08",
    "ice_03",
    "water_01",
    "water_07",
    "psychic_x01",
    "psychic_x02",
    "fairy_x02",
    "fairy_x06"
   ],
   "desc": "ゆめのなかに すむ。ひとの ゆめに はいりこむ。",
   "sprite": {
    "seed": 958114946,
    "plan": "blob",
    "size": 2,
    "image": ""
   },
   "expYield": 27
  },
  {
   "id": "m153",
   "no": 153,
   "name": "サイカイザー",
   "types": [
    "psychic",
    "fairy"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 84,
    "atk": 87,
    "def": 88,
    "spd": 98
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_07",
    "psychic_08",
    "normal_08",
    "normal_09",
    "normal_01",
    "ground_04",
    "ground_07",
    "ghost_04",
    "ghost_07",
    "rock_02",
    "rock_05",
    "psychic_x03",
    "psychic_x06",
    "psychic_x08",
    "psychic_x17",
    "psychic_x16",
    "psychic_x04",
    "psychic_x10",
    "psychic_x05",
    "electric_x16",
    "electric_x17",
    "psychic_05",
    "normal_04",
    "normal_05",
    "ice_08",
    "ice_03",
    "water_01",
    "water_07",
    "psychic_x01",
    "psychic_x02",
    "fairy_x02",
    "fairy_x06",
    "psychic_06",
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_04",
    "fairy_05",
    "fairy_06",
    "fairy_07",
    "normal_10",
    "steel_07",
    "steel_03",
    "electric_02",
    "electric_07",
    "psychic_x14",
    "psychic_x13",
    "psychic_x15",
    "fairy_x14",
    "fairy_x07",
    "fairy_x12",
    "fairy_x11",
    "fairy_x15",
    "fairy_x01",
    "electric_x03",
    "electric_x08"
   ],
   "desc": "ほしのみえる丘に すむ。ひとの ゆめに はいりこむ。みたものを しあわせに する。",
   "sprite": {
    "seed": 958114946,
    "plan": "blob",
    "size": 3,
    "image": ""
   },
   "expYield": 36
  },
  {
   "id": "m154",
   "no": 154,
   "name": "テレポン",
   "types": [
    "psychic"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 54,
    "atk": 60,
    "def": 38,
    "spd": 45
   },
   "evo": {
    "to": "m155",
    "level": 18
   },
   "stage": 1,
   "learnset": [
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_07",
    "psychic_08",
    "normal_10",
    "normal_02",
    "normal_05",
    "ground_02",
    "ground_01",
    "dark_01",
    "dark_03",
    "psychic_x10",
    "psychic_x05",
    "psychic_x02",
    "psychic_x08",
    "psychic_x09",
    "psychic_x16",
    "psychic_x06",
    "psychic_x04",
    "fighting_x05",
    "fighting_x01"
   ],
   "desc": "ほしのみえる丘に すむ。ねんりきで ものを うかせる。",
   "sprite": {
    "seed": 1882017354,
    "plan": "biped",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 20
  },
  {
   "id": "m155",
   "no": 155,
   "name": "テレロス",
   "types": [
    "psychic"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 74,
    "atk": 80,
    "def": 51,
    "spd": 63
   },
   "evo": {
    "to": "m156",
    "level": 34
   },
   "stage": 2,
   "learnset": [
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_07",
    "psychic_08",
    "normal_10",
    "normal_02",
    "normal_05",
    "ground_02",
    "ground_01",
    "dark_01",
    "dark_03",
    "psychic_x10",
    "psychic_x05",
    "psychic_x02",
    "psychic_x08",
    "psychic_x09",
    "psychic_x16",
    "psychic_x06",
    "psychic_x04",
    "fighting_x05",
    "fighting_x01",
    "psychic_05",
    "normal_04",
    "normal_09",
    "dragon_03",
    "dragon_01",
    "psychic_x01",
    "psychic_x11",
    "psychic_x07",
    "psychic_x03",
    "fire_x09",
    "fire_x13"
   ],
   "desc": "ほしのみえる丘に すむ。ひとの ゆめに はいりこむ。",
   "sprite": {
    "seed": 1882017354,
    "plan": "biped",
    "size": 2,
    "image": ""
   },
   "expYield": 27
  },
  {
   "id": "m156",
   "no": 156,
   "name": "テレマキシ",
   "types": [
    "psychic",
    "flying"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 93,
    "atk": 112,
    "def": 70,
    "spd": 76
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_07",
    "psychic_08",
    "normal_10",
    "normal_02",
    "normal_05",
    "ground_02",
    "ground_01",
    "dark_01",
    "dark_03",
    "psychic_x10",
    "psychic_x05",
    "psychic_x02",
    "psychic_x08",
    "psychic_x09",
    "psychic_x16",
    "psychic_x06",
    "psychic_x04",
    "fighting_x05",
    "fighting_x01",
    "psychic_05",
    "normal_04",
    "normal_09",
    "dragon_03",
    "dragon_01",
    "psychic_x01",
    "psychic_x11",
    "psychic_x07",
    "psychic_x03",
    "fire_x09",
    "fire_x13",
    "psychic_06",
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_05",
    "flying_06",
    "flying_07",
    "normal_01",
    "normal_08",
    "water_03",
    "water_07",
    "ice_04",
    "ice_02",
    "flying_x12",
    "flying_x06",
    "flying_x03",
    "flying_x14",
    "flying_x05",
    "flying_x02",
    "flying_x01",
    "flying_x04",
    "fire_x16",
    "fire_x17"
   ],
   "desc": "ふるい図書館に すむ。すこし さきの みらいが みえる。たかい ところから えものを さがす。",
   "sprite": {
    "seed": 1882017354,
    "plan": "biped",
    "size": 3,
    "image": ""
   },
   "expYield": 35
  },
  {
   "id": "m157",
   "no": 157,
   "name": "ヨチモ",
   "types": [
    "psychic"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 56,
    "atk": 63,
    "def": 46,
    "spd": 71
   },
   "evo": {
    "to": "m158",
    "level": 24
   },
   "stage": 1,
   "learnset": [
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_07",
    "psychic_08",
    "normal_02",
    "normal_08",
    "normal_01",
    "fire_02",
    "fire_01",
    "psychic_x03",
    "psychic_x05",
    "psychic_x06",
    "psychic_x17",
    "psychic_x10",
    "psychic_x02",
    "psychic_x04",
    "normal_x09",
    "normal_x02"
   ],
   "desc": "ほしのみえる丘に すむ。ねんりきで ものを うかせる。",
   "sprite": {
    "seed": 1160871804,
    "plan": "floaty",
    "size": 1,
    "image": ""
   },
   "expYield": 24
  },
  {
   "id": "m158",
   "no": 158,
   "name": "ヨチボー",
   "types": [
    "psychic",
    "fairy"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 84,
    "atk": 93,
    "def": 69,
    "spd": 111
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_07",
    "psychic_08",
    "normal_02",
    "normal_08",
    "normal_01",
    "fire_02",
    "fire_01",
    "psychic_x03",
    "psychic_x05",
    "psychic_x06",
    "psychic_x17",
    "psychic_x10",
    "psychic_x02",
    "psychic_x04",
    "normal_x09",
    "normal_x02",
    "psychic_05",
    "psychic_06",
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_04",
    "fairy_05",
    "fairy_06",
    "fairy_07",
    "normal_06",
    "normal_05",
    "normal_10",
    "bug_03",
    "bug_02",
    "fighting_06",
    "fighting_04",
    "grass_03",
    "grass_02",
    "psychic_x13",
    "psychic_x07",
    "psychic_x15",
    "psychic_x14",
    "psychic_x12",
    "fairy_x11",
    "fairy_x14",
    "fairy_x05",
    "fairy_x09",
    "fairy_x08",
    "bug_x11",
    "bug_x07"
   ],
   "desc": "しずかな神社に すむ。すこし さきの みらいが みえる。ほしくずを まとって とぶ。",
   "sprite": {
    "seed": 1160871804,
    "plan": "floaty",
    "size": 3,
    "image": ""
   },
   "expYield": 36
  },
  {
   "id": "m159",
   "no": 159,
   "name": "ルナピィ",
   "types": [
    "psychic"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 47,
    "atk": 60,
    "def": 57,
    "spd": 73
   },
   "evo": {
    "to": "m160",
    "level": 24
   },
   "stage": 1,
   "learnset": [
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_07",
    "psychic_08",
    "normal_01",
    "normal_08",
    "normal_02",
    "ground_02",
    "ground_03",
    "fairy_03",
    "fairy_01",
    "electric_07",
    "electric_01",
    "psychic_x03",
    "psychic_x05",
    "psychic_x04",
    "psychic_x07",
    "psychic_x06",
    "psychic_x16",
    "psychic_x02",
    "ice_x03",
    "ice_x11"
   ],
   "desc": "ほしのみえる丘に すむ。すこし さきの みらいが みえる。",
   "sprite": {
    "seed": 496422005,
    "plan": "floaty",
    "size": 1,
    "image": ""
   },
   "expYield": 24
  },
  {
   "id": "m160",
   "no": 160,
   "name": "ルナバス",
   "types": [
    "psychic",
    "fairy"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 74,
    "atk": 91,
    "def": 84,
    "spd": 113
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_07",
    "psychic_08",
    "normal_01",
    "normal_08",
    "normal_02",
    "ground_02",
    "ground_03",
    "fairy_03",
    "fairy_01",
    "electric_07",
    "electric_01",
    "psychic_x03",
    "psychic_x05",
    "psychic_x04",
    "psychic_x07",
    "psychic_x06",
    "psychic_x16",
    "psychic_x02",
    "ice_x03",
    "ice_x11",
    "psychic_05",
    "psychic_06",
    "fairy_02",
    "fairy_04",
    "fairy_05",
    "fairy_06",
    "fairy_07",
    "normal_04",
    "normal_05",
    "fighting_01",
    "fighting_04",
    "psychic_x01",
    "psychic_x14",
    "psychic_x10",
    "psychic_x11",
    "fairy_x05",
    "fairy_x01",
    "fairy_x11",
    "fairy_x04",
    "fairy_x14",
    "fairy_x08",
    "ice_x17",
    "ice_x13"
   ],
   "desc": "しずかな神社に すむ。すこし さきの みらいが みえる。つきの ひかりを あびて おどる。",
   "sprite": {
    "seed": 496422005,
    "plan": "floaty",
    "size": 3,
    "image": ""
   },
   "expYield": 36
  },
  {
   "id": "m161",
   "no": 161,
   "name": "ユメピコ",
   "types": [
    "psychic"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 47,
    "atk": 57,
    "def": 49,
    "spd": 69
   },
   "evo": {
    "to": "m162",
    "level": 25
   },
   "stage": 1,
   "learnset": [
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_07",
    "psychic_08",
    "normal_01",
    "normal_02",
    "normal_05",
    "fairy_03",
    "fairy_02",
    "psychic_x09",
    "psychic_x16",
    "psychic_x08",
    "psychic_x05",
    "psychic_x06",
    "psychic_x01",
    "psychic_x03",
    "psychic_x07",
    "fighting_x07",
    "fighting_x04"
   ],
   "desc": "しずかな神社に すむ。ひとの ゆめに はいりこむ。",
   "sprite": {
    "seed": 957813463,
    "plan": "floaty",
    "size": 1,
    "image": ""
   },
   "expYield": 22
  },
  {
   "id": "m162",
   "no": 162,
   "name": "ユメドラス",
   "types": [
    "psychic",
    "flying"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 72,
    "atk": 83,
    "def": 76,
    "spd": 102
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_07",
    "psychic_08",
    "normal_01",
    "normal_02",
    "normal_05",
    "fairy_03",
    "fairy_02",
    "psychic_x09",
    "psychic_x16",
    "psychic_x08",
    "psychic_x05",
    "psychic_x06",
    "psychic_x01",
    "psychic_x03",
    "psychic_x07",
    "fighting_x07",
    "fighting_x04",
    "psychic_05",
    "psychic_06",
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_05",
    "flying_06",
    "flying_07",
    "normal_08",
    "poison_06",
    "poison_07",
    "fire_08",
    "fire_06",
    "psychic_x10",
    "psychic_x13",
    "flying_x09",
    "flying_x14",
    "flying_x15",
    "flying_x08",
    "flying_x01",
    "flying_x03",
    "flying_x12",
    "flying_x06",
    "ice_x02",
    "ice_x09"
   ],
   "desc": "ふるい図書館に すむ。ねんりきで ものを うかせる。わたりの きせつに なると むれを つくる。",
   "sprite": {
    "seed": 957813463,
    "plan": "floaty",
    "size": 3,
    "image": ""
   },
   "expYield": 33
  },
  {
   "id": "m163",
   "no": 163,
   "name": "ミラグル",
   "types": [
    "psychic",
    "ghost"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 81,
    "atk": 77,
    "def": 70,
    "spd": 82
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_05",
    "psychic_06",
    "psychic_07",
    "psychic_08",
    "ghost_01",
    "ghost_02",
    "ghost_03",
    "ghost_04",
    "ghost_05",
    "ghost_06",
    "ghost_07",
    "ghost_08",
    "normal_03",
    "normal_02",
    "normal_09",
    "fairy_07",
    "fairy_02",
    "grass_05",
    "grass_02",
    "psychic_x01",
    "psychic_x17",
    "psychic_x04",
    "psychic_x05",
    "psychic_x07",
    "psychic_x15",
    "psychic_x11",
    "psychic_x10",
    "ghost_x11",
    "ghost_x10",
    "ghost_x09",
    "ghost_x03",
    "ghost_x02",
    "ghost_x15",
    "ghost_x12",
    "fire_x13",
    "fire_x11"
   ],
   "desc": "ゆめのなかに すむ。めを とじて めいそうを する。ふしぎな わらいごえが きこえる。",
   "sprite": {
    "seed": 587396952,
    "plan": "floaty",
    "size": 2,
    "image": ""
   },
   "expYield": 31
  },
  {
   "id": "m164",
   "no": 164,
   "name": "ゲンソット",
   "types": [
    "psychic"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 83,
    "atk": 93,
    "def": 64,
    "spd": 75
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_05",
    "psychic_06",
    "psychic_07",
    "psychic_08",
    "normal_06",
    "normal_01",
    "normal_09",
    "water_05",
    "water_01",
    "electric_07",
    "electric_01",
    "grass_09",
    "grass_04",
    "psychic_x03",
    "psychic_x08",
    "psychic_x06",
    "psychic_x16",
    "psychic_x04",
    "psychic_x10",
    "psychic_x13",
    "normal_x05",
    "normal_x04"
   ],
   "desc": "しずかな神社に すむ。ねんりきで ものを うかせる。",
   "sprite": {
    "seed": 1684145004,
    "plan": "biped",
    "size": 2,
    "image": ""
   },
   "expYield": 32
  },
  {
   "id": "m165",
   "no": 165,
   "name": "ネンドナス",
   "types": [
    "psychic"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 75,
    "atk": 100,
    "def": 75,
    "spd": 68
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_05",
    "psychic_06",
    "psychic_07",
    "psychic_08",
    "normal_06",
    "normal_02",
    "normal_01",
    "fairy_06",
    "fairy_02",
    "electric_05",
    "electric_04",
    "psychic_x11",
    "psychic_x09",
    "psychic_x14",
    "psychic_x04",
    "psychic_x02",
    "psychic_x16",
    "psychic_x10",
    "water_x10",
    "water_x11"
   ],
   "desc": "しずかな神社に すむ。めを とじて めいそうを する。",
   "sprite": {
    "seed": 1218025004,
    "plan": "blob",
    "size": 2,
    "image": ""
   },
   "expYield": 32
  },
  {
   "id": "m166",
   "no": 166,
   "name": "ミノノン",
   "types": [
    "bug"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 51,
    "atk": 53,
    "def": 38,
    "spd": 49
   },
   "evo": {
    "to": "m167",
    "level": 14
   },
   "stage": 1,
   "learnset": [
    "bug_01",
    "bug_02",
    "bug_03",
    "bug_04",
    "bug_07",
    "bug_08",
    "normal_09",
    "normal_08",
    "normal_01",
    "steel_03",
    "steel_02",
    "bug_x03",
    "bug_x05",
    "bug_x11",
    "bug_x06",
    "bug_x02",
    "bug_x08",
    "bug_x17",
    "bug_x07",
    "ground_x11",
    "ground_x06"
   ],
   "desc": "もりの奥に すむ。かたい からで みを まもる。",
   "sprite": {
    "seed": 843825700,
    "plan": "blob",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 19
  },
  {
   "id": "m167",
   "no": 167,
   "name": "ミノロス",
   "types": [
    "bug"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 73,
    "atk": 70,
    "def": 52,
    "spd": 71
   },
   "evo": {
    "to": "m168",
    "level": 34
   },
   "stage": 2,
   "learnset": [
    "bug_01",
    "bug_02",
    "bug_03",
    "bug_04",
    "bug_07",
    "bug_08",
    "normal_09",
    "normal_08",
    "normal_01",
    "steel_03",
    "steel_02",
    "bug_x03",
    "bug_x05",
    "bug_x11",
    "bug_x06",
    "bug_x02",
    "bug_x08",
    "bug_x17",
    "bug_x07",
    "ground_x11",
    "ground_x06",
    "bug_05",
    "normal_02",
    "normal_04",
    "normal_03",
    "flying_03",
    "flying_01",
    "bug_x01",
    "bug_x10",
    "bug_x16",
    "rock_x08",
    "rock_x12"
   ],
   "desc": "もりの奥に すむ。ちいさな はねで すばやく とぶ。",
   "sprite": {
    "seed": 843825700,
    "plan": "blob",
    "size": 2,
    "image": ""
   },
   "expYield": 27
  },
  {
   "id": "m168",
   "no": 168,
   "name": "ミノヴァーン",
   "types": [
    "bug"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 89,
    "atk": 97,
    "def": 65,
    "spd": 90
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "bug_01",
    "bug_02",
    "bug_03",
    "bug_04",
    "bug_07",
    "bug_08",
    "normal_09",
    "normal_08",
    "normal_01",
    "steel_03",
    "steel_02",
    "bug_x03",
    "bug_x05",
    "bug_x11",
    "bug_x06",
    "bug_x02",
    "bug_x08",
    "bug_x17",
    "bug_x07",
    "ground_x11",
    "ground_x06",
    "bug_05",
    "normal_02",
    "normal_04",
    "normal_03",
    "flying_03",
    "flying_01",
    "bug_x01",
    "bug_x10",
    "bug_x16",
    "rock_x08",
    "rock_x12",
    "bug_06",
    "normal_10",
    "ice_05",
    "ice_07",
    "electric_02",
    "electric_03",
    "bug_x13",
    "bug_x12",
    "bug_x04",
    "bug_x09",
    "fighting_x03",
    "fighting_x04"
   ],
   "desc": "じゅえきのでる木に すむ。かたい からで みを まもる。",
   "sprite": {
    "seed": 843825700,
    "plan": "blob",
    "size": 3,
    "image": ""
   },
   "expYield": 34
  },
  {
   "id": "m169",
   "no": 169,
   "name": "クワタン",
   "types": [
    "bug"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 40,
    "atk": 56,
    "def": 48,
    "spd": 58
   },
   "evo": {
    "to": "m170",
    "level": 16
   },
   "stage": 1,
   "learnset": [
    "bug_01",
    "bug_02",
    "bug_03",
    "bug_04",
    "bug_07",
    "bug_08",
    "normal_03",
    "normal_02",
    "normal_05",
    "water_02",
    "water_08",
    "ice_01",
    "ice_02",
    "bug_x07",
    "bug_x17",
    "bug_x11",
    "bug_x09",
    "bug_x01",
    "bug_x05",
    "bug_x02",
    "flying_x16",
    "flying_x04"
   ],
   "desc": "じゅえきのでる木に すむ。なんども だっぴを くりかえす。",
   "sprite": {
    "seed": 715952584,
    "plan": "bug",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 20
  },
  {
   "id": "m170",
   "no": 170,
   "name": "クワガー",
   "types": [
    "bug",
    "rock"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 55,
    "atk": 79,
    "def": 68,
    "spd": 83
   },
   "evo": {
    "to": "m171",
    "level": 35
   },
   "stage": 2,
   "learnset": [
    "bug_01",
    "bug_02",
    "bug_03",
    "bug_04",
    "bug_07",
    "bug_08",
    "normal_03",
    "normal_02",
    "normal_05",
    "water_02",
    "water_08",
    "ice_01",
    "ice_02",
    "bug_x07",
    "bug_x17",
    "bug_x11",
    "bug_x09",
    "bug_x01",
    "bug_x05",
    "bug_x02",
    "flying_x16",
    "flying_x04",
    "bug_05",
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_04",
    "rock_05",
    "rock_07",
    "normal_01",
    "normal_08",
    "flying_05",
    "flying_04",
    "electric_05",
    "electric_08",
    "bug_x03",
    "bug_x16",
    "bug_x06",
    "bug_x10",
    "bug_x04",
    "bug_x13",
    "rock_x12",
    "rock_x03",
    "rock_x05",
    "rock_x02",
    "rock_x17",
    "rock_x13",
    "rock_x09",
    "rock_x06",
    "water_x13",
    "water_x17"
   ],
   "desc": "もりの奥に すむ。じゅえきを もとめて あつまる。からだは とても おもい。",
   "sprite": {
    "seed": 715952584,
    "plan": "bug",
    "size": 2,
    "image": ""
   },
   "expYield": 28
  },
  {
   "id": "m171",
   "no": 171,
   "name": "クワディオス",
   "types": [
    "bug",
    "rock"
   ],
   "rarity": 5,
   "legendary": false,
   "base": {
    "hp": 68,
    "atk": 103,
    "def": 86,
    "spd": 105
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "bug_01",
    "bug_02",
    "bug_03",
    "bug_04",
    "bug_07",
    "bug_08",
    "normal_03",
    "normal_02",
    "normal_05",
    "water_02",
    "water_08",
    "ice_01",
    "ice_02",
    "bug_x07",
    "bug_x17",
    "bug_x11",
    "bug_x09",
    "bug_x01",
    "bug_x05",
    "bug_x02",
    "flying_x16",
    "flying_x04",
    "bug_05",
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_04",
    "rock_05",
    "rock_07",
    "normal_01",
    "normal_08",
    "flying_05",
    "flying_04",
    "electric_05",
    "electric_08",
    "bug_x03",
    "bug_x16",
    "bug_x06",
    "bug_x10",
    "bug_x04",
    "bug_x13",
    "rock_x12",
    "rock_x03",
    "rock_x05",
    "rock_x02",
    "rock_x17",
    "rock_x13",
    "rock_x09",
    "rock_x06",
    "water_x13",
    "water_x17",
    "bug_06",
    "rock_06",
    "normal_09",
    "normal_04",
    "steel_05",
    "steel_07",
    "ice_03",
    "ice_05",
    "flying_07",
    "bug_x14",
    "rock_x11",
    "rock_x01",
    "rock_x10",
    "fire_x10",
    "fire_x12"
   ],
   "desc": "はなばたけに すむ。かたい からで みを まもる。いわを たべて おおきくなる。",
   "sprite": {
    "seed": 715952584,
    "plan": "bug",
    "size": 3,
    "image": ""
   },
   "expYield": 36
  },
  {
   "id": "m172",
   "no": 172,
   "name": "ムシチュ",
   "types": [
    "bug"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 45,
    "atk": 63,
    "def": 68,
    "spd": 49
   },
   "evo": {
    "to": "m173",
    "level": 26
   },
   "stage": 1,
   "learnset": [
    "bug_01",
    "bug_02",
    "bug_03",
    "bug_04",
    "bug_07",
    "bug_08",
    "normal_09",
    "normal_05",
    "normal_01",
    "fairy_03",
    "fairy_07",
    "fighting_02",
    "fighting_08",
    "bug_x03",
    "bug_x05",
    "bug_x09",
    "bug_x01",
    "bug_x06",
    "bug_x10",
    "bug_x11",
    "bug_x07",
    "grass_x08",
    "grass_x02"
   ],
   "desc": "くさむらに すむ。なんども だっぴを くりかえす。",
   "sprite": {
    "seed": 951771292,
    "plan": "bug",
    "size": 1,
    "image": ""
   },
   "expYield": 22
  },
  {
   "id": "m173",
   "no": 173,
   "name": "ムシレクス",
   "types": [
    "bug"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 71,
    "atk": 94,
    "def": 105,
    "spd": 73
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "bug_01",
    "bug_02",
    "bug_03",
    "bug_04",
    "bug_07",
    "bug_08",
    "normal_09",
    "normal_05",
    "normal_01",
    "fairy_03",
    "fairy_07",
    "fighting_02",
    "fighting_08",
    "bug_x03",
    "bug_x05",
    "bug_x09",
    "bug_x01",
    "bug_x06",
    "bug_x10",
    "bug_x11",
    "bug_x07",
    "grass_x08",
    "grass_x02",
    "bug_05",
    "bug_06",
    "normal_06",
    "normal_02",
    "ice_08",
    "ice_02",
    "dark_05",
    "dark_07",
    "fighting_01",
    "bug_x12",
    "bug_x15",
    "flying_x12",
    "flying_x04"
   ],
   "desc": "もりの奥に すむ。ちいさな はねで すばやく とぶ。",
   "sprite": {
    "seed": 951771292,
    "plan": "bug",
    "size": 3,
    "image": ""
   },
   "expYield": 34
  },
  {
   "id": "m174",
   "no": 174,
   "name": "ハチポン",
   "types": [
    "bug"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 60,
    "atk": 47,
    "def": 63,
    "spd": 46
   },
   "evo": {
    "to": "m175",
    "level": 21
   },
   "stage": 1,
   "learnset": [
    "bug_01",
    "bug_02",
    "bug_03",
    "bug_04",
    "bug_07",
    "bug_08",
    "normal_01",
    "normal_02",
    "normal_08",
    "rock_01",
    "rock_02",
    "dragon_07",
    "dragon_01",
    "poison_01",
    "poison_07",
    "bug_x01",
    "bug_x03",
    "bug_x10",
    "bug_x05",
    "bug_x04",
    "bug_x17",
    "bug_x07",
    "bug_x02",
    "fire_x07",
    "fire_x01"
   ],
   "desc": "くさむらに すむ。ちいさな はねで すばやく とぶ。",
   "sprite": {
    "seed": 812165283,
    "plan": "bug",
    "size": 1,
    "image": ""
   },
   "expYield": 22
  },
  {
   "id": "m175",
   "no": 175,
   "name": "ハチガル",
   "types": [
    "bug"
   ],
   "rarity": 5,
   "legendary": false,
   "base": {
    "hp": 91,
    "atk": 73,
    "def": 96,
    "spd": 70
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "bug_01",
    "bug_02",
    "bug_03",
    "bug_04",
    "bug_07",
    "bug_08",
    "normal_01",
    "normal_02",
    "normal_08",
    "rock_01",
    "rock_02",
    "dragon_07",
    "dragon_01",
    "poison_01",
    "poison_07",
    "bug_x01",
    "bug_x03",
    "bug_x10",
    "bug_x05",
    "bug_x04",
    "bug_x17",
    "bug_x07",
    "bug_x02",
    "fire_x07",
    "fire_x01",
    "bug_05",
    "bug_06",
    "normal_04",
    "flying_01",
    "flying_07",
    "steel_02",
    "steel_04",
    "fairy_06",
    "fairy_07",
    "bug_x09",
    "bug_x13",
    "bug_x16",
    "psychic_x17",
    "psychic_x04"
   ],
   "desc": "じゅえきのでる木に すむ。かたい からで みを まもる。",
   "sprite": {
    "seed": 812165283,
    "plan": "bug",
    "size": 3,
    "image": ""
   },
   "expYield": 33
  },
  {
   "id": "m176",
   "no": 176,
   "name": "チョウタン",
   "types": [
    "bug"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 48,
    "atk": 61,
    "def": 56,
    "spd": 64
   },
   "evo": {
    "to": "m177",
    "level": 24
   },
   "stage": 1,
   "learnset": [
    "bug_01",
    "bug_02",
    "bug_03",
    "bug_04",
    "bug_07",
    "bug_08",
    "normal_01",
    "normal_09",
    "normal_03",
    "poison_07",
    "poison_01",
    "water_01",
    "water_03",
    "bug_x02",
    "bug_x05",
    "bug_x08",
    "bug_x06",
    "bug_x03",
    "electric_x02",
    "electric_x03"
   ],
   "desc": "じゅえきのでる木に すむ。ちいさな はねで すばやく とぶ。",
   "sprite": {
    "seed": 2004606344,
    "plan": "blob",
    "size": 1,
    "image": ""
   },
   "expYield": 23
  },
  {
   "id": "m177",
   "no": 177,
   "name": "チョウラン",
   "types": [
    "bug",
    "poison"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 76,
    "atk": 89,
    "def": 80,
    "spd": 93
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "bug_01",
    "bug_02",
    "bug_03",
    "bug_04",
    "bug_07",
    "bug_08",
    "normal_01",
    "normal_09",
    "normal_03",
    "poison_07",
    "poison_01",
    "water_01",
    "water_03",
    "bug_x02",
    "bug_x05",
    "bug_x08",
    "bug_x06",
    "bug_x03",
    "electric_x02",
    "electric_x03",
    "bug_05",
    "bug_06",
    "poison_02",
    "poison_03",
    "poison_04",
    "poison_05",
    "poison_06",
    "normal_04",
    "normal_05",
    "water_05",
    "water_02",
    "ground_01",
    "ground_02",
    "bug_x13",
    "bug_x17",
    "bug_x12",
    "bug_x01",
    "bug_x09",
    "bug_x04",
    "poison_x07",
    "poison_x09",
    "poison_x14",
    "poison_x03",
    "poison_x02",
    "grass_x10",
    "grass_x12"
   ],
   "desc": "はなばたけに すむ。ちいさな はねで すばやく とぶ。くさった ものが だいこうぶつ。",
   "sprite": {
    "seed": 2004606344,
    "plan": "blob",
    "size": 3,
    "image": ""
   },
   "expYield": 34
  },
  {
   "id": "m178",
   "no": 178,
   "name": "テントグル",
   "types": [
    "bug",
    "poison"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 70,
    "atk": 80,
    "def": 91,
    "spd": 83
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "bug_01",
    "bug_02",
    "bug_03",
    "bug_04",
    "bug_05",
    "bug_06",
    "bug_07",
    "bug_08",
    "poison_01",
    "poison_02",
    "poison_03",
    "poison_04",
    "poison_05",
    "poison_06",
    "poison_07",
    "normal_03",
    "normal_10",
    "normal_01",
    "psychic_07",
    "psychic_01",
    "dark_05",
    "dark_01",
    "bug_x06",
    "bug_x13",
    "bug_x08",
    "bug_x16",
    "bug_x05",
    "bug_x09",
    "bug_x02",
    "bug_x03",
    "poison_x06",
    "poison_x08",
    "poison_x09",
    "poison_x11",
    "poison_x14",
    "poison_x10",
    "normal_x16",
    "normal_x10"
   ],
   "desc": "くさむらに すむ。じゅえきを もとめて あつまる。からだの もようは もうどくの しるし。",
   "sprite": {
    "seed": 99386849,
    "plan": "blob",
    "size": 2,
    "image": ""
   },
   "expYield": 32
  },
  {
   "id": "m179",
   "no": 179,
   "name": "イモドル",
   "types": [
    "bug"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 85,
    "atk": 78,
    "def": 86,
    "spd": 80
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "bug_01",
    "bug_02",
    "bug_03",
    "bug_04",
    "bug_05",
    "bug_06",
    "bug_07",
    "bug_08",
    "normal_05",
    "normal_09",
    "normal_06",
    "fairy_01",
    "fairy_04",
    "fire_09",
    "fire_01",
    "bug_x10",
    "bug_x08",
    "bug_x11",
    "bug_x04",
    "bug_x13",
    "ice_x09",
    "ice_x06"
   ],
   "desc": "もりの奥に すむ。かたい からで みを まもる。",
   "sprite": {
    "seed": 381147674,
    "plan": "bug",
    "size": 2,
    "image": ""
   },
   "expYield": 33
  },
  {
   "id": "m180",
   "no": 180,
   "name": "カブヤン",
   "types": [
    "bug",
    "steel"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 69,
    "atk": 71,
    "def": 86,
    "spd": 76
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "bug_01",
    "bug_02",
    "bug_03",
    "bug_04",
    "bug_05",
    "bug_06",
    "bug_07",
    "bug_08",
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_05",
    "steel_06",
    "steel_07",
    "normal_05",
    "normal_03",
    "normal_09",
    "fighting_06",
    "fighting_05",
    "bug_x08",
    "bug_x12",
    "bug_x14",
    "bug_x15",
    "bug_x06",
    "bug_x02",
    "bug_x07",
    "steel_x14",
    "steel_x08",
    "steel_x04",
    "steel_x02",
    "steel_x05",
    "steel_x06",
    "psychic_x07",
    "psychic_x01"
   ],
   "desc": "もりの奥に すむ。なんども だっぴを くりかえす。さびないように ていれを かかさない。",
   "sprite": {
    "seed": 72308869,
    "plan": "blob",
    "size": 2,
    "image": ""
   },
   "expYield": 30
  },
  {
   "id": "m181",
   "no": 181,
   "name": "ロックコ",
   "types": [
    "rock"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 53,
    "atk": 57,
    "def": 67,
    "spd": 32
   },
   "evo": {
    "to": "m182",
    "level": 15
   },
   "stage": 1,
   "learnset": [
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_05",
    "rock_07",
    "normal_05",
    "normal_01",
    "normal_10",
    "fairy_03",
    "fairy_07",
    "rock_x10",
    "rock_x06",
    "rock_x08",
    "rock_x09",
    "rock_x03",
    "rock_x01",
    "rock_x16",
    "psychic_x08",
    "psychic_x06"
   ],
   "desc": "いわやまに すむ。なんぜんねんも ねむっていた。",
   "sprite": {
    "seed": 1128288650,
    "plan": "blob",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 21
  },
  {
   "id": "m182",
   "no": 182,
   "name": "ロックガー",
   "types": [
    "rock"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 71,
    "atk": 83,
    "def": 88,
    "spd": 46
   },
   "evo": {
    "to": "m183",
    "level": 31
   },
   "stage": 2,
   "learnset": [
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_05",
    "rock_07",
    "normal_05",
    "normal_01",
    "normal_10",
    "fairy_03",
    "fairy_07",
    "rock_x10",
    "rock_x06",
    "rock_x08",
    "rock_x09",
    "rock_x03",
    "rock_x01",
    "rock_x16",
    "psychic_x08",
    "psychic_x06",
    "rock_04",
    "normal_04",
    "fairy_01",
    "fairy_06",
    "dark_02",
    "dark_05",
    "rock_x02",
    "rock_x04",
    "rock_x17",
    "ground_x12",
    "ground_x01"
   ],
   "desc": "どうくつに すむ。なんぜんねんも ねむっていた。",
   "sprite": {
    "seed": 1128288650,
    "plan": "blob",
    "size": 2,
    "image": ""
   },
   "expYield": 29
  },
  {
   "id": "m183",
   "no": 183,
   "name": "ロックマキシ",
   "types": [
    "rock"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 94,
    "atk": 98,
    "def": 120,
    "spd": 57
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_05",
    "rock_07",
    "normal_05",
    "normal_01",
    "normal_10",
    "fairy_03",
    "fairy_07",
    "rock_x10",
    "rock_x06",
    "rock_x08",
    "rock_x09",
    "rock_x03",
    "rock_x01",
    "rock_x16",
    "psychic_x08",
    "psychic_x06",
    "rock_04",
    "normal_04",
    "fairy_01",
    "fairy_06",
    "dark_02",
    "dark_05",
    "rock_x02",
    "rock_x04",
    "rock_x17",
    "ground_x12",
    "ground_x01",
    "rock_06",
    "normal_02",
    "normal_03",
    "ice_04",
    "ice_02",
    "grass_01",
    "grass_05",
    "fighting_08",
    "fighting_05",
    "rock_x14",
    "rock_x11",
    "fairy_x05",
    "fairy_x04"
   ],
   "desc": "いせきに すむ。ぶつかると いしの かけらが とびちる。",
   "sprite": {
    "seed": 1128288650,
    "plan": "blob",
    "size": 3,
    "image": ""
   },
   "expYield": 37
  },
  {
   "id": "m184",
   "no": 184,
   "name": "ゴロチュ",
   "types": [
    "rock"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 42,
    "atk": 52,
    "def": 65,
    "spd": 33
   },
   "evo": {
    "to": "m185",
    "level": 14
   },
   "stage": 1,
   "learnset": [
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_05",
    "rock_07",
    "normal_04",
    "normal_08",
    "normal_02",
    "water_05",
    "water_07",
    "rock_x10",
    "rock_x01",
    "rock_x05",
    "rock_x16",
    "rock_x04",
    "rock_x07",
    "rock_x09",
    "normal_x06",
    "normal_x01"
   ],
   "desc": "どうくつに すむ。なんぜんねんも ねむっていた。",
   "sprite": {
    "seed": 1811492252,
    "plan": "quad",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 19
  },
  {
   "id": "m185",
   "no": 185,
   "name": "ゴロラン",
   "types": [
    "rock",
    "ground"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 60,
    "atk": 76,
    "def": 95,
    "spd": 47
   },
   "evo": {
    "to": "m186",
    "level": 36
   },
   "stage": 2,
   "learnset": [
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_05",
    "rock_07",
    "normal_04",
    "normal_08",
    "normal_02",
    "water_05",
    "water_07",
    "rock_x10",
    "rock_x01",
    "rock_x05",
    "rock_x16",
    "rock_x04",
    "rock_x07",
    "rock_x09",
    "normal_x06",
    "normal_x01",
    "rock_04",
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_05",
    "ground_07",
    "normal_05",
    "normal_10",
    "dragon_07",
    "dragon_04",
    "dark_01",
    "dark_02",
    "rock_x08",
    "rock_x03",
    "rock_x02",
    "rock_x12",
    "ground_x07",
    "ground_x02",
    "ground_x06",
    "ground_x16",
    "ground_x08",
    "normal_x09",
    "normal_x03"
   ],
   "desc": "がけに すむ。からだは とても おもい。じしんを よちできる という。",
   "sprite": {
    "seed": 1811492252,
    "plan": "quad",
    "size": 2,
    "image": ""
   },
   "expYield": 28
  },
  {
   "id": "m186",
   "no": 186,
   "name": "ゴロノヴァ",
   "types": [
    "rock",
    "ground"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 76,
    "atk": 96,
    "def": 113,
    "spd": 58
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_05",
    "rock_07",
    "normal_04",
    "normal_08",
    "normal_02",
    "water_05",
    "water_07",
    "rock_x10",
    "rock_x01",
    "rock_x05",
    "rock_x16",
    "rock_x04",
    "rock_x07",
    "rock_x09",
    "normal_x06",
    "normal_x01",
    "rock_04",
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_05",
    "ground_07",
    "normal_05",
    "normal_10",
    "dragon_07",
    "dragon_04",
    "dark_01",
    "dark_02",
    "rock_x08",
    "rock_x03",
    "rock_x02",
    "rock_x12",
    "ground_x07",
    "ground_x02",
    "ground_x06",
    "ground_x16",
    "ground_x08",
    "normal_x09",
    "normal_x03",
    "rock_06",
    "ground_06",
    "grass_02",
    "grass_08",
    "dragon_02",
    "fairy_02",
    "fairy_07",
    "rock_x11",
    "rock_x14",
    "rock_x06",
    "ground_x09",
    "ground_x05",
    "ground_x11",
    "ghost_x04",
    "ghost_x09"
   ],
   "desc": "がけに すむ。いわを たべて おおきくなる。じしんを よちできる という。",
   "sprite": {
    "seed": 1811492252,
    "plan": "quad",
    "size": 3,
    "image": ""
   },
   "expYield": 34
  },
  {
   "id": "m187",
   "no": 187,
   "name": "セキモ",
   "types": [
    "rock"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 58,
    "atk": 66,
    "def": 73,
    "spd": 48
   },
   "evo": {
    "to": "m188",
    "level": 21
   },
   "stage": 1,
   "learnset": [
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_05",
    "rock_07",
    "normal_02",
    "normal_10",
    "normal_08",
    "steel_07",
    "steel_01",
    "dark_08",
    "dark_07",
    "rock_x10",
    "rock_x01",
    "rock_x05",
    "rock_x17",
    "rock_x07",
    "rock_x03",
    "fire_x04",
    "fire_x07"
   ],
   "desc": "がけに すむ。ぶつかると いしの かけらが とびちる。",
   "sprite": {
    "seed": 1955821167,
    "plan": "biped",
    "size": 1,
    "image": ""
   },
   "expYield": 24
  },
  {
   "id": "m188",
   "no": 188,
   "name": "セキザー",
   "types": [
    "rock",
    "steel"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 88,
    "atk": 101,
    "def": 104,
    "spd": 71
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_05",
    "rock_07",
    "normal_02",
    "normal_10",
    "normal_08",
    "steel_07",
    "steel_01",
    "dark_08",
    "dark_07",
    "rock_x10",
    "rock_x01",
    "rock_x05",
    "rock_x17",
    "rock_x07",
    "rock_x03",
    "fire_x04",
    "fire_x07",
    "rock_04",
    "rock_06",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_05",
    "steel_06",
    "normal_04",
    "normal_09",
    "normal_06",
    "dragon_03",
    "dragon_07",
    "rock_x11",
    "rock_x14",
    "rock_x16",
    "rock_x12",
    "rock_x04",
    "steel_x13",
    "steel_x10",
    "steel_x07",
    "steel_x04",
    "steel_x12",
    "water_x03",
    "water_x11"
   ],
   "desc": "がけに すむ。いわを たべて おおきくなる。からだは はがねで できている。",
   "sprite": {
    "seed": 1955821167,
    "plan": "biped",
    "size": 3,
    "image": ""
   },
   "expYield": 36
  },
  {
   "id": "m189",
   "no": 189,
   "name": "カコウタン",
   "types": [
    "rock"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 55,
    "atk": 56,
    "def": 81,
    "spd": 31
   },
   "evo": {
    "to": "m190",
    "level": 18
   },
   "stage": 1,
   "learnset": [
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_05",
    "rock_07",
    "normal_01",
    "normal_05",
    "normal_09",
    "ghost_07",
    "ghost_02",
    "grass_02",
    "grass_03",
    "rock_x01",
    "rock_x07",
    "rock_x11",
    "rock_x06",
    "rock_x17",
    "rock_x03",
    "psychic_x01",
    "psychic_x17"
   ],
   "desc": "どうくつに すむ。いわを たべて おおきくなる。",
   "sprite": {
    "seed": 1702271781,
    "plan": "biped",
    "size": 1,
    "image": ""
   },
   "expYield": 22
  },
  {
   "id": "m190",
   "no": 190,
   "name": "カコウレクス",
   "types": [
    "rock"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 86,
    "atk": 80,
    "def": 126,
    "spd": 46
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_05",
    "rock_07",
    "normal_01",
    "normal_05",
    "normal_09",
    "ghost_07",
    "ghost_02",
    "grass_02",
    "grass_03",
    "rock_x01",
    "rock_x07",
    "rock_x11",
    "rock_x06",
    "rock_x17",
    "rock_x03",
    "psychic_x01",
    "psychic_x17",
    "rock_04",
    "rock_06",
    "normal_10",
    "dragon_02",
    "dragon_05",
    "rock_x14",
    "rock_x15",
    "rock_x08",
    "dragon_x02",
    "dragon_x13"
   ],
   "desc": "いわやまに すむ。なんぜんねんも ねむっていた。",
   "sprite": {
    "seed": 1702271781,
    "plan": "biped",
    "size": 3,
    "image": ""
   },
   "expYield": 34
  },
  {
   "id": "m191",
   "no": 191,
   "name": "ゴツチュ",
   "types": [
    "rock"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 60,
    "atk": 61,
    "def": 64,
    "spd": 41
   },
   "evo": {
    "to": "m192",
    "level": 27
   },
   "stage": 1,
   "learnset": [
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_05",
    "rock_07",
    "normal_04",
    "normal_05",
    "normal_01",
    "steel_04",
    "steel_01",
    "fire_09",
    "fire_02",
    "grass_04",
    "grass_09",
    "rock_x04",
    "rock_x05",
    "rock_x03",
    "rock_x06",
    "rock_x10",
    "rock_x16",
    "rock_x07",
    "electric_x06",
    "electric_x02"
   ],
   "desc": "どうくつに すむ。ぶつかると いしの かけらが とびちる。",
   "sprite": {
    "seed": 431671650,
    "plan": "quad",
    "size": 1,
    "image": ""
   },
   "expYield": 23
  },
  {
   "id": "m192",
   "no": 192,
   "name": "ゴツカイザー",
   "types": [
    "rock",
    "water"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 95,
    "atk": 97,
    "def": 97,
    "spd": 59
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_05",
    "rock_07",
    "normal_04",
    "normal_05",
    "normal_01",
    "steel_04",
    "steel_01",
    "fire_09",
    "fire_02",
    "grass_04",
    "grass_09",
    "rock_x04",
    "rock_x05",
    "rock_x03",
    "rock_x06",
    "rock_x10",
    "rock_x16",
    "rock_x07",
    "electric_x06",
    "electric_x02",
    "rock_04",
    "rock_06",
    "water_01",
    "water_02",
    "water_03",
    "water_04",
    "water_05",
    "water_06",
    "water_07",
    "water_08",
    "normal_03",
    "psychic_05",
    "psychic_08",
    "dark_05",
    "dark_04",
    "fairy_06",
    "fairy_02",
    "rock_x01",
    "rock_x13",
    "rock_x11",
    "water_x07",
    "water_x03",
    "water_x17",
    "water_x10",
    "water_x12",
    "water_x16",
    "water_x15",
    "water_x04",
    "psychic_x12",
    "psychic_x03"
   ],
   "desc": "いせきに すむ。ぶつかると いしの かけらが とびちる。みずを はじく つやつやの ひふ。",
   "sprite": {
    "seed": 431671650,
    "plan": "quad",
    "size": 3,
    "image": ""
   },
   "expYield": 35
  },
  {
   "id": "m193",
   "no": 193,
   "name": "ジャリット",
   "types": [
    "rock"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 76,
    "atk": 99,
    "def": 101,
    "spd": 48
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_04",
    "rock_05",
    "rock_06",
    "rock_07",
    "normal_09",
    "normal_01",
    "normal_04",
    "poison_01",
    "poison_04",
    "ghost_03",
    "ghost_08",
    "ice_04",
    "ice_07",
    "rock_x06",
    "rock_x03",
    "rock_x05",
    "rock_x02",
    "rock_x13",
    "flying_x02",
    "flying_x12"
   ],
   "desc": "がけに すむ。なんぜんねんも ねむっていた。",
   "sprite": {
    "seed": 292810449,
    "plan": "quad",
    "size": 2,
    "image": ""
   },
   "expYield": 32
  },
  {
   "id": "m194",
   "no": 194,
   "name": "イシリン",
   "types": [
    "rock",
    "steel"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 73,
    "atk": 88,
    "def": 93,
    "spd": 57
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_04",
    "rock_05",
    "rock_06",
    "rock_07",
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_05",
    "steel_06",
    "steel_07",
    "normal_03",
    "normal_04",
    "normal_06",
    "fairy_06",
    "fairy_01",
    "dark_01",
    "dark_08",
    "ground_07",
    "ground_03",
    "rock_x02",
    "rock_x12",
    "rock_x07",
    "rock_x08",
    "rock_x04",
    "steel_x09",
    "steel_x06",
    "steel_x08",
    "steel_x02",
    "steel_x03",
    "grass_x11",
    "grass_x06"
   ],
   "desc": "いせきに すむ。なんぜんねんも ねむっていた。からだは はがねで できている。",
   "sprite": {
    "seed": 2018756682,
    "plan": "blob",
    "size": 2,
    "image": ""
   },
   "expYield": 31
  },
  {
   "id": "m195",
   "no": 195,
   "name": "ガンビー",
   "types": [
    "rock"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 70,
    "atk": 70,
    "def": 92,
    "spd": 51
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_04",
    "rock_05",
    "rock_06",
    "rock_07",
    "normal_09",
    "normal_04",
    "normal_10",
    "steel_03",
    "steel_05",
    "water_07",
    "water_03",
    "psychic_07",
    "psychic_08",
    "rock_x14",
    "rock_x12",
    "rock_x07",
    "rock_x04",
    "rock_x06",
    "rock_x13",
    "rock_x09",
    "electric_x02",
    "electric_x16"
   ],
   "desc": "いわやまに すむ。からだは とても おもい。",
   "sprite": {
    "seed": 737765205,
    "plan": "blob",
    "size": 2,
    "image": ""
   },
   "expYield": 28
  },
  {
   "id": "m196",
   "no": 196,
   "name": "オバル",
   "types": [
    "ghost"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 42,
    "atk": 50,
    "def": 62,
    "spd": 60
   },
   "evo": {
    "to": "m197",
    "level": 14
   },
   "stage": 1,
   "learnset": [
    "ghost_01",
    "ghost_02",
    "ghost_03",
    "ghost_04",
    "ghost_07",
    "ghost_08",
    "normal_01",
    "normal_04",
    "normal_09",
    "electric_08",
    "electric_04",
    "ghost_x04",
    "ghost_x09",
    "ghost_x05",
    "ghost_x01",
    "ghost_x16",
    "ghost_x08",
    "poison_x11",
    "poison_x01"
   ],
   "desc": "はいおくに すむ。さわろうとすると すりぬける。",
   "sprite": {
    "seed": 1341207922,
    "plan": "floaty",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 21
  },
  {
   "id": "m197",
   "no": 197,
   "name": "オバロス",
   "types": [
    "ghost",
    "fairy"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 59,
    "atk": 67,
    "def": 87,
    "spd": 83
   },
   "evo": {
    "to": "m198",
    "level": 30
   },
   "stage": 2,
   "learnset": [
    "ghost_01",
    "ghost_02",
    "ghost_03",
    "ghost_04",
    "ghost_07",
    "ghost_08",
    "normal_01",
    "normal_04",
    "normal_09",
    "electric_08",
    "electric_04",
    "ghost_x04",
    "ghost_x09",
    "ghost_x05",
    "ghost_x01",
    "ghost_x16",
    "ghost_x08",
    "poison_x11",
    "poison_x01",
    "ghost_05",
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_04",
    "fairy_06",
    "fairy_07",
    "normal_05",
    "normal_08",
    "ice_08",
    "ice_04",
    "ghost_x10",
    "ghost_x03",
    "ghost_x13",
    "ghost_x12",
    "ghost_x11",
    "fairy_x16",
    "fairy_x10",
    "fairy_x04",
    "fairy_x13",
    "fairy_x08",
    "steel_x09",
    "steel_x12"
   ],
   "desc": "きりの深い森に すむ。ふしぎな わらいごえが きこえる。つきの ひかりを あびて おどる。",
   "sprite": {
    "seed": 1341207922,
    "plan": "floaty",
    "size": 2,
    "image": ""
   },
   "expYield": 30
  },
  {
   "id": "m198",
   "no": 198,
   "name": "オバギガント",
   "types": [
    "ghost",
    "fairy"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 73,
    "atk": 90,
    "def": 111,
    "spd": 102
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "ghost_01",
    "ghost_02",
    "ghost_03",
    "ghost_04",
    "ghost_07",
    "ghost_08",
    "normal_01",
    "normal_04",
    "normal_09",
    "electric_08",
    "electric_04",
    "ghost_x04",
    "ghost_x09",
    "ghost_x05",
    "ghost_x01",
    "ghost_x16",
    "ghost_x08",
    "poison_x11",
    "poison_x01",
    "ghost_05",
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_04",
    "fairy_06",
    "fairy_07",
    "normal_05",
    "normal_08",
    "ice_08",
    "ice_04",
    "ghost_x10",
    "ghost_x03",
    "ghost_x13",
    "ghost_x12",
    "ghost_x11",
    "fairy_x16",
    "fairy_x10",
    "fairy_x04",
    "fairy_x13",
    "fairy_x08",
    "steel_x09",
    "steel_x12",
    "ghost_06",
    "fairy_05",
    "normal_06",
    "normal_10",
    "dark_04",
    "dark_08",
    "poison_01",
    "poison_04",
    "psychic_07",
    "psychic_08",
    "ghost_x06",
    "ghost_x14",
    "ghost_x02",
    "fairy_x14",
    "fairy_x03",
    "fairy_x01",
    "fairy_x05",
    "flying_x01",
    "flying_x12"
   ],
   "desc": "よるの遺跡に すむ。さわろうとすると すりぬける。あまい かおりで ひとを いやす。",
   "sprite": {
    "seed": 1341207922,
    "plan": "floaty",
    "size": 3,
    "image": ""
   },
   "expYield": 38
  },
  {
   "id": "m199",
   "no": 199,
   "name": "レイスノン",
   "types": [
    "ghost"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 53,
    "atk": 56,
    "def": 52,
    "spd": 44
   },
   "evo": {
    "to": "m200",
    "level": 16
   },
   "stage": 1,
   "learnset": [
    "ghost_01",
    "ghost_02",
    "ghost_03",
    "ghost_04",
    "ghost_07",
    "ghost_08",
    "normal_10",
    "normal_02",
    "normal_04",
    "psychic_07",
    "psychic_02",
    "ghost_x09",
    "ghost_x10",
    "ghost_x07",
    "ghost_x05",
    "ghost_x11",
    "ghost_x08",
    "ghost_x17",
    "dark_x11",
    "dark_x08"
   ],
   "desc": "きりの深い森に すむ。うしろに たっていても きづかない。",
   "sprite": {
    "seed": 1771546743,
    "plan": "floaty",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 20
  },
  {
   "id": "m200",
   "no": 200,
   "name": "レイスラン",
   "types": [
    "ghost"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 78,
    "atk": 75,
    "def": 74,
    "spd": 61
   },
   "evo": {
    "to": "m201",
    "level": 36
   },
   "stage": 2,
   "learnset": [
    "ghost_01",
    "ghost_02",
    "ghost_03",
    "ghost_04",
    "ghost_07",
    "ghost_08",
    "normal_10",
    "normal_02",
    "normal_04",
    "psychic_07",
    "psychic_02",
    "ghost_x09",
    "ghost_x10",
    "ghost_x07",
    "ghost_x05",
    "ghost_x11",
    "ghost_x08",
    "ghost_x17",
    "dark_x11",
    "dark_x08",
    "ghost_05",
    "normal_06",
    "normal_01",
    "fairy_02",
    "fairy_06",
    "steel_02",
    "steel_01",
    "flying_02",
    "flying_01",
    "ghost_x04",
    "ghost_x01",
    "ghost_x02",
    "ghost_x03",
    "water_x05",
    "water_x10"
   ],
   "desc": "きりの深い森に すむ。さわろうとすると すりぬける。",
   "sprite": {
    "seed": 1771546743,
    "plan": "floaty",
    "size": 2,
    "image": ""
   },
   "expYield": 29
  },
  {
   "id": "m201",
   "no": 201,
   "name": "レイスゴルド",
   "types": [
    "ghost"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 95,
    "atk": 100,
    "def": 96,
    "spd": 81
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "ghost_01",
    "ghost_02",
    "ghost_03",
    "ghost_04",
    "ghost_07",
    "ghost_08",
    "normal_10",
    "normal_02",
    "normal_04",
    "psychic_07",
    "psychic_02",
    "ghost_x09",
    "ghost_x10",
    "ghost_x07",
    "ghost_x05",
    "ghost_x11",
    "ghost_x08",
    "ghost_x17",
    "dark_x11",
    "dark_x08",
    "ghost_05",
    "normal_06",
    "normal_01",
    "fairy_02",
    "fairy_06",
    "steel_02",
    "steel_01",
    "flying_02",
    "flying_01",
    "ghost_x04",
    "ghost_x01",
    "ghost_x02",
    "ghost_x03",
    "water_x05",
    "water_x10",
    "ghost_06",
    "normal_05",
    "grass_04",
    "grass_03",
    "steel_05",
    "steel_04",
    "fighting_02",
    "fighting_04",
    "ghost_x13",
    "ghost_x14",
    "normal_x04",
    "normal_x05"
   ],
   "desc": "はいおくに すむ。うしろに たっていても きづかない。",
   "sprite": {
    "seed": 1771546743,
    "plan": "floaty",
    "size": 3,
    "image": ""
   },
   "expYield": 37
  },
  {
   "id": "m202",
   "no": 202,
   "name": "カゲミ",
   "types": [
    "ghost"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 49,
    "atk": 59,
    "def": 63,
    "spd": 54
   },
   "evo": {
    "to": "m203",
    "level": 25
   },
   "stage": 1,
   "learnset": [
    "ghost_01",
    "ghost_02",
    "ghost_03",
    "ghost_04",
    "ghost_07",
    "ghost_08",
    "normal_03",
    "normal_01",
    "normal_09",
    "water_07",
    "water_01",
    "ghost_x11",
    "ghost_x09",
    "ghost_x05",
    "ghost_x03",
    "ghost_x17",
    "dark_x06",
    "dark_x03"
   ],
   "desc": "ぼちに すむ。よるに なると すがたを あらわす。",
   "sprite": {
    "seed": 896272002,
    "plan": "blob",
    "size": 1,
    "image": ""
   },
   "expYield": 22
  },
  {
   "id": "m203",
   "no": 203,
   "name": "カゲボー",
   "types": [
    "ghost",
    "poison"
   ],
   "rarity": 5,
   "legendary": false,
   "base": {
    "hp": 74,
    "atk": 87,
    "def": 100,
    "spd": 82
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "ghost_01",
    "ghost_02",
    "ghost_03",
    "ghost_04",
    "ghost_07",
    "ghost_08",
    "normal_03",
    "normal_01",
    "normal_09",
    "water_07",
    "water_01",
    "ghost_x11",
    "ghost_x09",
    "ghost_x05",
    "ghost_x03",
    "ghost_x17",
    "dark_x06",
    "dark_x03",
    "ghost_05",
    "ghost_06",
    "poison_01",
    "poison_02",
    "poison_03",
    "poison_04",
    "poison_05",
    "poison_06",
    "poison_07",
    "normal_02",
    "dark_04",
    "dark_02",
    "bug_02",
    "bug_08",
    "ghost_x02",
    "ghost_x01",
    "ghost_x13",
    "ghost_x10",
    "ghost_x15",
    "poison_x10",
    "poison_x07",
    "poison_x17",
    "poison_x02",
    "poison_x14",
    "poison_x09",
    "ice_x09",
    "ice_x02"
   ],
   "desc": "よるの遺跡に すむ。さわろうとすると すりぬける。からだの もようは もうどくの しるし。",
   "sprite": {
    "seed": 896272002,
    "plan": "blob",
    "size": 3,
    "image": ""
   },
   "expYield": 34
  },
  {
   "id": "m204",
   "no": 204,
   "name": "ミタマポン",
   "types": [
    "ghost"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 58,
    "atk": 65,
    "def": 55,
    "spd": 65
   },
   "evo": {
    "to": "m205",
    "level": 21
   },
   "stage": 1,
   "learnset": [
    "ghost_01",
    "ghost_02",
    "ghost_03",
    "ghost_04",
    "ghost_07",
    "ghost_08",
    "normal_05",
    "normal_01",
    "normal_09",
    "dark_07",
    "dark_04",
    "ghost_x11",
    "ghost_x09",
    "ghost_x04",
    "ghost_x06",
    "ghost_x08",
    "ghost_x10",
    "ghost_x16",
    "dark_x09",
    "dark_x17"
   ],
   "desc": "ぼちに すむ。さわろうとすると すりぬける。",
   "sprite": {
    "seed": 1356115868,
    "plan": "floaty",
    "size": 1,
    "image": ""
   },
   "expYield": 24
  },
  {
   "id": "m205",
   "no": 205,
   "name": "ミタマロス",
   "types": [
    "ghost",
    "poison"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 85,
    "atk": 94,
    "def": 80,
    "spd": 102
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "ghost_01",
    "ghost_02",
    "ghost_03",
    "ghost_04",
    "ghost_07",
    "ghost_08",
    "normal_05",
    "normal_01",
    "normal_09",
    "dark_07",
    "dark_04",
    "ghost_x11",
    "ghost_x09",
    "ghost_x04",
    "ghost_x06",
    "ghost_x08",
    "ghost_x10",
    "ghost_x16",
    "dark_x09",
    "dark_x17",
    "ghost_05",
    "ghost_06",
    "poison_01",
    "poison_02",
    "poison_03",
    "poison_04",
    "poison_05",
    "poison_06",
    "poison_07",
    "normal_06",
    "normal_08",
    "normal_10",
    "ground_01",
    "ground_04",
    "steel_07",
    "steel_02",
    "ghost_x02",
    "ghost_x14",
    "ghost_x13",
    "ghost_x05",
    "poison_x14",
    "poison_x05",
    "poison_x07",
    "poison_x02",
    "poison_x12",
    "poison_x06",
    "poison_x15",
    "poison_x13",
    "water_x01",
    "water_x02"
   ],
   "desc": "きりの深い森に すむ。うしろに たっていても きづかない。ふれた くさが たちまち かれる。",
   "sprite": {
    "seed": 1356115868,
    "plan": "floaty",
    "size": 3,
    "image": ""
   },
   "expYield": 36
  },
  {
   "id": "m206",
   "no": 206,
   "name": "ボウレチュ",
   "types": [
    "ghost"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 44,
    "atk": 49,
    "def": 61,
    "spd": 69
   },
   "evo": {
    "to": "m207",
    "level": 21
   },
   "stage": 1,
   "learnset": [
    "ghost_01",
    "ghost_02",
    "ghost_03",
    "ghost_04",
    "ghost_07",
    "ghost_08",
    "normal_08",
    "normal_02",
    "normal_01",
    "steel_07",
    "steel_02",
    "psychic_04",
    "psychic_07",
    "ghost_x05",
    "ghost_x02",
    "ghost_x10",
    "ghost_x07",
    "ghost_x03",
    "fire_x05",
    "fire_x06"
   ],
   "desc": "きりの深い森に すむ。さわろうとすると すりぬける。",
   "sprite": {
    "seed": 1057678748,
    "plan": "floaty",
    "size": 1,
    "image": ""
   },
   "expYield": 22
  },
  {
   "id": "m207",
   "no": 207,
   "name": "ボウレヴァーン",
   "types": [
    "ghost"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 67,
    "atk": 77,
    "def": 91,
    "spd": 101
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "ghost_01",
    "ghost_02",
    "ghost_03",
    "ghost_04",
    "ghost_07",
    "ghost_08",
    "normal_08",
    "normal_02",
    "normal_01",
    "steel_07",
    "steel_02",
    "psychic_04",
    "psychic_07",
    "ghost_x05",
    "ghost_x02",
    "ghost_x10",
    "ghost_x07",
    "ghost_x03",
    "fire_x05",
    "fire_x06",
    "ghost_05",
    "ghost_06",
    "normal_10",
    "fire_02",
    "fire_04",
    "bug_08",
    "bug_03",
    "ghost_x13",
    "ghost_x06",
    "ghost_x08",
    "ghost_x09",
    "ghost_x15",
    "ghost_x01",
    "water_x10",
    "water_x02"
   ],
   "desc": "ぼちに すむ。ふしぎな わらいごえが きこえる。",
   "sprite": {
    "seed": 1057678748,
    "plan": "floaty",
    "size": 3,
    "image": ""
   },
   "expYield": 34
  },
  {
   "id": "m208",
   "no": 208,
   "name": "ノロラ",
   "types": [
    "ghost",
    "fire"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 66,
    "atk": 90,
    "def": 73,
    "spd": 97
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "ghost_01",
    "ghost_02",
    "ghost_03",
    "ghost_04",
    "ghost_05",
    "ghost_06",
    "ghost_07",
    "ghost_08",
    "fire_01",
    "fire_02",
    "fire_03",
    "fire_04",
    "fire_05",
    "fire_06",
    "fire_07",
    "fire_08",
    "fire_09",
    "normal_03",
    "normal_08",
    "normal_02",
    "bug_03",
    "bug_02",
    "ice_03",
    "ice_05",
    "ghost_x17",
    "ghost_x05",
    "ghost_x08",
    "ghost_x10",
    "ghost_x07",
    "ghost_x14",
    "fire_x03",
    "fire_x01",
    "fire_x08",
    "fire_x13",
    "fire_x12",
    "fire_x04",
    "fairy_x17",
    "fairy_x13"
   ],
   "desc": "きりの深い森に すむ。よるに なると すがたを あらわす。しっぽの ほのおは きもちで いろが かわる。",
   "sprite": {
    "seed": 1616483608,
    "plan": "floaty",
    "size": 2,
    "image": ""
   },
   "expYield": 33
  },
  {
   "id": "m209",
   "no": 209,
   "name": "ヒュウゴン",
   "types": [
    "ghost"
   ],
   "rarity": 5,
   "legendary": false,
   "base": {
    "hp": 87,
    "atk": 86,
    "def": 69,
    "spd": 100
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "ghost_01",
    "ghost_02",
    "ghost_03",
    "ghost_04",
    "ghost_05",
    "ghost_06",
    "ghost_07",
    "ghost_08",
    "normal_08",
    "normal_03",
    "normal_01",
    "fire_01",
    "fire_09",
    "steel_05",
    "steel_07",
    "ghost_x08",
    "ghost_x01",
    "ghost_x12",
    "ghost_x17",
    "ghost_x13",
    "ghost_x10",
    "ghost_x05",
    "ghost_x16",
    "dragon_x02",
    "dragon_x13"
   ],
   "desc": "きりの深い森に すむ。うしろに たっていても きづかない。",
   "sprite": {
    "seed": 1645379380,
    "plan": "blob",
    "size": 2,
    "image": ""
   },
   "expYield": 34
  },
  {
   "id": "m210",
   "no": 210,
   "name": "ユウラ",
   "types": [
    "ghost",
    "poison"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 78,
    "atk": 66,
    "def": 73,
    "spd": 67
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "ghost_01",
    "ghost_02",
    "ghost_03",
    "ghost_04",
    "ghost_05",
    "ghost_06",
    "ghost_07",
    "ghost_08",
    "poison_01",
    "poison_02",
    "poison_03",
    "poison_04",
    "poison_05",
    "poison_06",
    "poison_07",
    "normal_02",
    "normal_05",
    "normal_10",
    "electric_01",
    "electric_03",
    "dragon_04",
    "dragon_07",
    "ghost_x05",
    "ghost_x14",
    "ghost_x10",
    "ghost_x02",
    "ghost_x08",
    "poison_x15",
    "poison_x14",
    "poison_x08",
    "poison_x05",
    "poison_x09",
    "poison_x10",
    "poison_x06",
    "ice_x01",
    "ice_x03"
   ],
   "desc": "ぼちに すむ。ふしぎな わらいごえが きこえる。ふれた くさが たちまち かれる。",
   "sprite": {
    "seed": 316865693,
    "plan": "floaty",
    "size": 2,
    "image": ""
   },
   "expYield": 28
  },
  {
   "id": "m211",
   "no": 211,
   "name": "ヴリトピコ",
   "types": [
    "dragon"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 52,
    "atk": 46,
    "def": 47,
    "spd": 53
   },
   "evo": {
    "to": "m212",
    "level": 18
   },
   "stage": 1,
   "learnset": [
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_07",
    "normal_10",
    "normal_09",
    "normal_04",
    "electric_01",
    "electric_04",
    "dragon_x16",
    "dragon_x11",
    "dragon_x10",
    "dragon_x17",
    "dragon_x01",
    "dragon_x04",
    "dragon_x07",
    "poison_x02",
    "poison_x16"
   ],
   "desc": "いにしえの遺跡に すむ。うろこは どんな やいばも とおさない。",
   "sprite": {
    "seed": 1620678369,
    "plan": "serpent",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 20
  },
  {
   "id": "m212",
   "no": 212,
   "name": "ヴリトジン",
   "types": [
    "dragon"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 75,
    "atk": 64,
    "def": 67,
    "spd": 71
   },
   "evo": {
    "to": "m213",
    "level": 31
   },
   "stage": 2,
   "learnset": [
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_07",
    "normal_10",
    "normal_09",
    "normal_04",
    "electric_01",
    "electric_04",
    "dragon_x16",
    "dragon_x11",
    "dragon_x10",
    "dragon_x17",
    "dragon_x01",
    "dragon_x04",
    "dragon_x07",
    "poison_x02",
    "poison_x16",
    "dragon_04",
    "dragon_05",
    "normal_02",
    "normal_08",
    "ghost_01",
    "ghost_05",
    "water_07",
    "water_02",
    "electric_02",
    "dragon_x13",
    "dragon_x05",
    "dragon_x08",
    "dragon_x12",
    "steel_x07",
    "steel_x04"
   ],
   "desc": "くものうえに すむ。うろこは どんな やいばも とおさない。",
   "sprite": {
    "seed": 1620678369,
    "plan": "serpent",
    "size": 2,
    "image": ""
   },
   "expYield": 28
  },
  {
   "id": "m213",
   "no": 213,
   "name": "ヴリトレクス",
   "types": [
    "dragon",
    "fire"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 96,
    "atk": 79,
    "def": 83,
    "spd": 96
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_07",
    "normal_10",
    "normal_09",
    "normal_04",
    "electric_01",
    "electric_04",
    "dragon_x16",
    "dragon_x11",
    "dragon_x10",
    "dragon_x17",
    "dragon_x01",
    "dragon_x04",
    "dragon_x07",
    "poison_x02",
    "poison_x16",
    "dragon_04",
    "dragon_05",
    "normal_02",
    "normal_08",
    "ghost_01",
    "ghost_05",
    "water_07",
    "water_02",
    "electric_02",
    "dragon_x13",
    "dragon_x05",
    "dragon_x08",
    "dragon_x12",
    "steel_x07",
    "steel_x04",
    "dragon_06",
    "fire_01",
    "fire_02",
    "fire_03",
    "fire_04",
    "fire_05",
    "fire_06",
    "fire_07",
    "fire_08",
    "fire_09",
    "normal_05",
    "steel_03",
    "steel_04",
    "ice_04",
    "ice_02",
    "dragon_x14",
    "dragon_x02",
    "dragon_x06",
    "fire_x10",
    "fire_x14",
    "fire_x06",
    "fire_x07",
    "fire_x02",
    "ground_x05",
    "ground_x03"
   ],
   "desc": "いにしえの遺跡に すむ。ほこりたかく めったに ひとに なつかない。しっぽの ほのおは きもちで いろが かわる。",
   "sprite": {
    "seed": 1620678369,
    "plan": "serpent",
    "size": 3,
    "image": ""
   },
   "expYield": 35
  },
  {
   "id": "m214",
   "no": 214,
   "name": "ワイル",
   "types": [
    "dragon"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 39,
    "atk": 53,
    "def": 55,
    "spd": 56
   },
   "evo": {
    "to": "m215",
    "level": 18
   },
   "stage": 1,
   "learnset": [
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_07",
    "normal_09",
    "normal_05",
    "normal_01",
    "poison_01",
    "poison_03",
    "fighting_01",
    "fighting_08",
    "dragon_x06",
    "dragon_x17",
    "dragon_x04",
    "dragon_x02",
    "dragon_x05",
    "dragon_x08",
    "dragon_x03",
    "dragon_x16",
    "psychic_x01",
    "psychic_x09"
   ],
   "desc": "くものうえに すむ。でんせつに うたわれる りゅうの すえ。",
   "sprite": {
    "seed": 1590799807,
    "plan": "quad",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 20
  },
  {
   "id": "m215",
   "no": 215,
   "name": "ワイガル",
   "types": [
    "dragon"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 56,
    "atk": 74,
    "def": 75,
    "spd": 74
   },
   "evo": {
    "to": "m216",
    "level": 34
   },
   "stage": 2,
   "learnset": [
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_07",
    "normal_09",
    "normal_05",
    "normal_01",
    "poison_01",
    "poison_03",
    "fighting_01",
    "fighting_08",
    "dragon_x06",
    "dragon_x17",
    "dragon_x04",
    "dragon_x02",
    "dragon_x05",
    "dragon_x08",
    "dragon_x03",
    "dragon_x16",
    "psychic_x01",
    "psychic_x09",
    "dragon_04",
    "dragon_05",
    "normal_02",
    "fighting_06",
    "fighting_03",
    "fairy_06",
    "fairy_03",
    "rock_03",
    "rock_07",
    "dragon_x07",
    "dragon_x01",
    "dragon_x13",
    "ice_x07",
    "ice_x09"
   ],
   "desc": "しんぴの湖に すむ。くもを つきやぶって とぶ。",
   "sprite": {
    "seed": 1590799807,
    "plan": "quad",
    "size": 2,
    "image": ""
   },
   "expYield": 28
  },
  {
   "id": "m216",
   "no": 216,
   "name": "ワイディオス",
   "types": [
    "dragon",
    "ground"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 71,
    "atk": 100,
    "def": 98,
    "spd": 101
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_07",
    "normal_09",
    "normal_05",
    "normal_01",
    "poison_01",
    "poison_03",
    "fighting_01",
    "fighting_08",
    "dragon_x06",
    "dragon_x17",
    "dragon_x04",
    "dragon_x02",
    "dragon_x05",
    "dragon_x08",
    "dragon_x03",
    "dragon_x16",
    "psychic_x01",
    "psychic_x09",
    "dragon_04",
    "dragon_05",
    "normal_02",
    "fighting_06",
    "fighting_03",
    "fairy_06",
    "fairy_03",
    "rock_03",
    "rock_07",
    "dragon_x07",
    "dragon_x01",
    "dragon_x13",
    "ice_x07",
    "ice_x09",
    "dragon_06",
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_05",
    "ground_06",
    "ground_07",
    "normal_10",
    "normal_06",
    "normal_04",
    "rock_01",
    "dragon_x09",
    "ground_x03",
    "ground_x12",
    "ground_x08",
    "ground_x01",
    "ground_x09",
    "ground_x07",
    "ground_x16",
    "flying_x01",
    "flying_x12"
   ],
   "desc": "けわしい峡谷に すむ。でんせつに うたわれる りゅうの すえ。ほねを だいじに もちあるく。",
   "sprite": {
    "seed": 1590799807,
    "plan": "quad",
    "size": 3,
    "image": ""
   },
   "expYield": 37
  },
  {
   "id": "m217",
   "no": 217,
   "name": "リュウミ",
   "types": [
    "dragon"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 59,
    "atk": 66,
    "def": 49,
    "spd": 56
   },
   "evo": {
    "to": "m218",
    "level": 20
   },
   "stage": 1,
   "learnset": [
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_07",
    "normal_02",
    "normal_03",
    "normal_08",
    "ghost_08",
    "ghost_02",
    "steel_03",
    "steel_01",
    "dragon_x16",
    "dragon_x07",
    "dragon_x17",
    "dragon_x11",
    "dragon_x03",
    "dragon_x09",
    "dragon_x08",
    "steel_x06",
    "steel_x07"
   ],
   "desc": "けわしい峡谷に すむ。でんせつに うたわれる りゅうの すえ。",
   "sprite": {
    "seed": 1550855149,
    "plan": "serpent",
    "size": 1,
    "image": ""
   },
   "expYield": 23
  },
  {
   "id": "m218",
   "no": 218,
   "name": "リュウノヴァ",
   "types": [
    "dragon"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 84,
    "atk": 95,
    "def": 73,
    "spd": 88
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_07",
    "normal_02",
    "normal_03",
    "normal_08",
    "ghost_08",
    "ghost_02",
    "steel_03",
    "steel_01",
    "dragon_x16",
    "dragon_x07",
    "dragon_x17",
    "dragon_x11",
    "dragon_x03",
    "dragon_x09",
    "dragon_x08",
    "steel_x06",
    "steel_x07",
    "dragon_04",
    "dragon_05",
    "dragon_06",
    "normal_06",
    "normal_01",
    "rock_04",
    "rock_01",
    "ghost_01",
    "ghost_03",
    "poison_06",
    "poison_04",
    "dragon_x01",
    "dragon_x14",
    "dragon_x05",
    "dark_x17",
    "dark_x02"
   ],
   "desc": "けわしい峡谷に すむ。くもを つきやぶって とぶ。",
   "sprite": {
    "seed": 1550855149,
    "plan": "serpent",
    "size": 3,
    "image": ""
   },
   "expYield": 34
  },
  {
   "id": "m219",
   "no": 219,
   "name": "ドラプー",
   "types": [
    "dragon"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 45,
    "atk": 66,
    "def": 51,
    "spd": 54
   },
   "evo": {
    "to": "m220",
    "level": 20
   },
   "stage": 1,
   "learnset": [
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_07",
    "normal_04",
    "normal_08",
    "normal_10",
    "grass_08",
    "grass_03",
    "dragon_x04",
    "dragon_x08",
    "dragon_x03",
    "dragon_x07",
    "dragon_x06",
    "dragon_x10",
    "water_x05",
    "water_x17"
   ],
   "desc": "しんぴの湖に すむ。でんせつに うたわれる りゅうの すえ。",
   "sprite": {
    "seed": 772767571,
    "plan": "biped",
    "size": 1,
    "image": ""
   },
   "expYield": 22
  },
  {
   "id": "m220",
   "no": 220,
   "name": "ドラロス",
   "types": [
    "dragon"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 70,
    "atk": 97,
    "def": 78,
    "spd": 80
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_07",
    "normal_04",
    "normal_08",
    "normal_10",
    "grass_08",
    "grass_03",
    "dragon_x04",
    "dragon_x08",
    "dragon_x03",
    "dragon_x07",
    "dragon_x06",
    "dragon_x10",
    "water_x05",
    "water_x17",
    "dragon_04",
    "dragon_05",
    "dragon_06",
    "normal_03",
    "normal_09",
    "fighting_02",
    "fighting_08",
    "fairy_03",
    "fairy_07",
    "dragon_x14",
    "dragon_x05",
    "water_x12",
    "water_x01"
   ],
   "desc": "しんぴの湖に すむ。うろこは どんな やいばも とおさない。",
   "sprite": {
    "seed": 772767571,
    "plan": "biped",
    "size": 3,
    "image": ""
   },
   "expYield": 32
  },
  {
   "id": "m221",
   "no": 221,
   "name": "ナーガモ",
   "types": [
    "dragon"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 52,
    "atk": 69,
    "def": 58,
    "spd": 66
   },
   "evo": {
    "to": "m222",
    "level": 23
   },
   "stage": 1,
   "learnset": [
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_07",
    "normal_05",
    "normal_03",
    "normal_04",
    "flying_02",
    "flying_07",
    "grass_01",
    "grass_05",
    "poison_01",
    "poison_02",
    "dragon_x11",
    "dragon_x06",
    "dragon_x10",
    "dragon_x09",
    "dragon_x02",
    "flying_x10",
    "flying_x04"
   ],
   "desc": "しんぴの湖に すむ。ほこりたかく めったに ひとに なつかない。",
   "sprite": {
    "seed": 1761063022,
    "plan": "bird",
    "size": 1,
    "image": ""
   },
   "expYield": 24
  },
  {
   "id": "m222",
   "no": 222,
   "name": "ナーガザー",
   "types": [
    "dragon",
    "water"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 82,
    "atk": 105,
    "def": 87,
    "spd": 97
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_07",
    "normal_05",
    "normal_03",
    "normal_04",
    "flying_02",
    "flying_07",
    "grass_01",
    "grass_05",
    "poison_01",
    "poison_02",
    "dragon_x11",
    "dragon_x06",
    "dragon_x10",
    "dragon_x09",
    "dragon_x02",
    "flying_x10",
    "flying_x04",
    "dragon_04",
    "dragon_05",
    "dragon_06",
    "water_01",
    "water_02",
    "water_03",
    "water_04",
    "water_05",
    "water_06",
    "water_07",
    "water_08",
    "normal_02",
    "psychic_02",
    "psychic_04",
    "rock_03",
    "rock_05",
    "dragon_x12",
    "dragon_x05",
    "dragon_x03",
    "dragon_x07",
    "dragon_x15",
    "dragon_x08",
    "dragon_x17",
    "water_x09",
    "water_x01",
    "water_x05",
    "water_x06",
    "water_x14",
    "water_x10",
    "water_x11",
    "electric_x11",
    "electric_x09"
   ],
   "desc": "けわしい峡谷に すむ。ほこりたかく めったに ひとに なつかない。あめの ひは とても きげんが いい。",
   "sprite": {
    "seed": 1761063022,
    "plan": "bird",
    "size": 3,
    "image": ""
   },
   "expYield": 37
  },
  {
   "id": "m223",
   "no": 223,
   "name": "ガルドゴン",
   "types": [
    "dragon",
    "flying"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 62,
    "atk": 78,
    "def": 62,
    "spd": 82
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_04",
    "dragon_05",
    "dragon_06",
    "dragon_07",
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_05",
    "flying_06",
    "flying_07",
    "normal_09",
    "normal_03",
    "normal_08",
    "fairy_06",
    "fairy_04",
    "dragon_x12",
    "dragon_x09",
    "dragon_x04",
    "dragon_x07",
    "dragon_x11",
    "flying_x13",
    "flying_x15",
    "flying_x02",
    "flying_x03",
    "flying_x10",
    "flying_x05",
    "flying_x07",
    "steel_x03",
    "steel_x12"
   ],
   "desc": "いにしえの遺跡に すむ。くもを つきやぶって とぶ。たかい ところから えものを さがす。",
   "sprite": {
    "seed": 1310089724,
    "plan": "quad",
    "size": 2,
    "image": ""
   },
   "expYield": 28
  },
  {
   "id": "m224",
   "no": 224,
   "name": "ウロコヤン",
   "types": [
    "dragon"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 88,
    "atk": 107,
    "def": 68,
    "spd": 69
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_04",
    "dragon_05",
    "dragon_06",
    "dragon_07",
    "normal_06",
    "normal_01",
    "normal_08",
    "ice_05",
    "ice_03",
    "dragon_x12",
    "dragon_x10",
    "dragon_x05",
    "dragon_x04",
    "dragon_x08",
    "dragon_x03",
    "dragon_x09",
    "dragon_x17",
    "flying_x12",
    "flying_x08"
   ],
   "desc": "いにしえの遺跡に すむ。うろこは どんな やいばも とおさない。",
   "sprite": {
    "seed": 940266677,
    "plan": "quad",
    "size": 2,
    "image": ""
   },
   "expYield": 33
  },
  {
   "id": "m225",
   "no": 225,
   "name": "タツヤン",
   "types": [
    "dragon"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 91,
    "atk": 79,
    "def": 78,
    "spd": 88
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_04",
    "dragon_05",
    "dragon_06",
    "dragon_07",
    "normal_05",
    "normal_04",
    "normal_08",
    "rock_01",
    "rock_03",
    "ground_07",
    "ground_04",
    "dragon_x12",
    "dragon_x06",
    "dragon_x04",
    "dragon_x07",
    "dragon_x15",
    "dragon_x16",
    "ice_x05",
    "ice_x10"
   ],
   "desc": "いにしえの遺跡に すむ。でんせつに うたわれる りゅうの すえ。",
   "sprite": {
    "seed": 1871854398,
    "plan": "bird",
    "size": 2,
    "image": ""
   },
   "expYield": 34
  },
  {
   "id": "m226",
   "no": 226,
   "name": "ダクミ",
   "types": [
    "dark"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 48,
    "atk": 56,
    "def": 39,
    "spd": 65
   },
   "evo": {
    "to": "m227",
    "level": 14
   },
   "stage": 1,
   "learnset": [
    "dark_01",
    "dark_02",
    "dark_03",
    "dark_04",
    "dark_07",
    "dark_08",
    "normal_01",
    "normal_04",
    "normal_08",
    "grass_09",
    "grass_03",
    "dark_x17",
    "dark_x03",
    "dark_x07",
    "dark_x09",
    "dark_x08",
    "dark_x06",
    "poison_x05",
    "poison_x09"
   ],
   "desc": "すてられた倉庫に すむ。つきのない よるに かりを する。",
   "sprite": {
    "seed": 426619443,
    "plan": "quad",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 21
  },
  {
   "id": "m227",
   "no": 227,
   "name": "ダクガル",
   "types": [
    "dark"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 67,
    "atk": 78,
    "def": 52,
    "spd": 94
   },
   "evo": {
    "to": "m228",
    "level": 32
   },
   "stage": 2,
   "learnset": [
    "dark_01",
    "dark_02",
    "dark_03",
    "dark_04",
    "dark_07",
    "dark_08",
    "normal_01",
    "normal_04",
    "normal_08",
    "grass_09",
    "grass_03",
    "dark_x17",
    "dark_x03",
    "dark_x07",
    "dark_x09",
    "dark_x08",
    "dark_x06",
    "poison_x05",
    "poison_x09",
    "dark_05",
    "normal_10",
    "normal_05",
    "normal_06",
    "flying_07",
    "flying_05",
    "dark_x02",
    "dark_x12",
    "dark_x01",
    "electric_x11",
    "electric_x07"
   ],
   "desc": "よるの森に すむ。くらやみで めが ひかる。",
   "sprite": {
    "seed": 426619443,
    "plan": "quad",
    "size": 2,
    "image": ""
   },
   "expYield": 29
  },
  {
   "id": "m228",
   "no": 228,
   "name": "ダクジェネラ",
   "types": [
    "dark"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 88,
    "atk": 103,
    "def": 68,
    "spd": 119
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "dark_01",
    "dark_02",
    "dark_03",
    "dark_04",
    "dark_07",
    "dark_08",
    "normal_01",
    "normal_04",
    "normal_08",
    "grass_09",
    "grass_03",
    "dark_x17",
    "dark_x03",
    "dark_x07",
    "dark_x09",
    "dark_x08",
    "dark_x06",
    "poison_x05",
    "poison_x09",
    "dark_05",
    "normal_10",
    "normal_05",
    "normal_06",
    "flying_07",
    "flying_05",
    "dark_x02",
    "dark_x12",
    "dark_x01",
    "electric_x11",
    "electric_x07",
    "dark_06",
    "normal_02",
    "normal_03",
    "rock_02",
    "rock_01",
    "poison_07",
    "poison_02",
    "dark_x14",
    "dark_x10",
    "fighting_x07",
    "fighting_x08"
   ],
   "desc": "つきのない夜道に すむ。つきのない よるに かりを する。",
   "sprite": {
    "seed": 426619443,
    "plan": "quad",
    "size": 3,
    "image": ""
   },
   "expYield": 38
  },
  {
   "id": "m229",
   "no": 229,
   "name": "ワルコ",
   "types": [
    "dark"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 39,
    "atk": 65,
    "def": 38,
    "spd": 62
   },
   "evo": {
    "to": "m230",
    "level": 18
   },
   "stage": 1,
   "learnset": [
    "dark_01",
    "dark_02",
    "dark_03",
    "dark_04",
    "dark_07",
    "dark_08",
    "normal_09",
    "normal_04",
    "normal_08",
    "fighting_08",
    "fighting_02",
    "rock_02",
    "rock_07",
    "dark_x05",
    "dark_x11",
    "dark_x08",
    "dark_x10",
    "dark_x03",
    "dark_x01",
    "dark_x04",
    "dark_x06",
    "electric_x01",
    "electric_x09"
   ],
   "desc": "うらろじに すむ。くらやみで めが ひかる。",
   "sprite": {
    "seed": 1149441225,
    "plan": "quad",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 20
  },
  {
   "id": "m230",
   "no": 230,
   "name": "ワルリオ",
   "types": [
    "dark"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 52,
    "atk": 95,
    "def": 53,
    "spd": 89
   },
   "evo": {
    "to": "m231",
    "level": 33
   },
   "stage": 2,
   "learnset": [
    "dark_01",
    "dark_02",
    "dark_03",
    "dark_04",
    "dark_07",
    "dark_08",
    "normal_09",
    "normal_04",
    "normal_08",
    "fighting_08",
    "fighting_02",
    "rock_02",
    "rock_07",
    "dark_x05",
    "dark_x11",
    "dark_x08",
    "dark_x10",
    "dark_x03",
    "dark_x01",
    "dark_x04",
    "dark_x06",
    "electric_x01",
    "electric_x09",
    "dark_05",
    "normal_02",
    "psychic_03",
    "psychic_04",
    "bug_01",
    "bug_02",
    "dark_x12",
    "dark_x16",
    "dark_x02",
    "dark_x13",
    "dark_x07",
    "poison_x02",
    "poison_x12"
   ],
   "desc": "つきのない夜道に すむ。ひとの ものを こっそり もちさる。",
   "sprite": {
    "seed": 1149441225,
    "plan": "quad",
    "size": 2,
    "image": ""
   },
   "expYield": 29
  },
  {
   "id": "m231",
   "no": 231,
   "name": "ワルドラス",
   "types": [
    "dark",
    "ghost"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 67,
    "atk": 117,
    "def": 68,
    "spd": 109
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "dark_01",
    "dark_02",
    "dark_03",
    "dark_04",
    "dark_07",
    "dark_08",
    "normal_09",
    "normal_04",
    "normal_08",
    "fighting_08",
    "fighting_02",
    "rock_02",
    "rock_07",
    "dark_x05",
    "dark_x11",
    "dark_x08",
    "dark_x10",
    "dark_x03",
    "dark_x01",
    "dark_x04",
    "dark_x06",
    "electric_x01",
    "electric_x09",
    "dark_05",
    "normal_02",
    "psychic_03",
    "psychic_04",
    "bug_01",
    "bug_02",
    "dark_x12",
    "dark_x16",
    "dark_x02",
    "dark_x13",
    "dark_x07",
    "poison_x02",
    "poison_x12",
    "dark_06",
    "ghost_01",
    "ghost_02",
    "ghost_03",
    "ghost_04",
    "ghost_05",
    "ghost_06",
    "ghost_07",
    "ghost_08",
    "normal_06",
    "poison_03",
    "poison_07",
    "ground_02",
    "ground_03",
    "ghost_x15",
    "ghost_x13",
    "ghost_x17",
    "ghost_x12",
    "ghost_x08",
    "ghost_x03",
    "ghost_x10",
    "ghost_x01",
    "water_x06",
    "water_x12"
   ],
   "desc": "すてられた倉庫に すむ。つきのない よるに かりを する。よるに なると すがたを あらわす。",
   "sprite": {
    "seed": 1149441225,
    "plan": "quad",
    "size": 3,
    "image": ""
   },
   "expYield": 36
  },
  {
   "id": "m232",
   "no": 232,
   "name": "ノワピコ",
   "types": [
    "dark"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 44,
    "atk": 73,
    "def": 41,
    "spd": 74
   },
   "evo": {
    "to": "m233",
    "level": 20
   },
   "stage": 1,
   "learnset": [
    "dark_01",
    "dark_02",
    "dark_03",
    "dark_04",
    "dark_07",
    "dark_08",
    "normal_09",
    "normal_03",
    "normal_01",
    "fighting_04",
    "fighting_03",
    "psychic_03",
    "psychic_01",
    "dark_x03",
    "dark_x07",
    "dark_x04",
    "dark_x10",
    "dark_x01",
    "poison_x02",
    "poison_x16"
   ],
   "desc": "つきのない夜道に すむ。ひとの ものを こっそり もちさる。",
   "sprite": {
    "seed": 2089403396,
    "plan": "bird",
    "size": 1,
    "image": ""
   },
   "expYield": 23
  },
  {
   "id": "m233",
   "no": 233,
   "name": "ノワオーガ",
   "types": [
    "dark",
    "ghost"
   ],
   "rarity": 5,
   "legendary": false,
   "base": {
    "hp": 66,
    "atk": 113,
    "def": 61,
    "spd": 110
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "dark_01",
    "dark_02",
    "dark_03",
    "dark_04",
    "dark_07",
    "dark_08",
    "normal_09",
    "normal_03",
    "normal_01",
    "fighting_04",
    "fighting_03",
    "psychic_03",
    "psychic_01",
    "dark_x03",
    "dark_x07",
    "dark_x04",
    "dark_x10",
    "dark_x01",
    "poison_x02",
    "poison_x16",
    "dark_05",
    "dark_06",
    "ghost_01",
    "ghost_02",
    "ghost_03",
    "ghost_04",
    "ghost_05",
    "ghost_06",
    "ghost_07",
    "ghost_08",
    "normal_08",
    "normal_02",
    "ground_07",
    "ground_05",
    "poison_07",
    "poison_02",
    "bug_08",
    "bug_02",
    "dark_x11",
    "dark_x05",
    "dark_x17",
    "dark_x16",
    "dark_x02",
    "dark_x15",
    "ghost_x11",
    "ghost_x03",
    "ghost_x10",
    "ghost_x17",
    "ghost_x09",
    "ghost_x08",
    "ghost_x15",
    "ghost_x01",
    "electric_x12",
    "electric_x13"
   ],
   "desc": "つきのない夜道に すむ。ずるがしこく わなを しかける。さわろうとすると すりぬける。",
   "sprite": {
    "seed": 2089403396,
    "plan": "bird",
    "size": 3,
    "image": ""
   },
   "expYield": 35
  },
  {
   "id": "m234",
   "no": 234,
   "name": "ヤミッチ",
   "types": [
    "dark"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 55,
    "atk": 59,
    "def": 53,
    "spd": 74
   },
   "evo": {
    "to": "m235",
    "level": 28
   },
   "stage": 1,
   "learnset": [
    "dark_01",
    "dark_02",
    "dark_03",
    "dark_04",
    "dark_07",
    "dark_08",
    "normal_03",
    "normal_05",
    "normal_09",
    "steel_07",
    "steel_04",
    "ground_03",
    "ground_04",
    "dark_x04",
    "dark_x08",
    "dark_x06",
    "dark_x07",
    "dark_x09",
    "dark_x02",
    "dark_x01",
    "ghost_x06",
    "ghost_x16"
   ],
   "desc": "うらろじに すむ。つきのない よるに かりを する。",
   "sprite": {
    "seed": 1619848650,
    "plan": "biped",
    "size": 1,
    "image": ""
   },
   "expYield": 24
  },
  {
   "id": "m235",
   "no": 235,
   "name": "ヤミギガント",
   "types": [
    "dark",
    "ghost"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 80,
    "atk": 85,
    "def": 78,
    "spd": 114
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "dark_01",
    "dark_02",
    "dark_03",
    "dark_04",
    "dark_07",
    "dark_08",
    "normal_03",
    "normal_05",
    "normal_09",
    "steel_07",
    "steel_04",
    "ground_03",
    "ground_04",
    "dark_x04",
    "dark_x08",
    "dark_x06",
    "dark_x07",
    "dark_x09",
    "dark_x02",
    "dark_x01",
    "ghost_x06",
    "ghost_x16",
    "dark_05",
    "dark_06",
    "ghost_01",
    "ghost_02",
    "ghost_03",
    "ghost_04",
    "ghost_05",
    "ghost_06",
    "ghost_07",
    "ghost_08",
    "normal_08",
    "water_02",
    "water_01",
    "fighting_03",
    "fighting_08",
    "dark_x15",
    "dark_x03",
    "dark_x17",
    "dark_x10",
    "ghost_x03",
    "ghost_x10",
    "ghost_x17",
    "ghost_x11",
    "ghost_x09",
    "ghost_x04",
    "ghost_x13",
    "ghost_x14",
    "normal_x05",
    "normal_x08"
   ],
   "desc": "うらろじに すむ。つきのない よるに かりを する。ふしぎな わらいごえが きこえる。",
   "sprite": {
    "seed": 1619848650,
    "plan": "biped",
    "size": 3,
    "image": ""
   },
   "expYield": 36
  },
  {
   "id": "m236",
   "no": 236,
   "name": "ヨルピコ",
   "types": [
    "dark"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 56,
    "atk": 72,
    "def": 47,
    "spd": 58
   },
   "evo": {
    "to": "m237",
    "level": 27
   },
   "stage": 1,
   "learnset": [
    "dark_01",
    "dark_02",
    "dark_03",
    "dark_04",
    "dark_07",
    "dark_08",
    "normal_10",
    "normal_05",
    "normal_02",
    "dragon_01",
    "dragon_07",
    "psychic_01",
    "psychic_07",
    "dark_x10",
    "dark_x08",
    "dark_x03",
    "dark_x05",
    "dark_x04",
    "dark_x09",
    "rock_x10",
    "rock_x06"
   ],
   "desc": "すてられた倉庫に すむ。くらやみで めが ひかる。",
   "sprite": {
    "seed": 491261145,
    "plan": "bird",
    "size": 1,
    "image": ""
   },
   "expYield": 23
  },
  {
   "id": "m237",
   "no": 237,
   "name": "ヨルゴルド",
   "types": [
    "dark"
   ],
   "rarity": 5,
   "legendary": false,
   "base": {
    "hp": 82,
    "atk": 104,
    "def": 70,
    "spd": 87
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "dark_01",
    "dark_02",
    "dark_03",
    "dark_04",
    "dark_07",
    "dark_08",
    "normal_10",
    "normal_05",
    "normal_02",
    "dragon_01",
    "dragon_07",
    "psychic_01",
    "psychic_07",
    "dark_x10",
    "dark_x08",
    "dark_x03",
    "dark_x05",
    "dark_x04",
    "dark_x09",
    "rock_x10",
    "rock_x06",
    "dark_05",
    "dark_06",
    "normal_03",
    "normal_04",
    "normal_09",
    "bug_04",
    "bug_03",
    "rock_01",
    "rock_02",
    "dark_x13",
    "dark_x11",
    "dark_x07",
    "dark_x12",
    "dark_x14",
    "psychic_x02",
    "psychic_x07"
   ],
   "desc": "うらろじに すむ。くらやみで めが ひかる。",
   "sprite": {
    "seed": 491261145,
    "plan": "bird",
    "size": 3,
    "image": ""
   },
   "expYield": 34
  },
  {
   "id": "m238",
   "no": 238,
   "name": "シノビドル",
   "types": [
    "dark",
    "flying"
   ],
   "rarity": 5,
   "legendary": false,
   "base": {
    "hp": 79,
    "atk": 101,
    "def": 67,
    "spd": 95
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "dark_01",
    "dark_02",
    "dark_03",
    "dark_04",
    "dark_05",
    "dark_06",
    "dark_07",
    "dark_08",
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_05",
    "flying_06",
    "flying_07",
    "normal_08",
    "normal_02",
    "normal_09",
    "rock_05",
    "rock_07",
    "psychic_04",
    "psychic_07",
    "dark_x15",
    "dark_x13",
    "dark_x04",
    "dark_x09",
    "dark_x16",
    "dark_x14",
    "dark_x02",
    "dark_x10",
    "flying_x13",
    "flying_x16",
    "flying_x07",
    "flying_x05",
    "flying_x17",
    "flying_x14",
    "flying_x03",
    "flying_x11",
    "fire_x10",
    "fire_x17"
   ],
   "desc": "つきのない夜道に すむ。つきのない よるに かりを する。たかい ところから えものを さがす。",
   "sprite": {
    "seed": 879716895,
    "plan": "quad",
    "size": 2,
    "image": ""
   },
   "expYield": 34
  },
  {
   "id": "m239",
   "no": 239,
   "name": "クロヤン",
   "types": [
    "dark"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 70,
    "atk": 103,
    "def": 70,
    "spd": 77
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "dark_01",
    "dark_02",
    "dark_03",
    "dark_04",
    "dark_05",
    "dark_06",
    "dark_07",
    "dark_08",
    "normal_05",
    "normal_02",
    "normal_08",
    "electric_07",
    "electric_01",
    "dark_x07",
    "dark_x08",
    "dark_x02",
    "dark_x13",
    "dark_x10",
    "dark_x16",
    "dark_x03",
    "dark_x05",
    "grass_x01",
    "grass_x16"
   ],
   "desc": "うらろじに すむ。つきのない よるに かりを する。",
   "sprite": {
    "seed": 232685234,
    "plan": "biped",
    "size": 2,
    "image": ""
   },
   "expYield": 32
  },
  {
   "id": "m240",
   "no": 240,
   "name": "カラスヤン",
   "types": [
    "dark"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 72,
    "atk": 106,
    "def": 73,
    "spd": 91
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "dark_01",
    "dark_02",
    "dark_03",
    "dark_04",
    "dark_05",
    "dark_06",
    "dark_07",
    "dark_08",
    "normal_02",
    "normal_06",
    "normal_01",
    "bug_04",
    "bug_05",
    "dark_x06",
    "dark_x11",
    "dark_x03",
    "dark_x08",
    "dark_x01",
    "dark_x14",
    "fairy_x07",
    "fairy_x12"
   ],
   "desc": "すてられた倉庫に すむ。ずるがしこく わなを しかける。",
   "sprite": {
    "seed": 338969032,
    "plan": "bird",
    "size": 2,
    "image": ""
   },
   "expYield": 34
  },
  {
   "id": "m241",
   "no": 241,
   "name": "テツノン",
   "types": [
    "steel"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 44,
    "atk": 54,
    "def": 70,
    "spd": 32
   },
   "evo": {
    "to": "m242",
    "level": 14
   },
   "stage": 1,
   "learnset": [
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_07",
    "normal_09",
    "normal_04",
    "normal_01",
    "dragon_03",
    "dragon_07",
    "steel_x08",
    "steel_x01",
    "steel_x05",
    "steel_x10",
    "steel_x17",
    "steel_x09",
    "electric_x16",
    "electric_x01"
   ],
   "desc": "ジャンクヤードに すむ。さびないように ていれを かかさない。",
   "sprite": {
    "seed": 1881559285,
    "plan": "floaty",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 20
  },
  {
   "id": "m242",
   "no": 242,
   "name": "テツザー",
   "types": [
    "steel",
    "rock"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 64,
    "atk": 72,
    "def": 99,
    "spd": 46
   },
   "evo": {
    "to": "m243",
    "level": 31
   },
   "stage": 2,
   "learnset": [
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_07",
    "normal_09",
    "normal_04",
    "normal_01",
    "dragon_03",
    "dragon_07",
    "steel_x08",
    "steel_x01",
    "steel_x05",
    "steel_x10",
    "steel_x17",
    "steel_x09",
    "electric_x16",
    "electric_x01",
    "steel_05",
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_04",
    "rock_05",
    "rock_07",
    "normal_08",
    "normal_10",
    "normal_03",
    "electric_08",
    "electric_01",
    "steel_x04",
    "steel_x11",
    "rock_x07",
    "rock_x06",
    "rock_x10",
    "rock_x13",
    "rock_x03",
    "ghost_x01",
    "ghost_x06"
   ],
   "desc": "てっこうざんに すむ。じしゃくに すいよせられる。ぶつかると いしの かけらが とびちる。",
   "sprite": {
    "seed": 1881559285,
    "plan": "floaty",
    "size": 2,
    "image": ""
   },
   "expYield": 28
  },
  {
   "id": "m243",
   "no": 243,
   "name": "テツオーガ",
   "types": [
    "steel",
    "rock"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 79,
    "atk": 96,
    "def": 128,
    "spd": 56
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_07",
    "normal_09",
    "normal_04",
    "normal_01",
    "dragon_03",
    "dragon_07",
    "steel_x08",
    "steel_x01",
    "steel_x05",
    "steel_x10",
    "steel_x17",
    "steel_x09",
    "electric_x16",
    "electric_x01",
    "steel_05",
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_04",
    "rock_05",
    "rock_07",
    "normal_08",
    "normal_10",
    "normal_03",
    "electric_08",
    "electric_01",
    "steel_x04",
    "steel_x11",
    "rock_x07",
    "rock_x06",
    "rock_x10",
    "rock_x13",
    "rock_x03",
    "ghost_x01",
    "ghost_x06",
    "steel_06",
    "rock_06",
    "normal_02",
    "fighting_02",
    "fighting_06",
    "grass_08",
    "grass_01",
    "steel_x12",
    "steel_x06",
    "steel_x07",
    "steel_x03",
    "steel_x16",
    "steel_x13",
    "rock_x12",
    "rock_x01",
    "rock_x02",
    "rock_x15",
    "rock_x17",
    "rock_x16",
    "ground_x07",
    "ground_x16"
   ],
   "desc": "ふるい線路に すむ。からだは はがねで できている。からだは とても おもい。",
   "sprite": {
    "seed": 1881559285,
    "plan": "floaty",
    "size": 3,
    "image": ""
   },
   "expYield": 36
  },
  {
   "id": "m244",
   "no": 244,
   "name": "スチルポン",
   "types": [
    "steel"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 43,
    "atk": 38,
    "def": 72,
    "spd": 38
   },
   "evo": {
    "to": "m245",
    "level": 17
   },
   "stage": 1,
   "learnset": [
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_07",
    "normal_05",
    "normal_08",
    "normal_09",
    "water_08",
    "water_02",
    "electric_08",
    "electric_03",
    "steel_x01",
    "steel_x06",
    "steel_x17",
    "steel_x10",
    "steel_x11",
    "rock_x05",
    "rock_x10"
   ],
   "desc": "てっこうざんに すむ。からだは はがねで できている。",
   "sprite": {
    "seed": 331539605,
    "plan": "blob",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 19
  },
  {
   "id": "m245",
   "no": 245,
   "name": "スチルロス",
   "types": [
    "steel"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 58,
    "atk": 50,
    "def": 95,
    "spd": 50
   },
   "evo": {
    "to": "m246",
    "level": 36
   },
   "stage": 2,
   "learnset": [
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_07",
    "normal_05",
    "normal_08",
    "normal_09",
    "water_08",
    "water_02",
    "electric_08",
    "electric_03",
    "steel_x01",
    "steel_x06",
    "steel_x17",
    "steel_x10",
    "steel_x11",
    "rock_x05",
    "rock_x10",
    "steel_05",
    "normal_03",
    "normal_02",
    "normal_06",
    "psychic_03",
    "psychic_05",
    "poison_03",
    "poison_04",
    "steel_x04",
    "steel_x03",
    "steel_x05",
    "steel_x02",
    "fire_x01",
    "fire_x16"
   ],
   "desc": "ふるい線路に すむ。じしゃくに すいよせられる。",
   "sprite": {
    "seed": 331539605,
    "plan": "blob",
    "size": 2,
    "image": ""
   },
   "expYield": 25
  },
  {
   "id": "m246",
   "no": 246,
   "name": "スチルノヴァ",
   "types": [
    "steel"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 80,
    "atk": 70,
    "def": 133,
    "spd": 66
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_07",
    "normal_05",
    "normal_08",
    "normal_09",
    "water_08",
    "water_02",
    "electric_08",
    "electric_03",
    "steel_x01",
    "steel_x06",
    "steel_x17",
    "steel_x10",
    "steel_x11",
    "rock_x05",
    "rock_x10",
    "steel_05",
    "normal_03",
    "normal_02",
    "normal_06",
    "psychic_03",
    "psychic_05",
    "poison_03",
    "poison_04",
    "steel_x04",
    "steel_x03",
    "steel_x05",
    "steel_x02",
    "fire_x01",
    "fire_x16",
    "steel_06",
    "normal_10",
    "normal_04",
    "poison_01",
    "dragon_04",
    "dragon_01",
    "electric_04",
    "electric_07",
    "steel_x07",
    "steel_x15",
    "steel_x14",
    "steel_x08",
    "steel_x12",
    "grass_x03",
    "grass_x01"
   ],
   "desc": "てっこうざんに すむ。からだは はがねで できている。",
   "sprite": {
    "seed": 331539605,
    "plan": "blob",
    "size": 3,
    "image": ""
   },
   "expYield": 35
  },
  {
   "id": "m247",
   "no": 247,
   "name": "メタル",
   "types": [
    "steel"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 49,
    "atk": 67,
    "def": 78,
    "spd": 41
   },
   "evo": {
    "to": "m248",
    "level": 24
   },
   "stage": 1,
   "learnset": [
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_07",
    "normal_08",
    "normal_01",
    "normal_05",
    "fairy_02",
    "fairy_06",
    "steel_x02",
    "steel_x11",
    "steel_x10",
    "steel_x07",
    "steel_x04",
    "steel_x17",
    "steel_x01",
    "steel_x06",
    "ghost_x05",
    "ghost_x09"
   ],
   "desc": "ふるい線路に すむ。からだは はがねで できている。",
   "sprite": {
    "seed": 360937108,
    "plan": "blob",
    "size": 1,
    "image": ""
   },
   "expYield": 24
  },
  {
   "id": "m248",
   "no": 248,
   "name": "メタダム",
   "types": [
    "steel",
    "electric"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 77,
    "atk": 99,
    "def": 119,
    "spd": 62
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_07",
    "normal_08",
    "normal_01",
    "normal_05",
    "fairy_02",
    "fairy_06",
    "steel_x02",
    "steel_x11",
    "steel_x10",
    "steel_x07",
    "steel_x04",
    "steel_x17",
    "steel_x01",
    "steel_x06",
    "ghost_x05",
    "ghost_x09",
    "steel_05",
    "steel_06",
    "electric_01",
    "electric_02",
    "electric_03",
    "electric_04",
    "electric_05",
    "electric_06",
    "electric_07",
    "electric_08",
    "normal_09",
    "normal_03",
    "ice_01",
    "ice_08",
    "ghost_04",
    "ghost_02",
    "dark_03",
    "dark_05",
    "steel_x14",
    "steel_x03",
    "steel_x15",
    "steel_x08",
    "electric_x04",
    "electric_x16",
    "electric_x06",
    "electric_x12",
    "electric_x10",
    "electric_x14",
    "poison_x01",
    "poison_x13"
   ],
   "desc": "てっこうざんに すむ。からだは はがねで できている。ほおぶくろに でんきを ためる。",
   "sprite": {
    "seed": 360937108,
    "plan": "blob",
    "size": 3,
    "image": ""
   },
   "expYield": 36
  },
  {
   "id": "m249",
   "no": 249,
   "name": "ネジモ",
   "types": [
    "steel"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 46,
    "atk": 65,
    "def": 93,
    "spd": 35
   },
   "evo": {
    "to": "m250",
    "level": 26
   },
   "stage": 1,
   "learnset": [
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_07",
    "normal_05",
    "normal_08",
    "normal_03",
    "ice_04",
    "ice_02",
    "psychic_02",
    "psychic_08",
    "fire_04",
    "fire_08",
    "steel_x07",
    "steel_x16",
    "steel_x06",
    "steel_x11",
    "steel_x04",
    "steel_x05",
    "steel_x01",
    "grass_x08",
    "grass_x01"
   ],
   "desc": "こうじょうに すむ。さびないように ていれを かかさない。",
   "sprite": {
    "seed": 1222485618,
    "plan": "blob",
    "size": 1,
    "image": ""
   },
   "expYield": 24
  },
  {
   "id": "m250",
   "no": 250,
   "name": "ネジリオ",
   "types": [
    "steel"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 72,
    "atk": 95,
    "def": 140,
    "spd": 55
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_07",
    "normal_05",
    "normal_08",
    "normal_03",
    "ice_04",
    "ice_02",
    "psychic_02",
    "psychic_08",
    "fire_04",
    "fire_08",
    "steel_x07",
    "steel_x16",
    "steel_x06",
    "steel_x11",
    "steel_x04",
    "steel_x05",
    "steel_x01",
    "grass_x08",
    "grass_x01",
    "steel_05",
    "steel_06",
    "normal_01",
    "normal_02",
    "water_05",
    "water_03",
    "psychic_03",
    "steel_x17",
    "steel_x12",
    "steel_x15",
    "steel_x13",
    "steel_x02",
    "bug_x03",
    "bug_x17"
   ],
   "desc": "ふるい線路に すむ。ギアの おとで きもちを つたえる。",
   "sprite": {
    "seed": 1222485618,
    "plan": "blob",
    "size": 3,
    "image": ""
   },
   "expYield": 36
  },
  {
   "id": "m251",
   "no": 251,
   "name": "コウテミ",
   "types": [
    "steel"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 54,
    "atk": 55,
    "def": 78,
    "spd": 42
   },
   "evo": {
    "to": "m252",
    "level": 22
   },
   "stage": 1,
   "learnset": [
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_07",
    "normal_01",
    "normal_09",
    "normal_04",
    "bug_07",
    "bug_08",
    "steel_x02",
    "steel_x09",
    "steel_x11",
    "steel_x08",
    "steel_x16",
    "steel_x07",
    "steel_x17",
    "steel_x06",
    "grass_x16",
    "grass_x11"
   ],
   "desc": "ジャンクヤードに すむ。じしゃくに すいよせられる。",
   "sprite": {
    "seed": 1919789120,
    "plan": "floaty",
    "size": 1,
    "image": ""
   },
   "expYield": 23
  },
  {
   "id": "m252",
   "no": 252,
   "name": "コウテボー",
   "types": [
    "steel",
    "electric"
   ],
   "rarity": 5,
   "legendary": false,
   "base": {
    "hp": 84,
    "atk": 79,
    "def": 115,
    "spd": 60
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_07",
    "normal_01",
    "normal_09",
    "normal_04",
    "bug_07",
    "bug_08",
    "steel_x02",
    "steel_x09",
    "steel_x11",
    "steel_x08",
    "steel_x16",
    "steel_x07",
    "steel_x17",
    "steel_x06",
    "grass_x16",
    "grass_x11",
    "steel_05",
    "steel_06",
    "electric_01",
    "electric_02",
    "electric_03",
    "electric_04",
    "electric_05",
    "electric_06",
    "electric_07",
    "electric_08",
    "normal_05",
    "normal_02",
    "dark_04",
    "dark_03",
    "fighting_02",
    "fighting_05",
    "steel_x13",
    "steel_x03",
    "steel_x12",
    "steel_x10",
    "steel_x15",
    "steel_x04",
    "electric_x01",
    "electric_x13",
    "electric_x07",
    "electric_x12",
    "electric_x02",
    "electric_x14",
    "fighting_x13",
    "fighting_x10"
   ],
   "desc": "こうじょうに すむ。ギアの おとで きもちを つたえる。ふれると ピリッと しびれる。",
   "sprite": {
    "seed": 1919789120,
    "plan": "floaty",
    "size": 3,
    "image": ""
   },
   "expYield": 34
  },
  {
   "id": "m253",
   "no": 253,
   "name": "ボルツヤン",
   "types": [
    "steel",
    "electric"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 72,
    "atk": 89,
    "def": 91,
    "spd": 80
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_05",
    "steel_06",
    "steel_07",
    "electric_01",
    "electric_02",
    "electric_03",
    "electric_04",
    "electric_05",
    "electric_06",
    "electric_07",
    "electric_08",
    "normal_04",
    "normal_01",
    "normal_08",
    "ghost_02",
    "ghost_05",
    "rock_05",
    "rock_07",
    "fire_06",
    "fire_01",
    "steel_x08",
    "steel_x14",
    "steel_x16",
    "steel_x15",
    "steel_x03",
    "steel_x13",
    "electric_x10",
    "electric_x05",
    "electric_x14",
    "electric_x13",
    "electric_x08",
    "electric_x09",
    "ice_x06",
    "ice_x01"
   ],
   "desc": "こうじょうに すむ。さびないように ていれを かかさない。ほおぶくろに でんきを ためる。",
   "sprite": {
    "seed": 491615419,
    "plan": "floaty",
    "size": 2,
    "image": ""
   },
   "expYield": 33
  },
  {
   "id": "m254",
   "no": 254,
   "name": "ギアラ",
   "types": [
    "steel",
    "psychic"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 88,
    "atk": 96,
    "def": 91,
    "spd": 63
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_05",
    "steel_06",
    "steel_07",
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_05",
    "psychic_06",
    "psychic_07",
    "psychic_08",
    "normal_03",
    "normal_09",
    "normal_04",
    "fire_05",
    "fire_08",
    "rock_01",
    "rock_02",
    "steel_x04",
    "steel_x08",
    "steel_x09",
    "steel_x07",
    "steel_x12",
    "steel_x11",
    "psychic_x02",
    "psychic_x01",
    "psychic_x16",
    "psychic_x11",
    "psychic_x12",
    "psychic_x07",
    "psychic_x17",
    "psychic_x15",
    "grass_x12",
    "grass_x03"
   ],
   "desc": "ふるい線路に すむ。ギアの おとで きもちを つたえる。めを とじて めいそうを する。",
   "sprite": {
    "seed": 915978428,
    "plan": "biped",
    "size": 2,
    "image": ""
   },
   "expYield": 34
  },
  {
   "id": "m255",
   "no": 255,
   "name": "ハガビー",
   "types": [
    "steel"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 64,
    "atk": 80,
    "def": 107,
    "spd": 52
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_05",
    "steel_06",
    "steel_07",
    "normal_06",
    "normal_09",
    "normal_10",
    "poison_04",
    "poison_02",
    "water_05",
    "water_04",
    "steel_x13",
    "steel_x04",
    "steel_x02",
    "steel_x01",
    "steel_x10",
    "steel_x12",
    "flying_x08",
    "flying_x09"
   ],
   "desc": "ジャンクヤードに すむ。からだは はがねで できている。",
   "sprite": {
    "seed": 277311357,
    "plan": "floaty",
    "size": 2,
    "image": ""
   },
   "expYield": 30
  },
  {
   "id": "m256",
   "no": 256,
   "name": "ミルフピィ",
   "types": [
    "fairy"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 48,
    "atk": 62,
    "def": 52,
    "spd": 45
   },
   "evo": {
    "to": "m257",
    "level": 14
   },
   "stage": 1,
   "learnset": [
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_06",
    "fairy_07",
    "normal_04",
    "normal_09",
    "normal_02",
    "rock_05",
    "rock_01",
    "poison_07",
    "poison_02",
    "fairy_x11",
    "fairy_x03",
    "fairy_x08",
    "fairy_x07",
    "fairy_x01",
    "steel_x08",
    "steel_x05"
   ],
   "desc": "にじのふもとに すむ。あまい かおりで ひとを いやす。",
   "sprite": {
    "seed": 1921726779,
    "plan": "blob",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 21
  },
  {
   "id": "m257",
   "no": 257,
   "name": "ミルフジン",
   "types": [
    "fairy",
    "psychic"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 68,
    "atk": 88,
    "def": 72,
    "spd": 63
   },
   "evo": {
    "to": "m258",
    "level": 30
   },
   "stage": 2,
   "learnset": [
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_06",
    "fairy_07",
    "normal_04",
    "normal_09",
    "normal_02",
    "rock_05",
    "rock_01",
    "poison_07",
    "poison_02",
    "fairy_x11",
    "fairy_x03",
    "fairy_x08",
    "fairy_x07",
    "fairy_x01",
    "steel_x08",
    "steel_x05",
    "fairy_04",
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_05",
    "psychic_07",
    "psychic_08",
    "normal_08",
    "normal_03",
    "normal_05",
    "dragon_03",
    "dragon_01",
    "ghost_05",
    "ghost_02",
    "water_08",
    "water_03",
    "fairy_x13",
    "fairy_x09",
    "fairy_x16",
    "psychic_x12",
    "psychic_x05",
    "psychic_x13",
    "psychic_x06",
    "psychic_x10",
    "psychic_x03",
    "fire_x11",
    "fire_x16"
   ],
   "desc": "おはなばたけに すむ。みたものを しあわせに する。ひとの ゆめに はいりこむ。",
   "sprite": {
    "seed": 1921726779,
    "plan": "blob",
    "size": 2,
    "image": ""
   },
   "expYield": 29
  },
  {
   "id": "m258",
   "no": 258,
   "name": "ミルフレクス",
   "types": [
    "fairy",
    "psychic"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 82,
    "atk": 111,
    "def": 95,
    "spd": 84
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_06",
    "fairy_07",
    "normal_04",
    "normal_09",
    "normal_02",
    "rock_05",
    "rock_01",
    "poison_07",
    "poison_02",
    "fairy_x11",
    "fairy_x03",
    "fairy_x08",
    "fairy_x07",
    "fairy_x01",
    "steel_x08",
    "steel_x05",
    "fairy_04",
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_05",
    "psychic_07",
    "psychic_08",
    "normal_08",
    "normal_03",
    "normal_05",
    "dragon_03",
    "dragon_01",
    "ghost_05",
    "ghost_02",
    "water_08",
    "water_03",
    "fairy_x13",
    "fairy_x09",
    "fairy_x16",
    "psychic_x12",
    "psychic_x05",
    "psychic_x13",
    "psychic_x06",
    "psychic_x10",
    "psychic_x03",
    "fire_x11",
    "fire_x16",
    "fairy_05",
    "psychic_06",
    "normal_01",
    "normal_10",
    "fighting_04",
    "fighting_05",
    "ghost_04",
    "ghost_03",
    "fairy_x05",
    "fairy_x14",
    "fairy_x17",
    "fairy_x02",
    "psychic_x14",
    "psychic_x15",
    "psychic_x07",
    "flying_x04",
    "flying_x07"
   ],
   "desc": "ようせいの泉に すむ。つきの ひかりを あびて おどる。すこし さきの みらいが みえる。",
   "sprite": {
    "seed": 1921726779,
    "plan": "blob",
    "size": 3,
    "image": ""
   },
   "expYield": 37
  },
  {
   "id": "m259",
   "no": 259,
   "name": "リボノン",
   "types": [
    "fairy"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 58,
    "atk": 41,
    "def": 52,
    "spd": 44
   },
   "evo": {
    "to": "m260",
    "level": 15
   },
   "stage": 1,
   "learnset": [
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_06",
    "fairy_07",
    "normal_05",
    "normal_04",
    "normal_10",
    "bug_01",
    "bug_02",
    "grass_08",
    "grass_04",
    "fairy_x04",
    "fairy_x10",
    "fairy_x17",
    "fairy_x08",
    "fairy_x03",
    "fairy_x01",
    "ground_x11",
    "ground_x06"
   ],
   "desc": "おはなばたけに すむ。あまい かおりで ひとを いやす。",
   "sprite": {
    "seed": 768782955,
    "plan": "floaty",
    "size": 1,
    "image": ""
   },
   "starter": true,
   "expYield": 20
  },
  {
   "id": "m260",
   "no": 260,
   "name": "リボバス",
   "types": [
    "fairy"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 79,
    "atk": 55,
    "def": 69,
    "spd": 61
   },
   "evo": {
    "to": "m261",
    "level": 35
   },
   "stage": 2,
   "learnset": [
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_06",
    "fairy_07",
    "normal_05",
    "normal_04",
    "normal_10",
    "bug_01",
    "bug_02",
    "grass_08",
    "grass_04",
    "fairy_x04",
    "fairy_x10",
    "fairy_x17",
    "fairy_x08",
    "fairy_x03",
    "fairy_x01",
    "ground_x11",
    "ground_x06",
    "fairy_04",
    "normal_06",
    "normal_08",
    "rock_04",
    "rock_07",
    "fairy_x13",
    "fairy_x09",
    "normal_x05",
    "normal_x17"
   ],
   "desc": "にじのふもとに すむ。ほしくずを まとって とぶ。",
   "sprite": {
    "seed": 768782955,
    "plan": "floaty",
    "size": 2,
    "image": ""
   },
   "expYield": 26
  },
  {
   "id": "m261",
   "no": 261,
   "name": "リボヴァーン",
   "types": [
    "fairy",
    "normal"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 102,
    "atk": 76,
    "def": 92,
    "spd": 78
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_06",
    "fairy_07",
    "normal_05",
    "normal_04",
    "normal_10",
    "bug_01",
    "bug_02",
    "grass_08",
    "grass_04",
    "fairy_x04",
    "fairy_x10",
    "fairy_x17",
    "fairy_x08",
    "fairy_x03",
    "fairy_x01",
    "ground_x11",
    "ground_x06",
    "fairy_04",
    "normal_06",
    "normal_08",
    "rock_04",
    "rock_07",
    "fairy_x13",
    "fairy_x09",
    "normal_x05",
    "normal_x17",
    "fairy_05",
    "normal_01",
    "normal_02",
    "normal_03",
    "normal_07",
    "normal_09",
    "fire_06",
    "fire_04",
    "fairy_x15",
    "fairy_x06",
    "fairy_x07",
    "fairy_x02",
    "normal_x15",
    "normal_x01",
    "normal_x13",
    "normal_x07",
    "normal_x09",
    "normal_x11",
    "normal_x14",
    "poison_x08",
    "poison_x01"
   ],
   "desc": "ようせいの泉に すむ。みたものを しあわせに する。まるい からだで ころがって いどうする。",
   "sprite": {
    "seed": 768782955,
    "plan": "floaty",
    "size": 3,
    "image": ""
   },
   "expYield": 35
  },
  {
   "id": "m262",
   "no": 262,
   "name": "フェリモ",
   "types": [
    "fairy"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 57,
    "atk": 50,
    "def": 62,
    "spd": 45
   },
   "evo": {
    "to": "m263",
    "level": 27
   },
   "stage": 1,
   "learnset": [
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_06",
    "fairy_07",
    "normal_08",
    "normal_04",
    "normal_10",
    "flying_03",
    "flying_01",
    "fighting_01",
    "fighting_03",
    "fairy_x08",
    "fairy_x16",
    "fairy_x11",
    "fairy_x06",
    "fairy_x02",
    "fairy_x04",
    "fairy_x05",
    "fairy_x03",
    "rock_x03",
    "rock_x05"
   ],
   "desc": "つきあかりの庭に すむ。ほしくずを まとって とぶ。",
   "sprite": {
    "seed": 799860291,
    "plan": "floaty",
    "size": 1,
    "image": ""
   },
   "expYield": 21
  },
  {
   "id": "m263",
   "no": 263,
   "name": "フェリロス",
   "types": [
    "fairy"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 83,
    "atk": 75,
    "def": 91,
    "spd": 71
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_06",
    "fairy_07",
    "normal_08",
    "normal_04",
    "normal_10",
    "flying_03",
    "flying_01",
    "fighting_01",
    "fighting_03",
    "fairy_x08",
    "fairy_x16",
    "fairy_x11",
    "fairy_x06",
    "fairy_x02",
    "fairy_x04",
    "fairy_x05",
    "fairy_x03",
    "rock_x03",
    "rock_x05",
    "fairy_04",
    "fairy_05",
    "normal_01",
    "normal_09",
    "psychic_07",
    "psychic_03",
    "rock_05",
    "rock_04",
    "fairy_x17",
    "fairy_x07",
    "fairy_x09",
    "fairy_x15",
    "fairy_x13",
    "fairy_x01",
    "fairy_x12",
    "flying_x04",
    "flying_x12"
   ],
   "desc": "ようせいの泉に すむ。つきの ひかりを あびて おどる。",
   "sprite": {
    "seed": 799860291,
    "plan": "floaty",
    "size": 3,
    "image": ""
   },
   "expYield": 32
  },
  {
   "id": "m264",
   "no": 264,
   "name": "ポワピコ",
   "types": [
    "fairy"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 67,
    "atk": 50,
    "def": 66,
    "spd": 59
   },
   "evo": {
    "to": "m265",
    "level": 21
   },
   "stage": 1,
   "learnset": [
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_06",
    "fairy_07",
    "normal_04",
    "normal_10",
    "normal_05",
    "electric_01",
    "electric_04",
    "ice_03",
    "ice_07",
    "fairy_x16",
    "fairy_x11",
    "fairy_x10",
    "fairy_x02",
    "fairy_x06",
    "fairy_x09",
    "bug_x04",
    "bug_x06"
   ],
   "desc": "にじのふもとに すむ。つきの ひかりを あびて おどる。",
   "sprite": {
    "seed": 56634838,
    "plan": "blob",
    "size": 1,
    "image": ""
   },
   "expYield": 24
  },
  {
   "id": "m265",
   "no": 265,
   "name": "ポワマキシ",
   "types": [
    "fairy"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 104,
    "atk": 72,
    "def": 99,
    "spd": 86
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_06",
    "fairy_07",
    "normal_04",
    "normal_10",
    "normal_05",
    "electric_01",
    "electric_04",
    "ice_03",
    "ice_07",
    "fairy_x16",
    "fairy_x11",
    "fairy_x10",
    "fairy_x02",
    "fairy_x06",
    "fairy_x09",
    "bug_x04",
    "bug_x06",
    "fairy_04",
    "fairy_05",
    "normal_09",
    "normal_03",
    "psychic_04",
    "psychic_07",
    "ghost_05",
    "ghost_08",
    "fairy_x04",
    "fairy_x01",
    "fairy_x14",
    "fairy_x07",
    "dark_x07",
    "dark_x13"
   ],
   "desc": "つきあかりの庭に すむ。つきの ひかりを あびて おどる。",
   "sprite": {
    "seed": 56634838,
    "plan": "blob",
    "size": 3,
    "image": ""
   },
   "expYield": 36
  },
  {
   "id": "m266",
   "no": 266,
   "name": "ティアモ",
   "types": [
    "fairy"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 51,
    "atk": 55,
    "def": 62,
    "spd": 54
   },
   "evo": {
    "to": "m267",
    "level": 25
   },
   "stage": 1,
   "learnset": [
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_06",
    "fairy_07",
    "normal_05",
    "normal_10",
    "normal_01",
    "ground_02",
    "ground_03",
    "ghost_02",
    "ghost_01",
    "fairy_x17",
    "fairy_x02",
    "fairy_x16",
    "fairy_x09",
    "fairy_x01",
    "fairy_x07",
    "water_x10",
    "water_x17"
   ],
   "desc": "にじのふもとに すむ。つきの ひかりを あびて おどる。",
   "sprite": {
    "seed": 225147658,
    "plan": "blob",
    "size": 1,
    "image": ""
   },
   "expYield": 22
  },
  {
   "id": "m267",
   "no": 267,
   "name": "ティアゴルド",
   "types": [
    "fairy"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 80,
    "atk": 82,
    "def": 89,
    "spd": 78
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_06",
    "fairy_07",
    "normal_05",
    "normal_10",
    "normal_01",
    "ground_02",
    "ground_03",
    "ghost_02",
    "ghost_01",
    "fairy_x17",
    "fairy_x02",
    "fairy_x16",
    "fairy_x09",
    "fairy_x01",
    "fairy_x07",
    "water_x10",
    "water_x17",
    "fairy_04",
    "fairy_05",
    "normal_06",
    "normal_03",
    "grass_01",
    "grass_03",
    "fairy_x15",
    "fairy_x10",
    "fairy_x06",
    "fairy_x12",
    "fairy_x05",
    "fairy_x11",
    "ground_x07",
    "ground_x03"
   ],
   "desc": "ようせいの泉に すむ。みたものを しあわせに する。",
   "sprite": {
    "seed": 225147658,
    "plan": "blob",
    "size": 3,
    "image": ""
   },
   "expYield": 33
  },
  {
   "id": "m268",
   "no": 268,
   "name": "ルルグル",
   "types": [
    "fairy"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 84,
    "atk": 80,
    "def": 99,
    "spd": 85
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_04",
    "fairy_05",
    "fairy_06",
    "fairy_07",
    "normal_04",
    "normal_08",
    "normal_05",
    "rock_07",
    "rock_03",
    "grass_08",
    "grass_04",
    "fairy_x09",
    "fairy_x05",
    "fairy_x02",
    "fairy_x06",
    "fairy_x17",
    "fairy_x12",
    "fairy_x10",
    "flying_x07",
    "flying_x04"
   ],
   "desc": "にじのふもとに すむ。つきの ひかりを あびて おどる。",
   "sprite": {
    "seed": 259759065,
    "plan": "blob",
    "size": 2,
    "image": ""
   },
   "expYield": 35
  },
  {
   "id": "m269",
   "no": 269,
   "name": "キラット",
   "types": [
    "fairy",
    "psychic"
   ],
   "rarity": 5,
   "legendary": false,
   "base": {
    "hp": 85,
    "atk": 81,
    "def": 68,
    "spd": 98
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_04",
    "fairy_05",
    "fairy_06",
    "fairy_07",
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_05",
    "psychic_06",
    "psychic_07",
    "psychic_08",
    "normal_02",
    "normal_03",
    "normal_04",
    "ground_01",
    "ground_02",
    "fairy_x03",
    "fairy_x07",
    "fairy_x16",
    "fairy_x14",
    "fairy_x12",
    "psychic_x12",
    "psychic_x06",
    "psychic_x16",
    "psychic_x09",
    "psychic_x02",
    "psychic_x10",
    "electric_x16",
    "electric_x02"
   ],
   "desc": "つきあかりの庭に すむ。あまい かおりで ひとを いやす。ねんりきで ものを うかせる。",
   "sprite": {
    "seed": 1247257774,
    "plan": "floaty",
    "size": 2,
    "image": ""
   },
   "expYield": 33
  },
  {
   "id": "m270",
   "no": 270,
   "name": "ハートグル",
   "types": [
    "fairy"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 76,
    "atk": 74,
    "def": 72,
    "spd": 61
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_04",
    "fairy_05",
    "fairy_06",
    "fairy_07",
    "normal_02",
    "normal_05",
    "normal_06",
    "steel_04",
    "steel_05",
    "electric_02",
    "electric_05",
    "fairy_x06",
    "fairy_x12",
    "fairy_x14",
    "fairy_x09",
    "fairy_x01",
    "fairy_x03",
    "ground_x13",
    "ground_x08"
   ],
   "desc": "ようせいの泉に すむ。ほしくずを まとって とぶ。",
   "sprite": {
    "seed": 1565997516,
    "plan": "biped",
    "size": 2,
    "image": ""
   },
   "expYield": 28
  },
  {
   "id": "m271",
   "no": 271,
   "name": "アマテラギア",
   "types": [
    "fire",
    "psychic"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 101,
    "atk": 122,
    "def": 101,
    "spd": 140
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "fire_01",
    "fire_02",
    "fire_03",
    "fire_04",
    "fire_05",
    "fire_06",
    "fire_07",
    "fire_08",
    "fire_09",
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_05",
    "psychic_06",
    "psychic_07",
    "psychic_08",
    "normal_02",
    "normal_01",
    "normal_05",
    "flying_07",
    "flying_01",
    "fire_x09",
    "fire_x05",
    "fire_x04",
    "fire_x02",
    "fire_x03",
    "fire_x13",
    "fire_x14",
    "fire_x17",
    "psychic_x14",
    "psychic_x09",
    "psychic_x10",
    "psychic_x17",
    "psychic_x13",
    "electric_x17",
    "electric_x12"
   ],
   "desc": "たいようの けしん。めざめると ちじょうに ひかりの あめが ふる。",
   "sprite": {
    "seed": 2075485003,
    "plan": "quad",
    "size": 4,
    "image": ""
   },
   "expYield": 46
  },
  {
   "id": "m272",
   "no": 272,
   "name": "ツクヨミール",
   "types": [
    "psychic",
    "ghost"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 117,
    "atk": 113,
    "def": 130,
    "spd": 107
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_05",
    "psychic_06",
    "psychic_07",
    "psychic_08",
    "ghost_01",
    "ghost_02",
    "ghost_03",
    "ghost_04",
    "ghost_05",
    "ghost_06",
    "ghost_07",
    "ghost_08",
    "normal_03",
    "normal_05",
    "normal_02",
    "steel_02",
    "steel_05",
    "fighting_01",
    "fighting_04",
    "psychic_x15",
    "psychic_x17",
    "psychic_x07",
    "psychic_x09",
    "psychic_x13",
    "psychic_x04",
    "psychic_x11",
    "psychic_x12",
    "ghost_x05",
    "ghost_x15",
    "ghost_x12",
    "ghost_x01",
    "ghost_x13",
    "water_x10",
    "water_x17"
   ],
   "desc": "つきの うらがわから やってくる と いわれる。",
   "sprite": {
    "seed": 845391628,
    "plan": "floaty",
    "size": 4,
    "image": ""
   },
   "expYield": 47
  },
  {
   "id": "m273",
   "no": 273,
   "name": "オオワダツミ",
   "types": [
    "water",
    "dragon"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 103,
    "atk": 102,
    "def": 129,
    "spd": 121
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "water_01",
    "water_02",
    "water_03",
    "water_04",
    "water_05",
    "water_06",
    "water_07",
    "water_08",
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_04",
    "dragon_05",
    "dragon_06",
    "dragon_07",
    "normal_10",
    "normal_08",
    "normal_02",
    "bug_01",
    "bug_02",
    "water_x17",
    "water_x10",
    "water_x16",
    "water_x14",
    "water_x04",
    "dragon_x14",
    "dragon_x03",
    "dragon_x11",
    "dragon_x05",
    "dragon_x15",
    "dragon_x12",
    "dragon_x04",
    "normal_x08",
    "normal_x07"
   ],
   "desc": "うみの すべてを つかさどる だいりゅう。",
   "sprite": {
    "seed": 689110752,
    "plan": "serpent",
    "size": 4,
    "image": ""
   },
   "expYield": 46
  },
  {
   "id": "m274",
   "no": 274,
   "name": "ライジンガ",
   "types": [
    "electric",
    "flying"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 113,
    "atk": 93,
    "def": 97,
    "spd": 158
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "electric_01",
    "electric_02",
    "electric_03",
    "electric_04",
    "electric_05",
    "electric_06",
    "electric_07",
    "electric_08",
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_05",
    "flying_06",
    "flying_07",
    "normal_05",
    "normal_09",
    "normal_03",
    "grass_06",
    "grass_03",
    "electric_x07",
    "electric_x17",
    "electric_x08",
    "electric_x05",
    "electric_x02",
    "flying_x16",
    "flying_x04",
    "flying_x09",
    "flying_x15",
    "flying_x03",
    "flying_x17",
    "flying_x08",
    "flying_x14",
    "fighting_x08",
    "fighting_x05"
   ],
   "desc": "かみなりぐもを したがえ てんを かける。",
   "sprite": {
    "seed": 1553462393,
    "plan": "bird",
    "size": 4,
    "image": ""
   },
   "expYield": 46
  },
  {
   "id": "m275",
   "no": 275,
   "name": "フウジンガ",
   "types": [
    "flying",
    "dragon"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 97,
    "atk": 138,
    "def": 92,
    "spd": 125
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_05",
    "flying_06",
    "flying_07",
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_04",
    "dragon_05",
    "dragon_06",
    "dragon_07",
    "normal_03",
    "normal_04",
    "normal_08",
    "rock_02",
    "rock_01",
    "ground_03",
    "ground_01",
    "flying_x09",
    "flying_x14",
    "flying_x01",
    "flying_x06",
    "flying_x02",
    "flying_x16",
    "flying_x08",
    "flying_x12",
    "dragon_x01",
    "dragon_x03",
    "dragon_x11",
    "dragon_x02",
    "dragon_x10",
    "psychic_x16",
    "psychic_x06"
   ],
   "desc": "ひとはばたきで たいふうを おこす。",
   "sprite": {
    "seed": 1701292683,
    "plan": "bird",
    "size": 4,
    "image": ""
   },
   "expYield": 45
  },
  {
   "id": "m276",
   "no": 276,
   "name": "ガイアロード",
   "types": [
    "ground",
    "rock"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 113,
    "atk": 133,
    "def": 132,
    "spd": 87
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_05",
    "ground_06",
    "ground_07",
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_04",
    "rock_05",
    "rock_06",
    "rock_07",
    "normal_08",
    "normal_06",
    "normal_05",
    "fire_02",
    "fire_04",
    "ice_04",
    "ice_05",
    "ground_x15",
    "ground_x01",
    "ground_x05",
    "ground_x14",
    "ground_x11",
    "ground_x06",
    "ground_x04",
    "ground_x17",
    "rock_x10",
    "rock_x05",
    "rock_x14",
    "rock_x02",
    "rock_x12",
    "rock_x15",
    "rock_x16",
    "rock_x09",
    "dark_x11",
    "dark_x04"
   ],
   "desc": "たいりくを つくった と いわれる きょじん。",
   "sprite": {
    "seed": 1723508422,
    "plan": "biped",
    "size": 4,
    "image": ""
   },
   "expYield": 46
  },
  {
   "id": "m277",
   "no": 277,
   "name": "ヒョウガクロス",
   "types": [
    "ice",
    "steel"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 111,
    "atk": 139,
    "def": 115,
    "spd": 83
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "ice_01",
    "ice_02",
    "ice_03",
    "ice_04",
    "ice_05",
    "ice_06",
    "ice_07",
    "ice_08",
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_05",
    "steel_06",
    "steel_07",
    "normal_01",
    "normal_04",
    "normal_10",
    "ghost_03",
    "ghost_08",
    "fire_03",
    "fire_02",
    "bug_01",
    "bug_04",
    "ice_x13",
    "ice_x14",
    "ice_x05",
    "ice_x17",
    "ice_x02",
    "ice_x07",
    "ice_x08",
    "steel_x08",
    "steel_x17",
    "steel_x03",
    "steel_x05",
    "steel_x01",
    "steel_x14",
    "steel_x11",
    "steel_x16",
    "normal_x03",
    "normal_x10"
   ],
   "desc": "ひょうがきに めざめ せかいを こおらせた。",
   "sprite": {
    "seed": 904141346,
    "plan": "quad",
    "size": 4,
    "image": ""
   },
   "expYield": 45
  },
  {
   "id": "m278",
   "no": 278,
   "name": "ヨミノオウ",
   "types": [
    "ghost",
    "dark"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 98,
    "atk": 127,
    "def": 121,
    "spd": 108
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "ghost_01",
    "ghost_02",
    "ghost_03",
    "ghost_04",
    "ghost_05",
    "ghost_06",
    "ghost_07",
    "ghost_08",
    "dark_01",
    "dark_02",
    "dark_03",
    "dark_04",
    "dark_05",
    "dark_06",
    "dark_07",
    "dark_08",
    "normal_04",
    "normal_09",
    "normal_06",
    "steel_05",
    "steel_04",
    "flying_05",
    "flying_03",
    "fighting_04",
    "fighting_05",
    "ghost_x12",
    "ghost_x14",
    "ghost_x11",
    "ghost_x15",
    "ghost_x08",
    "ghost_x05",
    "ghost_x13",
    "ghost_x16",
    "dark_x14",
    "dark_x10",
    "dark_x03",
    "dark_x01",
    "dark_x09",
    "ground_x12",
    "ground_x09"
   ],
   "desc": "ししゃの くにの もんを まもる。",
   "sprite": {
    "seed": 1082812545,
    "plan": "floaty",
    "size": 4,
    "image": ""
   },
   "expYield": 45
  },
  {
   "id": "m279",
   "no": 279,
   "name": "ミドリノカミ",
   "types": [
    "grass",
    "fairy"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 121,
    "atk": 133,
    "def": 108,
    "spd": 98
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "grass_01",
    "grass_02",
    "grass_03",
    "grass_04",
    "grass_05",
    "grass_06",
    "grass_07",
    "grass_08",
    "grass_09",
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_04",
    "fairy_05",
    "fairy_06",
    "fairy_07",
    "normal_08",
    "normal_06",
    "normal_02",
    "poison_03",
    "poison_01",
    "ice_08",
    "ice_01",
    "ghost_05",
    "ghost_08",
    "grass_x14",
    "grass_x01",
    "grass_x16",
    "grass_x15",
    "grass_x07",
    "grass_x03",
    "fairy_x08",
    "fairy_x01",
    "fairy_x05",
    "fairy_x17",
    "fairy_x03",
    "fairy_x16",
    "fairy_x10",
    "fairy_x14",
    "water_x07",
    "water_x08"
   ],
   "desc": "あるいた あとに もりが うまれる。",
   "sprite": {
    "seed": 1730686777,
    "plan": "quad",
    "size": 4,
    "image": ""
   },
   "expYield": 46
  },
  {
   "id": "m280",
   "no": 280,
   "name": "テンクウリュウ",
   "types": [
    "dragon",
    "flying"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 119,
    "atk": 103,
    "def": 117,
    "spd": 106
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_04",
    "dragon_05",
    "dragon_06",
    "dragon_07",
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_05",
    "flying_06",
    "flying_07",
    "normal_05",
    "normal_03",
    "normal_09",
    "fighting_03",
    "fighting_05",
    "dark_08",
    "dark_01",
    "dragon_x08",
    "dragon_x16",
    "dragon_x15",
    "dragon_x05",
    "dragon_x12",
    "flying_x05",
    "flying_x02",
    "flying_x03",
    "flying_x09",
    "flying_x16",
    "flying_x10",
    "flying_x08",
    "fire_x06",
    "fire_x09"
   ],
   "desc": "そらの もっとも たかい ところに すむ。",
   "sprite": {
    "seed": 1861567046,
    "plan": "serpent",
    "size": 4,
    "image": ""
   },
   "expYield": 44
  },
  {
   "id": "m281",
   "no": 281,
   "name": "クロガネオウ",
   "types": [
    "steel",
    "fighting"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 93,
    "atk": 126,
    "def": 161,
    "spd": 78
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_05",
    "steel_06",
    "steel_07",
    "fighting_01",
    "fighting_02",
    "fighting_03",
    "fighting_04",
    "fighting_05",
    "fighting_06",
    "fighting_07",
    "fighting_08",
    "normal_02",
    "normal_08",
    "normal_04",
    "fairy_03",
    "fairy_06",
    "ground_07",
    "ground_02",
    "poison_03",
    "poison_07",
    "steel_x17",
    "steel_x05",
    "steel_x10",
    "steel_x13",
    "steel_x07",
    "steel_x15",
    "steel_x03",
    "fighting_x02",
    "fighting_x08",
    "fighting_x04",
    "fighting_x01",
    "fighting_x17",
    "fighting_x15",
    "fighting_x03",
    "rock_x04",
    "rock_x02"
   ],
   "desc": "はがねの からだを もつ いくさの かみ。",
   "sprite": {
    "seed": 1528349634,
    "plan": "biped",
    "size": 4,
    "image": ""
   },
   "expYield": 46
  },
  {
   "id": "m282",
   "no": 282,
   "name": "ホシヨミ",
   "types": [
    "psychic",
    "fairy"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 117,
    "atk": 121,
    "def": 101,
    "spd": 119
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_05",
    "psychic_06",
    "psychic_07",
    "psychic_08",
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_04",
    "fairy_05",
    "fairy_06",
    "fairy_07",
    "normal_09",
    "normal_02",
    "normal_04",
    "grass_02",
    "grass_03",
    "psychic_x01",
    "psychic_x04",
    "psychic_x06",
    "psychic_x03",
    "psychic_x05",
    "psychic_x16",
    "psychic_x12",
    "fairy_x05",
    "fairy_x08",
    "fairy_x17",
    "fairy_x12",
    "fairy_x03",
    "fairy_x01",
    "fairy_x11",
    "dark_x07",
    "dark_x08"
   ],
   "desc": "ほしの うごきから すべての みらいを よむ。",
   "sprite": {
    "seed": 1500285078,
    "plan": "floaty",
    "size": 4,
    "image": ""
   },
   "expYield": 46
  },
  {
   "id": "m283",
   "no": 283,
   "name": "ムゲンリュウ",
   "types": [
    "dragon"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 114,
    "atk": 128,
    "def": 102,
    "spd": 122
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_04",
    "dragon_05",
    "dragon_06",
    "dragon_07",
    "normal_01",
    "normal_03",
    "normal_10",
    "fire_05",
    "fire_08",
    "rock_07",
    "rock_02",
    "dragon_x02",
    "dragon_x07",
    "dragon_x16",
    "dragon_x08",
    "dragon_x09",
    "fire_x03",
    "fire_x02"
   ],
   "desc": "じかんの はざまを およぐ りゅう。",
   "sprite": {
    "seed": 1951197230,
    "plan": "serpent",
    "size": 4,
    "image": ""
   },
   "expYield": 47
  },
  {
   "id": "m284",
   "no": 284,
   "name": "ジゴクビ",
   "types": [
    "fire",
    "dark"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 99,
    "atk": 118,
    "def": 101,
    "spd": 139
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "fire_01",
    "fire_02",
    "fire_03",
    "fire_04",
    "fire_05",
    "fire_06",
    "fire_07",
    "fire_08",
    "fire_09",
    "dark_01",
    "dark_02",
    "dark_03",
    "dark_04",
    "dark_05",
    "dark_06",
    "dark_07",
    "dark_08",
    "normal_09",
    "normal_04",
    "normal_02",
    "water_01",
    "water_02",
    "ghost_04",
    "ghost_02",
    "fire_x11",
    "fire_x16",
    "fire_x04",
    "fire_x08",
    "fire_x05",
    "fire_x14",
    "dark_x04",
    "dark_x03",
    "dark_x10",
    "dark_x01",
    "dark_x08",
    "dark_x11",
    "dark_x12",
    "rock_x03",
    "rock_x16"
   ],
   "desc": "けっして きえない くろい ほのおを まとう。",
   "sprite": {
    "seed": 1867858014,
    "plan": "quad",
    "size": 4,
    "image": ""
   },
   "expYield": 46
  },
  {
   "id": "m285",
   "no": 285,
   "name": "アオイイカズチ",
   "types": [
    "electric",
    "water"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 101,
    "atk": 117,
    "def": 116,
    "spd": 120
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "electric_01",
    "electric_02",
    "electric_03",
    "electric_04",
    "electric_05",
    "electric_06",
    "electric_07",
    "electric_08",
    "water_01",
    "water_02",
    "water_03",
    "water_04",
    "water_05",
    "water_06",
    "water_07",
    "water_08",
    "normal_04",
    "normal_02",
    "normal_09",
    "flying_05",
    "flying_01",
    "electric_x01",
    "electric_x15",
    "electric_x09",
    "electric_x13",
    "electric_x10",
    "electric_x14",
    "electric_x07",
    "electric_x04",
    "water_x08",
    "water_x02",
    "water_x10",
    "water_x03",
    "water_x09",
    "water_x12",
    "ghost_x16",
    "ghost_x07"
   ],
   "desc": "あらしの うみに あらわれる あおい いなずま。",
   "sprite": {
    "seed": 1904611827,
    "plan": "bird",
    "size": 4,
    "image": ""
   },
   "expYield": 45
  },
  {
   "id": "m286",
   "no": 286,
   "name": "ハジマリノケモノ",
   "types": [
    "normal"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 125,
    "atk": 91,
    "def": 104,
    "spd": 124
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "normal_01",
    "normal_02",
    "normal_03",
    "normal_04",
    "normal_05",
    "normal_06",
    "normal_07",
    "normal_08",
    "normal_09",
    "normal_10",
    "fire_02",
    "fire_05",
    "normal_x09",
    "normal_x03",
    "normal_x02",
    "normal_x01",
    "normal_x14",
    "normal_x08",
    "normal_x07",
    "fairy_x07",
    "fairy_x09"
   ],
   "desc": "すべての ファイモンの そせん と いわれる。",
   "sprite": {
    "seed": 1997946917,
    "plan": "quad",
    "size": 4,
    "image": ""
   },
   "expYield": 44
  },
  {
   "id": "m287",
   "no": 287,
   "name": "ドクリュウオウ",
   "types": [
    "poison",
    "dragon"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 126,
    "atk": 108,
    "def": 105,
    "spd": 141
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "poison_01",
    "poison_02",
    "poison_03",
    "poison_04",
    "poison_05",
    "poison_06",
    "poison_07",
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_04",
    "dragon_05",
    "dragon_06",
    "dragon_07",
    "normal_08",
    "normal_05",
    "normal_06",
    "psychic_01",
    "psychic_07",
    "fairy_02",
    "fairy_07",
    "poison_x05",
    "poison_x15",
    "poison_x10",
    "poison_x17",
    "poison_x14",
    "dragon_x12",
    "dragon_x10",
    "dragon_x09",
    "dragon_x05",
    "dragon_x04",
    "dragon_x15",
    "dragon_x17",
    "psychic_x05",
    "psychic_x13"
   ],
   "desc": "ふれた だいちを どくの ぬまに かえる。",
   "sprite": {
    "seed": 2128795877,
    "plan": "serpent",
    "size": 4,
    "image": ""
   },
   "expYield": 48
  },
  {
   "id": "m288",
   "no": 288,
   "name": "コンゴウジン",
   "types": [
    "rock",
    "steel"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 106,
    "atk": 128,
    "def": 136,
    "spd": 85
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_04",
    "rock_05",
    "rock_06",
    "rock_07",
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_05",
    "steel_06",
    "steel_07",
    "normal_01",
    "normal_08",
    "normal_02",
    "ice_07",
    "ice_02",
    "grass_01",
    "grass_09",
    "rock_x11",
    "rock_x05",
    "rock_x13",
    "rock_x04",
    "rock_x07",
    "rock_x06",
    "steel_x04",
    "steel_x11",
    "steel_x10",
    "steel_x17",
    "steel_x06",
    "steel_x16",
    "bug_x07",
    "bug_x08"
   ],
   "desc": "こんごうせきの からだは けっして くだけない。",
   "sprite": {
    "seed": 2015130818,
    "plan": "biped",
    "size": 4,
    "image": ""
   },
   "expYield": 46
  },
  {
   "id": "m289",
   "no": 289,
   "name": "ムシノオウ",
   "types": [
    "bug",
    "steel"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 100,
    "atk": 134,
    "def": 128,
    "spd": 102
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "bug_01",
    "bug_02",
    "bug_03",
    "bug_04",
    "bug_05",
    "bug_06",
    "bug_07",
    "bug_08",
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_05",
    "steel_06",
    "steel_07",
    "normal_02",
    "normal_06",
    "normal_08",
    "ghost_08",
    "ghost_07",
    "ground_01",
    "ground_05",
    "bug_x08",
    "bug_x15",
    "bug_x17",
    "bug_x07",
    "bug_x13",
    "bug_x02",
    "bug_x16",
    "steel_x06",
    "steel_x17",
    "steel_x07",
    "steel_x02",
    "steel_x10",
    "steel_x13",
    "steel_x03",
    "steel_x04",
    "fighting_x16",
    "fighting_x09"
   ],
   "desc": "すべての むしファイモンを したがえる。",
   "sprite": {
    "seed": 177259378,
    "plan": "bug",
    "size": 4,
    "image": ""
   },
   "expYield": 46
  },
  {
   "id": "m290",
   "no": 290,
   "name": "ケンセイ",
   "types": [
    "fighting"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 119,
    "atk": 168,
    "def": 99,
    "spd": 92
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "fighting_01",
    "fighting_02",
    "fighting_03",
    "fighting_04",
    "fighting_05",
    "fighting_06",
    "fighting_07",
    "fighting_08",
    "normal_09",
    "normal_04",
    "normal_10",
    "fairy_06",
    "fairy_07",
    "fighting_x07",
    "fighting_x06",
    "fighting_x17",
    "fighting_x10",
    "fighting_x16",
    "fighting_x11",
    "fighting_x05",
    "flying_x07",
    "flying_x04"
   ],
   "desc": "せんねん しゅぎょうを つづけた ぶじんの たましい。",
   "sprite": {
    "seed": 825044729,
    "plan": "biped",
    "size": 4,
    "image": ""
   },
   "expYield": 48
  },
  {
   "id": "m291",
   "no": 291,
   "name": "ユキミコ",
   "types": [
    "ice",
    "fairy"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 112,
    "atk": 128,
    "def": 112,
    "spd": 104
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "ice_01",
    "ice_02",
    "ice_03",
    "ice_04",
    "ice_05",
    "ice_06",
    "ice_07",
    "ice_08",
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_04",
    "fairy_05",
    "fairy_06",
    "fairy_07",
    "normal_06",
    "normal_09",
    "normal_02",
    "bug_08",
    "bug_03",
    "water_01",
    "water_07",
    "ice_x02",
    "ice_x12",
    "ice_x11",
    "ice_x04",
    "ice_x15",
    "ice_x07",
    "ice_x05",
    "fairy_x06",
    "fairy_x10",
    "fairy_x07",
    "fairy_x15",
    "fairy_x04",
    "fairy_x17",
    "fire_x11",
    "fire_x10"
   ],
   "desc": "ゆきを ふらせ ひとびとに しゅくふくを あたえる。",
   "sprite": {
    "seed": 2089142201,
    "plan": "quad",
    "size": 4,
    "image": ""
   },
   "expYield": 46
  },
  {
   "id": "m292",
   "no": 292,
   "name": "カゲボウシ",
   "types": [
    "ghost"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 101,
    "atk": 126,
    "def": 110,
    "spd": 141
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "ghost_01",
    "ghost_02",
    "ghost_03",
    "ghost_04",
    "ghost_05",
    "ghost_06",
    "ghost_07",
    "ghost_08",
    "normal_09",
    "normal_03",
    "normal_05",
    "fairy_03",
    "fairy_01",
    "fighting_01",
    "fighting_06",
    "ghost_x17",
    "ghost_x04",
    "ghost_x01",
    "ghost_x11",
    "ghost_x05",
    "ghost_x12",
    "ghost_x02",
    "ghost_x13",
    "grass_x12",
    "grass_x05"
   ],
   "desc": "かげの なかに すむ。みたものの かげを ぬすむ。",
   "sprite": {
    "seed": 1925954285,
    "plan": "floaty",
    "size": 4,
    "image": ""
   },
   "expYield": 48
  },
  {
   "id": "m293",
   "no": 293,
   "name": "ダイチノカナメ",
   "types": [
    "ground"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 100,
    "atk": 120,
    "def": 135,
    "spd": 92
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_05",
    "ground_06",
    "ground_07",
    "normal_04",
    "normal_06",
    "normal_02",
    "flying_03",
    "flying_07",
    "water_05",
    "water_04",
    "grass_06",
    "grass_04",
    "ground_x11",
    "ground_x10",
    "ground_x06",
    "ground_x03",
    "ground_x12",
    "ground_x13",
    "ground_x14",
    "electric_x01",
    "electric_x07"
   ],
   "desc": "ちかく ふかくで せかいを ささえている。",
   "sprite": {
    "seed": 1285653757,
    "plan": "biped",
    "size": 4,
    "image": ""
   },
   "expYield": 45
  },
  {
   "id": "m294",
   "no": 294,
   "name": "ソウテンオウ",
   "types": [
    "flying",
    "normal"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 120,
    "atk": 110,
    "def": 108,
    "spd": 110
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_05",
    "flying_06",
    "flying_07",
    "normal_01",
    "normal_02",
    "normal_03",
    "normal_04",
    "normal_05",
    "normal_06",
    "normal_07",
    "normal_08",
    "normal_09",
    "normal_10",
    "bug_01",
    "bug_03",
    "flying_x03",
    "flying_x08",
    "flying_x09",
    "flying_x17",
    "flying_x04",
    "flying_x12",
    "flying_x02",
    "normal_x07",
    "normal_x15",
    "normal_x04",
    "normal_x17",
    "normal_x09",
    "normal_x13",
    "normal_x03",
    "normal_x10",
    "dragon_x11",
    "dragon_x17"
   ],
   "desc": "そらの おう。そのはねは にじいろに かがやく。",
   "sprite": {
    "seed": 1770892432,
    "plan": "bird",
    "size": 4,
    "image": ""
   },
   "expYield": 45
  },
  {
   "id": "m295",
   "no": 295,
   "name": "アクノミカド",
   "types": [
    "dark",
    "psychic"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 94,
    "atk": 125,
    "def": 100,
    "spd": 132
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "dark_01",
    "dark_02",
    "dark_03",
    "dark_04",
    "dark_05",
    "dark_06",
    "dark_07",
    "dark_08",
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_05",
    "psychic_06",
    "psychic_07",
    "psychic_08",
    "normal_02",
    "normal_03",
    "normal_05",
    "fire_08",
    "fire_03",
    "dark_x04",
    "dark_x15",
    "dark_x16",
    "dark_x08",
    "dark_x12",
    "psychic_x06",
    "psychic_x13",
    "psychic_x04",
    "psychic_x05",
    "psychic_x01",
    "psychic_x14",
    "psychic_x03",
    "psychic_x12",
    "bug_x11",
    "bug_x13"
   ],
   "desc": "ひとの こころの やみから うまれた。",
   "sprite": {
    "seed": 681322990,
    "plan": "quad",
    "size": 4,
    "image": ""
   },
   "expYield": 45
  },
  {
   "id": "m296",
   "no": 296,
   "name": "ホウオウガ",
   "types": [
    "fire",
    "flying"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 92,
    "atk": 151,
    "def": 115,
    "spd": 113
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "fire_01",
    "fire_02",
    "fire_03",
    "fire_04",
    "fire_05",
    "fire_06",
    "fire_07",
    "fire_08",
    "fire_09",
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_05",
    "flying_06",
    "flying_07",
    "normal_10",
    "normal_02",
    "normal_08",
    "ghost_03",
    "ghost_05",
    "fire_x02",
    "fire_x12",
    "fire_x10",
    "fire_x03",
    "fire_x17",
    "fire_x09",
    "fire_x06",
    "flying_x10",
    "flying_x01",
    "flying_x09",
    "flying_x02",
    "flying_x05",
    "flying_x03",
    "flying_x04",
    "flying_x12",
    "fighting_x08",
    "fighting_x13"
   ],
   "desc": "もえつきても はいから よみがえる。",
   "sprite": {
    "seed": 638549609,
    "plan": "quad",
    "size": 4,
    "image": ""
   },
   "expYield": 47
  },
  {
   "id": "m297",
   "no": 297,
   "name": "ウミナリ",
   "types": [
    "water"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 131,
    "atk": 119,
    "def": 122,
    "spd": 107
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "water_01",
    "water_02",
    "water_03",
    "water_04",
    "water_05",
    "water_06",
    "water_07",
    "water_08",
    "normal_09",
    "normal_04",
    "normal_10",
    "electric_05",
    "electric_01",
    "poison_04",
    "poison_07",
    "steel_04",
    "steel_05",
    "water_x09",
    "water_x16",
    "water_x15",
    "water_x06",
    "water_x04",
    "water_x02",
    "water_x03",
    "dark_x02",
    "dark_x05"
   ],
   "desc": "しんかいの そこで うたう。そのうたは つなみを よぶ。",
   "sprite": {
    "seed": 1386938893,
    "plan": "serpent",
    "size": 4,
    "image": ""
   },
   "expYield": 48
  },
  {
   "id": "m298",
   "no": 298,
   "name": "イカズチノヨロイ",
   "types": [
    "electric",
    "steel"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 109,
    "atk": 99,
    "def": 104,
    "spd": 131
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "electric_01",
    "electric_02",
    "electric_03",
    "electric_04",
    "electric_05",
    "electric_06",
    "electric_07",
    "electric_08",
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_05",
    "steel_06",
    "steel_07",
    "normal_10",
    "normal_05",
    "normal_08",
    "ice_05",
    "ice_07",
    "flying_04",
    "flying_05",
    "electric_x09",
    "electric_x08",
    "electric_x01",
    "electric_x02",
    "electric_x10",
    "electric_x05",
    "electric_x03",
    "electric_x13",
    "steel_x08",
    "steel_x04",
    "steel_x17",
    "steel_x10",
    "steel_x03",
    "steel_x12",
    "psychic_x04",
    "psychic_x13"
   ],
   "desc": "てんの いかりを みに まとった きしん。",
   "sprite": {
    "seed": 54765346,
    "plan": "bird",
    "size": 4,
    "image": ""
   },
   "expYield": 44
  },
  {
   "id": "m299",
   "no": 299,
   "name": "ハナミコト",
   "types": [
    "grass",
    "psychic"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 113,
    "atk": 130,
    "def": 122,
    "spd": 108
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "grass_01",
    "grass_02",
    "grass_03",
    "grass_04",
    "grass_05",
    "grass_06",
    "grass_07",
    "grass_08",
    "grass_09",
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_05",
    "psychic_06",
    "psychic_07",
    "psychic_08",
    "normal_10",
    "normal_06",
    "normal_03",
    "fighting_05",
    "fighting_08",
    "grass_x01",
    "grass_x08",
    "grass_x12",
    "grass_x14",
    "grass_x03",
    "psychic_x15",
    "psychic_x13",
    "psychic_x05",
    "psychic_x09",
    "psychic_x08",
    "psychic_x04",
    "psychic_x02",
    "ground_x05",
    "ground_x12"
   ],
   "desc": "さくらの さく ころ だけ すがたを みせる。",
   "sprite": {
    "seed": 1415095513,
    "plan": "quad",
    "size": 4,
    "image": ""
   },
   "expYield": 47
  },
  {
   "id": "m300",
   "no": 300,
   "name": "ラストフェアリス",
   "types": [
    "fairy",
    "dragon"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 130,
    "atk": 110,
    "def": 118,
    "spd": 85
   },
   "evo": null,
   "stage": 1,
   "learnset": [
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_04",
    "fairy_05",
    "fairy_06",
    "fairy_07",
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_04",
    "dragon_05",
    "dragon_06",
    "dragon_07",
    "normal_02",
    "normal_04",
    "normal_05",
    "bug_01",
    "bug_03",
    "grass_01",
    "grass_03",
    "ghost_02",
    "ghost_04",
    "fairy_x13",
    "fairy_x08",
    "fairy_x17",
    "fairy_x09",
    "fairy_x16",
    "dragon_x02",
    "dragon_x16",
    "dragon_x12",
    "dragon_x14",
    "dragon_x17",
    "dragon_x06",
    "normal_x09",
    "normal_x03"
   ],
   "desc": "さいごの ようせい と よばれる まぼろしの そんざい。",
   "sprite": {
    "seed": 893192094,
    "plan": "floaty",
    "size": 4,
    "image": ""
   },
   "expYield": 44
  }
 ],
 "items": [
  {
   "id": "dice_basic",
   "name": "ホカクダイス",
   "cat": "dice",
   "price": 200,
   "desc": "野生のファイモンを捕まえるダイス。",
   "shop": true,
   "rarity": 1,
   "effect": {
    "mult": 1.0
   }
  },
  {
   "id": "dice_super",
   "name": "スーパーダイス",
   "cat": "dice",
   "price": 600,
   "desc": "ホカクダイスより捕まえやすい。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "mult": 1.5
   }
  },
  {
   "id": "dice_hyper",
   "name": "ハイパーダイス",
   "cat": "dice",
   "price": 1200,
   "desc": "とても捕まえやすい高性能ダイス。",
   "shop": true,
   "rarity": 3,
   "effect": {
    "mult": 2.0
   }
  },
  {
   "id": "dice_master",
   "name": "マスターダイス",
   "cat": "dice",
   "price": 9999,
   "desc": "かならず捕まえられる究極のダイス。",
   "shop": false,
   "rarity": 5,
   "effect": {
    "mult": 999
   }
  },
  {
   "id": "dice_nature",
   "name": "ネイチャーダイス",
   "cat": "dice",
   "price": 500,
   "desc": "くさ・むし・ひこうタイプが とても捕まえやすい。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "mult": 1.0,
    "types": [
     "grass",
     "bug",
     "flying"
    ],
    "typeMult": 3.5
   }
  },
  {
   "id": "dice_marine",
   "name": "マリンダイス",
   "cat": "dice",
   "price": 500,
   "desc": "みず・こおりタイプが とても捕まえやすい。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "mult": 1.0,
    "types": [
     "water",
     "ice"
    ],
    "typeMult": 3.5
   }
  },
  {
   "id": "dice_night",
   "name": "ナイトダイス",
   "cat": "dice",
   "price": 500,
   "desc": "ゴースト・あく・エスパーが とても捕まえやすい。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "mult": 1.0,
    "types": [
     "ghost",
     "dark",
     "psychic"
    ],
    "typeMult": 3.5
   }
  },
  {
   "id": "dice_stone",
   "name": "ストーンダイス",
   "cat": "dice",
   "price": 500,
   "desc": "いわ・じめん・はがねが とても捕まえやすい。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "mult": 1.0,
    "types": [
     "rock",
     "ground",
     "steel"
    ],
    "typeMult": 3.5
   }
  },
  {
   "id": "dice_heat",
   "name": "ヒートダイス",
   "cat": "dice",
   "price": 500,
   "desc": "ほのお・でんき・かくとうが とても捕まえやすい。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "mult": 1.0,
    "types": [
     "fire",
     "electric",
     "fighting"
    ],
    "typeMult": 3.5
   }
  },
  {
   "id": "dice_dream",
   "name": "ドリームダイス",
   "cat": "dice",
   "price": 500,
   "desc": "ノーマル・フェアリー・ドラゴン・どくが とても捕まえやすい。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "mult": 1.0,
    "types": [
     "normal",
     "fairy",
     "dragon",
     "poison"
    ],
    "typeMult": 3.0
   }
  },
  {
   "id": "dice_quick",
   "name": "クイックダイス",
   "cat": "dice",
   "price": 700,
   "desc": "戦闘の1ターン目に使うと とても捕まえやすい。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "mult": 1.0,
    "quickMult": 4.0
   }
  },
  {
   "id": "dice_pinch",
   "name": "ピンチダイス",
   "cat": "dice",
   "price": 700,
   "desc": "相手のHPが25%以下だと とても捕まえやすい。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "mult": 1.0,
    "pinchMult": 3.0
   }
  },
  {
   "id": "dice_grow",
   "name": "グロウダイス",
   "cat": "dice",
   "price": 1000,
   "desc": "捕まえたファイモンのレベルが3上がる。",
   "shop": true,
   "rarity": 3,
   "effect": {
    "mult": 1.2,
    "levelUp": 3
   }
  },
  {
   "id": "dice_heal",
   "name": "ヒールダイス",
   "cat": "dice",
   "price": 450,
   "desc": "捕まえたファイモンが全回復する。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "mult": 1.1,
    "heal": true
   }
  },
  {
   "id": "dice_rare",
   "name": "レアダイス",
   "cat": "dice",
   "price": 1500,
   "desc": "めずらしい(レアリティ4以上)ファイモンが捕まえやすい。",
   "shop": true,
   "rarity": 3,
   "effect": {
    "mult": 1.0,
    "rareMult": 3.0
   }
  },
  {
   "id": "potion",
   "name": "きずぐすり",
   "cat": "heal",
   "price": 150,
   "desc": "HPを30%回復する。",
   "shop": true,
   "rarity": 1,
   "effect": {
    "pct": 0.3
   }
  },
  {
   "id": "potion2",
   "name": "いいきずぐすり",
   "cat": "heal",
   "price": 400,
   "desc": "HPを60%回復する。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "pct": 0.6
   }
  },
  {
   "id": "potion3",
   "name": "すごいきずぐすり",
   "cat": "heal",
   "price": 900,
   "desc": "HPを全回復する。",
   "shop": true,
   "rarity": 3,
   "effect": {
    "pct": 1.0
   }
  },
  {
   "id": "potion_all",
   "name": "みんなのくすり",
   "cat": "heal",
   "price": 800,
   "desc": "味方全員のHPを40%回復する。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "pct": 0.4,
    "all": true
   }
  },
  {
   "id": "revive",
   "name": "げんきのかけら",
   "cat": "heal",
   "price": 700,
   "desc": "ひんしのファイモンをHP50%で復活させる。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "revive": 0.5
   }
  },
  {
   "id": "revive2",
   "name": "げんきのかたまり",
   "cat": "heal",
   "price": 2000,
   "desc": "ひんしのファイモンをHP全快で復活させる。",
   "shop": false,
   "rarity": 4,
   "effect": {
    "revive": 1.0
   }
  },
  {
   "id": "antidote",
   "name": "どくけし",
   "cat": "status",
   "price": 100,
   "desc": "どく状態を治す。",
   "shop": true,
   "rarity": 1,
   "effect": {
    "cure": [
     "poison"
    ]
   }
  },
  {
   "id": "burnheal",
   "name": "やけどなおし",
   "cat": "status",
   "price": 100,
   "desc": "やけど状態を治す。",
   "shop": true,
   "rarity": 1,
   "effect": {
    "cure": [
     "burn"
    ]
   }
  },
  {
   "id": "paraheal",
   "name": "まひなおし",
   "cat": "status",
   "price": 100,
   "desc": "まひ状態を治す。",
   "shop": true,
   "rarity": 1,
   "effect": {
    "cure": [
     "paralyze"
    ]
   }
  },
  {
   "id": "fullheal",
   "name": "なんでもなおし",
   "cat": "status",
   "price": 400,
   "desc": "すべての状態異常と能力ダウンを治す。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "cure": [
     "poison",
     "burn",
     "paralyze",
     "sleep",
     "freeze"
    ],
    "clearDebuff": true
   }
  },
  {
   "id": "xatk",
   "name": "プラスパワー",
   "cat": "battle",
   "price": 350,
   "desc": "戦闘中、味方全員のこうげきを1段階上げる。",
   "shop": true,
   "rarity": 1,
   "effect": {
    "stats": {
     "atk": 1
    }
   }
  },
  {
   "id": "xdef",
   "name": "ディフェンダー",
   "cat": "battle",
   "price": 350,
   "desc": "戦闘中、味方全員のぼうぎょを1段階上げる。",
   "shop": true,
   "rarity": 1,
   "effect": {
    "stats": {
     "def": 1
    }
   }
  },
  {
   "id": "xspd",
   "name": "スピーダー",
   "cat": "battle",
   "price": 350,
   "desc": "戦闘中、味方全員のすばやさを1段階上げる。",
   "shop": true,
   "rarity": 1,
   "effect": {
    "stats": {
     "spd": 1
    }
   }
  },
  {
   "id": "xall",
   "name": "ぜんぶアップ",
   "cat": "battle",
   "price": 1200,
   "desc": "戦闘中、味方全員の全能力を1段階上げる。",
   "shop": true,
   "rarity": 3,
   "effect": {
    "stats": {
     "atk": 1,
     "def": 1,
     "spd": 1
    }
   }
  },
  {
   "id": "dice_fix",
   "name": "きめうちダイス",
   "cat": "battle",
   "price": 800,
   "desc": "このターンのサイコロの目を好きに決められる。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "chooseDice": true
   }
  },
  {
   "id": "dice_re",
   "name": "ふりなおしダイス",
   "cat": "battle",
   "price": 300,
   "desc": "このターン、サイコロを振り直せるようになる。",
   "shop": true,
   "rarity": 1,
   "effect": {
    "reroll": true
   }
  },
  {
   "id": "candy",
   "name": "ふしぎなアメ",
   "cat": "special",
   "price": 1200,
   "desc": "ファイモン1体のレベルを1上げる。",
   "shop": true,
   "rarity": 3,
   "effect": {
    "levelUp": 1
   }
  },
  {
   "id": "tm",
   "name": "わざのひでんしょ",
   "cat": "special",
   "price": 700,
   "desc": "ファイモン1体が新しいわざを覚えるチャンス。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "learnMove": true
   }
  },
  {
   "id": "erase",
   "name": "ミスけしゴム",
   "cat": "special",
   "price": 900,
   "desc": "わざスロットの「ミス」を1つ消して新しいわざにする。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "eraseMiss": true
   }
  },
  {
   "id": "h_atk",
   "name": "パワーバンド",
   "cat": "held",
   "price": 600,
   "desc": "持たせると こうげきが1.15倍。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "statMult": {
     "atk": 1.15
    }
   }
  },
  {
   "id": "h_def",
   "name": "ガードベスト",
   "cat": "held",
   "price": 600,
   "desc": "持たせると ぼうぎょが1.15倍。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "statMult": {
     "def": 1.15
    }
   }
  },
  {
   "id": "h_spd",
   "name": "かるいはね",
   "cat": "held",
   "price": 600,
   "desc": "持たせると すばやさが1.2倍。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "statMult": {
     "spd": 1.2
    }
   }
  },
  {
   "id": "h_hp",
   "name": "たいりょくのハチマキ",
   "cat": "held",
   "price": 600,
   "desc": "持たせると たいりょくが1.15倍。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "statMult": {
     "hp": 1.15
    }
   }
  },
  {
   "id": "h_lefto",
   "name": "もりのリンゴ",
   "cat": "held",
   "price": 900,
   "desc": "毎ターンHPが少しずつ(1/16)回復する。",
   "shop": true,
   "rarity": 3,
   "effect": {
    "turnHeal": 0.0625
   }
  },
  {
   "id": "h_sash",
   "name": "がんばりハチマキ",
   "cat": "held",
   "price": 900,
   "desc": "HP満タンから倒れるダメージを受けても1度だけ耐える。",
   "shop": true,
   "rarity": 3,
   "effect": {
    "sash": true
   }
  },
  {
   "id": "h_exp",
   "name": "しあわせのすず",
   "cat": "held",
   "price": 800,
   "desc": "持たせると もらえる経験値が1.3倍。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "expMult": 1.3
   }
  },
  {
   "id": "h_coin",
   "name": "きんのコイン",
   "cat": "held",
   "price": 800,
   "desc": "持たせて戦うと もらえるお金が1.5倍。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "moneyMult": 1.5
   }
  },
  {
   "id": "h_miss",
   "name": "ミスよけのおまもり",
   "cat": "held",
   "price": 1000,
   "desc": "「ミス」が出たとき50%で別のわざを出す。",
   "shop": true,
   "rarity": 3,
   "effect": {
    "missDodge": 0.5
   }
  },
  {
   "id": "h_crit",
   "name": "するどいキバ",
   "cat": "held",
   "price": 700,
   "desc": "急所に当たりやすくなる。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "critUp": 2
   }
  },
  {
   "id": "h_power",
   "name": "ちからのツノ",
   "cat": "held",
   "price": 1400,
   "desc": "持たせると わざの威力が1.2倍。ただし反動で毎ターン1/16ダメージ。",
   "shop": true,
   "rarity": 4,
   "effect": {
    "allPower": 1.2,
    "selfDmg": 0.0625
   }
  },
  {
   "id": "gem_normal",
   "name": "ふつうのしずく",
   "cat": "held",
   "price": 500,
   "desc": "持たせると ノーマルタイプのわざの威力が1.25倍。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "typePower": {
     "type": "normal",
     "mult": 1.25
    }
   }
  },
  {
   "id": "gem_fire",
   "name": "ほのおのしずく",
   "cat": "held",
   "price": 500,
   "desc": "持たせると ほのおタイプのわざの威力が1.25倍。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "typePower": {
     "type": "fire",
     "mult": 1.25
    }
   }
  },
  {
   "id": "gem_water",
   "name": "みずのしずく",
   "cat": "held",
   "price": 500,
   "desc": "持たせると みずタイプのわざの威力が1.25倍。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "typePower": {
     "type": "water",
     "mult": 1.25
    }
   }
  },
  {
   "id": "gem_grass",
   "name": "くさのしずく",
   "cat": "held",
   "price": 500,
   "desc": "持たせると くさタイプのわざの威力が1.25倍。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "typePower": {
     "type": "grass",
     "mult": 1.25
    }
   }
  },
  {
   "id": "gem_electric",
   "name": "でんきのしずく",
   "cat": "held",
   "price": 500,
   "desc": "持たせると でんきタイプのわざの威力が1.25倍。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "typePower": {
     "type": "electric",
     "mult": 1.25
    }
   }
  },
  {
   "id": "gem_ice",
   "name": "こおりのしずく",
   "cat": "held",
   "price": 500,
   "desc": "持たせると こおりタイプのわざの威力が1.25倍。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "typePower": {
     "type": "ice",
     "mult": 1.25
    }
   }
  },
  {
   "id": "gem_fighting",
   "name": "かくとうのしずく",
   "cat": "held",
   "price": 500,
   "desc": "持たせると かくとうタイプのわざの威力が1.25倍。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "typePower": {
     "type": "fighting",
     "mult": 1.25
    }
   }
  },
  {
   "id": "gem_poison",
   "name": "どくのしずく",
   "cat": "held",
   "price": 500,
   "desc": "持たせると どくタイプのわざの威力が1.25倍。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "typePower": {
     "type": "poison",
     "mult": 1.25
    }
   }
  },
  {
   "id": "gem_ground",
   "name": "じめんのしずく",
   "cat": "held",
   "price": 500,
   "desc": "持たせると じめんタイプのわざの威力が1.25倍。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "typePower": {
     "type": "ground",
     "mult": 1.25
    }
   }
  },
  {
   "id": "gem_flying",
   "name": "ひこうのしずく",
   "cat": "held",
   "price": 500,
   "desc": "持たせると ひこうタイプのわざの威力が1.25倍。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "typePower": {
     "type": "flying",
     "mult": 1.25
    }
   }
  },
  {
   "id": "gem_psychic",
   "name": "エスパーのしずく",
   "cat": "held",
   "price": 500,
   "desc": "持たせると エスパータイプのわざの威力が1.25倍。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "typePower": {
     "type": "psychic",
     "mult": 1.25
    }
   }
  },
  {
   "id": "gem_bug",
   "name": "むしのしずく",
   "cat": "held",
   "price": 500,
   "desc": "持たせると むしタイプのわざの威力が1.25倍。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "typePower": {
     "type": "bug",
     "mult": 1.25
    }
   }
  },
  {
   "id": "gem_rock",
   "name": "いわのしずく",
   "cat": "held",
   "price": 500,
   "desc": "持たせると いわタイプのわざの威力が1.25倍。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "typePower": {
     "type": "rock",
     "mult": 1.25
    }
   }
  },
  {
   "id": "gem_ghost",
   "name": "ゴーストのしずく",
   "cat": "held",
   "price": 500,
   "desc": "持たせると ゴーストタイプのわざの威力が1.25倍。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "typePower": {
     "type": "ghost",
     "mult": 1.25
    }
   }
  },
  {
   "id": "gem_dragon",
   "name": "ドラゴンのしずく",
   "cat": "held",
   "price": 500,
   "desc": "持たせると ドラゴンタイプのわざの威力が1.25倍。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "typePower": {
     "type": "dragon",
     "mult": 1.25
    }
   }
  },
  {
   "id": "gem_dark",
   "name": "あくのしずく",
   "cat": "held",
   "price": 500,
   "desc": "持たせると あくタイプのわざの威力が1.25倍。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "typePower": {
     "type": "dark",
     "mult": 1.25
    }
   }
  },
  {
   "id": "gem_steel",
   "name": "はがねのしずく",
   "cat": "held",
   "price": 500,
   "desc": "持たせると はがねタイプのわざの威力が1.25倍。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "typePower": {
     "type": "steel",
     "mult": 1.25
    }
   }
  },
  {
   "id": "gem_fairy",
   "name": "フェアリーのしずく",
   "cat": "held",
   "price": 500,
   "desc": "持たせると フェアリータイプのわざの威力が1.25倍。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "typePower": {
     "type": "fairy",
     "mult": 1.25
    }
   }
  }
 ],
 "heroes": [
  {
   "id": "hero_normal",
   "name": "ユウキ",
   "type": "normal",
   "gender": "m",
   "ability": {
    "name": "まんべんなく",
    "desc": "ノーマルタイプのわざの威力1.2倍。ショップの値段が20%やすくなる。",
    "effects": [
     {
      "k": "typePower",
      "type": "normal",
      "mult": 1.2
     },
     {
      "k": "shopDiscount",
      "pct": 0.2
     }
    ]
   },
   "portrait": {
    "seed": 1700012614,
    "image": ""
   }
  },
  {
   "id": "hero_fire",
   "name": "アカネ",
   "type": "fire",
   "gender": "f",
   "ability": {
    "name": "ねっけつ",
    "desc": "ほのおタイプのわざの威力1.2倍。戦闘開始時、味方のこうげきが1段階上がる。",
    "effects": [
     {
      "k": "typePower",
      "type": "fire",
      "mult": 1.2
     },
     {
      "k": "startStage",
      "stat": "atk",
      "n": 1
     }
    ]
   },
   "portrait": {
    "seed": 1588407545,
    "image": ""
   }
  },
  {
   "id": "hero_water",
   "name": "ミナト",
   "type": "water",
   "gender": "m",
   "ability": {
    "name": "うるおいボディ",
    "desc": "みずタイプのわざの威力1.2倍。戦闘のあと味方のHPが15%回復する。",
    "effects": [
     {
      "k": "typePower",
      "type": "water",
      "mult": 1.2
     },
     {
      "k": "afterBattleHeal",
      "pct": 0.15
     }
    ]
   },
   "portrait": {
    "seed": 158860992,
    "image": ""
   }
  },
  {
   "id": "hero_grass",
   "name": "ハル",
   "type": "grass",
   "gender": "f",
   "ability": {
    "name": "こうごうせい",
    "desc": "くさタイプのわざの威力1.2倍。毎ターン終了時、味方のHPが5%回復する。",
    "effects": [
     {
      "k": "typePower",
      "type": "grass",
      "mult": 1.2
     },
     {
      "k": "turnHeal",
      "pct": 0.05
     }
    ]
   },
   "portrait": {
    "seed": 327837598,
    "image": ""
   }
  },
  {
   "id": "hero_electric",
   "name": "ライカ",
   "type": "electric",
   "gender": "f",
   "ability": {
    "name": "じんそく",
    "desc": "でんきタイプのわざの威力1.2倍。戦闘開始時、味方のすばやさが1段階上がる。",
    "effects": [
     {
      "k": "typePower",
      "type": "electric",
      "mult": 1.2
     },
     {
      "k": "startStage",
      "stat": "spd",
      "n": 1
     }
    ]
   },
   "portrait": {
    "seed": 50756346,
    "image": ""
   }
  },
  {
   "id": "hero_ice",
   "name": "シロウ",
   "type": "ice",
   "gender": "m",
   "ability": {
    "name": "こごえるいき",
    "desc": "こおりタイプのわざの威力1.2倍。戦闘開始時、相手のすばやさが1段階下がる。",
    "effects": [
     {
      "k": "typePower",
      "type": "ice",
      "mult": 1.2
     },
     {
      "k": "enemyStartStage",
      "stat": "spd",
      "n": -1
     }
    ]
   },
   "portrait": {
    "seed": 534764037,
    "image": ""
   }
  },
  {
   "id": "hero_fighting",
   "name": "ゴウ",
   "type": "fighting",
   "gender": "m",
   "ability": {
    "name": "かんせい",
    "desc": "かくとうタイプのわざの威力1.2倍。味方のわざが急所に当たりやすい。",
    "effects": [
     {
      "k": "typePower",
      "type": "fighting",
      "mult": 1.2
     },
     {
      "k": "critUp",
      "n": 2
     }
    ]
   },
   "portrait": {
    "seed": 2120051355,
    "image": ""
   }
  },
  {
   "id": "hero_poison",
   "name": "シオン",
   "type": "poison",
   "gender": "f",
   "ability": {
    "name": "どくのて",
    "desc": "どくタイプのわざの威力1.2倍。味方の攻撃が12%で相手をどくにする。",
    "effects": [
     {
      "k": "typePower",
      "type": "poison",
      "mult": 1.2
     },
     {
      "k": "inflictOnHit",
      "status": "poison",
      "chance": 0.12
     }
    ]
   },
   "portrait": {
    "seed": 1472033998,
    "image": ""
   }
  },
  {
   "id": "hero_ground",
   "name": "ダイチ",
   "type": "ground",
   "gender": "m",
   "ability": {
    "name": "だいちのまもり",
    "desc": "じめんタイプのわざの威力1.2倍。戦闘開始時、味方のぼうぎょが1段階上がる。",
    "effects": [
     {
      "k": "typePower",
      "type": "ground",
      "mult": 1.2
     },
     {
      "k": "startStage",
      "stat": "def",
      "n": 1
     }
    ]
   },
   "portrait": {
    "seed": 1014338978,
    "image": ""
   }
  },
  {
   "id": "hero_flying",
   "name": "ソラ",
   "type": "flying",
   "gender": "f",
   "ability": {
    "name": "かざよみ",
    "desc": "ひこうタイプのわざの威力1.2倍。1回の戦闘で1度、サイコロを振り直せる。",
    "effects": [
     {
      "k": "typePower",
      "type": "flying",
      "mult": 1.2
     },
     {
      "k": "reroll",
      "n": 1
     }
    ]
   },
   "portrait": {
    "seed": 297981199,
    "image": ""
   }
  },
  {
   "id": "hero_psychic",
   "name": "ミコ",
   "type": "psychic",
   "gender": "f",
   "ability": {
    "name": "よちむ",
    "desc": "エスパータイプのわざの威力1.2倍。1回の戦闘で1度、サイコロの目を自由に選べる。",
    "effects": [
     {
      "k": "typePower",
      "type": "psychic",
      "mult": 1.2
     },
     {
      "k": "chooseDice",
      "n": 1
     }
    ]
   },
   "portrait": {
    "seed": 937366812,
    "image": ""
   }
  },
  {
   "id": "hero_bug",
   "name": "コウタ",
   "type": "bug",
   "gender": "m",
   "ability": {
    "name": "むしとりめいじん",
    "desc": "むしタイプのわざの威力1.2倍。ファイモンを捕まえやすい(1.35倍)。",
    "effects": [
     {
      "k": "typePower",
      "type": "bug",
      "mult": 1.2
     },
     {
      "k": "catchMult",
      "mult": 1.35
     }
    ]
   },
   "portrait": {
    "seed": 1988214557,
    "image": ""
   }
  },
  {
   "id": "hero_rock",
   "name": "ガンテツ",
   "type": "rock",
   "gender": "m",
   "ability": {
    "name": "がんじょう",
    "desc": "いわタイプのわざの威力1.2倍。味方の受けるダメージが12%へる。",
    "effects": [
     {
      "k": "typePower",
      "type": "rock",
      "mult": 1.2
     },
     {
      "k": "damageTaken",
      "mult": 0.88
     }
    ]
   },
   "portrait": {
    "seed": 1654373784,
    "image": ""
   }
  },
  {
   "id": "hero_ghost",
   "name": "レイ",
   "type": "ghost",
   "gender": "f",
   "ability": {
    "name": "ふしぎなちから",
    "desc": "ゴーストタイプのわざの威力1.2倍。味方が倒れるダメージを受けても30%でHP1で耐える。",
    "effects": [
     {
      "k": "typePower",
      "type": "ghost",
      "mult": 1.2
     },
     {
      "k": "endure",
      "chance": 0.3
     }
    ]
   },
   "portrait": {
    "seed": 940320595,
    "image": ""
   }
  },
  {
   "id": "hero_dragon",
   "name": "リュウジ",
   "type": "dragon",
   "gender": "m",
   "ability": {
    "name": "りゅうのちすじ",
    "desc": "ドラゴンタイプのわざの威力1.2倍。もらえる経験値が1.2倍。",
    "effects": [
     {
      "k": "typePower",
      "type": "dragon",
      "mult": 1.2
     },
     {
      "k": "expMult",
      "mult": 1.2
     }
    ]
   },
   "portrait": {
    "seed": 980599916,
    "image": ""
   }
  },
  {
   "id": "hero_dark",
   "name": "クロエ",
   "type": "dark",
   "gender": "f",
   "ability": {
    "name": "ぬけめなさ",
    "desc": "あくタイプのわざの威力1.2倍。もらえるお金が1.35倍。",
    "effects": [
     {
      "k": "typePower",
      "type": "dark",
      "mult": 1.2
     },
     {
      "k": "moneyMult",
      "mult": 1.35
     }
    ]
   },
   "portrait": {
    "seed": 7329876,
    "image": ""
   }
  },
  {
   "id": "hero_steel",
   "name": "テツヤ",
   "type": "steel",
   "gender": "m",
   "ability": {
    "name": "てっぺき",
    "desc": "はがねタイプのわざの威力1.2倍。味方は どく・やけど にならない。",
    "effects": [
     {
      "k": "typePower",
      "type": "steel",
      "mult": 1.2
     },
     {
      "k": "statusImmune",
      "statuses": [
       "poison",
       "burn"
      ]
     }
    ]
   },
   "portrait": {
    "seed": 1847689702,
    "image": ""
   }
  },
  {
   "id": "hero_fairy",
   "name": "ユメ",
   "type": "fairy",
   "gender": "f",
   "ability": {
    "name": "いやしのこころ",
    "desc": "フェアリータイプのわざの威力1.2倍。回復アイテムの効果が1.5倍。",
    "effects": [
     {
      "k": "typePower",
      "type": "fairy",
      "mult": 1.2
     },
     {
      "k": "healItemMult",
      "mult": 1.5
     }
    ]
   },
   "portrait": {
    "seed": 655592023,
    "image": ""
   }
  }
 ],
 "gymLeaders": [
  {
   "id": "gym_normal",
   "name": "ツネオ",
   "title": "ノーマルジムリーダー",
   "type": "normal",
   "gender": "m",
   "ability": {
    "name": "ぜんりょく",
    "desc": "ノーマルわざの威力1.15倍。味方のわざの威力が1.1倍。",
    "effects": [
     {
      "k": "typePower",
      "type": "normal",
      "mult": 1.15
     },
     {
      "k": "allPower",
      "mult": 1.1
     }
    ]
   },
   "team": [
    "m068",
    "m013",
    "m012"
   ],
   "intro": "ふつうが いちばん つよいって ことを おしえてあげよう！",
   "lose": "まいった！ きみの ふつうは とくべつだったね。",
   "portrait": {
    "seed": 1703776484,
    "image": ""
   }
  },
  {
   "id": "gym_fire",
   "name": "カグラ",
   "title": "ほのおジムリーダー",
   "type": "fire",
   "gender": "f",
   "ability": {
    "name": "もえあがる",
    "desc": "ほのおわざの威力1.15倍。戦闘開始時、こうげき+1。",
    "effects": [
     {
      "k": "typePower",
      "type": "fire",
      "mult": 1.15
     },
     {
      "k": "startStage",
      "stat": "atk",
      "n": 1
     }
    ]
   },
   "team": [
    "m028",
    "m030",
    "m018"
   ],
   "intro": "あたしの ほのおで まるこげに してあげる！",
   "lose": "あっつい バトルだったわ… みとめてあげる！",
   "portrait": {
    "seed": 1239755615,
    "image": ""
   }
  },
  {
   "id": "gym_water",
   "name": "ナギサ",
   "title": "みずジムリーダー",
   "type": "water",
   "gender": "f",
   "ability": {
    "name": "みずのころも",
    "desc": "みずわざの威力1.15倍。毎ターンHPが4%回復。",
    "effects": [
     {
      "k": "typePower",
      "type": "water",
      "mult": 1.15
     },
     {
      "k": "turnHeal",
      "pct": 0.04
     }
    ]
   },
   "team": [
    "m033",
    "m192",
    "m038"
   ],
   "intro": "しずかな うみほど おそろしいのよ。",
   "lose": "なみに のまれたのは わたしの ほうだったのね。",
   "portrait": {
    "seed": 199589727,
    "image": ""
   }
  },
  {
   "id": "gym_grass",
   "name": "モリヒコ",
   "title": "くさジムリーダー",
   "type": "grass",
   "gender": "m",
   "ability": {
    "name": "しんりょく",
    "desc": "くさわざの威力1.15倍。毎ターンHPが5%回復。",
    "effects": [
     {
      "k": "typePower",
      "type": "grass",
      "mult": 1.15
     },
     {
      "k": "turnHeal",
      "pct": 0.05
     }
    ]
   },
   "team": [
    "m048",
    "m058",
    "m055"
   ],
   "intro": "もりの ちからを あなどるでないぞ。",
   "lose": "ほっほっ… わかい めが よく そだっておる。",
   "portrait": {
    "seed": 455021164,
    "image": ""
   }
  },
  {
   "id": "gym_electric",
   "name": "ビリコ",
   "title": "でんきジムリーダー",
   "type": "electric",
   "gender": "f",
   "ability": {
    "name": "でんこうせっか",
    "desc": "でんきわざの威力1.15倍。つねに先攻をとる。",
    "effects": [
     {
      "k": "typePower",
      "type": "electric",
      "mult": 1.15
     },
     {
      "k": "firstStrike"
     }
    ]
   },
   "team": [
    "m070",
    "m253",
    "m075"
   ],
   "intro": "シビれる バトルに しようぜ！",
   "lose": "くぅ〜っ！ さいこうに シビれた！",
   "portrait": {
    "seed": 942443896,
    "image": ""
   }
  },
  {
   "id": "gym_ice",
   "name": "ユキナ",
   "title": "こおりジムリーダー",
   "type": "ice",
   "gender": "f",
   "ability": {
    "name": "ひょうけつ",
    "desc": "こおりわざの威力1.15倍。相手のすばやさ-1で開始。",
    "effects": [
     {
      "k": "typePower",
      "type": "ice",
      "mult": 1.15
     },
     {
      "k": "enemyStartStage",
      "stat": "spd",
      "n": -1
     }
    ]
   },
   "team": [
    "m083",
    "m081",
    "m040"
   ],
   "intro": "こおりの ように つめたく いかせてもらうわ。",
   "lose": "わたしの こころまで とかされるなんて…",
   "portrait": {
    "seed": 2111544086,
    "image": ""
   }
  },
  {
   "id": "gym_fighting",
   "name": "タケル",
   "title": "かくとうジムリーダー",
   "type": "fighting",
   "gender": "m",
   "ability": {
    "name": "かんせい",
    "desc": "かくとうわざの威力1.15倍。急所に当たりやすい。",
    "effects": [
     {
      "k": "typePower",
      "type": "fighting",
      "mult": 1.15
     },
     {
      "k": "critUp",
      "n": 2
     }
    ]
   },
   "team": [
    "m021",
    "m096",
    "m102"
   ],
   "intro": "おす！ ちからと ちからの ぶつかりあいだ！",
   "lose": "おす… きみの きあい、ほんものだ！",
   "portrait": {
    "seed": 1775623473,
    "image": ""
   }
  },
  {
   "id": "gym_poison",
   "name": "ムラサキ",
   "title": "どくジムリーダー",
   "type": "poison",
   "gender": "f",
   "ability": {
    "name": "どくのて",
    "desc": "どくわざの威力1.15倍。攻撃が15%で相手をどくにする。",
    "effects": [
     {
      "k": "typePower",
      "type": "poison",
      "mult": 1.15
     },
     {
      "k": "inflictOnHit",
      "status": "poison",
      "chance": 0.15
     }
    ]
   },
   "team": [
    "m120",
    "m113",
    "m210"
   ],
   "intro": "じわじわと くるしめて あげるわ。",
   "lose": "どくが まわったのは わたしの ほうね…",
   "portrait": {
    "seed": 447155808,
    "image": ""
   }
  },
  {
   "id": "gym_ground",
   "name": "ガンジ",
   "title": "じめんジムリーダー",
   "type": "ground",
   "gender": "m",
   "ability": {
    "name": "だいちのまもり",
    "desc": "じめんわざの威力1.15倍。ぼうぎょ+1で開始。",
    "effects": [
     {
      "k": "typePower",
      "type": "ground",
      "mult": 1.15
     },
     {
      "k": "startStage",
      "stat": "def",
      "n": 1
     }
    ]
   },
   "team": [
    "m018",
    "m130",
    "m033"
   ],
   "intro": "だいちの ように どっしりと うけとめてやる！",
   "lose": "じひびきが するほどの つよさだ！",
   "portrait": {
    "seed": 1178390386,
    "image": ""
   }
  },
  {
   "id": "gym_flying",
   "name": "ツバサ",
   "title": "ひこうジムリーダー",
   "type": "flying",
   "gender": "m",
   "ability": {
    "name": "おいかぜ",
    "desc": "ひこうわざの威力1.15倍。すばやさ+1で開始。",
    "effects": [
     {
      "k": "typePower",
      "type": "flying",
      "mult": 1.15
     },
     {
      "k": "startStage",
      "stat": "spd",
      "n": 1
     }
    ]
   },
   "team": [
    "m162",
    "m090",
    "m149"
   ],
   "intro": "おおぞらの したで いざ しょうぶ！",
   "lose": "きみは もっと たかく とべる！",
   "portrait": {
    "seed": 2097835744,
    "image": ""
   }
  },
  {
   "id": "gym_psychic",
   "name": "サヨ",
   "title": "エスパージムリーダー",
   "type": "psychic",
   "gender": "f",
   "ability": {
    "name": "プレッシャー",
    "desc": "エスパーわざの威力1.15倍。相手のこうげき-1で開始。",
    "effects": [
     {
      "k": "typePower",
      "type": "psychic",
      "mult": 1.15
     },
     {
      "k": "enemyStartStage",
      "stat": "atk",
      "n": -1
     }
    ]
   },
   "team": [
    "m102",
    "m087",
    "m258"
   ],
   "intro": "あなたの まけは もう みえているわ。",
   "lose": "みらいが… かわった…？",
   "portrait": {
    "seed": 1987006988,
    "image": ""
   }
  },
  {
   "id": "gym_bug",
   "name": "ハチロウ",
   "title": "むしジムリーダー",
   "type": "bug",
   "gender": "m",
   "ability": {
    "name": "むれのちから",
    "desc": "むしわざの威力1.15倍。「ミス」が出ても50%で別のわざを出す。",
    "effects": [
     {
      "k": "typePower",
      "type": "bug",
      "mult": 1.15
     },
     {
      "k": "missReroll",
      "chance": 0.5
     }
    ]
   },
   "team": [
    "m171",
    "m173",
    "m179"
   ],
   "intro": "むしは ちいさいけど すごいんだぞ！",
   "lose": "むしの ように ねばりづよいね、きみ！",
   "portrait": {
    "seed": 1846572123,
    "image": ""
   }
  },
  {
   "id": "gym_rock",
   "name": "イワオ",
   "title": "いわジムリーダー",
   "type": "rock",
   "gender": "m",
   "ability": {
    "name": "がんじょう",
    "desc": "いわわざの威力1.15倍。受けるダメージが15%へる。",
    "effects": [
     {
      "k": "typePower",
      "type": "rock",
      "mult": 1.15
     },
     {
      "k": "damageTaken",
      "mult": 0.85
     }
    ]
   },
   "team": [
    "m193",
    "m171",
    "m243"
   ],
   "intro": "おれの いわの かべは くずせんぞ！",
   "lose": "がははっ！ いわを くだくとはな！",
   "portrait": {
    "seed": 1097805089,
    "image": ""
   }
  },
  {
   "id": "gym_ghost",
   "name": "トバリ",
   "title": "ゴーストジムリーダー",
   "type": "ghost",
   "gender": "f",
   "ability": {
    "name": "ふしぎなちから",
    "desc": "ゴーストわざの威力1.15倍。倒れるダメージを30%でHP1で耐える。",
    "effects": [
     {
      "k": "typePower",
      "type": "ghost",
      "mult": 1.15
     },
     {
      "k": "endure",
      "chance": 0.3
     }
    ]
   },
   "team": [
    "m163",
    "m207",
    "m208"
   ],
   "intro": "うふふ… いっしょに あそびましょ…",
   "lose": "あら… つれていかれるのは わたしね…",
   "portrait": {
    "seed": 1838971344,
    "image": ""
   }
  },
  {
   "id": "gym_dragon",
   "name": "リンドウ",
   "title": "ドラゴンジムリーダー",
   "type": "dragon",
   "gender": "m",
   "ability": {
    "name": "りゅうのいげん",
    "desc": "ドラゴンわざの威力1.15倍。わざの威力が1.1倍。",
    "effects": [
     {
      "k": "typePower",
      "type": "dragon",
      "mult": 1.15
     },
     {
      "k": "allPower",
      "mult": 1.1
     }
    ]
   },
   "team": [
    "m223",
    "m224",
    "m023"
   ],
   "intro": "りゅうの いかりに ふれる かくごは あるか。",
   "lose": "りゅうが きみを みとめたようだ。",
   "portrait": {
    "seed": 695810118,
    "image": ""
   }
  },
  {
   "id": "gym_dark",
   "name": "ジャッカル",
   "title": "あくジムリーダー",
   "type": "dark",
   "gender": "m",
   "ability": {
    "name": "ふいうちのこころえ",
    "desc": "あくわざの威力1.15倍。急所に当たりやすい。",
    "effects": [
     {
      "k": "typePower",
      "type": "dark",
      "mult": 1.15
     },
     {
      "k": "critUp",
      "n": 2
     }
    ]
   },
   "team": [
    "m239",
    "m233",
    "m228"
   ],
   "intro": "ルールなんて しったこっちゃ ねえ！",
   "lose": "ちっ… やるじゃねえか。",
   "portrait": {
    "seed": 199798427,
    "image": ""
   }
  },
  {
   "id": "gym_steel",
   "name": "カナエ",
   "title": "はがねジムリーダー",
   "type": "steel",
   "gender": "f",
   "ability": {
    "name": "はがねのからだ",
    "desc": "はがねわざの威力1.15倍。状態異常にならず、受けるダメージ10%減。",
    "effects": [
     {
      "k": "typePower",
      "type": "steel",
      "mult": 1.15
     },
     {
      "k": "statusImmune",
      "statuses": [
       "poison",
       "burn",
       "paralyze",
       "sleep",
       "freeze"
      ]
     },
     {
      "k": "damageTaken",
      "mult": 0.9
     }
    ]
   },
   "team": [
    "m093",
    "m128",
    "m098"
   ],
   "intro": "はがねの いしで うけとめるわ。",
   "lose": "わたしの よろいに ひびが はいるなんて…",
   "portrait": {
    "seed": 234015046,
    "image": ""
   }
  },
  {
   "id": "gym_fairy",
   "name": "ミルキー",
   "title": "フェアリージムリーダー",
   "type": "fairy",
   "gender": "f",
   "ability": {
    "name": "メロメロオーラ",
    "desc": "フェアリーわざの威力1.15倍。相手のこうげき-1で開始。",
    "effects": [
     {
      "k": "typePower",
      "type": "fairy",
      "mult": 1.15
     },
     {
      "k": "enemyStartStage",
      "stat": "atk",
      "n": -1
     }
    ]
   },
   "team": [
    "m263",
    "m051",
    "m268"
   ],
   "intro": "かわいさも つよさの うちよ♪",
   "lose": "まけちゃった… でも たのしかった♪",
   "portrait": {
    "seed": 245008746,
    "image": ""
   }
  }
 ],
 "eliteFour": [
  {
   "id": "elite_normal",
   "name": "ゲンスイ",
   "title": "してんのう（ノーマル）",
   "type": "normal",
   "gender": "m",
   "ability": {
    "name": "ぜんりょく",
    "desc": "ノーマルわざの威力1.2倍。味方のわざの威力が1.1倍。「ミス」が出ても30%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "normal",
      "mult": 1.2
     },
     {
      "k": "allPower",
      "mult": 1.1
     },
     {
      "k": "missReroll",
      "chance": 0.3
     }
    ]
   },
   "team": [
    "m268",
    "m265",
    "m153"
   ],
   "intro": "ようこそ してんのうの まへ。ノーマルタイプの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 1574250842,
    "image": ""
   }
  },
  {
   "id": "elite_fire",
   "name": "エンジ",
   "title": "してんのう（ほのお）",
   "type": "fire",
   "gender": "m",
   "ability": {
    "name": "もえあがる",
    "desc": "ほのおわざの威力1.2倍。戦闘開始時、こうげき+1。「ミス」が出ても30%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "fire",
      "mult": 1.2
     },
     {
      "k": "startStage",
      "stat": "atk",
      "n": 1
     },
     {
      "k": "missReroll",
      "chance": 0.3
     }
    ]
   },
   "team": [
    "m220",
    "m027",
    "m025"
   ],
   "intro": "ようこそ してんのうの まへ。ほのおタイプの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 929706605,
    "image": ""
   }
  },
  {
   "id": "elite_water",
   "name": "マリン",
   "title": "してんのう（みず）",
   "type": "water",
   "gender": "f",
   "ability": {
    "name": "みずのころも",
    "desc": "みずわざの威力1.2倍。毎ターンHPが4%回復。「ミス」が出ても30%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "water",
      "mult": 1.2
     },
     {
      "k": "turnHeal",
      "pct": 0.04
     },
     {
      "k": "missReroll",
      "chance": 0.3
     }
    ]
   },
   "team": [
    "m158",
    "m222",
    "m269"
   ],
   "intro": "ようこそ してんのうの まへ。みずタイプの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 89077521,
    "image": ""
   }
  },
  {
   "id": "elite_grass",
   "name": "コノハ",
   "title": "してんのう（くさ）",
   "type": "grass",
   "gender": "f",
   "ability": {
    "name": "しんりょく",
    "desc": "くさわざの威力1.2倍。毎ターンHPが5%回復。「ミス」が出ても30%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "grass",
      "mult": 1.2
     },
     {
      "k": "turnHeal",
      "pct": 0.05
     },
     {
      "k": "missReroll",
      "chance": 0.3
     }
    ]
   },
   "team": [
    "m203",
    "m120",
    "m057"
   ],
   "intro": "ようこそ してんのうの まへ。くさタイプの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 735750797,
    "image": ""
   }
  },
  {
   "id": "elite_electric",
   "name": "ボルト",
   "title": "してんのう（でんき）",
   "type": "electric",
   "gender": "m",
   "ability": {
    "name": "でんこうせっか",
    "desc": "でんきわざの威力1.2倍。つねに先攻をとる。「ミス」が出ても30%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "electric",
      "mult": 1.2
     },
     {
      "k": "firstStrike"
     },
     {
      "k": "missReroll",
      "chance": 0.3
     }
    ]
   },
   "team": [
    "m074",
    "m148",
    "m141"
   ],
   "intro": "ようこそ してんのうの まへ。でんきタイプの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 1586377213,
    "image": ""
   }
  },
  {
   "id": "elite_ice",
   "name": "セツナ",
   "title": "してんのう（こおり）",
   "type": "ice",
   "gender": "f",
   "ability": {
    "name": "ひょうけつ",
    "desc": "こおりわざの威力1.2倍。相手のすばやさ-1で開始。「ミス」が出ても30%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "ice",
      "mult": 1.2
     },
     {
      "k": "enemyStartStage",
      "stat": "spd",
      "n": -1
     },
     {
      "k": "missReroll",
      "chance": 0.3
     }
    ]
   },
   "team": [
    "m038",
    "m043",
    "m044"
   ],
   "intro": "ようこそ してんのうの まへ。こおりタイプの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 744138863,
    "image": ""
   }
  },
  {
   "id": "elite_fighting",
   "name": "ゴウキ",
   "title": "してんのう（かくとう）",
   "type": "fighting",
   "gender": "m",
   "ability": {
    "name": "かんせい",
    "desc": "かくとうわざの威力1.2倍。急所に当たりやすい。「ミス」が出ても30%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "fighting",
      "mult": 1.2
     },
     {
      "k": "critUp",
      "n": 2
     },
     {
      "k": "missReroll",
      "chance": 0.3
     }
    ]
   },
   "team": [
    "m102",
    "m153",
    "m105"
   ],
   "intro": "ようこそ してんのうの まへ。かくとうタイプの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 971241728,
    "image": ""
   }
  },
  {
   "id": "elite_poison",
   "name": "アゲハ",
   "title": "してんのう（どく）",
   "type": "poison",
   "gender": "f",
   "ability": {
    "name": "どくのて",
    "desc": "どくわざの威力1.2倍。攻撃が15%で相手をどくにする。「ミス」が出ても30%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "poison",
      "mult": 1.2
     },
     {
      "k": "inflictOnHit",
      "status": "poison",
      "chance": 0.15
     },
     {
      "k": "missReroll",
      "chance": 0.3
     }
    ]
   },
   "team": [
    "m115",
    "m205",
    "m111"
   ],
   "intro": "ようこそ してんのうの まへ。どくタイプの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 460678408,
    "image": ""
   }
  },
  {
   "id": "elite_ground",
   "name": "ドルガ",
   "title": "してんのう（じめん）",
   "type": "ground",
   "gender": "m",
   "ability": {
    "name": "だいちのまもり",
    "desc": "じめんわざの威力1.2倍。ぼうぎょ+1で開始。「ミス」が出ても30%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "ground",
      "mult": 1.2
     },
     {
      "k": "startStage",
      "stat": "def",
      "n": 1
     },
     {
      "k": "missReroll",
      "chance": 0.3
     }
    ]
   },
   "team": [
    "m253",
    "m053",
    "m135"
   ],
   "intro": "ようこそ してんのうの まへ。じめんタイプの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 2007687144,
    "image": ""
   }
  },
  {
   "id": "elite_flying",
   "name": "ハヤテ",
   "title": "してんのう（ひこう）",
   "type": "flying",
   "gender": "m",
   "ability": {
    "name": "おいかぜ",
    "desc": "ひこうわざの威力1.2倍。すばやさ+1で開始。「ミス」が出ても30%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "flying",
      "mult": 1.2
     },
     {
      "k": "startStage",
      "stat": "spd",
      "n": 1
     },
     {
      "k": "missReroll",
      "chance": 0.3
     }
    ]
   },
   "team": [
    "m162",
    "m029",
    "m030"
   ],
   "intro": "ようこそ してんのうの まへ。ひこうタイプの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 293794150,
    "image": ""
   }
  },
  {
   "id": "elite_psychic",
   "name": "カゲロウ",
   "title": "してんのう（エスパー）",
   "type": "psychic",
   "gender": "f",
   "ability": {
    "name": "プレッシャー",
    "desc": "エスパーわざの威力1.2倍。相手のこうげき-1で開始。「ミス」が出ても30%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "psychic",
      "mult": 1.2
     },
     {
      "k": "enemyStartStage",
      "stat": "atk",
      "n": -1
     },
     {
      "k": "missReroll",
      "chance": 0.3
     }
    ]
   },
   "team": [
    "m254",
    "m163",
    "m008"
   ],
   "intro": "ようこそ してんのうの まへ。エスパータイプの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 950480484,
    "image": ""
   }
  },
  {
   "id": "elite_bug",
   "name": "スズムシ",
   "title": "してんのう（むし）",
   "type": "bug",
   "gender": "f",
   "ability": {
    "name": "むれのちから",
    "desc": "むしわざの威力1.2倍。「ミス」が出ても50%で別のわざを出す。「ミス」が出ても30%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "bug",
      "mult": 1.2
     },
     {
      "k": "missReroll",
      "chance": 0.5
     },
     {
      "k": "missReroll",
      "chance": 0.3
     }
    ]
   },
   "team": [
    "m253",
    "m098",
    "m243"
   ],
   "intro": "ようこそ してんのうの まへ。むしタイプの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 330657030,
    "image": ""
   }
  },
  {
   "id": "elite_rock",
   "name": "ゲンブ",
   "title": "してんのう（いわ）",
   "type": "rock",
   "gender": "m",
   "ability": {
    "name": "がんじょう",
    "desc": "いわわざの威力1.2倍。受けるダメージが15%へる。「ミス」が出ても30%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "rock",
      "mult": 1.2
     },
     {
      "k": "damageTaken",
      "mult": 0.85
     },
     {
      "k": "missReroll",
      "chance": 0.3
     }
    ]
   },
   "team": [
    "m042",
    "m044",
    "m135"
   ],
   "intro": "ようこそ してんのうの まへ。いわタイプの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 1185863273,
    "image": ""
   }
  },
  {
   "id": "elite_ghost",
   "name": "ヨミ",
   "title": "してんのう（ゴースト）",
   "type": "ghost",
   "gender": "f",
   "ability": {
    "name": "ふしぎなちから",
    "desc": "ゴーストわざの威力1.2倍。倒れるダメージを30%でHP1で耐える。「ミス」が出ても30%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "ghost",
      "mult": 1.2
     },
     {
      "k": "endure",
      "chance": 0.3
     },
     {
      "k": "missReroll",
      "chance": 0.3
     }
    ]
   },
   "team": [
    "m115",
    "m231",
    "m203"
   ],
   "intro": "ようこそ してんのうの まへ。ゴーストタイプの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 1158103312,
    "image": ""
   }
  },
  {
   "id": "elite_dragon",
   "name": "ガリュウ",
   "title": "してんのう（ドラゴン）",
   "type": "dragon",
   "gender": "m",
   "ability": {
    "name": "りゅうのいげん",
    "desc": "ドラゴンわざの威力1.2倍。わざの威力が1.1倍。「ミス」が出ても30%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "dragon",
      "mult": 1.2
     },
     {
      "k": "allPower",
      "mult": 1.1
     },
     {
      "k": "missReroll",
      "chance": 0.3
     }
    ]
   },
   "team": [
    "m148",
    "m090",
    "m213"
   ],
   "intro": "ようこそ してんのうの まへ。ドラゴンタイプの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 565259033,
    "image": ""
   }
  },
  {
   "id": "elite_dark",
   "name": "ヤイバ",
   "title": "してんのう（あく）",
   "type": "dark",
   "gender": "m",
   "ability": {
    "name": "ふいうちのこころえ",
    "desc": "あくわざの威力1.2倍。急所に当たりやすい。「ミス」が出ても30%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "dark",
      "mult": 1.2
     },
     {
      "k": "critUp",
      "n": 2
     },
     {
      "k": "missReroll",
      "chance": 0.3
     }
    ]
   },
   "team": [
    "m163",
    "m233",
    "m209"
   ],
   "intro": "ようこそ してんのうの まへ。あくタイプの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 911036844,
    "image": ""
   }
  },
  {
   "id": "elite_steel",
   "name": "クロム",
   "title": "してんのう（はがね）",
   "type": "steel",
   "gender": "m",
   "ability": {
    "name": "はがねのからだ",
    "desc": "はがねわざの威力1.2倍。状態異常にならず、受けるダメージ10%減。「ミス」が出ても30%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "steel",
      "mult": 1.2
     },
     {
      "k": "statusImmune",
      "statuses": [
       "poison",
       "burn",
       "paralyze",
       "sleep",
       "freeze"
      ]
     },
     {
      "k": "damageTaken",
      "mult": 0.9
     },
     {
      "k": "missReroll",
      "chance": 0.3
     }
    ]
   },
   "team": [
    "m153",
    "m269",
    "m102"
   ],
   "intro": "ようこそ してんのうの まへ。はがねタイプの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 1776316383,
    "image": ""
   }
  },
  {
   "id": "elite_fairy",
   "name": "ティアラ",
   "title": "してんのう（フェアリー）",
   "type": "fairy",
   "gender": "f",
   "ability": {
    "name": "メロメロオーラ",
    "desc": "フェアリーわざの威力1.2倍。相手のこうげき-1で開始。「ミス」が出ても30%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "fairy",
      "mult": 1.2
     },
     {
      "k": "enemyStartStage",
      "stat": "atk",
      "n": -1
     },
     {
      "k": "missReroll",
      "chance": 0.3
     }
    ]
   },
   "team": [
    "m263",
    "m074",
    "m010"
   ],
   "intro": "ようこそ してんのうの まへ。フェアリータイプの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 532911310,
    "image": ""
   }
  }
 ],
 "champions": [
  {
   "id": "champ_normal",
   "name": "アルト",
   "title": "チャンピオン",
   "type": "normal",
   "gender": "m",
   "ability": {
    "name": "ぜんりょく",
    "desc": "ノーマルわざの威力1.25倍。味方のわざの威力が1.1倍。「ミス」が出ても50%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "normal",
      "mult": 1.25
     },
     {
      "k": "allPower",
      "mult": 1.1
     },
     {
      "k": "missReroll",
      "chance": 0.5
     }
    ]
   },
   "team": [
    "m118",
    "m108",
    "m177",
    "m012"
   ],
   "intro": "よく ここまで きたね。ぼくが この ちほうの チャンピオンだ。さいこうの バトルを しよう！",
   "lose": "きみこそが あたらしい チャンピオンだ…！ おめでとう！",
   "portrait": {
    "seed": 1214418222,
    "image": ""
   }
  },
  {
   "id": "champ_fire",
   "name": "グレンダ",
   "title": "チャンピオン",
   "type": "fire",
   "gender": "f",
   "ability": {
    "name": "もえあがる",
    "desc": "ほのおわざの威力1.25倍。戦闘開始時、こうげき+1。「ミス」が出ても50%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "fire",
      "mult": 1.25
     },
     {
      "k": "startStage",
      "stat": "atk",
      "n": 1
     },
     {
      "k": "missReroll",
      "chance": 0.5
     }
    ]
   },
   "team": [
    "m235",
    "m163",
    "m030",
    "m208"
   ],
   "intro": "よく ここまで きたわね。わたしが この ちほうの チャンピオン。さいこうの バトルを しましょう！",
   "lose": "あなたこそが あたらしい チャンピオンよ…！ おめでとう！",
   "portrait": {
    "seed": 156629719,
    "image": ""
   }
  },
  {
   "id": "champ_water",
   "name": "カイリ",
   "title": "チャンピオン",
   "type": "water",
   "gender": "m",
   "ability": {
    "name": "みずのころも",
    "desc": "みずわざの威力1.25倍。毎ターンHPが4%回復。「ミス」が出ても50%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "water",
      "mult": 1.25
     },
     {
      "k": "turnHeal",
      "pct": 0.04
     },
     {
      "k": "missReroll",
      "chance": 0.5
     }
    ]
   },
   "team": [
    "m036",
    "m237",
    "m093",
    "m222"
   ],
   "intro": "よく ここまで きたね。ぼくが この ちほうの チャンピオンだ。さいこうの バトルを しよう！",
   "lose": "きみこそが あたらしい チャンピオンだ…！ おめでとう！",
   "portrait": {
    "seed": 608164130,
    "image": ""
   }
  },
  {
   "id": "champ_grass",
   "name": "シルヴァ",
   "title": "チャンピオン",
   "type": "grass",
   "gender": "f",
   "ability": {
    "name": "しんりょく",
    "desc": "くさわざの威力1.25倍。毎ターンHPが5%回復。「ミス」が出ても50%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "grass",
      "mult": 1.25
     },
     {
      "k": "turnHeal",
      "pct": 0.05
     },
     {
      "k": "missReroll",
      "chance": 0.5
     }
    ]
   },
   "team": [
    "m053",
    "m051",
    "m059",
    "m103"
   ],
   "intro": "よく ここまで きたわね。わたしが この ちほうの チャンピオン。さいこうの バトルを しましょう！",
   "lose": "あなたこそが あたらしい チャンピオンよ…！ おめでとう！",
   "portrait": {
    "seed": 454836529,
    "image": ""
   }
  },
  {
   "id": "champ_electric",
   "name": "ジン",
   "title": "チャンピオン",
   "type": "electric",
   "gender": "m",
   "ability": {
    "name": "でんこうせっか",
    "desc": "でんきわざの威力1.25倍。つねに先攻をとる。「ミス」が出ても50%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "electric",
      "mult": 1.25
     },
     {
      "k": "firstStrike"
     },
     {
      "k": "missReroll",
      "chance": 0.5
     }
    ]
   },
   "team": [
    "m143",
    "m141",
    "m147",
    "m090"
   ],
   "intro": "よく ここまで きたね。ぼくが この ちほうの チャンピオンだ。さいこうの バトルを しよう！",
   "lose": "きみこそが あたらしい チャンピオンだ…！ おめでとう！",
   "portrait": {
    "seed": 643898187,
    "image": ""
   }
  },
  {
   "id": "champ_ice",
   "name": "フリージア",
   "title": "チャンピオン",
   "type": "ice",
   "gender": "f",
   "ability": {
    "name": "ひょうけつ",
    "desc": "こおりわざの威力1.25倍。相手のすばやさ-1で開始。「ミス」が出ても50%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "ice",
      "mult": 1.25
     },
     {
      "k": "enemyStartStage",
      "stat": "spd",
      "n": -1
     },
     {
      "k": "missReroll",
      "chance": 0.5
     }
    ]
   },
   "team": [
    "m238",
    "m060",
    "m223",
    "m087"
   ],
   "intro": "よく ここまで きたわね。わたしが この ちほうの チャンピオン。さいこうの バトルを しましょう！",
   "lose": "あなたこそが あたらしい チャンピオンよ…！ おめでとう！",
   "portrait": {
    "seed": 1476527955,
    "image": ""
   }
  },
  {
   "id": "champ_fighting",
   "name": "ケンシン",
   "title": "チャンピオン",
   "type": "fighting",
   "gender": "m",
   "ability": {
    "name": "かんせい",
    "desc": "かくとうわざの威力1.25倍。急所に当たりやすい。「ミス」が出ても50%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "fighting",
      "mult": 1.25
     },
     {
      "k": "critUp",
      "n": 2
     },
     {
      "k": "missReroll",
      "chance": 0.5
     }
    ]
   },
   "team": [
    "m100",
    "m203",
    "m194",
    "m093"
   ],
   "intro": "よく ここまで きたね。ぼくが この ちほうの チャンピオンだ。さいこうの バトルを しよう！",
   "lose": "きみこそが あたらしい チャンピオンだ…！ おめでとう！",
   "portrait": {
    "seed": 1822124270,
    "image": ""
   }
  },
  {
   "id": "champ_poison",
   "name": "ベラドンナ",
   "title": "チャンピオン",
   "type": "poison",
   "gender": "f",
   "ability": {
    "name": "どくのて",
    "desc": "どくわざの威力1.25倍。攻撃が15%で相手をどくにする。「ミス」が出ても50%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "poison",
      "mult": 1.25
     },
     {
      "k": "inflictOnHit",
      "status": "poison",
      "chance": 0.15
     },
     {
      "k": "missReroll",
      "chance": 0.5
     }
    ]
   },
   "team": [
    "m021",
    "m117",
    "m210",
    "m113"
   ],
   "intro": "よく ここまで きたわね。わたしが この ちほうの チャンピオン。さいこうの バトルを しましょう！",
   "lose": "あなたこそが あたらしい チャンピオンよ…！ おめでとう！",
   "portrait": {
    "seed": 514855588,
    "image": ""
   }
  },
  {
   "id": "champ_ground",
   "name": "タイガ",
   "title": "チャンピオン",
   "type": "ground",
   "gender": "m",
   "ability": {
    "name": "だいちのまもり",
    "desc": "じめんわざの威力1.25倍。ぼうぎょ+1で開始。「ミス」が出ても50%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "ground",
      "mult": 1.25
     },
     {
      "k": "startStage",
      "stat": "def",
      "n": 1
     },
     {
      "k": "missReroll",
      "chance": 0.5
     }
    ]
   },
   "team": [
    "m268",
    "m135",
    "m153",
    "m269"
   ],
   "intro": "よく ここまで きたね。ぼくが この ちほうの チャンピオンだ。さいこうの バトルを しよう！",
   "lose": "きみこそが あたらしい チャンピオンだ…！ おめでとう！",
   "portrait": {
    "seed": 968471374,
    "image": ""
   }
  },
  {
   "id": "champ_flying",
   "name": "アマネ",
   "title": "チャンピオン",
   "type": "flying",
   "gender": "f",
   "ability": {
    "name": "おいかぜ",
    "desc": "ひこうわざの威力1.25倍。すばやさ+1で開始。「ミス」が出ても50%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "flying",
      "mult": 1.25
     },
     {
      "k": "startStage",
      "stat": "spd",
      "n": 1
     },
     {
      "k": "missReroll",
      "chance": 0.5
     }
    ]
   },
   "team": [
    "m010",
    "m066",
    "m074",
    "m162"
   ],
   "intro": "よく ここまで きたわね。わたしが この ちほうの チャンピオン。さいこうの バトルを しましょう！",
   "lose": "あなたこそが あたらしい チャンピオンよ…！ おめでとう！",
   "portrait": {
    "seed": 2113142356,
    "image": ""
   }
  },
  {
   "id": "champ_psychic",
   "name": "シオリ",
   "title": "チャンピオン",
   "type": "psychic",
   "gender": "f",
   "ability": {
    "name": "プレッシャー",
    "desc": "エスパーわざの威力1.25倍。相手のこうげき-1で開始。「ミス」が出ても50%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "psychic",
      "mult": 1.25
     },
     {
      "k": "enemyStartStage",
      "stat": "atk",
      "n": -1
     },
     {
      "k": "missReroll",
      "chance": 0.5
     }
    ]
   },
   "team": [
    "m164",
    "m207",
    "m231",
    "m103"
   ],
   "intro": "よく ここまで きたわね。わたしが この ちほうの チャンピオン。さいこうの バトルを しましょう！",
   "lose": "あなたこそが あたらしい チャンピオンよ…！ おめでとう！",
   "portrait": {
    "seed": 2086419181,
    "image": ""
   }
  },
  {
   "id": "champ_bug",
   "name": "ジョウ",
   "title": "チャンピオン",
   "type": "bug",
   "gender": "m",
   "ability": {
    "name": "むれのちから",
    "desc": "むしわざの威力1.25倍。「ミス」が出ても50%で別のわざを出す。「ミス」が出ても50%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "bug",
      "mult": 1.25
     },
     {
      "k": "missReroll",
      "chance": 0.5
     },
     {
      "k": "missReroll",
      "chance": 0.5
     }
    ]
   },
   "team": [
    "m053",
    "m149",
    "m134",
    "m075"
   ],
   "intro": "よく ここまで きたね。ぼくが この ちほうの チャンピオンだ。さいこうの バトルを しよう！",
   "lose": "きみこそが あたらしい チャンピオンだ…！ おめでとう！",
   "portrait": {
    "seed": 575564959,
    "image": ""
   }
  },
  {
   "id": "champ_rock",
   "name": "ゴウセキ",
   "title": "チャンピオン",
   "type": "rock",
   "gender": "m",
   "ability": {
    "name": "がんじょう",
    "desc": "いわわざの威力1.25倍。受けるダメージが15%へる。「ミス」が出ても50%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "rock",
      "mult": 1.25
     },
     {
      "k": "damageTaken",
      "mult": 0.85
     },
     {
      "k": "missReroll",
      "chance": 0.5
     }
    ]
   },
   "team": [
    "m130",
    "m193",
    "m126",
    "m123"
   ],
   "intro": "よく ここまで きたね。ぼくが この ちほうの チャンピオンだ。さいこうの バトルを しよう！",
   "lose": "きみこそが あたらしい チャンピオンだ…！ おめでとう！",
   "portrait": {
    "seed": 2079439574,
    "image": ""
   }
  },
  {
   "id": "champ_ghost",
   "name": "ミレイ",
   "title": "チャンピオン",
   "type": "ghost",
   "gender": "f",
   "ability": {
    "name": "ふしぎなちから",
    "desc": "ゴーストわざの威力1.25倍。倒れるダメージを30%でHP1で耐える。「ミス」が出ても50%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "ghost",
      "mult": 1.25
     },
     {
      "k": "endure",
      "chance": 0.3
     },
     {
      "k": "missReroll",
      "chance": 0.5
     }
    ]
   },
   "team": [
    "m261",
    "m160",
    "m158",
    "m270"
   ],
   "intro": "よく ここまで きたわね。わたしが この ちほうの チャンピオン。さいこうの バトルを しましょう！",
   "lose": "あなたこそが あたらしい チャンピオンよ…！ おめでとう！",
   "portrait": {
    "seed": 6763004,
    "image": ""
   }
  },
  {
   "id": "champ_dragon",
   "name": "タツミ",
   "title": "チャンピオン",
   "type": "dragon",
   "gender": "m",
   "ability": {
    "name": "りゅうのいげん",
    "desc": "ドラゴンわざの威力1.25倍。わざの威力が1.1倍。「ミス」が出ても50%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "dragon",
      "mult": 1.25
     },
     {
      "k": "allPower",
      "mult": 1.1
     },
     {
      "k": "missReroll",
      "chance": 0.5
     }
    ]
   },
   "team": [
    "m149",
    "m081",
    "m225",
    "m090"
   ],
   "intro": "よく ここまで きたね。ぼくが この ちほうの チャンピオンだ。さいこうの バトルを しよう！",
   "lose": "きみこそが あたらしい チャンピオンだ…！ おめでとう！",
   "portrait": {
    "seed": 912378141,
    "image": ""
   }
  },
  {
   "id": "champ_dark",
   "name": "ノクト",
   "title": "チャンピオン",
   "type": "dark",
   "gender": "m",
   "ability": {
    "name": "ふいうちのこころえ",
    "desc": "あくわざの威力1.25倍。急所に当たりやすい。「ミス」が出ても50%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "dark",
      "mult": 1.25
     },
     {
      "k": "critUp",
      "n": 2
     },
     {
      "k": "missReroll",
      "chance": 0.5
     }
    ]
   },
   "team": [
    "m192",
    "m078",
    "m145",
    "m239"
   ],
   "intro": "よく ここまで きたね。ぼくが この ちほうの チャンピオンだ。さいこうの バトルを しよう！",
   "lose": "きみこそが あたらしい チャンピオンだ…！ おめでとう！",
   "portrait": {
    "seed": 1800850996,
    "image": ""
   }
  },
  {
   "id": "champ_steel",
   "name": "セイジ",
   "title": "チャンピオン",
   "type": "steel",
   "gender": "m",
   "ability": {
    "name": "はがねのからだ",
    "desc": "はがねわざの威力1.25倍。状態異常にならず、受けるダメージ10%減。「ミス」が出ても50%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "steel",
      "mult": 1.25
     },
     {
      "k": "statusImmune",
      "statuses": [
       "poison",
       "burn",
       "paralyze",
       "sleep",
       "freeze"
      ]
     },
     {
      "k": "damageTaken",
      "mult": 0.9
     },
     {
      "k": "missReroll",
      "chance": 0.5
     }
    ]
   },
   "team": [
    "m103",
    "m254",
    "m098",
    "m128"
   ],
   "intro": "よく ここまで きたね。ぼくが この ちほうの チャンピオンだ。さいこうの バトルを しよう！",
   "lose": "きみこそが あたらしい チャンピオンだ…！ おめでとう！",
   "portrait": {
    "seed": 2134406980,
    "image": ""
   }
  },
  {
   "id": "champ_fairy",
   "name": "アリア",
   "title": "チャンピオン",
   "type": "fairy",
   "gender": "f",
   "ability": {
    "name": "メロメロオーラ",
    "desc": "フェアリーわざの威力1.25倍。相手のこうげき-1で開始。「ミス」が出ても50%で別のわざ。",
    "effects": [
     {
      "k": "typePower",
      "type": "fairy",
      "mult": 1.25
     },
     {
      "k": "enemyStartStage",
      "stat": "atk",
      "n": -1
     },
     {
      "k": "missReroll",
      "chance": 0.5
     }
    ]
   },
   "team": [
    "m148",
    "m141",
    "m162",
    "m265"
   ],
   "intro": "よく ここまで きたわね。わたしが この ちほうの チャンピオン。さいこうの バトルを しましょう！",
   "lose": "あなたこそが あたらしい チャンピオンよ…！ おめでとう！",
   "portrait": {
    "seed": 837551124,
    "image": ""
   }
  }
 ],
 "evilOrgs": [
  {
   "id": "org_dusk",
   "org": "ダスク団",
   "goal": "せかいを えいえんの よるで つつむ",
   "types": [
    "dark",
    "poison"
   ],
   "exec": {
    "name": "カラスバ",
    "title": "ダスク団 かんぶ",
    "type": "dark",
    "gender": "m",
    "ability": {
     "name": "ふいうちのこころえ",
     "desc": "あくわざの威力1.2倍。急所に当たりやすい。",
     "effects": [
      {
       "k": "typePower",
       "type": "dark",
       "mult": 1.2
      },
      {
       "k": "critUp",
       "n": 2
      }
     ]
    },
    "team": [
     "m117",
     "m238",
     "m119"
    ],
    "intro": "われわれ ダスク団の けいかくの じゃまは させない！",
    "lose": "くっ… おぼえていなさい！",
    "intro2": "また あんたなの！？ こんどこそ ここで おわりよ！",
    "lose2": "そんな… ボス、あとは たのみます…！",
    "portrait": {
     "seed": 484385067,
     "image": ""
    }
   },
   "boss": {
    "name": "ノクティス",
    "title": "ダスク団 ボス",
    "type": "dark",
    "gender": "m",
    "ability": {
     "name": "ふいうちのこころえ",
     "desc": "あくわざの威力1.2倍。急所に当たりやすい。「ミス」が出ても30%で別のわざ。",
     "effects": [
      {
       "k": "typePower",
       "type": "dark",
       "mult": 1.2
      },
      {
       "k": "critUp",
       "n": 2
      },
      {
       "k": "missReroll",
       "chance": 0.3
      }
     ]
    },
    "team": [
     "m231",
     "m117",
     "m178",
     "m240"
    ],
    "intro": "わたしこそが ダスク団の ボス。でんせつの ファイモンの ちからで せかいを えいえんの よるで つつむのだ！",
    "lose": "ばかな… わたしの けいかくが… こんな こどもに…！",
    "portrait": {
     "seed": 1818544180,
     "image": ""
    }
   }
  },
  {
   "id": "org_gear",
   "org": "ギア・コンツェルン",
   "goal": "すべての ファイモンを きかいで しはいする",
   "types": [
    "steel",
    "electric"
   ],
   "exec": {
    "name": "ボルトマン",
    "title": "ギア・コンツェルン かんぶ",
    "type": "electric",
    "gender": "m",
    "ability": {
     "name": "でんこうせっか",
     "desc": "でんきわざの威力1.2倍。つねに先攻をとる。",
     "effects": [
      {
       "k": "typePower",
       "type": "electric",
       "mult": 1.2
      },
      {
       "k": "firstStrike"
      }
     ]
    },
    "team": [
     "m128",
     "m243",
     "m246"
    ],
    "intro": "われわれ ギア・コンツェルンの けいかくの じゃまは させない！",
    "lose": "くっ… おぼえていなさい！",
    "intro2": "また あんたなの！？ こんどこそ ここで おわりよ！",
    "lose2": "そんな… ボス、あとは たのみます…！",
    "portrait": {
     "seed": 1802883901,
     "image": ""
    }
   },
   "boss": {
    "name": "ドクター・ギアス",
    "title": "ギア・コンツェルン ボス",
    "type": "steel",
    "gender": "m",
    "ability": {
     "name": "はがねのからだ",
     "desc": "はがねわざの威力1.2倍。状態異常にならず、受けるダメージ10%減。「ミス」が出ても30%で別のわざ。",
     "effects": [
      {
       "k": "typePower",
       "type": "steel",
       "mult": 1.2
      },
      {
       "k": "statusImmune",
       "statuses": [
        "poison",
        "burn",
        "paralyze",
        "sleep",
        "freeze"
       ]
      },
      {
       "k": "damageTaken",
       "mult": 0.9
      },
      {
       "k": "missReroll",
       "chance": 0.3
      }
     ]
    },
    "team": [
     "m248",
     "m255",
     "m246",
     "m098"
    ],
    "intro": "わたしこそが ギア・コンツェルンの ボス。でんせつの ファイモンの ちからで すべての ファイモンを きかいで しはいするのだ！",
    "lose": "ばかな… わたしの けいかくが… こんな こどもに…！",
    "portrait": {
     "seed": 1021716444,
     "image": ""
    }
   }
  },
  {
   "id": "org_blaze",
   "org": "ブレイズ教団",
   "goal": "だいちを ほのおで やきつくし つくりなおす",
   "types": [
    "fire",
    "ground"
   ],
   "exec": {
    "name": "ヒムロ",
    "title": "ブレイズ教団 かんぶ",
    "type": "fire",
    "gender": "f",
    "ability": {
     "name": "もえあがる",
     "desc": "ほのおわざの威力1.2倍。戦闘開始時、こうげき+1。",
     "effects": [
      {
       "k": "typePower",
       "type": "fire",
       "mult": 1.2
      },
      {
       "k": "startStage",
       "stat": "atk",
       "n": 1
      }
     ]
    },
    "team": [
     "m029",
     "m216",
     "m133"
    ],
    "intro": "われわれ ブレイズ教団の けいかくの じゃまは させない！",
    "lose": "くっ… おぼえていなさい！",
    "intro2": "また あんたなの！？ こんどこそ ここで おわりよ！",
    "lose2": "そんな… ボス、あとは たのみます…！",
    "portrait": {
     "seed": 669969864,
     "image": ""
    }
   },
   "boss": {
    "name": "だいしきょう カザン",
    "title": "ブレイズ教団 ボス",
    "type": "ground",
    "gender": "m",
    "ability": {
     "name": "だいちのまもり",
     "desc": "じめんわざの威力1.2倍。ぼうぎょ+1で開始。「ミス」が出ても30%で別のわざ。",
     "effects": [
      {
       "k": "typePower",
       "type": "ground",
       "mult": 1.2
      },
      {
       "k": "startStage",
       "stat": "def",
       "n": 1
      },
      {
       "k": "missReroll",
       "chance": 0.3
      }
     ]
    },
    "team": [
     "m033",
     "m216",
     "m123",
     "m025"
    ],
    "intro": "わたしこそが ブレイズ教団の ボス。でんせつの ファイモンの ちからで だいちを ほのおで やきつくし つくりなおすのだ！",
    "lose": "ばかな… わたしの けいかくが… こんな こどもに…！",
    "portrait": {
     "seed": 1719783181,
     "image": ""
    }
   }
  },
  {
   "id": "org_abyss",
   "org": "アビス・シンジケート",
   "goal": "うみの そこに ねむる ちからで せかいを しずめる",
   "types": [
    "water",
    "ghost",
    "psychic"
   ],
   "exec": {
    "name": "ミオ",
    "title": "アビス・シンジケート かんぶ",
    "type": "ghost",
    "gender": "f",
    "ability": {
     "name": "ふしぎなちから",
     "desc": "ゴーストわざの威力1.2倍。倒れるダメージを30%でHP1で耐える。",
     "effects": [
      {
       "k": "typePower",
       "type": "ghost",
       "mult": 1.2
      },
      {
       "k": "endure",
       "chance": 0.3
      }
     ]
    },
    "team": [
     "m087",
     "m235",
     "m043"
    ],
    "intro": "われわれ アビス・シンジケートの けいかくの じゃまは させない！",
    "lose": "くっ… おぼえていなさい！",
    "intro2": "また あんたなの！？ こんどこそ ここで おわりよ！",
    "lose2": "そんな… ボス、あとは たのみます…！",
    "portrait": {
     "seed": 1821342055,
     "image": ""
    }
   },
   "boss": {
    "name": "リヴァイア",
    "title": "アビス・シンジケート ボス",
    "type": "water",
    "gender": "f",
    "ability": {
     "name": "みずのころも",
     "desc": "みずわざの威力1.2倍。毎ターンHPが4%回復。「ミス」が出ても30%で別のわざ。",
     "effects": [
      {
       "k": "typePower",
       "type": "water",
       "mult": 1.2
      },
      {
       "k": "turnHeal",
       "pct": 0.04
      },
      {
       "k": "missReroll",
       "chance": 0.3
      }
     ]
    },
    "team": [
     "m102",
     "m045",
     "m208",
     "m040"
    ],
    "intro": "わたしこそが アビス・シンジケートの ボス。でんせつの ファイモンの ちからで うみの そこに ねむる ちからで せかいを しずめるのだ！",
    "lose": "ばかな… わたしの けいかくが… こんな こどもに…！",
    "portrait": {
     "seed": 250909373,
     "image": ""
    }
   }
  }
 ],
 "trainerClasses": [
  {
   "id": "cls_0",
   "title": "むしとりボーイ",
   "types": [
    "bug",
    "grass"
   ],
   "gender": "m"
  },
  {
   "id": "cls_1",
   "title": "つりびと",
   "types": [
    "water"
   ],
   "gender": "m"
  },
  {
   "id": "cls_2",
   "title": "やまおとこ",
   "types": [
    "rock",
    "ground"
   ],
   "gender": "m"
  },
  {
   "id": "cls_3",
   "title": "バードウォッチャー",
   "types": [
    "flying",
    "normal"
   ],
   "gender": "f"
  },
  {
   "id": "cls_4",
   "title": "からておう",
   "types": [
    "fighting"
   ],
   "gender": "m"
  },
  {
   "id": "cls_5",
   "title": "サイキッカー",
   "types": [
    "psychic"
   ],
   "gender": "f"
  },
  {
   "id": "cls_6",
   "title": "オカルトマニア",
   "types": [
    "ghost",
    "dark"
   ],
   "gender": "f"
  },
  {
   "id": "cls_7",
   "title": "エリートトレーナー",
   "types": [],
   "gender": "m"
  },
  {
   "id": "cls_8",
   "title": "ドラゴンつかい",
   "types": [
    "dragon"
   ],
   "gender": "m"
  },
  {
   "id": "cls_9",
   "title": "スキーヤー",
   "types": [
    "ice"
   ],
   "gender": "f"
  },
  {
   "id": "cls_10",
   "title": "けんきゅういん",
   "types": [
    "electric",
    "steel"
   ],
   "gender": "m"
  },
  {
   "id": "cls_11",
   "title": "バンドマン",
   "types": [
    "electric",
    "poison"
   ],
   "gender": "m"
  },
  {
   "id": "cls_12",
   "title": "おじょうさま",
   "types": [
    "fairy",
    "normal"
   ],
   "gender": "f"
  },
  {
   "id": "cls_13",
   "title": "ひのたまボーイ",
   "types": [
    "fire"
   ],
   "gender": "m"
  },
  {
   "id": "cls_14",
   "title": "ふりょう",
   "types": [
    "dark",
    "poison"
   ],
   "gender": "m"
  },
  {
   "id": "cls_15",
   "title": "ガーデナー",
   "types": [
    "grass",
    "fairy"
   ],
   "gender": "f"
  },
  {
   "id": "cls_16",
   "title": "こうざんマン",
   "types": [
    "steel",
    "rock"
   ],
   "gender": "m"
  },
  {
   "id": "cls_17",
   "title": "ふなのり",
   "types": [
    "water",
    "fighting"
   ],
   "gender": "m"
  },
  {
   "id": "cls_18",
   "title": "ジョギングガール",
   "types": [
    "normal",
    "flying"
   ],
   "gender": "f"
  },
  {
   "id": "cls_19",
   "title": "たんけんか",
   "types": [
    "ground",
    "rock",
    "bug"
   ],
   "gender": "m"
  },
  {
   "id": "cls_20",
   "title": "みこさん",
   "types": [
    "psychic",
    "ghost",
    "fairy"
   ],
   "gender": "f"
  },
  {
   "id": "cls_21",
   "title": "ダンサー",
   "types": [
    "fighting",
    "fairy",
    "normal"
   ],
   "gender": "f"
  }
 ],
 "trainerNames": {
  "m": [
   "タロウ",
   "ケンジ",
   "ショウ",
   "ヒロ",
   "マサト",
   "リク",
   "カイ",
   "ユウト",
   "ハヤト",
   "ジロウ",
   "ダイスケ",
   "コウジ",
   "トオル",
   "ゲン",
   "シュン"
  ],
  "f": [
   "サクラ",
   "ミキ",
   "アヤ",
   "ユイ",
   "ナナ",
   "カナ",
   "リサ",
   "エミ",
   "ハナ",
   "モモ",
   "アオイ",
   "ヒカリ",
   "ノゾミ",
   "マユ",
   "チカ"
  ]
 },
 "trainerLines": {
  "intro": [
   "めと めが あったら バトルの あいず！",
   "ぼくの ファイモンは つよいよ！",
   "サイコロの かみさま、たのむ！",
   "いちど しょうぶ してみたかったんだ！",
   "ここを とおりたければ わたしを たおしていきなさい！",
   "きょうの ラッキーナンバーは 6！",
   "まけないぞー！",
   "ちょうど たいくつ してたんだ！"
  ],
  "lose": [
   "うわー まけた！",
   "サイコロの めが わるかった…",
   "つよいなー きみ！",
   "くやしいけど みとめるよ。",
   "つぎは まけないからね！"
  ]
 },
 "stages": [
  {
   "id": 1,
   "name": "ミドリノ街道",
   "sub": "はじまりの森を ぬけて",
   "theme": "nature",
   "rows": 15,
   "wildTypes": [
    "grass",
    "bug",
    "normal",
    "flying",
    "water",
    "electric",
    "fairy",
    "poison"
   ],
   "lv": [
    2,
    11
   ],
   "bosses": [
    {
     "kind": "gym",
     "lv": 13
    }
   ]
  },
  {
   "id": 2,
   "name": "ネオンシティ",
   "sub": "ねむらない まちの かげ",
   "theme": "city",
   "rows": 15,
   "wildTypes": [
    "normal",
    "electric",
    "poison",
    "steel",
    "psychic",
    "fighting",
    "dark",
    "fire"
   ],
   "lv": [
    13,
    24
   ],
   "bosses": [
    {
     "kind": "evilExec",
     "lv": 26
    }
   ]
  },
  {
   "id": 3,
   "name": "アマツ古代遺跡",
   "sub": "ねむれる でんせつ",
   "theme": "ruins",
   "rows": 14,
   "wildTypes": [
    "rock",
    "ground",
    "ghost",
    "psychic",
    "dragon",
    "fire",
    "fairy",
    "grass"
   ],
   "lv": [
    25,
    35
   ],
   "bosses": [
    {
     "kind": "evilExec",
     "lv": 36
    },
    {
     "kind": "evilBoss",
     "lv": 38
    },
    {
     "kind": "legend",
     "lv": 42
    }
   ]
  },
  {
   "id": 4,
   "name": "天空の聖殿",
   "sub": "くらやみ洞窟の さきへ",
   "theme": "cave",
   "rows": 12,
   "wildTypes": [
    "rock",
    "ground",
    "ice",
    "dark",
    "dragon",
    "steel",
    "water",
    "ghost"
   ],
   "lv": [
    36,
    46
   ],
   "bosses": [
    {
     "kind": "elite",
     "lv": 48
    },
    {
     "kind": "elite",
     "lv": 50
    },
    {
     "kind": "elite",
     "lv": 52
    },
    {
     "kind": "elite",
     "lv": 54
    },
    {
     "kind": "champ",
     "lv": 56
    }
   ]
  }
 ],
 "story": {
  "professor": "ツクモはかせ",
  "intro": [
   "やあ、よく きたね！ わたしは ツクモ。ファイトモンスターの けんきゅうを している はかせだ。",
   "この ロクメン地方には ファイトモンスター… りゃくして ファイモン と よばれる いきものが すんでいる。",
   "ファイモンたちは サイコロの めに あわせて わざを くりだす ふしぎな いきものなんだ。",
   "きみは {hero}くん だね。きょうから きみも ファイモントレーナーだ！",
   "さあ、さいしょの パートナーを えらんでくれ！"
  ],
  "afterStarter": [
   "{starter}を えらんだんだね！ いい コンビに なりそうだ！",
   "この さきの ミドリノ街道を ぬけた まちには ジムリーダーが いる。",
   "たびの とちゅうで ファイモンを つかまえるなら ホカクダイスを つかうといい。すこし わけてあげよう！",
   "それと、てもちは 3たいまで。なかまを ふやしたら はいちを くふうするんだよ。",
   "では いってらっしゃい！ きみの ぼうけんが いま はじまる！"
  ],
  "stage": {
   "1": [
    "はじまりの森を ぬけて ジムの ある まちを めざそう！"
   ],
   "2": [
    "ネオンシティに ついた。なにやら まちが さわがしい…",
    "うわさでは {org}という あやしい だんたいが うごいているらしい。"
   ],
   "3": [
    "{org}は アマツ古代遺跡で でんせつの ファイモンを めざめさせようと している！",
    "いそいで あとを おいかけよう！"
   ],
   "4": [
    "でんせつの さわぎは おさまった。",
    "のこるは ファイモンリーグ… くらやみ洞窟の さきに ある 天空の聖殿だ！",
    "してんのうと チャンピオンが まっている！"
   ]
  },
  "legendIntro": [
   "いせきの おくで {legend}が めを さました！",
   "すさまじい ちからが あふれだしている…！ しずめなければ！"
  ],
  "legendWin": [
   "{legend}は しずかに ねむりについた…",
   "いせきに へいわが もどった。"
  ],
  "legendCaught": [
   "{legend}が なかまに なった！ でんせつの ちからが きみと ともに ある！"
  ],
  "ending": [
   "おめでとう！ {hero}は ロクメン地方の あたらしい チャンピオンに なった！",
   "ともに たたかった ファイモンたちの なまえは でんどういりとして ずかんに きろくされる。",
   "…でも ぼうけんは まだ おわらない。サイコロを ふれば、また あたらしい たびが はじまる！"
  ],
  "gameover": [
   "めのまえが まっしろに なった…"
  ]
 },
 "balance": {
  "expMult": 1.0,
  "moneyMult": 1.0,
  "catchMult": 1.0,
  "fileusRate": 0.04,
  "fileusExp": 1.2,
  "startMoney": 1000,
  "startItems": {
   "dice_basic": 5,
   "potion": 3
  },
  "partyMax": 3,
  "missCountWild": 2,
  "missCountTrainer": 2,
  "missCountBoss": 1,
  "legendHpMult": 3.0,
  "postBattleRegen": 0.15,
  "damageDiv": 42,
  "starterLevel": 6,
  "ownStatMult": 1.25,
  "legendActions": 2,
  "bossHpMult": 1.0,
  "critBase": 0.0625,
  "nodeWeights": {
   "wild": 36,
   "trainer": 26,
   "shop": 11,
   "center": 10,
   "event": 12,
   "treasure": 5
  }
 },
 "audio": {
  "bgm": {
   "title": "",
   "map1": "",
   "map2": "",
   "map3": "",
   "map4": "",
   "battle": "",
   "trainer": "",
   "boss": "",
   "legend": "",
   "champion": "",
   "victory": "",
   "center": "",
   "shop": "",
   "ending": "",
   "gameover": ""
  },
  "se": {
   "cursor": "",
   "select": "",
   "cancel": "",
   "hit": "",
   "super": "",
   "weak": "",
   "faint": "",
   "dice": "",
   "diceLand": "",
   "shake": "",
   "catch": "",
   "levelup": "",
   "heal": "",
   "buy": "",
   "miss": "",
   "evolve": "",
   "buff": "",
   "debuff": ""
  }
 }
};
