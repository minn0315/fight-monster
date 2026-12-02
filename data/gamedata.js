// ファイトモンスター ゲームデータ（editor.html で編集できます）
window.FM_DATA = {
 "version": 1,
 "title": "ファイトモンスター",
 "types": [
  {
   "id": "normal",
   "name": "ふつう",
   "color": "#A8A77A"
  },
  {
   "id": "fire",
   "name": "かえん",
   "color": "#EE8130"
  },
  {
   "id": "water",
   "name": "すいりゅう",
   "color": "#6390F0"
  },
  {
   "id": "grass",
   "name": "しんりょく",
   "color": "#7AC74C"
  },
  {
   "id": "electric",
   "name": "いかずち",
   "color": "#F7D02C"
  },
  {
   "id": "ice",
   "name": "ひょうせつ",
   "color": "#96D9D6"
  },
  {
   "id": "fighting",
   "name": "ぶとう",
   "color": "#C22E28"
  },
  {
   "id": "poison",
   "name": "どくそ",
   "color": "#A33EA1"
  },
  {
   "id": "ground",
   "name": "だいち",
   "color": "#E2BF65"
  },
  {
   "id": "flying",
   "name": "てんくう",
   "color": "#A98FF3"
  },
  {
   "id": "psychic",
   "name": "ちょうのう",
   "color": "#F95587"
  },
  {
   "id": "bug",
   "name": "こんちゅう",
   "color": "#A6B91A"
  },
  {
   "id": "rock",
   "name": "がんせき",
   "color": "#B6A136"
  },
  {
   "id": "ghost",
   "name": "れいかい",
   "color": "#735797"
  },
  {
   "id": "dragon",
   "name": "りゅう",
   "color": "#6F35FC"
  },
  {
   "id": "dark",
   "name": "やみ",
   "color": "#705746"
  },
  {
   "id": "steel",
   "name": "こうてつ",
   "color": "#B7B7CE"
  },
  {
   "id": "fairy",
   "name": "ようせい",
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
   "fx": "star",
   "fxs": {
    "car": "spiral",
    "pre": "glow",
    "sh": "star",
    "ish": "sparkle",
    "c": [
     "#fff6d6",
     "#e0d6c0",
     "#ffe9a8"
    ],
    "n": 3,
    "sz": 9,
    "path": "arc",
    "dur": 320,
    "tr": true,
    "imp": [
     "ring"
    ],
    "shk": 0,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": 0.1,
    "sg": {
     "g": "vortexLift",
     "sh": "sparkle",
     "k": 1.01,
     "dir": -1
    }
   }
  },
  {
   "id": "normal_02",
   "name": "ぺちぺちビンタ",
   "type": "normal",
   "kind": "attack",
   "power": 45,
   "tier": 1,
   "target": "random",
   "missRisk": 0.0,
   "desc": "ランダムな相手に威力45の攻撃。",
   "fx": "star",
   "fxs": {
    "car": "proj",
    "pre": "charge",
    "sh": "ring",
    "ish": "ring",
    "c": [
     "#c8b98a",
     "#e0d6c0",
     "#ffffff"
    ],
    "n": 1,
    "sz": 9,
    "path": "line",
    "dur": 280,
    "tr": true,
    "imp": [
     "petals"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.29,
    "sg": {
     "g": "storm",
     "sh": "square",
     "k": 0.83,
     "dir": 1
    }
   }
  },
  {
   "id": "normal_03",
   "name": "ピンポイントアタック",
   "type": "normal",
   "kind": "attack",
   "power": 50,
   "tier": 2,
   "target": "lowest",
   "missRisk": 0.1,
   "desc": "一番HPが少ない相手に威力50の攻撃。",
   "fx": "star",
   "fxs": {
    "car": "beam",
    "pre": "none",
    "sh": "star",
    "ish": "sparkle",
    "c": [
     "#ffffff",
     "#fff6d6",
     "#e0d6c0"
    ],
    "n": 3,
    "sz": 9,
    "path": "wave",
    "dur": 240,
    "tr": false,
    "imp": [
     "stars"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.36,
    "sg": {
     "g": "vortexOut",
     "sh": "circle",
     "k": 0.87,
     "dir": -1
    }
   }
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
   "fx": "punch",
   "fxs": {
    "car": "fist",
    "pre": "spin",
    "sh": "circle",
    "ish": "sparkle",
    "c": [
     "#c8b98a",
     "#e0d6c0",
     "#ffe9a8"
    ],
    "n": 2,
    "sz": 10,
    "path": "line",
    "dur": 420,
    "tr": false,
    "imp": [
     "ring"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.05,
    "sg": {
     "g": "wave",
     "sh": "circle",
     "k": 0.9,
     "dir": 1
    }
   }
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
   "fx": "star",
   "fxs": {
    "car": "spiral",
    "pre": "none",
    "sh": "sparkle",
    "ish": "ring",
    "c": [
     "#e0d6c0",
     "#f2e6c8",
     "#ffe9a8"
    ],
    "n": 2,
    "sz": 10,
    "path": "loop",
    "dur": 360,
    "tr": true,
    "imp": [
     "shatter",
     "spiral"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": 0.36,
    "sg": {
     "g": "cross",
     "sh": "square",
     "k": 0.99,
     "dir": -1
    }
   }
  },
  {
   "id": "normal_06",
   "name": "ずっしりボディ",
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
   "fx": "star",
   "fxs": {
    "car": "volley",
    "pre": "none",
    "sh": "sparkle",
    "ish": "circle",
    "c": [
     "#ffe9a8",
     "#c8b98a",
     "#e0d6c0"
    ],
    "n": 5,
    "sz": 12,
    "path": "wave",
    "dur": 320,
    "tr": true,
    "imp": [
     "splash",
     "ring"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 1,
    "spin": 0.23,
    "sg": {
     "g": "spikes",
     "sh": "star",
     "k": 0.97,
     "dir": 1
    }
   }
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
   "fx": "star",
   "fxs": {
    "car": "proj",
    "pre": "jump",
    "sh": "star",
    "ish": "sparkle",
    "c": [
     "#c8b98a",
     "#fff6d6",
     "#ffffff"
    ],
    "n": 4,
    "sz": 13,
    "path": "arc",
    "dur": 420,
    "tr": true,
    "imp": [
     "implode",
     "burst"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 2,
    "spin": 0.08,
    "sg": {
     "g": "eyes",
     "sh": "circle",
     "k": 1.2,
     "dir": 1
    }
   }
  },
  {
   "id": "normal_08",
   "name": "ちからをためる",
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
   "fx": "buff",
   "fxs": {
    "car": "up",
    "pre": "spin",
    "sh": "star",
    "ish": "star",
    "c": [
     "#c8b98a",
     "#ffffff",
     "#f2e6c8"
    ],
    "n": 2,
    "sz": 7,
    "path": "arc",
    "dur": 360,
    "tr": true,
    "imp": [
     "implode"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.3,
    "sg": {
     "g": "swell",
     "sh": "ring",
     "k": 0.86,
     "dir": 1
    }
   }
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
   "fx": "buff",
   "fxs": {
    "car": "up",
    "pre": "none",
    "sh": "ring",
    "ish": "ring",
    "c": [
     "#ffe9a8",
     "#f2e6c8",
     "#ffffff"
    ],
    "n": 2,
    "sz": 11,
    "path": "arc",
    "dur": 240,
    "tr": true,
    "imp": [
     "shatter"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": 0.05,
    "sg": {
     "g": "fountain",
     "sh": "circle",
     "k": 0.81,
     "dir": -1
    }
   }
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
   "fx": "heal",
   "fxs": {
    "car": "up",
    "pre": "spin",
    "sh": "ring",
    "ish": "ring",
    "c": [
     "#fff6d6",
     "#f2e6c8",
     "#c8b98a"
    ],
    "n": 2,
    "sz": 13,
    "path": "line",
    "dur": 240,
    "tr": true,
    "imp": [
     "shock",
     "explode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.18,
    "sg": {
     "g": "nova",
     "sh": "circle",
     "k": 1.16,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力40の攻撃。10%でねっしょうにする。",
   "fx": "fireball",
   "fxs": {
    "car": "beam",
    "pre": "charge",
    "sh": "flame",
    "ish": "circle",
    "c": [
     "#c8200f",
     "#fff2b0",
     "#ff7a1a"
    ],
    "n": 3,
    "sz": 9,
    "path": "line",
    "dur": 420,
    "tr": false,
    "imp": [
     "splash"
    ],
    "shk": 0,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.12,
    "sg": {
     "g": "breath",
     "sh": "star",
     "k": 1.07,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力55の攻撃。10%でねっしょうにする。",
   "fx": "claw",
   "fxs": {
    "car": "slashes",
    "pre": "shake",
    "sh": "flame",
    "ish": "flame",
    "c": [
     "#c8200f",
     "#ffb02e",
     "#fff2b0"
    ],
    "n": 2,
    "sz": 12,
    "path": "arc",
    "dur": 280,
    "tr": true,
    "imp": [
     "implode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.12,
    "sg": {
     "g": "swell",
     "sh": "sparkle",
     "k": 0.97,
     "dir": 1
    }
   }
  },
  {
   "id": "fire_03",
   "name": "あつかぜブレス",
   "type": "fire",
   "kind": "attack",
   "power": 50,
   "tier": 2,
   "target": "all",
   "missRisk": 0.1,
   "desc": "相手全体に威力50の攻撃。",
   "fx": "flame",
   "fxs": {
    "car": "rain",
    "pre": "none",
    "sh": "flame",
    "ish": "circle",
    "c": [
     "#c8200f",
     "#ffb02e",
     "#ffe15a"
    ],
    "n": 6,
    "sz": 12,
    "path": "wave",
    "dur": 360,
    "tr": true,
    "imp": [
     "shock"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.33,
    "sg": {
     "g": "vortexLift",
     "sh": "circle",
     "k": 1.21,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力75の攻撃。15%でねっしょうにする。",
   "fx": "fireball",
   "fxs": {
    "car": "volley",
    "pre": "stretch",
    "sh": "star",
    "ish": "flame",
    "c": [
     "#ffb02e",
     "#fff2b0",
     "#ff3b1f"
    ],
    "n": 4,
    "sz": 11,
    "path": "zig",
    "dur": 240,
    "tr": true,
    "imp": [
     "explode",
     "splash"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.24,
    "sg": {
     "g": "eyes",
     "sh": "star",
     "k": 0.85,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力90の攻撃。20%でねっしょうにする。",
   "fx": "blast",
   "fxs": {
    "car": "proj",
    "pre": "none",
    "sh": "star",
    "ish": "circle",
    "c": [
     "#ffb02e",
     "#c8200f",
     "#ff3b1f"
    ],
    "n": 4,
    "sz": 14,
    "path": "line",
    "dur": 420,
    "tr": true,
    "imp": [
     "ring",
     "implode"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": -0.08,
    "sg": {
     "g": "crescents",
     "sh": "square",
     "k": 0.86,
     "dir": 1
    }
   }
  },
  {
   "id": "fire_06",
   "name": "ほのおのたつまき",
   "type": "fire",
   "kind": "attack",
   "power": 75,
   "tier": 4,
   "target": "all",
   "missRisk": 0.55,
   "status": "burn",
   "chance": 0.1,
   "desc": "相手全体に威力75の攻撃。10%でねっしょうにする。",
   "fx": "flame",
   "fxs": {
    "car": "rise",
    "pre": "none",
    "sh": "circle",
    "ish": "flame",
    "c": [
     "#ffb02e",
     "#c8200f",
     "#ff3b1f"
    ],
    "n": 6,
    "sz": 14,
    "path": "zig",
    "dur": 280,
    "tr": true,
    "imp": [
     "cross",
     "stars"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": 0.36,
    "sg": {
     "g": "vortexIn",
     "sh": "sparkle",
     "k": 1.16,
     "dir": 1
    }
   }
  },
  {
   "id": "fire_07",
   "name": "メテオフレア",
   "type": "fire",
   "kind": "attack",
   "power": 125,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "recoil": 0.25,
   "desc": "正面の相手に威力125の攻撃。与えたダメージの25%を受ける。",
   "fx": "blast",
   "fxs": {
    "car": "none",
    "pre": "stretch",
    "sh": "flame",
    "ish": "flame",
    "c": [
     "#ff3b1f",
     "#ffe15a",
     "#ff7a1a"
    ],
    "n": 5,
    "sz": 13,
    "path": "arc",
    "dur": 360,
    "tr": true,
    "imp": [
     "sparks",
     "explode"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 2,
    "spin": 0.39,
    "sg": {
     "g": "stormL",
     "sh": "circle",
     "k": 1.28,
     "dir": 1
    }
   }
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
   "fx": "buff",
   "fxs": {
    "car": "up",
    "pre": "glow",
    "sh": "star",
    "ish": "flame",
    "c": [
     "#fff2b0",
     "#ff3b1f",
     "#ffb02e"
    ],
    "n": 4,
    "sz": 9,
    "path": "line",
    "dur": 420,
    "tr": true,
    "imp": [
     "cross",
     "stars"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.24,
    "sg": {
     "g": "nova",
     "sh": "flame",
     "k": 0.86,
     "dir": 1
    }
   }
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
   "desc": "正面の相手を85%の確率でねっしょうにする。",
   "fx": "status",
   "fxs": {
    "car": "mist",
    "pre": "glow",
    "sh": "flame",
    "ish": "flame",
    "c": [
     "#c8200f",
     "#ff7a1a",
     "#ffe15a"
    ],
    "n": 2,
    "sz": 10,
    "path": "line",
    "dur": 280,
    "tr": true,
    "imp": [
     "sparks"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.1,
    "sg": {
     "g": "rings",
     "sh": "square",
     "k": 0.83,
     "dir": -1
    }
   }
  },
  {
   "id": "water_01",
   "name": "みずしぶき",
   "type": "water",
   "kind": "attack",
   "power": 45,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "desc": "正面の相手に威力45の攻撃。",
   "fx": "bubble",
   "fxs": {
    "car": "beam",
    "pre": "none",
    "sh": "circle",
    "ish": "drop",
    "c": [
     "#8fd6ff",
     "#1f6fe0",
     "#ffffff"
    ],
    "n": 3,
    "sz": 7,
    "path": "line",
    "dur": 240,
    "tr": true,
    "imp": [
     "shock"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.31,
    "sg": {
     "g": "rings",
     "sh": "drop",
     "k": 0.76,
     "dir": -1
    }
   }
  },
  {
   "id": "water_02",
   "name": "みずのやいば",
   "type": "water",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "crit": true,
   "desc": "正面の相手に威力55の攻撃。クリティカルが出やすい。",
   "fx": "slash",
   "fxs": {
    "car": "slashes",
    "pre": "shake",
    "sh": "bubble",
    "ish": "drop",
    "c": [
     "#ffffff",
     "#2a4fb0",
     "#1f6fe0"
    ],
    "n": 4,
    "sz": 11,
    "path": "arc",
    "dur": 420,
    "tr": true,
    "imp": [
     "burst"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.3,
    "sg": {
     "g": "wave",
     "sh": "sparkle",
     "k": 0.99,
     "dir": -1
    }
   }
  },
  {
   "id": "water_03",
   "name": "うずまきながし",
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
   "fx": "wave",
   "fxs": {
    "car": "rain",
    "pre": "glow",
    "sh": "drop",
    "ish": "drop",
    "c": [
     "#ffffff",
     "#2a4fb0",
     "#3fa9f5"
    ],
    "n": 5,
    "sz": 11,
    "path": "line",
    "dur": 360,
    "tr": false,
    "imp": [
     "implode",
     "stars"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.18,
    "sg": {
     "g": "stormL",
     "sh": "sparkle",
     "k": 0.81,
     "dir": 1
    }
   }
  },
  {
   "id": "water_04",
   "name": "すいりゅうほう",
   "type": "water",
   "kind": "attack",
   "power": 90,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "desc": "正面の相手に威力90の攻撃。",
   "fx": "bubble",
   "fxs": {
    "car": "beam",
    "pre": "glow",
    "sh": "bubble",
    "ish": "circle",
    "c": [
     "#8fd6ff",
     "#ffffff",
     "#2a4fb0"
    ],
    "n": 5,
    "sz": 10,
    "path": "line",
    "dur": 280,
    "tr": false,
    "imp": [
     "splash",
     "ring"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 1,
    "spin": -0.29,
    "sg": {
     "g": "vortexIn",
     "sh": "circle",
     "k": 0.94,
     "dir": -1
    }
   }
  },
  {
   "id": "water_05",
   "name": "しぶきアタック",
   "type": "water",
   "kind": "attack",
   "power": 70,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "desc": "正面の相手に威力70の攻撃。",
   "fx": "bubble",
   "fxs": {
    "car": "proj",
    "pre": "none",
    "sh": "drop",
    "ish": "circle",
    "c": [
     "#2a4fb0",
     "#ffffff",
     "#d8f3ff"
    ],
    "n": 3,
    "sz": 11,
    "path": "line",
    "dur": 360,
    "tr": true,
    "imp": [
     "sparks",
     "explode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": 0.06,
    "sg": {
     "g": "vortexLift",
     "sh": "drop",
     "k": 0.77,
     "dir": -1
    }
   }
  },
  {
   "id": "water_06",
   "name": "だいかいしょう",
   "type": "water",
   "kind": "attack",
   "power": 85,
   "tier": 5,
   "target": "all",
   "missRisk": 0.8,
   "desc": "相手全体に威力85の攻撃。",
   "fx": "wave",
   "fxs": {
    "car": "rain",
    "pre": "glow",
    "sh": "drop",
    "ish": "circle",
    "c": [
     "#8fd6ff",
     "#2a4fb0",
     "#ffffff"
    ],
    "n": 5,
    "sz": 14,
    "path": "wave",
    "dur": 420,
    "tr": true,
    "imp": [
     "cross",
     "spiral"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 2,
    "spin": 0.11,
    "sg": {
     "g": "vortexOut",
     "sh": "bubble",
     "k": 0.96,
     "dir": 1
    }
   }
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
   "fx": "heal",
   "fxs": {
    "car": "up",
    "pre": "none",
    "sh": "drop",
    "ish": "drop",
    "c": [
     "#1f6fe0",
     "#3fa9f5",
     "#8fd6ff"
    ],
    "n": 4,
    "sz": 11,
    "path": "zig",
    "dur": 280,
    "tr": true,
    "imp": [
     "shatter",
     "ring"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.07,
    "sg": {
     "g": "nova",
     "sh": "drop",
     "k": 1.12,
     "dir": -1
    }
   }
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
   "fx": "debuff",
   "fxs": {
    "car": "down",
    "pre": "none",
    "sh": "circle",
    "ish": "drop",
    "c": [
     "#ffffff",
     "#8fd6ff",
     "#1f6fe0"
    ],
    "n": 3,
    "sz": 11,
    "path": "loop",
    "dur": 280,
    "tr": true,
    "imp": [
     "sparks"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.18,
    "sg": {
     "g": "fountain",
     "sh": "bubble",
     "k": 1.25,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力40の攻撃。クリティカルが出やすい。",
   "fx": "slash",
   "fxs": {
    "car": "slashes",
    "pre": "charge",
    "sh": "leaf",
    "ish": "petal",
    "c": [
     "#f7e36b",
     "#7ee06a",
     "#2f8a2a"
    ],
    "n": 1,
    "sz": 9,
    "path": "line",
    "dur": 280,
    "tr": true,
    "imp": [
     "explode"
    ],
    "shk": 0,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": 0.03,
    "sg": {
     "g": "chain",
     "sh": "star",
     "k": 1.08,
     "dir": 1
    }
   }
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
   "fx": "drain",
   "fxs": {
    "car": "drain",
    "pre": "jump",
    "sh": "leaf",
    "ish": "circle",
    "c": [
     "#c8f59a",
     "#f7e36b",
     "#2f8a2a"
    ],
    "n": 3,
    "sz": 10,
    "path": "wave",
    "dur": 420,
    "tr": false,
    "imp": [
     "spiral"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.18,
    "sg": {
     "g": "rush",
     "sh": "star",
     "k": 1.18,
     "dir": 1
    }
   }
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
   "fx": "leaf",
   "fxs": {
    "car": "proj",
    "pre": "none",
    "sh": "leaf",
    "ish": "petal",
    "c": [
     "#2f8a2a",
     "#7ee06a",
     "#ff9ac8"
    ],
    "n": 3,
    "sz": 12,
    "path": "wave",
    "dur": 320,
    "tr": true,
    "imp": [
     "cross"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.17,
    "sg": {
     "g": "rain",
     "sh": "sparkle",
     "k": 0.95,
     "dir": -1
    }
   }
  },
  {
   "id": "grass_04",
   "name": "はなびらのあらし",
   "type": "grass",
   "kind": "attack",
   "power": 60,
   "tier": 3,
   "target": "all",
   "missRisk": 0.3,
   "desc": "相手全体に威力60の攻撃。",
   "fx": "petal",
   "fxs": {
    "car": "converge",
    "pre": "stretch",
    "sh": "circle",
    "ish": "circle",
    "c": [
     "#ff9ac8",
     "#7ee06a",
     "#c8f59a"
    ],
    "n": 4,
    "sz": 10,
    "path": "arc",
    "dur": 320,
    "tr": true,
    "imp": [
     "shock",
     "implode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.32,
    "sg": {
     "g": "breath",
     "sh": "star",
     "k": 0.96,
     "dir": -1
    }
   }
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
   "fx": "drain",
   "fxs": {
    "car": "drain",
    "pre": "charge",
    "sh": "circle",
    "ish": "leaf",
    "c": [
     "#c8f59a",
     "#f7e36b",
     "#49b843"
    ],
    "n": 3,
    "sz": 12,
    "path": "arc",
    "dur": 280,
    "tr": true,
    "imp": [
     "explode",
     "petals"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": 0.23,
    "sg": {
     "g": "eyes",
     "sh": "leaf",
     "k": 0.99,
     "dir": 1
    }
   }
  },
  {
   "id": "grass_06",
   "name": "じゅかいのいかり",
   "type": "grass",
   "kind": "attack",
   "power": 95,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "desc": "正面の相手に威力95の攻撃。",
   "fx": "leaf",
   "fxs": {
    "car": "beam",
    "pre": "glow",
    "sh": "leaf",
    "ish": "circle",
    "c": [
     "#2f8a2a",
     "#c8f59a",
     "#ff9ac8"
    ],
    "n": 4,
    "sz": 13,
    "path": "zig",
    "dur": 420,
    "tr": true,
    "imp": [
     "sparks",
     "splash"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": 0.34,
    "sg": {
     "g": "crescents",
     "sh": "star",
     "k": 0.96,
     "dir": 1
    }
   }
  },
  {
   "id": "grass_07",
   "name": "ひだまりほう",
   "type": "grass",
   "kind": "attack",
   "power": 115,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "desc": "正面の相手に威力115の攻撃。",
   "fx": "leaf",
   "fxs": {
    "car": "proj",
    "pre": "shake",
    "sh": "leaf",
    "ish": "leaf",
    "c": [
     "#ff9ac8",
     "#49b843",
     "#7ee06a"
    ],
    "n": 3,
    "sz": 15,
    "path": "wave",
    "dur": 320,
    "tr": true,
    "imp": [
     "stars",
     "spiral"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 2,
    "spin": -0.13,
    "sg": {
     "g": "vortexOut",
     "sh": "sparkle",
     "k": 1.04,
     "dir": -1
    }
   }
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
   "fx": "heal",
   "fxs": {
    "car": "up",
    "pre": "none",
    "sh": "petal",
    "ish": "petal",
    "c": [
     "#c8f59a",
     "#ff9ac8",
     "#2f8a2a"
    ],
    "n": 4,
    "sz": 10,
    "path": "loop",
    "dur": 280,
    "tr": false,
    "imp": [
     "shatter",
     "burst"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.38,
    "sg": {
     "g": "fountain",
     "sh": "circle",
     "k": 0.78,
     "dir": -1
    }
   }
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
   "desc": "正面の相手を75%の確率ですいみんにする。",
   "fx": "status",
   "fxs": {
    "car": "mist",
    "pre": "glow",
    "sh": "circle",
    "ish": "leaf",
    "c": [
     "#2f8a2a",
     "#49b843",
     "#c8f59a"
    ],
    "n": 2,
    "sz": 10,
    "path": "line",
    "dur": 420,
    "tr": true,
    "imp": [
     "shatter",
     "explode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.35,
    "sg": {
     "g": "spiralOut",
     "sh": "square",
     "k": 1.06,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力40の攻撃。10%でしびれにする。",
   "fx": "spark",
   "fxs": {
    "car": "beam",
    "pre": "none",
    "sh": "star",
    "ish": "star",
    "c": [
     "#b8f0ff",
     "#ffffff",
     "#fff27a"
    ],
    "n": 1,
    "sz": 7,
    "path": "line",
    "dur": 420,
    "tr": true,
    "imp": [
     "burst"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.28,
    "sg": {
     "g": "vortexLift",
     "sh": "line",
     "k": 0.88,
     "dir": -1
    }
   }
  },
  {
   "id": "electric_02",
   "name": "スパークボール",
   "type": "electric",
   "kind": "attack",
   "power": 50,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "desc": "正面の相手に威力50の攻撃。",
   "fx": "spark",
   "fxs": {
    "car": "proj",
    "pre": "none",
    "sh": "spark",
    "ish": "spark",
    "c": [
     "#b8f0ff",
     "#ffa800",
     "#ffd000"
    ],
    "n": 2,
    "sz": 10,
    "path": "wave",
    "dur": 420,
    "tr": true,
    "imp": [
     "ring"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.05,
    "sg": {
     "g": "breath",
     "sh": "square",
     "k": 1.25,
     "dir": -1
    }
   }
  },
  {
   "id": "electric_03",
   "name": "いなびかりウェーブ",
   "type": "electric",
   "kind": "attack",
   "power": 55,
   "tier": 3,
   "target": "all",
   "missRisk": 0.3,
   "status": "paralyze",
   "chance": 0.1,
   "desc": "相手全体に威力55の攻撃。10%でしびれにする。",
   "fx": "thunder",
   "fxs": {
    "car": "beam",
    "pre": "none",
    "sh": "line",
    "ish": "star",
    "c": [
     "#ffffff",
     "#ffe94a",
     "#fff27a"
    ],
    "n": 4,
    "sz": 10,
    "path": "loop",
    "dur": 360,
    "tr": true,
    "imp": [
     "shatter",
     "ring"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.19,
    "sg": {
     "g": "column",
     "sh": "line",
     "k": 1.09,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力70の攻撃。10%でしびれにする。",
   "fx": "kick",
   "fxs": {
    "car": "kick",
    "pre": "none",
    "sh": "line",
    "ish": "line",
    "c": [
     "#b8f0ff",
     "#ffa800",
     "#ffe94a"
    ],
    "n": 4,
    "sz": 13,
    "path": "arc",
    "dur": 360,
    "tr": true,
    "imp": [
     "cross",
     "burst"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.0,
    "sg": {
     "g": "bind",
     "sh": "circle",
     "k": 1.23,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力90の攻撃。10%でしびれにする。",
   "fx": "beam",
   "fxs": {
    "car": "beam",
    "pre": "glow",
    "sh": "line",
    "ish": "spark",
    "c": [
     "#b8f0ff",
     "#ffe94a",
     "#ffffff"
    ],
    "n": 5,
    "sz": 13,
    "path": "loop",
    "dur": 420,
    "tr": false,
    "imp": [
     "spiral",
     "explode"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": 0.35,
    "sg": {
     "g": "cracks",
     "sh": "spark",
     "k": 1.22,
     "dir": 1
    }
   }
  },
  {
   "id": "electric_06",
   "name": "ギガボルテージ",
   "type": "electric",
   "kind": "attack",
   "power": 115,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "recoil": 0.25,
   "desc": "正面の相手に威力115の攻撃。与えたダメージの25%を受ける。",
   "fx": "spark",
   "fxs": {
    "car": "volley",
    "pre": "stretch",
    "sh": "star",
    "ish": "spark",
    "c": [
     "#ffd000",
     "#b8f0ff",
     "#ffffff"
    ],
    "n": 5,
    "sz": 14,
    "path": "arc",
    "dur": 360,
    "tr": true,
    "imp": [
     "splash",
     "sparks"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 2,
    "spin": 0.13,
    "sg": {
     "g": "spikes",
     "sh": "star",
     "k": 0.98,
     "dir": 1
    }
   }
  },
  {
   "id": "electric_07",
   "name": "でんりょくをためる",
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
   "fx": "buff",
   "fxs": {
    "car": "up",
    "pre": "none",
    "sh": "star",
    "ish": "sparkle",
    "c": [
     "#ffa800",
     "#ffffff",
     "#fff27a"
    ],
    "n": 2,
    "sz": 11,
    "path": "loop",
    "dur": 240,
    "tr": true,
    "imp": [
     "shatter",
     "sparks"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.05,
    "sg": {
     "g": "storm",
     "sh": "square",
     "k": 0.97,
     "dir": 1
    }
   }
  },
  {
   "id": "electric_08",
   "name": "しびれのひかり",
   "type": "electric",
   "kind": "inflict",
   "power": 0,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "status": "paralyze",
   "chance": 0.9,
   "desc": "正面の相手を90%の確率でしびれにする。",
   "fx": "status",
   "fxs": {
    "car": "mist",
    "pre": "none",
    "sh": "sparkle",
    "ish": "line",
    "c": [
     "#b8f0ff",
     "#ffa800",
     "#ffe94a"
    ],
    "n": 2,
    "sz": 10,
    "path": "line",
    "dur": 240,
    "tr": true,
    "imp": [
     "shatter"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.13,
    "sg": {
     "g": "halo",
     "sh": "spark",
     "k": 1.01,
     "dir": 1
    }
   }
  },
  {
   "id": "ice_01",
   "name": "つららパンチ",
   "type": "ice",
   "kind": "attack",
   "power": 35,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "desc": "正面の相手に威力35の攻撃。",
   "fx": "punch",
   "fxs": {
    "car": "fist",
    "pre": "jump",
    "sh": "crystal",
    "ish": "square",
    "c": [
     "#e8fbff",
     "#d8f6ff",
     "#bff6ff"
    ],
    "n": 3,
    "sz": 8,
    "path": "arc",
    "dur": 280,
    "tr": false,
    "imp": [
     "cross"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.21,
    "sg": {
     "g": "column",
     "sh": "circle",
     "k": 1.23,
     "dir": -1
    }
   }
  },
  {
   "id": "ice_02",
   "name": "しもふりブレス",
   "type": "ice",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "status": "freeze",
   "chance": 0.1,
   "desc": "正面の相手に威力55の攻撃。10%でとうけつにする。",
   "fx": "ice",
   "fxs": {
    "car": "spiral",
    "pre": "charge",
    "sh": "crystal",
    "ish": "crystal",
    "c": [
     "#ffffff",
     "#d8f6ff",
     "#5ab8d8"
    ],
    "n": 3,
    "sz": 10,
    "path": "line",
    "dur": 420,
    "tr": true,
    "imp": [
     "burst"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.39,
    "sg": {
     "g": "vortexLift",
     "sh": "square",
     "k": 1.04,
     "dir": 1
    }
   }
  },
  {
   "id": "ice_03",
   "name": "きらめくこおりつぶ",
   "type": "ice",
   "kind": "attack",
   "power": 55,
   "tier": 3,
   "target": "all",
   "missRisk": 0.3,
   "status": "freeze",
   "chance": 0.1,
   "desc": "相手全体に威力55の攻撃。10%でとうけつにする。",
   "fx": "snow",
   "fxs": {
    "car": "rain",
    "pre": "glow",
    "sh": "square",
    "ish": "crystal",
    "c": [
     "#e8fbff",
     "#bff6ff",
     "#5ab8d8"
    ],
    "n": 4,
    "sz": 13,
    "path": "arc",
    "dur": 280,
    "tr": true,
    "imp": [
     "implode",
     "shock"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.25,
    "sg": {
     "g": "rush",
     "sh": "square",
     "k": 0.8,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力70の攻撃。クリティカルが出やすい。",
   "fx": "slash",
   "fxs": {
    "car": "slashes",
    "pre": "none",
    "sh": "crystal",
    "ish": "square",
    "c": [
     "#bff6ff",
     "#ffffff",
     "#d8f6ff"
    ],
    "n": 4,
    "sz": 9,
    "path": "wave",
    "dur": 420,
    "tr": true,
    "imp": [
     "petals",
     "stars"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.09,
    "sg": {
     "g": "chain",
     "sh": "sparkle",
     "k": 1.25,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力90の攻撃。10%でとうけつにする。",
   "fx": "ice",
   "fxs": {
    "car": "proj",
    "pre": "none",
    "sh": "square",
    "ish": "shard",
    "c": [
     "#e8fbff",
     "#bff6ff",
     "#ffffff"
    ],
    "n": 4,
    "sz": 12,
    "path": "line",
    "dur": 280,
    "tr": true,
    "imp": [
     "ring",
     "petals"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": -0.38,
    "sg": {
     "g": "spikes",
     "sh": "crystal",
     "k": 0.83,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力115の攻撃。20%でとうけつにする。",
   "fx": "ice",
   "fxs": {
    "car": "spiral",
    "pre": "glow",
    "sh": "shard",
    "ish": "crystal",
    "c": [
     "#5ab8d8",
     "#7fd8e8",
     "#ffffff"
    ],
    "n": 3,
    "sz": 13,
    "path": "line",
    "dur": 360,
    "tr": false,
    "imp": [
     "shock",
     "shatter"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 2,
    "spin": 0.22,
    "sg": {
     "g": "nova",
     "sh": "sparkle",
     "k": 1.16,
     "dir": 1
    }
   }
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
   "fx": "buff",
   "fxs": {
    "car": "up",
    "pre": "spin",
    "sh": "shard",
    "ish": "shard",
    "c": [
     "#bff6ff",
     "#ffffff",
     "#e8fbff"
    ],
    "n": 3,
    "sz": 9,
    "path": "arc",
    "dur": 320,
    "tr": true,
    "imp": [
     "burst"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.32,
    "sg": {
     "g": "halo",
     "sh": "shard",
     "k": 0.91,
     "dir": -1
    }
   }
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
    "atk": -1
   },
   "desc": "相手全員のこうげきを1段階下げる。",
   "fx": "debuff",
   "fxs": {
    "car": "down",
    "pre": "spin",
    "sh": "square",
    "ish": "shard",
    "c": [
     "#ffffff",
     "#e8fbff",
     "#bff6ff"
    ],
    "n": 3,
    "sz": 11,
    "path": "line",
    "dur": 320,
    "tr": true,
    "imp": [
     "explode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.16,
    "sg": {
     "g": "rings",
     "sh": "shard",
     "k": 0.96,
     "dir": -1
    }
   }
  },
  {
   "id": "fighting_01",
   "name": "パンチラッシュ",
   "type": "fighting",
   "kind": "attack",
   "power": 30,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "desc": "正面の相手に威力30の攻撃。",
   "fx": "punch",
   "fxs": {
    "car": "fist",
    "pre": "jump",
    "sh": "sparkle",
    "ish": "circle",
    "c": [
     "#c22e28",
     "#ffffff",
     "#ffe0c0"
    ],
    "n": 2,
    "sz": 8,
    "path": "zig",
    "dur": 320,
    "tr": false,
    "imp": [
     "sparks"
    ],
    "shk": 0,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.09,
    "sg": {
     "g": "eyes",
     "sh": "circle",
     "k": 0.83,
     "dir": -1
    }
   }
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
   "fx": "kick",
   "fxs": {
    "car": "kick",
    "pre": "jump",
    "sh": "sparkle",
    "ish": "circle",
    "c": [
     "#ffe0c0",
     "#ff8a3a",
     "#c22e28"
    ],
    "n": 1,
    "sz": 9,
    "path": "line",
    "dur": 360,
    "tr": false,
    "imp": [
     "explode"
    ],
    "shk": 0,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": 0.34,
    "sg": {
     "g": "storm",
     "sh": "star",
     "k": 0.83,
     "dir": -1
    }
   }
  },
  {
   "id": "fighting_03",
   "name": "せいけんづき",
   "type": "fighting",
   "kind": "attack",
   "power": 65,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "desc": "正面の相手に威力65の攻撃。",
   "fx": "punch",
   "fxs": {
    "car": "fist",
    "pre": "none",
    "sh": "star",
    "ish": "star",
    "c": [
     "#ffffff",
     "#ffe0c0",
     "#ff8a3a"
    ],
    "n": 2,
    "sz": 11,
    "path": "zig",
    "dur": 320,
    "tr": false,
    "imp": [
     "explode"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.29,
    "sg": {
     "g": "bind",
     "sh": "square",
     "k": 0.75,
     "dir": -1
    }
   }
  },
  {
   "id": "fighting_04",
   "name": "せんぷうげり",
   "type": "fighting",
   "kind": "attack",
   "power": 75,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "crit": true,
   "desc": "正面の相手に威力75の攻撃。クリティカルが出やすい。",
   "fx": "kick",
   "fxs": {
    "car": "kick",
    "pre": "glow",
    "sh": "ring",
    "ish": "circle",
    "c": [
     "#ffd23f",
     "#ffffff",
     "#e0322b"
    ],
    "n": 2,
    "sz": 10,
    "path": "loop",
    "dur": 360,
    "tr": true,
    "imp": [
     "cross",
     "shatter"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.07,
    "sg": {
     "g": "vortexIn",
     "sh": "circle",
     "k": 0.93,
     "dir": -1
    }
   }
  },
  {
   "id": "fighting_05",
   "name": "はどうしょうてい",
   "type": "fighting",
   "kind": "attack",
   "power": 85,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "desc": "正面の相手に威力85の攻撃。",
   "fx": "punch",
   "fxs": {
    "car": "fist",
    "pre": "none",
    "sh": "star",
    "ish": "circle",
    "c": [
     "#ffffff",
     "#ffe0c0",
     "#e0322b"
    ],
    "n": 3,
    "sz": 14,
    "path": "wave",
    "dur": 240,
    "tr": true,
    "imp": [
     "explode",
     "shock"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 1,
    "spin": 0.28,
    "sg": {
     "g": "ram",
     "sh": "sparkle",
     "k": 0.78,
     "dir": -1
    }
   }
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
   "fx": "punch",
   "fxs": {
    "car": "fist",
    "pre": "jump",
    "sh": "star",
    "ish": "sparkle",
    "c": [
     "#ffe0c0",
     "#ffffff",
     "#c22e28"
    ],
    "n": 3,
    "sz": 11,
    "path": "zig",
    "dur": 320,
    "tr": true,
    "imp": [
     "splash",
     "ring"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": 0.29,
    "sg": {
     "g": "cracks",
     "sh": "sparkle",
     "k": 1.11,
     "dir": -1
    }
   }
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
   "fx": "punch",
   "fxs": {
    "car": "fist",
    "pre": "shake",
    "sh": "circle",
    "ish": "ring",
    "c": [
     "#c22e28",
     "#e0322b",
     "#ffd23f"
    ],
    "n": 5,
    "sz": 13,
    "path": "line",
    "dur": 280,
    "tr": true,
    "imp": [
     "sparks",
     "implode"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 2,
    "spin": 0.2,
    "sg": {
     "g": "column",
     "sh": "square",
     "k": 1.02,
     "dir": 1
    }
   }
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
   "fx": "buff",
   "fxs": {
    "car": "up",
    "pre": "none",
    "sh": "sparkle",
    "ish": "ring",
    "c": [
     "#ffd23f",
     "#c22e28",
     "#ff8a3a"
    ],
    "n": 4,
    "sz": 8,
    "path": "arc",
    "dur": 280,
    "tr": true,
    "imp": [
     "cross"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.27,
    "sg": {
     "g": "spiralOut",
     "sh": "ring",
     "k": 0.81,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力40の攻撃。30%でちゅうどくにする。",
   "fx": "sludge",
   "fxs": {
    "car": "spiral",
    "pre": "none",
    "sh": "circle",
    "ish": "wisp",
    "c": [
     "#e2a8ff",
     "#7c2d9a",
     "#c45bd8"
    ],
    "n": 1,
    "sz": 10,
    "path": "loop",
    "dur": 420,
    "tr": true,
    "imp": [
     "ring"
    ],
    "shk": 0,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.34,
    "sg": {
     "g": "spikes",
     "sh": "star",
     "k": 0.79,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力55の攻撃。20%でちゅうどくにする。",
   "fx": "sludge",
   "fxs": {
    "car": "proj",
    "pre": "jump",
    "sh": "bubble",
    "ish": "bubble",
    "c": [
     "#7ce05a",
     "#b04fd0",
     "#5a1a70"
    ],
    "n": 4,
    "sz": 10,
    "path": "wave",
    "dur": 240,
    "tr": true,
    "imp": [
     "cross"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.15,
    "sg": {
     "g": "vortexIn",
     "sh": "wisp",
     "k": 1.23,
     "dir": 1
    }
   }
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
   "desc": "相手全体に威力50の攻撃。20%でちゅうどくにする。",
   "fx": "blast",
   "fxs": {
    "car": "none",
    "pre": "spin",
    "sh": "bubble",
    "ish": "drop",
    "c": [
     "#e2a8ff",
     "#7ce05a",
     "#5a1a70"
    ],
    "n": 3,
    "sz": 9,
    "path": "arc",
    "dur": 420,
    "tr": true,
    "imp": [
     "explode",
     "shock"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": 0.3,
    "sg": {
     "g": "column",
     "sh": "sparkle",
     "k": 0.83,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力80の攻撃。30%でちゅうどくにする。",
   "fx": "bite",
   "fxs": {
    "car": "bite",
    "pre": "spin",
    "sh": "circle",
    "ish": "bubble",
    "c": [
     "#c45bd8",
     "#b04fd0",
     "#5a1a70"
    ],
    "n": 4,
    "sz": 12,
    "path": "arc",
    "dur": 420,
    "tr": true,
    "imp": [
     "petals",
     "spiral"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 1,
    "spin": -0.38,
    "sg": {
     "g": "meteor",
     "sh": "circle",
     "k": 1.03,
     "dir": 1
    }
   }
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
   "desc": "相手全体に威力85の攻撃。30%でちゅうどくにする。",
   "fx": "poison",
   "fxs": {
    "car": "rain",
    "pre": "none",
    "sh": "wisp",
    "ish": "wisp",
    "c": [
     "#e2a8ff",
     "#c45bd8",
     "#7c2d9a"
    ],
    "n": 5,
    "sz": 12,
    "path": "wave",
    "dur": 320,
    "tr": true,
    "imp": [
     "cross",
     "splash"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 2,
    "spin": -0.11,
    "sg": {
     "g": "wave",
     "sh": "drop",
     "k": 1.3,
     "dir": -1
    }
   }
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
   "desc": "相手全員を60%の確率でちゅうどくにする。",
   "fx": "status",
   "fxs": {
    "car": "mist",
    "pre": "none",
    "sh": "bubble",
    "ish": "circle",
    "c": [
     "#5a1a70",
     "#b04fd0",
     "#7ce05a"
    ],
    "n": 2,
    "sz": 9,
    "path": "loop",
    "dur": 320,
    "tr": true,
    "imp": [
     "shatter",
     "spiral"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.33,
    "sg": {
     "g": "swell",
     "sh": "square",
     "k": 1.14,
     "dir": -1
    }
   }
  },
  {
   "id": "poison_07",
   "name": "ぬるぬるボディ",
   "type": "poison",
   "kind": "buff",
   "power": 0,
   "tier": 2,
   "target": "self",
   "missRisk": 0.1,
   "stats": {
    "def": 1
   },
   "desc": "自分のぼうぎょを1段階上げる。",
   "fx": "buff",
   "fxs": {
    "car": "up",
    "pre": "glow",
    "sh": "drop",
    "ish": "wisp",
    "c": [
     "#e2a8ff",
     "#5a1a70",
     "#b04fd0"
    ],
    "n": 3,
    "sz": 10,
    "path": "line",
    "dur": 280,
    "tr": false,
    "imp": [
     "implode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.21,
    "sg": {
     "g": "halo",
     "sh": "bubble",
     "k": 1.1,
     "dir": -1
    }
   }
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
   "fx": "mud",
   "fxs": {
    "car": "beam",
    "pre": "shake",
    "sh": "rockchip",
    "ish": "circle",
    "c": [
     "#c9a06a",
     "#e2bf65",
     "#6d5a3a"
    ],
    "n": 2,
    "sz": 11,
    "path": "line",
    "dur": 360,
    "tr": true,
    "imp": [
     "stars"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.23,
    "sg": {
     "g": "column",
     "sh": "star",
     "k": 0.84,
     "dir": 1
    }
   }
  },
  {
   "id": "ground_02",
   "name": "ひびわれパンチ",
   "type": "ground",
   "kind": "attack",
   "power": 60,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "desc": "正面の相手に威力60の攻撃。クリティカルが出やすい。",
   "crit": true,
   "fx": "punch",
   "fxs": {
    "car": "fist",
    "pre": "none",
    "sh": "rockchip",
    "ish": "square",
    "c": [
     "#6d5a3a",
     "#a8763e",
     "#f4e7c5"
    ],
    "n": 3,
    "sz": 12,
    "path": "zig",
    "dur": 280,
    "tr": false,
    "imp": [
     "implode"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.24,
    "sg": {
     "g": "ram",
     "sh": "square",
     "k": 1.0,
     "dir": 1
    }
   }
  },
  {
   "id": "ground_03",
   "name": "さじんのうず",
   "type": "ground",
   "kind": "attack",
   "power": 55,
   "tier": 3,
   "target": "all",
   "missRisk": 0.3,
   "desc": "相手全体に威力55の攻撃。",
   "fx": "quake",
   "fxs": {
    "car": "ground",
    "pre": "charge",
    "sh": "circle",
    "ish": "rockchip",
    "c": [
     "#f4e7c5",
     "#6d5a3a",
     "#a8763e"
    ],
    "n": 4,
    "sz": 10,
    "path": "line",
    "dur": 360,
    "tr": false,
    "imp": [
     "splash",
     "shatter"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.36,
    "sg": {
     "g": "rings",
     "sh": "star",
     "k": 1.17,
     "dir": 1
    }
   }
  },
  {
   "id": "ground_04",
   "name": "ほねなげ",
   "type": "ground",
   "kind": "attack",
   "power": 70,
   "tier": 3,
   "target": "random",
   "missRisk": 0.3,
   "desc": "ランダムな相手に威力70の攻撃。",
   "fx": "mud",
   "fxs": {
    "car": "proj",
    "pre": "charge",
    "sh": "circle",
    "ish": "rockchip",
    "c": [
     "#6d5a3a",
     "#c9a06a",
     "#e2bf65"
    ],
    "n": 3,
    "sz": 9,
    "path": "arc",
    "dur": 240,
    "tr": true,
    "imp": [
     "ring",
     "petals"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.07,
    "sg": {
     "g": "spikes",
     "sh": "sparkle",
     "k": 1.29,
     "dir": 1
    }
   }
  },
  {
   "id": "ground_05",
   "name": "グランドクラッシュ",
   "type": "ground",
   "kind": "attack",
   "power": 100,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "desc": "正面の相手に威力100の攻撃。",
   "fx": "blast",
   "fxs": {
    "car": "pillar",
    "pre": "charge",
    "sh": "rockchip",
    "ish": "rockchip",
    "c": [
     "#c9a06a",
     "#6d5a3a",
     "#f4e7c5"
    ],
    "n": 4,
    "sz": 10,
    "path": "loop",
    "dur": 280,
    "tr": true,
    "imp": [
     "sparks",
     "stars"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 1,
    "spin": 0.34,
    "sg": {
     "g": "eyes",
     "sh": "star",
     "k": 0.89,
     "dir": -1
    }
   }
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
   "fx": "quake",
   "fxs": {
    "car": "pillar",
    "pre": "stretch",
    "sh": "rockchip",
    "ish": "rockchip",
    "c": [
     "#e2bf65",
     "#8a5a2e",
     "#f4e7c5"
    ],
    "n": 5,
    "sz": 15,
    "path": "line",
    "dur": 320,
    "tr": true,
    "imp": [
     "splash",
     "spiral"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 2,
    "spin": 0.27,
    "sg": {
     "g": "chain",
     "sh": "square",
     "k": 1.3,
     "dir": -1
    }
   }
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
    "spd": 1
   },
   "desc": "自分のすばやさを1段階上げる。",
   "fx": "buff",
   "fxs": {
    "car": "up",
    "pre": "spin",
    "sh": "rockchip",
    "ish": "rockchip",
    "c": [
     "#8a5a2e",
     "#f4e7c5",
     "#6d5a3a"
    ],
    "n": 3,
    "sz": 9,
    "path": "zig",
    "dur": 360,
    "tr": false,
    "imp": [
     "ring"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": 0.33,
    "sg": {
     "g": "bind",
     "sh": "circle",
     "k": 0.78,
     "dir": 1
    }
   }
  },
  {
   "id": "flying_01",
   "name": "かぜきり",
   "type": "flying",
   "kind": "attack",
   "power": 25,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "desc": "正面の相手に威力25の攻撃。",
   "fx": "wind",
   "fxs": {
    "car": "proj",
    "pre": "jump",
    "sh": "feather",
    "ish": "line",
    "c": [
     "#eef4ff",
     "#8aa8ff",
     "#d8e6ff"
    ],
    "n": 2,
    "sz": 7,
    "path": "zig",
    "dur": 420,
    "tr": true,
    "imp": [
     "petals"
    ],
    "shk": 0,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.15,
    "sg": {
     "g": "bind",
     "sh": "arc",
     "k": 0.79,
     "dir": 1
    }
   }
  },
  {
   "id": "flying_02",
   "name": "そよかぜカッター",
   "type": "flying",
   "kind": "attack",
   "power": 50,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "crit": true,
   "desc": "正面の相手に威力50の攻撃。クリティカルが出やすい。",
   "fx": "slash",
   "fxs": {
    "car": "slashes",
    "pre": "charge",
    "sh": "feather",
    "ish": "arc",
    "c": [
     "#ffffff",
     "#eef4ff",
     "#bfe0ff"
    ],
    "n": 4,
    "sz": 12,
    "path": "arc",
    "dur": 320,
    "tr": true,
    "imp": [
     "shock"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.18,
    "sg": {
     "g": "column",
     "sh": "square",
     "k": 0.83,
     "dir": 1
    }
   }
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
   "fx": "wind",
   "fxs": {
    "car": "volley",
    "pre": "charge",
    "sh": "line",
    "ish": "feather",
    "c": [
     "#ffffff",
     "#bfe0ff",
     "#a98ff3"
    ],
    "n": 4,
    "sz": 12,
    "path": "wave",
    "dur": 420,
    "tr": true,
    "imp": [
     "sparks",
     "explode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.21,
    "sg": {
     "g": "cross",
     "sh": "star",
     "k": 1.06,
     "dir": 1
    }
   }
  },
  {
   "id": "flying_04",
   "name": "せんかいアタック",
   "type": "flying",
   "kind": "attack",
   "power": 80,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "desc": "正面の相手に威力80の攻撃。",
   "fx": "wind",
   "fxs": {
    "car": "volley",
    "pre": "stretch",
    "sh": "arc",
    "ish": "arc",
    "c": [
     "#ffffff",
     "#d8e6ff",
     "#eef4ff"
    ],
    "n": 4,
    "sz": 12,
    "path": "arc",
    "dur": 240,
    "tr": false,
    "imp": [
     "burst",
     "shatter"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": 0.05,
    "sg": {
     "g": "bolts",
     "sh": "line",
     "k": 0.89,
     "dir": 1
    }
   }
  },
  {
   "id": "flying_05",
   "name": "スカイダイブ",
   "type": "flying",
   "kind": "attack",
   "power": 105,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "desc": "正面の相手に威力105の攻撃。",
   "fx": "wind",
   "fxs": {
    "car": "beam",
    "pre": "charge",
    "sh": "line",
    "ish": "line",
    "c": [
     "#bfe0ff",
     "#a98ff3",
     "#eef4ff"
    ],
    "n": 4,
    "sz": 14,
    "path": "arc",
    "dur": 280,
    "tr": true,
    "imp": [
     "shock",
     "stars"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 1,
    "spin": -0.13,
    "sg": {
     "g": "swell",
     "sh": "circle",
     "k": 1.13,
     "dir": 1
    }
   }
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
   "fx": "storm",
   "fxs": {
    "car": "converge",
    "pre": "none",
    "sh": "arc",
    "ish": "arc",
    "c": [
     "#bfe0ff",
     "#a98ff3",
     "#eef4ff"
    ],
    "n": 6,
    "sz": 11,
    "path": "loop",
    "dur": 420,
    "tr": false,
    "imp": [
     "shatter",
     "implode"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 2,
    "spin": -0.36,
    "sg": {
     "g": "vortexIn",
     "sh": "star",
     "k": 0.78,
     "dir": 1
    }
   }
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
   "fx": "buff",
   "fxs": {
    "car": "up",
    "pre": "spin",
    "sh": "line",
    "ish": "feather",
    "c": [
     "#d8e6ff",
     "#bfe0ff",
     "#a98ff3"
    ],
    "n": 3,
    "sz": 12,
    "path": "arc",
    "dur": 280,
    "tr": false,
    "imp": [
     "stars"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.01,
    "sg": {
     "g": "vortexLift",
     "sh": "star",
     "k": 1.17,
     "dir": 1
    }
   }
  },
  {
   "id": "psychic_01",
   "name": "ねんのタッチ",
   "type": "psychic",
   "kind": "attack",
   "power": 20,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "desc": "正面の相手に威力20の攻撃。",
   "fx": "psy",
   "fxs": {
    "car": "beam",
    "pre": "none",
    "sh": "ring",
    "ish": "circle",
    "c": [
     "#ffb3d6",
     "#fff0f8",
     "#ff5fa2"
    ],
    "n": 3,
    "sz": 10,
    "path": "wave",
    "dur": 360,
    "tr": true,
    "imp": [
     "petals"
    ],
    "shk": 0,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.35,
    "sg": {
     "g": "bolts",
     "sh": "square",
     "k": 1.05,
     "dir": 1
    }
   }
  },
  {
   "id": "psychic_02",
   "name": "マインドショット",
   "type": "psychic",
   "kind": "attack",
   "power": 65,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "desc": "正面の相手に威力65の攻撃。クリティカルが出やすい。",
   "crit": true,
   "fx": "psy",
   "fxs": {
    "car": "converge",
    "pre": "jump",
    "sh": "sparkle",
    "ish": "sparkle",
    "c": [
     "#ff5fa2",
     "#ffb3d6",
     "#ff8ac8"
    ],
    "n": 5,
    "sz": 12,
    "path": "arc",
    "dur": 240,
    "tr": false,
    "imp": [
     "cross"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.1,
    "sg": {
     "g": "crescents",
     "sh": "star",
     "k": 1.29,
     "dir": -1
    }
   }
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
   "fx": "beam",
   "fxs": {
    "car": "beam",
    "pre": "none",
    "sh": "circle",
    "ish": "circle",
    "c": [
     "#ff5fa2",
     "#ff8ac8",
     "#a83ad8"
    ],
    "n": 2,
    "sz": 13,
    "path": "arc",
    "dur": 420,
    "tr": true,
    "imp": [
     "splash",
     "shock"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.04,
    "sg": {
     "g": "bind",
     "sh": "ring",
     "k": 1.15,
     "dir": 1
    }
   }
  },
  {
   "id": "psychic_04",
   "name": "ねんどうウェーブ",
   "type": "psychic",
   "kind": "attack",
   "power": 65,
   "tier": 3,
   "target": "all",
   "missRisk": 0.3,
   "desc": "相手全体に威力65の攻撃。",
   "fx": "psy",
   "fxs": {
    "car": "ripple",
    "pre": "charge",
    "sh": "sparkle",
    "ish": "ring",
    "c": [
     "#a83ad8",
     "#fff0f8",
     "#ffb3d6"
    ],
    "n": 3,
    "sz": 11,
    "path": "loop",
    "dur": 320,
    "tr": false,
    "imp": [
     "cross",
     "explode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.13,
    "sg": {
     "g": "spiralOut",
     "sh": "ring",
     "k": 1.15,
     "dir": -1
    }
   }
  },
  {
   "id": "psychic_05",
   "name": "ちょうのうりょくばくは",
   "type": "psychic",
   "kind": "attack",
   "power": 110,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "desc": "正面の相手に威力110の攻撃。",
   "fx": "blast",
   "fxs": {
    "car": "proj",
    "pre": "shake",
    "sh": "star",
    "ish": "star",
    "c": [
     "#fff0f8",
     "#c46bff",
     "#ff5fa2"
    ],
    "n": 3,
    "sz": 10,
    "path": "wave",
    "dur": 280,
    "tr": true,
    "imp": [
     "cross",
     "spiral"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": -0.16,
    "sg": {
     "g": "breath",
     "sh": "square",
     "k": 1.23,
     "dir": -1
    }
   }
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
   "fx": "psy",
   "fxs": {
    "car": "converge",
    "pre": "spin",
    "sh": "star",
    "ish": "star",
    "c": [
     "#fff0f8",
     "#ffb3d6",
     "#a83ad8"
    ],
    "n": 5,
    "sz": 15,
    "path": "zig",
    "dur": 360,
    "tr": false,
    "imp": [
     "shock",
     "spiral"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 2,
    "spin": 0.05,
    "sg": {
     "g": "chain",
     "sh": "circle",
     "k": 0.78,
     "dir": -1
    }
   }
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
    "spd": 2
   },
   "desc": "自分のすばやさを2段階上げる。",
   "fx": "buff",
   "fxs": {
    "car": "up",
    "pre": "none",
    "sh": "star",
    "ish": "circle",
    "c": [
     "#c46bff",
     "#a83ad8",
     "#ff5fa2"
    ],
    "n": 3,
    "sz": 10,
    "path": "loop",
    "dur": 280,
    "tr": false,
    "imp": [
     "shatter"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.3,
    "sg": {
     "g": "rings",
     "sh": "square",
     "k": 1.02,
     "dir": 1
    }
   }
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
   "desc": "正面の相手を70%の確率ですいみんにする。",
   "fx": "status",
   "fxs": {
    "car": "mist",
    "pre": "glow",
    "sh": "ring",
    "ish": "star",
    "c": [
     "#ff5fa2",
     "#ffb3d6",
     "#fff0f8"
    ],
    "n": 3,
    "sz": 10,
    "path": "arc",
    "dur": 240,
    "tr": false,
    "imp": [
     "petals",
     "spiral"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.08,
    "sg": {
     "g": "storm",
     "sh": "ring",
     "k": 1.11,
     "dir": 1
    }
   }
  },
  {
   "id": "bug_01",
   "name": "むしのかみつき",
   "type": "bug",
   "kind": "attack",
   "power": 45,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "desc": "正面の相手に威力45の攻撃。クリティカルが出やすい。",
   "crit": true,
   "fx": "bite",
   "fxs": {
    "car": "bite",
    "pre": "shake",
    "sh": "line",
    "ish": "line",
    "c": [
     "#fff7a0",
     "#3c3c2c",
     "#a6b91a"
    ],
    "n": 2,
    "sz": 10,
    "path": "arc",
    "dur": 280,
    "tr": false,
    "imp": [
     "burst"
    ],
    "shk": 0,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": 0.12,
    "sg": {
     "g": "nova",
     "sh": "line",
     "k": 1.03,
     "dir": -1
    }
   }
  },
  {
   "id": "bug_02",
   "name": "はさみぎり",
   "type": "bug",
   "kind": "attack",
   "power": 35,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "crit": true,
   "desc": "正面の相手に威力35の攻撃。クリティカルが出やすい。",
   "fx": "slash",
   "fxs": {
    "car": "slashes",
    "pre": "none",
    "sh": "square",
    "ish": "square",
    "c": [
     "#7a9a10",
     "#d8e85a",
     "#a6b91a"
    ],
    "n": 3,
    "sz": 9,
    "path": "arc",
    "dur": 280,
    "tr": true,
    "imp": [
     "cross"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.11,
    "sg": {
     "g": "spiralOut",
     "sh": "star",
     "k": 1.29,
     "dir": 1
    }
   }
  },
  {
   "id": "bug_03",
   "name": "はねのざわめき",
   "type": "bug",
   "kind": "attack",
   "power": 45,
   "tier": 3,
   "target": "all",
   "missRisk": 0.3,
   "desc": "相手全体に威力45の攻撃。",
   "fx": "swarm",
   "fxs": {
    "car": "converge",
    "pre": "spin",
    "sh": "square",
    "ish": "square",
    "c": [
     "#d8e85a",
     "#e8f27a",
     "#fff7a0"
    ],
    "n": 4,
    "sz": 12,
    "path": "arc",
    "dur": 280,
    "tr": true,
    "imp": [
     "shock",
     "spiral"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.18,
    "sg": {
     "g": "spikes",
     "sh": "circle",
     "k": 0.84,
     "dir": -1
    }
   }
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
   "desc": "ランダムな相手に威力65の攻撃。20%でちゅうどくにする。",
   "fx": "sting",
   "fxs": {
    "car": "beam",
    "pre": "none",
    "sh": "circle",
    "ish": "line",
    "c": [
     "#3c3c2c",
     "#a6b91a",
     "#7a9a10"
    ],
    "n": 3,
    "sz": 11,
    "path": "wave",
    "dur": 240,
    "tr": true,
    "imp": [
     "explode",
     "implode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.3,
    "sg": {
     "g": "rain",
     "sh": "sparkle",
     "k": 1.27,
     "dir": 1
    }
   }
  },
  {
   "id": "bug_05",
   "name": "おおツノアタック",
   "type": "bug",
   "kind": "attack",
   "power": 90,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "desc": "正面の相手に威力90の攻撃。クリティカルが出やすい。",
   "crit": true,
   "fx": "sting",
   "fxs": {
    "car": "beam",
    "pre": "charge",
    "sh": "leaf",
    "ish": "line",
    "c": [
     "#fff7a0",
     "#e8f27a",
     "#d8e85a"
    ],
    "n": 5,
    "sz": 11,
    "path": "wave",
    "dur": 420,
    "tr": false,
    "imp": [
     "explode",
     "shock"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": -0.31,
    "sg": {
     "g": "cracks",
     "sh": "star",
     "k": 1.03,
     "dir": 1
    }
   }
  },
  {
   "id": "bug_06",
   "name": "むれのいかり",
   "type": "bug",
   "kind": "attack",
   "power": 125,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "desc": "正面の相手に威力125の攻撃。",
   "fx": "sting",
   "fxs": {
    "car": "spiral",
    "pre": "stretch",
    "sh": "leaf",
    "ish": "leaf",
    "c": [
     "#a6b91a",
     "#fff7a0",
     "#d8e85a"
    ],
    "n": 3,
    "sz": 12,
    "path": "arc",
    "dur": 360,
    "tr": true,
    "imp": [
     "ring",
     "splash"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 2,
    "spin": -0.05,
    "sg": {
     "g": "crescents",
     "sh": "star",
     "k": 1.24,
     "dir": -1
    }
   }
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
   "fx": "debuff",
   "fxs": {
    "car": "down",
    "pre": "none",
    "sh": "square",
    "ish": "line",
    "c": [
     "#e8f27a",
     "#a6b91a",
     "#d8e85a"
    ],
    "n": 1,
    "sz": 8,
    "path": "wave",
    "dur": 320,
    "tr": false,
    "imp": [
     "ring"
    ],
    "shk": 0,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.31,
    "sg": {
     "g": "bind",
     "sh": "star",
     "k": 0.88,
     "dir": -1
    }
   }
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
    "def": 1,
    "spd": 1
   },
   "desc": "自分のぼうぎょを1段階・すばやさを1段階上げる。",
   "fx": "buff",
   "fxs": {
    "car": "up",
    "pre": "none",
    "sh": "leaf",
    "ish": "line",
    "c": [
     "#fff7a0",
     "#d8e85a",
     "#e8f27a"
    ],
    "n": 3,
    "sz": 10,
    "path": "line",
    "dur": 320,
    "tr": false,
    "imp": [
     "ring"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": 0.08,
    "sg": {
     "g": "column",
     "sh": "star",
     "k": 1.02,
     "dir": -1
    }
   }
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
   "fx": "rock",
   "fxs": {
    "car": "proj",
    "pre": "glow",
    "sh": "rockchip",
    "ish": "shard",
    "c": [
     "#5a4a2a",
     "#8a7a4a",
     "#6d5a3a"
    ],
    "n": 2,
    "sz": 10,
    "path": "wave",
    "dur": 320,
    "tr": true,
    "imp": [
     "implode"
    ],
    "shk": 0,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": 0.0,
    "sg": {
     "g": "cross",
     "sh": "square",
     "k": 1.04,
     "dir": -1
    }
   }
  },
  {
   "id": "rock_02",
   "name": "おちいしアタック",
   "type": "rock",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "desc": "正面の相手に威力55の攻撃。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fx": "rock",
   "fxs": {
    "car": "proj",
    "pre": "stretch",
    "sh": "shard",
    "ish": "shard",
    "c": [
     "#8a7a4a",
     "#5a4a2a",
     "#d9cc98"
    ],
    "n": 4,
    "sz": 10,
    "path": "wave",
    "dur": 360,
    "tr": false,
    "imp": [
     "shatter"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.36,
    "sg": {
     "g": "bolts",
     "sh": "sparkle",
     "k": 1.0,
     "dir": 1
    }
   }
  },
  {
   "id": "rock_03",
   "name": "がけくずれ",
   "type": "rock",
   "kind": "attack",
   "power": 75,
   "tier": 3,
   "target": "all",
   "missRisk": 0.3,
   "desc": "相手全体に威力75の攻撃。",
   "fx": "rockfall",
   "fxs": {
    "car": "pillar",
    "pre": "spin",
    "sh": "rockchip",
    "ish": "rockchip",
    "c": [
     "#d9cc98",
     "#8a7a4a",
     "#6d5a3a"
    ],
    "n": 2,
    "sz": 11,
    "path": "loop",
    "dur": 420,
    "tr": true,
    "imp": [
     "spiral",
     "explode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.11,
    "sg": {
     "g": "vortexIn",
     "sh": "rockchip",
     "k": 0.8,
     "dir": -1
    }
   }
  },
  {
   "id": "rock_04",
   "name": "とがりいわ",
   "type": "rock",
   "kind": "attack",
   "power": 95,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "crit": true,
   "desc": "正面の相手に威力95の攻撃。クリティカルが出やすい。",
   "fx": "rock",
   "fxs": {
    "car": "proj",
    "pre": "jump",
    "sh": "shard",
    "ish": "rockchip",
    "c": [
     "#5a4a2a",
     "#6d5a3a",
     "#c9b878"
    ],
    "n": 3,
    "sz": 12,
    "path": "zig",
    "dur": 420,
    "tr": true,
    "imp": [
     "splash",
     "shock"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 1,
    "spin": 0.37,
    "sg": {
     "g": "nova",
     "sh": "circle",
     "k": 1.21,
     "dir": -1
    }
   }
  },
  {
   "id": "rock_05",
   "name": "ごろごろタックル",
   "type": "rock",
   "kind": "attack",
   "power": 80,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "desc": "正面の相手に威力80の攻撃。クリティカルが出やすい。",
   "crit": true,
   "fx": "rock",
   "fxs": {
    "car": "proj",
    "pre": "shake",
    "sh": "shard",
    "ish": "rockchip",
    "c": [
     "#b6a136",
     "#d9cc98",
     "#5a4a2a"
    ],
    "n": 2,
    "sz": 10,
    "path": "loop",
    "dur": 320,
    "tr": false,
    "imp": [
     "implode",
     "sparks"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.1,
    "sg": {
     "g": "vortexOut",
     "sh": "shard",
     "k": 1.17,
     "dir": 1
    }
   }
  },
  {
   "id": "rock_06",
   "name": "メテオインパクト",
   "type": "rock",
   "kind": "attack",
   "power": 130,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "recoil": 0.25,
   "desc": "正面の相手に威力130の攻撃。与えたダメージの25%を受ける。",
   "fx": "blast",
   "fxs": {
    "car": "proj",
    "pre": "none",
    "sh": "rockchip",
    "ish": "square",
    "c": [
     "#8a7a4a",
     "#d9cc98",
     "#b6a136"
    ],
    "n": 5,
    "sz": 11,
    "path": "zig",
    "dur": 320,
    "tr": true,
    "imp": [
     "explode",
     "burst"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 2,
    "spin": -0.4,
    "sg": {
     "g": "spikes",
     "sh": "circle",
     "k": 1.3,
     "dir": 1
    }
   }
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
    "atk": 1,
    "def": 1,
    "spd": 1
   },
   "desc": "自分のこうげきを1段階・ぼうぎょを1段階・すばやさを1段階上げる。",
   "fx": "buff",
   "fxs": {
    "car": "up",
    "pre": "glow",
    "sh": "shard",
    "ish": "rockchip",
    "c": [
     "#5a4a2a",
     "#d9cc98",
     "#8a7a4a"
    ],
    "n": 4,
    "sz": 10,
    "path": "wave",
    "dur": 280,
    "tr": true,
    "imp": [
     "explode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": 0.36,
    "sg": {
     "g": "fountain",
     "sh": "rockchip",
     "k": 0.97,
     "dir": -1
    }
   }
  },
  {
   "id": "ghost_01",
   "name": "ひやっとタッチ",
   "type": "ghost",
   "kind": "attack",
   "power": 30,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "desc": "正面の相手に威力30の攻撃。クリティカルが出やすい。",
   "crit": true,
   "fx": "shadow",
   "fxs": {
    "car": "orbit",
    "pre": "none",
    "sh": "crescent",
    "ish": "wisp",
    "c": [
     "#b48af0",
     "#5a3a8a",
     "#9a7ad8"
    ],
    "n": 4,
    "sz": 10,
    "path": "loop",
    "dur": 240,
    "tr": false,
    "imp": [
     "petals"
    ],
    "shk": 0,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.24,
    "sg": {
     "g": "meteor",
     "sh": "sparkle",
     "k": 1.05,
     "dir": 1
    }
   }
  },
  {
   "id": "ghost_02",
   "name": "ゆうれいだま",
   "type": "ghost",
   "kind": "attack",
   "power": 60,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "desc": "正面の相手に威力60の攻撃。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fx": "shadow",
   "fxs": {
    "car": "orbit",
    "pre": "none",
    "sh": "wisp",
    "ish": "wisp",
    "c": [
     "#5a3a8a",
     "#d8c0ff",
     "#3b2a5a"
    ],
    "n": 4,
    "sz": 10,
    "path": "loop",
    "dur": 320,
    "tr": false,
    "imp": [
     "explode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.08,
    "sg": {
     "g": "chain",
     "sh": "star",
     "k": 1.19,
     "dir": 1
    }
   }
  },
  {
   "id": "ghost_03",
   "name": "のろいのうた",
   "type": "ghost",
   "kind": "attack",
   "power": 40,
   "tier": 3,
   "target": "all",
   "missRisk": 0.3,
   "desc": "相手全体に威力40の攻撃。",
   "fx": "shadow",
   "fxs": {
    "car": "converge",
    "pre": "none",
    "sh": "wisp",
    "ish": "crescent",
    "c": [
     "#735797",
     "#d8c0ff",
     "#b48af0"
    ],
    "n": 4,
    "sz": 9,
    "path": "line",
    "dur": 320,
    "tr": true,
    "imp": [
     "burst",
     "spiral"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.03,
    "sg": {
     "g": "cracks",
     "sh": "crescent",
     "k": 1.07,
     "dir": 1
    }
   }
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
   "fx": "shadow",
   "fxs": {
    "car": "converge",
    "pre": "none",
    "sh": "wisp",
    "ish": "circle",
    "c": [
     "#d8c0ff",
     "#b48af0",
     "#735797"
    ],
    "n": 6,
    "sz": 13,
    "path": "arc",
    "dur": 420,
    "tr": true,
    "imp": [
     "cross",
     "implode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.25,
    "sg": {
     "g": "nova",
     "sh": "wisp",
     "k": 0.79,
     "dir": 1
    }
   }
  },
  {
   "id": "ghost_05",
   "name": "かげのほうげき",
   "type": "ghost",
   "kind": "attack",
   "power": 85,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "desc": "正面の相手に威力85の攻撃。クリティカルが出やすい。",
   "crit": true,
   "fx": "shadow",
   "fxs": {
    "car": "orbit",
    "pre": "shake",
    "sh": "wisp",
    "ish": "circle",
    "c": [
     "#d8c0ff",
     "#5a3a8a",
     "#b48af0"
    ],
    "n": 5,
    "sz": 13,
    "path": "wave",
    "dur": 320,
    "tr": true,
    "imp": [
     "cross",
     "shock"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": 0.35,
    "sg": {
     "g": "eyes",
     "sh": "crescent",
     "k": 1.12,
     "dir": 1
    }
   }
  },
  {
   "id": "ghost_06",
   "name": "ナイトメアゲート",
   "type": "ghost",
   "kind": "attack",
   "power": 130,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "desc": "正面の相手に威力130の攻撃。",
   "fx": "shadow",
   "fxs": {
    "car": "orbit",
    "pre": "spin",
    "sh": "wisp",
    "ish": "circle",
    "c": [
     "#b48af0",
     "#3b2a5a",
     "#9a7ad8"
    ],
    "n": 5,
    "sz": 11,
    "path": "zig",
    "dur": 280,
    "tr": true,
    "imp": [
     "ring",
     "petals"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 2,
    "spin": 0.15,
    "sg": {
     "g": "cross",
     "sh": "wisp",
     "k": 0.93,
     "dir": 1
    }
   }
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
    "def": -1
   },
   "desc": "相手全員のぼうぎょを1段階下げる。",
   "fx": "debuff",
   "fxs": {
    "car": "down",
    "pre": "glow",
    "sh": "circle",
    "ish": "crescent",
    "c": [
     "#735797",
     "#9a7ad8",
     "#3b2a5a"
    ],
    "n": 2,
    "sz": 12,
    "path": "wave",
    "dur": 320,
    "tr": false,
    "imp": [
     "sparks"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.16,
    "sg": {
     "g": "fountain",
     "sh": "sparkle",
     "k": 0.76,
     "dir": -1
    }
   }
  },
  {
   "id": "ghost_08",
   "name": "あおいひとだま",
   "type": "ghost",
   "kind": "inflict",
   "power": 0,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "status": "burn",
   "chance": 0.9,
   "desc": "正面の相手を90%の確率でねっしょうにする。",
   "fx": "status",
   "fxs": {
    "car": "mist",
    "pre": "none",
    "sh": "circle",
    "ish": "crescent",
    "c": [
     "#5a3a8a",
     "#9a7ad8",
     "#735797"
    ],
    "n": 4,
    "sz": 10,
    "path": "arc",
    "dur": 420,
    "tr": false,
    "imp": [
     "ring"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.25,
    "sg": {
     "g": "swell",
     "sh": "sparkle",
     "k": 1.12,
     "dir": 1
    }
   }
  },
  {
   "id": "dragon_01",
   "name": "ちびりゅうパンチ",
   "type": "dragon",
   "kind": "attack",
   "power": 25,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "desc": "正面の相手に威力25の攻撃。クリティカルが出やすい。",
   "crit": true,
   "fx": "punch",
   "fxs": {
    "car": "fist",
    "pre": "glow",
    "sh": "flame",
    "ish": "crystal",
    "c": [
     "#6f35fc",
     "#3a1aa8",
     "#c9a8ff"
    ],
    "n": 1,
    "sz": 8,
    "path": "arc",
    "dur": 420,
    "tr": false,
    "imp": [
     "sparks"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.24,
    "sg": {
     "g": "column",
     "sh": "star",
     "k": 1.07,
     "dir": 1
    }
   }
  },
  {
   "id": "dragon_02",
   "name": "りゅうのツメあと",
   "type": "dragon",
   "kind": "attack",
   "power": 65,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "desc": "正面の相手に威力65の攻撃。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fx": "claw",
   "fxs": {
    "car": "slashes",
    "pre": "jump",
    "sh": "crystal",
    "ish": "star",
    "c": [
     "#c9a8ff",
     "#8a5cff",
     "#ffcf3a"
    ],
    "n": 4,
    "sz": 11,
    "path": "wave",
    "dur": 280,
    "tr": false,
    "imp": [
     "implode"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.19,
    "sg": {
     "g": "vortexLift",
     "sh": "scale",
     "k": 1.16,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力75の攻撃。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fx": "slash",
   "fxs": {
    "car": "slashes",
    "pre": "none",
    "sh": "scale",
    "ish": "flame",
    "c": [
     "#4fd0ff",
     "#c9a8ff",
     "#6f35fc"
    ],
    "n": 4,
    "sz": 12,
    "path": "wave",
    "dur": 320,
    "tr": false,
    "imp": [
     "burst",
     "ring"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.02,
    "sg": {
     "g": "rings",
     "sh": "star",
     "k": 0.91,
     "dir": -1
    }
   }
  },
  {
   "id": "dragon_04",
   "name": "りゅうのおたけび",
   "type": "dragon",
   "kind": "attack",
   "power": 80,
   "tier": 4,
   "target": "all",
   "missRisk": 0.55,
   "desc": "相手全体に威力80の攻撃。",
   "fx": "dragon",
   "fxs": {
    "car": "sweep",
    "pre": "stretch",
    "sh": "crystal",
    "ish": "crystal",
    "c": [
     "#8a5cff",
     "#4fd0ff",
     "#ffcf3a"
    ],
    "n": 4,
    "sz": 12,
    "path": "wave",
    "dur": 320,
    "tr": true,
    "imp": [
     "stars",
     "burst"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": -0.12,
    "sg": {
     "g": "rain",
     "sh": "star",
     "k": 1.24,
     "dir": -1
    }
   }
  },
  {
   "id": "dragon_05",
   "name": "りゅうのとっしん",
   "type": "dragon",
   "kind": "attack",
   "power": 100,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "desc": "正面の相手に威力100の攻撃。クリティカルが出やすい。",
   "crit": true,
   "fx": "dragon",
   "fxs": {
    "car": "proj",
    "pre": "shake",
    "sh": "star",
    "ish": "star",
    "c": [
     "#4fd0ff",
     "#ffcf3a",
     "#8a5cff"
    ],
    "n": 4,
    "sz": 13,
    "path": "line",
    "dur": 360,
    "tr": true,
    "imp": [
     "cross",
     "ring"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": 0.07,
    "sg": {
     "g": "rush",
     "sh": "flame",
     "k": 0.92,
     "dir": 1
    }
   }
  },
  {
   "id": "dragon_06",
   "name": "ドラゴンフィナーレ",
   "type": "dragon",
   "kind": "attack",
   "power": 130,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "recoil": 0.3,
   "desc": "正面の相手に威力130の攻撃。与えたダメージの30%を受ける。",
   "fx": "blast",
   "fxs": {
    "car": "none",
    "pre": "charge",
    "sh": "star",
    "ish": "flame",
    "c": [
     "#8a5cff",
     "#6f35fc",
     "#3a1aa8"
    ],
    "n": 5,
    "sz": 12,
    "path": "loop",
    "dur": 360,
    "tr": false,
    "imp": [
     "implode",
     "cross"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 2,
    "spin": -0.15,
    "sg": {
     "g": "stormL",
     "sh": "sparkle",
     "k": 0.92,
     "dir": -1
    }
   }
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
    "atk": 2,
    "spd": 1
   },
   "desc": "自分のこうげきを2段階・すばやさを1段階上げる。",
   "fx": "buff",
   "fxs": {
    "car": "up",
    "pre": "none",
    "sh": "star",
    "ish": "star",
    "c": [
     "#c9a8ff",
     "#3a1aa8",
     "#8a5cff"
    ],
    "n": 2,
    "sz": 12,
    "path": "loop",
    "dur": 280,
    "tr": true,
    "imp": [
     "spiral",
     "ring"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.28,
    "sg": {
     "g": "vortexOut",
     "sh": "star",
     "k": 0.89,
     "dir": -1
    }
   }
  },
  {
   "id": "dark_01",
   "name": "こっそりキック",
   "type": "dark",
   "kind": "attack",
   "power": 20,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "desc": "正面の相手に威力20の攻撃。クリティカルが出やすい。",
   "crit": true,
   "fx": "kick",
   "fxs": {
    "car": "kick",
    "pre": "jump",
    "sh": "line",
    "ish": "circle",
    "c": [
     "#705746",
     "#e33b3b",
     "#a02a2a"
    ],
    "n": 1,
    "sz": 10,
    "path": "line",
    "dur": 420,
    "tr": true,
    "imp": [
     "shock"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.0,
    "sg": {
     "g": "vortexLift",
     "sh": "square",
     "k": 0.97,
     "dir": 1
    }
   }
  },
  {
   "id": "dark_02",
   "name": "やみのキバ",
   "type": "dark",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "crit": true,
   "desc": "正面の相手に威力55の攻撃。クリティカルが出やすい。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fx": "bite",
   "fxs": {
    "car": "bite",
    "pre": "charge",
    "sh": "shard",
    "ish": "crescent",
    "c": [
     "#2a2030",
     "#4a3a40",
     "#e33b3b"
    ],
    "n": 3,
    "sz": 10,
    "path": "line",
    "dur": 420,
    "tr": false,
    "imp": [
     "explode"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.37,
    "sg": {
     "g": "spiralOut",
     "sh": "star",
     "k": 1.26,
     "dir": -1
    }
   }
  },
  {
   "id": "dark_03",
   "name": "とどめのいちげき",
   "type": "dark",
   "kind": "attack",
   "power": 75,
   "tier": 3,
   "target": "lowest",
   "missRisk": 0.3,
   "desc": "一番HPが少ない相手に威力75の攻撃。",
   "fx": "slash",
   "fxs": {
    "car": "slashes",
    "pre": "none",
    "sh": "crescent",
    "ish": "crescent",
    "c": [
     "#2a2030",
     "#4a3a40",
     "#a02a2a"
    ],
    "n": 2,
    "sz": 9,
    "path": "zig",
    "dur": 280,
    "tr": true,
    "imp": [
     "cross",
     "implode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.02,
    "sg": {
     "g": "swell",
     "sh": "shard",
     "k": 0.99,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力70の攻撃。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fx": "claw",
   "fxs": {
    "car": "slashes",
    "pre": "jump",
    "sh": "shard",
    "ish": "line",
    "c": [
     "#1a1018",
     "#4a3a40",
     "#e33b3b"
    ],
    "n": 4,
    "sz": 9,
    "path": "line",
    "dur": 280,
    "tr": false,
    "imp": [
     "splash",
     "implode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": 0.28,
    "sg": {
     "g": "nova",
     "sh": "shard",
     "k": 1.03,
     "dir": 1
    }
   }
  },
  {
   "id": "dark_05",
   "name": "やみのうずまき",
   "type": "dark",
   "kind": "attack",
   "power": 100,
   "tier": 4,
   "target": "all",
   "missRisk": 0.55,
   "desc": "相手全体に威力100の攻撃。",
   "fx": "dark",
   "fxs": {
    "car": "slashes",
    "pre": "none",
    "sh": "circle",
    "ish": "circle",
    "c": [
     "#705746",
     "#e33b3b",
     "#1a1018"
    ],
    "n": 3,
    "sz": 12,
    "path": "arc",
    "dur": 320,
    "tr": true,
    "imp": [
     "sparks",
     "shatter"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 1,
    "spin": -0.31,
    "sg": {
     "g": "rush",
     "sh": "line",
     "k": 1.12,
     "dir": -1
    }
   }
  },
  {
   "id": "dark_06",
   "name": "ダークネスエンド",
   "type": "dark",
   "kind": "attack",
   "power": 135,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "desc": "正面の相手に威力135の攻撃。",
   "fx": "blast",
   "fxs": {
    "car": "pillar",
    "pre": "jump",
    "sh": "crescent",
    "ish": "circle",
    "c": [
     "#e33b3b",
     "#2a2030",
     "#4a3a40"
    ],
    "n": 3,
    "sz": 13,
    "path": "wave",
    "dur": 280,
    "tr": false,
    "imp": [
     "stars",
     "shock"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 2,
    "spin": -0.21,
    "sg": {
     "g": "spikes",
     "sh": "crescent",
     "k": 1.03,
     "dir": 1
    }
   }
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
    "atk": -1,
    "def": -1
   },
   "desc": "相手全員のこうげきを1段階・ぼうぎょを1段階下げる。",
   "fx": "debuff",
   "fxs": {
    "car": "down",
    "pre": "spin",
    "sh": "crescent",
    "ish": "circle",
    "c": [
     "#705746",
     "#4a3a40",
     "#2a2030"
    ],
    "n": 2,
    "sz": 10,
    "path": "loop",
    "dur": 320,
    "tr": true,
    "imp": [
     "burst"
    ],
    "shk": 0,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": 0.38,
    "sg": {
     "g": "bind",
     "sh": "square",
     "k": 0.8,
     "dir": 1
    }
   }
  },
  {
   "id": "dark_08",
   "name": "しっこくのたくらみ",
   "type": "dark",
   "kind": "buff",
   "power": 0,
   "tier": 3,
   "target": "self",
   "missRisk": 0.3,
   "stats": {
    "def": 2,
    "atk": 1
   },
   "desc": "自分のぼうぎょを2段階・こうげきを1段階上げる。",
   "fx": "buff",
   "fxs": {
    "car": "up",
    "pre": "glow",
    "sh": "line",
    "ish": "shard",
    "c": [
     "#4a3a40",
     "#1a1018",
     "#e33b3b"
    ],
    "n": 2,
    "sz": 12,
    "path": "arc",
    "dur": 240,
    "tr": true,
    "imp": [
     "splash",
     "implode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.05,
    "sg": {
     "g": "column",
     "sh": "circle",
     "k": 1.12,
     "dir": 1
    }
   }
  },
  {
   "id": "steel_01",
   "name": "はがねのげんこつ",
   "type": "steel",
   "kind": "attack",
   "power": 45,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "desc": "正面の相手に威力45の攻撃。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fx": "metal",
   "fxs": {
    "car": "proj",
    "pre": "jump",
    "sh": "square",
    "ish": "shard",
    "c": [
     "#6a7690",
     "#9aa6bd",
     "#ffffff"
    ],
    "n": 1,
    "sz": 11,
    "path": "arc",
    "dur": 280,
    "tr": false,
    "imp": [
     "ring"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.1,
    "sg": {
     "g": "eyes",
     "sh": "star",
     "k": 0.77,
     "dir": 1
    }
   }
  },
  {
   "id": "steel_02",
   "name": "てっこうクロー",
   "type": "steel",
   "kind": "attack",
   "power": 50,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "desc": "正面の相手に威力50の攻撃。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fx": "claw",
   "fxs": {
    "car": "slashes",
    "pre": "spin",
    "sh": "gear",
    "ish": "star",
    "c": [
     "#fff27a",
     "#9aa6bd",
     "#ffffff"
    ],
    "n": 4,
    "sz": 10,
    "path": "line",
    "dur": 420,
    "tr": false,
    "imp": [
     "explode"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.31,
    "sg": {
     "g": "wave",
     "sh": "circle",
     "k": 1.17,
     "dir": -1
    }
   }
  },
  {
   "id": "steel_03",
   "name": "てっこうスピン",
   "type": "steel",
   "kind": "attack",
   "power": 35,
   "tier": 3,
   "target": "all",
   "missRisk": 0.3,
   "desc": "相手全体に威力35の攻撃。",
   "fx": "metal",
   "fxs": {
    "car": "orbit",
    "pre": "glow",
    "sh": "square",
    "ish": "shard",
    "c": [
     "#6a7690",
     "#ffffff",
     "#fff27a"
    ],
    "n": 3,
    "sz": 12,
    "path": "wave",
    "dur": 240,
    "tr": true,
    "imp": [
     "shatter",
     "burst"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.36,
    "sg": {
     "g": "column",
     "sh": "star",
     "k": 0.85,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力75の攻撃。クリティカルが出やすい。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fx": "slash",
   "fxs": {
    "car": "slashes",
    "pre": "shake",
    "sh": "square",
    "ish": "gear",
    "c": [
     "#ffffff",
     "#6a7690",
     "#fff27a"
    ],
    "n": 4,
    "sz": 13,
    "path": "zig",
    "dur": 360,
    "tr": false,
    "imp": [
     "stars",
     "shock"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.23,
    "sg": {
     "g": "vortexOut",
     "sh": "sparkle",
     "k": 1.0,
     "dir": 1
    }
   }
  },
  {
   "id": "steel_05",
   "name": "てっこうほう",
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
   "fx": "metal",
   "fxs": {
    "car": "beam",
    "pre": "none",
    "sh": "gear",
    "ish": "star",
    "c": [
     "#dfe6f2",
     "#9aa6bd",
     "#fff27a"
    ],
    "n": 4,
    "sz": 13,
    "path": "wave",
    "dur": 240,
    "tr": true,
    "imp": [
     "spiral",
     "implode"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 1,
    "spin": 0.03,
    "sg": {
     "g": "vortexIn",
     "sh": "sparkle",
     "k": 1.16,
     "dir": -1
    }
   }
  },
  {
   "id": "steel_06",
   "name": "ギガントプレス",
   "type": "steel",
   "kind": "attack",
   "power": 140,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "desc": "正面の相手に威力140の攻撃。",
   "fx": "blast",
   "fxs": {
    "car": "none",
    "pre": "glow",
    "sh": "square",
    "ish": "shard",
    "c": [
     "#b7b7ce",
     "#fff27a",
     "#6a7690"
    ],
    "n": 4,
    "sz": 15,
    "path": "arc",
    "dur": 280,
    "tr": true,
    "imp": [
     "implode",
     "petals"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 2,
    "spin": 0.38,
    "sg": {
     "g": "spikes",
     "sh": "circle",
     "k": 0.93,
     "dir": -1
    }
   }
  },
  {
   "id": "steel_07",
   "name": "はがねのとりで",
   "type": "steel",
   "kind": "buff",
   "power": 0,
   "tier": 3,
   "target": "allies",
   "missRisk": 0.3,
   "stats": {
    "atk": 1
   },
   "desc": "味方全員のこうげきを1段階上げる。",
   "fx": "buff",
   "fxs": {
    "car": "up",
    "pre": "spin",
    "sh": "square",
    "ish": "square",
    "c": [
     "#6a7690",
     "#fff27a",
     "#9aa6bd"
    ],
    "n": 4,
    "sz": 11,
    "path": "arc",
    "dur": 320,
    "tr": false,
    "imp": [
     "shock",
     "spiral"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.13,
    "sg": {
     "g": "vortexLift",
     "sh": "sparkle",
     "k": 1.07,
     "dir": -1
    }
   }
  },
  {
   "id": "fairy_01",
   "name": "キラキラタッチ",
   "type": "fairy",
   "kind": "attack",
   "power": 35,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "desc": "正面の相手に威力35の攻撃。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fx": "sparkle",
   "fxs": {
    "car": "orbit",
    "pre": "charge",
    "sh": "heart",
    "ish": "heart",
    "c": [
     "#ff5fa2",
     "#ff8fc8",
     "#ffffff"
    ],
    "n": 5,
    "sz": 10,
    "path": "arc",
    "dur": 360,
    "tr": false,
    "imp": [
     "ring"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.21,
    "sg": {
     "g": "vortexLift",
     "sh": "circle",
     "k": 1.01,
     "dir": -1
    }
   }
  },
  {
   "id": "fairy_02",
   "name": "ほしくずシャワー",
   "type": "fairy",
   "kind": "attack",
   "power": 30,
   "tier": 2,
   "target": "all",
   "missRisk": 0.1,
   "desc": "相手全体に威力30の攻撃。",
   "fx": "sparkle",
   "fxs": {
    "car": "rain",
    "pre": "none",
    "sh": "sparkle",
    "ish": "star",
    "c": [
     "#c9a8ff",
     "#ff5fa2",
     "#ffd6ec"
    ],
    "n": 6,
    "sz": 11,
    "path": "wave",
    "dur": 420,
    "tr": true,
    "imp": [
     "explode"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.31,
    "sg": {
     "g": "spiralOut",
     "sh": "circle",
     "k": 0.98,
     "dir": 1
    }
   }
  },
  {
   "id": "fairy_03",
   "name": "ゆめのリボン",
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
   "fx": "sparkle",
   "fxs": {
    "car": "twinkle",
    "pre": "jump",
    "sh": "star",
    "ish": "sparkle",
    "c": [
     "#ffe36b",
     "#ffffff",
     "#ffd6ec"
    ],
    "n": 6,
    "sz": 11,
    "path": "arc",
    "dur": 240,
    "tr": true,
    "imp": [
     "spiral",
     "explode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.12,
    "sg": {
     "g": "meteor",
     "sh": "circle",
     "k": 0.96,
     "dir": -1
    }
   }
  },
  {
   "id": "fairy_04",
   "name": "つきあかりビーム",
   "type": "fairy",
   "kind": "attack",
   "power": 105,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "desc": "正面の相手に威力105の攻撃。クリティカルが出やすい。",
   "crit": true,
   "fx": "beam",
   "fxs": {
    "car": "spiral",
    "pre": "glow",
    "sh": "sparkle",
    "ish": "heart",
    "c": [
     "#ff8fc8",
     "#c9a8ff",
     "#ffd6ec"
    ],
    "n": 5,
    "sz": 12,
    "path": "arc",
    "dur": 280,
    "tr": true,
    "imp": [
     "splash",
     "burst"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": -0.24,
    "sg": {
     "g": "cross",
     "sh": "star",
     "k": 1.25,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力120の攻撃。クリティカルが出やすい。",
   "crit": true,
   "fx": "beam",
   "fxs": {
    "car": "beam",
    "pre": "jump",
    "sh": "heart",
    "ish": "heart",
    "c": [
     "#ff8fc8",
     "#ffffff",
     "#ff5fa2"
    ],
    "n": 3,
    "sz": 13,
    "path": "arc",
    "dur": 360,
    "tr": false,
    "imp": [
     "stars",
     "splash"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 2,
    "spin": 0.02,
    "sg": {
     "g": "breath",
     "sh": "sparkle",
     "k": 0.98,
     "dir": -1
    }
   }
  },
  {
   "id": "fairy_06",
   "name": "いたわりのうた",
   "type": "fairy",
   "kind": "heal",
   "power": 0,
   "tier": 3,
   "target": "allies",
   "missRisk": 0.3,
   "pct": 0.3,
   "desc": "味方全員のHPを30%回復する。",
   "fx": "heal",
   "fxs": {
    "car": "up",
    "pre": "none",
    "sh": "heart",
    "ish": "heart",
    "c": [
     "#ffe36b",
     "#ff5fa2",
     "#ffd6ec"
    ],
    "n": 2,
    "sz": 9,
    "path": "wave",
    "dur": 280,
    "tr": true,
    "imp": [
     "stars",
     "burst"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.24,
    "sg": {
     "g": "storm",
     "sh": "star",
     "k": 0.95,
     "dir": 1
    }
   }
  },
  {
   "id": "fairy_07",
   "name": "ねだりごえ",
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
   "fx": "debuff",
   "fxs": {
    "car": "down",
    "pre": "glow",
    "sh": "heart",
    "ish": "heart",
    "c": [
     "#ff8fc8",
     "#ff5fa2",
     "#ffd6ec"
    ],
    "n": 3,
    "sz": 10,
    "path": "wave",
    "dur": 420,
    "tr": true,
    "imp": [
     "implode"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.0,
    "sg": {
     "g": "column",
     "sh": "heart",
     "k": 0.88,
     "dir": -1
    }
   }
  },
  {
   "id": "normal_x01",
   "name": "がむしゃらダイス",
   "type": "normal",
   "kind": "attack",
   "power": 20,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "diceScale": 5,
   "fx": "dice",
   "desc": "正面の相手に威力20＋出目×5の攻撃。",
   "fxs": {
    "car": "dice",
    "pre": "spin",
    "sh": "star",
    "ish": "star",
    "c": [
     "#ffffff",
     "#fff6d6",
     "#e0d6c0"
    ],
    "n": 2,
    "sz": 10,
    "path": "arc",
    "dur": 320,
    "tr": false,
    "imp": [
     "implode"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.24,
    "sg": {
     "g": "vortexIn",
     "sh": "circle",
     "k": 1.22,
     "dir": -1
    }
   }
  },
  {
   "id": "normal_x02",
   "name": "がむしゃらアロー",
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
   "desc": "ランダムな相手に威力20の攻撃。2〜3回連続で攻撃。",
   "fxs": {
    "car": "beam",
    "pre": "charge",
    "sh": "sparkle",
    "ish": "circle",
    "c": [
     "#e0d6c0",
     "#ffe9a8",
     "#c8b98a"
    ],
    "n": 2,
    "sz": 11,
    "path": "line",
    "dur": 280,
    "tr": false,
    "imp": [
     "sparks"
    ],
    "shk": 0,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.04,
    "sg": {
     "g": "meteor",
     "sh": "star",
     "k": 1.25,
     "dir": 1
    }
   }
  },
  {
   "id": "normal_x03",
   "name": "もりもりファング",
   "type": "normal",
   "kind": "attack",
   "power": 30,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "bite",
   "desc": "正面の相手に威力30の攻撃。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "bite",
    "pre": "glow",
    "sh": "ring",
    "ish": "star",
    "c": [
     "#fff6d6",
     "#f2e6c8",
     "#ffe9a8"
    ],
    "n": 1,
    "sz": 9,
    "path": "arc",
    "dur": 360,
    "tr": false,
    "imp": [
     "ring"
    ],
    "shk": 0,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.32,
    "sg": {
     "g": "bind",
     "sh": "square",
     "k": 1.23,
     "dir": 1
    }
   }
  },
  {
   "id": "normal_x04",
   "name": "ドタバタキック",
   "type": "normal",
   "kind": "attack",
   "power": 25,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "kick",
   "desc": "正面の相手に威力25の攻撃。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "kick",
    "pre": "spin",
    "sh": "star",
    "ish": "sparkle",
    "c": [
     "#c8b98a",
     "#ffffff",
     "#ffe9a8"
    ],
    "n": 2,
    "sz": 9,
    "path": "line",
    "dur": 360,
    "tr": true,
    "imp": [
     "splash"
    ],
    "shk": 0,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.3,
    "sg": {
     "g": "breath",
     "sh": "ring",
     "k": 0.91,
     "dir": -1
    }
   }
  },
  {
   "id": "normal_x05",
   "name": "ずっしりショット",
   "type": "normal",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "star",
   "desc": "正面の相手に威力55の攻撃。30%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.3
   },
   "fxs": {
    "car": "proj",
    "pre": "none",
    "sh": "sparkle",
    "ish": "sparkle",
    "c": [
     "#ffffff",
     "#f2e6c8",
     "#e0d6c0"
    ],
    "n": 3,
    "sz": 11,
    "path": "zig",
    "dur": 360,
    "tr": false,
    "imp": [
     "stars"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.1,
    "sg": {
     "g": "rush",
     "sh": "sparkle",
     "k": 0.95,
     "dir": -1
    }
   }
  },
  {
   "id": "normal_x06",
   "name": "いっちょくせんドレイン",
   "type": "normal",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "drain",
   "drain": 0.5,
   "desc": "正面の相手に威力55の攻撃。与えたダメージの50%回復。",
   "fxs": {
    "car": "drain",
    "pre": "stretch",
    "sh": "circle",
    "ish": "circle",
    "c": [
     "#e0d6c0",
     "#fff6d6",
     "#ffffff"
    ],
    "n": 2,
    "sz": 10,
    "path": "line",
    "dur": 420,
    "tr": false,
    "imp": [
     "implode"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.23,
    "sg": {
     "g": "stormL",
     "sh": "ring",
     "k": 1.25,
     "dir": -1
    }
   }
  },
  {
   "id": "normal_x07",
   "name": "いっちょくせんラッシュ",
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
   "desc": "正面の相手に威力20の攻撃。2〜4回連続で攻撃。",
   "fxs": {
    "car": "proj",
    "pre": "charge",
    "sh": "ring",
    "ish": "ring",
    "c": [
     "#f2e6c8",
     "#ffe9a8",
     "#e0d6c0"
    ],
    "n": 4,
    "sz": 10,
    "path": "line",
    "dur": 360,
    "tr": true,
    "imp": [
     "burst"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.17,
    "sg": {
     "g": "spiralOut",
     "sh": "square",
     "k": 0.99,
     "dir": -1
    }
   }
  },
  {
   "id": "normal_x08",
   "name": "ずっしりスナイプ",
   "type": "normal",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "lowest",
   "missRisk": 0.1,
   "fx": "star",
   "desc": "一番HPが少ない相手に威力55の攻撃。",
   "fxs": {
    "car": "spiral",
    "pre": "jump",
    "sh": "ring",
    "ish": "star",
    "c": [
     "#fff6d6",
     "#ffffff",
     "#e0d6c0"
    ],
    "n": 2,
    "sz": 10,
    "path": "arc",
    "dur": 420,
    "tr": true,
    "imp": [
     "burst"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.06,
    "sg": {
     "g": "rings",
     "sh": "circle",
     "k": 0.82,
     "dir": -1
    }
   }
  },
  {
   "id": "normal_x09",
   "name": "もりもりクラッシュ",
   "type": "normal",
   "kind": "attack",
   "power": 65,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "blast",
   "statusBoost": true,
   "desc": "正面の相手に威力65の攻撃。相手が状態異常だと威力2倍。",
   "fxs": {
    "car": "proj",
    "pre": "glow",
    "sh": "sparkle",
    "ish": "ring",
    "c": [
     "#ffffff",
     "#c8b98a",
     "#fff6d6"
    ],
    "n": 2,
    "sz": 12,
    "path": "zig",
    "dur": 420,
    "tr": true,
    "imp": [
     "petals",
     "sparks"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": 0.06,
    "sg": {
     "g": "rain",
     "sh": "ring",
     "k": 1.05,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力65の攻撃。クリティカルが出やすい。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "slashes",
    "pre": "jump",
    "sh": "sparkle",
    "ish": "circle",
    "c": [
     "#f2e6c8",
     "#fff6d6",
     "#c8b98a"
    ],
    "n": 3,
    "sz": 10,
    "path": "loop",
    "dur": 420,
    "tr": false,
    "imp": [
     "petals",
     "splash"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": 0.11,
    "sg": {
     "g": "bolts",
     "sh": "circle",
     "k": 0.8,
     "dir": 1
    }
   }
  },
  {
   "id": "normal_x11",
   "name": "どっかんウェーブ",
   "type": "normal",
   "kind": "attack",
   "power": 60,
   "tier": 3,
   "target": "all",
   "missRisk": 0.3,
   "fx": "blast",
   "desc": "相手全体に威力60の攻撃。クリティカルが出やすい。",
   "crit": true,
   "fxs": {
    "car": "none",
    "pre": "none",
    "sh": "sparkle",
    "ish": "circle",
    "c": [
     "#ffe9a8",
     "#f2e6c8",
     "#fff6d6"
    ],
    "n": 2,
    "sz": 9,
    "path": "line",
    "dur": 420,
    "tr": false,
    "imp": [
     "burst",
     "ring"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.05,
    "sg": {
     "g": "crescents",
     "sh": "ring",
     "k": 0.95,
     "dir": -1
    }
   }
  },
  {
   "id": "normal_x12",
   "name": "ずっしりパンチ",
   "type": "normal",
   "kind": "attack",
   "power": 85,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "punch",
   "desc": "正面の相手に威力85の攻撃。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "fist",
    "pre": "none",
    "sh": "star",
    "ish": "ring",
    "c": [
     "#f2e6c8",
     "#c8b98a",
     "#fff6d6"
    ],
    "n": 5,
    "sz": 11,
    "path": "arc",
    "dur": 320,
    "tr": true,
    "imp": [
     "splash",
     "burst"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": -0.01,
    "sg": {
     "g": "cracks",
     "sh": "sparkle",
     "k": 1.12,
     "dir": 1
    }
   }
  },
  {
   "id": "normal_x13",
   "name": "もりもりボム",
   "type": "normal",
   "kind": "attack",
   "power": 95,
   "tier": 4,
   "target": "random",
   "missRisk": 0.55,
   "fx": "blast",
   "desc": "ランダムな相手に威力95の攻撃。",
   "fxs": {
    "car": "proj",
    "pre": "jump",
    "sh": "circle",
    "ish": "sparkle",
    "c": [
     "#fff6d6",
     "#e0d6c0",
     "#ffe9a8"
    ],
    "n": 4,
    "sz": 14,
    "path": "line",
    "dur": 240,
    "tr": true,
    "imp": [
     "shatter",
     "explode"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": -0.02,
    "sg": {
     "g": "ram",
     "sh": "circle",
     "k": 0.92,
     "dir": -1
    }
   }
  },
  {
   "id": "normal_x14",
   "name": "まっすぐビーム",
   "type": "normal",
   "kind": "attack",
   "power": 125,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "beam",
   "desc": "正面の相手に威力125の攻撃。クリティカルが出やすい。",
   "crit": true,
   "fxs": {
    "car": "spiral",
    "pre": "spin",
    "sh": "sparkle",
    "ish": "ring",
    "c": [
     "#f2e6c8",
     "#c8b98a",
     "#ffffff"
    ],
    "n": 3,
    "sz": 13,
    "path": "zig",
    "dur": 320,
    "tr": true,
    "imp": [
     "cross",
     "shock"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 2,
    "spin": -0.24,
    "sg": {
     "g": "column",
     "sh": "circle",
     "k": 1.08,
     "dir": 1
    }
   }
  },
  {
   "id": "normal_x15",
   "name": "わんぱくストーム",
   "type": "normal",
   "kind": "attack",
   "power": 105,
   "tier": 5,
   "target": "all",
   "missRisk": 0.8,
   "fx": "blast",
   "desc": "相手全体に威力105の攻撃。",
   "fxs": {
    "car": "pillar",
    "pre": "jump",
    "sh": "ring",
    "ish": "sparkle",
    "c": [
     "#fff6d6",
     "#ffffff",
     "#f2e6c8"
    ],
    "n": 3,
    "sz": 15,
    "path": "wave",
    "dur": 420,
    "tr": false,
    "imp": [
     "spiral",
     "shatter"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 2,
    "spin": 0.39,
    "sg": {
     "g": "chain",
     "sh": "square",
     "k": 0.85,
     "dir": 1
    }
   }
  },
  {
   "id": "normal_x16",
   "name": "いっちょくせんケア",
   "type": "normal",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "heal",
   "target": "lowestAlly",
   "pct": 0.45,
   "fx": "heal",
   "desc": "いちばんHPが少ない味方のHPを45%回復する。",
   "fxs": {
    "car": "up",
    "pre": "spin",
    "sh": "circle",
    "ish": "star",
    "c": [
     "#e0d6c0",
     "#f2e6c8",
     "#fff6d6"
    ],
    "n": 4,
    "sz": 11,
    "path": "arc",
    "dur": 360,
    "tr": true,
    "imp": [
     "petals"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.34,
    "sg": {
     "g": "halo",
     "sh": "square",
     "k": 0.9,
     "dir": -1
    }
   }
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
    "atk": -1,
    "spd": -1
   },
   "fx": "debuff",
   "desc": "相手全員のこうげきを1段階・すばやさを1段階下げる。",
   "fxs": {
    "car": "down",
    "pre": "glow",
    "sh": "star",
    "ish": "circle",
    "c": [
     "#fff6d6",
     "#e0d6c0",
     "#c8b98a"
    ],
    "n": 2,
    "sz": 10,
    "path": "wave",
    "dur": 280,
    "tr": false,
    "imp": [
     "explode"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": 0.12,
    "sg": {
     "g": "bind",
     "sh": "ring",
     "k": 0.82,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力40の攻撃。20%でねっしょうにする。",
   "fxs": {
    "car": "fist",
    "pre": "none",
    "sh": "star",
    "ish": "star",
    "c": [
     "#ffe15a",
     "#fff2b0",
     "#ffb02e"
    ],
    "n": 1,
    "sz": 9,
    "path": "arc",
    "dur": 420,
    "tr": true,
    "imp": [
     "stars"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.35,
    "sg": {
     "g": "chain",
     "sh": "star",
     "k": 1.27,
     "dir": -1
    }
   }
  },
  {
   "id": "fire_x02",
   "name": "ほむらスピン",
   "type": "fire",
   "kind": "attack",
   "power": 25,
   "tier": 1,
   "target": "all",
   "missRisk": 0.0,
   "fx": "flame",
   "desc": "相手全体に威力25の攻撃。",
   "fxs": {
    "car": "rain",
    "pre": "shake",
    "sh": "circle",
    "ish": "flame",
    "c": [
     "#ff3b1f",
     "#ffb02e",
     "#ffe15a"
    ],
    "n": 5,
    "sz": 8,
    "path": "line",
    "dur": 240,
    "tr": true,
    "imp": [
     "spiral"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.32,
    "sg": {
     "g": "meteor",
     "sh": "sparkle",
     "k": 1.2,
     "dir": 1
    }
   }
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
   "desc": "ランダムな相手に威力15の攻撃。2〜3回連続で攻撃。",
   "fxs": {
    "car": "beam",
    "pre": "shake",
    "sh": "flame",
    "ish": "flame",
    "c": [
     "#ffb02e",
     "#ff3b1f",
     "#fff2b0"
    ],
    "n": 3,
    "sz": 8,
    "path": "arc",
    "dur": 240,
    "tr": true,
    "imp": [
     "sparks"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.29,
    "sg": {
     "g": "bolts",
     "sh": "circle",
     "k": 1.0,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力20＋出目×4の攻撃。10%でねっしょうにする。",
   "fxs": {
    "car": "dice",
    "pre": "jump",
    "sh": "star",
    "ish": "flame",
    "c": [
     "#fff2b0",
     "#ffb02e",
     "#ff3b1f"
    ],
    "n": 2,
    "sz": 8,
    "path": "line",
    "dur": 420,
    "tr": true,
    "imp": [
     "shatter"
    ],
    "shk": 0,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.3,
    "sg": {
     "g": "cracks",
     "sh": "square",
     "k": 0.77,
     "dir": 1
    }
   }
  },
  {
   "id": "fire_x05",
   "name": "ほむらキック",
   "type": "fire",
   "kind": "attack",
   "power": 80,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "kick",
   "desc": "正面の相手に威力80の攻撃。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "kick",
    "pre": "spin",
    "sh": "star",
    "ish": "flame",
    "c": [
     "#fff2b0",
     "#ffe15a",
     "#c8200f"
    ],
    "n": 2,
    "sz": 9,
    "path": "line",
    "dur": 280,
    "tr": true,
    "imp": [
     "shock"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.35,
    "sg": {
     "g": "rush",
     "sh": "square",
     "k": 0.77,
     "dir": 1
    }
   }
  },
  {
   "id": "fire_x06",
   "name": "いろりスナイプ",
   "type": "fire",
   "kind": "attack",
   "power": 45,
   "tier": 2,
   "target": "lowest",
   "missRisk": 0.1,
   "fx": "fireball",
   "desc": "一番HPが少ない相手に威力45の攻撃。",
   "fxs": {
    "car": "proj",
    "pre": "glow",
    "sh": "flame",
    "ish": "circle",
    "c": [
     "#fff2b0",
     "#c8200f",
     "#ff3b1f"
    ],
    "n": 3,
    "sz": 10,
    "path": "line",
    "dur": 420,
    "tr": false,
    "imp": [
     "spiral"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.29,
    "sg": {
     "g": "wave",
     "sh": "star",
     "k": 1.05,
     "dir": -1
    }
   }
  },
  {
   "id": "fire_x07",
   "name": "かがりびクラッシュ",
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
   "desc": "正面の相手に威力60の攻撃。20%でねっしょうにする。相手が状態異常だと威力2倍。",
   "fxs": {
    "car": "proj",
    "pre": "glow",
    "sh": "flame",
    "ish": "star",
    "c": [
     "#ffb02e",
     "#ff3b1f",
     "#ffe15a"
    ],
    "n": 3,
    "sz": 12,
    "path": "line",
    "dur": 320,
    "tr": false,
    "imp": [
     "implode"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.21,
    "sg": {
     "g": "storm",
     "sh": "circle",
     "k": 1.0,
     "dir": 1
    }
   }
  },
  {
   "id": "fire_x08",
   "name": "いろりラッシュ",
   "type": "fire",
   "kind": "attack",
   "power": 25,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "multi",
   "hits": [
    2,
    4
   ],
   "desc": "正面の相手に威力25の攻撃。2〜4回連続で攻撃。",
   "fxs": {
    "car": "proj",
    "pre": "none",
    "sh": "flame",
    "ish": "star",
    "c": [
     "#c8200f",
     "#fff2b0",
     "#ffe15a"
    ],
    "n": 2,
    "sz": 8,
    "path": "wave",
    "dur": 280,
    "tr": false,
    "imp": [
     "stars"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.12,
    "sg": {
     "g": "spikes",
     "sh": "sparkle",
     "k": 1.15,
     "dir": -1
    }
   }
  },
  {
   "id": "fire_x09",
   "name": "かえんレベルうち",
   "type": "fire",
   "kind": "attack",
   "power": 1,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "fireball",
   "fixedLevel": true,
   "desc": "正面の相手に自分のレベルと同じダメージを与える攻撃。",
   "fxs": {
    "car": "beam",
    "pre": "stretch",
    "sh": "circle",
    "ish": "flame",
    "c": [
     "#ff7a1a",
     "#ffe15a",
     "#c8200f"
    ],
    "n": 4,
    "sz": 11,
    "path": "arc",
    "dur": 280,
    "tr": true,
    "imp": [
     "shock",
     "shatter"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.39,
    "sg": {
     "g": "bind",
     "sh": "star",
     "k": 1.19,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力60の攻撃。20%でねっしょうにする。与えたダメージの50%回復。",
   "fxs": {
    "car": "drain",
    "pre": "stretch",
    "sh": "star",
    "ish": "flame",
    "c": [
     "#ffe15a",
     "#fff2b0",
     "#ffb02e"
    ],
    "n": 2,
    "sz": 9,
    "path": "wave",
    "dur": 420,
    "tr": true,
    "imp": [
     "implode",
     "explode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.27,
    "sg": {
     "g": "spiralOut",
     "sh": "flame",
     "k": 0.79,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力75の攻撃。10%でねっしょうにする。",
   "fxs": {
    "car": "spiral",
    "pre": "none",
    "sh": "flame",
    "ish": "flame",
    "c": [
     "#fff2b0",
     "#ffe15a",
     "#ff7a1a"
    ],
    "n": 2,
    "sz": 10,
    "path": "line",
    "dur": 360,
    "tr": true,
    "imp": [
     "explode",
     "petals"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.06,
    "sg": {
     "g": "vortexOut",
     "sh": "circle",
     "k": 1.06,
     "dir": 1
    }
   }
  },
  {
   "id": "fire_x12",
   "name": "いろりストーム",
   "type": "fire",
   "kind": "attack",
   "power": 80,
   "tier": 4,
   "target": "all",
   "missRisk": 0.55,
   "fx": "flame",
   "status": "burn",
   "chance": 0.2,
   "desc": "相手全体に威力80の攻撃。20%でねっしょうにする。",
   "fxs": {
    "car": "rain",
    "pre": "shake",
    "sh": "circle",
    "ish": "flame",
    "c": [
     "#ffb02e",
     "#ff7a1a",
     "#ff3b1f"
    ],
    "n": 7,
    "sz": 10,
    "path": "line",
    "dur": 360,
    "tr": false,
    "imp": [
     "stars",
     "shock"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": -0.24,
    "sg": {
     "g": "cross",
     "sh": "sparkle",
     "k": 1.06,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力105の攻撃。使うと自分のぼうぎょが1段階下がる。",
   "fxs": {
    "car": "pillar",
    "pre": "none",
    "sh": "flame",
    "ish": "flame",
    "c": [
     "#fff2b0",
     "#ff7a1a",
     "#ffe15a"
    ],
    "n": 3,
    "sz": 12,
    "path": "line",
    "dur": 280,
    "tr": true,
    "imp": [
     "stars",
     "burst"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": -0.37,
    "sg": {
     "g": "rain",
     "sh": "circle",
     "k": 1.15,
     "dir": -1
    }
   }
  },
  {
   "id": "fire_x14",
   "name": "いろりスラッシュ",
   "type": "fire",
   "kind": "attack",
   "power": 115,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "slash",
   "crit": true,
   "desc": "正面の相手に威力115の攻撃。クリティカルが出やすい。",
   "fxs": {
    "car": "slashes",
    "pre": "charge",
    "sh": "star",
    "ish": "flame",
    "c": [
     "#ff7a1a",
     "#ff3b1f",
     "#ffb02e"
    ],
    "n": 5,
    "sz": 11,
    "path": "arc",
    "dur": 280,
    "tr": true,
    "imp": [
     "explode",
     "sparks"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 2,
    "spin": -0.39,
    "sg": {
     "g": "ram",
     "sh": "flame",
     "k": 1.19,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力150の攻撃。与えたダメージの33%を受ける。",
   "fxs": {
    "car": "proj",
    "pre": "glow",
    "sh": "flame",
    "ish": "flame",
    "c": [
     "#ff3b1f",
     "#fff2b0",
     "#ffb02e"
    ],
    "n": 4,
    "sz": 13,
    "path": "line",
    "dur": 320,
    "tr": false,
    "imp": [
     "burst",
     "sparks"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 2,
    "spin": -0.2,
    "sg": {
     "g": "column",
     "sh": "flame",
     "k": 1.22,
     "dir": 1
    }
   }
  },
  {
   "id": "fire_x16",
   "name": "いろりケア",
   "type": "fire",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "heal",
   "target": "lowestAlly",
   "pct": 0.5,
   "fx": "heal",
   "desc": "いちばんHPが少ない味方のHPを50%回復する。",
   "fxs": {
    "car": "up",
    "pre": "glow",
    "sh": "flame",
    "ish": "star",
    "c": [
     "#ffe15a",
     "#ff3b1f",
     "#ffb02e"
    ],
    "n": 4,
    "sz": 12,
    "path": "zig",
    "dur": 240,
    "tr": true,
    "imp": [
     "stars"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.17,
    "sg": {
     "g": "halo",
     "sh": "circle",
     "k": 0.84,
     "dir": -1
    }
   }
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
   "pct": 0.2,
   "fx": "heal",
   "desc": "味方全員のHPを20%回復する。",
   "fxs": {
    "car": "up",
    "pre": "glow",
    "sh": "circle",
    "ish": "circle",
    "c": [
     "#ffb02e",
     "#ffe15a",
     "#ff3b1f"
    ],
    "n": 4,
    "sz": 9,
    "path": "line",
    "dur": 420,
    "tr": false,
    "imp": [
     "explode",
     "ring"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.22,
    "sg": {
     "g": "fountain",
     "sh": "circle",
     "k": 1.01,
     "dir": 1
    }
   }
  },
  {
   "id": "water_x01",
   "name": "みなもアロー",
   "type": "water",
   "kind": "attack",
   "power": 25,
   "tier": 1,
   "target": "random",
   "missRisk": 0.0,
   "fx": "bubble",
   "hits": [
    2,
    3
   ],
   "desc": "ランダムな相手に威力25の攻撃。2〜3回連続で攻撃。",
   "fxs": {
    "car": "proj",
    "pre": "spin",
    "sh": "drop",
    "ish": "drop",
    "c": [
     "#1f6fe0",
     "#3fa9f5",
     "#2a4fb0"
    ],
    "n": 2,
    "sz": 9,
    "path": "arc",
    "dur": 280,
    "tr": true,
    "imp": [
     "burst"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.31,
    "sg": {
     "g": "rain",
     "sh": "sparkle",
     "k": 1.07,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力15の攻撃。2〜4回連続で攻撃。",
   "fxs": {
    "car": "spiral",
    "pre": "stretch",
    "sh": "circle",
    "ish": "drop",
    "c": [
     "#2a4fb0",
     "#ffffff",
     "#8fd6ff"
    ],
    "n": 3,
    "sz": 9,
    "path": "zig",
    "dur": 280,
    "tr": true,
    "imp": [
     "stars"
    ],
    "shk": 0,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": 0.38,
    "sg": {
     "g": "column",
     "sh": "sparkle",
     "k": 1.28,
     "dir": 1
    }
   }
  },
  {
   "id": "water_x03",
   "name": "しんかいスピン",
   "type": "water",
   "kind": "attack",
   "power": 20,
   "tier": 1,
   "target": "all",
   "missRisk": 0.0,
   "fx": "wave",
   "desc": "相手全体に威力20の攻撃。",
   "fxs": {
    "car": "sweep",
    "pre": "none",
    "sh": "drop",
    "ish": "drop",
    "c": [
     "#1f6fe0",
     "#d8f3ff",
     "#3fa9f5"
    ],
    "n": 1,
    "sz": 10,
    "path": "wave",
    "dur": 280,
    "tr": true,
    "imp": [
     "petals"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.1,
    "sg": {
     "g": "breath",
     "sh": "bubble",
     "k": 0.85,
     "dir": 1
    }
   }
  },
  {
   "id": "water_x04",
   "name": "うずまきショット",
   "type": "water",
   "kind": "attack",
   "power": 20,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "bubble",
   "desc": "正面の相手に威力20の攻撃。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "spiral",
    "pre": "jump",
    "sh": "drop",
    "ish": "drop",
    "c": [
     "#2a4fb0",
     "#d8f3ff",
     "#8fd6ff"
    ],
    "n": 2,
    "sz": 7,
    "path": "zig",
    "dur": 360,
    "tr": false,
    "imp": [
     "sparks"
    ],
    "shk": 0,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": 0.24,
    "sg": {
     "g": "storm",
     "sh": "bubble",
     "k": 1.24,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力50の攻撃。与えたダメージの50%回復。",
   "fxs": {
    "car": "drain",
    "pre": "none",
    "sh": "drop",
    "ish": "drop",
    "c": [
     "#3fa9f5",
     "#d8f3ff",
     "#1f6fe0"
    ],
    "n": 4,
    "sz": 9,
    "path": "loop",
    "dur": 240,
    "tr": true,
    "imp": [
     "sparks"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.23,
    "sg": {
     "g": "rush",
     "sh": "bubble",
     "k": 1.2,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力60の攻撃。30%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.3
   },
   "fxs": {
    "car": "bite",
    "pre": "none",
    "sh": "circle",
    "ish": "circle",
    "c": [
     "#3fa9f5",
     "#2a4fb0",
     "#ffffff"
    ],
    "n": 4,
    "sz": 12,
    "path": "arc",
    "dur": 240,
    "tr": true,
    "imp": [
     "explode"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.1,
    "sg": {
     "g": "crescents",
     "sh": "bubble",
     "k": 1.27,
     "dir": 1
    }
   }
  },
  {
   "id": "water_x07",
   "name": "おおなみスラッシュ",
   "type": "water",
   "kind": "attack",
   "power": 60,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "slash",
   "crit": true,
   "desc": "正面の相手に威力60の攻撃。クリティカルが出やすい。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "slashes",
    "pre": "none",
    "sh": "circle",
    "ish": "drop",
    "c": [
     "#8fd6ff",
     "#2a4fb0",
     "#3fa9f5"
    ],
    "n": 2,
    "sz": 10,
    "path": "loop",
    "dur": 240,
    "tr": true,
    "imp": [
     "sparks"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": 0.14,
    "sg": {
     "g": "bind",
     "sh": "sparkle",
     "k": 1.01,
     "dir": -1
    }
   }
  },
  {
   "id": "water_x08",
   "name": "おおなみクラッシュ",
   "type": "water",
   "kind": "attack",
   "power": 60,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "blast",
   "statusBoost": true,
   "desc": "正面の相手に威力60の攻撃。相手が状態異常だと威力2倍。",
   "fxs": {
    "car": "pillar",
    "pre": "none",
    "sh": "circle",
    "ish": "bubble",
    "c": [
     "#ffffff",
     "#3fa9f5",
     "#1f6fe0"
    ],
    "n": 3,
    "sz": 11,
    "path": "arc",
    "dur": 320,
    "tr": true,
    "imp": [
     "stars"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": 0.17,
    "sg": {
     "g": "cross",
     "sh": "drop",
     "k": 0.96,
     "dir": -1
    }
   }
  },
  {
   "id": "water_x09",
   "name": "みなもダイス",
   "type": "water",
   "kind": "attack",
   "power": 40,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "diceScale": 8,
   "fx": "dice",
   "desc": "正面の相手に威力40＋出目×8の攻撃。",
   "fxs": {
    "car": "dice",
    "pre": "shake",
    "sh": "bubble",
    "ish": "drop",
    "c": [
     "#d8f3ff",
     "#ffffff",
     "#1f6fe0"
    ],
    "n": 3,
    "sz": 12,
    "path": "wave",
    "dur": 280,
    "tr": false,
    "imp": [
     "spiral",
     "explode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.14,
    "sg": {
     "g": "meteor",
     "sh": "drop",
     "k": 1.12,
     "dir": 1
    }
   }
  },
  {
   "id": "water_x10",
   "name": "アワストーム",
   "type": "water",
   "kind": "attack",
   "power": 65,
   "tier": 3,
   "target": "all",
   "missRisk": 0.3,
   "fx": "wave",
   "desc": "相手全体に威力65の攻撃。クリティカルが出やすい。",
   "crit": true,
   "fxs": {
    "car": "sweep",
    "pre": "glow",
    "sh": "bubble",
    "ish": "drop",
    "c": [
     "#2a4fb0",
     "#1f6fe0",
     "#d8f3ff"
    ],
    "n": 4,
    "sz": 9,
    "path": "line",
    "dur": 240,
    "tr": false,
    "imp": [
     "spiral",
     "ring"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.15,
    "sg": {
     "g": "bolts",
     "sh": "star",
     "k": 1.29,
     "dir": 1
    }
   }
  },
  {
   "id": "water_x11",
   "name": "しぶきパンチ",
   "type": "water",
   "kind": "attack",
   "power": 90,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "punch",
   "desc": "正面の相手に威力90の攻撃。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "fist",
    "pre": "charge",
    "sh": "drop",
    "ish": "circle",
    "c": [
     "#1f6fe0",
     "#2a4fb0",
     "#d8f3ff"
    ],
    "n": 3,
    "sz": 9,
    "path": "wave",
    "dur": 360,
    "tr": true,
    "imp": [
     "splash",
     "burst"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": 0.19,
    "sg": {
     "g": "cracks",
     "sh": "circle",
     "k": 0.78,
     "dir": -1
    }
   }
  },
  {
   "id": "water_x12",
   "name": "おおなみカウンター",
   "type": "water",
   "kind": "attack",
   "power": 95,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "punch",
   "lowHpBoost": true,
   "desc": "正面の相手に威力95の攻撃。自分のHPが1/3以下だと威力2倍。",
   "fxs": {
    "car": "fist",
    "pre": "spin",
    "sh": "bubble",
    "ish": "bubble",
    "c": [
     "#ffffff",
     "#1f6fe0",
     "#d8f3ff"
    ],
    "n": 5,
    "sz": 13,
    "path": "line",
    "dur": 320,
    "tr": false,
    "imp": [
     "cross",
     "burst"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": 0.38,
    "sg": {
     "g": "spikes",
     "sh": "bubble",
     "k": 0.98,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力110の攻撃。与えたダメージの33%を受ける。",
   "fxs": {
    "car": "pillar",
    "pre": "stretch",
    "sh": "drop",
    "ish": "bubble",
    "c": [
     "#2a4fb0",
     "#d8f3ff",
     "#ffffff"
    ],
    "n": 4,
    "sz": 13,
    "path": "line",
    "dur": 320,
    "tr": false,
    "imp": [
     "implode",
     "explode"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": 0.25,
    "sg": {
     "g": "chain",
     "sh": "star",
     "k": 0.96,
     "dir": -1
    }
   }
  },
  {
   "id": "water_x14",
   "name": "うしおビーム",
   "type": "water",
   "kind": "attack",
   "power": 110,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "beam",
   "desc": "正面の相手に威力110の攻撃。クリティカルが出やすい。",
   "crit": true,
   "fxs": {
    "car": "spiral",
    "pre": "stretch",
    "sh": "circle",
    "ish": "drop",
    "c": [
     "#3fa9f5",
     "#d8f3ff",
     "#2a4fb0"
    ],
    "n": 4,
    "sz": 15,
    "path": "loop",
    "dur": 280,
    "tr": false,
    "imp": [
     "petals",
     "ring"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 2,
    "spin": 0.17,
    "sg": {
     "g": "eyes",
     "sh": "circle",
     "k": 0.97,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力135の攻撃。使うと自分のぼうぎょが1段階下がる。",
   "fxs": {
    "car": "pillar",
    "pre": "none",
    "sh": "circle",
    "ish": "drop",
    "c": [
     "#3fa9f5",
     "#2a4fb0",
     "#ffffff"
    ],
    "n": 4,
    "sz": 14,
    "path": "zig",
    "dur": 320,
    "tr": true,
    "imp": [
     "cross",
     "spiral"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 2,
    "spin": -0.27,
    "sg": {
     "g": "swell",
     "sh": "circle",
     "k": 0.96,
     "dir": 1
    }
   }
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
    "def": -1,
    "spd": -1
   },
   "fx": "debuff",
   "desc": "相手全員のぼうぎょを1段階・すばやさを1段階下げる。",
   "fxs": {
    "car": "down",
    "pre": "glow",
    "sh": "drop",
    "ish": "drop",
    "c": [
     "#3fa9f5",
     "#ffffff",
     "#d8f3ff"
    ],
    "n": 4,
    "sz": 11,
    "path": "line",
    "dur": 280,
    "tr": false,
    "imp": [
     "burst"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": 0.34,
    "sg": {
     "g": "halo",
     "sh": "drop",
     "k": 0.83,
     "dir": 1
    }
   }
  },
  {
   "id": "water_x17",
   "name": "さざなみヒール",
   "type": "water",
   "power": 0,
   "tier": 3,
   "missRisk": 0.3,
   "kind": "heal",
   "target": "allies",
   "pct": 0.35,
   "fx": "heal",
   "desc": "味方全員のHPを35%回復する。",
   "fxs": {
    "car": "up",
    "pre": "glow",
    "sh": "drop",
    "ish": "drop",
    "c": [
     "#1f6fe0",
     "#ffffff",
     "#2a4fb0"
    ],
    "n": 4,
    "sz": 12,
    "path": "loop",
    "dur": 280,
    "tr": true,
    "imp": [
     "explode",
     "stars"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.3,
    "sg": {
     "g": "spiralOut",
     "sh": "circle",
     "k": 0.79,
     "dir": 1
    }
   }
  },
  {
   "id": "grass_x01",
   "name": "いばらショット",
   "type": "grass",
   "kind": "attack",
   "power": 15,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "leaf",
   "desc": "正面の相手に威力15の攻撃。",
   "fxs": {
    "car": "spiral",
    "pre": "jump",
    "sh": "leaf",
    "ish": "petal",
    "c": [
     "#f7e36b",
     "#7ee06a",
     "#49b843"
    ],
    "n": 3,
    "sz": 10,
    "path": "line",
    "dur": 280,
    "tr": false,
    "imp": [
     "spiral"
    ],
    "shk": 0,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.26,
    "sg": {
     "g": "nova",
     "sh": "leaf",
     "k": 0.78,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力40の攻撃。30%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.3
   },
   "fxs": {
    "car": "fist",
    "pre": "jump",
    "sh": "leaf",
    "ish": "circle",
    "c": [
     "#ff9ac8",
     "#f7e36b",
     "#c8f59a"
    ],
    "n": 3,
    "sz": 8,
    "path": "zig",
    "dur": 240,
    "tr": true,
    "imp": [
     "burst"
    ],
    "shk": 0,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.26,
    "sg": {
     "g": "spikes",
     "sh": "square",
     "k": 1.26,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力45の攻撃。10%ですいみんにする。",
   "fxs": {
    "car": "bite",
    "pre": "none",
    "sh": "leaf",
    "ish": "leaf",
    "c": [
     "#49b843",
     "#c8f59a",
     "#2f8a2a"
    ],
    "n": 2,
    "sz": 7,
    "path": "line",
    "dur": 320,
    "tr": true,
    "imp": [
     "stars"
    ],
    "shk": 0,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.26,
    "sg": {
     "g": "stormL",
     "sh": "circle",
     "k": 1.17,
     "dir": -1
    }
   }
  },
  {
   "id": "grass_x04",
   "name": "もりのタックル",
   "type": "grass",
   "kind": "attack",
   "power": 35,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "hit",
   "desc": "正面の相手に威力35の攻撃。30%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.3
   },
   "fxs": {
    "car": "none",
    "pre": "jump",
    "sh": "circle",
    "ish": "leaf",
    "c": [
     "#7ee06a",
     "#f7e36b",
     "#2f8a2a"
    ],
    "n": 3,
    "sz": 10,
    "path": "arc",
    "dur": 280,
    "tr": true,
    "imp": [
     "explode"
    ],
    "shk": 0,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.31,
    "sg": {
     "g": "swell",
     "sh": "square",
     "k": 0.84,
     "dir": 1
    }
   }
  },
  {
   "id": "grass_x05",
   "name": "じゅかいクラッシュ",
   "type": "grass",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "blast",
   "statusBoost": true,
   "desc": "正面の相手に威力55の攻撃。相手が状態異常だと威力2倍。",
   "fxs": {
    "car": "proj",
    "pre": "none",
    "sh": "petal",
    "ish": "leaf",
    "c": [
     "#49b843",
     "#2f8a2a",
     "#ff9ac8"
    ],
    "n": 4,
    "sz": 9,
    "path": "loop",
    "dur": 360,
    "tr": true,
    "imp": [
     "ring"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": 0.07,
    "sg": {
     "g": "cross",
     "sh": "circle",
     "k": 1.07,
     "dir": -1
    }
   }
  },
  {
   "id": "grass_x06",
   "name": "じゅかいボム",
   "type": "grass",
   "kind": "attack",
   "power": 65,
   "tier": 2,
   "target": "random",
   "missRisk": 0.1,
   "fx": "blast",
   "desc": "ランダムな相手に威力65の攻撃。",
   "fxs": {
    "car": "proj",
    "pre": "glow",
    "sh": "circle",
    "ish": "petal",
    "c": [
     "#ff9ac8",
     "#f7e36b",
     "#7ee06a"
    ],
    "n": 4,
    "sz": 12,
    "path": "wave",
    "dur": 320,
    "tr": true,
    "imp": [
     "explode"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.27,
    "sg": {
     "g": "storm",
     "sh": "leaf",
     "k": 1.14,
     "dir": -1
    }
   }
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
   "desc": "相手全体に威力40の攻撃。クリティカルが出やすい。",
   "crit": true,
   "fxs": {
    "car": "orbit",
    "pre": "charge",
    "sh": "leaf",
    "ish": "leaf",
    "c": [
     "#7ee06a",
     "#49b843",
     "#f7e36b"
    ],
    "n": 6,
    "sz": 9,
    "path": "arc",
    "dur": 360,
    "tr": true,
    "imp": [
     "explode"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.38,
    "sg": {
     "g": "rings",
     "sh": "square",
     "k": 1.09,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力50の攻撃。20%ですいみんにする。クリティカルが出やすい。",
   "fxs": {
    "car": "slashes",
    "pre": "charge",
    "sh": "petal",
    "ish": "circle",
    "c": [
     "#49b843",
     "#c8f59a",
     "#2f8a2a"
    ],
    "n": 2,
    "sz": 12,
    "path": "line",
    "dur": 240,
    "tr": true,
    "imp": [
     "explode"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.16,
    "sg": {
     "g": "cracks",
     "sh": "leaf",
     "k": 1.1,
     "dir": 1
    }
   }
  },
  {
   "id": "grass_x09",
   "name": "じゅかいスラッシュ",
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
   "desc": "正面の相手に威力65の攻撃。20%ですいみんにする。クリティカルが出やすい。",
   "fxs": {
    "car": "slashes",
    "pre": "shake",
    "sh": "circle",
    "ish": "leaf",
    "c": [
     "#c8f59a",
     "#ff9ac8",
     "#f7e36b"
    ],
    "n": 3,
    "sz": 9,
    "path": "zig",
    "dur": 360,
    "tr": true,
    "imp": [
     "cross",
     "implode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.15,
    "sg": {
     "g": "meteor",
     "sh": "circle",
     "k": 1.25,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力70の攻撃。与えたダメージの50%回復。",
   "fxs": {
    "car": "drain",
    "pre": "none",
    "sh": "leaf",
    "ish": "leaf",
    "c": [
     "#c8f59a",
     "#ff9ac8",
     "#2f8a2a"
    ],
    "n": 4,
    "sz": 11,
    "path": "arc",
    "dur": 320,
    "tr": true,
    "imp": [
     "spiral",
     "splash"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.09,
    "sg": {
     "g": "ram",
     "sh": "square",
     "k": 0.87,
     "dir": 1
    }
   }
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
   "desc": "ランダムな相手に威力35の攻撃。2〜3回連続で攻撃。",
   "fxs": {
    "car": "volley",
    "pre": "none",
    "sh": "leaf",
    "ish": "leaf",
    "c": [
     "#7ee06a",
     "#f7e36b",
     "#2f8a2a"
    ],
    "n": 5,
    "sz": 10,
    "path": "wave",
    "dur": 420,
    "tr": true,
    "imp": [
     "stars"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.11,
    "sg": {
     "g": "vortexIn",
     "sh": "petal",
     "k": 0.81,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力30の攻撃。2〜4回連続で攻撃。",
   "fxs": {
    "car": "proj",
    "pre": "none",
    "sh": "petal",
    "ish": "circle",
    "c": [
     "#7ee06a",
     "#49b843",
     "#c8f59a"
    ],
    "n": 3,
    "sz": 14,
    "path": "loop",
    "dur": 240,
    "tr": true,
    "imp": [
     "sparks"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": 0.13,
    "sg": {
     "g": "column",
     "sh": "circle",
     "k": 1.25,
     "dir": 1
    }
   }
  },
  {
   "id": "grass_x13",
   "name": "わかばウェーブ",
   "type": "grass",
   "kind": "attack",
   "power": 70,
   "tier": 4,
   "target": "all",
   "missRisk": 0.55,
   "fx": "petal",
   "desc": "相手全体に威力70の攻撃。クリティカルが出やすい。",
   "crit": true,
   "fxs": {
    "car": "orbit",
    "pre": "none",
    "sh": "leaf",
    "ish": "circle",
    "c": [
     "#ff9ac8",
     "#c8f59a",
     "#7ee06a"
    ],
    "n": 7,
    "sz": 12,
    "path": "line",
    "dur": 320,
    "tr": true,
    "imp": [
     "shatter",
     "ring"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": -0.15,
    "sg": {
     "g": "bolts",
     "sh": "circle",
     "k": 0.76,
     "dir": 1
    }
   }
  },
  {
   "id": "grass_x14",
   "name": "わかばインパクト",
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
   "desc": "正面の相手に威力135の攻撃。20%ですいみんにする。与えたダメージの33%を受ける。",
   "fxs": {
    "car": "none",
    "pre": "charge",
    "sh": "leaf",
    "ish": "leaf",
    "c": [
     "#2f8a2a",
     "#ff9ac8",
     "#f7e36b"
    ],
    "n": 3,
    "sz": 11,
    "path": "loop",
    "dur": 240,
    "tr": true,
    "imp": [
     "spiral",
     "implode"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 2,
    "spin": 0.21,
    "sg": {
     "g": "wave",
     "sh": "leaf",
     "k": 0.86,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力140の攻撃。使うと自分のぼうぎょが1段階下がる。",
   "fxs": {
    "car": "none",
    "pre": "spin",
    "sh": "leaf",
    "ish": "circle",
    "c": [
     "#7ee06a",
     "#2f8a2a",
     "#f7e36b"
    ],
    "n": 5,
    "sz": 11,
    "path": "line",
    "dur": 240,
    "tr": false,
    "imp": [
     "petals",
     "implode"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 2,
    "spin": -0.13,
    "sg": {
     "g": "vortexLift",
     "sh": "circle",
     "k": 0.89,
     "dir": 1
    }
   }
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
   "pct": 0.15,
   "fx": "heal",
   "desc": "味方全員のHPを15%回復する。",
   "fxs": {
    "car": "up",
    "pre": "glow",
    "sh": "petal",
    "ish": "circle",
    "c": [
     "#7ee06a",
     "#2f8a2a",
     "#f7e36b"
    ],
    "n": 3,
    "sz": 11,
    "path": "loop",
    "dur": 280,
    "tr": true,
    "imp": [
     "petals",
     "sparks"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": 0.24,
    "sg": {
     "g": "halo",
     "sh": "circle",
     "k": 1.17,
     "dir": -1
    }
   }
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
   "desc": "味方全員の状態異常と能力ダウンを治す。",
   "fxs": {
    "car": "up",
    "pre": "glow",
    "sh": "leaf",
    "ish": "leaf",
    "c": [
     "#c8f59a",
     "#ff9ac8",
     "#49b843"
    ],
    "n": 2,
    "sz": 8,
    "path": "zig",
    "dur": 280,
    "tr": true,
    "imp": [
     "ring"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.33,
    "sg": {
     "g": "bind",
     "sh": "square",
     "k": 1.29,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力45の攻撃。10%でしびれにする。",
   "fxs": {
    "car": "fist",
    "pre": "shake",
    "sh": "sparkle",
    "ish": "spark",
    "c": [
     "#b8f0ff",
     "#ffa800",
     "#fff27a"
    ],
    "n": 3,
    "sz": 7,
    "path": "loop",
    "dur": 320,
    "tr": false,
    "imp": [
     "spiral"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.06,
    "sg": {
     "g": "wave",
     "sh": "square",
     "k": 0.92,
     "dir": 1
    }
   }
  },
  {
   "id": "electric_x02",
   "name": "いなびかりキック",
   "type": "electric",
   "kind": "attack",
   "power": 50,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "kick",
   "desc": "正面の相手に威力50の攻撃。30%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.3
   },
   "fxs": {
    "car": "kick",
    "pre": "spin",
    "sh": "sparkle",
    "ish": "sparkle",
    "c": [
     "#ffa800",
     "#ffe94a",
     "#fff27a"
    ],
    "n": 1,
    "sz": 7,
    "path": "arc",
    "dur": 240,
    "tr": true,
    "imp": [
     "shatter"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.15,
    "sg": {
     "g": "rings",
     "sh": "circle",
     "k": 1.12,
     "dir": -1
    }
   }
  },
  {
   "id": "electric_x03",
   "name": "ひばしらラッシュ",
   "type": "electric",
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
   "desc": "正面の相手に威力10の攻撃。2〜4回連続で攻撃。",
   "fxs": {
    "car": "proj",
    "pre": "none",
    "sh": "star",
    "ish": "sparkle",
    "c": [
     "#ffd000",
     "#ffffff",
     "#b8f0ff"
    ],
    "n": 1,
    "sz": 9,
    "path": "loop",
    "dur": 320,
    "tr": true,
    "imp": [
     "burst"
    ],
    "shk": 0,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.22,
    "sg": {
     "g": "nova",
     "sh": "square",
     "k": 1.27,
     "dir": -1
    }
   }
  },
  {
   "id": "electric_x04",
   "name": "パチパチタックル",
   "type": "electric",
   "kind": "attack",
   "power": 30,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "hit",
   "desc": "正面の相手に威力30の攻撃。30%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.3
   },
   "fxs": {
    "car": "none",
    "pre": "none",
    "sh": "spark",
    "ish": "sparkle",
    "c": [
     "#ffffff",
     "#b8f0ff",
     "#ffd000"
    ],
    "n": 3,
    "sz": 9,
    "path": "line",
    "dur": 360,
    "tr": true,
    "imp": [
     "shock"
    ],
    "shk": 0,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.18,
    "sg": {
     "g": "swell",
     "sh": "square",
     "k": 0.92,
     "dir": 1
    }
   }
  },
  {
   "id": "electric_x05",
   "name": "ひばしらカウンター",
   "type": "electric",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "punch",
   "lowHpBoost": true,
   "desc": "正面の相手に威力55の攻撃。自分のHPが1/3以下だと威力2倍。",
   "fxs": {
    "car": "fist",
    "pre": "glow",
    "sh": "sparkle",
    "ish": "sparkle",
    "c": [
     "#b8f0ff",
     "#ffe94a",
     "#ffd000"
    ],
    "n": 3,
    "sz": 9,
    "path": "line",
    "dur": 280,
    "tr": true,
    "imp": [
     "cross"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.06,
    "sg": {
     "g": "rain",
     "sh": "sparkle",
     "k": 0.76,
     "dir": 1
    }
   }
  },
  {
   "id": "electric_x06",
   "name": "でんきクロー",
   "type": "electric",
   "kind": "attack",
   "power": 50,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "claw",
   "crit": true,
   "desc": "正面の相手に威力50の攻撃。クリティカルが出やすい。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "slashes",
    "pre": "stretch",
    "sh": "sparkle",
    "ish": "spark",
    "c": [
     "#ffa800",
     "#ffe94a",
     "#fff27a"
    ],
    "n": 2,
    "sz": 8,
    "path": "loop",
    "dur": 240,
    "tr": true,
    "imp": [
     "shatter"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.0,
    "sg": {
     "g": "chain",
     "sh": "sparkle",
     "k": 1.01,
     "dir": 1
    }
   }
  },
  {
   "id": "electric_x07",
   "name": "ひばしらダイス",
   "type": "electric",
   "kind": "attack",
   "power": 35,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "diceScale": 7,
   "fx": "dice",
   "desc": "正面の相手に威力35＋出目×7の攻撃。",
   "fxs": {
    "car": "dice",
    "pre": "spin",
    "sh": "star",
    "ish": "spark",
    "c": [
     "#ffd000",
     "#fff27a",
     "#ffe94a"
    ],
    "n": 2,
    "sz": 8,
    "path": "line",
    "dur": 280,
    "tr": false,
    "imp": [
     "stars"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.07,
    "sg": {
     "g": "vortexIn",
     "sh": "circle",
     "k": 1.06,
     "dir": -1
    }
   }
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
   "desc": "一番HPが少ない相手に威力55の攻撃。10%でしびれにする。",
   "fxs": {
    "car": "proj",
    "pre": "stretch",
    "sh": "spark",
    "ish": "sparkle",
    "c": [
     "#ffffff",
     "#ffe94a",
     "#ffd000"
    ],
    "n": 2,
    "sz": 8,
    "path": "line",
    "dur": 360,
    "tr": false,
    "imp": [
     "stars"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.06,
    "sg": {
     "g": "cross",
     "sh": "circle",
     "k": 1.25,
     "dir": 1
    }
   }
  },
  {
   "id": "electric_x09",
   "name": "でんきスラッシュ",
   "type": "electric",
   "kind": "attack",
   "power": 80,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "slash",
   "crit": true,
   "desc": "正面の相手に威力80の攻撃。クリティカルが出やすい。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "slashes",
    "pre": "stretch",
    "sh": "spark",
    "ish": "line",
    "c": [
     "#ffe94a",
     "#ffa800",
     "#ffd000"
    ],
    "n": 3,
    "sz": 10,
    "path": "loop",
    "dur": 280,
    "tr": false,
    "imp": [
     "spiral",
     "stars"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.33,
    "sg": {
     "g": "meteor",
     "sh": "circle",
     "k": 1.22,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力80の攻撃。20%でしびれにする。",
   "fxs": {
    "car": "beam",
    "pre": "spin",
    "sh": "sparkle",
    "ish": "star",
    "c": [
     "#fff27a",
     "#ffffff",
     "#b8f0ff"
    ],
    "n": 3,
    "sz": 12,
    "path": "wave",
    "dur": 320,
    "tr": false,
    "imp": [
     "implode",
     "stars"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.17,
    "sg": {
     "g": "rush",
     "sh": "line",
     "k": 1.02,
     "dir": -1
    }
   }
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
   "desc": "相手全体に威力50の攻撃。15%でしびれにする。",
   "fxs": {
    "car": "beam",
    "pre": "none",
    "sh": "sparkle",
    "ish": "sparkle",
    "c": [
     "#b8f0ff",
     "#ffd000",
     "#ffa800"
    ],
    "n": 3,
    "sz": 12,
    "path": "line",
    "dur": 360,
    "tr": true,
    "imp": [
     "shock",
     "ring"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.31,
    "sg": {
     "g": "bolts",
     "sh": "square",
     "k": 1.24,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力95の攻撃。相手が状態異常だと威力2倍。",
   "fxs": {
    "car": "proj",
    "pre": "spin",
    "sh": "sparkle",
    "ish": "spark",
    "c": [
     "#ffffff",
     "#ffd000",
     "#fff27a"
    ],
    "n": 4,
    "sz": 13,
    "path": "line",
    "dur": 420,
    "tr": false,
    "imp": [
     "explode",
     "stars"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": -0.19,
    "sg": {
     "g": "stormL",
     "sh": "line",
     "k": 0.77,
     "dir": -1
    }
   }
  },
  {
   "id": "electric_x13",
   "name": "ほうでんファング",
   "type": "electric",
   "kind": "attack",
   "power": 85,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "bite",
   "status": "paralyze",
   "chance": 0.2,
   "desc": "正面の相手に威力85の攻撃。20%でしびれにする。",
   "fxs": {
    "car": "bite",
    "pre": "glow",
    "sh": "spark",
    "ish": "sparkle",
    "c": [
     "#fff27a",
     "#ffd000",
     "#ffffff"
    ],
    "n": 4,
    "sz": 13,
    "path": "loop",
    "dur": 360,
    "tr": true,
    "imp": [
     "cross",
     "shock"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": 0.0,
    "sg": {
     "g": "ram",
     "sh": "circle",
     "k": 1.03,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力140の攻撃。与えたダメージの33%を受ける。",
   "fxs": {
    "car": "pillar",
    "pre": "none",
    "sh": "line",
    "ish": "spark",
    "c": [
     "#b8f0ff",
     "#ffffff",
     "#ffe94a"
    ],
    "n": 4,
    "sz": 15,
    "path": "line",
    "dur": 320,
    "tr": true,
    "imp": [
     "splash",
     "ring"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 2,
    "spin": -0.02,
    "sg": {
     "g": "vortexOut",
     "sh": "line",
     "k": 1.0,
     "dir": -1
    }
   }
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
   "desc": "ランダムな相手に威力135の攻撃。",
   "fxs": {
    "car": "proj",
    "pre": "charge",
    "sh": "star",
    "ish": "star",
    "c": [
     "#fff27a",
     "#b8f0ff",
     "#ffd000"
    ],
    "n": 3,
    "sz": 12,
    "path": "loop",
    "dur": 360,
    "tr": true,
    "imp": [
     "petals",
     "burst"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 2,
    "spin": 0.28,
    "sg": {
     "g": "spiralOut",
     "sh": "line",
     "k": 1.0,
     "dir": -1
    }
   }
  },
  {
   "id": "electric_x16",
   "name": "いなびかりのまい",
   "type": "electric",
   "power": 0,
   "tier": 3,
   "missRisk": 0.3,
   "kind": "buff",
   "target": "self",
   "stats": {
    "spd": 2,
    "def": 1
   },
   "fx": "buff",
   "desc": "自分のすばやさを2段階・ぼうぎょを1段階上げる。",
   "fxs": {
    "car": "up",
    "pre": "spin",
    "sh": "star",
    "ish": "spark",
    "c": [
     "#ffe94a",
     "#ffd000",
     "#ffffff"
    ],
    "n": 4,
    "sz": 10,
    "path": "wave",
    "dur": 320,
    "tr": false,
    "imp": [
     "spiral",
     "implode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.26,
    "sg": {
     "g": "fountain",
     "sh": "sparkle",
     "k": 0.93,
     "dir": -1
    }
   }
  },
  {
   "id": "electric_x17",
   "name": "いなびかりリフレッシュ",
   "type": "electric",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "cleanse",
   "target": "allies",
   "fx": "cleanse",
   "desc": "味方全員の状態異常と能力ダウンを治す。さらに自分のHPを10%回復する。",
   "healPct": 0.1,
   "fxs": {
    "car": "up",
    "pre": "none",
    "sh": "spark",
    "ish": "line",
    "c": [
     "#ffa800",
     "#fff27a",
     "#b8f0ff"
    ],
    "n": 3,
    "sz": 8,
    "path": "arc",
    "dur": 240,
    "tr": false,
    "imp": [
     "shock"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.39,
    "sg": {
     "g": "vortexOut",
     "sh": "square",
     "k": 1.05,
     "dir": 1
    }
   }
  },
  {
   "id": "ice_x01",
   "name": "ひょうけつファング",
   "type": "ice",
   "kind": "attack",
   "power": 65,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "bite",
   "desc": "正面の相手に威力65の攻撃。30%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.3
   },
   "fxs": {
    "car": "bite",
    "pre": "shake",
    "sh": "crystal",
    "ish": "crystal",
    "c": [
     "#5ab8d8",
     "#ffffff",
     "#e8fbff"
    ],
    "n": 1,
    "sz": 7,
    "path": "line",
    "dur": 280,
    "tr": false,
    "imp": [
     "explode"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.06,
    "sg": {
     "g": "stormL",
     "sh": "sparkle",
     "k": 0.8,
     "dir": -1
    }
   }
  },
  {
   "id": "ice_x02",
   "name": "きょっこうパンチ",
   "type": "ice",
   "kind": "attack",
   "power": 15,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "punch",
   "desc": "正面の相手に威力15の攻撃。クリティカルが出やすい。",
   "crit": true,
   "fxs": {
    "car": "fist",
    "pre": "glow",
    "sh": "crystal",
    "ish": "crystal",
    "c": [
     "#5ab8d8",
     "#ffffff",
     "#d8f6ff"
    ],
    "n": 2,
    "sz": 8,
    "path": "line",
    "dur": 360,
    "tr": false,
    "imp": [
     "stars"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.15,
    "sg": {
     "g": "wave",
     "sh": "sparkle",
     "k": 1.23,
     "dir": -1
    }
   }
  },
  {
   "id": "ice_x03",
   "name": "きょっこうショット",
   "type": "ice",
   "kind": "attack",
   "power": 25,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "ice",
   "desc": "正面の相手に威力25の攻撃。30%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.3
   },
   "fxs": {
    "car": "volley",
    "pre": "stretch",
    "sh": "crystal",
    "ish": "shard",
    "c": [
     "#e8fbff",
     "#bff6ff",
     "#ffffff"
    ],
    "n": 3,
    "sz": 7,
    "path": "wave",
    "dur": 360,
    "tr": true,
    "imp": [
     "implode"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.28,
    "sg": {
     "g": "rain",
     "sh": "square",
     "k": 0.99,
     "dir": -1
    }
   }
  },
  {
   "id": "ice_x04",
   "name": "つららアロー",
   "type": "ice",
   "kind": "attack",
   "power": 10,
   "tier": 1,
   "target": "random",
   "missRisk": 0.0,
   "fx": "ice",
   "hits": [
    2,
    3
   ],
   "desc": "ランダムな相手に威力10の攻撃。2〜3回連続で攻撃。",
   "fxs": {
    "car": "spiral",
    "pre": "stretch",
    "sh": "crystal",
    "ish": "square",
    "c": [
     "#e8fbff",
     "#d8f6ff",
     "#7fd8e8"
    ],
    "n": 3,
    "sz": 8,
    "path": "wave",
    "dur": 240,
    "tr": false,
    "imp": [
     "burst"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.38,
    "sg": {
     "g": "spiralOut",
     "sh": "crystal",
     "k": 0.87,
     "dir": 1
    }
   }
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
   "desc": "相手全体に威力35の攻撃。20%でとうけつにする。",
   "fxs": {
    "car": "rain",
    "pre": "jump",
    "sh": "square",
    "ish": "crystal",
    "c": [
     "#e8fbff",
     "#ffffff",
     "#7fd8e8"
    ],
    "n": 6,
    "sz": 9,
    "path": "zig",
    "dur": 420,
    "tr": false,
    "imp": [
     "burst"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.34,
    "sg": {
     "g": "vortexIn",
     "sh": "shard",
     "k": 0.83,
     "dir": 1
    }
   }
  },
  {
   "id": "ice_x06",
   "name": "れいきカウンター",
   "type": "ice",
   "kind": "attack",
   "power": 60,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "punch",
   "lowHpBoost": true,
   "desc": "正面の相手に威力60の攻撃。自分のHPが1/3以下だと威力2倍。",
   "fxs": {
    "car": "fist",
    "pre": "glow",
    "sh": "square",
    "ish": "crystal",
    "c": [
     "#bff6ff",
     "#5ab8d8",
     "#ffffff"
    ],
    "n": 4,
    "sz": 9,
    "path": "loop",
    "dur": 360,
    "tr": true,
    "imp": [
     "burst"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.21,
    "sg": {
     "g": "meteor",
     "sh": "sparkle",
     "k": 1.06,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力50の攻撃。相手が状態異常だと威力2倍。",
   "fxs": {
    "car": "proj",
    "pre": "shake",
    "sh": "crystal",
    "ish": "crystal",
    "c": [
     "#e8fbff",
     "#ffffff",
     "#5ab8d8"
    ],
    "n": 4,
    "sz": 9,
    "path": "zig",
    "dur": 360,
    "tr": false,
    "imp": [
     "explode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.04,
    "sg": {
     "g": "cracks",
     "sh": "star",
     "k": 0.9,
     "dir": -1
    }
   }
  },
  {
   "id": "ice_x08",
   "name": "ゆきのスラッシュ",
   "type": "ice",
   "kind": "attack",
   "power": 45,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "slash",
   "crit": true,
   "desc": "正面の相手に威力45の攻撃。クリティカルが出やすい。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "slashes",
    "pre": "none",
    "sh": "square",
    "ish": "shard",
    "c": [
     "#5ab8d8",
     "#7fd8e8",
     "#d8f6ff"
    ],
    "n": 3,
    "sz": 8,
    "path": "zig",
    "dur": 420,
    "tr": true,
    "imp": [
     "burst"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.35,
    "sg": {
     "g": "ram",
     "sh": "star",
     "k": 1.02,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力70の攻撃。10%でとうけつにする。",
   "fxs": {
    "car": "kick",
    "pre": "charge",
    "sh": "shard",
    "ish": "crystal",
    "c": [
     "#bff6ff",
     "#7fd8e8",
     "#d8f6ff"
    ],
    "n": 4,
    "sz": 13,
    "path": "arc",
    "dur": 320,
    "tr": true,
    "imp": [
     "petals",
     "sparks"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.09,
    "sg": {
     "g": "storm",
     "sh": "star",
     "k": 0.98,
     "dir": -1
    }
   }
  },
  {
   "id": "ice_x10",
   "name": "みぞれダイス",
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
   "desc": "正面の相手に威力40＋出目×9の攻撃。10%でとうけつにする。",
   "fxs": {
    "car": "dice",
    "pre": "none",
    "sh": "square",
    "ish": "crystal",
    "c": [
     "#bff6ff",
     "#d8f6ff",
     "#e8fbff"
    ],
    "n": 2,
    "sz": 13,
    "path": "line",
    "dur": 320,
    "tr": false,
    "imp": [
     "implode",
     "ring"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.04,
    "sg": {
     "g": "bind",
     "sh": "square",
     "k": 1.12,
     "dir": -1
    }
   }
  },
  {
   "id": "ice_x11",
   "name": "ひょうがラッシュ",
   "type": "ice",
   "kind": "attack",
   "power": 35,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "multi",
   "hits": [
    2,
    4
   ],
   "desc": "正面の相手に威力35の攻撃。2〜4回連続で攻撃。",
   "fxs": {
    "car": "volley",
    "pre": "none",
    "sh": "crystal",
    "ish": "crystal",
    "c": [
     "#e8fbff",
     "#bff6ff",
     "#ffffff"
    ],
    "n": 6,
    "sz": 9,
    "path": "line",
    "dur": 420,
    "tr": false,
    "imp": [
     "burst"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.05,
    "sg": {
     "g": "vortexOut",
     "sh": "crystal",
     "k": 1.21,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力95の攻撃。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "spiral",
    "pre": "spin",
    "sh": "crystal",
    "ish": "crystal",
    "c": [
     "#5ab8d8",
     "#e8fbff",
     "#bff6ff"
    ],
    "n": 4,
    "sz": 11,
    "path": "wave",
    "dur": 420,
    "tr": true,
    "imp": [
     "burst",
     "ring"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": -0.16,
    "sg": {
     "g": "eyes",
     "sh": "star",
     "k": 0.93,
     "dir": 1
    }
   }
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
   "desc": "一番HPが少ない相手に威力90の攻撃。",
   "fxs": {
    "car": "proj",
    "pre": "jump",
    "sh": "crystal",
    "ish": "crystal",
    "c": [
     "#bff6ff",
     "#d8f6ff",
     "#ffffff"
    ],
    "n": 5,
    "sz": 11,
    "path": "arc",
    "dur": 360,
    "tr": false,
    "imp": [
     "implode",
     "shock"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": -0.05,
    "sg": {
     "g": "crescents",
     "sh": "square",
     "k": 1.28,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力145の攻撃。与えたダメージの33%を受ける。",
   "fxs": {
    "car": "none",
    "pre": "stretch",
    "sh": "square",
    "ish": "crystal",
    "c": [
     "#7fd8e8",
     "#e8fbff",
     "#bff6ff"
    ],
    "n": 5,
    "sz": 14,
    "path": "arc",
    "dur": 280,
    "tr": true,
    "imp": [
     "shock",
     "petals"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 2,
    "spin": 0.19,
    "sg": {
     "g": "breath",
     "sh": "sparkle",
     "k": 0.91,
     "dir": 1
    }
   }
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
   "desc": "相手全体に威力90の攻撃。10%でとうけつにする。",
   "fxs": {
    "car": "rain",
    "pre": "jump",
    "sh": "crystal",
    "ish": "square",
    "c": [
     "#7fd8e8",
     "#d8f6ff",
     "#bff6ff"
    ],
    "n": 7,
    "sz": 13,
    "path": "loop",
    "dur": 360,
    "tr": false,
    "imp": [
     "stars",
     "petals"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 2,
    "spin": -0.22,
    "sg": {
     "g": "bolts",
     "sh": "square",
     "k": 1.15,
     "dir": 1
    }
   }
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
    "atk": -1,
    "def": -1,
    "spd": -1
   },
   "fx": "debuff",
   "desc": "相手全員のこうげきを1段階・ぼうぎょを1段階・すばやさを1段階下げる。",
   "fxs": {
    "car": "down",
    "pre": "none",
    "sh": "crystal",
    "ish": "shard",
    "c": [
     "#ffffff",
     "#5ab8d8",
     "#7fd8e8"
    ],
    "n": 4,
    "sz": 11,
    "path": "line",
    "dur": 360,
    "tr": true,
    "imp": [
     "explode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.25,
    "sg": {
     "g": "fountain",
     "sh": "sparkle",
     "k": 1.15,
     "dir": 1
    }
   }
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
    "atk": 1,
    "def": 1
   },
   "fx": "buff",
   "desc": "味方全員のこうげきを1段階・ぼうぎょを1段階上げる。",
   "fxs": {
    "car": "up",
    "pre": "spin",
    "sh": "square",
    "ish": "shard",
    "c": [
     "#e8fbff",
     "#ffffff",
     "#bff6ff"
    ],
    "n": 3,
    "sz": 14,
    "path": "line",
    "dur": 420,
    "tr": true,
    "imp": [
     "explode",
     "cross"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": 0.05,
    "sg": {
     "g": "swell",
     "sh": "star",
     "k": 1.22,
     "dir": 1
    }
   }
  },
  {
   "id": "fighting_x01",
   "name": "しゅぎょうタックル",
   "type": "fighting",
   "kind": "attack",
   "power": 15,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "hit",
   "desc": "正面の相手に威力15の攻撃。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "pillar",
    "pre": "none",
    "sh": "ring",
    "ish": "circle",
    "c": [
     "#e0322b",
     "#ffffff",
     "#ffd23f"
    ],
    "n": 1,
    "sz": 9,
    "path": "loop",
    "dur": 240,
    "tr": true,
    "imp": [
     "spiral"
    ],
    "shk": 0,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.2,
    "sg": {
     "g": "rings",
     "sh": "star",
     "k": 1.1,
     "dir": 1
    }
   }
  },
  {
   "id": "fighting_x02",
   "name": "げきとうラッシュ",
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
   "desc": "正面の相手に威力15の攻撃。クリティカルが出やすい。2〜4回連続で攻撃。",
   "crit": true,
   "fxs": {
    "car": "spiral",
    "pre": "none",
    "sh": "star",
    "ish": "star",
    "c": [
     "#ff8a3a",
     "#e0322b",
     "#c22e28"
    ],
    "n": 3,
    "sz": 10,
    "path": "zig",
    "dur": 280,
    "tr": true,
    "imp": [
     "sparks"
    ],
    "shk": 0,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.32,
    "sg": {
     "g": "cross",
     "sh": "star",
     "k": 1.06,
     "dir": -1
    }
   }
  },
  {
   "id": "fighting_x03",
   "name": "ぶしどうキック",
   "type": "fighting",
   "kind": "attack",
   "power": 20,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "kick",
   "desc": "正面の相手に威力20の攻撃。30%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.3
   },
   "fxs": {
    "car": "kick",
    "pre": "glow",
    "sh": "ring",
    "ish": "ring",
    "c": [
     "#c22e28",
     "#ff8a3a",
     "#ffffff"
    ],
    "n": 3,
    "sz": 11,
    "path": "wave",
    "dur": 280,
    "tr": true,
    "imp": [
     "explode"
    ],
    "shk": 0,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.35,
    "sg": {
     "g": "stormL",
     "sh": "sparkle",
     "k": 1.22,
     "dir": -1
    }
   }
  },
  {
   "id": "fighting_x04",
   "name": "げきとうスピン",
   "type": "fighting",
   "kind": "attack",
   "power": 15,
   "tier": 1,
   "target": "all",
   "missRisk": 0.0,
   "fx": "kick",
   "desc": "相手全体に威力15の攻撃。",
   "fxs": {
    "car": "kick",
    "pre": "charge",
    "sh": "circle",
    "ish": "sparkle",
    "c": [
     "#ffe0c0",
     "#e0322b",
     "#ff8a3a"
    ],
    "n": 1,
    "sz": 8,
    "path": "wave",
    "dur": 280,
    "tr": false,
    "imp": [
     "explode"
    ],
    "shk": 0,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.2,
    "sg": {
     "g": "vortexLift",
     "sh": "circle",
     "k": 0.93,
     "dir": 1
    }
   }
  },
  {
   "id": "fighting_x05",
   "name": "きあいスナイプ",
   "type": "fighting",
   "kind": "attack",
   "power": 60,
   "tier": 2,
   "target": "lowest",
   "missRisk": 0.1,
   "fx": "punch",
   "desc": "一番HPが少ない相手に威力60の攻撃。",
   "fxs": {
    "car": "fist",
    "pre": "none",
    "sh": "sparkle",
    "ish": "ring",
    "c": [
     "#ffe0c0",
     "#ffd23f",
     "#c22e28"
    ],
    "n": 3,
    "sz": 8,
    "path": "arc",
    "dur": 420,
    "tr": true,
    "imp": [
     "burst"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": 0.01,
    "sg": {
     "g": "rain",
     "sh": "circle",
     "k": 1.07,
     "dir": 1
    }
   }
  },
  {
   "id": "fighting_x06",
   "name": "しゅぎょうウェーブ",
   "type": "fighting",
   "kind": "attack",
   "power": 45,
   "tier": 2,
   "target": "all",
   "missRisk": 0.1,
   "fx": "kick",
   "desc": "相手全体に威力45の攻撃。クリティカルが出やすい。",
   "crit": true,
   "fxs": {
    "car": "kick",
    "pre": "jump",
    "sh": "sparkle",
    "ish": "ring",
    "c": [
     "#e0322b",
     "#c22e28",
     "#ffe0c0"
    ],
    "n": 3,
    "sz": 9,
    "path": "loop",
    "dur": 420,
    "tr": true,
    "imp": [
     "splash"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.2,
    "sg": {
     "g": "spikes",
     "sh": "square",
     "k": 1.11,
     "dir": -1
    }
   }
  },
  {
   "id": "fighting_x07",
   "name": "ばくれつファング",
   "type": "fighting",
   "kind": "attack",
   "power": 70,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "bite",
   "desc": "正面の相手に威力70の攻撃。30%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.3
   },
   "fxs": {
    "car": "bite",
    "pre": "shake",
    "sh": "star",
    "ish": "circle",
    "c": [
     "#ffffff",
     "#ffe0c0",
     "#e0322b"
    ],
    "n": 2,
    "sz": 10,
    "path": "zig",
    "dur": 280,
    "tr": true,
    "imp": [
     "burst"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": 0.16,
    "sg": {
     "g": "wave",
     "sh": "square",
     "k": 1.04,
     "dir": 1
    }
   }
  },
  {
   "id": "fighting_x08",
   "name": "ちょうぜつドレイン",
   "type": "fighting",
   "kind": "attack",
   "power": 60,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "drain",
   "drain": 0.5,
   "desc": "正面の相手に威力60の攻撃。与えたダメージの50%回復。",
   "fxs": {
    "car": "drain",
    "pre": "charge",
    "sh": "sparkle",
    "ish": "star",
    "c": [
     "#ff8a3a",
     "#ffe0c0",
     "#ffd23f"
    ],
    "n": 3,
    "sz": 8,
    "path": "loop",
    "dur": 240,
    "tr": false,
    "imp": [
     "petals"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": 0.33,
    "sg": {
     "g": "swell",
     "sh": "star",
     "k": 0.88,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力70の攻撃。クリティカルが出やすい。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "slashes",
    "pre": "none",
    "sh": "star",
    "ish": "ring",
    "c": [
     "#ffe0c0",
     "#ff8a3a",
     "#ffd23f"
    ],
    "n": 4,
    "sz": 12,
    "path": "line",
    "dur": 280,
    "tr": true,
    "imp": [
     "shatter",
     "petals"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": 0.16,
    "sg": {
     "g": "breath",
     "sh": "ring",
     "k": 1.07,
     "dir": 1
    }
   }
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
   "desc": "ランダムな相手に威力80の攻撃。",
   "fxs": {
    "car": "none",
    "pre": "none",
    "sh": "star",
    "ish": "star",
    "c": [
     "#e0322b",
     "#ff8a3a",
     "#ffffff"
    ],
    "n": 2,
    "sz": 9,
    "path": "line",
    "dur": 320,
    "tr": true,
    "imp": [
     "stars",
     "implode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.02,
    "sg": {
     "g": "vortexOut",
     "sh": "square",
     "k": 1.06,
     "dir": -1
    }
   }
  },
  {
   "id": "fighting_x11",
   "name": "ちょうぜつクロー",
   "type": "fighting",
   "kind": "attack",
   "power": 85,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "claw",
   "crit": true,
   "desc": "正面の相手に威力85の攻撃。クリティカルが出やすい。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "slashes",
    "pre": "shake",
    "sh": "circle",
    "ish": "ring",
    "c": [
     "#ffd23f",
     "#ffe0c0",
     "#ff8a3a"
    ],
    "n": 4,
    "sz": 9,
    "path": "zig",
    "dur": 240,
    "tr": false,
    "imp": [
     "explode",
     "burst"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.18,
    "sg": {
     "g": "crescents",
     "sh": "star",
     "k": 0.79,
     "dir": -1
    }
   }
  },
  {
   "id": "fighting_x12",
   "name": "きあいパンチ",
   "type": "fighting",
   "kind": "attack",
   "power": 100,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "punch",
   "desc": "正面の相手に威力100の攻撃。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "fist",
    "pre": "stretch",
    "sh": "circle",
    "ish": "circle",
    "c": [
     "#ffd23f",
     "#ffe0c0",
     "#ff8a3a"
    ],
    "n": 3,
    "sz": 12,
    "path": "zig",
    "dur": 360,
    "tr": false,
    "imp": [
     "shatter",
     "sparks"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": -0.15,
    "sg": {
     "g": "meteor",
     "sh": "square",
     "k": 0.92,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力50＋出目×11の攻撃。",
   "fxs": {
    "car": "dice",
    "pre": "charge",
    "sh": "circle",
    "ish": "sparkle",
    "c": [
     "#e0322b",
     "#ffe0c0",
     "#ffffff"
    ],
    "n": 4,
    "sz": 11,
    "path": "line",
    "dur": 420,
    "tr": true,
    "imp": [
     "explode",
     "stars"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": -0.04,
    "sg": {
     "g": "nova",
     "sh": "square",
     "k": 0.87,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力105の攻撃。相手が状態異常だと威力2倍。",
   "fxs": {
    "car": "proj",
    "pre": "charge",
    "sh": "ring",
    "ish": "star",
    "c": [
     "#ffd23f",
     "#e0322b",
     "#ffffff"
    ],
    "n": 4,
    "sz": 11,
    "path": "zig",
    "dur": 240,
    "tr": false,
    "imp": [
     "sparks",
     "spiral"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 2,
    "spin": 0.16,
    "sg": {
     "g": "chain",
     "sh": "square",
     "k": 0.75,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力135の攻撃。与えたダメージの33%を受ける。",
   "fxs": {
    "car": "pillar",
    "pre": "none",
    "sh": "circle",
    "ish": "circle",
    "c": [
     "#ffffff",
     "#ffd23f",
     "#ffe0c0"
    ],
    "n": 3,
    "sz": 15,
    "path": "line",
    "dur": 360,
    "tr": true,
    "imp": [
     "cross",
     "burst"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 2,
    "spin": -0.2,
    "sg": {
     "g": "bolts",
     "sh": "square",
     "k": 1.2,
     "dir": -1
    }
   }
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
    "atk": 1,
    "spd": 1
   },
   "fx": "buff",
   "desc": "味方全員のこうげきを1段階・すばやさを1段階上げる。",
   "fxs": {
    "car": "up",
    "pre": "none",
    "sh": "ring",
    "ish": "circle",
    "c": [
     "#ff8a3a",
     "#ffe0c0",
     "#ffffff"
    ],
    "n": 4,
    "sz": 12,
    "path": "zig",
    "dur": 280,
    "tr": true,
    "imp": [
     "sparks"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.18,
    "sg": {
     "g": "halo",
     "sh": "square",
     "k": 0.96,
     "dir": -1
    }
   }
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
   "pct": 0.4,
   "fx": "heal",
   "desc": "味方全員のHPを40%回復する。",
   "fxs": {
    "car": "up",
    "pre": "spin",
    "sh": "sparkle",
    "ish": "ring",
    "c": [
     "#ff8a3a",
     "#ffe0c0",
     "#e0322b"
    ],
    "n": 4,
    "sz": 11,
    "path": "arc",
    "dur": 240,
    "tr": false,
    "imp": [
     "explode",
     "sparks"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.4,
    "sg": {
     "g": "fountain",
     "sh": "star",
     "k": 1.21,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力35の攻撃。10%でちゅうどくにする。",
   "fxs": {
    "car": "beam",
    "pre": "spin",
    "sh": "wisp",
    "ish": "wisp",
    "c": [
     "#7c2d9a",
     "#c45bd8",
     "#b04fd0"
    ],
    "n": 2,
    "sz": 8,
    "path": "loop",
    "dur": 280,
    "tr": false,
    "imp": [
     "shock"
    ],
    "shk": 0,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.27,
    "sg": {
     "g": "nova",
     "sh": "square",
     "k": 1.17,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力20＋出目×5の攻撃。15%でちゅうどくにする。",
   "fxs": {
    "car": "dice",
    "pre": "jump",
    "sh": "bubble",
    "ish": "bubble",
    "c": [
     "#7ce05a",
     "#e2a8ff",
     "#5a1a70"
    ],
    "n": 3,
    "sz": 7,
    "path": "line",
    "dur": 240,
    "tr": false,
    "imp": [
     "stars"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.0,
    "sg": {
     "g": "stormL",
     "sh": "sparkle",
     "k": 1.25,
     "dir": 1
    }
   }
  },
  {
   "id": "poison_x03",
   "name": "ぬまちパンチ",
   "type": "poison",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "punch",
   "status": "poison",
   "chance": 0.2,
   "desc": "正面の相手に威力40の攻撃。20%でちゅうどくにする。",
   "fxs": {
    "car": "fist",
    "pre": "glow",
    "sh": "bubble",
    "ish": "bubble",
    "c": [
     "#b04fd0",
     "#5a1a70",
     "#7ce05a"
    ],
    "n": 1,
    "sz": 9,
    "path": "loop",
    "dur": 280,
    "tr": true,
    "imp": [
     "burst"
    ],
    "shk": 0,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": 0.33,
    "sg": {
     "g": "bind",
     "sh": "sparkle",
     "k": 1.01,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力35の攻撃。20%でちゅうどくにする。",
   "fxs": {
    "car": "bite",
    "pre": "spin",
    "sh": "circle",
    "ish": "wisp",
    "c": [
     "#7c2d9a",
     "#b04fd0",
     "#e2a8ff"
    ],
    "n": 3,
    "sz": 10,
    "path": "arc",
    "dur": 420,
    "tr": true,
    "imp": [
     "shatter"
    ],
    "shk": 0,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.26,
    "sg": {
     "g": "ram",
     "sh": "drop",
     "k": 1.09,
     "dir": -1
    }
   }
  },
  {
   "id": "poison_x05",
   "name": "どくぬまアロー",
   "type": "poison",
   "kind": "attack",
   "power": 30,
   "tier": 2,
   "target": "random",
   "missRisk": 0.1,
   "fx": "sludge",
   "hits": [
    2,
    3
   ],
   "desc": "ランダムな相手に威力30の攻撃。2〜3回連続で攻撃。",
   "fxs": {
    "car": "proj",
    "pre": "glow",
    "sh": "drop",
    "ish": "drop",
    "c": [
     "#5a1a70",
     "#c45bd8",
     "#b04fd0"
    ],
    "n": 3,
    "sz": 11,
    "path": "wave",
    "dur": 420,
    "tr": true,
    "imp": [
     "burst"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.34,
    "sg": {
     "g": "chain",
     "sh": "circle",
     "k": 0.84,
     "dir": -1
    }
   }
  },
  {
   "id": "poison_x06",
   "name": "ぬまちクラッシュ",
   "type": "poison",
   "kind": "attack",
   "power": 70,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "blast",
   "statusBoost": true,
   "desc": "正面の相手に威力70の攻撃。相手が状態異常だと威力2倍。",
   "fxs": {
    "car": "pillar",
    "pre": "none",
    "sh": "wisp",
    "ish": "drop",
    "c": [
     "#7c2d9a",
     "#e2a8ff",
     "#5a1a70"
    ],
    "n": 2,
    "sz": 8,
    "path": "arc",
    "dur": 320,
    "tr": false,
    "imp": [
     "petals"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": 0.27,
    "sg": {
     "g": "bolts",
     "sh": "drop",
     "k": 0.89,
     "dir": 1
    }
   }
  },
  {
   "id": "poison_x07",
   "name": "どくどくウェーブ",
   "type": "poison",
   "kind": "attack",
   "power": 50,
   "tier": 2,
   "target": "all",
   "missRisk": 0.1,
   "fx": "poison",
   "desc": "相手全体に威力50の攻撃。クリティカルが出やすい。",
   "crit": true,
   "fxs": {
    "car": "rain",
    "pre": "glow",
    "sh": "bubble",
    "ish": "circle",
    "c": [
     "#7ce05a",
     "#c45bd8",
     "#e2a8ff"
    ],
    "n": 5,
    "sz": 10,
    "path": "arc",
    "dur": 420,
    "tr": true,
    "imp": [
     "petals"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": 0.12,
    "sg": {
     "g": "cross",
     "sh": "wisp",
     "k": 0.99,
     "dir": 1
    }
   }
  },
  {
   "id": "poison_x08",
   "name": "むらさきキック",
   "type": "poison",
   "kind": "attack",
   "power": 75,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "kick",
   "desc": "正面の相手に威力75の攻撃。30%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.3
   },
   "fxs": {
    "car": "kick",
    "pre": "glow",
    "sh": "bubble",
    "ish": "circle",
    "c": [
     "#7ce05a",
     "#b04fd0",
     "#e2a8ff"
    ],
    "n": 4,
    "sz": 10,
    "path": "arc",
    "dur": 320,
    "tr": true,
    "imp": [
     "stars"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.25,
    "sg": {
     "g": "rush",
     "sh": "circle",
     "k": 0.93,
     "dir": 1
    }
   }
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
   "desc": "一番HPが少ない相手に威力80の攻撃。15%でちゅうどくにする。",
   "fxs": {
    "car": "proj",
    "pre": "shake",
    "sh": "circle",
    "ish": "drop",
    "c": [
     "#b04fd0",
     "#7ce05a",
     "#7c2d9a"
    ],
    "n": 3,
    "sz": 9,
    "path": "arc",
    "dur": 360,
    "tr": true,
    "imp": [
     "burst",
     "ring"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": 0.27,
    "sg": {
     "g": "spiralOut",
     "sh": "square",
     "k": 1.07,
     "dir": -1
    }
   }
  },
  {
   "id": "poison_x10",
   "name": "どくぬまラッシュ",
   "type": "poison",
   "kind": "attack",
   "power": 40,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "multi",
   "hits": [
    2,
    4
   ],
   "desc": "正面の相手に威力40の攻撃。2〜4回連続で攻撃。",
   "fxs": {
    "car": "volley",
    "pre": "charge",
    "sh": "wisp",
    "ish": "drop",
    "c": [
     "#b04fd0",
     "#7ce05a",
     "#e2a8ff"
    ],
    "n": 5,
    "sz": 12,
    "path": "arc",
    "dur": 420,
    "tr": true,
    "imp": [
     "stars"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.3,
    "sg": {
     "g": "rings",
     "sh": "circle",
     "k": 0.94,
     "dir": 1
    }
   }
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
   "desc": "ランダムな相手に威力70の攻撃。20%でちゅうどくにする。",
   "fxs": {
    "car": "none",
    "pre": "glow",
    "sh": "wisp",
    "ish": "wisp",
    "c": [
     "#7c2d9a",
     "#7ce05a",
     "#e2a8ff"
    ],
    "n": 2,
    "sz": 9,
    "path": "arc",
    "dur": 240,
    "tr": false,
    "imp": [
     "shock",
     "implode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": 0.31,
    "sg": {
     "g": "rain",
     "sh": "star",
     "k": 1.23,
     "dir": -1
    }
   }
  },
  {
   "id": "poison_x12",
   "name": "ぬまちストーム",
   "type": "poison",
   "kind": "attack",
   "power": 80,
   "tier": 4,
   "target": "all",
   "missRisk": 0.55,
   "fx": "poison",
   "desc": "相手全体に威力80の攻撃。クリティカルが出やすい。",
   "crit": true,
   "fxs": {
    "car": "pillar",
    "pre": "glow",
    "sh": "circle",
    "ish": "circle",
    "c": [
     "#7ce05a",
     "#7c2d9a",
     "#e2a8ff"
    ],
    "n": 3,
    "sz": 10,
    "path": "line",
    "dur": 420,
    "tr": false,
    "imp": [
     "stars",
     "explode"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 1,
    "spin": -0.15,
    "sg": {
     "g": "cracks",
     "sh": "bubble",
     "k": 1.24,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力110の攻撃。20%でちゅうどくにする。与えたダメージの33%を受ける。",
   "fxs": {
    "car": "pillar",
    "pre": "stretch",
    "sh": "bubble",
    "ish": "bubble",
    "c": [
     "#e2a8ff",
     "#c45bd8",
     "#b04fd0"
    ],
    "n": 3,
    "sz": 13,
    "path": "arc",
    "dur": 240,
    "tr": false,
    "imp": [
     "explode",
     "petals"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": 0.37,
    "sg": {
     "g": "vortexOut",
     "sh": "bubble",
     "k": 0.86,
     "dir": 1
    }
   }
  },
  {
   "id": "poison_x14",
   "name": "しびれガススラッシュ",
   "type": "poison",
   "kind": "attack",
   "power": 130,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "slash",
   "crit": true,
   "desc": "正面の相手に威力130の攻撃。クリティカルが出やすい。",
   "fxs": {
    "car": "slashes",
    "pre": "spin",
    "sh": "circle",
    "ish": "circle",
    "c": [
     "#7c2d9a",
     "#5a1a70",
     "#7ce05a"
    ],
    "n": 3,
    "sz": 13,
    "path": "arc",
    "dur": 360,
    "tr": true,
    "imp": [
     "shock",
     "stars"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 2,
    "spin": -0.35,
    "sg": {
     "g": "eyes",
     "sh": "circle",
     "k": 0.77,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力105の攻撃。20%でちゅうどくにする。",
   "fxs": {
    "car": "beam",
    "pre": "glow",
    "sh": "circle",
    "ish": "circle",
    "c": [
     "#7ce05a",
     "#c45bd8",
     "#e2a8ff"
    ],
    "n": 5,
    "sz": 12,
    "path": "line",
    "dur": 360,
    "tr": true,
    "imp": [
     "implode",
     "ring"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 2,
    "spin": -0.17,
    "sg": {
     "g": "vortexLift",
     "sh": "drop",
     "k": 0.93,
     "dir": -1
    }
   }
  },
  {
   "id": "poison_x16",
   "name": "どくどくのまい",
   "type": "poison",
   "power": 0,
   "tier": 3,
   "missRisk": 0.3,
   "kind": "buff",
   "target": "allies",
   "stats": {
    "def": 1,
    "spd": 1
   },
   "fx": "buff",
   "desc": "味方全員のぼうぎょを1段階・すばやさを1段階上げる。",
   "fxs": {
    "car": "up",
    "pre": "glow",
    "sh": "bubble",
    "ish": "bubble",
    "c": [
     "#b04fd0",
     "#7ce05a",
     "#5a1a70"
    ],
    "n": 3,
    "sz": 10,
    "path": "line",
    "dur": 360,
    "tr": true,
    "imp": [
     "ring",
     "explode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": 0.24,
    "sg": {
     "g": "fountain",
     "sh": "sparkle",
     "k": 0.87,
     "dir": 1
    }
   }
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
   "desc": "味方全員の状態異常と能力ダウンを治す。さらに自分のHPを15%回復する。",
   "healPct": 0.15,
   "fxs": {
    "car": "up",
    "pre": "spin",
    "sh": "bubble",
    "ish": "drop",
    "c": [
     "#e2a8ff",
     "#7c2d9a",
     "#5a1a70"
    ],
    "n": 4,
    "sz": 10,
    "path": "zig",
    "dur": 240,
    "tr": true,
    "imp": [
     "sparks"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.34,
    "sg": {
     "g": "storm",
     "sh": "star",
     "k": 1.21,
     "dir": 1
    }
   }
  },
  {
   "id": "ground_x01",
   "name": "つちけむりパンチ",
   "type": "ground",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "punch",
   "desc": "正面の相手に威力40の攻撃。10%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.1
   },
   "fxs": {
    "car": "fist",
    "pre": "none",
    "sh": "square",
    "ish": "rockchip",
    "c": [
     "#8a5a2e",
     "#e2bf65",
     "#f4e7c5"
    ],
    "n": 1,
    "sz": 9,
    "path": "zig",
    "dur": 360,
    "tr": true,
    "imp": [
     "spiral"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.32,
    "sg": {
     "g": "crescents",
     "sh": "rockchip",
     "k": 1.3,
     "dir": 1
    }
   }
  },
  {
   "id": "ground_x02",
   "name": "つちけむりショット",
   "type": "ground",
   "kind": "attack",
   "power": 45,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "mud",
   "desc": "正面の相手に威力45の攻撃。10%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.1
   },
   "fxs": {
    "car": "spiral",
    "pre": "charge",
    "sh": "square",
    "ish": "rockchip",
    "c": [
     "#f4e7c5",
     "#c9a06a",
     "#6d5a3a"
    ],
    "n": 3,
    "sz": 8,
    "path": "loop",
    "dur": 320,
    "tr": true,
    "imp": [
     "spiral"
    ],
    "shk": 0,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": 0.28,
    "sg": {
     "g": "spiralOut",
     "sh": "sparkle",
     "k": 0.98,
     "dir": 1
    }
   }
  },
  {
   "id": "ground_x03",
   "name": "ちそうアロー",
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
   "desc": "ランダムな相手に威力15の攻撃。クリティカルが出やすい。2〜3回連続で攻撃。",
   "crit": true,
   "fxs": {
    "car": "proj",
    "pre": "glow",
    "sh": "circle",
    "ish": "rockchip",
    "c": [
     "#6d5a3a",
     "#c9a06a",
     "#e2bf65"
    ],
    "n": 3,
    "sz": 11,
    "path": "loop",
    "dur": 280,
    "tr": false,
    "imp": [
     "burst"
    ],
    "shk": 0,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.21,
    "sg": {
     "g": "breath",
     "sh": "sparkle",
     "k": 0.97,
     "dir": -1
    }
   }
  },
  {
   "id": "ground_x04",
   "name": "がんばんダイス",
   "type": "ground",
   "kind": "attack",
   "power": 20,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "diceScale": 4,
   "fx": "dice",
   "desc": "正面の相手に威力20＋出目×4の攻撃。",
   "fxs": {
    "car": "dice",
    "pre": "jump",
    "sh": "circle",
    "ish": "rockchip",
    "c": [
     "#f4e7c5",
     "#e2bf65",
     "#a8763e"
    ],
    "n": 2,
    "sz": 7,
    "path": "zig",
    "dur": 420,
    "tr": false,
    "imp": [
     "stars"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.37,
    "sg": {
     "g": "storm",
     "sh": "circle",
     "k": 0.85,
     "dir": -1
    }
   }
  },
  {
   "id": "ground_x05",
   "name": "じなりスピン",
   "type": "ground",
   "kind": "attack",
   "power": 35,
   "tier": 2,
   "target": "all",
   "missRisk": 0.1,
   "fx": "quake",
   "desc": "相手全体に威力35の攻撃。クリティカルが出やすい。",
   "crit": true,
   "fxs": {
    "car": "pillar",
    "pre": "stretch",
    "sh": "rockchip",
    "ish": "rockchip",
    "c": [
     "#6d5a3a",
     "#c9a06a",
     "#a8763e"
    ],
    "n": 3,
    "sz": 8,
    "path": "zig",
    "dur": 320,
    "tr": false,
    "imp": [
     "explode"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.39,
    "sg": {
     "g": "vortexIn",
     "sh": "circle",
     "k": 0.83,
     "dir": 1
    }
   }
  },
  {
   "id": "ground_x06",
   "name": "ちそうボム",
   "type": "ground",
   "kind": "attack",
   "power": 60,
   "tier": 2,
   "target": "random",
   "missRisk": 0.1,
   "fx": "blast",
   "desc": "ランダムな相手に威力60の攻撃。",
   "fxs": {
    "car": "pillar",
    "pre": "stretch",
    "sh": "circle",
    "ish": "circle",
    "c": [
     "#c9a06a",
     "#f4e7c5",
     "#a8763e"
    ],
    "n": 2,
    "sz": 11,
    "path": "wave",
    "dur": 240,
    "tr": true,
    "imp": [
     "petals"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.1,
    "sg": {
     "g": "cracks",
     "sh": "rockchip",
     "k": 0.96,
     "dir": -1
    }
   }
  },
  {
   "id": "ground_x07",
   "name": "ちそうクラッシュ",
   "type": "ground",
   "kind": "attack",
   "power": 45,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "blast",
   "statusBoost": true,
   "desc": "正面の相手に威力45の攻撃。相手が状態異常だと威力2倍。",
   "fxs": {
    "car": "pillar",
    "pre": "jump",
    "sh": "circle",
    "ish": "circle",
    "c": [
     "#e2bf65",
     "#c9a06a",
     "#6d5a3a"
    ],
    "n": 3,
    "sz": 12,
    "path": "arc",
    "dur": 360,
    "tr": false,
    "imp": [
     "explode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": 0.39,
    "sg": {
     "g": "wave",
     "sh": "rockchip",
     "k": 0.92,
     "dir": 1
    }
   }
  },
  {
   "id": "ground_x08",
   "name": "こうやタックル",
   "type": "ground",
   "kind": "attack",
   "power": 80,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "hit",
   "desc": "正面の相手に威力80の攻撃。30%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.3
   },
   "fxs": {
    "car": "pillar",
    "pre": "stretch",
    "sh": "rockchip",
    "ish": "circle",
    "c": [
     "#a8763e",
     "#c9a06a",
     "#e2bf65"
    ],
    "n": 2,
    "sz": 10,
    "path": "zig",
    "dur": 280,
    "tr": false,
    "imp": [
     "stars"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": 0.19,
    "sg": {
     "g": "meteor",
     "sh": "rockchip",
     "k": 1.04,
     "dir": 1
    }
   }
  },
  {
   "id": "ground_x09",
   "name": "こうやラッシュ",
   "type": "ground",
   "kind": "attack",
   "power": 45,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "multi",
   "hits": [
    2,
    4
   ],
   "desc": "正面の相手に威力45の攻撃。2〜4回連続で攻撃。",
   "fxs": {
    "car": "spiral",
    "pre": "jump",
    "sh": "rockchip",
    "ish": "rockchip",
    "c": [
     "#c9a06a",
     "#8a5a2e",
     "#6d5a3a"
    ],
    "n": 4,
    "sz": 9,
    "path": "line",
    "dur": 240,
    "tr": true,
    "imp": [
     "sparks"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.35,
    "sg": {
     "g": "rush",
     "sh": "circle",
     "k": 0.76,
     "dir": -1
    }
   }
  },
  {
   "id": "ground_x10",
   "name": "がんばんクロー",
   "type": "ground",
   "kind": "attack",
   "power": 90,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "claw",
   "crit": true,
   "desc": "正面の相手に威力90の攻撃。クリティカルが出やすい。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "slashes",
    "pre": "shake",
    "sh": "rockchip",
    "ish": "square",
    "c": [
     "#e2bf65",
     "#a8763e",
     "#8a5a2e"
    ],
    "n": 3,
    "sz": 9,
    "path": "arc",
    "dur": 240,
    "tr": true,
    "imp": [
     "shatter",
     "splash"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.06,
    "sg": {
     "g": "swell",
     "sh": "sparkle",
     "k": 1.23,
     "dir": -1
    }
   }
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
   "desc": "一番HPが少ない相手に威力80の攻撃。",
   "fxs": {
    "car": "volley",
    "pre": "none",
    "sh": "circle",
    "ish": "circle",
    "c": [
     "#e2bf65",
     "#8a5a2e",
     "#c9a06a"
    ],
    "n": 5,
    "sz": 13,
    "path": "zig",
    "dur": 240,
    "tr": false,
    "imp": [
     "shatter",
     "implode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": 0.2,
    "sg": {
     "g": "rain",
     "sh": "rockchip",
     "k": 1.18,
     "dir": -1
    }
   }
  },
  {
   "id": "ground_x12",
   "name": "こうやファング",
   "type": "ground",
   "kind": "attack",
   "power": 105,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "bite",
   "desc": "正面の相手に威力105の攻撃。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "bite",
    "pre": "none",
    "sh": "rockchip",
    "ish": "circle",
    "c": [
     "#8a5a2e",
     "#e2bf65",
     "#a8763e"
    ],
    "n": 4,
    "sz": 11,
    "path": "wave",
    "dur": 280,
    "tr": true,
    "imp": [
     "burst",
     "sparks"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 1,
    "spin": 0.07,
    "sg": {
     "g": "bolts",
     "sh": "star",
     "k": 0.77,
     "dir": 1
    }
   }
  },
  {
   "id": "ground_x13",
   "name": "だいちビーム",
   "type": "ground",
   "kind": "attack",
   "power": 110,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "beam",
   "desc": "正面の相手に威力110の攻撃。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "beam",
    "pre": "shake",
    "sh": "rockchip",
    "ish": "circle",
    "c": [
     "#c9a06a",
     "#6d5a3a",
     "#e2bf65"
    ],
    "n": 3,
    "sz": 14,
    "path": "line",
    "dur": 280,
    "tr": true,
    "imp": [
     "petals",
     "implode"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 1,
    "spin": 0.25,
    "sg": {
     "g": "cross",
     "sh": "square",
     "k": 1.13,
     "dir": 1
    }
   }
  },
  {
   "id": "ground_x14",
   "name": "がんばんウェーブ",
   "type": "ground",
   "kind": "attack",
   "power": 110,
   "tier": 5,
   "target": "all",
   "missRisk": 0.8,
   "fx": "quake",
   "desc": "相手全体に威力110の攻撃。",
   "fxs": {
    "car": "pillar",
    "pre": "glow",
    "sh": "circle",
    "ish": "rockchip",
    "c": [
     "#8a5a2e",
     "#f4e7c5",
     "#a8763e"
    ],
    "n": 4,
    "sz": 14,
    "path": "arc",
    "dur": 240,
    "tr": true,
    "imp": [
     "spiral",
     "petals"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 2,
    "spin": -0.39,
    "sg": {
     "g": "nova",
     "sh": "star",
     "k": 1.29,
     "dir": -1
    }
   }
  },
  {
   "id": "ground_x15",
   "name": "こうやストーム",
   "type": "ground",
   "kind": "attack",
   "power": 115,
   "tier": 5,
   "target": "all",
   "missRisk": 0.8,
   "fx": "quake",
   "desc": "相手全体に威力115の攻撃。",
   "fxs": {
    "car": "pillar",
    "pre": "stretch",
    "sh": "rockchip",
    "ish": "circle",
    "c": [
     "#a8763e",
     "#6d5a3a",
     "#e2bf65"
    ],
    "n": 4,
    "sz": 14,
    "path": "line",
    "dur": 280,
    "tr": true,
    "imp": [
     "ring",
     "splash"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 2,
    "spin": 0.36,
    "sg": {
     "g": "vortexLift",
     "sh": "square",
     "k": 1.03,
     "dir": 1
    }
   }
  },
  {
   "id": "ground_x16",
   "name": "ちそうオーラ",
   "type": "ground",
   "power": 0,
   "tier": 4,
   "missRisk": 0.55,
   "kind": "buff",
   "target": "allies",
   "stats": {
    "atk": 1,
    "def": 1,
    "spd": 1
   },
   "fx": "buff",
   "desc": "味方全員のこうげきを1段階・ぼうぎょを1段階・すばやさを1段階上げる。",
   "fxs": {
    "car": "up",
    "pre": "spin",
    "sh": "square",
    "ish": "rockchip",
    "c": [
     "#8a5a2e",
     "#6d5a3a",
     "#e2bf65"
    ],
    "n": 3,
    "sz": 10,
    "path": "arc",
    "dur": 280,
    "tr": true,
    "imp": [
     "cross",
     "stars"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 1,
    "spin": 0.18,
    "sg": {
     "g": "halo",
     "sh": "sparkle",
     "k": 0.87,
     "dir": -1
    }
   }
  },
  {
   "id": "ground_x17",
   "name": "だいちのろい",
   "type": "ground",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "debuff",
   "target": "front",
   "stats": {
    "atk": -1
   },
   "fx": "debuff",
   "desc": "正面の相手のこうげきを1段階下げる。",
   "fxs": {
    "car": "down",
    "pre": "none",
    "sh": "square",
    "ish": "rockchip",
    "c": [
     "#a8763e",
     "#c9a06a",
     "#6d5a3a"
    ],
    "n": 4,
    "sz": 12,
    "path": "arc",
    "dur": 420,
    "tr": true,
    "imp": [
     "shock"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.25,
    "sg": {
     "g": "vortexOut",
     "sh": "sparkle",
     "k": 0.89,
     "dir": 1
    }
   }
  },
  {
   "id": "flying_x01",
   "name": "かぜファング",
   "type": "flying",
   "kind": "attack",
   "power": 35,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "bite",
   "desc": "正面の相手に威力35の攻撃。10%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.1
   },
   "fxs": {
    "car": "bite",
    "pre": "charge",
    "sh": "line",
    "ish": "feather",
    "c": [
     "#d8e6ff",
     "#a98ff3",
     "#ffffff"
    ],
    "n": 2,
    "sz": 8,
    "path": "arc",
    "dur": 240,
    "tr": false,
    "imp": [
     "petals"
    ],
    "shk": 0,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.24,
    "sg": {
     "g": "cracks",
     "sh": "sparkle",
     "k": 0.79,
     "dir": 1
    }
   }
  },
  {
   "id": "flying_x02",
   "name": "はばたきショット",
   "type": "flying",
   "kind": "attack",
   "power": 50,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "wind",
   "desc": "正面の相手に威力50の攻撃。10%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.1
   },
   "fxs": {
    "car": "volley",
    "pre": "charge",
    "sh": "feather",
    "ish": "feather",
    "c": [
     "#d8e6ff",
     "#8aa8ff",
     "#a98ff3"
    ],
    "n": 4,
    "sz": 8,
    "path": "arc",
    "dur": 280,
    "tr": true,
    "imp": [
     "ring"
    ],
    "shk": 0,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": 0.4,
    "sg": {
     "g": "chain",
     "sh": "line",
     "k": 1.09,
     "dir": -1
    }
   }
  },
  {
   "id": "flying_x03",
   "name": "はばたきスピン",
   "type": "flying",
   "kind": "attack",
   "power": 10,
   "tier": 1,
   "target": "all",
   "missRisk": 0.0,
   "fx": "storm",
   "desc": "相手全体に威力10の攻撃。",
   "fxs": {
    "car": "orbit",
    "pre": "shake",
    "sh": "line",
    "ish": "feather",
    "c": [
     "#8aa8ff",
     "#d8e6ff",
     "#ffffff"
    ],
    "n": 5,
    "sz": 11,
    "path": "wave",
    "dur": 320,
    "tr": false,
    "imp": [
     "spiral"
    ],
    "shk": 0,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.14,
    "sg": {
     "g": "rings",
     "sh": "line",
     "k": 0.76,
     "dir": -1
    }
   }
  },
  {
   "id": "flying_x04",
   "name": "おおぞらアロー",
   "type": "flying",
   "kind": "attack",
   "power": 20,
   "tier": 1,
   "target": "random",
   "missRisk": 0.0,
   "fx": "wind",
   "hits": [
    2,
    3
   ],
   "desc": "ランダムな相手に威力20の攻撃。クリティカルが出やすい。2〜3回連続で攻撃。",
   "crit": true,
   "fxs": {
    "car": "proj",
    "pre": "none",
    "sh": "feather",
    "ish": "feather",
    "c": [
     "#bfe0ff",
     "#a98ff3",
     "#ffffff"
    ],
    "n": 1,
    "sz": 7,
    "path": "wave",
    "dur": 420,
    "tr": true,
    "imp": [
     "stars"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.15,
    "sg": {
     "g": "crescents",
     "sh": "square",
     "k": 1.07,
     "dir": -1
    }
   }
  },
  {
   "id": "flying_x05",
   "name": "おおぞらキック",
   "type": "flying",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "kick",
   "desc": "正面の相手に威力55の攻撃。10%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.1
   },
   "fxs": {
    "car": "kick",
    "pre": "none",
    "sh": "feather",
    "ish": "arc",
    "c": [
     "#d8e6ff",
     "#bfe0ff",
     "#ffffff"
    ],
    "n": 2,
    "sz": 12,
    "path": "arc",
    "dur": 240,
    "tr": true,
    "imp": [
     "splash"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.0,
    "sg": {
     "g": "rush",
     "sh": "star",
     "k": 0.96,
     "dir": 1
    }
   }
  },
  {
   "id": "flying_x06",
   "name": "そよかぜダイス",
   "type": "flying",
   "kind": "attack",
   "power": 30,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "diceScale": 6,
   "fx": "dice",
   "desc": "正面の相手に威力30＋出目×6の攻撃。",
   "fxs": {
    "car": "dice",
    "pre": "jump",
    "sh": "arc",
    "ish": "feather",
    "c": [
     "#ffffff",
     "#8aa8ff",
     "#d8e6ff"
    ],
    "n": 4,
    "sz": 8,
    "path": "arc",
    "dur": 240,
    "tr": false,
    "imp": [
     "petals"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.28,
    "sg": {
     "g": "spikes",
     "sh": "line",
     "k": 0.78,
     "dir": -1
    }
   }
  },
  {
   "id": "flying_x07",
   "name": "おおぞらスラッシュ",
   "type": "flying",
   "kind": "attack",
   "power": 40,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "slash",
   "crit": true,
   "desc": "正面の相手に威力40の攻撃。クリティカルが出やすい。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "slashes",
    "pre": "stretch",
    "sh": "feather",
    "ish": "feather",
    "c": [
     "#d8e6ff",
     "#eef4ff",
     "#a98ff3"
    ],
    "n": 4,
    "sz": 12,
    "path": "line",
    "dur": 280,
    "tr": true,
    "imp": [
     "splash"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.01,
    "sg": {
     "g": "spiralOut",
     "sh": "circle",
     "k": 1.16,
     "dir": 1
    }
   }
  },
  {
   "id": "flying_x08",
   "name": "はやてパンチ",
   "type": "flying",
   "kind": "attack",
   "power": 60,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "punch",
   "desc": "正面の相手に威力60の攻撃。10%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.1
   },
   "fxs": {
    "car": "fist",
    "pre": "shake",
    "sh": "feather",
    "ish": "feather",
    "c": [
     "#a98ff3",
     "#eef4ff",
     "#ffffff"
    ],
    "n": 2,
    "sz": 10,
    "path": "line",
    "dur": 360,
    "tr": true,
    "imp": [
     "implode"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.31,
    "sg": {
     "g": "breath",
     "sh": "arc",
     "k": 0.85,
     "dir": -1
    }
   }
  },
  {
   "id": "flying_x09",
   "name": "そよかぜラッシュ",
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
   "desc": "正面の相手に威力25の攻撃。クリティカルが出やすい。2〜4回連続で攻撃。",
   "crit": true,
   "fxs": {
    "car": "beam",
    "pre": "jump",
    "sh": "feather",
    "ish": "feather",
    "c": [
     "#d8e6ff",
     "#8aa8ff",
     "#ffffff"
    ],
    "n": 3,
    "sz": 9,
    "path": "arc",
    "dur": 360,
    "tr": false,
    "imp": [
     "sparks"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.1,
    "sg": {
     "g": "storm",
     "sh": "arc",
     "k": 0.83,
     "dir": 1
    }
   }
  },
  {
   "id": "flying_x10",
   "name": "かぜドレイン",
   "type": "flying",
   "kind": "attack",
   "power": 65,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "drain",
   "drain": 0.5,
   "desc": "正面の相手に威力65の攻撃。与えたダメージの50%回復。",
   "fxs": {
    "car": "drain",
    "pre": "glow",
    "sh": "feather",
    "ish": "feather",
    "c": [
     "#8aa8ff",
     "#d8e6ff",
     "#eef4ff"
    ],
    "n": 4,
    "sz": 11,
    "path": "arc",
    "dur": 420,
    "tr": false,
    "imp": [
     "sparks",
     "shatter"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.34,
    "sg": {
     "g": "eyes",
     "sh": "line",
     "k": 1.02,
     "dir": -1
    }
   }
  },
  {
   "id": "flying_x11",
   "name": "はやてクラッシュ",
   "type": "flying",
   "kind": "attack",
   "power": 75,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "blast",
   "statusBoost": true,
   "desc": "正面の相手に威力75の攻撃。相手が状態異常だと威力2倍。",
   "fxs": {
    "car": "pillar",
    "pre": "shake",
    "sh": "feather",
    "ish": "feather",
    "c": [
     "#eef4ff",
     "#8aa8ff",
     "#bfe0ff"
    ],
    "n": 2,
    "sz": 10,
    "path": "wave",
    "dur": 360,
    "tr": true,
    "imp": [
     "stars",
     "shatter"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.26,
    "sg": {
     "g": "ram",
     "sh": "sparkle",
     "k": 1.21,
     "dir": -1
    }
   }
  },
  {
   "id": "flying_x12",
   "name": "つばさストーム",
   "type": "flying",
   "kind": "attack",
   "power": 85,
   "tier": 4,
   "target": "all",
   "missRisk": 0.55,
   "fx": "storm",
   "desc": "相手全体に威力85の攻撃。クリティカルが出やすい。",
   "crit": true,
   "fxs": {
    "car": "orbit",
    "pre": "charge",
    "sh": "line",
    "ish": "line",
    "c": [
     "#d8e6ff",
     "#eef4ff",
     "#a98ff3"
    ],
    "n": 6,
    "sz": 12,
    "path": "line",
    "dur": 320,
    "tr": true,
    "imp": [
     "cross",
     "spiral"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 1,
    "spin": -0.02,
    "sg": {
     "g": "stormL",
     "sh": "feather",
     "k": 1.11,
     "dir": 1
    }
   }
  },
  {
   "id": "flying_x13",
   "name": "そよかぜインパクト",
   "type": "flying",
   "kind": "attack",
   "power": 105,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "blast",
   "recoil": 0.33,
   "desc": "正面の相手に威力105の攻撃。与えたダメージの33%を受ける。",
   "fxs": {
    "car": "none",
    "pre": "jump",
    "sh": "feather",
    "ish": "feather",
    "c": [
     "#eef4ff",
     "#8aa8ff",
     "#ffffff"
    ],
    "n": 5,
    "sz": 13,
    "path": "line",
    "dur": 280,
    "tr": false,
    "imp": [
     "stars",
     "shock"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 1,
    "spin": -0.39,
    "sg": {
     "g": "nova",
     "sh": "star",
     "k": 1.11,
     "dir": -1
    }
   }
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
   "desc": "ランダムな相手に威力125の攻撃。",
   "fxs": {
    "car": "proj",
    "pre": "stretch",
    "sh": "feather",
    "ish": "line",
    "c": [
     "#eef4ff",
     "#d8e6ff",
     "#a98ff3"
    ],
    "n": 3,
    "sz": 14,
    "path": "wave",
    "dur": 420,
    "tr": false,
    "imp": [
     "stars",
     "ring"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 2,
    "spin": 0.05,
    "sg": {
     "g": "vortexOut",
     "sh": "circle",
     "k": 1.21,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力120の攻撃。使うと自分のぼうぎょが1段階下がる。",
   "fxs": {
    "car": "proj",
    "pre": "spin",
    "sh": "feather",
    "ish": "arc",
    "c": [
     "#d8e6ff",
     "#a98ff3",
     "#bfe0ff"
    ],
    "n": 3,
    "sz": 11,
    "path": "wave",
    "dur": 320,
    "tr": true,
    "imp": [
     "ring",
     "splash"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 2,
    "spin": -0.39,
    "sg": {
     "g": "wave",
     "sh": "square",
     "k": 1.09,
     "dir": 1
    }
   }
  },
  {
   "id": "flying_x16",
   "name": "くもまリフレッシュ",
   "type": "flying",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "cleanse",
   "target": "allies",
   "fx": "cleanse",
   "desc": "味方全員の状態異常と能力ダウンを治す。さらに自分のHPを20%回復する。",
   "healPct": 0.2,
   "fxs": {
    "car": "up",
    "pre": "spin",
    "sh": "feather",
    "ish": "feather",
    "c": [
     "#eef4ff",
     "#ffffff",
     "#8aa8ff"
    ],
    "n": 2,
    "sz": 8,
    "path": "arc",
    "dur": 420,
    "tr": true,
    "imp": [
     "implode"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": 0.07,
    "sg": {
     "g": "fountain",
     "sh": "feather",
     "k": 1.15,
     "dir": -1
    }
   }
  },
  {
   "id": "flying_x17",
   "name": "くもまオーラ",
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
   "desc": "味方全員のこうげきを1段階上げる。さらに自分のHPを10%回復する。",
   "healPct": 0.1,
   "fxs": {
    "car": "up",
    "pre": "none",
    "sh": "feather",
    "ish": "feather",
    "c": [
     "#eef4ff",
     "#8aa8ff",
     "#bfe0ff"
    ],
    "n": 3,
    "sz": 14,
    "path": "wave",
    "dur": 420,
    "tr": true,
    "imp": [
     "shock",
     "petals"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 1,
    "spin": 0.28,
    "sg": {
     "g": "rain",
     "sh": "line",
     "k": 0.94,
     "dir": 1
    }
   }
  },
  {
   "id": "psychic_x01",
   "name": "しんぴアロー",
   "type": "psychic",
   "kind": "attack",
   "power": 10,
   "tier": 1,
   "target": "random",
   "missRisk": 0.0,
   "fx": "psy",
   "hits": [
    2,
    3
   ],
   "desc": "ランダムな相手に威力10の攻撃。クリティカルが出やすい。2〜3回連続で攻撃。",
   "crit": true,
   "fxs": {
    "car": "beam",
    "pre": "spin",
    "sh": "sparkle",
    "ish": "circle",
    "c": [
     "#ffb3d6",
     "#ff8ac8",
     "#c46bff"
    ],
    "n": 1,
    "sz": 7,
    "path": "arc",
    "dur": 240,
    "tr": true,
    "imp": [
     "burst"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.16,
    "sg": {
     "g": "rain",
     "sh": "star",
     "k": 1.02,
     "dir": 1
    }
   }
  },
  {
   "id": "psychic_x02",
   "name": "ねんのファング",
   "type": "psychic",
   "kind": "attack",
   "power": 30,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "bite",
   "desc": "正面の相手に威力30の攻撃。10%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.1
   },
   "fxs": {
    "car": "bite",
    "pre": "glow",
    "sh": "circle",
    "ish": "circle",
    "c": [
     "#ff5fa2",
     "#ff8ac8",
     "#c46bff"
    ],
    "n": 3,
    "sz": 8,
    "path": "zig",
    "dur": 360,
    "tr": true,
    "imp": [
     "spiral"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.22,
    "sg": {
     "g": "cross",
     "sh": "star",
     "k": 1.06,
     "dir": 1
    }
   }
  },
  {
   "id": "psychic_x03",
   "name": "ねんのタックル",
   "type": "psychic",
   "kind": "attack",
   "power": 25,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "hit",
   "desc": "正面の相手に威力25の攻撃。10%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.1
   },
   "fxs": {
    "car": "pillar",
    "pre": "none",
    "sh": "circle",
    "ish": "sparkle",
    "c": [
     "#ffb3d6",
     "#a83ad8",
     "#fff0f8"
    ],
    "n": 2,
    "sz": 10,
    "path": "arc",
    "dur": 280,
    "tr": true,
    "imp": [
     "petals"
    ],
    "shk": 0,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.06,
    "sg": {
     "g": "rush",
     "sh": "sparkle",
     "k": 0.76,
     "dir": 1
    }
   }
  },
  {
   "id": "psychic_x04",
   "name": "きせきラッシュ",
   "type": "psychic",
   "kind": "attack",
   "power": 20,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "multi",
   "hits": [
    2,
    4
   ],
   "desc": "正面の相手に威力20の攻撃。クリティカルが出やすい。2〜4回連続で攻撃。",
   "crit": true,
   "fxs": {
    "car": "volley",
    "pre": "spin",
    "sh": "sparkle",
    "ish": "sparkle",
    "c": [
     "#ff5fa2",
     "#fff0f8",
     "#ff8ac8"
    ],
    "n": 3,
    "sz": 11,
    "path": "line",
    "dur": 420,
    "tr": true,
    "imp": [
     "burst"
    ],
    "shk": 0,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.31,
    "sg": {
     "g": "meteor",
     "sh": "star",
     "k": 0.76,
     "dir": 1
    }
   }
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
   "desc": "相手全体に威力40の攻撃。20%ですいみんにする。",
   "fxs": {
    "car": "ripple",
    "pre": "charge",
    "sh": "ring",
    "ish": "star",
    "c": [
     "#ff5fa2",
     "#ff8ac8",
     "#ffb3d6"
    ],
    "n": 2,
    "sz": 10,
    "path": "arc",
    "dur": 420,
    "tr": false,
    "imp": [
     "petals"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.07,
    "sg": {
     "g": "swell",
     "sh": "sparkle",
     "k": 1.0,
     "dir": -1
    }
   }
  },
  {
   "id": "psychic_x06",
   "name": "きせきクロー",
   "type": "psychic",
   "kind": "attack",
   "power": 35,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "claw",
   "crit": true,
   "desc": "正面の相手に威力35の攻撃。クリティカルが出やすい。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "slashes",
    "pre": "glow",
    "sh": "ring",
    "ish": "ring",
    "c": [
     "#ff8ac8",
     "#c46bff",
     "#a83ad8"
    ],
    "n": 2,
    "sz": 12,
    "path": "line",
    "dur": 360,
    "tr": false,
    "imp": [
     "splash"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.17,
    "sg": {
     "g": "vortexOut",
     "sh": "star",
     "k": 1.07,
     "dir": 1
    }
   }
  },
  {
   "id": "psychic_x07",
   "name": "きせきウェーブ",
   "type": "psychic",
   "kind": "attack",
   "power": 40,
   "tier": 2,
   "target": "all",
   "missRisk": 0.1,
   "fx": "psy",
   "status": "sleep",
   "chance": 0.15,
   "desc": "相手全体に威力40の攻撃。15%ですいみんにする。",
   "fxs": {
    "car": "converge",
    "pre": "spin",
    "sh": "circle",
    "ish": "star",
    "c": [
     "#a83ad8",
     "#ffb3d6",
     "#ff8ac8"
    ],
    "n": 5,
    "sz": 10,
    "path": "line",
    "dur": 280,
    "tr": true,
    "imp": [
     "implode"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.01,
    "sg": {
     "g": "ram",
     "sh": "star",
     "k": 0.95,
     "dir": -1
    }
   }
  },
  {
   "id": "psychic_x08",
   "name": "しんぴスナイプ",
   "type": "psychic",
   "kind": "attack",
   "power": 40,
   "tier": 2,
   "target": "lowest",
   "missRisk": 0.1,
   "fx": "psy",
   "desc": "一番HPが少ない相手に威力40の攻撃。",
   "fxs": {
    "car": "ripple",
    "pre": "jump",
    "sh": "sparkle",
    "ish": "ring",
    "c": [
     "#a83ad8",
     "#c46bff",
     "#ffb3d6"
    ],
    "n": 3,
    "sz": 8,
    "path": "arc",
    "dur": 420,
    "tr": false,
    "imp": [
     "stars"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.29,
    "sg": {
     "g": "eyes",
     "sh": "square",
     "k": 0.89,
     "dir": 1
    }
   }
  },
  {
   "id": "psychic_x09",
   "name": "うちゅうキック",
   "type": "psychic",
   "kind": "attack",
   "power": 75,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "kick",
   "status": "sleep",
   "chance": 0.15,
   "desc": "正面の相手に威力75の攻撃。15%ですいみんにする。",
   "fxs": {
    "car": "kick",
    "pre": "none",
    "sh": "ring",
    "ish": "ring",
    "c": [
     "#ff8ac8",
     "#c46bff",
     "#fff0f8"
    ],
    "n": 2,
    "sz": 13,
    "path": "arc",
    "dur": 360,
    "tr": true,
    "imp": [
     "spiral",
     "stars"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.22,
    "sg": {
     "g": "vortexIn",
     "sh": "square",
     "k": 1.12,
     "dir": -1
    }
   }
  },
  {
   "id": "psychic_x10",
   "name": "こころのレベルうち",
   "type": "psychic",
   "kind": "attack",
   "power": 1,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "psy",
   "fixedLevel": true,
   "desc": "正面の相手に自分のレベルと同じダメージを与える攻撃。クリティカルが出やすい。",
   "crit": true,
   "fxs": {
    "car": "beam",
    "pre": "none",
    "sh": "sparkle",
    "ish": "ring",
    "c": [
     "#fff0f8",
     "#c46bff",
     "#ff8ac8"
    ],
    "n": 4,
    "sz": 13,
    "path": "arc",
    "dur": 420,
    "tr": true,
    "imp": [
     "ring",
     "sparks"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.32,
    "sg": {
     "g": "cracks",
     "sh": "circle",
     "k": 1.11,
     "dir": 1
    }
   }
  },
  {
   "id": "psychic_x11",
   "name": "うちゅうカウンター",
   "type": "psychic",
   "kind": "attack",
   "power": 70,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "punch",
   "lowHpBoost": true,
   "desc": "正面の相手に威力70の攻撃。自分のHPが1/3以下だと威力2倍。",
   "fxs": {
    "car": "fist",
    "pre": "none",
    "sh": "star",
    "ish": "sparkle",
    "c": [
     "#ff8ac8",
     "#fff0f8",
     "#ff5fa2"
    ],
    "n": 3,
    "sz": 9,
    "path": "loop",
    "dur": 360,
    "tr": true,
    "imp": [
     "sparks",
     "spiral"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.17,
    "sg": {
     "g": "wave",
     "sh": "circle",
     "k": 0.84,
     "dir": -1
    }
   }
  },
  {
   "id": "psychic_x12",
   "name": "つきよみパンチ",
   "type": "psychic",
   "kind": "attack",
   "power": 95,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "punch",
   "desc": "正面の相手に威力95の攻撃。30%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.3
   },
   "fxs": {
    "car": "fist",
    "pre": "none",
    "sh": "ring",
    "ish": "sparkle",
    "c": [
     "#ffb3d6",
     "#ff5fa2",
     "#a83ad8"
    ],
    "n": 3,
    "sz": 14,
    "path": "loop",
    "dur": 320,
    "tr": true,
    "imp": [
     "cross",
     "ring"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": -0.27,
    "sg": {
     "g": "vortexLift",
     "sh": "circle",
     "k": 1.29,
     "dir": 1
    }
   }
  },
  {
   "id": "psychic_x13",
   "name": "テレパスダイス",
   "type": "psychic",
   "kind": "attack",
   "power": 55,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "diceScale": 11,
   "fx": "dice",
   "desc": "正面の相手に威力55＋出目×11の攻撃。",
   "fxs": {
    "car": "dice",
    "pre": "charge",
    "sh": "ring",
    "ish": "circle",
    "c": [
     "#a83ad8",
     "#ff8ac8",
     "#fff0f8"
    ],
    "n": 3,
    "sz": 13,
    "path": "line",
    "dur": 280,
    "tr": true,
    "imp": [
     "ring",
     "spiral"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": 0.26,
    "sg": {
     "g": "stormL",
     "sh": "star",
     "k": 0.99,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力135の攻撃。20%ですいみんにする。使うと自分のぼうぎょが1段階下がる。",
   "fxs": {
    "car": "pillar",
    "pre": "none",
    "sh": "sparkle",
    "ish": "circle",
    "c": [
     "#ff8ac8",
     "#ff5fa2",
     "#a83ad8"
    ],
    "n": 5,
    "sz": 12,
    "path": "arc",
    "dur": 280,
    "tr": false,
    "imp": [
     "explode",
     "ring"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 2,
    "spin": -0.09,
    "sg": {
     "g": "column",
     "sh": "circle",
     "k": 0.79,
     "dir": 1
    }
   }
  },
  {
   "id": "psychic_x15",
   "name": "つきよみボム",
   "type": "psychic",
   "kind": "attack",
   "power": 135,
   "tier": 5,
   "target": "random",
   "missRisk": 0.8,
   "fx": "blast",
   "status": "sleep",
   "chance": 0.1,
   "desc": "ランダムな相手に威力135の攻撃。10%ですいみんにする。",
   "fxs": {
    "car": "none",
    "pre": "none",
    "sh": "sparkle",
    "ish": "ring",
    "c": [
     "#fff0f8",
     "#a83ad8",
     "#ff5fa2"
    ],
    "n": 5,
    "sz": 15,
    "path": "arc",
    "dur": 360,
    "tr": true,
    "imp": [
     "explode",
     "shock"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 2,
    "spin": -0.27,
    "sg": {
     "g": "spikes",
     "sh": "circle",
     "k": 0.9,
     "dir": 1
    }
   }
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
   "desc": "味方全員の状態異常と能力ダウンを治す。さらに自分のすばやさを1段階上げる。",
   "selfStats": {
    "spd": 1
   },
   "fxs": {
    "car": "up",
    "pre": "glow",
    "sh": "sparkle",
    "ish": "ring",
    "c": [
     "#ffb3d6",
     "#ff5fa2",
     "#c46bff"
    ],
    "n": 2,
    "sz": 9,
    "path": "loop",
    "dur": 240,
    "tr": false,
    "imp": [
     "shatter"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.01,
    "sg": {
     "g": "fountain",
     "sh": "sparkle",
     "k": 1.11,
     "dir": -1
    }
   }
  },
  {
   "id": "psychic_x17",
   "name": "こころのケア",
   "type": "psychic",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "heal",
   "target": "lowestAlly",
   "pct": 0.4,
   "fx": "heal",
   "desc": "いちばんHPが少ない味方のHPを40%回復する。",
   "fxs": {
    "car": "up",
    "pre": "glow",
    "sh": "circle",
    "ish": "ring",
    "c": [
     "#c46bff",
     "#ffb3d6",
     "#ff8ac8"
    ],
    "n": 3,
    "sz": 11,
    "path": "zig",
    "dur": 420,
    "tr": false,
    "imp": [
     "sparks"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.39,
    "sg": {
     "g": "nova",
     "sh": "sparkle",
     "k": 0.97,
     "dir": -1
    }
   }
  },
  {
   "id": "bug_x01",
   "name": "むれのダイス",
   "type": "bug",
   "kind": "attack",
   "power": 25,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "diceScale": 5,
   "fx": "dice",
   "desc": "正面の相手に威力25＋出目×5の攻撃。",
   "fxs": {
    "car": "dice",
    "pre": "charge",
    "sh": "circle",
    "ish": "circle",
    "c": [
     "#7a9a10",
     "#d8e85a",
     "#e8f27a"
    ],
    "n": 1,
    "sz": 7,
    "path": "line",
    "dur": 360,
    "tr": true,
    "imp": [
     "explode"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.05,
    "sg": {
     "g": "ram",
     "sh": "star",
     "k": 1.14,
     "dir": 1
    }
   }
  },
  {
   "id": "bug_x02",
   "name": "クワガタファング",
   "type": "bug",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "bite",
   "status": "poison",
   "chance": 0.1,
   "desc": "正面の相手に威力40の攻撃。10%でちゅうどくにする。",
   "fxs": {
    "car": "bite",
    "pre": "jump",
    "sh": "square",
    "ish": "square",
    "c": [
     "#d8e85a",
     "#fff7a0",
     "#e8f27a"
    ],
    "n": 1,
    "sz": 10,
    "path": "wave",
    "dur": 420,
    "tr": true,
    "imp": [
     "petals"
    ],
    "shk": 0,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.29,
    "sg": {
     "g": "chain",
     "sh": "star",
     "k": 0.96,
     "dir": 1
    }
   }
  },
  {
   "id": "bug_x03",
   "name": "カブトキック",
   "type": "bug",
   "kind": "attack",
   "power": 20,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "kick",
   "desc": "正面の相手に威力20の攻撃。10%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.1
   },
   "fxs": {
    "car": "kick",
    "pre": "glow",
    "sh": "leaf",
    "ish": "square",
    "c": [
     "#7a9a10",
     "#e8f27a",
     "#a6b91a"
    ],
    "n": 2,
    "sz": 7,
    "path": "wave",
    "dur": 360,
    "tr": true,
    "imp": [
     "cross"
    ],
    "shk": 0,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": 0.36,
    "sg": {
     "g": "vortexIn",
     "sh": "sparkle",
     "k": 0.96,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力40の攻撃。20%でぼうぎょを下げる。",
   "targetDebuff": {
    "stat": "def",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "pillar",
    "pre": "stretch",
    "sh": "square",
    "ish": "line",
    "c": [
     "#3c3c2c",
     "#fff7a0",
     "#e8f27a"
    ],
    "n": 3,
    "sz": 9,
    "path": "line",
    "dur": 240,
    "tr": true,
    "imp": [
     "spiral"
    ],
    "shk": 0,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": 0.12,
    "sg": {
     "g": "vortexOut",
     "sh": "square",
     "k": 1.0,
     "dir": -1
    }
   }
  },
  {
   "id": "bug_x05",
   "name": "カブトラッシュ",
   "type": "bug",
   "kind": "attack",
   "power": 30,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "multi",
   "hits": [
    2,
    4
   ],
   "desc": "正面の相手に威力30の攻撃。クリティカルが出やすい。2〜4回連続で攻撃。",
   "crit": true,
   "fxs": {
    "car": "spiral",
    "pre": "charge",
    "sh": "line",
    "ish": "leaf",
    "c": [
     "#fff7a0",
     "#7a9a10",
     "#d8e85a"
    ],
    "n": 4,
    "sz": 12,
    "path": "loop",
    "dur": 320,
    "tr": true,
    "imp": [
     "sparks"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.36,
    "sg": {
     "g": "rings",
     "sh": "leaf",
     "k": 0.76,
     "dir": 1
    }
   }
  },
  {
   "id": "bug_x06",
   "name": "はりのパンチ",
   "type": "bug",
   "kind": "attack",
   "power": 65,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "punch",
   "desc": "正面の相手に威力65の攻撃。10%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.1
   },
   "fxs": {
    "car": "fist",
    "pre": "spin",
    "sh": "line",
    "ish": "square",
    "c": [
     "#a6b91a",
     "#d8e85a",
     "#fff7a0"
    ],
    "n": 4,
    "sz": 11,
    "path": "arc",
    "dur": 240,
    "tr": true,
    "imp": [
     "shock"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.27,
    "sg": {
     "g": "eyes",
     "sh": "square",
     "k": 0.78,
     "dir": 1
    }
   }
  },
  {
   "id": "bug_x07",
   "name": "カマキリアロー",
   "type": "bug",
   "kind": "attack",
   "power": 40,
   "tier": 2,
   "target": "random",
   "missRisk": 0.1,
   "fx": "sting",
   "hits": [
    2,
    3
   ],
   "desc": "ランダムな相手に威力40の攻撃。2〜3回連続で攻撃。",
   "fxs": {
    "car": "proj",
    "pre": "charge",
    "sh": "circle",
    "ish": "circle",
    "c": [
     "#fff7a0",
     "#a6b91a",
     "#e8f27a"
    ],
    "n": 2,
    "sz": 10,
    "path": "arc",
    "dur": 420,
    "tr": true,
    "imp": [
     "burst"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.32,
    "sg": {
     "g": "bolts",
     "sh": "circle",
     "k": 1.19,
     "dir": -1
    }
   }
  },
  {
   "id": "bug_x08",
   "name": "カブトスラッシュ",
   "type": "bug",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "slash",
   "crit": true,
   "desc": "正面の相手に威力55の攻撃。クリティカルが出やすい。30%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.3
   },
   "fxs": {
    "car": "slashes",
    "pre": "glow",
    "sh": "square",
    "ish": "circle",
    "c": [
     "#e8f27a",
     "#d8e85a",
     "#fff7a0"
    ],
    "n": 3,
    "sz": 8,
    "path": "line",
    "dur": 360,
    "tr": true,
    "imp": [
     "sparks"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.13,
    "sg": {
     "g": "storm",
     "sh": "line",
     "k": 1.02,
     "dir": -1
    }
   }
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
   "desc": "一番HPが少ない相手に威力75の攻撃。20%でちゅうどくにする。",
   "fxs": {
    "car": "volley",
    "pre": "spin",
    "sh": "line",
    "ish": "leaf",
    "c": [
     "#a6b91a",
     "#fff7a0",
     "#e8f27a"
    ],
    "n": 4,
    "sz": 11,
    "path": "wave",
    "dur": 240,
    "tr": false,
    "imp": [
     "petals",
     "explode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": 0.16,
    "sg": {
     "g": "cross",
     "sh": "star",
     "k": 0.96,
     "dir": 1
    }
   }
  },
  {
   "id": "bug_x10",
   "name": "むしレベルうち",
   "type": "bug",
   "kind": "attack",
   "power": 1,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "sting",
   "fixedLevel": true,
   "desc": "正面の相手に自分のレベルと同じダメージを与える攻撃。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "beam",
    "pre": "shake",
    "sh": "circle",
    "ish": "circle",
    "c": [
     "#d8e85a",
     "#a6b91a",
     "#3c3c2c"
    ],
    "n": 4,
    "sz": 13,
    "path": "arc",
    "dur": 360,
    "tr": true,
    "imp": [
     "explode",
     "shatter"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.06,
    "sg": {
     "g": "vortexLift",
     "sh": "sparkle",
     "k": 0.86,
     "dir": -1
    }
   }
  },
  {
   "id": "bug_x11",
   "name": "カブトボム",
   "type": "bug",
   "kind": "attack",
   "power": 80,
   "tier": 3,
   "target": "random",
   "missRisk": 0.3,
   "fx": "blast",
   "status": "poison",
   "chance": 0.15,
   "desc": "ランダムな相手に威力80の攻撃。15%でちゅうどくにする。",
   "fxs": {
    "car": "none",
    "pre": "none",
    "sh": "line",
    "ish": "square",
    "c": [
     "#d8e85a",
     "#e8f27a",
     "#7a9a10"
    ],
    "n": 3,
    "sz": 10,
    "path": "wave",
    "dur": 280,
    "tr": false,
    "imp": [
     "shock",
     "splash"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": 0.21,
    "sg": {
     "g": "stormL",
     "sh": "line",
     "k": 0.86,
     "dir": -1
    }
   }
  },
  {
   "id": "bug_x12",
   "name": "はりのクロー",
   "type": "bug",
   "kind": "attack",
   "power": 95,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "claw",
   "crit": true,
   "desc": "正面の相手に威力95の攻撃。クリティカルが出やすい。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "slashes",
    "pre": "none",
    "sh": "leaf",
    "ish": "circle",
    "c": [
     "#d8e85a",
     "#7a9a10",
     "#fff7a0"
    ],
    "n": 4,
    "sz": 14,
    "path": "wave",
    "dur": 420,
    "tr": false,
    "imp": [
     "ring",
     "burst"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 1,
    "spin": 0.34,
    "sg": {
     "g": "swell",
     "sh": "circle",
     "k": 1.2,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力105の攻撃。20%でちゅうどくにする。与えたダメージの33%を受ける。",
   "fxs": {
    "car": "none",
    "pre": "charge",
    "sh": "line",
    "ish": "square",
    "c": [
     "#e8f27a",
     "#a6b91a",
     "#fff7a0"
    ],
    "n": 4,
    "sz": 12,
    "path": "arc",
    "dur": 420,
    "tr": false,
    "imp": [
     "splash",
     "explode"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": 0.38,
    "sg": {
     "g": "meteor",
     "sh": "sparkle",
     "k": 1.12,
     "dir": -1
    }
   }
  },
  {
   "id": "bug_x14",
   "name": "こんちゅうブレイク",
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
   "desc": "正面の相手に威力125の攻撃。使うと自分のぼうぎょが1段階下がる。",
   "fxs": {
    "car": "pillar",
    "pre": "shake",
    "sh": "circle",
    "ish": "circle",
    "c": [
     "#fff7a0",
     "#d8e85a",
     "#7a9a10"
    ],
    "n": 5,
    "sz": 12,
    "path": "zig",
    "dur": 280,
    "tr": true,
    "imp": [
     "petals",
     "shatter"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 2,
    "spin": 0.29,
    "sg": {
     "g": "wave",
     "sh": "square",
     "k": 0.88,
     "dir": 1
    }
   }
  },
  {
   "id": "bug_x15",
   "name": "ホタルストーム",
   "type": "bug",
   "kind": "attack",
   "power": 120,
   "tier": 5,
   "target": "all",
   "missRisk": 0.8,
   "fx": "swarm",
   "desc": "相手全体に威力120の攻撃。",
   "fxs": {
    "car": "converge",
    "pre": "glow",
    "sh": "square",
    "ish": "circle",
    "c": [
     "#a6b91a",
     "#7a9a10",
     "#d8e85a"
    ],
    "n": 5,
    "sz": 11,
    "path": "line",
    "dur": 420,
    "tr": false,
    "imp": [
     "sparks",
     "cross"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 2,
    "spin": -0.22,
    "sg": {
     "g": "breath",
     "sh": "square",
     "k": 0.83,
     "dir": 1
    }
   }
  },
  {
   "id": "bug_x16",
   "name": "むれのオーラ",
   "type": "bug",
   "power": 0,
   "tier": 4,
   "missRisk": 0.55,
   "kind": "buff",
   "target": "allies",
   "stats": {
    "def": 1
   },
   "fx": "buff",
   "desc": "味方全員のぼうぎょを1段階上げる。さらに自分のHPを10%回復する。",
   "healPct": 0.1,
   "fxs": {
    "car": "up",
    "pre": "glow",
    "sh": "circle",
    "ish": "circle",
    "c": [
     "#fff7a0",
     "#d8e85a",
     "#e8f27a"
    ],
    "n": 4,
    "sz": 11,
    "path": "zig",
    "dur": 280,
    "tr": false,
    "imp": [
     "burst",
     "shatter"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": -0.23,
    "sg": {
     "g": "fountain",
     "sh": "sparkle",
     "k": 0.91,
     "dir": -1
    }
   }
  },
  {
   "id": "bug_x17",
   "name": "クワガタガード",
   "type": "bug",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "buff",
   "target": "allies",
   "stats": {
    "spd": 1
   },
   "fx": "buff",
   "desc": "味方全員のすばやさを1段階上げる。さらに自分のHPを10%回復する。",
   "healPct": 0.1,
   "fxs": {
    "car": "up",
    "pre": "none",
    "sh": "leaf",
    "ish": "square",
    "c": [
     "#3c3c2c",
     "#e8f27a",
     "#a6b91a"
    ],
    "n": 2,
    "sz": 8,
    "path": "zig",
    "dur": 420,
    "tr": false,
    "imp": [
     "shatter"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.28,
    "sg": {
     "g": "halo",
     "sh": "circle",
     "k": 1.01,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力45の攻撃。20%でぼうぎょを下げる。",
   "targetDebuff": {
    "stat": "def",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "kick",
    "pre": "glow",
    "sh": "square",
    "ish": "rockchip",
    "c": [
     "#5a4a2a",
     "#c9b878",
     "#d9cc98"
    ],
    "n": 3,
    "sz": 8,
    "path": "line",
    "dur": 420,
    "tr": false,
    "imp": [
     "shatter"
    ],
    "shk": 0,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.38,
    "sg": {
     "g": "storm",
     "sh": "shard",
     "k": 1.28,
     "dir": 1
    }
   }
  },
  {
   "id": "rock_x02",
   "name": "がけショット",
   "type": "rock",
   "kind": "attack",
   "power": 15,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "rock",
   "desc": "正面の相手に威力15の攻撃。30%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.3
   },
   "fxs": {
    "car": "proj",
    "pre": "stretch",
    "sh": "shard",
    "ish": "square",
    "c": [
     "#5a4a2a",
     "#c9b878",
     "#6d5a3a"
    ],
    "n": 2,
    "sz": 10,
    "path": "line",
    "dur": 320,
    "tr": false,
    "imp": [
     "splash"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.26,
    "sg": {
     "g": "breath",
     "sh": "star",
     "k": 1.27,
     "dir": -1
    }
   }
  },
  {
   "id": "rock_x03",
   "name": "かせきタックル",
   "type": "rock",
   "kind": "attack",
   "power": 15,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "hit",
   "desc": "正面の相手に威力15の攻撃。10%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.1
   },
   "fxs": {
    "car": "proj",
    "pre": "glow",
    "sh": "rockchip",
    "ish": "shard",
    "c": [
     "#b6a136",
     "#5a4a2a",
     "#6d5a3a"
    ],
    "n": 1,
    "sz": 11,
    "path": "line",
    "dur": 320,
    "tr": true,
    "imp": [
     "splash"
    ],
    "shk": 0,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": 0.37,
    "sg": {
     "g": "bind",
     "sh": "star",
     "k": 1.11,
     "dir": 1
    }
   }
  },
  {
   "id": "rock_x04",
   "name": "いんせきアロー",
   "type": "rock",
   "kind": "attack",
   "power": 25,
   "tier": 1,
   "target": "random",
   "missRisk": 0.0,
   "fx": "rock",
   "hits": [
    2,
    3
   ],
   "desc": "ランダムな相手に威力25の攻撃。クリティカルが出やすい。2〜3回連続で攻撃。",
   "crit": true,
   "fxs": {
    "car": "spiral",
    "pre": "jump",
    "sh": "square",
    "ish": "rockchip",
    "c": [
     "#6d5a3a",
     "#b6a136",
     "#8a7a4a"
    ],
    "n": 2,
    "sz": 11,
    "path": "loop",
    "dur": 360,
    "tr": true,
    "imp": [
     "sparks"
    ],
    "shk": 0,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": 0.08,
    "sg": {
     "g": "rain",
     "sh": "shard",
     "k": 0.82,
     "dir": -1
    }
   }
  },
  {
   "id": "rock_x05",
   "name": "いしだたみクラッシュ",
   "type": "rock",
   "kind": "attack",
   "power": 80,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "blast",
   "statusBoost": true,
   "desc": "正面の相手に威力80の攻撃。相手が状態異常だと威力2倍。",
   "fxs": {
    "car": "proj",
    "pre": "jump",
    "sh": "rockchip",
    "ish": "rockchip",
    "c": [
     "#b6a136",
     "#6d5a3a",
     "#8a7a4a"
    ],
    "n": 4,
    "sz": 11,
    "path": "line",
    "dur": 280,
    "tr": true,
    "imp": [
     "splash"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.16,
    "sg": {
     "g": "vortexLift",
     "sh": "star",
     "k": 1.14,
     "dir": -1
    }
   }
  },
  {
   "id": "rock_x06",
   "name": "いしのドレイン",
   "type": "rock",
   "kind": "attack",
   "power": 40,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "drain",
   "drain": 0.5,
   "desc": "正面の相手に威力40の攻撃。与えたダメージの50%回復。",
   "fxs": {
    "car": "drain",
    "pre": "charge",
    "sh": "rockchip",
    "ish": "rockchip",
    "c": [
     "#8a7a4a",
     "#d9cc98",
     "#5a4a2a"
    ],
    "n": 2,
    "sz": 11,
    "path": "zig",
    "dur": 240,
    "tr": true,
    "imp": [
     "explode"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.19,
    "sg": {
     "g": "spiralOut",
     "sh": "sparkle",
     "k": 1.06,
     "dir": 1
    }
   }
  },
  {
   "id": "rock_x07",
   "name": "がんせきスラッシュ",
   "type": "rock",
   "kind": "attack",
   "power": 30,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "slash",
   "crit": true,
   "desc": "正面の相手に威力30の攻撃。クリティカルが出やすい。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "slashes",
    "pre": "jump",
    "sh": "rockchip",
    "ish": "rockchip",
    "c": [
     "#c9b878",
     "#d9cc98",
     "#8a7a4a"
    ],
    "n": 2,
    "sz": 11,
    "path": "zig",
    "dur": 360,
    "tr": true,
    "imp": [
     "shock"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": 0.29,
    "sg": {
     "g": "crescents",
     "sh": "square",
     "k": 1.04,
     "dir": -1
    }
   }
  },
  {
   "id": "rock_x08",
   "name": "いしのクロー",
   "type": "rock",
   "kind": "attack",
   "power": 60,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "claw",
   "crit": true,
   "desc": "正面の相手に威力60の攻撃。クリティカルが出やすい。30%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.3
   },
   "fxs": {
    "car": "slashes",
    "pre": "spin",
    "sh": "rockchip",
    "ish": "square",
    "c": [
     "#6d5a3a",
     "#c9b878",
     "#b6a136"
    ],
    "n": 2,
    "sz": 11,
    "path": "wave",
    "dur": 320,
    "tr": true,
    "imp": [
     "sparks"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.31,
    "sg": {
     "g": "column",
     "sh": "shard",
     "k": 1.11,
     "dir": -1
    }
   }
  },
  {
   "id": "rock_x09",
   "name": "おおいわダイス",
   "type": "rock",
   "kind": "attack",
   "power": 45,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "diceScale": 10,
   "fx": "dice",
   "desc": "正面の相手に威力45＋出目×10の攻撃。",
   "fxs": {
    "car": "dice",
    "pre": "stretch",
    "sh": "shard",
    "ish": "square",
    "c": [
     "#d9cc98",
     "#b6a136",
     "#5a4a2a"
    ],
    "n": 2,
    "sz": 12,
    "path": "arc",
    "dur": 420,
    "tr": true,
    "imp": [
     "implode",
     "ring"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.38,
    "sg": {
     "g": "ram",
     "sh": "star",
     "k": 0.91,
     "dir": 1
    }
   }
  },
  {
   "id": "rock_x10",
   "name": "おおいわボム",
   "type": "rock",
   "kind": "attack",
   "power": 75,
   "tier": 3,
   "target": "random",
   "missRisk": 0.3,
   "fx": "blast",
   "desc": "ランダムな相手に威力75の攻撃。",
   "fxs": {
    "car": "none",
    "pre": "charge",
    "sh": "rockchip",
    "ish": "rockchip",
    "c": [
     "#6d5a3a",
     "#d9cc98",
     "#c9b878"
    ],
    "n": 2,
    "sz": 12,
    "path": "loop",
    "dur": 240,
    "tr": false,
    "imp": [
     "stars",
     "splash"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.07,
    "sg": {
     "g": "swell",
     "sh": "circle",
     "k": 0.78,
     "dir": -1
    }
   }
  },
  {
   "id": "rock_x11",
   "name": "いんせきレベルうち",
   "type": "rock",
   "kind": "attack",
   "power": 1,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "rock",
   "fixedLevel": true,
   "desc": "正面の相手に自分のレベルと同じダメージを与える攻撃。30%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.3
   },
   "fxs": {
    "car": "proj",
    "pre": "none",
    "sh": "square",
    "ish": "square",
    "c": [
     "#c9b878",
     "#6d5a3a",
     "#8a7a4a"
    ],
    "n": 4,
    "sz": 11,
    "path": "loop",
    "dur": 280,
    "tr": false,
    "imp": [
     "shock",
     "cross"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.38,
    "sg": {
     "g": "meteor",
     "sh": "sparkle",
     "k": 0.81,
     "dir": 1
    }
   }
  },
  {
   "id": "rock_x12",
   "name": "いしころファング",
   "type": "rock",
   "kind": "attack",
   "power": 115,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "bite",
   "desc": "正面の相手に威力115の攻撃。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "bite",
    "pre": "stretch",
    "sh": "square",
    "ish": "shard",
    "c": [
     "#6d5a3a",
     "#c9b878",
     "#d9cc98"
    ],
    "n": 4,
    "sz": 13,
    "path": "arc",
    "dur": 240,
    "tr": true,
    "imp": [
     "ring",
     "petals"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": 0.4,
    "sg": {
     "g": "chain",
     "sh": "rockchip",
     "k": 1.2,
     "dir": 1
    }
   }
  },
  {
   "id": "rock_x13",
   "name": "いしのウェーブ",
   "type": "rock",
   "kind": "attack",
   "power": 75,
   "tier": 4,
   "target": "all",
   "missRisk": 0.55,
   "fx": "rockfall",
   "desc": "相手全体に威力75の攻撃。クリティカルが出やすい。",
   "crit": true,
   "fxs": {
    "car": "rain",
    "pre": "none",
    "sh": "rockchip",
    "ish": "rockchip",
    "c": [
     "#c9b878",
     "#b6a136",
     "#5a4a2a"
    ],
    "n": 7,
    "sz": 14,
    "path": "arc",
    "dur": 360,
    "tr": true,
    "imp": [
     "ring",
     "petals"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": 0.21,
    "sg": {
     "g": "rings",
     "sh": "rockchip",
     "k": 1.18,
     "dir": 1
    }
   }
  },
  {
   "id": "rock_x14",
   "name": "いしのインパクト",
   "type": "rock",
   "kind": "attack",
   "power": 155,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "blast",
   "recoil": 0.33,
   "desc": "正面の相手に威力155の攻撃。与えたダメージの33%を受ける。",
   "fxs": {
    "car": "pillar",
    "pre": "glow",
    "sh": "rockchip",
    "ish": "rockchip",
    "c": [
     "#5a4a2a",
     "#c9b878",
     "#b6a136"
    ],
    "n": 3,
    "sz": 13,
    "path": "zig",
    "dur": 280,
    "tr": false,
    "imp": [
     "ring",
     "spiral"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 2,
    "spin": -0.34,
    "sg": {
     "g": "cracks",
     "sh": "circle",
     "k": 1.08,
     "dir": -1
    }
   }
  },
  {
   "id": "rock_x15",
   "name": "いしのブレイク",
   "type": "rock",
   "kind": "attack",
   "power": 115,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "blast",
   "selfStats": {
    "def": -1
   },
   "desc": "正面の相手に威力115の攻撃。使うと自分のぼうぎょが1段階下がる。",
   "fxs": {
    "car": "pillar",
    "pre": "shake",
    "sh": "shard",
    "ish": "square",
    "c": [
     "#8a7a4a",
     "#5a4a2a",
     "#d9cc98"
    ],
    "n": 3,
    "sz": 13,
    "path": "line",
    "dur": 320,
    "tr": false,
    "imp": [
     "shatter",
     "stars"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 2,
    "spin": 0.22,
    "sg": {
     "g": "stormL",
     "sh": "star",
     "k": 1.15,
     "dir": -1
    }
   }
  },
  {
   "id": "rock_x16",
   "name": "いんせきミスト",
   "type": "rock",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "debuff",
   "target": "front",
   "stats": {
    "def": -1
   },
   "fx": "debuff",
   "desc": "正面の相手のぼうぎょを1段階下げる。",
   "fxs": {
    "car": "down",
    "pre": "spin",
    "sh": "shard",
    "ish": "rockchip",
    "c": [
     "#5a4a2a",
     "#c9b878",
     "#6d5a3a"
    ],
    "n": 3,
    "sz": 11,
    "path": "arc",
    "dur": 420,
    "tr": true,
    "imp": [
     "explode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": 0.2,
    "sg": {
     "g": "halo",
     "sh": "circle",
     "k": 0.87,
     "dir": 1
    }
   }
  },
  {
   "id": "rock_x17",
   "name": "いしののまい",
   "type": "rock",
   "power": 0,
   "tier": 3,
   "missRisk": 0.3,
   "kind": "buff",
   "target": "self",
   "stats": {
    "atk": 1
   },
   "fx": "buff",
   "desc": "自分のこうげきを1段階上げる。さらに自分のHPを10%回復する。",
   "healPct": 0.1,
   "fxs": {
    "car": "up",
    "pre": "glow",
    "sh": "rockchip",
    "ish": "square",
    "c": [
     "#c9b878",
     "#6d5a3a",
     "#d9cc98"
    ],
    "n": 3,
    "sz": 11,
    "path": "line",
    "dur": 240,
    "tr": true,
    "imp": [
     "implode",
     "sparks"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.14,
    "sg": {
     "g": "bind",
     "sh": "square",
     "k": 1.16,
     "dir": 1
    }
   }
  },
  {
   "id": "ghost_x01",
   "name": "まぼろしダイス",
   "type": "ghost",
   "kind": "attack",
   "power": 25,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "diceScale": 4,
   "fx": "dice",
   "desc": "正面の相手に威力25＋出目×4の攻撃。",
   "fxs": {
    "car": "dice",
    "pre": "glow",
    "sh": "circle",
    "ish": "wisp",
    "c": [
     "#d8c0ff",
     "#b48af0",
     "#3b2a5a"
    ],
    "n": 2,
    "sz": 7,
    "path": "arc",
    "dur": 280,
    "tr": true,
    "imp": [
     "shock"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.35,
    "sg": {
     "g": "rush",
     "sh": "crescent",
     "k": 1.27,
     "dir": 1
    }
   }
  },
  {
   "id": "ghost_x02",
   "name": "まぼろしタックル",
   "type": "ghost",
   "kind": "attack",
   "power": 35,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "hit",
   "desc": "正面の相手に威力35の攻撃。20%でぼうぎょを下げる。",
   "targetDebuff": {
    "stat": "def",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "none",
    "pre": "none",
    "sh": "wisp",
    "ish": "wisp",
    "c": [
     "#735797",
     "#9a7ad8",
     "#d8c0ff"
    ],
    "n": 1,
    "sz": 7,
    "path": "loop",
    "dur": 420,
    "tr": true,
    "imp": [
     "shatter"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.28,
    "sg": {
     "g": "rings",
     "sh": "wisp",
     "k": 1.15,
     "dir": 1
    }
   }
  },
  {
   "id": "ghost_x03",
   "name": "ひとだまキック",
   "type": "ghost",
   "kind": "attack",
   "power": 50,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "kick",
   "desc": "正面の相手に威力50の攻撃。20%でぼうぎょを下げる。",
   "targetDebuff": {
    "stat": "def",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "kick",
    "pre": "none",
    "sh": "crescent",
    "ish": "crescent",
    "c": [
     "#9a7ad8",
     "#5a3a8a",
     "#735797"
    ],
    "n": 1,
    "sz": 9,
    "path": "arc",
    "dur": 320,
    "tr": true,
    "imp": [
     "stars"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.29,
    "sg": {
     "g": "vortexIn",
     "sh": "square",
     "k": 0.89,
     "dir": 1
    }
   }
  },
  {
   "id": "ghost_x04",
   "name": "たましいスピン",
   "type": "ghost",
   "kind": "attack",
   "power": 25,
   "tier": 1,
   "target": "all",
   "missRisk": 0.0,
   "fx": "shadow",
   "desc": "相手全体に威力25の攻撃。クリティカルが出やすい。",
   "crit": true,
   "fxs": {
    "car": "orbit",
    "pre": "jump",
    "sh": "crescent",
    "ish": "crescent",
    "c": [
     "#d8c0ff",
     "#735797",
     "#b48af0"
    ],
    "n": 5,
    "sz": 11,
    "path": "arc",
    "dur": 420,
    "tr": false,
    "imp": [
     "spiral"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.22,
    "sg": {
     "g": "bind",
     "sh": "circle",
     "k": 1.28,
     "dir": 1
    }
   }
  },
  {
   "id": "ghost_x05",
   "name": "たましいスラッシュ",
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
   "desc": "正面の相手に威力55の攻撃。10%でねっしょうにする。クリティカルが出やすい。",
   "fxs": {
    "car": "slashes",
    "pre": "spin",
    "sh": "circle",
    "ish": "wisp",
    "c": [
     "#b48af0",
     "#735797",
     "#9a7ad8"
    ],
    "n": 4,
    "sz": 11,
    "path": "arc",
    "dur": 360,
    "tr": false,
    "imp": [
     "splash"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.04,
    "sg": {
     "g": "spikes",
     "sh": "sparkle",
     "k": 0.83,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力55の攻撃。10%でねっしょうにする。与えたダメージの50%回復。",
   "fxs": {
    "car": "drain",
    "pre": "glow",
    "sh": "circle",
    "ish": "wisp",
    "c": [
     "#b48af0",
     "#d8c0ff",
     "#5a3a8a"
    ],
    "n": 3,
    "sz": 11,
    "path": "zig",
    "dur": 420,
    "tr": false,
    "imp": [
     "petals"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.19,
    "sg": {
     "g": "ram",
     "sh": "wisp",
     "k": 1.19,
     "dir": -1
    }
   }
  },
  {
   "id": "ghost_x07",
   "name": "よみアロー",
   "type": "ghost",
   "kind": "attack",
   "power": 45,
   "tier": 2,
   "target": "random",
   "missRisk": 0.1,
   "fx": "shadow",
   "hits": [
    2,
    3
   ],
   "desc": "ランダムな相手に威力45の攻撃。2〜3回連続で攻撃。",
   "fxs": {
    "car": "orbit",
    "pre": "none",
    "sh": "crescent",
    "ish": "wisp",
    "c": [
     "#b48af0",
     "#735797",
     "#3b2a5a"
    ],
    "n": 6,
    "sz": 9,
    "path": "loop",
    "dur": 360,
    "tr": true,
    "imp": [
     "burst"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.22,
    "sg": {
     "g": "column",
     "sh": "sparkle",
     "k": 1.27,
     "dir": 1
    }
   }
  },
  {
   "id": "ghost_x08",
   "name": "かげろうウェーブ",
   "type": "ghost",
   "kind": "attack",
   "power": 40,
   "tier": 2,
   "target": "all",
   "missRisk": 0.1,
   "fx": "shadow",
   "status": "burn",
   "chance": 0.15,
   "desc": "相手全体に威力40の攻撃。15%でねっしょうにする。",
   "fxs": {
    "car": "orbit",
    "pre": "none",
    "sh": "wisp",
    "ish": "circle",
    "c": [
     "#d8c0ff",
     "#5a3a8a",
     "#3b2a5a"
    ],
    "n": 4,
    "sz": 9,
    "path": "line",
    "dur": 320,
    "tr": true,
    "imp": [
     "cross"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.04,
    "sg": {
     "g": "stormL",
     "sh": "crescent",
     "k": 1.16,
     "dir": 1
    }
   }
  },
  {
   "id": "ghost_x09",
   "name": "ひとだまラッシュ",
   "type": "ghost",
   "kind": "attack",
   "power": 50,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "multi",
   "hits": [
    2,
    4
   ],
   "desc": "正面の相手に威力50の攻撃。2〜4回連続で攻撃。",
   "fxs": {
    "car": "beam",
    "pre": "none",
    "sh": "wisp",
    "ish": "wisp",
    "c": [
     "#5a3a8a",
     "#3b2a5a",
     "#9a7ad8"
    ],
    "n": 2,
    "sz": 13,
    "path": "arc",
    "dur": 320,
    "tr": false,
    "imp": [
     "sparks"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.05,
    "sg": {
     "g": "spiralOut",
     "sh": "star",
     "k": 1.04,
     "dir": 1
    }
   }
  },
  {
   "id": "ghost_x10",
   "name": "たましいショット",
   "type": "ghost",
   "kind": "attack",
   "power": 85,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "shadow",
   "desc": "正面の相手に威力85の攻撃。30%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.3
   },
   "fxs": {
    "car": "converge",
    "pre": "glow",
    "sh": "crescent",
    "ish": "wisp",
    "c": [
     "#5a3a8a",
     "#9a7ad8",
     "#d8c0ff"
    ],
    "n": 4,
    "sz": 13,
    "path": "loop",
    "dur": 240,
    "tr": true,
    "imp": [
     "burst",
     "shatter"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.15,
    "sg": {
     "g": "vortexLift",
     "sh": "square",
     "k": 1.25,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力80の攻撃。20%でねっしょうにする。相手が状態異常だと威力2倍。",
   "fxs": {
    "car": "pillar",
    "pre": "charge",
    "sh": "crescent",
    "ish": "wisp",
    "c": [
     "#d8c0ff",
     "#9a7ad8",
     "#3b2a5a"
    ],
    "n": 4,
    "sz": 12,
    "path": "line",
    "dur": 320,
    "tr": true,
    "imp": [
     "splash",
     "petals"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.05,
    "sg": {
     "g": "crescents",
     "sh": "sparkle",
     "k": 1.26,
     "dir": -1
    }
   }
  },
  {
   "id": "ghost_x12",
   "name": "かげろうパンチ",
   "type": "ghost",
   "kind": "attack",
   "power": 85,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "punch",
   "status": "burn",
   "chance": 0.1,
   "desc": "正面の相手に威力85の攻撃。10%でねっしょうにする。",
   "fxs": {
    "car": "fist",
    "pre": "stretch",
    "sh": "crescent",
    "ish": "wisp",
    "c": [
     "#9a7ad8",
     "#b48af0",
     "#d8c0ff"
    ],
    "n": 4,
    "sz": 13,
    "path": "line",
    "dur": 280,
    "tr": true,
    "imp": [
     "burst",
     "ring"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": -0.07,
    "sg": {
     "g": "rain",
     "sh": "sparkle",
     "k": 0.89,
     "dir": -1
    }
   }
  },
  {
   "id": "ghost_x13",
   "name": "まぼろしクロー",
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
   "desc": "正面の相手に威力90の攻撃。10%でねっしょうにする。クリティカルが出やすい。",
   "fxs": {
    "car": "slashes",
    "pre": "shake",
    "sh": "crescent",
    "ish": "wisp",
    "c": [
     "#9a7ad8",
     "#735797",
     "#b48af0"
    ],
    "n": 3,
    "sz": 10,
    "path": "line",
    "dur": 280,
    "tr": true,
    "imp": [
     "explode",
     "ring"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": 0.26,
    "sg": {
     "g": "storm",
     "sh": "crescent",
     "k": 1.06,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力135の攻撃。10%でねっしょうにする。使うと自分のぼうぎょが1段階下がる。",
   "fxs": {
    "car": "pillar",
    "pre": "stretch",
    "sh": "wisp",
    "ish": "wisp",
    "c": [
     "#3b2a5a",
     "#735797",
     "#5a3a8a"
    ],
    "n": 5,
    "sz": 12,
    "path": "line",
    "dur": 240,
    "tr": true,
    "imp": [
     "sparks",
     "stars"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 2,
    "spin": -0.2,
    "sg": {
     "g": "bolts",
     "sh": "square",
     "k": 0.94,
     "dir": 1
    }
   }
  },
  {
   "id": "ghost_x15",
   "name": "たましいビーム",
   "type": "ghost",
   "kind": "attack",
   "power": 105,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "beam",
   "status": "burn",
   "chance": 0.15,
   "desc": "正面の相手に威力105の攻撃。15%でねっしょうにする。",
   "fxs": {
    "car": "beam",
    "pre": "charge",
    "sh": "circle",
    "ish": "circle",
    "c": [
     "#b48af0",
     "#9a7ad8",
     "#3b2a5a"
    ],
    "n": 5,
    "sz": 11,
    "path": "arc",
    "dur": 420,
    "tr": false,
    "imp": [
     "implode",
     "shatter"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 2,
    "spin": -0.11,
    "sg": {
     "g": "wave",
     "sh": "star",
     "k": 1.14,
     "dir": -1
    }
   }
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
   "desc": "味方全員の状態異常と能力ダウンを治す。さらに自分のぼうぎょを1段階上げる。",
   "selfStats": {
    "def": 1
   },
   "fxs": {
    "car": "up",
    "pre": "spin",
    "sh": "wisp",
    "ish": "wisp",
    "c": [
     "#9a7ad8",
     "#d8c0ff",
     "#3b2a5a"
    ],
    "n": 4,
    "sz": 11,
    "path": "line",
    "dur": 320,
    "tr": true,
    "imp": [
     "shatter"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.29,
    "sg": {
     "g": "halo",
     "sh": "square",
     "k": 1.11,
     "dir": -1
    }
   }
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
   "pct": 0.55,
   "fx": "heal",
   "desc": "いちばんHPが少ない味方のHPを55%回復する。",
   "fxs": {
    "car": "up",
    "pre": "spin",
    "sh": "crescent",
    "ish": "wisp",
    "c": [
     "#d8c0ff",
     "#b48af0",
     "#9a7ad8"
    ],
    "n": 3,
    "sz": 12,
    "path": "arc",
    "dur": 320,
    "tr": true,
    "imp": [
     "explode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.18,
    "sg": {
     "g": "vortexOut",
     "sh": "wisp",
     "k": 1.0,
     "dir": 1
    }
   }
  },
  {
   "id": "dragon_x01",
   "name": "こりゅうラッシュ",
   "type": "dragon",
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
   "desc": "正面の相手に威力10の攻撃。クリティカルが出やすい。2〜4回連続で攻撃。",
   "crit": true,
   "fxs": {
    "car": "volley",
    "pre": "glow",
    "sh": "star",
    "ish": "scale",
    "c": [
     "#8a5cff",
     "#6f35fc",
     "#c9a8ff"
    ],
    "n": 4,
    "sz": 9,
    "path": "arc",
    "dur": 280,
    "tr": true,
    "imp": [
     "sparks"
    ],
    "shk": 0,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.05,
    "sg": {
     "g": "storm",
     "sh": "flame",
     "k": 1.07,
     "dir": -1
    }
   }
  },
  {
   "id": "dragon_x02",
   "name": "りゅうこつスピン",
   "type": "dragon",
   "kind": "attack",
   "power": 30,
   "tier": 1,
   "target": "all",
   "missRisk": 0.0,
   "fx": "dragon",
   "desc": "相手全体に威力30の攻撃。クリティカルが出やすい。",
   "crit": true,
   "fxs": {
    "car": "beam",
    "pre": "charge",
    "sh": "scale",
    "ish": "crystal",
    "c": [
     "#ffcf3a",
     "#4fd0ff",
     "#8a5cff"
    ],
    "n": 2,
    "sz": 8,
    "path": "wave",
    "dur": 240,
    "tr": true,
    "imp": [
     "ring"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.06,
    "sg": {
     "g": "meteor",
     "sh": "scale",
     "k": 0.98,
     "dir": -1
    }
   }
  },
  {
   "id": "dragon_x03",
   "name": "りゅうせいパンチ",
   "type": "dragon",
   "kind": "attack",
   "power": 55,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "punch",
   "desc": "正面の相手に威力55の攻撃。20%でぼうぎょを下げる。",
   "targetDebuff": {
    "stat": "def",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "fist",
    "pre": "none",
    "sh": "flame",
    "ish": "flame",
    "c": [
     "#8a5cff",
     "#4fd0ff",
     "#3a1aa8"
    ],
    "n": 1,
    "sz": 11,
    "path": "line",
    "dur": 420,
    "tr": true,
    "imp": [
     "petals"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.33,
    "sg": {
     "g": "vortexIn",
     "sh": "crystal",
     "k": 0.79,
     "dir": -1
    }
   }
  },
  {
   "id": "dragon_x04",
   "name": "りゅうおうアロー",
   "type": "dragon",
   "kind": "attack",
   "power": 30,
   "tier": 1,
   "target": "random",
   "missRisk": 0.0,
   "fx": "dragon",
   "hits": [
    2,
    3
   ],
   "desc": "ランダムな相手に威力30の攻撃。クリティカルが出やすい。2〜3回連続で攻撃。",
   "crit": true,
   "fxs": {
    "car": "spiral",
    "pre": "none",
    "sh": "flame",
    "ish": "crystal",
    "c": [
     "#c9a8ff",
     "#6f35fc",
     "#3a1aa8"
    ],
    "n": 3,
    "sz": 7,
    "path": "arc",
    "dur": 320,
    "tr": true,
    "imp": [
     "sparks"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.36,
    "sg": {
     "g": "bolts",
     "sh": "crystal",
     "k": 0.95,
     "dir": 1
    }
   }
  },
  {
   "id": "dragon_x05",
   "name": "りゅうこつクロー",
   "type": "dragon",
   "kind": "attack",
   "power": 65,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "claw",
   "crit": true,
   "desc": "正面の相手に威力65の攻撃。クリティカルが出やすい。30%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.3
   },
   "fxs": {
    "car": "slashes",
    "pre": "charge",
    "sh": "crystal",
    "ish": "scale",
    "c": [
     "#4fd0ff",
     "#3a1aa8",
     "#6f35fc"
    ],
    "n": 3,
    "sz": 10,
    "path": "loop",
    "dur": 240,
    "tr": false,
    "imp": [
     "explode"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.02,
    "sg": {
     "g": "cross",
     "sh": "square",
     "k": 1.0,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力50の攻撃。クリティカルが出やすい。30%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.3
   },
   "fxs": {
    "car": "slashes",
    "pre": "glow",
    "sh": "star",
    "ish": "scale",
    "c": [
     "#6f35fc",
     "#4fd0ff",
     "#8a5cff"
    ],
    "n": 2,
    "sz": 11,
    "path": "line",
    "dur": 280,
    "tr": true,
    "imp": [
     "ring"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.22,
    "sg": {
     "g": "eyes",
     "sh": "scale",
     "k": 0.97,
     "dir": -1
    }
   }
  },
  {
   "id": "dragon_x07",
   "name": "ひりゅうスナイプ",
   "type": "dragon",
   "kind": "attack",
   "power": 60,
   "tier": 2,
   "target": "lowest",
   "missRisk": 0.1,
   "fx": "dragon",
   "desc": "一番HPが少ない相手に威力60の攻撃。クリティカルが出やすい。",
   "crit": true,
   "fxs": {
    "car": "beam",
    "pre": "charge",
    "sh": "flame",
    "ish": "scale",
    "c": [
     "#3a1aa8",
     "#ffcf3a",
     "#4fd0ff"
    ],
    "n": 4,
    "sz": 10,
    "path": "line",
    "dur": 280,
    "tr": false,
    "imp": [
     "stars"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.13,
    "sg": {
     "g": "ram",
     "sh": "circle",
     "k": 0.96,
     "dir": 1
    }
   }
  },
  {
   "id": "dragon_x08",
   "name": "ひりゅうボム",
   "type": "dragon",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "random",
   "missRisk": 0.1,
   "fx": "blast",
   "desc": "ランダムな相手に威力55の攻撃。",
   "fxs": {
    "car": "none",
    "pre": "none",
    "sh": "star",
    "ish": "star",
    "c": [
     "#ffcf3a",
     "#8a5cff",
     "#c9a8ff"
    ],
    "n": 4,
    "sz": 12,
    "path": "wave",
    "dur": 280,
    "tr": false,
    "imp": [
     "stars"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.32,
    "sg": {
     "g": "spiralOut",
     "sh": "square",
     "k": 1.11,
     "dir": 1
    }
   }
  },
  {
   "id": "dragon_x09",
   "name": "りゅうのタックル",
   "type": "dragon",
   "kind": "attack",
   "power": 70,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "hit",
   "desc": "正面の相手に威力70の攻撃。10%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.1
   },
   "fxs": {
    "car": "proj",
    "pre": "shake",
    "sh": "crystal",
    "ish": "scale",
    "c": [
     "#3a1aa8",
     "#c9a8ff",
     "#8a5cff"
    ],
    "n": 3,
    "sz": 10,
    "path": "line",
    "dur": 420,
    "tr": false,
    "imp": [
     "spiral",
     "burst"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.16,
    "sg": {
     "g": "breath",
     "sh": "star",
     "k": 1.17,
     "dir": 1
    }
   }
  },
  {
   "id": "dragon_x10",
   "name": "りゅうのビーム",
   "type": "dragon",
   "kind": "attack",
   "power": 75,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "beam",
   "desc": "正面の相手に威力75の攻撃。10%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.1
   },
   "fxs": {
    "car": "beam",
    "pre": "none",
    "sh": "scale",
    "ish": "scale",
    "c": [
     "#ffcf3a",
     "#8a5cff",
     "#6f35fc"
    ],
    "n": 3,
    "sz": 10,
    "path": "zig",
    "dur": 420,
    "tr": false,
    "imp": [
     "splash",
     "ring"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.3,
    "sg": {
     "g": "spikes",
     "sh": "star",
     "k": 1.16,
     "dir": 1
    }
   }
  },
  {
   "id": "dragon_x11",
   "name": "りゅうこつドレイン",
   "type": "dragon",
   "kind": "attack",
   "power": 80,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "drain",
   "drain": 0.5,
   "desc": "正面の相手に威力80の攻撃。与えたダメージの50%回復。",
   "fxs": {
    "car": "drain",
    "pre": "shake",
    "sh": "crystal",
    "ish": "scale",
    "c": [
     "#ffcf3a",
     "#8a5cff",
     "#c9a8ff"
    ],
    "n": 4,
    "sz": 9,
    "path": "arc",
    "dur": 280,
    "tr": false,
    "imp": [
     "sparks",
     "burst"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.37,
    "sg": {
     "g": "bind",
     "sh": "circle",
     "k": 1.04,
     "dir": 1
    }
   }
  },
  {
   "id": "dragon_x12",
   "name": "ひりゅうファング",
   "type": "dragon",
   "kind": "attack",
   "power": 100,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "bite",
   "desc": "正面の相手に威力100の攻撃。30%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.3
   },
   "fxs": {
    "car": "bite",
    "pre": "shake",
    "sh": "crystal",
    "ish": "star",
    "c": [
     "#c9a8ff",
     "#3a1aa8",
     "#8a5cff"
    ],
    "n": 4,
    "sz": 12,
    "path": "arc",
    "dur": 420,
    "tr": true,
    "imp": [
     "sparks",
     "explode"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": -0.09,
    "sg": {
     "g": "nova",
     "sh": "square",
     "k": 0.99,
     "dir": -1
    }
   }
  },
  {
   "id": "dragon_x13",
   "name": "りゅうじんダイス",
   "type": "dragon",
   "kind": "attack",
   "power": 45,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "diceScale": 11,
   "fx": "dice",
   "desc": "正面の相手に威力45＋出目×11の攻撃。",
   "fxs": {
    "car": "dice",
    "pre": "none",
    "sh": "scale",
    "ish": "scale",
    "c": [
     "#3a1aa8",
     "#6f35fc",
     "#8a5cff"
    ],
    "n": 4,
    "sz": 10,
    "path": "line",
    "dur": 320,
    "tr": false,
    "imp": [
     "spiral",
     "stars"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": 0.24,
    "sg": {
     "g": "crescents",
     "sh": "square",
     "k": 0.8,
     "dir": 1
    }
   }
  },
  {
   "id": "dragon_x14",
   "name": "こりゅうブレイク",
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
   "desc": "正面の相手に威力145の攻撃。使うと自分のぼうぎょが1段階下がる。",
   "fxs": {
    "car": "proj",
    "pre": "glow",
    "sh": "star",
    "ish": "crystal",
    "c": [
     "#4fd0ff",
     "#8a5cff",
     "#3a1aa8"
    ],
    "n": 4,
    "sz": 15,
    "path": "loop",
    "dur": 360,
    "tr": false,
    "imp": [
     "shatter",
     "sparks"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 2,
    "spin": 0.2,
    "sg": {
     "g": "wave",
     "sh": "flame",
     "k": 0.98,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力125の攻撃。与えたダメージの33%を受ける。",
   "fxs": {
    "car": "proj",
    "pre": "charge",
    "sh": "flame",
    "ish": "scale",
    "c": [
     "#3a1aa8",
     "#4fd0ff",
     "#ffcf3a"
    ],
    "n": 3,
    "sz": 13,
    "path": "line",
    "dur": 320,
    "tr": true,
    "imp": [
     "burst",
     "splash"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 2,
    "spin": 0.11,
    "sg": {
     "g": "swell",
     "sh": "circle",
     "k": 0.92,
     "dir": 1
    }
   }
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
    "atk": 1,
    "def": 1
   },
   "fx": "buff",
   "desc": "味方全員のこうげきを1段階・ぼうぎょを1段階上げる。さらに自分のHPを10%回復する。",
   "healPct": 0.1,
   "fxs": {
    "car": "up",
    "pre": "none",
    "sh": "crystal",
    "ish": "star",
    "c": [
     "#ffcf3a",
     "#6f35fc",
     "#c9a8ff"
    ],
    "n": 4,
    "sz": 11,
    "path": "arc",
    "dur": 420,
    "tr": false,
    "imp": [
     "burst"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.26,
    "sg": {
     "g": "halo",
     "sh": "crystal",
     "k": 1.14,
     "dir": -1
    }
   }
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
   "pct": 0.35,
   "fx": "heal",
   "desc": "いちばんHPが少ない味方のHPを35%回復する。",
   "fxs": {
    "car": "up",
    "pre": "none",
    "sh": "crystal",
    "ish": "scale",
    "c": [
     "#4fd0ff",
     "#ffcf3a",
     "#3a1aa8"
    ],
    "n": 3,
    "sz": 11,
    "path": "loop",
    "dur": 320,
    "tr": true,
    "imp": [
     "petals"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.27,
    "sg": {
     "g": "fountain",
     "sh": "star",
     "k": 1.06,
     "dir": -1
    }
   }
  },
  {
   "id": "dark_x01",
   "name": "しっこくパンチ",
   "type": "dark",
   "kind": "attack",
   "power": 60,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "punch",
   "desc": "正面の相手に威力60の攻撃。20%でぼうぎょを下げる。",
   "targetDebuff": {
    "stat": "def",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "fist",
    "pre": "jump",
    "sh": "crescent",
    "ish": "crescent",
    "c": [
     "#a02a2a",
     "#1a1018",
     "#2a2030"
    ],
    "n": 1,
    "sz": 7,
    "path": "wave",
    "dur": 420,
    "tr": false,
    "imp": [
     "sparks"
    ],
    "shk": 0,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": 0.2,
    "sg": {
     "g": "bolts",
     "sh": "star",
     "k": 1.28,
     "dir": 1
    }
   }
  },
  {
   "id": "dark_x02",
   "name": "しっこくスピン",
   "type": "dark",
   "kind": "attack",
   "power": 20,
   "tier": 1,
   "target": "all",
   "missRisk": 0.0,
   "fx": "dark",
   "desc": "相手全体に威力20の攻撃。クリティカルが出やすい。",
   "crit": true,
   "fxs": {
    "car": "slashes",
    "pre": "none",
    "sh": "shard",
    "ish": "circle",
    "c": [
     "#e33b3b",
     "#a02a2a",
     "#1a1018"
    ],
    "n": 2,
    "sz": 10,
    "path": "line",
    "dur": 320,
    "tr": true,
    "imp": [
     "stars"
    ],
    "shk": 0,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.32,
    "sg": {
     "g": "chain",
     "sh": "shard",
     "k": 0.77,
     "dir": 1
    }
   }
  },
  {
   "id": "dark_x03",
   "name": "しっこくラッシュ",
   "type": "dark",
   "kind": "attack",
   "power": 35,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "multi",
   "hits": [
    2,
    4
   ],
   "desc": "正面の相手に威力35の攻撃。クリティカルが出やすい。2〜4回連続で攻撃。",
   "crit": true,
   "fxs": {
    "car": "beam",
    "pre": "glow",
    "sh": "crescent",
    "ish": "crescent",
    "c": [
     "#4a3a40",
     "#705746",
     "#1a1018"
    ],
    "n": 2,
    "sz": 7,
    "path": "zig",
    "dur": 280,
    "tr": false,
    "imp": [
     "stars"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.32,
    "sg": {
     "g": "breath",
     "sh": "crescent",
     "k": 0.8,
     "dir": 1
    }
   }
  },
  {
   "id": "dark_x04",
   "name": "あんこくタックル",
   "type": "dark",
   "kind": "attack",
   "power": 30,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "hit",
   "desc": "正面の相手に威力30の攻撃。20%でぼうぎょを下げる。",
   "targetDebuff": {
    "stat": "def",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "pillar",
    "pre": "glow",
    "sh": "crescent",
    "ish": "line",
    "c": [
     "#4a3a40",
     "#1a1018",
     "#e33b3b"
    ],
    "n": 3,
    "sz": 8,
    "path": "arc",
    "dur": 360,
    "tr": true,
    "imp": [
     "shock"
    ],
    "shk": 0,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.22,
    "sg": {
     "g": "crescents",
     "sh": "sparkle",
     "k": 0.99,
     "dir": 1
    }
   }
  },
  {
   "id": "dark_x05",
   "name": "わるのウェーブ",
   "type": "dark",
   "kind": "attack",
   "power": 55,
   "tier": 2,
   "target": "all",
   "missRisk": 0.1,
   "fx": "dark",
   "desc": "相手全体に威力55の攻撃。クリティカルが出やすい。",
   "crit": true,
   "fxs": {
    "car": "slashes",
    "pre": "glow",
    "sh": "line",
    "ish": "line",
    "c": [
     "#2a2030",
     "#705746",
     "#4a3a40"
    ],
    "n": 4,
    "sz": 10,
    "path": "arc",
    "dur": 280,
    "tr": false,
    "imp": [
     "stars"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.4,
    "sg": {
     "g": "rain",
     "sh": "square",
     "k": 1.1,
     "dir": -1
    }
   }
  },
  {
   "id": "dark_x06",
   "name": "くらがりスラッシュ",
   "type": "dark",
   "kind": "attack",
   "power": 70,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "slash",
   "crit": true,
   "desc": "正面の相手に威力70の攻撃。クリティカルが出やすい。30%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.3
   },
   "fxs": {
    "car": "slashes",
    "pre": "stretch",
    "sh": "crescent",
    "ish": "crescent",
    "c": [
     "#e33b3b",
     "#4a3a40",
     "#1a1018"
    ],
    "n": 2,
    "sz": 9,
    "path": "wave",
    "dur": 420,
    "tr": true,
    "imp": [
     "explode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.2,
    "sg": {
     "g": "storm",
     "sh": "circle",
     "k": 1.03,
     "dir": -1
    }
   }
  },
  {
   "id": "dark_x07",
   "name": "ずるがしショット",
   "type": "dark",
   "kind": "attack",
   "power": 65,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "dark",
   "desc": "正面の相手に威力65の攻撃。20%でぼうぎょを下げる。",
   "targetDebuff": {
    "stat": "def",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "slashes",
    "pre": "spin",
    "sh": "line",
    "ish": "crescent",
    "c": [
     "#2a2030",
     "#1a1018",
     "#e33b3b"
    ],
    "n": 2,
    "sz": 12,
    "path": "loop",
    "dur": 240,
    "tr": false,
    "imp": [
     "implode"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.05,
    "sg": {
     "g": "ram",
     "sh": "crescent",
     "k": 1.29,
     "dir": 1
    }
   }
  },
  {
   "id": "dark_x08",
   "name": "ずるがしクラッシュ",
   "type": "dark",
   "kind": "attack",
   "power": 40,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "blast",
   "statusBoost": true,
   "desc": "正面の相手に威力40の攻撃。相手が状態異常だと威力2倍。",
   "fxs": {
    "car": "proj",
    "pre": "none",
    "sh": "crescent",
    "ish": "line",
    "c": [
     "#705746",
     "#e33b3b",
     "#2a2030"
    ],
    "n": 4,
    "sz": 11,
    "path": "loop",
    "dur": 320,
    "tr": true,
    "imp": [
     "spiral"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": 0.34,
    "sg": {
     "g": "vortexIn",
     "sh": "line",
     "k": 1.29,
     "dir": -1
    }
   }
  },
  {
   "id": "dark_x09",
   "name": "まがつクロー",
   "type": "dark",
   "kind": "attack",
   "power": 75,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "claw",
   "crit": true,
   "desc": "正面の相手に威力75の攻撃。クリティカルが出やすい。30%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.3
   },
   "fxs": {
    "car": "slashes",
    "pre": "charge",
    "sh": "shard",
    "ish": "shard",
    "c": [
     "#e33b3b",
     "#1a1018",
     "#2a2030"
    ],
    "n": 2,
    "sz": 9,
    "path": "wave",
    "dur": 360,
    "tr": false,
    "imp": [
     "shatter",
     "sparks"
    ],
    "shk": 1,
    "fl": 1,
    "glow": false,
    "big": 0,
    "spin": -0.2,
    "sg": {
     "g": "rings",
     "sh": "shard",
     "k": 0.81,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力65の攻撃。自分のHPが1/3以下だと威力2倍。",
   "fxs": {
    "car": "fist",
    "pre": "charge",
    "sh": "circle",
    "ish": "shard",
    "c": [
     "#a02a2a",
     "#e33b3b",
     "#705746"
    ],
    "n": 2,
    "sz": 9,
    "path": "wave",
    "dur": 280,
    "tr": true,
    "imp": [
     "implode",
     "petals"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.07,
    "sg": {
     "g": "eyes",
     "sh": "crescent",
     "k": 0.76,
     "dir": 1
    }
   }
  },
  {
   "id": "dark_x11",
   "name": "よやみスナイプ",
   "type": "dark",
   "kind": "attack",
   "power": 85,
   "tier": 3,
   "target": "lowest",
   "missRisk": 0.3,
   "fx": "dark",
   "desc": "一番HPが少ない相手に威力85の攻撃。",
   "fxs": {
    "car": "slashes",
    "pre": "glow",
    "sh": "circle",
    "ish": "crescent",
    "c": [
     "#e33b3b",
     "#a02a2a",
     "#1a1018"
    ],
    "n": 4,
    "sz": 9,
    "path": "line",
    "dur": 360,
    "tr": true,
    "imp": [
     "cross",
     "stars"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.19,
    "sg": {
     "g": "wave",
     "sh": "crescent",
     "k": 1.16,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力115の攻撃。与えたダメージの33%を受ける。",
   "fxs": {
    "car": "none",
    "pre": "none",
    "sh": "shard",
    "ish": "line",
    "c": [
     "#2a2030",
     "#705746",
     "#1a1018"
    ],
    "n": 4,
    "sz": 11,
    "path": "line",
    "dur": 420,
    "tr": false,
    "imp": [
     "ring",
     "burst"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": 0.13,
    "sg": {
     "g": "meteor",
     "sh": "sparkle",
     "k": 0.82,
     "dir": 1
    }
   }
  },
  {
   "id": "dark_x13",
   "name": "ならくボム",
   "type": "dark",
   "kind": "attack",
   "power": 100,
   "tier": 4,
   "target": "random",
   "missRisk": 0.55,
   "fx": "blast",
   "desc": "ランダムな相手に威力100の攻撃。",
   "fxs": {
    "car": "proj",
    "pre": "spin",
    "sh": "crescent",
    "ish": "circle",
    "c": [
     "#4a3a40",
     "#e33b3b",
     "#705746"
    ],
    "n": 5,
    "sz": 11,
    "path": "wave",
    "dur": 280,
    "tr": true,
    "imp": [
     "cross",
     "explode"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 1,
    "spin": 0.12,
    "sg": {
     "g": "stormL",
     "sh": "crescent",
     "k": 0.9,
     "dir": 1
    }
   }
  },
  {
   "id": "dark_x14",
   "name": "やみビーム",
   "type": "dark",
   "kind": "attack",
   "power": 145,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "beam",
   "desc": "正面の相手に威力145の攻撃。",
   "fxs": {
    "car": "spiral",
    "pre": "shake",
    "sh": "circle",
    "ish": "line",
    "c": [
     "#4a3a40",
     "#1a1018",
     "#2a2030"
    ],
    "n": 4,
    "sz": 13,
    "path": "wave",
    "dur": 360,
    "tr": false,
    "imp": [
     "burst",
     "explode"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 2,
    "spin": 0.34,
    "sg": {
     "g": "cracks",
     "sh": "crescent",
     "k": 1.24,
     "dir": -1
    }
   }
  },
  {
   "id": "dark_x15",
   "name": "よやみストーム",
   "type": "dark",
   "kind": "attack",
   "power": 100,
   "tier": 5,
   "target": "all",
   "missRisk": 0.8,
   "fx": "dark",
   "desc": "相手全体に威力100の攻撃。クリティカルが出やすい。",
   "crit": true,
   "fxs": {
    "car": "slashes",
    "pre": "shake",
    "sh": "line",
    "ish": "line",
    "c": [
     "#4a3a40",
     "#705746",
     "#a02a2a"
    ],
    "n": 4,
    "sz": 15,
    "path": "line",
    "dur": 280,
    "tr": false,
    "imp": [
     "ring",
     "stars"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 2,
    "spin": -0.08,
    "sg": {
     "g": "cross",
     "sh": "sparkle",
     "k": 1.06,
     "dir": 1
    }
   }
  },
  {
   "id": "dark_x16",
   "name": "まがつオーラ",
   "type": "dark",
   "power": 0,
   "tier": 4,
   "missRisk": 0.55,
   "kind": "buff",
   "target": "allies",
   "stats": {
    "atk": 1,
    "spd": 1
   },
   "fx": "buff",
   "desc": "味方全員のこうげきを1段階・すばやさを1段階上げる。さらに自分のHPを10%回復する。",
   "healPct": 0.1,
   "fxs": {
    "car": "up",
    "pre": "glow",
    "sh": "shard",
    "ish": "crescent",
    "c": [
     "#2a2030",
     "#4a3a40",
     "#1a1018"
    ],
    "n": 3,
    "sz": 14,
    "path": "wave",
    "dur": 420,
    "tr": false,
    "imp": [
     "spiral",
     "petals"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": -0.11,
    "sg": {
     "g": "vortexOut",
     "sh": "square",
     "k": 0.77,
     "dir": 1
    }
   }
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
    "def": 1,
    "spd": 1
   },
   "fx": "buff",
   "desc": "味方全員のぼうぎょを1段階・すばやさを1段階上げる。さらに自分のHPを10%回復する。",
   "healPct": 0.1,
   "fxs": {
    "car": "up",
    "pre": "spin",
    "sh": "shard",
    "ish": "line",
    "c": [
     "#2a2030",
     "#1a1018",
     "#e33b3b"
    ],
    "n": 2,
    "sz": 12,
    "path": "loop",
    "dur": 280,
    "tr": true,
    "imp": [
     "sparks"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.16,
    "sg": {
     "g": "fountain",
     "sh": "star",
     "k": 1.28,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力15の攻撃。20%ですばやさを下げる。2〜4回連続で攻撃。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "beam",
    "pre": "stretch",
    "sh": "gear",
    "ish": "gear",
    "c": [
     "#fff27a",
     "#dfe6f2",
     "#b7b7ce"
    ],
    "n": 3,
    "sz": 11,
    "path": "arc",
    "dur": 280,
    "tr": true,
    "imp": [
     "stars"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.35,
    "sg": {
     "g": "meteor",
     "sh": "square",
     "k": 1.16,
     "dir": -1
    }
   }
  },
  {
   "id": "steel_x02",
   "name": "てっこうパンチ",
   "type": "steel",
   "kind": "attack",
   "power": 25,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "punch",
   "desc": "正面の相手に威力25の攻撃。20%でぼうぎょを下げる。",
   "targetDebuff": {
    "stat": "def",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "fist",
    "pre": "glow",
    "sh": "square",
    "ish": "shard",
    "c": [
     "#dfe6f2",
     "#b7b7ce",
     "#9aa6bd"
    ],
    "n": 1,
    "sz": 7,
    "path": "zig",
    "dur": 420,
    "tr": true,
    "imp": [
     "shatter"
    ],
    "shk": 0,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.25,
    "sg": {
     "g": "crescents",
     "sh": "circle",
     "k": 1.15,
     "dir": -1
    }
   }
  },
  {
   "id": "steel_x03",
   "name": "てつのアロー",
   "type": "steel",
   "kind": "attack",
   "power": 35,
   "tier": 1,
   "target": "random",
   "missRisk": 0.0,
   "fx": "metal",
   "hits": [
    2,
    3
   ],
   "desc": "ランダムな相手に威力35の攻撃。クリティカルが出やすい。2〜3回連続で攻撃。",
   "crit": true,
   "fxs": {
    "car": "volley",
    "pre": "spin",
    "sh": "gear",
    "ish": "square",
    "c": [
     "#9aa6bd",
     "#ffffff",
     "#dfe6f2"
    ],
    "n": 4,
    "sz": 7,
    "path": "zig",
    "dur": 360,
    "tr": true,
    "imp": [
     "stars"
    ],
    "shk": 0,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": 0.21,
    "sg": {
     "g": "cross",
     "sh": "star",
     "k": 0.95,
     "dir": -1
    }
   }
  },
  {
   "id": "steel_x04",
   "name": "ぎんのキック",
   "type": "steel",
   "kind": "attack",
   "power": 20,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "kick",
   "desc": "正面の相手に威力20の攻撃。20%でぼうぎょを下げる。",
   "targetDebuff": {
    "stat": "def",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "kick",
    "pre": "jump",
    "sh": "shard",
    "ish": "square",
    "c": [
     "#b7b7ce",
     "#ffffff",
     "#6a7690"
    ],
    "n": 1,
    "sz": 10,
    "path": "arc",
    "dur": 240,
    "tr": true,
    "imp": [
     "spiral"
    ],
    "shk": 0,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.2,
    "sg": {
     "g": "bolts",
     "sh": "square",
     "k": 1.22,
     "dir": -1
    }
   }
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
   "desc": "相手全体に威力40の攻撃。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "rain",
    "pre": "none",
    "sh": "shard",
    "ish": "shard",
    "c": [
     "#b7b7ce",
     "#fff27a",
     "#ffffff"
    ],
    "n": 2,
    "sz": 8,
    "path": "wave",
    "dur": 320,
    "tr": true,
    "imp": [
     "petals"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.06,
    "sg": {
     "g": "rings",
     "sh": "gear",
     "k": 1.2,
     "dir": -1
    }
   }
  },
  {
   "id": "steel_x06",
   "name": "てっこうカウンター",
   "type": "steel",
   "kind": "attack",
   "power": 50,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "punch",
   "lowHpBoost": true,
   "desc": "正面の相手に威力50の攻撃。自分のHPが1/3以下だと威力2倍。",
   "fxs": {
    "car": "fist",
    "pre": "charge",
    "sh": "gear",
    "ish": "shard",
    "c": [
     "#9aa6bd",
     "#dfe6f2",
     "#ffffff"
    ],
    "n": 3,
    "sz": 10,
    "path": "zig",
    "dur": 240,
    "tr": true,
    "imp": [
     "stars"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": 0.18,
    "sg": {
     "g": "rain",
     "sh": "square",
     "k": 0.95,
     "dir": 1
    }
   }
  },
  {
   "id": "steel_x07",
   "name": "ミスリルタックル",
   "type": "steel",
   "kind": "attack",
   "power": 80,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "hit",
   "desc": "正面の相手に威力80の攻撃。10%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.1
   },
   "fxs": {
    "car": "proj",
    "pre": "shake",
    "sh": "gear",
    "ish": "shard",
    "c": [
     "#b7b7ce",
     "#ffffff",
     "#9aa6bd"
    ],
    "n": 3,
    "sz": 8,
    "path": "line",
    "dur": 280,
    "tr": true,
    "imp": [
     "ring"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": 0.02,
    "sg": {
     "g": "breath",
     "sh": "gear",
     "k": 1.1,
     "dir": 1
    }
   }
  },
  {
   "id": "steel_x08",
   "name": "はがねダイス",
   "type": "steel",
   "kind": "attack",
   "power": 40,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "diceScale": 7,
   "fx": "dice",
   "desc": "正面の相手に威力40＋出目×7の攻撃。",
   "fxs": {
    "car": "dice",
    "pre": "spin",
    "sh": "shard",
    "ish": "star",
    "c": [
     "#b7b7ce",
     "#9aa6bd",
     "#ffffff"
    ],
    "n": 2,
    "sz": 12,
    "path": "zig",
    "dur": 320,
    "tr": true,
    "imp": [
     "spiral"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.28,
    "sg": {
     "g": "spiralOut",
     "sh": "circle",
     "k": 0.85,
     "dir": -1
    }
   }
  },
  {
   "id": "steel_x09",
   "name": "てつのクラッシュ",
   "type": "steel",
   "kind": "attack",
   "power": 85,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "blast",
   "statusBoost": true,
   "desc": "正面の相手に威力85の攻撃。相手が状態異常だと威力2倍。",
   "fxs": {
    "car": "pillar",
    "pre": "shake",
    "sh": "star",
    "ish": "gear",
    "c": [
     "#9aa6bd",
     "#6a7690",
     "#b7b7ce"
    ],
    "n": 3,
    "sz": 10,
    "path": "arc",
    "dur": 240,
    "tr": true,
    "imp": [
     "sparks",
     "splash"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.05,
    "sg": {
     "g": "cracks",
     "sh": "star",
     "k": 1.2,
     "dir": -1
    }
   }
  },
  {
   "id": "steel_x10",
   "name": "てつのドレイン",
   "type": "steel",
   "kind": "attack",
   "power": 85,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "drain",
   "drain": 0.5,
   "desc": "正面の相手に威力85の攻撃。与えたダメージの50%回復。",
   "fxs": {
    "car": "drain",
    "pre": "none",
    "sh": "shard",
    "ish": "shard",
    "c": [
     "#6a7690",
     "#fff27a",
     "#b7b7ce"
    ],
    "n": 3,
    "sz": 10,
    "path": "line",
    "dur": 420,
    "tr": false,
    "imp": [
     "cross",
     "shock"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.07,
    "sg": {
     "g": "nova",
     "sh": "square",
     "k": 0.84,
     "dir": -1
    }
   }
  },
  {
   "id": "steel_x11",
   "name": "てつのショット",
   "type": "steel",
   "kind": "attack",
   "power": 85,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "metal",
   "desc": "正面の相手に威力85の攻撃。10%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.1
   },
   "fxs": {
    "car": "beam",
    "pre": "glow",
    "sh": "gear",
    "ish": "shard",
    "c": [
     "#9aa6bd",
     "#dfe6f2",
     "#b7b7ce"
    ],
    "n": 3,
    "sz": 11,
    "path": "arc",
    "dur": 360,
    "tr": false,
    "imp": [
     "burst",
     "cross"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.25,
    "sg": {
     "g": "bind",
     "sh": "sparkle",
     "k": 1.11,
     "dir": -1
    }
   }
  },
  {
   "id": "steel_x12",
   "name": "てつのビーム",
   "type": "steel",
   "kind": "attack",
   "power": 105,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "beam",
   "desc": "正面の相手に威力105の攻撃。30%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.3
   },
   "fxs": {
    "car": "beam",
    "pre": "none",
    "sh": "gear",
    "ish": "star",
    "c": [
     "#9aa6bd",
     "#fff27a",
     "#ffffff"
    ],
    "n": 5,
    "sz": 12,
    "path": "wave",
    "dur": 280,
    "tr": true,
    "imp": [
     "burst",
     "shock"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 1,
    "spin": -0.22,
    "sg": {
     "g": "ram",
     "sh": "gear",
     "k": 1.06,
     "dir": 1
    }
   }
  },
  {
   "id": "steel_x13",
   "name": "てっこうインパクト",
   "type": "steel",
   "kind": "attack",
   "power": 120,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "blast",
   "recoil": 0.33,
   "desc": "正面の相手に威力120の攻撃。与えたダメージの33%を受ける。",
   "fxs": {
    "car": "proj",
    "pre": "none",
    "sh": "square",
    "ish": "gear",
    "c": [
     "#b7b7ce",
     "#9aa6bd",
     "#ffffff"
    ],
    "n": 5,
    "sz": 10,
    "path": "zig",
    "dur": 320,
    "tr": true,
    "imp": [
     "shatter",
     "spiral"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 1,
    "spin": -0.19,
    "sg": {
     "g": "chain",
     "sh": "circle",
     "k": 0.91,
     "dir": 1
    }
   }
  },
  {
   "id": "steel_x14",
   "name": "ミスリルブレイク",
   "type": "steel",
   "kind": "attack",
   "power": 130,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "blast",
   "selfStats": {
    "def": -1
   },
   "desc": "正面の相手に威力130の攻撃。使うと自分のぼうぎょが1段階下がる。",
   "fxs": {
    "car": "none",
    "pre": "none",
    "sh": "square",
    "ish": "gear",
    "c": [
     "#b7b7ce",
     "#fff27a",
     "#9aa6bd"
    ],
    "n": 4,
    "sz": 15,
    "path": "zig",
    "dur": 360,
    "tr": true,
    "imp": [
     "burst",
     "splash"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 2,
    "spin": 0.23,
    "sg": {
     "g": "swell",
     "sh": "square",
     "k": 1.1,
     "dir": -1
    }
   }
  },
  {
   "id": "steel_x15",
   "name": "くろがねボム",
   "type": "steel",
   "kind": "attack",
   "power": 140,
   "tier": 5,
   "target": "random",
   "missRisk": 0.8,
   "fx": "blast",
   "desc": "ランダムな相手に威力140の攻撃。",
   "fxs": {
    "car": "none",
    "pre": "stretch",
    "sh": "gear",
    "ish": "shard",
    "c": [
     "#6a7690",
     "#b7b7ce",
     "#dfe6f2"
    ],
    "n": 3,
    "sz": 15,
    "path": "line",
    "dur": 360,
    "tr": false,
    "imp": [
     "ring",
     "petals"
    ],
    "shk": 2,
    "fl": 1,
    "glow": false,
    "big": 2,
    "spin": 0.07,
    "sg": {
     "g": "storm",
     "sh": "circle",
     "k": 1.1,
     "dir": -1
    }
   }
  },
  {
   "id": "steel_x16",
   "name": "てつのミスト",
   "type": "steel",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "debuff",
   "target": "front",
   "stats": {
    "spd": -1
   },
   "fx": "debuff",
   "desc": "正面の相手のすばやさを1段階下げる。",
   "fxs": {
    "car": "down",
    "pre": "none",
    "sh": "shard",
    "ish": "gear",
    "c": [
     "#b7b7ce",
     "#9aa6bd",
     "#dfe6f2"
    ],
    "n": 4,
    "sz": 12,
    "path": "zig",
    "dur": 420,
    "tr": true,
    "imp": [
     "burst"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": 0.21,
    "sg": {
     "g": "fountain",
     "sh": "sparkle",
     "k": 0.93,
     "dir": -1
    }
   }
  },
  {
   "id": "steel_x17",
   "name": "はぐるまガード",
   "type": "steel",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "buff",
   "target": "allies",
   "stats": {
    "atk": 1,
    "def": 1,
    "spd": 1
   },
   "fx": "buff",
   "desc": "味方全員のこうげきを1段階・ぼうぎょを1段階・すばやさを1段階上げる。さらに自分のHPを10%回復する。",
   "healPct": 0.1,
   "fxs": {
    "car": "up",
    "pre": "none",
    "sh": "shard",
    "ish": "gear",
    "c": [
     "#fff27a",
     "#6a7690",
     "#dfe6f2"
    ],
    "n": 4,
    "sz": 12,
    "path": "line",
    "dur": 320,
    "tr": true,
    "imp": [
     "ring"
    ],
    "shk": 1,
    "fl": 0,
    "glow": false,
    "big": 0,
    "spin": -0.22,
    "sg": {
     "g": "halo",
     "sh": "square",
     "k": 0.75,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力10の攻撃。20%ですばやさを下げる。2〜4回連続で攻撃。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "proj",
    "pre": "none",
    "sh": "sparkle",
    "ish": "heart",
    "c": [
     "#ff5fa2",
     "#c9a8ff",
     "#ff8fc8"
    ],
    "n": 2,
    "sz": 9,
    "path": "arc",
    "dur": 360,
    "tr": true,
    "imp": [
     "stars"
    ],
    "shk": 0,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.21,
    "sg": {
     "g": "nova",
     "sh": "star",
     "k": 1.08,
     "dir": 1
    }
   }
  },
  {
   "id": "fairy_x02",
   "name": "にじいろタックル",
   "type": "fairy",
   "kind": "attack",
   "power": 15,
   "tier": 1,
   "target": "front",
   "missRisk": 0.0,
   "fx": "hit",
   "desc": "正面の相手に威力15の攻撃。20%でぼうぎょを下げる。",
   "targetDebuff": {
    "stat": "def",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "none",
    "pre": "none",
    "sh": "heart",
    "ish": "heart",
    "c": [
     "#ff5fa2",
     "#ffe36b",
     "#ff8fc8"
    ],
    "n": 2,
    "sz": 7,
    "path": "line",
    "dur": 240,
    "tr": true,
    "imp": [
     "ring"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.38,
    "sg": {
     "g": "ram",
     "sh": "circle",
     "k": 0.94,
     "dir": -1
    }
   }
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
   "desc": "正面の相手に威力35の攻撃。30%でぼうぎょを下げる。",
   "targetDebuff": {
    "stat": "def",
    "n": -1,
    "chance": 0.3
   },
   "fxs": {
    "car": "kick",
    "pre": "stretch",
    "sh": "heart",
    "ish": "heart",
    "c": [
     "#ff8fc8",
     "#ffe36b",
     "#c9a8ff"
    ],
    "n": 2,
    "sz": 8,
    "path": "wave",
    "dur": 320,
    "tr": false,
    "imp": [
     "spiral"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.17,
    "sg": {
     "g": "eyes",
     "sh": "square",
     "k": 1.04,
     "dir": -1
    }
   }
  },
  {
   "id": "fairy_x04",
   "name": "ハートアロー",
   "type": "fairy",
   "kind": "attack",
   "power": 40,
   "tier": 1,
   "target": "random",
   "missRisk": 0.0,
   "fx": "sparkle",
   "hits": [
    2,
    3
   ],
   "desc": "ランダムな相手に威力40の攻撃。クリティカルが出やすい。2〜3回連続で攻撃。",
   "crit": true,
   "fxs": {
    "car": "orbit",
    "pre": "shake",
    "sh": "sparkle",
    "ish": "sparkle",
    "c": [
     "#ff5fa2",
     "#ff8fc8",
     "#ffe36b"
    ],
    "n": 5,
    "sz": 7,
    "path": "wave",
    "dur": 240,
    "tr": true,
    "imp": [
     "sparks"
    ],
    "shk": 0,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.17,
    "sg": {
     "g": "rain",
     "sh": "circle",
     "k": 1.13,
     "dir": 1
    }
   }
  },
  {
   "id": "fairy_x05",
   "name": "ミルキースピン",
   "type": "fairy",
   "kind": "attack",
   "power": 15,
   "tier": 2,
   "target": "all",
   "missRisk": 0.1,
   "fx": "sparkle",
   "desc": "相手全体に威力15の攻撃。クリティカルが出やすい。",
   "crit": true,
   "fxs": {
    "car": "twinkle",
    "pre": "charge",
    "sh": "sparkle",
    "ish": "star",
    "c": [
     "#ff5fa2",
     "#c9a8ff",
     "#ffffff"
    ],
    "n": 4,
    "sz": 10,
    "path": "zig",
    "dur": 360,
    "tr": false,
    "imp": [
     "implode"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": -0.28,
    "sg": {
     "g": "rings",
     "sh": "circle",
     "k": 0.93,
     "dir": 1
    }
   }
  },
  {
   "id": "fairy_x06",
   "name": "こびとウェーブ",
   "type": "fairy",
   "kind": "attack",
   "power": 45,
   "tier": 2,
   "target": "all",
   "missRisk": 0.1,
   "fx": "sparkle",
   "desc": "相手全体に威力45の攻撃。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "rain",
    "pre": "glow",
    "sh": "heart",
    "ish": "sparkle",
    "c": [
     "#ffd6ec",
     "#ff5fa2",
     "#ff8fc8"
    ],
    "n": 4,
    "sz": 12,
    "path": "line",
    "dur": 420,
    "tr": false,
    "imp": [
     "burst"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.3,
    "sg": {
     "g": "bind",
     "sh": "circle",
     "k": 0.85,
     "dir": -1
    }
   }
  },
  {
   "id": "fairy_x07",
   "name": "ミルキースナイプ",
   "type": "fairy",
   "kind": "attack",
   "power": 35,
   "tier": 2,
   "target": "lowest",
   "missRisk": 0.1,
   "fx": "sparkle",
   "desc": "一番HPが少ない相手に威力35の攻撃。",
   "fxs": {
    "car": "orbit",
    "pre": "none",
    "sh": "sparkle",
    "ish": "heart",
    "c": [
     "#ff8fc8",
     "#ff5fa2",
     "#ffffff"
    ],
    "n": 5,
    "sz": 12,
    "path": "line",
    "dur": 420,
    "tr": true,
    "imp": [
     "spiral"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.15,
    "sg": {
     "g": "vortexIn",
     "sh": "circle",
     "k": 1.09,
     "dir": -1
    }
   }
  },
  {
   "id": "fairy_x08",
   "name": "にじいろドレイン",
   "type": "fairy",
   "kind": "attack",
   "power": 35,
   "tier": 2,
   "target": "front",
   "missRisk": 0.1,
   "fx": "drain",
   "drain": 0.5,
   "desc": "正面の相手に威力35の攻撃。与えたダメージの50%回復。",
   "fxs": {
    "car": "drain",
    "pre": "charge",
    "sh": "sparkle",
    "ish": "heart",
    "c": [
     "#c9a8ff",
     "#ff5fa2",
     "#ffd6ec"
    ],
    "n": 4,
    "sz": 11,
    "path": "arc",
    "dur": 280,
    "tr": true,
    "imp": [
     "shock"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.27,
    "sg": {
     "g": "bolts",
     "sh": "sparkle",
     "k": 0.95,
     "dir": 1
    }
   }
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
   "desc": "正面の相手に威力40＋出目×9の攻撃。",
   "fxs": {
    "car": "dice",
    "pre": "charge",
    "sh": "heart",
    "ish": "sparkle",
    "c": [
     "#ff8fc8",
     "#ffe36b",
     "#c9a8ff"
    ],
    "n": 2,
    "sz": 9,
    "path": "line",
    "dur": 420,
    "tr": true,
    "imp": [
     "cross",
     "shock"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.29,
    "sg": {
     "g": "cracks",
     "sh": "square",
     "k": 1.19,
     "dir": 1
    }
   }
  },
  {
   "id": "fairy_x10",
   "name": "ようせいボム",
   "type": "fairy",
   "kind": "attack",
   "power": 85,
   "tier": 3,
   "target": "random",
   "missRisk": 0.3,
   "fx": "blast",
   "desc": "ランダムな相手に威力85の攻撃。",
   "fxs": {
    "car": "proj",
    "pre": "jump",
    "sh": "heart",
    "ish": "sparkle",
    "c": [
     "#ff8fc8",
     "#ffe36b",
     "#ffffff"
    ],
    "n": 2,
    "sz": 10,
    "path": "loop",
    "dur": 360,
    "tr": true,
    "imp": [
     "spiral",
     "implode"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.21,
    "sg": {
     "g": "crescents",
     "sh": "star",
     "k": 0.83,
     "dir": 1
    }
   }
  },
  {
   "id": "fairy_x11",
   "name": "ようせいクラッシュ",
   "type": "fairy",
   "kind": "attack",
   "power": 90,
   "tier": 3,
   "target": "front",
   "missRisk": 0.3,
   "fx": "blast",
   "statusBoost": true,
   "desc": "正面の相手に威力90の攻撃。相手が状態異常だと威力2倍。",
   "fxs": {
    "car": "pillar",
    "pre": "glow",
    "sh": "star",
    "ish": "heart",
    "c": [
     "#c9a8ff",
     "#ffe36b",
     "#ff5fa2"
    ],
    "n": 2,
    "sz": 10,
    "path": "arc",
    "dur": 320,
    "tr": true,
    "imp": [
     "spiral",
     "shock"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": -0.26,
    "sg": {
     "g": "wave",
     "sh": "square",
     "k": 1.09,
     "dir": 1
    }
   }
  },
  {
   "id": "fairy_x12",
   "name": "ようせいスラッシュ",
   "type": "fairy",
   "kind": "attack",
   "power": 100,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "slash",
   "crit": true,
   "desc": "正面の相手に威力100の攻撃。クリティカルが出やすい。20%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.2
   },
   "fxs": {
    "car": "slashes",
    "pre": "none",
    "sh": "sparkle",
    "ish": "star",
    "c": [
     "#ffe36b",
     "#c9a8ff",
     "#ffffff"
    ],
    "n": 5,
    "sz": 14,
    "path": "arc",
    "dur": 320,
    "tr": true,
    "imp": [
     "spiral",
     "splash"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": -0.26,
    "sg": {
     "g": "swell",
     "sh": "heart",
     "k": 1.24,
     "dir": -1
    }
   }
  },
  {
   "id": "fairy_x13",
   "name": "こびとファング",
   "type": "fairy",
   "kind": "attack",
   "power": 90,
   "tier": 4,
   "target": "front",
   "missRisk": 0.55,
   "fx": "bite",
   "desc": "正面の相手に威力90の攻撃。10%ですばやさを下げる。",
   "targetDebuff": {
    "stat": "spd",
    "n": -1,
    "chance": 0.1
   },
   "fxs": {
    "car": "bite",
    "pre": "charge",
    "sh": "sparkle",
    "ish": "sparkle",
    "c": [
     "#ffffff",
     "#ff8fc8",
     "#ffe36b"
    ],
    "n": 4,
    "sz": 11,
    "path": "arc",
    "dur": 360,
    "tr": true,
    "imp": [
     "stars",
     "explode"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 1,
    "spin": 0.14,
    "sg": {
     "g": "spikes",
     "sh": "square",
     "k": 1.11,
     "dir": 1
    }
   }
  },
  {
   "id": "fairy_x14",
   "name": "ほしぞらブレイク",
   "type": "fairy",
   "kind": "attack",
   "power": 150,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "blast",
   "selfStats": {
    "def": -1
   },
   "desc": "正面の相手に威力150の攻撃。使うと自分のぼうぎょが1段階下がる。",
   "fxs": {
    "car": "proj",
    "pre": "none",
    "sh": "star",
    "ish": "star",
    "c": [
     "#ffffff",
     "#ff5fa2",
     "#c9a8ff"
    ],
    "n": 3,
    "sz": 11,
    "path": "loop",
    "dur": 240,
    "tr": false,
    "imp": [
     "sparks",
     "explode"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 2,
    "spin": -0.2,
    "sg": {
     "g": "vortexOut",
     "sh": "heart",
     "k": 1.02,
     "dir": 1
    }
   }
  },
  {
   "id": "fairy_x15",
   "name": "にじいろインパクト",
   "type": "fairy",
   "kind": "attack",
   "power": 130,
   "tier": 5,
   "target": "front",
   "missRisk": 0.8,
   "fx": "blast",
   "recoil": 0.33,
   "desc": "正面の相手に威力130の攻撃。与えたダメージの33%を受ける。",
   "fxs": {
    "car": "pillar",
    "pre": "stretch",
    "sh": "sparkle",
    "ish": "sparkle",
    "c": [
     "#ffd6ec",
     "#ffffff",
     "#ff5fa2"
    ],
    "n": 4,
    "sz": 13,
    "path": "wave",
    "dur": 320,
    "tr": false,
    "imp": [
     "stars",
     "cross"
    ],
    "shk": 2,
    "fl": 1,
    "glow": true,
    "big": 2,
    "spin": -0.2,
    "sg": {
     "g": "chain",
     "sh": "star",
     "k": 1.28,
     "dir": -1
    }
   }
  },
  {
   "id": "fairy_x16",
   "name": "こびとケア",
   "type": "fairy",
   "power": 0,
   "tier": 2,
   "missRisk": 0.1,
   "kind": "heal",
   "target": "lowestAlly",
   "pct": 0.6,
   "fx": "heal",
   "desc": "いちばんHPが少ない味方のHPを60%回復する。",
   "fxs": {
    "car": "up",
    "pre": "glow",
    "sh": "sparkle",
    "ish": "sparkle",
    "c": [
     "#ffd6ec",
     "#ff8fc8",
     "#ff5fa2"
    ],
    "n": 3,
    "sz": 9,
    "path": "loop",
    "dur": 420,
    "tr": true,
    "imp": [
     "explode"
    ],
    "shk": 1,
    "fl": 0,
    "glow": true,
    "big": 0,
    "spin": 0.08,
    "sg": {
     "g": "halo",
     "sh": "heart",
     "k": 0.83,
     "dir": 1
    }
   }
  },
  {
   "id": "fairy_x17",
   "name": "ほしのヒール",
   "type": "fairy",
   "power": 0,
   "tier": 3,
   "missRisk": 0.3,
   "kind": "heal",
   "target": "self",
   "pct": 0.25,
   "fx": "heal",
   "desc": "自分のHPを25%回復する。",
   "fxs": {
    "car": "up",
    "pre": "glow",
    "sh": "star",
    "ish": "heart",
    "c": [
     "#c9a8ff",
     "#ffd6ec",
     "#ff5fa2"
    ],
    "n": 2,
    "sz": 13,
    "path": "loop",
    "dur": 420,
    "tr": true,
    "imp": [
     "splash",
     "spiral"
    ],
    "shk": 1,
    "fl": 1,
    "glow": true,
    "big": 0,
    "spin": 0.24,
    "sg": {
     "g": "fountain",
     "sh": "circle",
     "k": 1.15,
     "dir": -1
    }
   }
  }
 ],
 "monsters": [
  {
   "id": "m001",
   "no": 1,
   "name": "モエコロ",
   "types": [
    "fire"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 58,
    "atk": 75,
    "def": 77,
    "spd": 65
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
    "normal_03",
    "normal_06",
    "normal_01",
    "poison_01",
    "poison_03",
    "bug_08",
    "bug_02",
    "rock_05",
    "rock_07",
    "fire_x16",
    "fire_x02",
    "fire_x04",
    "fire_x03",
    "fire_x11",
    "fire_x14",
    "ice_x07",
    "ice_x16"
   ],
   "desc": "かざんのふもとに すむ。おこると からだが まっかに もえあがる。",
   "sprite": {
    "seed": 1938672330,
    "plan": "quad",
    "size": 2,
    "image": "img/mon/001.webp?v=4",
    "back": "img/mon/001_b.webp?v=4",
    "shiny": "img/mon/001_s.webp?v=4",
    "shinyBack": "img/mon/001_sb.webp?v=4"
   },
   "expYield": 28
  },
  {
   "id": "m002",
   "no": 2,
   "name": "ミズプク",
   "types": [
    "water"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 82,
    "atk": 82,
    "def": 95,
    "spd": 68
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
    "normal_10",
    "normal_06",
    "normal_05",
    "fire_05",
    "fire_03",
    "ghost_08",
    "ghost_02",
    "steel_04",
    "steel_01",
    "water_x06",
    "water_x02",
    "water_x15",
    "water_x12",
    "water_x09",
    "water_x16",
    "water_x04",
    "water_x07",
    "fire_x11",
    "fire_x03"
   ],
   "desc": "いずみの底に すむ。みずを はじく つやつやの ひふ。",
   "sprite": {
    "seed": 2056785069,
    "plan": "serpent",
    "size": 2,
    "image": "img/mon/002.webp?v=4",
    "back": "img/mon/002_b.webp?v=4",
    "shiny": "img/mon/002_s.webp?v=4",
    "shinyBack": "img/mon/002_sb.webp?v=4"
   },
   "expYield": 33
  },
  {
   "id": "m003",
   "no": 3,
   "name": "ハナモグ",
   "types": [
    "grass"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 68,
    "atk": 74,
    "def": 67,
    "spd": 79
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
    "normal_03",
    "normal_04",
    "normal_05",
    "psychic_04",
    "psychic_08",
    "rock_02",
    "rock_05",
    "grass_x15",
    "grass_x16",
    "grass_x17",
    "grass_x12",
    "grass_x01",
    "grass_x05",
    "grass_x09",
    "grass_x02",
    "fire_x13",
    "fire_x12"
   ],
   "desc": "たんぼのあぜに すむ。つちの なかで ふゆを こす。",
   "sprite": {
    "seed": 1335504871,
    "plan": "quad",
    "size": 2,
    "image": "img/mon/003.webp?v=4",
    "back": "img/mon/003_b.webp?v=4",
    "shiny": "img/mon/003_s.webp?v=4",
    "shinyBack": "img/mon/003_sb.webp?v=4"
   },
   "expYield": 29
  },
  {
   "id": "m004",
   "no": 4,
   "name": "ピカツノ",
   "types": [
    "electric"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 84,
    "atk": 75,
    "def": 70,
    "spd": 84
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
    "normal_02",
    "normal_06",
    "normal_05",
    "rock_03",
    "rock_04",
    "water_05",
    "water_01",
    "electric_x15",
    "electric_x08",
    "electric_x10",
    "electric_x02",
    "electric_x14",
    "electric_x12",
    "electric_x07",
    "fighting_x02",
    "fighting_x01"
   ],
   "desc": "でんせんの上に すむ。ほおぶくろに でんきを ためる。",
   "sprite": {
    "seed": 274170869,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/004.webp?v=4",
    "back": "img/mon/004_b.webp?v=4",
    "shiny": "img/mon/004_s.webp?v=4",
    "shinyBack": "img/mon/004_sb.webp?v=4"
   },
   "expYield": 31
  },
  {
   "id": "m005",
   "no": 5,
   "name": "ユキマリ",
   "types": [
    "ice"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 65,
    "atk": 66,
    "def": 76,
    "spd": 69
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
    "normal_02",
    "normal_03",
    "normal_05",
    "electric_01",
    "electric_07",
    "flying_02",
    "flying_04",
    "ice_x10",
    "ice_x09",
    "ice_x12",
    "ice_x07",
    "ice_x08",
    "ice_x13",
    "ice_x15",
    "ice_x01",
    "grass_x06",
    "grass_x01"
   ],
   "desc": "ひょうがの裂け目に すむ。からだの けっしょうは とけない。",
   "sprite": {
    "seed": 525436909,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/005.webp?v=4",
    "back": "img/mon/005_b.webp?v=4",
    "shiny": "img/mon/005_s.webp?v=4",
    "shinyBack": "img/mon/005_sb.webp?v=4"
   },
   "expYield": 28
  },
  {
   "id": "m006",
   "no": 6,
   "name": "コブシバ",
   "types": [
    "fighting"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 78,
    "atk": 110,
    "def": 79,
    "spd": 64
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
    "normal_06",
    "normal_10",
    "poison_01",
    "poison_07",
    "electric_03",
    "electric_01",
    "fighting_x05",
    "fighting_x06",
    "fighting_x15",
    "fighting_x13",
    "fighting_x10",
    "fairy_x08",
    "fairy_x04"
   ],
   "desc": "ふるい修行場に すむ。しゅぎょうの ために たびを する。",
   "sprite": {
    "seed": 161222578,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/006.webp?v=4",
    "back": "img/mon/006_b.webp?v=4",
    "shiny": "img/mon/006_s.webp?v=4",
    "shinyBack": "img/mon/006_sb.webp?v=4"
   },
   "expYield": 33
  },
  {
   "id": "m007",
   "no": 7,
   "name": "ドクシメ",
   "types": [
    "poison"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 55,
    "atk": 72,
    "def": 80,
    "spd": 76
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
    "normal_01",
    "normal_08",
    "normal_02",
    "flying_04",
    "flying_03",
    "electric_08",
    "electric_02",
    "dragon_05",
    "dragon_03",
    "poison_x13",
    "poison_x03",
    "poison_x06",
    "poison_x04",
    "poison_x17",
    "steel_x11",
    "steel_x04"
   ],
   "desc": "くらい下水道に すむ。どくガスで みを まもる。",
   "sprite": {
    "seed": 1052779276,
    "plan": "bug",
    "size": 2,
    "image": "img/mon/007.webp?v=4",
    "back": "img/mon/007_b.webp?v=4",
    "shiny": "img/mon/007_s.webp?v=4",
    "shinyBack": "img/mon/007_sb.webp?v=4"
   },
   "expYield": 28
  },
  {
   "id": "m008",
   "no": 8,
   "name": "ツチダン",
   "types": [
    "ground"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 63,
    "atk": 71,
    "def": 87,
    "spd": 61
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
    "normal_10",
    "normal_05",
    "normal_06",
    "ghost_02",
    "ghost_03",
    "poison_07",
    "poison_03",
    "ground_x03",
    "ground_x11",
    "ground_x01",
    "ground_x05",
    "ground_x17",
    "dragon_x04",
    "dragon_x07"
   ],
   "desc": "あなぐらに すむ。じめんに もぐって ねむる。",
   "sprite": {
    "seed": 759766571,
    "plan": "quad",
    "size": 2,
    "image": "img/mon/008.webp?v=4",
    "back": "img/mon/008_b.webp?v=4",
    "shiny": "img/mon/008_s.webp?v=4",
    "shinyBack": "img/mon/008_sb.webp?v=4"
   },
   "expYield": 28
  },
  {
   "id": "m009",
   "no": 9,
   "name": "カザヒレ",
   "types": [
    "flying"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 63,
    "atk": 66,
    "def": 44,
    "spd": 82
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
    "normal_09",
    "normal_10",
    "psychic_08",
    "psychic_05",
    "poison_06",
    "poison_07",
    "ground_04",
    "ground_07",
    "flying_x10",
    "flying_x04",
    "flying_x06",
    "flying_x12",
    "flying_x08",
    "flying_x02",
    "flying_x11",
    "psychic_x13",
    "psychic_x03"
   ],
   "desc": "ひろい草原の上空に すむ。わたりの きせつに なると むれを つくる。",
   "sprite": {
    "seed": 131965870,
    "plan": "bird",
    "size": 2,
    "image": "img/mon/009.webp?v=4",
    "back": "img/mon/009_b.webp?v=4",
    "shiny": "img/mon/009_s.webp?v=4",
    "shinyBack": "img/mon/009_sb.webp?v=4"
   },
   "expYield": 26
  },
  {
   "id": "m010",
   "no": 10,
   "name": "ネムリス",
   "types": [
    "psychic"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 77,
    "atk": 89,
    "def": 73,
    "spd": 85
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
    "normal_10",
    "normal_02",
    "normal_05",
    "dark_03",
    "dark_05",
    "ground_07",
    "ground_04",
    "psychic_x17",
    "psychic_x13",
    "psychic_x14",
    "psychic_x03",
    "psychic_x01",
    "psychic_x12",
    "psychic_x07",
    "water_x07",
    "water_x12"
   ],
   "desc": "ふるい図書館に すむ。ひとの ゆめに はいりこむ。",
   "sprite": {
    "seed": 1516939488,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/010.webp?v=4",
    "back": "img/mon/010_b.webp?v=4",
    "shiny": "img/mon/010_s.webp?v=4",
    "shinyBack": "img/mon/010_sb.webp?v=4"
   },
   "expYield": 32
  },
  {
   "id": "m011",
   "no": 11,
   "name": "マユイト",
   "types": [
    "bug"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 67,
    "atk": 72,
    "def": 68,
    "spd": 85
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
    "normal_08",
    "normal_09",
    "normal_04",
    "psychic_02",
    "psychic_03",
    "dark_05",
    "dark_03",
    "bug_x14",
    "bug_x07",
    "bug_x10",
    "bug_x15",
    "bug_x04",
    "bug_x05",
    "bug_x01",
    "bug_x03",
    "normal_x01",
    "normal_x13"
   ],
   "desc": "はなばたけに すむ。ちいさな はねで すばやく とぶ。",
   "sprite": {
    "seed": 2142707719,
    "plan": "bug",
    "size": 2,
    "image": "img/mon/011.webp?v=4",
    "back": "img/mon/011_b.webp?v=4",
    "shiny": "img/mon/011_s.webp?v=4",
    "shinyBack": "img/mon/011_sb.webp?v=4"
   },
   "expYield": 29
  },
  {
   "id": "m012",
   "no": 12,
   "name": "イワヤギ",
   "types": [
    "rock"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 63,
    "atk": 59,
    "def": 79,
    "spd": 45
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
    "normal_08",
    "normal_03",
    "normal_01",
    "psychic_03",
    "psychic_02",
    "dragon_04",
    "dragon_01",
    "rock_x14",
    "rock_x12",
    "rock_x04",
    "rock_x10",
    "rock_x09",
    "rock_x15",
    "rock_x05",
    "rock_x06",
    "poison_x06",
    "poison_x05"
   ],
   "desc": "いわやまに すむ。なんぜんねんも ねむっていた。",
   "sprite": {
    "seed": 764296002,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/012.webp?v=4",
    "back": "img/mon/012_b.webp?v=4",
    "shiny": "img/mon/012_s.webp?v=4",
    "shinyBack": "img/mon/012_sb.webp?v=4"
   },
   "expYield": 25
  },
  {
   "id": "m013",
   "no": 13,
   "name": "ヨルクラ",
   "types": [
    "ghost"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 71,
    "atk": 91,
    "def": 69,
    "spd": 85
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
    "normal_01",
    "normal_02",
    "normal_10",
    "water_02",
    "water_03",
    "ghost_x05",
    "ghost_x04",
    "ghost_x13",
    "ghost_x06",
    "ghost_x09",
    "ghost_x17",
    "ghost_x03",
    "ghost_x07",
    "fire_x06",
    "fire_x17"
   ],
   "desc": "きりの深い森に すむ。ふしぎな わらいごえが きこえる。",
   "sprite": {
    "seed": 1294380988,
    "plan": "floaty",
    "size": 2,
    "image": "img/mon/013.webp?v=4",
    "back": "img/mon/013_b.webp?v=4",
    "shiny": "img/mon/013_s.webp?v=4",
    "shinyBack": "img/mon/013_sb.webp?v=4"
   },
   "expYield": 32
  },
  {
   "id": "m014",
   "no": 14,
   "name": "リュウメ",
   "types": [
    "dragon"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 70,
    "atk": 85,
    "def": 68,
    "spd": 68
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
    "normal_10",
    "normal_02",
    "bug_05",
    "bug_02",
    "ice_05",
    "ice_02",
    "dragon_x13",
    "dragon_x02",
    "dragon_x01",
    "dragon_x06",
    "dragon_x14",
    "dragon_x09",
    "dragon_x11",
    "poison_x06",
    "poison_x01"
   ],
   "desc": "いにしえの遺跡に すむ。しんわに うたわれる りゅうの すえ。",
   "sprite": {
    "seed": 290460627,
    "plan": "quad",
    "size": 2,
    "image": "img/mon/014.webp?v=4",
    "back": "img/mon/014_b.webp?v=4",
    "shiny": "img/mon/014_s.webp?v=4",
    "shinyBack": "img/mon/014_sb.webp?v=4"
   },
   "expYield": 29
  },
  {
   "id": "m015",
   "no": 15,
   "name": "クロテン",
   "types": [
    "dark"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 64,
    "atk": 63,
    "def": 61,
    "spd": 74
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
    "normal_01",
    "normal_04",
    "bug_03",
    "bug_05",
    "flying_04",
    "flying_07",
    "dragon_04",
    "dragon_05",
    "dark_x16",
    "dark_x10",
    "dark_x12",
    "dark_x06",
    "dark_x13",
    "grass_x08",
    "grass_x17"
   ],
   "desc": "つきのない夜道に すむ。ずるがしこく わなを しかける。",
   "sprite": {
    "seed": 573736973,
    "plan": "bird",
    "size": 2,
    "image": "img/mon/015.webp?v=4",
    "back": "img/mon/015_b.webp?v=4",
    "shiny": "img/mon/015_s.webp?v=4",
    "shinyBack": "img/mon/015_sb.webp?v=4"
   },
   "expYield": 26
  },
  {
   "id": "m016",
   "no": 16,
   "name": "ハガネズ",
   "types": [
    "steel"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 85,
    "atk": 94,
    "def": 102,
    "spd": 54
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
    "normal_03",
    "normal_01",
    "normal_04",
    "bug_07",
    "bug_03",
    "grass_03",
    "grass_05",
    "steel_x14",
    "steel_x04",
    "steel_x11",
    "steel_x09",
    "steel_x16",
    "steel_x07",
    "steel_x10",
    "dragon_x09",
    "dragon_x10"
   ],
   "desc": "ジャンクヤードに すむ。じしゃくに すいよせられる。",
   "sprite": {
    "seed": 1639115842,
    "plan": "floaty",
    "size": 2,
    "image": "img/mon/016.webp?v=4",
    "back": "img/mon/016_b.webp?v=4",
    "shiny": "img/mon/016_s.webp?v=4",
    "shinyBack": "img/mon/016_sb.webp?v=4"
   },
   "expYield": 34
  },
  {
   "id": "m017",
   "no": 17,
   "name": "リボニャ",
   "types": [
    "fairy"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 83,
    "atk": 58,
    "def": 86,
    "spd": 60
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
    "normal_06",
    "normal_10",
    "normal_09",
    "grass_08",
    "grass_09",
    "dragon_05",
    "dragon_04",
    "fairy_x13",
    "fairy_x01",
    "fairy_x15",
    "fairy_x03",
    "fairy_x09",
    "fire_x04",
    "fire_x03"
   ],
   "desc": "にじのふもとに すむ。あまい かおりで ひとを いやす。",
   "sprite": {
    "seed": 1077120181,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/017.webp?v=4",
    "back": "img/mon/017_b.webp?v=4",
    "shiny": "img/mon/017_s.webp?v=4",
    "shinyBack": "img/mon/017_sb.webp?v=4"
   },
   "expYield": 29
  },
  {
   "id": "m018",
   "no": 18,
   "name": "マルバク",
   "types": [
    "normal"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 87,
    "atk": 66,
    "def": 52,
    "spd": 66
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
    "seed": 1081375137,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/018.webp?v=4",
    "back": "img/mon/018_b.webp?v=4",
    "shiny": "img/mon/018_s.webp?v=4",
    "shinyBack": "img/mon/018_sb.webp?v=4"
   },
   "expYield": 27
  },
  {
   "id": "m019",
   "no": 19,
   "name": "ヒバトビ",
   "types": [
    "fire"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 76,
    "atk": 106,
    "def": 75,
    "spd": 73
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
    "normal_09",
    "normal_08",
    "dark_04",
    "dark_02",
    "fighting_04",
    "fighting_02",
    "fire_x13",
    "fire_x07",
    "fire_x01",
    "fire_x04",
    "fire_x17",
    "water_x09",
    "water_x02"
   ],
   "desc": "かざんのふもとに すむ。おこると からだが まっかに もえあがる。",
   "sprite": {
    "seed": 1470235995,
    "plan": "quad",
    "size": 2,
    "image": "img/mon/019.webp?v=4",
    "back": "img/mon/019_b.webp?v=4",
    "shiny": "img/mon/019_s.webp?v=4",
    "shinyBack": "img/mon/019_sb.webp?v=4"
   },
   "expYield": 33
  },
  {
   "id": "m020",
   "no": 20,
   "name": "ウミホタ",
   "types": [
    "water"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 76,
    "atk": 94,
    "def": 86,
    "spd": 69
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
    "normal_08",
    "normal_02",
    "normal_05",
    "poison_04",
    "poison_07",
    "dragon_01",
    "dragon_07",
    "water_x08",
    "water_x03",
    "water_x06",
    "water_x01",
    "water_x05",
    "water_x16",
    "water_x15",
    "ice_x10",
    "ice_x04"
   ],
   "desc": "うみべに すむ。ひとばんで みずうみを ひとまわり およぐ。",
   "sprite": {
    "seed": 1012738068,
    "plan": "fish",
    "size": 2,
    "image": "img/mon/020.webp?v=4",
    "back": "img/mon/020_b.webp?v=4",
    "shiny": "img/mon/020_s.webp?v=4",
    "shinyBack": "img/mon/020_sb.webp?v=4"
   },
   "expYield": 32
  },
  {
   "id": "m021",
   "no": 21,
   "name": "コケシカ",
   "types": [
    "grass"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 59,
    "atk": 65,
    "def": 65,
    "spd": 64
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
    "normal_06",
    "normal_02",
    "normal_03",
    "flying_04",
    "flying_01",
    "rock_02",
    "rock_05",
    "grass_x06",
    "grass_x09",
    "grass_x16",
    "grass_x02",
    "grass_x01",
    "grass_x15",
    "grass_x11",
    "grass_x05",
    "poison_x16",
    "poison_x04"
   ],
   "desc": "ふかい森に すむ。つちの なかで ふゆを こす。",
   "sprite": {
    "seed": 1779711998,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/021.webp?v=4",
    "back": "img/mon/021_b.webp?v=4",
    "shiny": "img/mon/021_s.webp?v=4",
    "shinyBack": "img/mon/021_sb.webp?v=4"
   },
   "expYield": 25
  },
  {
   "id": "m022",
   "no": 22,
   "name": "ライウオ",
   "types": [
    "electric"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 68,
    "atk": 62,
    "def": 63,
    "spd": 90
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
    "normal_05",
    "normal_02",
    "steel_04",
    "steel_03",
    "ground_01",
    "ground_04",
    "electric_x13",
    "electric_x04",
    "electric_x12",
    "electric_x16",
    "electric_x11",
    "electric_x07",
    "electric_x03",
    "grass_x11",
    "grass_x05"
   ],
   "desc": "はつでんしょに すむ。ほおぶくろに でんきを ためる。",
   "sprite": {
    "seed": 1840259319,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/022.webp?v=4",
    "back": "img/mon/022_b.webp?v=4",
    "shiny": "img/mon/022_s.webp?v=4",
    "shinyBack": "img/mon/022_sb.webp?v=4"
   },
   "expYield": 28
  },
  {
   "id": "m023",
   "no": 23,
   "name": "シモガメ",
   "types": [
    "ice"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 68,
    "atk": 51,
    "def": 68,
    "spd": 60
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
    "normal_10",
    "normal_09",
    "electric_01",
    "electric_04",
    "dark_02",
    "dark_05",
    "ice_x04",
    "ice_x03",
    "ice_x01",
    "ice_x09",
    "ice_x05",
    "ice_x13",
    "ice_x06",
    "dragon_x10",
    "dragon_x11"
   ],
   "desc": "ひょうがの裂け目に すむ。いきを はくと あたりが こおりつく。",
   "sprite": {
    "seed": 355238603,
    "plan": "quad",
    "size": 2,
    "image": "img/mon/023.webp?v=4",
    "back": "img/mon/023_b.webp?v=4",
    "shiny": "img/mon/023_s.webp?v=4",
    "shinyBack": "img/mon/023_sb.webp?v=4"
   },
   "expYield": 25
  },
  {
   "id": "m024",
   "no": 24,
   "name": "ケリトリ",
   "types": [
    "fighting"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 73,
    "atk": 102,
    "def": 60,
    "spd": 77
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
    "normal_04",
    "normal_05",
    "normal_03",
    "electric_08",
    "electric_05",
    "flying_07",
    "flying_05",
    "steel_03",
    "steel_05",
    "fighting_x03",
    "fighting_x09",
    "fighting_x08",
    "fighting_x13",
    "fighting_x06",
    "ghost_x01",
    "ghost_x07"
   ],
   "desc": "たきつぼに すむ。まいにち 1000かい せいけんづきを する。",
   "sprite": {
    "seed": 1841640438,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/024.webp?v=4",
    "back": "img/mon/024_b.webp?v=4",
    "shiny": "img/mon/024_s.webp?v=4",
    "shinyBack": "img/mon/024_sb.webp?v=4"
   },
   "expYield": 31
  },
  {
   "id": "m025",
   "no": 25,
   "name": "ヌメリン",
   "types": [
    "poison"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 70,
    "atk": 64,
    "def": 63,
    "spd": 63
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
    "normal_06",
    "normal_03",
    "normal_10",
    "bug_04",
    "bug_01",
    "fighting_08",
    "fighting_01",
    "water_02",
    "water_07",
    "poison_x12",
    "poison_x11",
    "poison_x13",
    "poison_x01",
    "poison_x04",
    "flying_x09",
    "flying_x12"
   ],
   "desc": "ぬまちに すむ。どくガスで みを まもる。",
   "sprite": {
    "seed": 1992028486,
    "plan": "serpent",
    "size": 2,
    "image": "img/mon/025.webp?v=4",
    "back": "img/mon/025_b.webp?v=4",
    "shiny": "img/mon/025_s.webp?v=4",
    "shinyBack": "img/mon/025_sb.webp?v=4"
   },
   "expYield": 26
  },
  {
   "id": "m026",
   "no": 26,
   "name": "スナミミ",
   "types": [
    "ground"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 74,
    "atk": 60,
    "def": 76,
    "spd": 49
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
    "normal_08",
    "normal_10",
    "normal_06",
    "fairy_07",
    "fairy_04",
    "grass_06",
    "grass_04",
    "dragon_07",
    "dragon_04",
    "ground_x16",
    "ground_x09",
    "ground_x01",
    "ground_x06",
    "ground_x13",
    "ground_x02",
    "normal_x12",
    "normal_x16"
   ],
   "desc": "あなぐらに すむ。じしんを よちできる という。",
   "sprite": {
    "seed": 260596013,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/026.webp?v=4",
    "back": "img/mon/026_b.webp?v=4",
    "shiny": "img/mon/026_s.webp?v=4",
    "shinyBack": "img/mon/026_sb.webp?v=4"
   },
   "expYield": 26
  },
  {
   "id": "m027",
   "no": 27,
   "name": "ハヤカゼ",
   "types": [
    "flying"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 63,
    "atk": 80,
    "def": 61,
    "spd": 73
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
    "normal_02",
    "normal_10",
    "normal_05",
    "psychic_05",
    "psychic_08",
    "electric_03",
    "electric_05",
    "water_01",
    "water_07",
    "flying_x10",
    "flying_x15",
    "flying_x08",
    "flying_x05",
    "flying_x16",
    "flying_x17",
    "fighting_x08",
    "fighting_x16"
   ],
   "desc": "がけの巣に すむ。わたりの きせつに なると むれを つくる。",
   "sprite": {
    "seed": 952375409,
    "plan": "bird",
    "size": 2,
    "image": "img/mon/027.webp?v=4",
    "back": "img/mon/027_b.webp?v=4",
    "shiny": "img/mon/027_s.webp?v=4",
    "shinyBack": "img/mon/027_sb.webp?v=4"
   },
   "expYield": 28
  },
  {
   "id": "m028",
   "no": 28,
   "name": "ホシメダ",
   "types": [
    "psychic"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 67,
    "atk": 92,
    "def": 81,
    "spd": 92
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
    "normal_08",
    "normal_09",
    "normal_06",
    "fairy_07",
    "fairy_03",
    "fighting_08",
    "fighting_04",
    "psychic_x15",
    "psychic_x05",
    "psychic_x16",
    "psychic_x10",
    "psychic_x04",
    "bug_x08",
    "bug_x17"
   ],
   "desc": "ふるい図書館に すむ。ねんりきで ものを うかせる。",
   "sprite": {
    "seed": 1746460507,
    "plan": "floaty",
    "size": 2,
    "image": "img/mon/028.webp?v=4",
    "back": "img/mon/028_b.webp?v=4",
    "shiny": "img/mon/028_s.webp?v=4",
    "shinyBack": "img/mon/028_sb.webp?v=4"
   },
   "expYield": 33
  },
  {
   "id": "m029",
   "no": 29,
   "name": "クワノコ",
   "types": [
    "bug"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 68,
    "atk": 58,
    "def": 71,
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
    "normal_09",
    "normal_01",
    "normal_03",
    "electric_03",
    "electric_02",
    "dragon_01",
    "dragon_02",
    "grass_03",
    "grass_06",
    "bug_x10",
    "bug_x02",
    "bug_x09",
    "bug_x14",
    "bug_x17",
    "bug_x05",
    "bug_x16",
    "fighting_x01",
    "fighting_x17"
   ],
   "desc": "もりの奥に すむ。なんども だっぴを くりかえす。",
   "sprite": {
    "seed": 167650307,
    "plan": "bug",
    "size": 2,
    "image": "img/mon/029.webp?v=4",
    "back": "img/mon/029_b.webp?v=4",
    "shiny": "img/mon/029_s.webp?v=4",
    "shinyBack": "img/mon/029_sb.webp?v=4"
   },
   "expYield": 27
  },
  {
   "id": "m030",
   "no": 30,
   "name": "ガンセキン",
   "types": [
    "rock"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 72,
    "atk": 73,
    "def": 104,
    "spd": 62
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
    "normal_10",
    "normal_06",
    "normal_01",
    "ghost_01",
    "ghost_02",
    "steel_05",
    "steel_01",
    "fairy_04",
    "fairy_06",
    "rock_x12",
    "rock_x06",
    "rock_x14",
    "rock_x10",
    "rock_x16",
    "rock_x03",
    "dark_x05",
    "dark_x03"
   ],
   "desc": "どうくつに すむ。なんぜんねんも ねむっていた。",
   "sprite": {
    "seed": 856453127,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/030.webp?v=4",
    "back": "img/mon/030_b.webp?v=4",
    "shiny": "img/mon/030_s.webp?v=4",
    "shinyBack": "img/mon/030_sb.webp?v=4"
   },
   "expYield": 31
  },
  {
   "id": "m031",
   "no": 31,
   "name": "カゲロウム",
   "types": [
    "ghost"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 60,
    "atk": 57,
    "def": 67,
    "spd": 61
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
    "normal_05",
    "normal_01",
    "rock_01",
    "rock_05",
    "ghost_x07",
    "ghost_x03",
    "ghost_x16",
    "ghost_x04",
    "ghost_x09",
    "ghost_x08",
    "dark_x10",
    "dark_x02"
   ],
   "desc": "ぼちに すむ。うしろに たっていても きづかない。",
   "sprite": {
    "seed": 1134455525,
    "plan": "floaty",
    "size": 2,
    "image": "img/mon/031.webp?v=4",
    "back": "img/mon/031_b.webp?v=4",
    "shiny": "img/mon/031_s.webp?v=4",
    "shinyBack": "img/mon/031_sb.webp?v=4"
   },
   "expYield": 24
  },
  {
   "id": "m032",
   "no": 32,
   "name": "タツマキコ",
   "types": [
    "dragon"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 72,
    "atk": 94,
    "def": 66,
    "spd": 78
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
    "normal_08",
    "normal_09",
    "psychic_08",
    "psychic_05",
    "dragon_x04",
    "dragon_x13",
    "dragon_x17",
    "dragon_x12",
    "dragon_x16",
    "dragon_x02",
    "dragon_x05",
    "dark_x16",
    "dark_x01"
   ],
   "desc": "しんぴの湖に すむ。くもを つきやぶって とぶ。",
   "sprite": {
    "seed": 2126484601,
    "plan": "serpent",
    "size": 2,
    "image": "img/mon/032.webp?v=4",
    "back": "img/mon/032_b.webp?v=4",
    "shiny": "img/mon/032_s.webp?v=4",
    "shinyBack": "img/mon/032_sb.webp?v=4"
   },
   "expYield": 31
  },
  {
   "id": "m033",
   "no": 33,
   "name": "ヤミフク",
   "types": [
    "dark"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 61,
    "atk": 72,
    "def": 59,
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
    "normal_03",
    "normal_10",
    "normal_01",
    "dragon_04",
    "dragon_02",
    "ghost_07",
    "ghost_04",
    "dark_x02",
    "dark_x12",
    "dark_x13",
    "dark_x06",
    "dark_x04",
    "dark_x11",
    "dark_x16",
    "bug_x13",
    "bug_x01"
   ],
   "desc": "つきのない夜道に すむ。ずるがしこく わなを しかける。",
   "sprite": {
    "seed": 658257163,
    "plan": "quad",
    "size": 2,
    "image": "img/mon/033.webp?v=4",
    "back": "img/mon/033_b.webp?v=4",
    "shiny": "img/mon/033_s.webp?v=4",
    "shinyBack": "img/mon/033_sb.webp?v=4"
   },
   "expYield": 29
  },
  {
   "id": "m034",
   "no": 34,
   "name": "テツカニ",
   "types": [
    "steel"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 73,
    "atk": 77,
    "def": 98,
    "spd": 46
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
    "normal_05",
    "normal_09",
    "normal_02",
    "dark_02",
    "dark_07",
    "water_01",
    "water_08",
    "steel_x07",
    "steel_x03",
    "steel_x02",
    "steel_x05",
    "steel_x06",
    "steel_x13",
    "dragon_x01",
    "dragon_x10"
   ],
   "desc": "こうじょうに すむ。からだは はがねで できている。",
   "sprite": {
    "seed": 824443454,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/034.webp?v=4",
    "back": "img/mon/034_b.webp?v=4",
    "shiny": "img/mon/034_s.webp?v=4",
    "shinyBack": "img/mon/034_sb.webp?v=4"
   },
   "expYield": 29
  },
  {
   "id": "m035",
   "no": 35,
   "name": "アマミツ",
   "types": [
    "fairy"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 81,
    "atk": 59,
    "def": 60,
    "spd": 52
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
    "normal_08",
    "normal_04",
    "normal_01",
    "ground_05",
    "ground_04",
    "fire_06",
    "fire_01",
    "fairy_x04",
    "fairy_x02",
    "fairy_x17",
    "fairy_x01",
    "fairy_x15",
    "fairy_x08",
    "fairy_x14",
    "ice_x04",
    "ice_x12"
   ],
   "desc": "にじのふもとに すむ。あまい かおりで ひとを いやす。",
   "sprite": {
    "seed": 2118826744,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/035.webp?v=4",
    "back": "img/mon/035_b.webp?v=4",
    "shiny": "img/mon/035_s.webp?v=4",
    "shinyBack": "img/mon/035_sb.webp?v=4"
   },
   "expYield": 25
  },
  {
   "id": "m036",
   "no": 36,
   "name": "モチタヌ",
   "types": [
    "normal"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 76,
    "atk": 82,
    "def": 82,
    "spd": 56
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
    "ice_02",
    "ice_07",
    "fairy_06",
    "fairy_03",
    "normal_x01",
    "normal_x08",
    "normal_x13",
    "normal_x14",
    "normal_x05",
    "normal_x15",
    "normal_x11",
    "fairy_x05",
    "fairy_x17"
   ],
   "desc": "まちはずれに すむ。ひとなつっこく すぐに なつく。",
   "sprite": {
    "seed": 1400473847,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/036.webp?v=4",
    "back": "img/mon/036_b.webp?v=4",
    "shiny": "img/mon/036_s.webp?v=4",
    "shinyBack": "img/mon/036_sb.webp?v=4"
   },
   "expYield": 30
  },
  {
   "id": "m037",
   "no": 37,
   "name": "カエンコ",
   "types": [
    "fire"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 70,
    "atk": 89,
    "def": 47,
    "spd": 69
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
    "normal_10",
    "normal_09",
    "poison_02",
    "poison_03",
    "ghost_03",
    "ghost_01",
    "fire_x14",
    "fire_x08",
    "fire_x17",
    "fire_x04",
    "fire_x01",
    "fire_x07",
    "electric_x12",
    "electric_x11"
   ],
   "desc": "さばくの奥に すむ。おこると からだが まっかに もえあがる。",
   "sprite": {
    "seed": 748137885,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/037.webp?v=4",
    "back": "img/mon/037_b.webp?v=4",
    "shiny": "img/mon/037_s.webp?v=4",
    "shinyBack": "img/mon/037_sb.webp?v=4"
   },
   "expYield": 28
  },
  {
   "id": "m038",
   "no": 38,
   "name": "シオラコ",
   "types": [
    "water"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 76,
    "atk": 63,
    "def": 82,
    "spd": 55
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
    "normal_05",
    "normal_08",
    "normal_03",
    "fighting_04",
    "fighting_08",
    "dark_02",
    "dark_08",
    "water_x03",
    "water_x06",
    "water_x10",
    "water_x05",
    "water_x12",
    "water_x02",
    "water_x15",
    "water_x07",
    "fighting_x05",
    "fighting_x09"
   ],
   "desc": "みずうみに すむ。くちから すいてきを とばして えものを とる。",
   "sprite": {
    "seed": 141581325,
    "plan": "serpent",
    "size": 2,
    "image": "img/mon/038.webp?v=4",
    "back": "img/mon/038_b.webp?v=4",
    "shiny": "img/mon/038_s.webp?v=4",
    "shinyBack": "img/mon/038_sb.webp?v=4"
   },
   "expYield": 28
  },
  {
   "id": "m039",
   "no": 39,
   "name": "タケチュウ",
   "types": [
    "grass"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 74,
    "atk": 74,
    "def": 101,
    "spd": 85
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
    "normal_09",
    "normal_06",
    "normal_05",
    "fighting_03",
    "fighting_05",
    "ground_04",
    "ground_01",
    "grass_x13",
    "grass_x15",
    "grass_x03",
    "grass_x09",
    "grass_x05",
    "grass_x17",
    "grass_x11",
    "rock_x02",
    "rock_x05"
   ],
   "desc": "こけむした林に すむ。ねむると からだから あまい においが する。",
   "sprite": {
    "seed": 1918219620,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/039.webp?v=4",
    "back": "img/mon/039_b.webp?v=4",
    "shiny": "img/mon/039_s.webp?v=4",
    "shinyBack": "img/mon/039_sb.webp?v=4"
   },
   "expYield": 33
  },
  {
   "id": "m040",
   "no": 40,
   "name": "デンキリン",
   "types": [
    "electric"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 59,
    "atk": 95,
    "def": 85,
    "spd": 93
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
    "normal_09",
    "normal_05",
    "normal_01",
    "fairy_03",
    "fairy_04",
    "electric_x04",
    "electric_x05",
    "electric_x12",
    "electric_x15",
    "electric_x14",
    "fighting_x08",
    "fighting_x16"
   ],
   "desc": "かみなり雲の下に すむ。ほおぶくろに でんきを ためる。",
   "sprite": {
    "seed": 609235149,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/040.webp?v=4",
    "back": "img/mon/040_b.webp?v=4",
    "shiny": "img/mon/040_s.webp?v=4",
    "shinyBack": "img/mon/040_sb.webp?v=4"
   },
   "expYield": 33
  },
  {
   "id": "m041",
   "no": 41,
   "name": "コオリネ",
   "types": [
    "ice"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 70,
    "atk": 75,
    "def": 62,
    "spd": 79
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
    "normal_04",
    "normal_01",
    "normal_08",
    "grass_05",
    "grass_04",
    "ice_x15",
    "ice_x02",
    "ice_x16",
    "ice_x05",
    "ice_x13",
    "ice_x04",
    "grass_x07",
    "grass_x11"
   ],
   "desc": "ひょうがの裂け目に すむ。いきを はくと あたりが こおりつく。",
   "sprite": {
    "seed": 1289742834,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/041.webp?v=4",
    "back": "img/mon/041_b.webp?v=4",
    "shiny": "img/mon/041_s.webp?v=4",
    "shinyBack": "img/mon/041_sb.webp?v=4"
   },
   "expYield": 29
  },
  {
   "id": "m042",
   "no": 42,
   "name": "ツッパザル",
   "types": [
    "fighting"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 87,
    "atk": 103,
    "def": 66,
    "spd": 67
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
    "normal_02",
    "normal_08",
    "normal_10",
    "fairy_03",
    "fairy_06",
    "fighting_x06",
    "fighting_x07",
    "fighting_x17",
    "fighting_x08",
    "fighting_x11",
    "steel_x03",
    "steel_x01"
   ],
   "desc": "ふるい修行場に すむ。つよい あいてを みると わくわくする。",
   "sprite": {
    "seed": 368012097,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/042.webp?v=4",
    "back": "img/mon/042_b.webp?v=4",
    "shiny": "img/mon/042_s.webp?v=4",
    "shinyBack": "img/mon/042_sb.webp?v=4"
   },
   "expYield": 32
  },
  {
   "id": "m043",
   "no": 43,
   "name": "ドクバネ",
   "types": [
    "poison"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 70,
    "atk": 56,
    "def": 79,
    "spd": 59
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
    "normal_05",
    "normal_03",
    "normal_06",
    "ground_01",
    "ground_07",
    "flying_03",
    "flying_02",
    "poison_x06",
    "poison_x04",
    "poison_x14",
    "poison_x09",
    "poison_x08",
    "poison_x16",
    "poison_x05",
    "poison_x02",
    "fire_x09",
    "fire_x04"
   ],
   "desc": "ごみすてばに すむ。からだの もようは もうどくの しるし。",
   "sprite": {
    "seed": 223436324,
    "plan": "bug",
    "size": 2,
    "image": "img/mon/043.webp?v=4",
    "back": "img/mon/043_b.webp?v=4",
    "shiny": "img/mon/043_s.webp?v=4",
    "shinyBack": "img/mon/043_sb.webp?v=4"
   },
   "expYield": 26
  },
  {
   "id": "m044",
   "no": 44,
   "name": "ドロカバ",
   "types": [
    "ground"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 76,
    "atk": 89,
    "def": 88,
    "spd": 65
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
    "normal_08",
    "normal_02",
    "grass_01",
    "grass_09",
    "ice_05",
    "ice_01",
    "ground_x17",
    "ground_x06",
    "ground_x04",
    "ground_x01",
    "ground_x07",
    "ground_x03",
    "ground_x05",
    "dragon_x03",
    "dragon_x02"
   ],
   "desc": "あなぐらに すむ。じめんに もぐって ねむる。",
   "sprite": {
    "seed": 1361179959,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/044.webp?v=4",
    "back": "img/mon/044_b.webp?v=4",
    "shiny": "img/mon/044_s.webp?v=4",
    "shinyBack": "img/mon/044_sb.webp?v=4"
   },
   "expYield": 32
  },
  {
   "id": "m045",
   "no": 45,
   "name": "ソラヒツ",
   "types": [
    "flying"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 82,
    "atk": 90,
    "def": 63,
    "spd": 82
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
    "normal_04",
    "normal_08",
    "normal_03",
    "grass_03",
    "grass_04",
    "fighting_08",
    "fighting_02",
    "ground_07",
    "ground_01",
    "flying_x14",
    "flying_x11",
    "flying_x12",
    "flying_x08",
    "flying_x02",
    "flying_x04",
    "dragon_x07",
    "dragon_x13"
   ],
   "desc": "たかい空に すむ。はねの おとが ここちよい。",
   "sprite": {
    "seed": 1399526742,
    "plan": "bird",
    "size": 2,
    "image": "img/mon/045.webp?v=4",
    "back": "img/mon/045_b.webp?v=4",
    "shiny": "img/mon/045_s.webp?v=4",
    "shinyBack": "img/mon/045_sb.webp?v=4"
   },
   "expYield": 32
  },
  {
   "id": "m046",
   "no": 46,
   "name": "ミラメン",
   "types": [
    "psychic"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 73,
    "atk": 78,
    "def": 71,
    "spd": 74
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
    "normal_05",
    "flying_02",
    "flying_07",
    "fairy_04",
    "fairy_03",
    "psychic_x08",
    "psychic_x05",
    "psychic_x15",
    "psychic_x12",
    "psychic_x10",
    "psychic_x03",
    "psychic_x11",
    "fairy_x04",
    "fairy_x01"
   ],
   "desc": "ふるい図書館に すむ。めを とじて めいそうを する。",
   "sprite": {
    "seed": 1943736192,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/046.webp?v=4",
    "back": "img/mon/046_b.webp?v=4",
    "shiny": "img/mon/046_s.webp?v=4",
    "shinyBack": "img/mon/046_sb.webp?v=4"
   },
   "expYield": 30
  },
  {
   "id": "m047",
   "no": 47,
   "name": "ハサミム",
   "types": [
    "bug"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 69,
    "atk": 75,
    "def": 83,
    "spd": 100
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
    "normal_02",
    "normal_03",
    "normal_10",
    "ghost_03",
    "ghost_04",
    "ground_05",
    "ground_03",
    "bug_x06",
    "bug_x03",
    "bug_x09",
    "bug_x17",
    "bug_x05",
    "bug_x11",
    "bug_x04",
    "bug_x02",
    "electric_x06",
    "electric_x08"
   ],
   "desc": "はなばたけに すむ。じゅえきを もとめて あつまる。",
   "sprite": {
    "seed": 1731150247,
    "plan": "bug",
    "size": 2,
    "image": "img/mon/047.webp?v=4",
    "back": "img/mon/047_b.webp?v=4",
    "shiny": "img/mon/047_s.webp?v=4",
    "shinyBack": "img/mon/047_sb.webp?v=4"
   },
   "expYield": 33
  },
  {
   "id": "m048",
   "no": 48,
   "name": "セキショウ",
   "types": [
    "rock"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 58,
    "atk": 87,
    "def": 104,
    "spd": 59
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
    "normal_08",
    "normal_04",
    "normal_01",
    "ground_07",
    "ground_02",
    "fighting_04",
    "fighting_01",
    "dragon_02",
    "dragon_04",
    "rock_x07",
    "rock_x01",
    "rock_x15",
    "rock_x14",
    "rock_x13",
    "rock_x08",
    "steel_x13",
    "steel_x11"
   ],
   "desc": "がけに すむ。いわを たべて おおきくなる。",
   "sprite": {
    "seed": 498029756,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/048.webp?v=4",
    "back": "img/mon/048_b.webp?v=4",
    "shiny": "img/mon/048_s.webp?v=4",
    "shinyBack": "img/mon/048_sb.webp?v=4"
   },
   "expYield": 31
  },
  {
   "id": "m049",
   "no": 49,
   "name": "ヒトダマコ",
   "types": [
    "ghost"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 65,
    "atk": 93,
    "def": 63,
    "spd": 79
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
    "normal_01",
    "normal_08",
    "normal_02",
    "flying_04",
    "flying_05",
    "electric_03",
    "electric_07",
    "ghost_x05",
    "ghost_x03",
    "ghost_x02",
    "ghost_x10",
    "ghost_x14",
    "ghost_x16",
    "ghost_x09",
    "ghost_x12",
    "bug_x12",
    "bug_x16"
   ],
   "desc": "はいおくに すむ。よるに なると すがたを あらわす。",
   "sprite": {
    "seed": 930667744,
    "plan": "floaty",
    "size": 2,
    "image": "img/mon/049.webp?v=4",
    "back": "img/mon/049_b.webp?v=4",
    "shiny": "img/mon/049_s.webp?v=4",
    "shinyBack": "img/mon/049_sb.webp?v=4"
   },
   "expYield": 30
  },
  {
   "id": "m050",
   "no": 50,
   "name": "ウロコマ",
   "types": [
    "dragon"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 84,
    "atk": 91,
    "def": 79,
    "spd": 66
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
    "normal_04",
    "normal_01",
    "normal_03",
    "dark_05",
    "dark_02",
    "psychic_05",
    "psychic_04",
    "fire_03",
    "fire_01",
    "dragon_x09",
    "dragon_x15",
    "dragon_x04",
    "dragon_x08",
    "dragon_x12",
    "dragon_x07",
    "psychic_x08",
    "psychic_x11"
   ],
   "desc": "しんぴの湖に すむ。しんわに うたわれる りゅうの すえ。",
   "sprite": {
    "seed": 114603402,
    "plan": "serpent",
    "size": 2,
    "image": "img/mon/050.webp?v=4",
    "back": "img/mon/050_b.webp?v=4",
    "shiny": "img/mon/050_s.webp?v=4",
    "shinyBack": "img/mon/050_sb.webp?v=4"
   },
   "expYield": 32
  },
  {
   "id": "m051",
   "no": 51,
   "name": "ワルイタチ",
   "types": [
    "dark"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 75,
    "atk": 87,
    "def": 77,
    "spd": 92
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
    "normal_01",
    "normal_05",
    "normal_03",
    "ghost_03",
    "ghost_01",
    "flying_07",
    "flying_01",
    "dark_x03",
    "dark_x16",
    "dark_x15",
    "dark_x02",
    "dark_x17",
    "dark_x10",
    "dark_x09",
    "psychic_x12",
    "psychic_x08"
   ],
   "desc": "つきのない夜道に すむ。くらやみで めが ひかる。",
   "sprite": {
    "seed": 1448420678,
    "plan": "bird",
    "size": 2,
    "image": "img/mon/051.webp?v=4",
    "back": "img/mon/051_b.webp?v=4",
    "shiny": "img/mon/051_s.webp?v=4",
    "shinyBack": "img/mon/051_sb.webp?v=4"
   },
   "expYield": 33
  },
  {
   "id": "m052",
   "no": 52,
   "name": "ギアトリ",
   "types": [
    "steel"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 79,
    "atk": 70,
    "def": 99,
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
    "normal_02",
    "normal_01",
    "normal_09",
    "water_03",
    "water_07",
    "psychic_08",
    "psychic_03",
    "steel_x15",
    "steel_x10",
    "steel_x08",
    "steel_x06",
    "steel_x16",
    "electric_x13",
    "electric_x10"
   ],
   "desc": "ふるい線路に すむ。ギアの おとで きもちを つたえる。",
   "sprite": {
    "seed": 844351981,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/052.webp?v=4",
    "back": "img/mon/052_b.webp?v=4",
    "shiny": "img/mon/052_s.webp?v=4",
    "shinyBack": "img/mon/052_sb.webp?v=4"
   },
   "expYield": 31
  },
  {
   "id": "m053",
   "no": 53,
   "name": "ユメウサ",
   "types": [
    "fairy"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 77,
    "atk": 66,
    "def": 69,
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
    "normal_03",
    "steel_02",
    "steel_01",
    "grass_04",
    "grass_09",
    "fairy_x10",
    "fairy_x12",
    "fairy_x03",
    "fairy_x04",
    "fairy_x16",
    "fairy_x06",
    "fairy_x02",
    "water_x03",
    "water_x07"
   ],
   "desc": "つきあかりの庭に すむ。ほしくずを まとって とぶ。",
   "sprite": {
    "seed": 928042184,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/053.webp?v=4",
    "back": "img/mon/053_b.webp?v=4",
    "shiny": "img/mon/053_s.webp?v=4",
    "shinyBack": "img/mon/053_sb.webp?v=4"
   },
   "expYield": 27
  },
  {
   "id": "m054",
   "no": 54,
   "name": "カブリス",
   "types": [
    "normal"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 74,
    "atk": 73,
    "def": 66,
    "spd": 69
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
    "rock_02",
    "rock_07",
    "grass_01",
    "grass_03",
    "fire_06",
    "fire_08",
    "normal_x16",
    "normal_x01",
    "normal_x03",
    "normal_x08",
    "normal_x09",
    "bug_x04",
    "bug_x05"
   ],
   "desc": "くさむらに すむ。まるい からだで ころがって いどうする。",
   "sprite": {
    "seed": 696454969,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/054.webp?v=4",
    "back": "img/mon/054_b.webp?v=4",
    "shiny": "img/mon/054_s.webp?v=4",
    "shinyBack": "img/mon/054_sb.webp?v=4"
   },
   "expYield": 28
  },
  {
   "id": "m055",
   "no": 55,
   "name": "スミワニ",
   "types": [
    "fire"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 77,
    "atk": 108,
    "def": 57,
    "spd": 75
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
    "normal_03",
    "normal_02",
    "normal_05",
    "psychic_07",
    "psychic_04",
    "rock_04",
    "rock_05",
    "dark_08",
    "dark_01",
    "fire_x12",
    "fire_x10",
    "fire_x06",
    "fire_x04",
    "fire_x01",
    "fire_x17",
    "fire_x11",
    "fire_x02",
    "rock_x03",
    "rock_x08"
   ],
   "desc": "たき火のそばに すむ。おこると からだが まっかに もえあがる。",
   "sprite": {
    "seed": 1319242755,
    "plan": "quad",
    "size": 2,
    "image": "img/mon/055.webp?v=4",
    "back": "img/mon/055_b.webp?v=4",
    "shiny": "img/mon/055_s.webp?v=4",
    "shinyBack": "img/mon/055_sb.webp?v=4"
   },
   "expYield": 32
  },
  {
   "id": "m056",
   "no": 56,
   "name": "アワクラゲ",
   "types": [
    "water"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 70,
    "atk": 66,
    "def": 58,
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
    "normal_03",
    "normal_05",
    "normal_09",
    "electric_07",
    "electric_02",
    "grass_09",
    "grass_02",
    "water_x07",
    "water_x14",
    "water_x09",
    "water_x08",
    "water_x16",
    "water_x12",
    "water_x13",
    "rock_x11",
    "rock_x04"
   ],
   "desc": "きよらかな川に すむ。みずを はじく つやつやの ひふ。",
   "sprite": {
    "seed": 841882050,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/056.webp?v=4",
    "back": "img/mon/056_b.webp?v=4",
    "shiny": "img/mon/056_s.webp?v=4",
    "shinyBack": "img/mon/056_sb.webp?v=4"
   },
   "expYield": 26
  },
  {
   "id": "m057",
   "no": 57,
   "name": "フタバク",
   "types": [
    "grass"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 72,
    "atk": 83,
    "def": 91,
    "spd": 69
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
    "normal_08",
    "normal_05",
    "electric_03",
    "electric_02",
    "ghost_05",
    "ghost_07",
    "grass_x13",
    "grass_x08",
    "grass_x06",
    "grass_x07",
    "grass_x11",
    "grass_x16",
    "ghost_x03",
    "ghost_x02"
   ],
   "desc": "たんぼのあぜに すむ。つちの なかで ふゆを こす。",
   "sprite": {
    "seed": 910201224,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/057.webp?v=4",
    "back": "img/mon/057_b.webp?v=4",
    "shiny": "img/mon/057_s.webp?v=4",
    "shinyBack": "img/mon/057_sb.webp?v=4"
   },
   "expYield": 32
  },
  {
   "id": "m058",
   "no": 58,
   "name": "イナズマグ",
   "types": [
    "electric"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 49,
    "atk": 80,
    "def": 54,
    "spd": 97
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
    "normal_05",
    "normal_02",
    "normal_01",
    "fire_06",
    "fire_01",
    "steel_05",
    "steel_07",
    "ground_03",
    "ground_07",
    "electric_x04",
    "electric_x08",
    "electric_x10",
    "electric_x12",
    "electric_x05",
    "flying_x10",
    "flying_x05"
   ],
   "desc": "はつでんしょに すむ。ふれると ピリッと しびれる。",
   "sprite": {
    "seed": 1891033476,
    "plan": "quad",
    "size": 2,
    "image": "img/mon/058.webp?v=4",
    "back": "img/mon/058_b.webp?v=4",
    "shiny": "img/mon/058_s.webp?v=4",
    "shinyBack": "img/mon/058_sb.webp?v=4"
   },
   "expYield": 28
  },
  {
   "id": "m059",
   "no": 59,
   "name": "ヒエペン",
   "types": [
    "ice"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 76,
    "atk": 59,
    "def": 82,
    "spd": 73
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
    "normal_02",
    "normal_05",
    "normal_10",
    "psychic_01",
    "psychic_07",
    "flying_07",
    "flying_01",
    "ice_x17",
    "ice_x11",
    "ice_x12",
    "ice_x06",
    "ice_x13",
    "ice_x08",
    "ice_x05",
    "ice_x07",
    "fairy_x06",
    "fairy_x13"
   ],
   "desc": "ゆきやまに すむ。からだの けっしょうは とけない。",
   "sprite": {
    "seed": 1543024160,
    "plan": "floaty",
    "size": 2,
    "image": "img/mon/059.webp?v=4",
    "back": "img/mon/059_b.webp?v=4",
    "shiny": "img/mon/059_s.webp?v=4",
    "shinyBack": "img/mon/059_sb.webp?v=4"
   },
   "expYield": 29
  },
  {
   "id": "m060",
   "no": 60,
   "name": "ナゲグマ",
   "types": [
    "fighting"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 84,
    "atk": 104,
    "def": 67,
    "spd": 69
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
    "normal_04",
    "normal_05",
    "normal_01",
    "water_07",
    "water_08",
    "electric_05",
    "electric_04",
    "rock_01",
    "rock_05",
    "fighting_x10",
    "fighting_x05",
    "fighting_x14",
    "fighting_x09",
    "fighting_x17",
    "fighting_x02",
    "dark_x09",
    "dark_x16"
   ],
   "desc": "がけの上に すむ。しゅぎょうの ために たびを する。",
   "sprite": {
    "seed": 744429251,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/060.webp?v=4",
    "back": "img/mon/060_b.webp?v=4",
    "shiny": "img/mon/060_s.webp?v=4",
    "shinyBack": "img/mon/060_sb.webp?v=4"
   },
   "expYield": 32
  },
  {
   "id": "m061",
   "no": 61,
   "name": "トゲドク",
   "types": [
    "poison"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 86,
    "atk": 62,
    "def": 79,
    "spd": 72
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
    "normal_02",
    "normal_01",
    "water_07",
    "water_01",
    "fire_04",
    "fire_03",
    "ground_07",
    "ground_05",
    "poison_x04",
    "poison_x06",
    "poison_x07",
    "poison_x10",
    "poison_x02",
    "poison_x08",
    "rock_x01",
    "rock_x17"
   ],
   "desc": "どくの湿地に すむ。どくガスで みを まもる。",
   "sprite": {
    "seed": 1408045482,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/061.webp?v=4",
    "back": "img/mon/061_b.webp?v=4",
    "shiny": "img/mon/061_s.webp?v=4",
    "shinyBack": "img/mon/061_sb.webp?v=4"
   },
   "expYield": 30
  },
  {
   "id": "m062",
   "no": 62,
   "name": "ジメアリ",
   "types": [
    "ground"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 84,
    "atk": 75,
    "def": 79,
    "spd": 63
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
    "normal_10",
    "normal_02",
    "steel_01",
    "steel_02",
    "fighting_01",
    "fighting_02",
    "ice_04",
    "ice_05",
    "ground_x10",
    "ground_x11",
    "ground_x14",
    "ground_x09",
    "ground_x05",
    "ground_x13",
    "normal_x06",
    "normal_x09"
   ],
   "desc": "あなぐらに すむ。じめんに もぐって ねむる。",
   "sprite": {
    "seed": 114070002,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/062.webp?v=4",
    "back": "img/mon/062_b.webp?v=4",
    "shiny": "img/mon/062_s.webp?v=4",
    "shinyBack": "img/mon/062_sb.webp?v=4"
   },
   "expYield": 30
  },
  {
   "id": "m063",
   "no": 63,
   "name": "カモハネ",
   "types": [
    "flying"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 92,
    "atk": 77,
    "def": 66,
    "spd": 94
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
    "normal_04",
    "normal_05",
    "normal_03",
    "ghost_07",
    "ghost_08",
    "flying_x01",
    "flying_x17",
    "flying_x09",
    "flying_x13",
    "flying_x14",
    "flying_x15",
    "fire_x04",
    "fire_x03"
   ],
   "desc": "がけの巣に すむ。たかい ところから えものを さがす。",
   "sprite": {
    "seed": 1542113430,
    "plan": "bird",
    "size": 2,
    "image": "img/mon/063.webp?v=4",
    "back": "img/mon/063_b.webp?v=4",
    "shiny": "img/mon/063_s.webp?v=4",
    "shinyBack": "img/mon/063_sb.webp?v=4"
   },
   "expYield": 33
  },
  {
   "id": "m064",
   "no": 64,
   "name": "サトリコ",
   "types": [
    "psychic"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 50,
    "atk": 76,
    "def": 68,
    "spd": 58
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
    "normal_10",
    "normal_04",
    "normal_05",
    "water_02",
    "water_04",
    "dark_01",
    "dark_08",
    "psychic_x04",
    "psychic_x12",
    "psychic_x06",
    "psychic_x05",
    "psychic_x03",
    "psychic_x13",
    "psychic_x08",
    "ghost_x16",
    "ghost_x03"
   ],
   "desc": "ゆめのなかに すむ。ねんりきで ものを うかせる。",
   "sprite": {
    "seed": 1706741818,
    "plan": "floaty",
    "size": 2,
    "image": "img/mon/064.webp?v=4",
    "back": "img/mon/064_b.webp?v=4",
    "shiny": "img/mon/064_s.webp?v=4",
    "shinyBack": "img/mon/064_sb.webp?v=4"
   },
   "expYield": 25
  },
  {
   "id": "m065",
   "no": 65,
   "name": "ミノムク",
   "types": [
    "bug"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 76,
    "atk": 71,
    "def": 79,
    "spd": 94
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
    "normal_04",
    "normal_06",
    "normal_09",
    "rock_03",
    "rock_07",
    "fire_08",
    "fire_06",
    "bug_x13",
    "bug_x09",
    "bug_x15",
    "bug_x01",
    "bug_x02",
    "bug_x03",
    "bug_x05",
    "electric_x13",
    "electric_x11"
   ],
   "desc": "はなばたけに すむ。ちいさな はねで すばやく とぶ。",
   "sprite": {
    "seed": 172750957,
    "plan": "bug",
    "size": 2,
    "image": "img/mon/065.webp?v=4",
    "back": "img/mon/065_b.webp?v=4",
    "shiny": "img/mon/065_s.webp?v=4",
    "shinyBack": "img/mon/065_sb.webp?v=4"
   },
   "expYield": 32
  },
  {
   "id": "m066",
   "no": 66,
   "name": "ガケトカ",
   "types": [
    "rock"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 80,
    "atk": 62,
    "def": 80,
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
    "normal_01",
    "normal_08",
    "normal_09",
    "electric_03",
    "electric_07",
    "psychic_03",
    "psychic_08",
    "rock_x13",
    "rock_x12",
    "rock_x15",
    "rock_x06",
    "rock_x03",
    "rock_x02",
    "flying_x02",
    "flying_x06"
   ],
   "desc": "どうくつに すむ。なんぜんねんも ねむっていた。",
   "sprite": {
    "seed": 1694646714,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/066.webp?v=4",
    "back": "img/mon/066_b.webp?v=4",
    "shiny": "img/mon/066_s.webp?v=4",
    "shinyBack": "img/mon/066_sb.webp?v=4"
   },
   "expYield": 28
  },
  {
   "id": "m067",
   "no": 67,
   "name": "ヌケカゲ",
   "types": [
    "ghost"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 62,
    "atk": 82,
    "def": 56,
    "spd": 80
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
    "normal_09",
    "fire_09",
    "fire_04",
    "poison_01",
    "poison_06",
    "psychic_03",
    "psychic_08",
    "ghost_x10",
    "ghost_x02",
    "ghost_x01",
    "ghost_x14",
    "ghost_x08",
    "ghost_x17",
    "ghost_x04",
    "ghost_x06",
    "rock_x17",
    "rock_x05"
   ],
   "desc": "はいおくに すむ。さわろうとすると すりぬける。",
   "sprite": {
    "seed": 805209369,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/067.webp?v=4",
    "back": "img/mon/067_b.webp?v=4",
    "shiny": "img/mon/067_s.webp?v=4",
    "shinyBack": "img/mon/067_sb.webp?v=4"
   },
   "expYield": 28
  },
  {
   "id": "m068",
   "no": 68,
   "name": "ホウセキュ",
   "types": [
    "dragon"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 74,
    "atk": 95,
    "def": 61,
    "spd": 84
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
    "normal_01",
    "normal_10",
    "steel_05",
    "steel_03",
    "fighting_08",
    "fighting_05",
    "electric_07",
    "electric_05",
    "dragon_x04",
    "dragon_x12",
    "dragon_x03",
    "dragon_x02",
    "dragon_x10",
    "dragon_x15",
    "dragon_x17",
    "bug_x04",
    "bug_x09"
   ],
   "desc": "しんぴの湖に すむ。しんわに うたわれる りゅうの すえ。",
   "sprite": {
    "seed": 1898332211,
    "plan": "quad",
    "size": 2,
    "image": "img/mon/068.webp?v=4",
    "back": "img/mon/068_b.webp?v=4",
    "shiny": "img/mon/068_s.webp?v=4",
    "shinyBack": "img/mon/068_sb.webp?v=4"
   },
   "expYield": 31
  },
  {
   "id": "m069",
   "no": 69,
   "name": "ヨナキツ",
   "types": [
    "dark"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 70,
    "atk": 76,
    "def": 87,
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
    "normal_09",
    "normal_03",
    "normal_05",
    "psychic_04",
    "psychic_03",
    "fighting_01",
    "fighting_08",
    "dark_x02",
    "dark_x13",
    "dark_x03",
    "dark_x05",
    "dark_x14",
    "dark_x09",
    "dark_x11",
    "dark_x16",
    "steel_x06",
    "steel_x04"
   ],
   "desc": "よるの森に すむ。つきのない よるに かりを する。",
   "sprite": {
    "seed": 774674383,
    "plan": "quad",
    "size": 2,
    "image": "img/mon/069.webp?v=4",
    "back": "img/mon/069_b.webp?v=4",
    "shiny": "img/mon/069_s.webp?v=4",
    "shinyBack": "img/mon/069_sb.webp?v=4"
   },
   "expYield": 33
  },
  {
   "id": "m070",
   "no": 70,
   "name": "クロガメ",
   "types": [
    "steel"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 90,
    "atk": 83,
    "def": 107,
    "spd": 50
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
    "normal_08",
    "normal_03",
    "normal_06",
    "flying_05",
    "flying_01",
    "steel_x02",
    "steel_x04",
    "steel_x10",
    "steel_x15",
    "steel_x03",
    "steel_x09",
    "steel_x17",
    "ground_x09",
    "ground_x04"
   ],
   "desc": "ジャンクヤードに すむ。ギアの おとで きもちを つたえる。",
   "sprite": {
    "seed": 1925287801,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/070.webp?v=4",
    "back": "img/mon/070_b.webp?v=4",
    "shiny": "img/mon/070_s.webp?v=4",
    "shinyBack": "img/mon/070_sb.webp?v=4"
   },
   "expYield": 33
  },
  {
   "id": "m071",
   "no": 71,
   "name": "ホワフラ",
   "types": [
    "fairy"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 68,
    "atk": 82,
    "def": 77,
    "spd": 74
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
    "normal_01",
    "normal_05",
    "fighting_02",
    "fighting_05",
    "water_01",
    "water_07",
    "ice_04",
    "ice_08",
    "fairy_x10",
    "fairy_x13",
    "fairy_x03",
    "fairy_x08",
    "fairy_x11",
    "fairy_x16",
    "fairy_x07",
    "fairy_x04",
    "grass_x16",
    "grass_x09"
   ],
   "desc": "おはなばたけに すむ。ほしくずを まとって とぶ。",
   "sprite": {
    "seed": 603252904,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/071.webp?v=4",
    "back": "img/mon/071_b.webp?v=4",
    "shiny": "img/mon/071_s.webp?v=4",
    "shinyBack": "img/mon/071_sb.webp?v=4"
   },
   "expYield": 30
  },
  {
   "id": "m072",
   "no": 72,
   "name": "ハラポン",
   "types": [
    "normal"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 85,
    "atk": 53,
    "def": 59,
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
    "fairy_02",
    "fairy_04",
    "normal_x09",
    "normal_x01",
    "normal_x05",
    "normal_x02",
    "normal_x07",
    "normal_x10",
    "fire_x16",
    "fire_x05"
   ],
   "desc": "まちはずれに すむ。げんきな なきごえで なかまを よぶ。",
   "sprite": {
    "seed": 1919665661,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/072.webp?v=4",
    "back": "img/mon/072_b.webp?v=4",
    "shiny": "img/mon/072_s.webp?v=4",
    "shinyBack": "img/mon/072_sb.webp?v=4"
   },
   "expYield": 26
  },
  {
   "id": "m073",
   "no": 73,
   "name": "ヒノヒツ",
   "types": [
    "fire"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 61,
    "atk": 82,
    "def": 65,
    "spd": 57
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
    "normal_08",
    "normal_04",
    "dark_01",
    "dark_02",
    "fire_x03",
    "fire_x08",
    "fire_x16",
    "fire_x17",
    "fire_x12",
    "fairy_x16",
    "fairy_x09"
   ],
   "desc": "かざんのふもとに すむ。たいおんは 400ど いじょう。",
   "sprite": {
    "seed": 1393798183,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/073.webp?v=4",
    "back": "img/mon/073_b.webp?v=4",
    "shiny": "img/mon/073_s.webp?v=4",
    "shinyBack": "img/mon/073_sb.webp?v=4"
   },
   "expYield": 26
  },
  {
   "id": "m074",
   "no": 74,
   "name": "ナミヘビ",
   "types": [
    "water"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 92,
    "atk": 75,
    "def": 96,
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
    "normal_04",
    "normal_05",
    "normal_08",
    "fire_08",
    "fire_01",
    "rock_05",
    "rock_02",
    "water_x11",
    "water_x07",
    "water_x05",
    "water_x03",
    "water_x15",
    "water_x14",
    "water_x16",
    "water_x17",
    "ice_x08",
    "ice_x12"
   ],
   "desc": "みずうみに すむ。あめの ひは とても きげんが いい。",
   "sprite": {
    "seed": 438517211,
    "plan": "serpent",
    "size": 2,
    "image": "img/mon/074.webp?v=4",
    "back": "img/mon/074_b.webp?v=4",
    "shiny": "img/mon/074_s.webp?v=4",
    "shinyBack": "img/mon/074_sb.webp?v=4"
   },
   "expYield": 34
  },
  {
   "id": "m075",
   "no": 75,
   "name": "ユリガエ",
   "types": [
    "grass"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 76,
    "atk": 92,
    "def": 89,
    "spd": 73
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
    "normal_08",
    "normal_04",
    "normal_02",
    "fairy_01",
    "fairy_07",
    "dragon_04",
    "dragon_01",
    "grass_x05",
    "grass_x09",
    "grass_x17",
    "grass_x14",
    "grass_x02",
    "grass_x08",
    "bug_x07",
    "bug_x09"
   ],
   "desc": "ふかい森に すむ。つちの なかで ふゆを こす。",
   "sprite": {
    "seed": 1192842996,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/075.webp?v=4",
    "back": "img/mon/075_b.webp?v=4",
    "shiny": "img/mon/075_s.webp?v=4",
    "shinyBack": "img/mon/075_sb.webp?v=4"
   },
   "expYield": 33
  },
  {
   "id": "m091",
   "no": 76,
   "name": "フンカモリ",
   "types": [
    "fire",
    "flying"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 75,
    "atk": 90,
    "def": 69,
    "spd": 74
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
    "normal_03",
    "normal_05",
    "normal_06",
    "grass_02",
    "grass_04",
    "poison_02",
    "poison_04",
    "fire_x17",
    "fire_x04",
    "fire_x01",
    "fire_x02",
    "fire_x13",
    "flying_x08",
    "flying_x14",
    "flying_x12",
    "flying_x09",
    "flying_x03",
    "flying_x07",
    "flying_x06",
    "poison_x02",
    "poison_x08"
   ],
   "desc": "たき火のそばに すむ。しっぽの ほのおは きもちで いろが かわる。たかい ところから えものを さがす。",
   "sprite": {
    "seed": 1938989494,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/091.webp?v=4",
    "back": "img/mon/091_b.webp?v=4",
    "shiny": "img/mon/091_s.webp?v=4",
    "shinyBack": "img/mon/091_sb.webp?v=4"
   },
   "expYield": 31
  },
  {
   "id": "m092",
   "no": 77,
   "name": "シンカイオ",
   "types": [
    "water"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 71,
    "atk": 76,
    "def": 67,
    "spd": 58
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
    "normal_05",
    "normal_04",
    "normal_03",
    "rock_01",
    "rock_02",
    "dragon_04",
    "dragon_02",
    "water_x10",
    "water_x15",
    "water_x06",
    "water_x16",
    "water_x04",
    "water_x12",
    "water_x05",
    "water_x11",
    "poison_x10",
    "poison_x07"
   ],
   "desc": "きよらかな川に すむ。ひとばんで みずうみを ひとまわり およぐ。",
   "sprite": {
    "seed": 1524037658,
    "plan": "serpent",
    "size": 2,
    "image": "img/mon/092.webp?v=4",
    "back": "img/mon/092_b.webp?v=4",
    "shiny": "img/mon/092_s.webp?v=4",
    "shinyBack": "img/mon/092_sb.webp?v=4"
   },
   "expYield": 27
  },
  {
   "id": "m093",
   "no": 78,
   "name": "モリノシシ",
   "types": [
    "grass",
    "ground"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 91,
    "atk": 83,
    "def": 71,
    "spd": 65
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
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_05",
    "ground_06",
    "ground_07",
    "normal_01",
    "normal_05",
    "normal_08",
    "electric_02",
    "electric_08",
    "grass_x12",
    "grass_x02",
    "grass_x07",
    "grass_x10",
    "grass_x09",
    "ground_x16",
    "ground_x02",
    "ground_x03",
    "ground_x09",
    "ground_x17",
    "ground_x10",
    "ground_x06",
    "ground_x11",
    "poison_x06",
    "poison_x07"
   ],
   "desc": "はなばたけに すむ。つちの なかで ふゆを こす。ほねを だいじに もちあるく。",
   "sprite": {
    "seed": 95412605,
    "plan": "quad",
    "size": 2,
    "image": "img/mon/093.webp?v=4",
    "back": "img/mon/093_b.webp?v=4",
    "shiny": "img/mon/093_s.webp?v=4",
    "shinyBack": "img/mon/093_sb.webp?v=4"
   },
   "expYield": 31
  },
  {
   "id": "m094",
   "no": 79,
   "name": "ゴロサイ",
   "types": [
    "electric"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 68,
    "atk": 72,
    "def": 71,
    "spd": 103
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
    "normal_06",
    "normal_05",
    "rock_05",
    "rock_01",
    "steel_02",
    "steel_05",
    "ground_02",
    "ground_07",
    "electric_x02",
    "electric_x09",
    "electric_x03",
    "electric_x06",
    "electric_x04",
    "electric_x15",
    "electric_x07",
    "water_x12",
    "water_x08"
   ],
   "desc": "はつでんしょに すむ。でんぱで なかまと はなしを する。",
   "sprite": {
    "seed": 1967797356,
    "plan": "quad",
    "size": 2,
    "image": "img/mon/094.webp?v=4",
    "back": "img/mon/094_b.webp?v=4",
    "shiny": "img/mon/094_s.webp?v=4",
    "shinyBack": "img/mon/094_sb.webp?v=4"
   },
   "expYield": 31
  },
  {
   "id": "m095",
   "no": 80,
   "name": "ユキフクロ",
   "types": [
    "ice"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 84,
    "atk": 73,
    "def": 74,
    "spd": 82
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
    "normal_09",
    "normal_10",
    "psychic_03",
    "psychic_02",
    "ice_x07",
    "ice_x08",
    "ice_x10",
    "ice_x14",
    "ice_x02",
    "ice_x16",
    "ice_x03",
    "fire_x03",
    "fire_x10"
   ],
   "desc": "こおった湖に すむ。ゆきを まとって すがたを かくす。",
   "sprite": {
    "seed": 221977406,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/095.webp?v=4",
    "back": "img/mon/095_b.webp?v=4",
    "shiny": "img/mon/095_s.webp?v=4",
    "shinyBack": "img/mon/095_sb.webp?v=4"
   },
   "expYield": 31
  },
  {
   "id": "m096",
   "no": 81,
   "name": "ゴウリラ",
   "types": [
    "fighting"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 88,
    "atk": 107,
    "def": 66,
    "spd": 61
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
    "normal_09",
    "normal_02",
    "rock_01",
    "rock_05",
    "fire_09",
    "fire_08",
    "fairy_01",
    "fairy_03",
    "fighting_x08",
    "fighting_x15",
    "fighting_x17",
    "fighting_x14",
    "fighting_x16",
    "grass_x02",
    "grass_x08"
   ],
   "desc": "たきつぼに すむ。しゅぎょうの ために たびを する。",
   "sprite": {
    "seed": 212803584,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/096.webp?v=4",
    "back": "img/mon/096_b.webp?v=4",
    "shiny": "img/mon/096_s.webp?v=4",
    "shinyBack": "img/mon/096_sb.webp?v=4"
   },
   "expYield": 32
  },
  {
   "id": "m097",
   "no": 82,
   "name": "ドクサソリ",
   "types": [
    "poison"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 85,
    "atk": 82,
    "def": 93,
    "spd": 91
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
    "normal_08",
    "normal_01",
    "normal_02",
    "ground_04",
    "ground_01",
    "steel_03",
    "steel_02",
    "poison_x11",
    "poison_x09",
    "poison_x01",
    "poison_x05",
    "poison_x14",
    "poison_x03",
    "poison_x10",
    "poison_x02",
    "normal_x03",
    "normal_x07"
   ],
   "desc": "ごみすてばに すむ。くさった ものが だいこうぶつ。",
   "sprite": {
    "seed": 1801800477,
    "plan": "bug",
    "size": 2,
    "image": "img/mon/097.webp?v=4",
    "back": "img/mon/097_b.webp?v=4",
    "shiny": "img/mon/097_s.webp?v=4",
    "shinyBack": "img/mon/097_sb.webp?v=4"
   },
   "expYield": 35
  },
  {
   "id": "m098",
   "no": 83,
   "name": "リククジラ",
   "types": [
    "ground",
    "water"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 87,
    "atk": 77,
    "def": 80,
    "spd": 77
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
    "water_01",
    "water_02",
    "water_03",
    "water_04",
    "water_05",
    "water_06",
    "water_07",
    "water_08",
    "normal_10",
    "normal_04",
    "normal_02",
    "bug_01",
    "bug_08",
    "fighting_08",
    "fighting_04",
    "dark_07",
    "dark_05",
    "ground_x15",
    "ground_x14",
    "ground_x03",
    "ground_x09",
    "ground_x04",
    "ground_x17",
    "ground_x05",
    "water_x11",
    "water_x09",
    "water_x12",
    "water_x03",
    "water_x05",
    "water_x04",
    "water_x10",
    "water_x13",
    "ice_x13",
    "ice_x05"
   ],
   "desc": "こうやに すむ。じしんを よちできる という。くちから すいてきを とばして えものを とる。",
   "sprite": {
    "seed": 1257651243,
    "plan": "quad",
    "size": 2,
    "image": "img/mon/098.webp?v=4",
    "back": "img/mon/098_b.webp?v=4",
    "shiny": "img/mon/098_s.webp?v=4",
    "shinyBack": "img/mon/098_sb.webp?v=4"
   },
   "expYield": 32
  },
  {
   "id": "m099",
   "no": 84,
   "name": "アマツバサ",
   "types": [
    "flying"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 80,
    "atk": 93,
    "def": 61,
    "spd": 119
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
    "normal_10",
    "normal_02",
    "normal_09",
    "dark_05",
    "dark_04",
    "flying_x06",
    "flying_x11",
    "flying_x16",
    "flying_x10",
    "flying_x08",
    "flying_x12",
    "flying_x05",
    "psychic_x05",
    "psychic_x01"
   ],
   "desc": "がけの巣に すむ。はねの おとが ここちよい。",
   "sprite": {
    "seed": 184883933,
    "plan": "bird",
    "size": 2,
    "image": "img/mon/099.webp?v=4",
    "back": "img/mon/099_b.webp?v=4",
    "shiny": "img/mon/099_s.webp?v=4",
    "shinyBack": "img/mon/099_sb.webp?v=4"
   },
   "expYield": 35
  },
  {
   "id": "m100",
   "no": 85,
   "name": "セイリュウ",
   "types": [
    "dragon"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 80,
    "atk": 87,
    "def": 75,
    "spd": 78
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
    "normal_04",
    "normal_09",
    "normal_02",
    "psychic_07",
    "psychic_01",
    "dragon_x11",
    "dragon_x07",
    "dragon_x08",
    "dragon_x10",
    "dragon_x09",
    "psychic_x11",
    "psychic_x04"
   ],
   "desc": "いにしえの遺跡に すむ。ほこりたかく めったに ひとに なつかない。",
   "sprite": {
    "seed": 289132806,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/100.webp?v=4",
    "back": "img/mon/100_b.webp?v=4",
    "shiny": "img/mon/100_s.webp?v=4",
    "shinyBack": "img/mon/100_sb.webp?v=4"
   },
   "expYield": 32
  },
  {
   "id": "m101",
   "no": 86,
   "name": "ワタチ",
   "types": [
    "normal"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 56,
    "atk": 59,
    "def": 54,
    "spd": 47
   },
   "evo": {
    "to": "m102",
    "level": 18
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
    "steel_02",
    "steel_04",
    "dark_02",
    "dark_04",
    "fighting_02",
    "fighting_03",
    "normal_x17",
    "normal_x10",
    "normal_x07",
    "normal_x11",
    "normal_x09",
    "normal_x16",
    "normal_x04",
    "normal_x08",
    "flying_x11",
    "flying_x03"
   ],
   "desc": "まちはずれに すむ。まるい からだで ころがって いどうする。",
   "sprite": {
    "seed": 1699750001,
    "plan": "biped",
    "size": 1,
    "image": "img/mon/101.webp?v=4",
    "back": "img/mon/101_b.webp?v=4",
    "shiny": "img/mon/101_s.webp?v=4",
    "shinyBack": "img/mon/101_sb.webp?v=4"
   },
   "starter": true,
   "expYield": 22
  },
  {
   "id": "m102",
   "no": 87,
   "name": "ワタリオ",
   "types": [
    "normal"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 75,
    "atk": 79,
    "def": 75,
    "spd": 62
   },
   "evo": {
    "to": "m103",
    "level": 36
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
    "steel_02",
    "steel_04",
    "dark_02",
    "dark_04",
    "fighting_02",
    "fighting_03",
    "normal_x17",
    "normal_x10",
    "normal_x07",
    "normal_x11",
    "normal_x09",
    "normal_x16",
    "normal_x04",
    "normal_x08",
    "flying_x11",
    "flying_x03",
    "normal_06",
    "rock_02",
    "rock_07",
    "ghost_03",
    "ghost_07",
    "normal_x12",
    "normal_x02",
    "normal_x05",
    "normal_x03",
    "water_x08",
    "water_x04"
   ],
   "desc": "ひとざとの近くに すむ。げんきな なきごえで なかまを よぶ。",
   "sprite": {
    "seed": 1699750001,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/102.webp?v=4",
    "back": "img/mon/102_b.webp?v=4",
    "shiny": "img/mon/102_s.webp?v=4",
    "shinyBack": "img/mon/102_sb.webp?v=4"
   },
   "expYield": 29
  },
  {
   "id": "m103",
   "no": 88,
   "name": "ワタリオン",
   "types": [
    "normal"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 96,
    "atk": 101,
    "def": 102,
    "spd": 81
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
    "steel_02",
    "steel_04",
    "dark_02",
    "dark_04",
    "fighting_02",
    "fighting_03",
    "normal_x17",
    "normal_x10",
    "normal_x07",
    "normal_x11",
    "normal_x09",
    "normal_x16",
    "normal_x04",
    "normal_x08",
    "flying_x11",
    "flying_x03",
    "normal_06",
    "rock_02",
    "rock_07",
    "ghost_03",
    "ghost_07",
    "normal_x12",
    "normal_x02",
    "normal_x05",
    "normal_x03",
    "water_x08",
    "water_x04",
    "normal_07",
    "electric_01",
    "electric_03",
    "grass_x10",
    "grass_x16"
   ],
   "desc": "ひとざとの近くに すむ。なにを たべても げんき。",
   "sprite": {
    "seed": 1699750001,
    "plan": "biped",
    "size": 3,
    "image": "img/mon/103.webp?v=4",
    "back": "img/mon/103_b.webp?v=4",
    "shiny": "img/mon/103_s.webp?v=4",
    "shinyBack": "img/mon/103_sb.webp?v=4"
   },
   "expYield": 38
  },
  {
   "id": "m104",
   "no": 89,
   "name": "ヒノエリ",
   "types": [
    "fire"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 42,
    "atk": 58,
    "def": 47,
    "spd": 64
   },
   "evo": {
    "to": "m105",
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
    "normal_10",
    "normal_03",
    "normal_08",
    "electric_07",
    "electric_01",
    "dark_04",
    "dark_01",
    "bug_04",
    "bug_08",
    "fire_x07",
    "fire_x17",
    "fire_x01",
    "fire_x05",
    "fire_x10",
    "fire_x04",
    "fire_x06",
    "ice_x06",
    "ice_x03"
   ],
   "desc": "たき火のそばに すむ。たいおんは 400ど いじょう。",
   "sprite": {
    "seed": 1594753200,
    "plan": "quad",
    "size": 1,
    "image": "img/mon/104.webp?v=4",
    "back": "img/mon/104_b.webp?v=4",
    "shiny": "img/mon/104_s.webp?v=4",
    "shinyBack": "img/mon/104_sb.webp?v=4"
   },
   "starter": true,
   "expYield": 21
  },
  {
   "id": "m105",
   "no": 90,
   "name": "カエリエ",
   "types": [
    "fire"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 59,
    "atk": 83,
    "def": 62,
    "spd": 92
   },
   "evo": {
    "to": "m106",
    "level": 34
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
    "normal_03",
    "normal_08",
    "electric_07",
    "electric_01",
    "dark_04",
    "dark_01",
    "bug_04",
    "bug_08",
    "fire_x07",
    "fire_x17",
    "fire_x01",
    "fire_x05",
    "fire_x10",
    "fire_x04",
    "fire_x06",
    "ice_x06",
    "ice_x03",
    "fire_05",
    "fire_06",
    "normal_09",
    "rock_04",
    "rock_02",
    "dark_03",
    "dark_08",
    "fire_x02",
    "fire_x09",
    "fire_x13",
    "fire_x16",
    "fire_x12",
    "normal_x13",
    "normal_x05"
   ],
   "desc": "あたたかい岩場に すむ。たいおんは 400ど いじょう。",
   "sprite": {
    "seed": 1594753200,
    "plan": "quad",
    "size": 2,
    "image": "img/mon/105.webp?v=4",
    "back": "img/mon/105_b.webp?v=4",
    "shiny": "img/mon/105_s.webp?v=4",
    "shinyBack": "img/mon/105_sb.webp?v=4"
   },
   "expYield": 30
  },
  {
   "id": "m106",
   "no": 91,
   "name": "ゴウエリザ",
   "types": [
    "fire"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 76,
    "atk": 109,
    "def": 81,
    "spd": 116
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
    "normal_03",
    "normal_08",
    "electric_07",
    "electric_01",
    "dark_04",
    "dark_01",
    "bug_04",
    "bug_08",
    "fire_x07",
    "fire_x17",
    "fire_x01",
    "fire_x05",
    "fire_x10",
    "fire_x04",
    "fire_x06",
    "ice_x06",
    "ice_x03",
    "fire_05",
    "fire_06",
    "normal_09",
    "rock_04",
    "rock_02",
    "dark_03",
    "dark_08",
    "fire_x02",
    "fire_x09",
    "fire_x13",
    "fire_x16",
    "fire_x12",
    "normal_x13",
    "normal_x05",
    "fire_07",
    "normal_05",
    "dark_05",
    "dark_07",
    "steel_07",
    "steel_04",
    "fire_x15",
    "fairy_x13",
    "fairy_x08"
   ],
   "desc": "かざんのふもとに すむ。しっぽの ほのおは きもちで いろが かわる。",
   "sprite": {
    "seed": 1594753200,
    "plan": "quad",
    "size": 3,
    "image": "img/mon/106.webp?v=4",
    "back": "img/mon/106_b.webp?v=4",
    "shiny": "img/mon/106_s.webp?v=4",
    "shinyBack": "img/mon/106_sb.webp?v=4"
   },
   "expYield": 38
  },
  {
   "id": "m107",
   "no": 92,
   "name": "シェルミ",
   "types": [
    "water"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 55,
    "atk": 50,
    "def": 47,
    "spd": 57
   },
   "evo": {
    "to": "m108",
    "level": 15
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
    "normal_05",
    "electric_07",
    "electric_08",
    "ghost_02",
    "ghost_01",
    "water_x11",
    "water_x02",
    "water_x04",
    "water_x06",
    "water_x17",
    "water_x07",
    "normal_x01",
    "normal_x09"
   ],
   "desc": "きよらかな川に すむ。あめの ひは とても きげんが いい。",
   "sprite": {
    "seed": 529311485,
    "plan": "fish",
    "size": 1,
    "image": "img/mon/107.webp?v=4",
    "back": "img/mon/107_b.webp?v=4",
    "shiny": "img/mon/107_s.webp?v=4",
    "shinyBack": "img/mon/107_sb.webp?v=4"
   },
   "starter": true,
   "expYield": 21
  },
  {
   "id": "m108",
   "no": 93,
   "name": "シェルネ",
   "types": [
    "water"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 77,
    "atk": 69,
    "def": 68,
    "spd": 77
   },
   "evo": {
    "to": "m109",
    "level": 33
   },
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
    "normal_05",
    "electric_07",
    "electric_08",
    "ghost_02",
    "ghost_01",
    "water_x11",
    "water_x02",
    "water_x04",
    "water_x06",
    "water_x17",
    "water_x07",
    "normal_x01",
    "normal_x09",
    "water_04",
    "normal_08",
    "steel_01",
    "steel_05",
    "ground_01",
    "ground_02",
    "grass_03",
    "grass_09",
    "water_x10",
    "water_x03",
    "water_x13",
    "water_x16",
    "dark_x11",
    "dark_x08"
   ],
   "desc": "きよらかな川に すむ。あめの ひは とても きげんが いい。",
   "sprite": {
    "seed": 529311485,
    "plan": "fish",
    "size": 2,
    "image": "img/mon/108.webp?v=4",
    "back": "img/mon/108_b.webp?v=4",
    "shiny": "img/mon/108_s.webp?v=4",
    "shinyBack": "img/mon/108_sb.webp?v=4"
   },
   "expYield": 29
  },
  {
   "id": "m109",
   "no": 94,
   "name": "シェルネイド",
   "types": [
    "water"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 98,
    "atk": 88,
    "def": 80,
    "spd": 104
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
    "normal_04",
    "normal_09",
    "normal_05",
    "electric_07",
    "electric_08",
    "ghost_02",
    "ghost_01",
    "water_x11",
    "water_x02",
    "water_x04",
    "water_x06",
    "water_x17",
    "water_x07",
    "normal_x01",
    "normal_x09",
    "water_04",
    "normal_08",
    "steel_01",
    "steel_05",
    "ground_01",
    "ground_02",
    "grass_03",
    "grass_09",
    "water_x10",
    "water_x03",
    "water_x13",
    "water_x16",
    "dark_x11",
    "dark_x08",
    "water_06",
    "normal_02",
    "dark_05",
    "dark_08",
    "water_x08",
    "water_x05",
    "water_x15",
    "water_x09",
    "water_x12",
    "dark_x13",
    "dark_x12"
   ],
   "desc": "みずうみに すむ。みずを はじく つやつやの ひふ。",
   "sprite": {
    "seed": 529311485,
    "plan": "fish",
    "size": 3,
    "image": "img/mon/109.webp?v=4",
    "back": "img/mon/109_b.webp?v=4",
    "shiny": "img/mon/109_s.webp?v=4",
    "shinyBack": "img/mon/109_sb.webp?v=4"
   },
   "expYield": 37
  },
  {
   "id": "m110",
   "no": 95,
   "name": "ライミミ",
   "types": [
    "electric"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 48,
    "atk": 45,
    "def": 45,
    "spd": 71
   },
   "evo": {
    "to": "m111",
    "level": 17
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
    "normal_03",
    "normal_05",
    "steel_07",
    "steel_04",
    "fighting_03",
    "fighting_08",
    "electric_x10",
    "electric_x05",
    "electric_x08",
    "electric_x04",
    "electric_x01",
    "electric_x07",
    "electric_x03",
    "electric_x17",
    "fire_x05",
    "fire_x03"
   ],
   "desc": "かみなり雲の下に すむ。ふれると ピリッと しびれる。",
   "sprite": {
    "seed": 1680756517,
    "plan": "biped",
    "size": 1,
    "image": "img/mon/110.webp?v=4",
    "back": "img/mon/110_b.webp?v=4",
    "shiny": "img/mon/110_s.webp?v=4",
    "shinyBack": "img/mon/110_sb.webp?v=4"
   },
   "starter": true,
   "expYield": 21
  },
  {
   "id": "m111",
   "no": 96,
   "name": "ライラビ",
   "types": [
    "electric"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 68,
    "atk": 60,
    "def": 64,
    "spd": 98
   },
   "evo": {
    "to": "m112",
    "level": 30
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
    "normal_03",
    "normal_05",
    "steel_07",
    "steel_04",
    "fighting_03",
    "fighting_08",
    "electric_x10",
    "electric_x05",
    "electric_x08",
    "electric_x04",
    "electric_x01",
    "electric_x07",
    "electric_x03",
    "electric_x17",
    "fire_x05",
    "fire_x03",
    "electric_05",
    "normal_04",
    "normal_08",
    "fighting_05",
    "fighting_02",
    "ice_07",
    "ice_04",
    "fairy_04",
    "fairy_07",
    "electric_x09",
    "grass_x06",
    "grass_x17"
   ],
   "desc": "でんせんの上に すむ。ふれると ピリッと しびれる。",
   "sprite": {
    "seed": 1680756517,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/111.webp?v=4",
    "back": "img/mon/111_b.webp?v=4",
    "shiny": "img/mon/111_s.webp?v=4",
    "shinyBack": "img/mon/111_sb.webp?v=4"
   },
   "expYield": 29
  },
  {
   "id": "m112",
   "no": 97,
   "name": "ライラビオン",
   "types": [
    "electric"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 88,
    "atk": 84,
    "def": 84,
    "spd": 128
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
    "normal_03",
    "normal_05",
    "steel_07",
    "steel_04",
    "fighting_03",
    "fighting_08",
    "electric_x10",
    "electric_x05",
    "electric_x08",
    "electric_x04",
    "electric_x01",
    "electric_x07",
    "electric_x03",
    "electric_x17",
    "fire_x05",
    "fire_x03",
    "electric_05",
    "normal_04",
    "normal_08",
    "fighting_05",
    "fighting_02",
    "ice_07",
    "ice_04",
    "fairy_04",
    "fairy_07",
    "electric_x09",
    "grass_x06",
    "grass_x17",
    "electric_06",
    "psychic_03",
    "psychic_01",
    "ghost_05",
    "ghost_04",
    "electric_x02",
    "electric_x13",
    "electric_x14",
    "flying_x09",
    "flying_x01"
   ],
   "desc": "はつでんしょに すむ。かみなりの よるは おおはしゃぎ。",
   "sprite": {
    "seed": 1680756517,
    "plan": "biped",
    "size": 3,
    "image": "img/mon/112.webp?v=4",
    "back": "img/mon/112_b.webp?v=4",
    "shiny": "img/mon/112_s.webp?v=4",
    "shinyBack": "img/mon/112_sb.webp?v=4"
   },
   "expYield": 38
  },
  {
   "id": "m113",
   "no": 98,
   "name": "メブパ",
   "types": [
    "grass"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 49,
    "atk": 50,
    "def": 59,
    "spd": 54
   },
   "evo": {
    "to": "m114",
    "level": 17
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
    "normal_09",
    "normal_08",
    "normal_04",
    "rock_05",
    "rock_07",
    "ghost_08",
    "ghost_02",
    "grass_x06",
    "grass_x17",
    "grass_x01",
    "grass_x04",
    "grass_x11",
    "grass_x05",
    "ghost_x10",
    "ghost_x07"
   ],
   "desc": "ふかい森に すむ。ねむると からだから あまい においが する。",
   "sprite": {
    "seed": 648187537,
    "plan": "biped",
    "size": 1,
    "image": "img/mon/113.webp?v=4",
    "back": "img/mon/113_b.webp?v=4",
    "shiny": "img/mon/113_s.webp?v=4",
    "shinyBack": "img/mon/113_sb.webp?v=4"
   },
   "starter": true,
   "expYield": 21
  },
  {
   "id": "m114",
   "no": 99,
   "name": "モリパル",
   "types": [
    "grass"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 70,
    "atk": 71,
    "def": 81,
    "spd": 77
   },
   "evo": {
    "to": "m115",
    "level": 31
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
    "normal_09",
    "normal_08",
    "normal_04",
    "rock_05",
    "rock_07",
    "ghost_08",
    "ghost_02",
    "grass_x06",
    "grass_x17",
    "grass_x01",
    "grass_x04",
    "grass_x11",
    "grass_x05",
    "ghost_x10",
    "ghost_x07",
    "grass_06",
    "normal_02",
    "psychic_05",
    "psychic_02",
    "grass_x16",
    "grass_x03",
    "grass_x13",
    "grass_x07",
    "bug_x05",
    "bug_x09"
   ],
   "desc": "ふかい森に すむ。せなかの はっぱで ひかりを たべる。",
   "sprite": {
    "seed": 648187537,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/114.webp?v=4",
    "back": "img/mon/114_b.webp?v=4",
    "shiny": "img/mon/114_s.webp?v=4",
    "shinyBack": "img/mon/114_sb.webp?v=4"
   },
   "expYield": 30
  },
  {
   "id": "m115",
   "no": 100,
   "name": "ジュカパル",
   "types": [
    "grass"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 86,
    "atk": 94,
    "def": 102,
    "spd": 95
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
    "normal_09",
    "normal_08",
    "normal_04",
    "rock_05",
    "rock_07",
    "ghost_08",
    "ghost_02",
    "grass_x06",
    "grass_x17",
    "grass_x01",
    "grass_x04",
    "grass_x11",
    "grass_x05",
    "ghost_x10",
    "ghost_x07",
    "grass_06",
    "normal_02",
    "psychic_05",
    "psychic_02",
    "grass_x16",
    "grass_x03",
    "grass_x13",
    "grass_x07",
    "bug_x05",
    "bug_x09",
    "grass_07",
    "normal_10",
    "normal_03",
    "dark_03",
    "dark_07",
    "electric_07",
    "electric_03",
    "grass_x14",
    "grass_x09",
    "grass_x12",
    "rock_x08",
    "rock_x09"
   ],
   "desc": "こけむした林に すむ。せなかの はっぱで ひかりを たべる。",
   "sprite": {
    "seed": 648187537,
    "plan": "biped",
    "size": 3,
    "image": "img/mon/115.webp?v=4",
    "back": "img/mon/115_b.webp?v=4",
    "shiny": "img/mon/115_s.webp?v=4",
    "shinyBack": "img/mon/115_sb.webp?v=4"
   },
   "expYield": 38
  },
  {
   "id": "m116",
   "no": 101,
   "name": "ユキヒョ",
   "types": [
    "ice"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 47,
    "atk": 54,
    "def": 49,
    "spd": 57
   },
   "evo": {
    "to": "m117",
    "level": 15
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
    "normal_04",
    "normal_08",
    "psychic_02",
    "psychic_07",
    "ghost_04",
    "ghost_03",
    "fighting_02",
    "fighting_01",
    "ice_x05",
    "ice_x01",
    "ice_x11",
    "ice_x04",
    "ice_x08",
    "water_x04",
    "water_x02"
   ],
   "desc": "こおった湖に すむ。ゆきを まとって すがたを かくす。",
   "sprite": {
    "seed": 1561023253,
    "plan": "blob",
    "size": 1,
    "image": "img/mon/116.webp?v=4",
    "back": "img/mon/116_b.webp?v=4",
    "shiny": "img/mon/116_s.webp?v=4",
    "shinyBack": "img/mon/116_sb.webp?v=4"
   },
   "starter": true,
   "expYield": 21
  },
  {
   "id": "m117",
   "no": 102,
   "name": "ヒョウセツ",
   "types": [
    "ice"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 63,
    "atk": 77,
    "def": 67,
    "spd": 75
   },
   "evo": {
    "to": "m118",
    "level": 36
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
    "normal_04",
    "normal_08",
    "psychic_02",
    "psychic_07",
    "ghost_04",
    "ghost_03",
    "fighting_02",
    "fighting_01",
    "ice_x05",
    "ice_x01",
    "ice_x11",
    "ice_x04",
    "ice_x08",
    "water_x04",
    "water_x02",
    "ice_05",
    "normal_05",
    "normal_03",
    "fire_09",
    "fire_03",
    "ghost_02",
    "ghost_05",
    "ice_x02",
    "ice_x09",
    "ice_x10",
    "ice_x07",
    "rock_x05",
    "rock_x04"
   ],
   "desc": "つめたい洞窟に すむ。からだの けっしょうは とけない。",
   "sprite": {
    "seed": 1561023253,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/117.webp?v=4",
    "back": "img/mon/117_b.webp?v=4",
    "shiny": "img/mon/117_s.webp?v=4",
    "shinyBack": "img/mon/117_sb.webp?v=4"
   },
   "expYield": 28
  },
  {
   "id": "m118",
   "no": 103,
   "name": "レイヒョウガ",
   "types": [
    "ice"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 82,
    "atk": 100,
    "def": 92,
    "spd": 105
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
    "normal_04",
    "normal_08",
    "psychic_02",
    "psychic_07",
    "ghost_04",
    "ghost_03",
    "fighting_02",
    "fighting_01",
    "ice_x05",
    "ice_x01",
    "ice_x11",
    "ice_x04",
    "ice_x08",
    "water_x04",
    "water_x02",
    "ice_05",
    "normal_05",
    "normal_03",
    "fire_09",
    "fire_03",
    "ghost_02",
    "ghost_05",
    "ice_x02",
    "ice_x09",
    "ice_x10",
    "ice_x07",
    "rock_x05",
    "rock_x04",
    "ice_06",
    "normal_10",
    "electric_03",
    "electric_08",
    "dark_02",
    "dark_07",
    "ghost_07",
    "ice_x12",
    "ice_x06",
    "ice_x17",
    "fairy_x16",
    "fairy_x07"
   ],
   "desc": "ひょうがの裂け目に すむ。あたたかい ばしょが にがて。",
   "sprite": {
    "seed": 1561023253,
    "plan": "blob",
    "size": 3,
    "image": "img/mon/118.webp?v=4",
    "back": "img/mon/118_b.webp?v=4",
    "shiny": "img/mon/118_s.webp?v=4",
    "shinyBack": "img/mon/118_sb.webp?v=4"
   },
   "expYield": 38
  },
  {
   "id": "m119",
   "no": 104,
   "name": "ケリカン",
   "types": [
    "fighting"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 62,
    "atk": 59,
    "def": 53,
    "spd": 46
   },
   "evo": {
    "to": "m120",
    "level": 14
   },
   "stage": 1,
   "learnset": [
    "fighting_01",
    "fighting_02",
    "fighting_03",
    "fighting_04",
    "fighting_08",
    "normal_02",
    "normal_08",
    "normal_03",
    "ice_07",
    "ice_04",
    "dark_02",
    "dark_01",
    "fighting_x17",
    "fighting_x06",
    "fighting_x11",
    "fighting_x08",
    "fighting_x07",
    "fighting_x04",
    "fairy_x09",
    "fairy_x07"
   ],
   "desc": "がけの上に すむ。きんにくが じまん。",
   "sprite": {
    "seed": 1684010268,
    "plan": "biped",
    "size": 1,
    "image": "img/mon/119.webp?v=4",
    "back": "img/mon/119_b.webp?v=4",
    "shiny": "img/mon/119_s.webp?v=4",
    "shinyBack": "img/mon/119_sb.webp?v=4"
   },
   "starter": true,
   "expYield": 22
  },
  {
   "id": "m120",
   "no": 105,
   "name": "ケンガル",
   "types": [
    "fighting"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 82,
    "atk": 79,
    "def": 76,
    "spd": 61
   },
   "evo": {
    "to": "m121",
    "level": 34
   },
   "stage": 2,
   "learnset": [
    "fighting_01",
    "fighting_02",
    "fighting_03",
    "fighting_04",
    "fighting_08",
    "normal_02",
    "normal_08",
    "normal_03",
    "ice_07",
    "ice_04",
    "dark_02",
    "dark_01",
    "fighting_x17",
    "fighting_x06",
    "fighting_x11",
    "fighting_x08",
    "fighting_x07",
    "fighting_x04",
    "fairy_x09",
    "fairy_x07",
    "fighting_05",
    "fighting_06",
    "normal_09",
    "normal_06",
    "fire_02",
    "fire_04",
    "fighting_x09",
    "fighting_x03",
    "fighting_x05",
    "fighting_x10",
    "fighting_x13",
    "flying_x08",
    "flying_x03"
   ],
   "desc": "たきつぼに すむ。しゅぎょうの ために たびを する。",
   "sprite": {
    "seed": 1684010268,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/120.webp?v=4",
    "back": "img/mon/120_b.webp?v=4",
    "shiny": "img/mon/120_s.webp?v=4",
    "shinyBack": "img/mon/120_sb.webp?v=4"
   },
   "expYield": 30
  },
  {
   "id": "m121",
   "no": 106,
   "name": "ゴウガルド",
   "types": [
    "fighting"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 110,
    "atk": 101,
    "def": 92,
    "spd": 79
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "fighting_01",
    "fighting_02",
    "fighting_03",
    "fighting_04",
    "fighting_08",
    "normal_02",
    "normal_08",
    "normal_03",
    "ice_07",
    "ice_04",
    "dark_02",
    "dark_01",
    "fighting_x17",
    "fighting_x06",
    "fighting_x11",
    "fighting_x08",
    "fighting_x07",
    "fighting_x04",
    "fairy_x09",
    "fairy_x07",
    "fighting_05",
    "fighting_06",
    "normal_09",
    "normal_06",
    "fire_02",
    "fire_04",
    "fighting_x09",
    "fighting_x03",
    "fighting_x05",
    "fighting_x10",
    "fighting_x13",
    "flying_x08",
    "flying_x03",
    "fighting_07",
    "normal_05",
    "grass_06",
    "grass_04",
    "ground_01",
    "ground_05",
    "fighting_x14",
    "fighting_x12",
    "electric_x08",
    "electric_x07"
   ],
   "desc": "がけの上に すむ。つよい あいてを みると わくわくする。",
   "sprite": {
    "seed": 1684010268,
    "plan": "biped",
    "size": 3,
    "image": "img/mon/121.webp?v=4",
    "back": "img/mon/121_b.webp?v=4",
    "shiny": "img/mon/121_s.webp?v=4",
    "shinyBack": "img/mon/121_sb.webp?v=4"
   },
   "expYield": 38
  },
  {
   "id": "m122",
   "no": 107,
   "name": "ドクイモ",
   "types": [
    "poison"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 54,
    "atk": 58,
    "def": 52,
    "spd": 54
   },
   "evo": {
    "to": "m123",
    "level": 18
   },
   "stage": 1,
   "learnset": [
    "poison_01",
    "poison_02",
    "poison_03",
    "poison_06",
    "poison_07",
    "normal_09",
    "normal_08",
    "normal_10",
    "ice_02",
    "ice_07",
    "psychic_04",
    "psychic_01",
    "poison_x16",
    "poison_x04",
    "poison_x07",
    "poison_x10",
    "poison_x06",
    "poison_x02",
    "fairy_x02",
    "fairy_x03"
   ],
   "desc": "くらい下水道に すむ。どくガスで みを まもる。",
   "sprite": {
    "seed": 834114199,
    "plan": "blob",
    "size": 1,
    "image": "img/mon/122.webp?v=4",
    "back": "img/mon/122_b.webp?v=4",
    "shiny": "img/mon/122_s.webp?v=4",
    "shinyBack": "img/mon/122_sb.webp?v=4"
   },
   "starter": true,
   "expYield": 22
  },
  {
   "id": "m123",
   "no": 108,
   "name": "ドクエリ",
   "types": [
    "poison"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 72,
    "atk": 83,
    "def": 73,
    "spd": 76
   },
   "evo": {
    "to": "m124",
    "level": 33
   },
   "stage": 2,
   "learnset": [
    "poison_01",
    "poison_02",
    "poison_03",
    "poison_06",
    "poison_07",
    "normal_09",
    "normal_08",
    "normal_10",
    "ice_02",
    "ice_07",
    "psychic_04",
    "psychic_01",
    "poison_x16",
    "poison_x04",
    "poison_x07",
    "poison_x10",
    "poison_x06",
    "poison_x02",
    "fairy_x02",
    "fairy_x03",
    "poison_04",
    "normal_01",
    "fire_01",
    "fire_04",
    "rock_03",
    "rock_04",
    "poison_x08",
    "poison_x13",
    "poison_x12",
    "grass_x10",
    "grass_x13"
   ],
   "desc": "ぬまちに すむ。からだの もようは もうどくの しるし。",
   "sprite": {
    "seed": 834114199,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/123.webp?v=4",
    "back": "img/mon/123_b.webp?v=4",
    "shiny": "img/mon/123_s.webp?v=4",
    "shinyBack": "img/mon/123_sb.webp?v=4"
   },
   "expYield": 30
  },
  {
   "id": "m124",
   "no": 109,
   "name": "モウドクリア",
   "types": [
    "poison"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 100,
    "atk": 105,
    "def": 97,
    "spd": 97
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "poison_01",
    "poison_02",
    "poison_03",
    "poison_06",
    "poison_07",
    "normal_09",
    "normal_08",
    "normal_10",
    "ice_02",
    "ice_07",
    "psychic_04",
    "psychic_01",
    "poison_x16",
    "poison_x04",
    "poison_x07",
    "poison_x10",
    "poison_x06",
    "poison_x02",
    "fairy_x02",
    "fairy_x03",
    "poison_04",
    "normal_01",
    "fire_01",
    "fire_04",
    "rock_03",
    "rock_04",
    "poison_x08",
    "poison_x13",
    "poison_x12",
    "grass_x10",
    "grass_x13",
    "poison_05",
    "normal_03",
    "normal_05",
    "dragon_01",
    "dragon_07",
    "ghost_02",
    "ghost_04",
    "poison_x17",
    "bug_x11",
    "bug_x02"
   ],
   "desc": "ぬまちに すむ。どくガスで みを まもる。",
   "sprite": {
    "seed": 834114199,
    "plan": "blob",
    "size": 3,
    "image": "img/mon/124.webp?v=4",
    "back": "img/mon/124_b.webp?v=4",
    "shiny": "img/mon/124_s.webp?v=4",
    "shinyBack": "img/mon/124_sb.webp?v=4"
   },
   "expYield": 40
  },
  {
   "id": "m125",
   "no": 110,
   "name": "スナネズ",
   "types": [
    "ground"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 60,
    "atk": 57,
    "def": 55,
    "spd": 44
   },
   "evo": {
    "to": "m126",
    "level": 16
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
    "normal_09",
    "fire_01",
    "fire_03",
    "dark_02",
    "dark_07",
    "ground_x11",
    "ground_x08",
    "ground_x09",
    "ground_x04",
    "ground_x07",
    "ground_x17",
    "ground_x01",
    "fighting_x02",
    "fighting_x08"
   ],
   "desc": "がけの地層に すむ。じしんを よちできる という。",
   "sprite": {
    "seed": 129243391,
    "plan": "biped",
    "size": 1,
    "image": "img/mon/125.webp?v=4",
    "back": "img/mon/125_b.webp?v=4",
    "shiny": "img/mon/125_s.webp?v=4",
    "shinyBack": "img/mon/125_sb.webp?v=4"
   },
   "starter": true,
   "expYield": 22
  },
  {
   "id": "m126",
   "no": 111,
   "name": "サバネズ",
   "types": [
    "ground"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 84,
    "atk": 77,
    "def": 78,
    "spd": 62
   },
   "evo": {
    "to": "m127",
    "level": 35
   },
   "stage": 2,
   "learnset": [
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_07",
    "normal_10",
    "normal_08",
    "normal_09",
    "fire_01",
    "fire_03",
    "dark_02",
    "dark_07",
    "ground_x11",
    "ground_x08",
    "ground_x09",
    "ground_x04",
    "ground_x07",
    "ground_x17",
    "ground_x01",
    "fighting_x02",
    "fighting_x08",
    "ground_05",
    "normal_06",
    "normal_02",
    "electric_01",
    "electric_08",
    "poison_06",
    "poison_04",
    "ground_x06",
    "ground_x10",
    "ground_x16",
    "ground_x02",
    "bug_x10",
    "bug_x08"
   ],
   "desc": "すなはまに すむ。じしんを よちできる という。",
   "sprite": {
    "seed": 129243391,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/126.webp?v=4",
    "back": "img/mon/126_b.webp?v=4",
    "shiny": "img/mon/126_s.webp?v=4",
    "shinyBack": "img/mon/126_sb.webp?v=4"
   },
   "expYield": 30
  },
  {
   "id": "m127",
   "no": 112,
   "name": "ドサネズム",
   "types": [
    "ground"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 110,
    "atk": 104,
    "def": 95,
    "spd": 79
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
    "normal_08",
    "normal_09",
    "fire_01",
    "fire_03",
    "dark_02",
    "dark_07",
    "ground_x11",
    "ground_x08",
    "ground_x09",
    "ground_x04",
    "ground_x07",
    "ground_x17",
    "ground_x01",
    "fighting_x02",
    "fighting_x08",
    "ground_05",
    "normal_06",
    "normal_02",
    "electric_01",
    "electric_08",
    "poison_06",
    "poison_04",
    "ground_x06",
    "ground_x10",
    "ground_x16",
    "ground_x02",
    "bug_x10",
    "bug_x08",
    "ground_06",
    "normal_05",
    "normal_04",
    "fairy_06",
    "fairy_04",
    "steel_03",
    "steel_01",
    "poison_07",
    "poison_03",
    "ground_x05",
    "ground_x15",
    "ground_x03",
    "ground_x12",
    "water_x11",
    "water_x16"
   ],
   "desc": "がけの地層に すむ。じしんを よちできる という。",
   "sprite": {
    "seed": 129243391,
    "plan": "biped",
    "size": 3,
    "image": "img/mon/127.webp?v=4",
    "back": "img/mon/127_b.webp?v=4",
    "shiny": "img/mon/127_s.webp?v=4",
    "shinyBack": "img/mon/127_sb.webp?v=4"
   },
   "expYield": 39
  },
  {
   "id": "m128",
   "no": 113,
   "name": "ソラヒナ",
   "types": [
    "flying"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 44,
    "atk": 61,
    "def": 44,
    "spd": 57
   },
   "evo": {
    "to": "m129",
    "level": 15
   },
   "stage": 1,
   "learnset": [
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_07",
    "normal_09",
    "normal_03",
    "normal_10",
    "ice_04",
    "ice_08",
    "steel_01",
    "steel_07",
    "ghost_02",
    "ghost_03",
    "flying_x01",
    "flying_x11",
    "flying_x06",
    "flying_x08",
    "flying_x09",
    "fire_x04",
    "fire_x10"
   ],
   "desc": "がけの巣に すむ。たかい ところから えものを さがす。",
   "sprite": {
    "seed": 1714506379,
    "plan": "bird",
    "size": 1,
    "image": "img/mon/128.webp?v=4",
    "back": "img/mon/128_b.webp?v=4",
    "shiny": "img/mon/128_s.webp?v=4",
    "shinyBack": "img/mon/128_sb.webp?v=4"
   },
   "starter": true,
   "expYield": 21
  },
  {
   "id": "m129",
   "no": 114,
   "name": "カゼドリ",
   "types": [
    "flying"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 58,
    "atk": 87,
    "def": 58,
    "spd": 81
   },
   "evo": {
    "to": "m130",
    "level": 35
   },
   "stage": 2,
   "learnset": [
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_07",
    "normal_09",
    "normal_03",
    "normal_10",
    "ice_04",
    "ice_08",
    "steel_01",
    "steel_07",
    "ghost_02",
    "ghost_03",
    "flying_x01",
    "flying_x11",
    "flying_x06",
    "flying_x08",
    "flying_x09",
    "fire_x04",
    "fire_x10",
    "flying_05",
    "normal_04",
    "grass_03",
    "grass_06",
    "fairy_06",
    "fairy_01",
    "flying_x03",
    "flying_x13",
    "flying_x05",
    "flying_x16",
    "rock_x17",
    "rock_x02"
   ],
   "desc": "ひろい草原の上空に すむ。たかい ところから えものを さがす。",
   "sprite": {
    "seed": 1714506379,
    "plan": "bird",
    "size": 2,
    "image": "img/mon/129.webp?v=4",
    "back": "img/mon/129_b.webp?v=4",
    "shiny": "img/mon/129_s.webp?v=4",
    "shinyBack": "img/mon/129_sb.webp?v=4"
   },
   "expYield": 28
  },
  {
   "id": "m130",
   "no": 115,
   "name": "テンヨクオウ",
   "types": [
    "flying"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 78,
    "atk": 108,
    "def": 77,
    "spd": 107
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
    "normal_03",
    "normal_10",
    "ice_04",
    "ice_08",
    "steel_01",
    "steel_07",
    "ghost_02",
    "ghost_03",
    "flying_x01",
    "flying_x11",
    "flying_x06",
    "flying_x08",
    "flying_x09",
    "fire_x04",
    "fire_x10",
    "flying_05",
    "normal_04",
    "grass_03",
    "grass_06",
    "fairy_06",
    "fairy_01",
    "flying_x03",
    "flying_x13",
    "flying_x05",
    "flying_x16",
    "rock_x17",
    "rock_x02",
    "flying_06",
    "normal_02",
    "dragon_01",
    "dragon_02",
    "grass_05",
    "grass_01",
    "fighting_03",
    "fighting_08",
    "flying_x04",
    "flying_x02",
    "flying_x17",
    "steel_x12",
    "steel_x09"
   ],
   "desc": "ひろい草原の上空に すむ。はねの おとが ここちよい。",
   "sprite": {
    "seed": 1714506379,
    "plan": "bird",
    "size": 3,
    "image": "img/mon/130.webp?v=4",
    "back": "img/mon/130_b.webp?v=4",
    "shiny": "img/mon/130_s.webp?v=4",
    "shinyBack": "img/mon/130_sb.webp?v=4"
   },
   "expYield": 37
  },
  {
   "id": "m131",
   "no": 116,
   "name": "ネンイカ",
   "types": [
    "psychic"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 55,
    "atk": 51,
    "def": 53,
    "spd": 55
   },
   "evo": {
    "to": "m132",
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
    "normal_04",
    "normal_08",
    "normal_05",
    "steel_01",
    "steel_02",
    "fire_09",
    "fire_02",
    "psychic_x03",
    "psychic_x05",
    "psychic_x08",
    "psychic_x07",
    "psychic_x01",
    "psychic_x11",
    "psychic_x10",
    "psychic_x16",
    "ghost_x05",
    "ghost_x17"
   ],
   "desc": "ふるい図書館に すむ。めを とじて めいそうを する。",
   "sprite": {
    "seed": 203173291,
    "plan": "biped",
    "size": 1,
    "image": "img/mon/131.webp?v=4",
    "back": "img/mon/131_b.webp?v=4",
    "shiny": "img/mon/131_s.webp?v=4",
    "shinyBack": "img/mon/131_sb.webp?v=4"
   },
   "starter": true,
   "expYield": 21
  },
  {
   "id": "m132",
   "no": 117,
   "name": "シンリカ",
   "types": [
    "psychic"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 75,
    "atk": 74,
    "def": 71,
    "spd": 77
   },
   "evo": {
    "to": "m133",
    "level": 35
   },
   "stage": 2,
   "learnset": [
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_07",
    "psychic_08",
    "normal_04",
    "normal_08",
    "normal_05",
    "steel_01",
    "steel_02",
    "fire_09",
    "fire_02",
    "psychic_x03",
    "psychic_x05",
    "psychic_x08",
    "psychic_x07",
    "psychic_x01",
    "psychic_x11",
    "psychic_x10",
    "psychic_x16",
    "ghost_x05",
    "ghost_x17",
    "psychic_05",
    "normal_10",
    "normal_03",
    "ground_02",
    "ground_07",
    "poison_03",
    "poison_02",
    "psychic_x13",
    "psychic_x04",
    "psychic_x12",
    "flying_x13",
    "flying_x17"
   ],
   "desc": "ほしのみえる丘に すむ。ねんりきで ものを うかせる。",
   "sprite": {
    "seed": 203173291,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/132.webp?v=4",
    "back": "img/mon/132_b.webp?v=4",
    "shiny": "img/mon/132_s.webp?v=4",
    "shinyBack": "img/mon/132_sb.webp?v=4"
   },
   "expYield": 30
  },
  {
   "id": "m133",
   "no": 118,
   "name": "ラセンリカ",
   "types": [
    "psychic"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 95,
    "atk": 93,
    "def": 90,
    "spd": 99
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
    "normal_04",
    "normal_08",
    "normal_05",
    "steel_01",
    "steel_02",
    "fire_09",
    "fire_02",
    "psychic_x03",
    "psychic_x05",
    "psychic_x08",
    "psychic_x07",
    "psychic_x01",
    "psychic_x11",
    "psychic_x10",
    "psychic_x16",
    "ghost_x05",
    "ghost_x17",
    "psychic_05",
    "normal_10",
    "normal_03",
    "ground_02",
    "ground_07",
    "poison_03",
    "poison_02",
    "psychic_x13",
    "psychic_x04",
    "psychic_x12",
    "flying_x13",
    "flying_x17",
    "psychic_06",
    "normal_09",
    "electric_07",
    "electric_01",
    "ghost_07",
    "ghost_03",
    "psychic_x06",
    "psychic_x02",
    "psychic_x17",
    "ground_x10",
    "ground_x01"
   ],
   "desc": "ほしのみえる丘に すむ。ねんりきで ものを うかせる。",
   "sprite": {
    "seed": 203173291,
    "plan": "biped",
    "size": 3,
    "image": "img/mon/133.webp?v=4",
    "back": "img/mon/133_b.webp?v=4",
    "shiny": "img/mon/133_s.webp?v=4",
    "shinyBack": "img/mon/133_sb.webp?v=4"
   },
   "expYield": 38
  },
  {
   "id": "m134",
   "no": 119,
   "name": "ツノコロ",
   "types": [
    "bug"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 45,
    "atk": 56,
    "def": 56,
    "spd": 60
   },
   "evo": {
    "to": "m135",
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
    "normal_05",
    "normal_04",
    "normal_02",
    "rock_03",
    "rock_05",
    "water_07",
    "water_05",
    "bug_x08",
    "bug_x06",
    "bug_x02",
    "bug_x11",
    "bug_x07",
    "bug_x17",
    "bug_x01",
    "psychic_x02",
    "psychic_x08"
   ],
   "desc": "じゅえきのでる木に すむ。じゅえきを もとめて あつまる。",
   "sprite": {
    "seed": 1216323621,
    "plan": "blob",
    "size": 1,
    "image": "img/mon/134.webp?v=4",
    "back": "img/mon/134_b.webp?v=4",
    "shiny": "img/mon/134_s.webp?v=4",
    "shinyBack": "img/mon/134_sb.webp?v=4"
   },
   "starter": true,
   "expYield": 22
  },
  {
   "id": "m135",
   "no": 120,
   "name": "カブトノ",
   "types": [
    "bug"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 61,
    "atk": 78,
    "def": 78,
    "spd": 81
   },
   "evo": {
    "to": "m136",
    "level": 32
   },
   "stage": 2,
   "learnset": [
    "bug_01",
    "bug_02",
    "bug_03",
    "bug_04",
    "bug_07",
    "bug_08",
    "normal_05",
    "normal_04",
    "normal_02",
    "rock_03",
    "rock_05",
    "water_07",
    "water_05",
    "bug_x08",
    "bug_x06",
    "bug_x02",
    "bug_x11",
    "bug_x07",
    "bug_x17",
    "bug_x01",
    "psychic_x02",
    "psychic_x08",
    "bug_05",
    "normal_06",
    "normal_10",
    "normal_03",
    "dark_07",
    "dark_05",
    "bug_x03",
    "bug_x09",
    "bug_x16",
    "bug_x13",
    "normal_x12",
    "normal_x16"
   ],
   "desc": "はなばたけに すむ。かたい からで みを まもる。",
   "sprite": {
    "seed": 1216323621,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/135.webp?v=4",
    "back": "img/mon/135_b.webp?v=4",
    "shiny": "img/mon/135_s.webp?v=4",
    "shinyBack": "img/mon/135_sb.webp?v=4"
   },
   "expYield": 30
  },
  {
   "id": "m136",
   "no": 121,
   "name": "オウカブト",
   "types": [
    "bug"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 78,
    "atk": 99,
    "def": 105,
    "spd": 110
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
    "normal_05",
    "normal_04",
    "normal_02",
    "rock_03",
    "rock_05",
    "water_07",
    "water_05",
    "bug_x08",
    "bug_x06",
    "bug_x02",
    "bug_x11",
    "bug_x07",
    "bug_x17",
    "bug_x01",
    "psychic_x02",
    "psychic_x08",
    "bug_05",
    "normal_06",
    "normal_10",
    "normal_03",
    "dark_07",
    "dark_05",
    "bug_x03",
    "bug_x09",
    "bug_x16",
    "bug_x13",
    "normal_x12",
    "normal_x16",
    "bug_06",
    "normal_09",
    "poison_02",
    "poison_01",
    "rock_02",
    "rock_07",
    "bug_x12",
    "grass_x10",
    "grass_x12"
   ],
   "desc": "はなばたけに すむ。じゅえきを もとめて あつまる。",
   "sprite": {
    "seed": 1216323621,
    "plan": "blob",
    "size": 3,
    "image": "img/mon/136.webp?v=4",
    "back": "img/mon/136_b.webp?v=4",
    "shiny": "img/mon/136_s.webp?v=4",
    "shinyBack": "img/mon/136_sb.webp?v=4"
   },
   "expYield": 39
  },
  {
   "id": "m137",
   "no": 122,
   "name": "イワウリ",
   "types": [
    "rock"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 57,
    "atk": 48,
    "def": 67,
    "spd": 35
   },
   "evo": {
    "to": "m138",
    "level": 16
   },
   "stage": 1,
   "learnset": [
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_05",
    "rock_07",
    "normal_03",
    "normal_09",
    "normal_01",
    "psychic_08",
    "psychic_02",
    "flying_03",
    "flying_04",
    "rock_x03",
    "rock_x17",
    "rock_x08",
    "rock_x10",
    "rock_x07",
    "rock_x01",
    "rock_x04",
    "bug_x03",
    "bug_x11"
   ],
   "desc": "いせきに すむ。いわを たべて おおきくなる。",
   "sprite": {
    "seed": 1261012783,
    "plan": "blob",
    "size": 1,
    "image": "img/mon/137.webp?v=4",
    "back": "img/mon/137_b.webp?v=4",
    "shiny": "img/mon/137_s.webp?v=4",
    "shinyBack": "img/mon/137_sb.webp?v=4"
   },
   "starter": true,
   "expYield": 21
  },
  {
   "id": "m138",
   "no": 123,
   "name": "ガンボア",
   "types": [
    "rock"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 75,
    "atk": 66,
    "def": 92,
    "spd": 48
   },
   "evo": {
    "to": "m139",
    "level": 32
   },
   "stage": 2,
   "learnset": [
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_05",
    "rock_07",
    "normal_03",
    "normal_09",
    "normal_01",
    "psychic_08",
    "psychic_02",
    "flying_03",
    "flying_04",
    "rock_x03",
    "rock_x17",
    "rock_x08",
    "rock_x10",
    "rock_x07",
    "rock_x01",
    "rock_x04",
    "bug_x03",
    "bug_x11",
    "rock_04",
    "normal_05",
    "normal_02",
    "poison_01",
    "poison_06",
    "rock_x12",
    "rock_x02",
    "rock_x13",
    "fairy_x17",
    "fairy_x11"
   ],
   "desc": "いわやまに すむ。ぶつかると いしの かけらが とびちる。",
   "sprite": {
    "seed": 1261012783,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/138.webp?v=4",
    "back": "img/mon/138_b.webp?v=4",
    "shiny": "img/mon/138_s.webp?v=4",
    "shinyBack": "img/mon/138_sb.webp?v=4"
   },
   "expYield": 28
  },
  {
   "id": "m139",
   "no": 124,
   "name": "ゴウガンボア",
   "types": [
    "rock"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 105,
    "atk": 86,
    "def": 116,
    "spd": 63
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_05",
    "rock_07",
    "normal_03",
    "normal_09",
    "normal_01",
    "psychic_08",
    "psychic_02",
    "flying_03",
    "flying_04",
    "rock_x03",
    "rock_x17",
    "rock_x08",
    "rock_x10",
    "rock_x07",
    "rock_x01",
    "rock_x04",
    "bug_x03",
    "bug_x11",
    "rock_04",
    "normal_05",
    "normal_02",
    "poison_01",
    "poison_06",
    "rock_x12",
    "rock_x02",
    "rock_x13",
    "fairy_x17",
    "fairy_x11",
    "rock_06",
    "normal_08",
    "flying_01",
    "fighting_01",
    "fighting_04",
    "ground_03",
    "ground_05",
    "rock_x16",
    "rock_x14",
    "rock_x11",
    "psychic_x05",
    "psychic_x01"
   ],
   "desc": "がけに すむ。いわを たべて おおきくなる。",
   "sprite": {
    "seed": 1261012783,
    "plan": "blob",
    "size": 3,
    "image": "img/mon/139.webp?v=4",
    "back": "img/mon/139_b.webp?v=4",
    "shiny": "img/mon/139_s.webp?v=4",
    "shinyBack": "img/mon/139_sb.webp?v=4"
   },
   "expYield": 37
  },
  {
   "id": "m140",
   "no": 125,
   "name": "ヨルバネ",
   "types": [
    "ghost"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 40,
    "atk": 62,
    "def": 48,
    "spd": 55
   },
   "evo": {
    "to": "m141",
    "level": 15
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
    "normal_09",
    "normal_08",
    "dragon_01",
    "dragon_02",
    "poison_03",
    "poison_01",
    "ghost_x08",
    "ghost_x04",
    "ghost_x11",
    "ghost_x03",
    "ghost_x17",
    "fire_x08",
    "fire_x04"
   ],
   "desc": "きりの深い森に すむ。うしろに たっていても きづかない。",
   "sprite": {
    "seed": 905051946,
    "plan": "blob",
    "size": 1,
    "image": "img/mon/140.webp?v=4",
    "back": "img/mon/140_b.webp?v=4",
    "shiny": "img/mon/140_s.webp?v=4",
    "shinyBack": "img/mon/140_sb.webp?v=4"
   },
   "starter": true,
   "expYield": 20
  },
  {
   "id": "m141",
   "no": 126,
   "name": "ユウバット",
   "types": [
    "ghost"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 56,
    "atk": 82,
    "def": 68,
    "spd": 77
   },
   "evo": {
    "to": "m142",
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
    "normal_03",
    "normal_09",
    "normal_08",
    "dragon_01",
    "dragon_02",
    "poison_03",
    "poison_01",
    "ghost_x08",
    "ghost_x04",
    "ghost_x11",
    "ghost_x03",
    "ghost_x17",
    "fire_x08",
    "fire_x04",
    "ghost_05",
    "normal_10",
    "normal_04",
    "grass_09",
    "grass_04",
    "rock_07",
    "rock_05",
    "electric_02",
    "electric_07",
    "ghost_x01",
    "ghost_x16",
    "ghost_x12",
    "ghost_x10",
    "ghost_x02",
    "ghost_x06",
    "water_x08",
    "water_x03"
   ],
   "desc": "はいおくに すむ。よるに なると すがたを あらわす。",
   "sprite": {
    "seed": 905051946,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/141.webp?v=4",
    "back": "img/mon/141_b.webp?v=4",
    "shiny": "img/mon/141_s.webp?v=4",
    "shinyBack": "img/mon/141_sb.webp?v=4"
   },
   "expYield": 28
  },
  {
   "id": "m142",
   "no": 127,
   "name": "ヨミバサラ",
   "types": [
    "ghost"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 75,
    "atk": 108,
    "def": 86,
    "spd": 94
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
    "normal_03",
    "normal_09",
    "normal_08",
    "dragon_01",
    "dragon_02",
    "poison_03",
    "poison_01",
    "ghost_x08",
    "ghost_x04",
    "ghost_x11",
    "ghost_x03",
    "ghost_x17",
    "fire_x08",
    "fire_x04",
    "ghost_05",
    "normal_10",
    "normal_04",
    "grass_09",
    "grass_04",
    "rock_07",
    "rock_05",
    "electric_02",
    "electric_07",
    "ghost_x01",
    "ghost_x16",
    "ghost_x12",
    "ghost_x10",
    "ghost_x02",
    "ghost_x06",
    "water_x08",
    "water_x03",
    "ghost_06",
    "normal_01",
    "fairy_02",
    "fairy_06",
    "water_02",
    "water_04",
    "ghost_x07",
    "ghost_x09",
    "fighting_x01",
    "fighting_x06"
   ],
   "desc": "ぼちに すむ。うしろに たっていても きづかない。",
   "sprite": {
    "seed": 905051946,
    "plan": "blob",
    "size": 3,
    "image": "img/mon/142.webp?v=4",
    "back": "img/mon/142_b.webp?v=4",
    "shiny": "img/mon/142_s.webp?v=4",
    "shinyBack": "img/mon/142_sb.webp?v=4"
   },
   "expYield": 36
  },
  {
   "id": "m143",
   "no": 128,
   "name": "タツリュ",
   "types": [
    "dragon"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 61,
    "atk": 54,
    "def": 55,
    "spd": 49
   },
   "evo": {
    "to": "m144",
    "level": 18
   },
   "stage": 1,
   "learnset": [
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_07",
    "normal_10",
    "normal_05",
    "normal_04",
    "steel_07",
    "steel_01",
    "fire_09",
    "fire_08",
    "dragon_x11",
    "dragon_x02",
    "dragon_x04",
    "dragon_x07",
    "dragon_x17",
    "dragon_x05",
    "dragon_x10",
    "dragon_x01",
    "grass_x16",
    "grass_x10"
   ],
   "desc": "しんぴの湖に すむ。うろこは どんな やいばも とおさない。",
   "sprite": {
    "seed": 1654215321,
    "plan": "quad",
    "size": 1,
    "image": "img/mon/143.webp?v=4",
    "back": "img/mon/143_b.webp?v=4",
    "shiny": "img/mon/143_s.webp?v=4",
    "shinyBack": "img/mon/143_sb.webp?v=4"
   },
   "starter": true,
   "expYield": 22
  },
  {
   "id": "m144",
   "no": 129,
   "name": "リュウラン",
   "types": [
    "dragon"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 87,
    "atk": 73,
    "def": 77,
    "spd": 65
   },
   "evo": {
    "to": "m145",
    "level": 31
   },
   "stage": 2,
   "learnset": [
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_07",
    "normal_10",
    "normal_05",
    "normal_04",
    "steel_07",
    "steel_01",
    "fire_09",
    "fire_08",
    "dragon_x11",
    "dragon_x02",
    "dragon_x04",
    "dragon_x07",
    "dragon_x17",
    "dragon_x05",
    "dragon_x10",
    "dragon_x01",
    "grass_x16",
    "grass_x10",
    "dragon_04",
    "dragon_05",
    "normal_09",
    "normal_08",
    "electric_08",
    "electric_07",
    "ghost_02",
    "ghost_07",
    "fairy_03",
    "fairy_04",
    "dragon_x13",
    "dragon_x03",
    "dragon_x06",
    "dragon_x08",
    "rock_x02",
    "rock_x05"
   ],
   "desc": "しんぴの湖に すむ。しんわに うたわれる りゅうの すえ。",
   "sprite": {
    "seed": 1654215321,
    "plan": "quad",
    "size": 2,
    "image": "img/mon/144.webp?v=4",
    "back": "img/mon/144_b.webp?v=4",
    "shiny": "img/mon/144_s.webp?v=4",
    "shinyBack": "img/mon/144_sb.webp?v=4"
   },
   "expYield": 30
  },
  {
   "id": "m145",
   "no": 130,
   "name": "テンリュウガ",
   "types": [
    "dragon"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 104,
    "atk": 99,
    "def": 101,
    "spd": 85
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_07",
    "normal_10",
    "normal_05",
    "normal_04",
    "steel_07",
    "steel_01",
    "fire_09",
    "fire_08",
    "dragon_x11",
    "dragon_x02",
    "dragon_x04",
    "dragon_x07",
    "dragon_x17",
    "dragon_x05",
    "dragon_x10",
    "dragon_x01",
    "grass_x16",
    "grass_x10",
    "dragon_04",
    "dragon_05",
    "normal_09",
    "normal_08",
    "electric_08",
    "electric_07",
    "ghost_02",
    "ghost_07",
    "fairy_03",
    "fairy_04",
    "dragon_x13",
    "dragon_x03",
    "dragon_x06",
    "dragon_x08",
    "rock_x02",
    "rock_x05",
    "dragon_06",
    "normal_01",
    "ghost_05",
    "bug_04",
    "bug_01",
    "dragon_x16",
    "dragon_x14",
    "electric_x08",
    "electric_x05"
   ],
   "desc": "いにしえの遺跡に すむ。しんわに うたわれる りゅうの すえ。",
   "sprite": {
    "seed": 1654215321,
    "plan": "quad",
    "size": 3,
    "image": "img/mon/145.webp?v=4",
    "back": "img/mon/145_b.webp?v=4",
    "shiny": "img/mon/145_s.webp?v=4",
    "shinyBack": "img/mon/145_sb.webp?v=4"
   },
   "expYield": 39
  },
  {
   "id": "m146",
   "no": 131,
   "name": "ヤミカラ",
   "types": [
    "dark"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 48,
    "atk": 59,
    "def": 43,
    "spd": 62
   },
   "evo": {
    "to": "m147",
    "level": 16
   },
   "stage": 1,
   "learnset": [
    "dark_01",
    "dark_02",
    "dark_03",
    "dark_04",
    "dark_07",
    "dark_08",
    "normal_02",
    "normal_08",
    "normal_09",
    "ice_03",
    "ice_08",
    "fire_09",
    "fire_08",
    "dark_x07",
    "dark_x06",
    "dark_x01",
    "dark_x08",
    "dark_x17",
    "dark_x02",
    "dark_x05",
    "dark_x11",
    "poison_x07",
    "poison_x04"
   ],
   "desc": "すてられた倉庫に すむ。ずるがしこく わなを しかける。",
   "sprite": {
    "seed": 802879639,
    "plan": "bird",
    "size": 1,
    "image": "img/mon/146.webp?v=4",
    "back": "img/mon/146_b.webp?v=4",
    "shiny": "img/mon/146_s.webp?v=4",
    "shinyBack": "img/mon/146_sb.webp?v=4"
   },
   "starter": true,
   "expYield": 21
  },
  {
   "id": "m147",
   "no": 132,
   "name": "ヨルカラ",
   "types": [
    "dark"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 65,
    "atk": 83,
    "def": 58,
    "spd": 90
   },
   "evo": {
    "to": "m148",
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
    "normal_02",
    "normal_08",
    "normal_09",
    "ice_03",
    "ice_08",
    "fire_09",
    "fire_08",
    "dark_x07",
    "dark_x06",
    "dark_x01",
    "dark_x08",
    "dark_x17",
    "dark_x02",
    "dark_x05",
    "dark_x11",
    "poison_x07",
    "poison_x04",
    "dark_05",
    "normal_06",
    "fairy_06",
    "fairy_03",
    "dark_x13",
    "dark_x09",
    "dark_x10",
    "fire_x04",
    "fire_x09"
   ],
   "desc": "すてられた倉庫に すむ。ひとの ものを こっそり もちさる。",
   "sprite": {
    "seed": 802879639,
    "plan": "bird",
    "size": 2,
    "image": "img/mon/147.webp?v=4",
    "back": "img/mon/147_b.webp?v=4",
    "shiny": "img/mon/147_s.webp?v=4",
    "shinyBack": "img/mon/147_sb.webp?v=4"
   },
   "expYield": 30
  },
  {
   "id": "m148",
   "no": 133,
   "name": "メイカラド",
   "types": [
    "dark"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 83,
    "atk": 106,
    "def": 80,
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
    "normal_02",
    "normal_08",
    "normal_09",
    "ice_03",
    "ice_08",
    "fire_09",
    "fire_08",
    "dark_x07",
    "dark_x06",
    "dark_x01",
    "dark_x08",
    "dark_x17",
    "dark_x02",
    "dark_x05",
    "dark_x11",
    "poison_x07",
    "poison_x04",
    "dark_05",
    "normal_06",
    "fairy_06",
    "fairy_03",
    "dark_x13",
    "dark_x09",
    "dark_x10",
    "fire_x04",
    "fire_x09",
    "dark_06",
    "normal_04",
    "normal_01",
    "steel_02",
    "steel_04",
    "flying_02",
    "flying_03",
    "dark_x14",
    "dark_x16",
    "dark_x03",
    "dragon_x08",
    "dragon_x04"
   ],
   "desc": "うらろじに すむ。ずるがしこく わなを しかける。",
   "sprite": {
    "seed": 802879639,
    "plan": "bird",
    "size": 3,
    "image": "img/mon/148.webp?v=4",
    "back": "img/mon/148_b.webp?v=4",
    "shiny": "img/mon/148_s.webp?v=4",
    "shinyBack": "img/mon/148_sb.webp?v=4"
   },
   "expYield": 38
  },
  {
   "id": "m149",
   "no": 134,
   "name": "テツカブ",
   "types": [
    "steel"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 54,
    "atk": 47,
    "def": 79,
    "spd": 38
   },
   "evo": {
    "to": "m150",
    "level": 18
   },
   "stage": 1,
   "learnset": [
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_07",
    "normal_09",
    "normal_02",
    "normal_01",
    "rock_03",
    "rock_05",
    "dragon_01",
    "dragon_03",
    "steel_x10",
    "steel_x01",
    "steel_x05",
    "steel_x03",
    "steel_x09",
    "ice_x03",
    "ice_x08"
   ],
   "desc": "こうじょうに すむ。さびないように ていれを かかさない。",
   "sprite": {
    "seed": 1038278843,
    "plan": "blob",
    "size": 1,
    "image": "img/mon/149.webp?v=4",
    "back": "img/mon/149_b.webp?v=4",
    "shiny": "img/mon/149_s.webp?v=4",
    "shinyBack": "img/mon/149_sb.webp?v=4"
   },
   "starter": true,
   "expYield": 22
  },
  {
   "id": "m150",
   "no": 135,
   "name": "コウカブ",
   "types": [
    "steel"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 72,
    "atk": 62,
    "def": 114,
    "spd": 50
   },
   "evo": {
    "to": "m151",
    "level": 36
   },
   "stage": 2,
   "learnset": [
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_07",
    "normal_09",
    "normal_02",
    "normal_01",
    "rock_03",
    "rock_05",
    "dragon_01",
    "dragon_03",
    "steel_x10",
    "steel_x01",
    "steel_x05",
    "steel_x03",
    "steel_x09",
    "ice_x03",
    "ice_x08",
    "steel_05",
    "normal_08",
    "fairy_07",
    "fairy_04",
    "steel_x06",
    "steel_x07",
    "steel_x08",
    "steel_x11",
    "steel_x16",
    "fairy_x09",
    "fairy_x05"
   ],
   "desc": "ふるい線路に すむ。からだは はがねで できている。",
   "sprite": {
    "seed": 1038278843,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/150.webp?v=4",
    "back": "img/mon/150_b.webp?v=4",
    "shiny": "img/mon/150_s.webp?v=4",
    "shinyBack": "img/mon/150_sb.webp?v=4"
   },
   "expYield": 30
  },
  {
   "id": "m151",
   "no": 136,
   "name": "ハガネカブト",
   "types": [
    "steel"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 92,
    "atk": 83,
    "def": 136,
    "spd": 69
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
    "normal_02",
    "normal_01",
    "rock_03",
    "rock_05",
    "dragon_01",
    "dragon_03",
    "steel_x10",
    "steel_x01",
    "steel_x05",
    "steel_x03",
    "steel_x09",
    "ice_x03",
    "ice_x08",
    "steel_05",
    "normal_08",
    "fairy_07",
    "fairy_04",
    "steel_x06",
    "steel_x07",
    "steel_x08",
    "steel_x11",
    "steel_x16",
    "fairy_x09",
    "fairy_x05",
    "steel_06",
    "normal_04",
    "grass_04",
    "grass_08",
    "steel_x12",
    "steel_x15",
    "steel_x13",
    "ground_x09",
    "ground_x12"
   ],
   "desc": "ジャンクヤードに すむ。からだは はがねで できている。",
   "sprite": {
    "seed": 1038278843,
    "plan": "blob",
    "size": 3,
    "image": "img/mon/151.webp?v=4",
    "back": "img/mon/151_b.webp?v=4",
    "shiny": "img/mon/151_s.webp?v=4",
    "shinyBack": "img/mon/151_sb.webp?v=4"
   },
   "expYield": 38
  },
  {
   "id": "m152",
   "no": 137,
   "name": "ハナコジ",
   "types": [
    "fairy"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 50,
    "atk": 54,
    "def": 54,
    "spd": 51
   },
   "evo": {
    "to": "m153",
    "level": 16
   },
   "stage": 1,
   "learnset": [
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_06",
    "fairy_07",
    "normal_05",
    "normal_08",
    "normal_10",
    "ground_03",
    "ground_02",
    "ice_01",
    "ice_02",
    "bug_07",
    "bug_01",
    "fairy_x08",
    "fairy_x06",
    "fairy_x02",
    "fairy_x04",
    "fairy_x07",
    "fairy_x05",
    "fairy_x10",
    "dragon_x08",
    "dragon_x11"
   ],
   "desc": "つきあかりの庭に すむ。みたものを しあわせに する。",
   "sprite": {
    "seed": 529190369,
    "plan": "floaty",
    "size": 1,
    "image": "img/mon/152.webp?v=4",
    "back": "img/mon/152_b.webp?v=4",
    "shiny": "img/mon/152_s.webp?v=4",
    "shinyBack": "img/mon/152_sb.webp?v=4"
   },
   "starter": true,
   "expYield": 21
  },
  {
   "id": "m153",
   "no": 138,
   "name": "フルルカ",
   "types": [
    "fairy"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 66,
    "atk": 76,
    "def": 71,
    "spd": 68
   },
   "evo": {
    "to": "m154",
    "level": 34
   },
   "stage": 2,
   "learnset": [
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_06",
    "fairy_07",
    "normal_05",
    "normal_08",
    "normal_10",
    "ground_03",
    "ground_02",
    "ice_01",
    "ice_02",
    "bug_07",
    "bug_01",
    "fairy_x08",
    "fairy_x06",
    "fairy_x02",
    "fairy_x04",
    "fairy_x07",
    "fairy_x05",
    "fairy_x10",
    "dragon_x08",
    "dragon_x11",
    "fairy_04",
    "normal_02",
    "normal_09",
    "normal_04",
    "psychic_03",
    "psychic_02",
    "flying_07",
    "flying_04",
    "rock_07",
    "rock_02",
    "fairy_x13",
    "fairy_x11",
    "fairy_x09",
    "fairy_x16",
    "rock_x16",
    "rock_x07"
   ],
   "desc": "にじのふもとに すむ。つきの ひかりを あびて おどる。",
   "sprite": {
    "seed": 529190369,
    "plan": "floaty",
    "size": 2,
    "image": "img/mon/153.webp?v=4",
    "back": "img/mon/153_b.webp?v=4",
    "shiny": "img/mon/153_s.webp?v=4",
    "shinyBack": "img/mon/153_sb.webp?v=4"
   },
   "expYield": 28
  },
  {
   "id": "m154",
   "no": 139,
   "name": "セイカローネ",
   "types": [
    "fairy"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 85,
    "atk": 94,
    "def": 100,
    "spd": 89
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
    "normal_08",
    "normal_10",
    "ground_03",
    "ground_02",
    "ice_01",
    "ice_02",
    "bug_07",
    "bug_01",
    "fairy_x08",
    "fairy_x06",
    "fairy_x02",
    "fairy_x04",
    "fairy_x07",
    "fairy_x05",
    "fairy_x10",
    "dragon_x08",
    "dragon_x11",
    "fairy_04",
    "normal_02",
    "normal_09",
    "normal_04",
    "psychic_03",
    "psychic_02",
    "flying_07",
    "flying_04",
    "rock_07",
    "rock_02",
    "fairy_x13",
    "fairy_x11",
    "fairy_x09",
    "fairy_x16",
    "rock_x16",
    "rock_x07",
    "fairy_05",
    "normal_06",
    "normal_03",
    "psychic_07",
    "grass_01",
    "grass_09",
    "grass_x07",
    "grass_x04"
   ],
   "desc": "にじのふもとに すむ。あまい かおりで ひとを いやす。",
   "sprite": {
    "seed": 529190369,
    "plan": "floaty",
    "size": 3,
    "image": "img/mon/154.webp?v=4",
    "back": "img/mon/154_b.webp?v=4",
    "shiny": "img/mon/154_s.webp?v=4",
    "shinyBack": "img/mon/154_sb.webp?v=4"
   },
   "expYield": 37
  },
  {
   "id": "m155",
   "no": 140,
   "name": "キノルン",
   "types": [
    "grass"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 63,
    "atk": 47,
    "def": 63,
    "spd": 52
   },
   "evo": {
    "to": "m156",
    "level": 18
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
    "normal_02",
    "normal_08",
    "rock_05",
    "rock_07",
    "dragon_03",
    "dragon_01",
    "grass_x05",
    "grass_x07",
    "grass_x08",
    "grass_x17",
    "grass_x11",
    "grass_x06",
    "grass_x01",
    "grass_x09",
    "dragon_x17",
    "dragon_x06"
   ],
   "desc": "はなばたけに すむ。あめあがりに おおきく せいちょうする。",
   "sprite": {
    "seed": 294371540,
    "plan": "blob",
    "size": 1,
    "image": "img/mon/155.webp?v=4",
    "back": "img/mon/155_b.webp?v=4",
    "shiny": "img/mon/155_s.webp?v=4",
    "shinyBack": "img/mon/155_sb.webp?v=4"
   },
   "expYield": 22
  },
  {
   "id": "m156",
   "no": 141,
   "name": "キノガルド",
   "types": [
    "grass"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 93,
    "atk": 74,
    "def": 99,
    "spd": 78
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
    "normal_01",
    "normal_02",
    "normal_08",
    "rock_05",
    "rock_07",
    "dragon_03",
    "dragon_01",
    "grass_x05",
    "grass_x07",
    "grass_x08",
    "grass_x17",
    "grass_x11",
    "grass_x06",
    "grass_x01",
    "grass_x09",
    "dragon_x17",
    "dragon_x06",
    "grass_06",
    "grass_07",
    "normal_04",
    "ghost_02",
    "ghost_07",
    "dark_05",
    "dark_08",
    "grass_x12",
    "grass_x04",
    "grass_x15",
    "flying_x10",
    "flying_x04"
   ],
   "desc": "ふかい森に すむ。ねむると からだから あまい においが する。",
   "sprite": {
    "seed": 294371540,
    "plan": "blob",
    "size": 3,
    "image": "img/mon/156.webp?v=4",
    "back": "img/mon/156_b.webp?v=4",
    "shiny": "img/mon/156_s.webp?v=4",
    "shinyBack": "img/mon/156_sb.webp?v=4"
   },
   "expYield": 34
  },
  {
   "id": "m157",
   "no": 142,
   "name": "アメルン",
   "types": [
    "water"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 59,
    "atk": 54,
    "def": 48,
    "spd": 57
   },
   "evo": {
    "to": "m158",
    "level": 19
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
    "normal_01",
    "dragon_07",
    "dragon_03",
    "grass_04",
    "grass_02",
    "fire_03",
    "fire_01",
    "water_x16",
    "water_x02",
    "water_x01",
    "water_x04",
    "water_x03",
    "water_x07",
    "fairy_x16",
    "fairy_x02"
   ],
   "desc": "いずみの底に すむ。あめの ひは とても きげんが いい。",
   "sprite": {
    "seed": 1128645164,
    "plan": "fish",
    "size": 1,
    "image": "img/mon/157.webp?v=4",
    "back": "img/mon/157_b.webp?v=4",
    "shiny": "img/mon/157_s.webp?v=4",
    "shinyBack": "img/mon/157_sb.webp?v=4"
   },
   "expYield": 22
  },
  {
   "id": "m158",
   "no": 143,
   "name": "アメガルド",
   "types": [
    "water"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 90,
    "atk": 84,
    "def": 76,
    "spd": 86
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
    "normal_09",
    "normal_05",
    "normal_01",
    "dragon_07",
    "dragon_03",
    "grass_04",
    "grass_02",
    "fire_03",
    "fire_01",
    "water_x16",
    "water_x02",
    "water_x01",
    "water_x04",
    "water_x03",
    "water_x07",
    "fairy_x16",
    "fairy_x02",
    "water_04",
    "water_06",
    "normal_04",
    "normal_02",
    "normal_06",
    "grass_05",
    "grass_01",
    "fairy_07",
    "fairy_01",
    "water_x08",
    "water_x05",
    "water_x09",
    "dark_x05",
    "dark_x10"
   ],
   "desc": "うみべに すむ。くちから すいてきを とばして えものを とる。",
   "sprite": {
    "seed": 1128645164,
    "plan": "fish",
    "size": 3,
    "image": "img/mon/158.webp?v=4",
    "back": "img/mon/158_b.webp?v=4",
    "shiny": "img/mon/158_s.webp?v=4",
    "shinyBack": "img/mon/158_sb.webp?v=4"
   },
   "expYield": 34
  },
  {
   "id": "m159",
   "no": 144,
   "name": "セキルン",
   "types": [
    "rock"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 58,
    "atk": 63,
    "def": 72,
    "spd": 34
   },
   "evo": {
    "to": "m160",
    "level": 21
   },
   "stage": 1,
   "learnset": [
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_05",
    "rock_07",
    "normal_08",
    "normal_03",
    "normal_09",
    "grass_03",
    "grass_08",
    "ghost_04",
    "ghost_07",
    "rock_x11",
    "rock_x06",
    "rock_x16",
    "rock_x02",
    "rock_x04",
    "dragon_x08",
    "dragon_x16"
   ],
   "desc": "いせきに すむ。からだは とても おもい。",
   "sprite": {
    "seed": 661322817,
    "plan": "quad",
    "size": 1,
    "image": "img/mon/159.webp?v=4",
    "back": "img/mon/159_b.webp?v=4",
    "shiny": "img/mon/159_s.webp?v=4",
    "shinyBack": "img/mon/159_sb.webp?v=4"
   },
   "expYield": 23
  },
  {
   "id": "m160",
   "no": 145,
   "name": "セキガルド",
   "types": [
    "rock"
   ],
   "rarity": 5,
   "legendary": false,
   "base": {
    "hp": 91,
    "atk": 91,
    "def": 105,
    "spd": 51
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_05",
    "rock_07",
    "normal_08",
    "normal_03",
    "normal_09",
    "grass_03",
    "grass_08",
    "ghost_04",
    "ghost_07",
    "rock_x11",
    "rock_x06",
    "rock_x16",
    "rock_x02",
    "rock_x04",
    "dragon_x08",
    "dragon_x16",
    "rock_04",
    "rock_06",
    "normal_05",
    "normal_10",
    "normal_01",
    "ground_01",
    "ground_04",
    "fire_05",
    "fire_08",
    "rock_x01",
    "rock_x03",
    "flying_x04",
    "flying_x13"
   ],
   "desc": "どうくつに すむ。ぶつかると いしの かけらが とびちる。",
   "sprite": {
    "seed": 661322817,
    "plan": "quad",
    "size": 3,
    "image": "img/mon/160.webp?v=4",
    "back": "img/mon/160_b.webp?v=4",
    "shiny": "img/mon/160_s.webp?v=4",
    "shinyBack": "img/mon/160_sb.webp?v=4"
   },
   "expYield": 34
  },
  {
   "id": "m161",
   "no": 146,
   "name": "ホムルン",
   "types": [
    "fire"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 62,
    "atk": 60,
    "def": 46,
    "spd": 62
   },
   "evo": {
    "to": "m162",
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
    "normal_02",
    "normal_05",
    "normal_01",
    "fairy_06",
    "fairy_01",
    "dragon_02",
    "dragon_01",
    "psychic_08",
    "psychic_07",
    "fire_x16",
    "fire_x02",
    "fire_x06",
    "fire_x09",
    "fire_x05",
    "fire_x08",
    "fire_x03",
    "ice_x09",
    "ice_x01"
   ],
   "desc": "あたたかい岩場に すむ。おこると からだが まっかに もえあがる。",
   "sprite": {
    "seed": 650242058,
    "plan": "blob",
    "size": 1,
    "image": "img/mon/161.webp?v=4",
    "back": "img/mon/161_b.webp?v=4",
    "shiny": "img/mon/161_s.webp?v=4",
    "shinyBack": "img/mon/161_sb.webp?v=4"
   },
   "expYield": 23
  },
  {
   "id": "m162",
   "no": 147,
   "name": "ホムガルド",
   "types": [
    "fire"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 89,
    "atk": 91,
    "def": 70,
    "spd": 89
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
    "normal_05",
    "normal_01",
    "fairy_06",
    "fairy_01",
    "dragon_02",
    "dragon_01",
    "psychic_08",
    "psychic_07",
    "fire_x16",
    "fire_x02",
    "fire_x06",
    "fire_x09",
    "fire_x05",
    "fire_x08",
    "fire_x03",
    "ice_x09",
    "ice_x01",
    "fire_05",
    "fire_06",
    "fire_07",
    "normal_06",
    "normal_04",
    "fairy_02",
    "ghost_05",
    "ghost_02",
    "fire_x14",
    "fire_x01",
    "fire_x12",
    "flying_x07",
    "flying_x01"
   ],
   "desc": "あたたかい岩場に すむ。おこると からだが まっかに もえあがる。",
   "sprite": {
    "seed": 650242058,
    "plan": "blob",
    "size": 3,
    "image": "img/mon/162.webp?v=4",
    "back": "img/mon/162_b.webp?v=4",
    "shiny": "img/mon/162_s.webp?v=4",
    "shinyBack": "img/mon/162_sb.webp?v=4"
   },
   "expYield": 34
  },
  {
   "id": "m163",
   "no": 148,
   "name": "デンルン",
   "types": [
    "electric"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 56,
    "atk": 56,
    "def": 53,
    "spd": 62
   },
   "evo": {
    "to": "m164",
    "level": 26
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
    "normal_10",
    "normal_08",
    "steel_01",
    "steel_07",
    "flying_04",
    "flying_03",
    "fighting_01",
    "fighting_02",
    "electric_x08",
    "electric_x09",
    "electric_x04",
    "electric_x16",
    "electric_x01",
    "ice_x04",
    "ice_x16"
   ],
   "desc": "ネオン街に すむ。でんぱで なかまと はなしを する。",
   "sprite": {
    "seed": 656885083,
    "plan": "biped",
    "size": 1,
    "image": "img/mon/163.webp?v=4",
    "back": "img/mon/163_b.webp?v=4",
    "shiny": "img/mon/163_s.webp?v=4",
    "shinyBack": "img/mon/163_sb.webp?v=4"
   },
   "expYield": 23
  },
  {
   "id": "m164",
   "no": 149,
   "name": "デンガルド",
   "types": [
    "electric"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 84,
    "atk": 85,
    "def": 79,
    "spd": 94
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
    "normal_09",
    "normal_10",
    "normal_08",
    "steel_01",
    "steel_07",
    "flying_04",
    "flying_03",
    "fighting_01",
    "fighting_02",
    "electric_x08",
    "electric_x09",
    "electric_x04",
    "electric_x16",
    "electric_x01",
    "ice_x04",
    "ice_x16",
    "electric_05",
    "electric_06",
    "normal_03",
    "normal_06",
    "flying_02",
    "electric_x10",
    "electric_x05",
    "electric_x13",
    "electric_x11",
    "electric_x12",
    "fighting_x03",
    "fighting_x12"
   ],
   "desc": "かみなり雲の下に すむ。かみなりの よるは おおはしゃぎ。",
   "sprite": {
    "seed": 656885083,
    "plan": "biped",
    "size": 3,
    "image": "img/mon/164.webp?v=4",
    "back": "img/mon/164_b.webp?v=4",
    "shiny": "img/mon/164_s.webp?v=4",
    "shinyBack": "img/mon/164_sb.webp?v=4"
   },
   "expYield": 34
  },
  {
   "id": "m165",
   "no": 150,
   "name": "レイルン",
   "types": [
    "ice"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 53,
    "atk": 63,
    "def": 59,
    "spd": 55
   },
   "evo": {
    "to": "m166",
    "level": 23
   },
   "stage": 1,
   "learnset": [
    "ice_01",
    "ice_02",
    "ice_03",
    "ice_04",
    "ice_07",
    "ice_08",
    "normal_01",
    "normal_03",
    "normal_04",
    "ghost_08",
    "ghost_02",
    "fighting_01",
    "fighting_03",
    "fire_09",
    "fire_08",
    "ice_x07",
    "ice_x01",
    "ice_x03",
    "ice_x10",
    "ice_x04",
    "ice_x05",
    "ice_x06",
    "ice_x08",
    "flying_x10",
    "flying_x01"
   ],
   "desc": "ひょうがの裂け目に すむ。からだの けっしょうは とけない。",
   "sprite": {
    "seed": 193809924,
    "plan": "floaty",
    "size": 1,
    "image": "img/mon/165.webp?v=4",
    "back": "img/mon/165_b.webp?v=4",
    "shiny": "img/mon/165_s.webp?v=4",
    "shinyBack": "img/mon/165_sb.webp?v=4"
   },
   "expYield": 23
  },
  {
   "id": "m166",
   "no": 151,
   "name": "レイガルド",
   "types": [
    "ice"
   ],
   "rarity": 5,
   "legendary": false,
   "base": {
    "hp": 81,
    "atk": 90,
    "def": 92,
    "spd": 80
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
    "normal_01",
    "normal_03",
    "normal_04",
    "ghost_08",
    "ghost_02",
    "fighting_01",
    "fighting_03",
    "fire_09",
    "fire_08",
    "ice_x07",
    "ice_x01",
    "ice_x03",
    "ice_x10",
    "ice_x04",
    "ice_x05",
    "ice_x06",
    "ice_x08",
    "flying_x10",
    "flying_x01",
    "ice_05",
    "ice_06",
    "normal_10",
    "poison_04",
    "poison_06",
    "rock_03",
    "rock_07",
    "psychic_08",
    "psychic_01",
    "ice_x16",
    "ice_x15",
    "ice_x12",
    "ice_x13",
    "fire_x01",
    "fire_x12"
   ],
   "desc": "ゆきやまに すむ。いきを はくと あたりが こおりつく。",
   "sprite": {
    "seed": 193809924,
    "plan": "floaty",
    "size": 3,
    "image": "img/mon/166.webp?v=4",
    "back": "img/mon/166_b.webp?v=4",
    "shiny": "img/mon/166_s.webp?v=4",
    "shinyBack": "img/mon/166_sb.webp?v=4"
   },
   "expYield": 34
  },
  {
   "id": "m167",
   "no": 152,
   "name": "ケンルン",
   "types": [
    "fighting"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 58,
    "atk": 79,
    "def": 44,
    "spd": 45
   },
   "evo": {
    "to": "m168",
    "level": 22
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
    "normal_01",
    "ice_07",
    "ice_08",
    "rock_02",
    "rock_07",
    "dragon_02",
    "dragon_03",
    "fighting_x01",
    "fighting_x11",
    "fighting_x02",
    "fighting_x16",
    "fighting_x07",
    "fighting_x08",
    "fighting_x03",
    "fighting_x17",
    "bug_x05",
    "bug_x03"
   ],
   "desc": "たきつぼに すむ。しゅぎょうの ために たびを する。",
   "sprite": {
    "seed": 1795880000,
    "plan": "blob",
    "size": 1,
    "image": "img/mon/167.webp?v=4",
    "back": "img/mon/167_b.webp?v=4",
    "shiny": "img/mon/167_s.webp?v=4",
    "shinyBack": "img/mon/167_sb.webp?v=4"
   },
   "expYield": 23
  },
  {
   "id": "m168",
   "no": 153,
   "name": "ケンガルド",
   "types": [
    "fighting"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 90,
    "atk": 115,
    "def": 69,
    "spd": 67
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
    "normal_03",
    "normal_01",
    "ice_07",
    "ice_08",
    "rock_02",
    "rock_07",
    "dragon_02",
    "dragon_03",
    "fighting_x01",
    "fighting_x11",
    "fighting_x02",
    "fighting_x16",
    "fighting_x07",
    "fighting_x08",
    "fighting_x03",
    "fighting_x17",
    "bug_x05",
    "bug_x03",
    "fighting_05",
    "fighting_06",
    "fighting_07",
    "normal_08",
    "normal_09",
    "steel_01",
    "steel_02",
    "fighting_x05",
    "fighting_x10",
    "fighting_x09",
    "normal_x12",
    "normal_x03"
   ],
   "desc": "がけの上に すむ。しゅぎょうの ために たびを する。",
   "sprite": {
    "seed": 1795880000,
    "plan": "blob",
    "size": 3,
    "image": "img/mon/168.webp?v=4",
    "back": "img/mon/168_b.webp?v=4",
    "shiny": "img/mon/168_s.webp?v=4",
    "shinyBack": "img/mon/168_sb.webp?v=4"
   },
   "expYield": 34
  },
  {
   "id": "m169",
   "no": 154,
   "name": "ヌマルン",
   "types": [
    "poison"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 57,
    "atk": 56,
    "def": 58,
    "spd": 56
   },
   "evo": {
    "to": "m170",
    "level": 19
   },
   "stage": 1,
   "learnset": [
    "poison_01",
    "poison_02",
    "poison_03",
    "poison_06",
    "poison_07",
    "normal_08",
    "normal_05",
    "normal_02",
    "fairy_03",
    "fairy_02",
    "water_05",
    "water_08",
    "poison_x06",
    "poison_x10",
    "poison_x02",
    "poison_x07",
    "poison_x09",
    "poison_x05",
    "ghost_x09",
    "ghost_x03"
   ],
   "desc": "ごみすてばに すむ。くさった ものが だいこうぶつ。",
   "sprite": {
    "seed": 854152064,
    "plan": "blob",
    "size": 1,
    "image": "img/mon/169.webp?v=4",
    "back": "img/mon/169_b.webp?v=4",
    "shiny": "img/mon/169_s.webp?v=4",
    "shinyBack": "img/mon/169_sb.webp?v=4"
   },
   "expYield": 23
  },
  {
   "id": "m170",
   "no": 155,
   "name": "ヌマガルド",
   "types": [
    "poison"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 84,
    "atk": 84,
    "def": 84,
    "spd": 82
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "poison_01",
    "poison_02",
    "poison_03",
    "poison_06",
    "poison_07",
    "normal_08",
    "normal_05",
    "normal_02",
    "fairy_03",
    "fairy_02",
    "water_05",
    "water_08",
    "poison_x06",
    "poison_x10",
    "poison_x02",
    "poison_x07",
    "poison_x09",
    "poison_x05",
    "ghost_x09",
    "ghost_x03",
    "poison_04",
    "poison_05",
    "normal_09",
    "dark_01",
    "dark_02",
    "poison_x17",
    "poison_x08",
    "poison_x11",
    "poison_x14",
    "poison_x12",
    "fairy_x03",
    "fairy_x08"
   ],
   "desc": "ごみすてばに すむ。どくガスで みを まもる。",
   "sprite": {
    "seed": 854152064,
    "plan": "blob",
    "size": 3,
    "image": "img/mon/170.webp?v=4",
    "back": "img/mon/170_b.webp?v=4",
    "shiny": "img/mon/170_s.webp?v=4",
    "shinyBack": "img/mon/170_sb.webp?v=4"
   },
   "expYield": 33
  },
  {
   "id": "m171",
   "no": 156,
   "name": "ガラルン",
   "types": [
    "ground"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 64,
    "atk": 62,
    "def": 65,
    "spd": 50
   },
   "evo": {
    "to": "m172",
    "level": 19
   },
   "stage": 1,
   "learnset": [
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_07",
    "normal_03",
    "normal_01",
    "normal_04",
    "flying_04",
    "flying_03",
    "poison_02",
    "poison_03",
    "ground_x11",
    "ground_x03",
    "ground_x09",
    "ground_x10",
    "ground_x05",
    "ground_x06",
    "ground_x07",
    "dark_x11",
    "dark_x04"
   ],
   "desc": "がけの地層に すむ。じめんに もぐって ねむる。",
   "sprite": {
    "seed": 90274186,
    "plan": "quad",
    "size": 1,
    "image": "img/mon/171.webp?v=4",
    "back": "img/mon/171_b.webp?v=4",
    "shiny": "img/mon/171_s.webp?v=4",
    "shinyBack": "img/mon/171_sb.webp?v=4"
   },
   "expYield": 24
  },
  {
   "id": "m172",
   "no": 157,
   "name": "ガラガルド",
   "types": [
    "ground"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 92,
    "atk": 90,
    "def": 97,
    "spd": 78
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_07",
    "normal_03",
    "normal_01",
    "normal_04",
    "flying_04",
    "flying_03",
    "poison_02",
    "poison_03",
    "ground_x11",
    "ground_x03",
    "ground_x09",
    "ground_x10",
    "ground_x05",
    "ground_x06",
    "ground_x07",
    "dark_x11",
    "dark_x04",
    "ground_05",
    "ground_06",
    "normal_06",
    "grass_01",
    "grass_04",
    "ground_x02",
    "ground_x16",
    "ground_x01",
    "ground_x04",
    "ground_x08",
    "ground_x15",
    "steel_x05",
    "steel_x17"
   ],
   "desc": "あなぐらに すむ。ほねを だいじに もちあるく。",
   "sprite": {
    "seed": 90274186,
    "plan": "quad",
    "size": 3,
    "image": "img/mon/172.webp?v=4",
    "back": "img/mon/172_b.webp?v=4",
    "shiny": "img/mon/172_s.webp?v=4",
    "shinyBack": "img/mon/172_sb.webp?v=4"
   },
   "expYield": 36
  },
  {
   "id": "m173",
   "no": 158,
   "name": "ハネルン",
   "types": [
    "flying"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 51,
    "atk": 49,
    "def": 56,
    "spd": 65
   },
   "evo": {
    "to": "m174",
    "level": 27
   },
   "stage": 1,
   "learnset": [
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_07",
    "normal_01",
    "normal_09",
    "normal_02",
    "ice_01",
    "ice_07",
    "bug_03",
    "bug_02",
    "flying_x07",
    "flying_x11",
    "flying_x03",
    "flying_x06",
    "flying_x16",
    "flying_x10",
    "flying_x04",
    "flying_x08",
    "psychic_x03",
    "psychic_x07"
   ],
   "desc": "ひろい草原の上空に すむ。わたりの きせつに なると むれを つくる。",
   "sprite": {
    "seed": 1246884301,
    "plan": "bird",
    "size": 1,
    "image": "img/mon/173.webp?v=4",
    "back": "img/mon/173_b.webp?v=4",
    "shiny": "img/mon/173_s.webp?v=4",
    "shinyBack": "img/mon/173_sb.webp?v=4"
   },
   "expYield": 22
  },
  {
   "id": "m174",
   "no": 159,
   "name": "ハネガルド",
   "types": [
    "flying"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 78,
    "atk": 78,
    "def": 88,
    "spd": 102
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_07",
    "normal_01",
    "normal_09",
    "normal_02",
    "ice_01",
    "ice_07",
    "bug_03",
    "bug_02",
    "flying_x07",
    "flying_x11",
    "flying_x03",
    "flying_x06",
    "flying_x16",
    "flying_x10",
    "flying_x04",
    "flying_x08",
    "psychic_x03",
    "psychic_x07",
    "flying_05",
    "flying_06",
    "normal_05",
    "normal_04",
    "normal_10",
    "electric_01",
    "electric_08",
    "grass_01",
    "grass_03",
    "dark_01",
    "dark_08",
    "flying_x05",
    "flying_x09",
    "flying_x17",
    "flying_x12",
    "flying_x01",
    "fighting_x07",
    "fighting_x11"
   ],
   "desc": "ひろい草原の上空に すむ。はねの おとが ここちよい。",
   "sprite": {
    "seed": 1246884301,
    "plan": "bird",
    "size": 3,
    "image": "img/mon/174.webp?v=4",
    "back": "img/mon/174_b.webp?v=4",
    "shiny": "img/mon/174_s.webp?v=4",
    "shinyBack": "img/mon/174_sb.webp?v=4"
   },
   "expYield": 35
  },
  {
   "id": "m175",
   "no": 160,
   "name": "ユメルン",
   "types": [
    "psychic"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 58,
    "atk": 73,
    "def": 48,
    "spd": 56
   },
   "evo": {
    "to": "m176",
    "level": 27
   },
   "stage": 1,
   "learnset": [
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_07",
    "psychic_08",
    "normal_09",
    "normal_04",
    "normal_10",
    "fire_01",
    "fire_02",
    "rock_02",
    "rock_01",
    "psychic_x10",
    "psychic_x08",
    "psychic_x11",
    "psychic_x06",
    "psychic_x02",
    "psychic_x04",
    "psychic_x16",
    "ice_x04",
    "ice_x06"
   ],
   "desc": "ふるい図書館に すむ。ねんりきで ものを うかせる。",
   "sprite": {
    "seed": 822381261,
    "plan": "blob",
    "size": 1,
    "image": "img/mon/175.webp?v=4",
    "back": "img/mon/175_b.webp?v=4",
    "shiny": "img/mon/175_s.webp?v=4",
    "shinyBack": "img/mon/175_sb.webp?v=4"
   },
   "expYield": 24
  },
  {
   "id": "m176",
   "no": 161,
   "name": "ユメガルド",
   "types": [
    "psychic"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 84,
    "atk": 115,
    "def": 74,
    "spd": 87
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
    "normal_09",
    "normal_04",
    "normal_10",
    "fire_01",
    "fire_02",
    "rock_02",
    "rock_01",
    "psychic_x10",
    "psychic_x08",
    "psychic_x11",
    "psychic_x06",
    "psychic_x02",
    "psychic_x04",
    "psychic_x16",
    "ice_x04",
    "ice_x06",
    "psychic_05",
    "psychic_06",
    "normal_02",
    "normal_05",
    "fighting_05",
    "fighting_02",
    "fairy_01",
    "fairy_04",
    "ground_02",
    "ground_07",
    "psychic_x07",
    "psychic_x05",
    "psychic_x03",
    "psychic_x14",
    "rock_x13",
    "rock_x06"
   ],
   "desc": "ゆめのなかに すむ。ひとの ゆめに はいりこむ。",
   "sprite": {
    "seed": 822381261,
    "plan": "blob",
    "size": 3,
    "image": "img/mon/176.webp?v=4",
    "back": "img/mon/176_b.webp?v=4",
    "shiny": "img/mon/176_s.webp?v=4",
    "shinyBack": "img/mon/176_sb.webp?v=4"
   },
   "expYield": 36
  },
  {
   "id": "m177",
   "no": 162,
   "name": "イトルン",
   "types": [
    "bug"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 60,
    "atk": 49,
    "def": 65,
    "spd": 61
   },
   "evo": {
    "to": "m178",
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
    "normal_04",
    "normal_10",
    "normal_02",
    "ghost_07",
    "ghost_04",
    "fire_01",
    "fire_09",
    "bug_x11",
    "bug_x10",
    "bug_x02",
    "bug_x09",
    "bug_x06",
    "bug_x03",
    "poison_x17",
    "poison_x09"
   ],
   "desc": "はなばたけに すむ。ちいさな はねで すばやく とぶ。",
   "sprite": {
    "seed": 339581447,
    "plan": "bug",
    "size": 1,
    "image": "img/mon/177.webp?v=4",
    "back": "img/mon/177_b.webp?v=4",
    "shiny": "img/mon/177_s.webp?v=4",
    "shinyBack": "img/mon/177_sb.webp?v=4"
   },
   "expYield": 24
  },
  {
   "id": "m178",
   "no": 163,
   "name": "イトガルド",
   "types": [
    "bug"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 87,
    "atk": 72,
    "def": 97,
    "spd": 87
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
    "normal_04",
    "normal_10",
    "normal_02",
    "ghost_07",
    "ghost_04",
    "fire_01",
    "fire_09",
    "bug_x11",
    "bug_x10",
    "bug_x02",
    "bug_x09",
    "bug_x06",
    "bug_x03",
    "poison_x17",
    "poison_x09",
    "bug_05",
    "bug_06",
    "normal_03",
    "normal_01",
    "normal_06",
    "fighting_04",
    "fighting_05",
    "bug_x08",
    "bug_x16",
    "bug_x05",
    "bug_x07",
    "bug_x17",
    "ghost_x11",
    "ghost_x04"
   ],
   "desc": "はなばたけに すむ。ちいさな はねで すばやく とぶ。",
   "sprite": {
    "seed": 339581447,
    "plan": "bug",
    "size": 3,
    "image": "img/mon/178.webp?v=4",
    "back": "img/mon/178_b.webp?v=4",
    "shiny": "img/mon/178_s.webp?v=4",
    "shinyBack": "img/mon/178_sb.webp?v=4"
   },
   "expYield": 34
  },
  {
   "id": "m179",
   "no": 164,
   "name": "ヨミルン",
   "types": [
    "ghost"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 55,
    "atk": 68,
    "def": 49,
    "spd": 66
   },
   "evo": {
    "to": "m180",
    "level": 24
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
    "dragon_03",
    "dragon_01",
    "poison_06",
    "poison_01",
    "ghost_x06",
    "ghost_x08",
    "ghost_x05",
    "ghost_x09",
    "ghost_x02",
    "psychic_x07",
    "psychic_x10"
   ],
   "desc": "きりの深い森に すむ。うしろに たっていても きづかない。",
   "sprite": {
    "seed": 1184139461,
    "plan": "blob",
    "size": 1,
    "image": "img/mon/179.webp?v=4",
    "back": "img/mon/179_b.webp?v=4",
    "shiny": "img/mon/179_s.webp?v=4",
    "shinyBack": "img/mon/179_sb.webp?v=4"
   },
   "expYield": 24
  },
  {
   "id": "m180",
   "no": 165,
   "name": "ヨミガルド",
   "types": [
    "ghost"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 79,
    "atk": 106,
    "def": 73,
    "spd": 100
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
    "normal_10",
    "normal_02",
    "normal_04",
    "dragon_03",
    "dragon_01",
    "poison_06",
    "poison_01",
    "ghost_x06",
    "ghost_x08",
    "ghost_x05",
    "ghost_x09",
    "ghost_x02",
    "psychic_x07",
    "psychic_x10",
    "ghost_05",
    "ghost_06",
    "normal_09",
    "normal_03",
    "flying_04",
    "flying_03",
    "dragon_05",
    "ghost_x07",
    "ghost_x12",
    "ghost_x15",
    "ghost_x04",
    "flying_x12",
    "flying_x03"
   ],
   "desc": "はいおくに すむ。うしろに たっていても きづかない。",
   "sprite": {
    "seed": 1184139461,
    "plan": "blob",
    "size": 3,
    "image": "img/mon/180.webp?v=4",
    "back": "img/mon/180_b.webp?v=4",
    "shiny": "img/mon/180_s.webp?v=4",
    "shinyBack": "img/mon/180_sb.webp?v=4"
   },
   "expYield": 36
  },
  {
   "id": "m181",
   "no": 166,
   "name": "ウロルン",
   "types": [
    "dragon"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 64,
    "atk": 61,
    "def": 62,
    "spd": 49
   },
   "evo": {
    "to": "m182",
    "level": 21
   },
   "stage": 1,
   "learnset": [
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_07",
    "normal_05",
    "normal_03",
    "normal_08",
    "electric_02",
    "electric_01",
    "ground_01",
    "ground_07",
    "grass_05",
    "grass_08",
    "dragon_x05",
    "dragon_x11",
    "dragon_x08",
    "dragon_x04",
    "dragon_x02",
    "flying_x02",
    "flying_x09"
   ],
   "desc": "しんぴの湖に すむ。くもを つきやぶって とぶ。",
   "sprite": {
    "seed": 631117905,
    "plan": "biped",
    "size": 1,
    "image": "img/mon/181.webp?v=4",
    "back": "img/mon/181_b.webp?v=4",
    "shiny": "img/mon/181_s.webp?v=4",
    "shinyBack": "img/mon/181_sb.webp?v=4"
   },
   "expYield": 24
  },
  {
   "id": "m182",
   "no": 167,
   "name": "ウロガルド",
   "types": [
    "dragon"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 99,
    "atk": 93,
    "def": 98,
    "spd": 76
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
    "normal_08",
    "electric_02",
    "electric_01",
    "ground_01",
    "ground_07",
    "grass_05",
    "grass_08",
    "dragon_x05",
    "dragon_x11",
    "dragon_x08",
    "dragon_x04",
    "dragon_x02",
    "flying_x02",
    "flying_x09",
    "dragon_04",
    "dragon_05",
    "dragon_06",
    "normal_01",
    "normal_10",
    "grass_02",
    "steel_01",
    "steel_03",
    "dragon_x09",
    "dragon_x03",
    "dragon_x17",
    "dragon_x10",
    "ghost_x05",
    "ghost_x12"
   ],
   "desc": "けわしい峡谷に すむ。くもを つきやぶって とぶ。",
   "sprite": {
    "seed": 631117905,
    "plan": "biped",
    "size": 3,
    "image": "img/mon/182.webp?v=4",
    "back": "img/mon/182_b.webp?v=4",
    "shiny": "img/mon/182_s.webp?v=4",
    "shinyBack": "img/mon/182_sb.webp?v=4"
   },
   "expYield": 37
  },
  {
   "id": "m183",
   "no": 168,
   "name": "クロルン",
   "types": [
    "dark"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 45,
    "atk": 65,
    "def": 55,
    "spd": 54
   },
   "evo": {
    "to": "m184",
    "level": 25
   },
   "stage": 1,
   "learnset": [
    "dark_01",
    "dark_02",
    "dark_03",
    "dark_04",
    "dark_07",
    "dark_08",
    "normal_05",
    "normal_04",
    "normal_01",
    "psychic_07",
    "psychic_08",
    "dark_x11",
    "dark_x08",
    "dark_x17",
    "dark_x02",
    "dark_x09",
    "dark_x03",
    "rock_x09",
    "rock_x02"
   ],
   "desc": "うらろじに すむ。くらやみで めが ひかる。",
   "sprite": {
    "seed": 2042305541,
    "plan": "bird",
    "size": 1,
    "image": "img/mon/183.webp?v=4",
    "back": "img/mon/183_b.webp?v=4",
    "shiny": "img/mon/183_s.webp?v=4",
    "shinyBack": "img/mon/183_sb.webp?v=4"
   },
   "expYield": 22
  },
  {
   "id": "m184",
   "no": 169,
   "name": "クロガルド",
   "types": [
    "dark"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 69,
    "atk": 98,
    "def": 83,
    "spd": 83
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
    "normal_05",
    "normal_04",
    "normal_01",
    "psychic_07",
    "psychic_08",
    "dark_x11",
    "dark_x08",
    "dark_x17",
    "dark_x02",
    "dark_x09",
    "dark_x03",
    "rock_x09",
    "rock_x02",
    "dark_05",
    "dark_06",
    "normal_09",
    "normal_06",
    "fairy_06",
    "fairy_02",
    "poison_06",
    "poison_04",
    "ghost_01",
    "ghost_03",
    "dark_x04",
    "dark_x12",
    "dark_x07",
    "dark_x14",
    "dark_x10",
    "fire_x16",
    "fire_x11"
   ],
   "desc": "すてられた倉庫に すむ。くらやみで めが ひかる。",
   "sprite": {
    "seed": 2042305541,
    "plan": "bird",
    "size": 3,
    "image": "img/mon/184.webp?v=4",
    "back": "img/mon/184_b.webp?v=4",
    "shiny": "img/mon/184_s.webp?v=4",
    "shinyBack": "img/mon/184_sb.webp?v=4"
   },
   "expYield": 33
  },
  {
   "id": "m185",
   "no": 170,
   "name": "メカルン",
   "types": [
    "steel"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 45,
    "atk": 62,
    "def": 77,
    "spd": 40
   },
   "evo": {
    "to": "m186",
    "level": 21
   },
   "stage": 1,
   "learnset": [
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_07",
    "normal_03",
    "normal_01",
    "normal_10",
    "fairy_06",
    "fairy_03",
    "steel_x08",
    "steel_x16",
    "steel_x11",
    "steel_x03",
    "steel_x07",
    "steel_x01",
    "steel_x05",
    "dark_x09",
    "dark_x01"
   ],
   "desc": "てっこうざんに すむ。じしゃくに すいよせられる。",
   "sprite": {
    "seed": 2001513193,
    "plan": "floaty",
    "size": 1,
    "image": "img/mon/185.webp?v=4",
    "back": "img/mon/185_b.webp?v=4",
    "shiny": "img/mon/185_s.webp?v=4",
    "shinyBack": "img/mon/185_sb.webp?v=4"
   },
   "expYield": 22
  },
  {
   "id": "m186",
   "no": 171,
   "name": "メカガルド",
   "types": [
    "steel"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 70,
    "atk": 98,
    "def": 114,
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
    "normal_03",
    "normal_01",
    "normal_10",
    "fairy_06",
    "fairy_03",
    "steel_x08",
    "steel_x16",
    "steel_x11",
    "steel_x03",
    "steel_x07",
    "steel_x01",
    "steel_x05",
    "dark_x09",
    "dark_x01",
    "steel_05",
    "steel_06",
    "normal_04",
    "normal_05",
    "normal_02",
    "rock_02",
    "rock_05",
    "dark_07",
    "dark_04",
    "steel_x15",
    "steel_x02",
    "steel_x12",
    "psychic_x06",
    "psychic_x04"
   ],
   "desc": "ジャンクヤードに すむ。さびないように ていれを かかさない。",
   "sprite": {
    "seed": 2001513193,
    "plan": "floaty",
    "size": 3,
    "image": "img/mon/186.webp?v=4",
    "back": "img/mon/186_b.webp?v=4",
    "shiny": "img/mon/186_s.webp?v=4",
    "shinyBack": "img/mon/186_sb.webp?v=4"
   },
   "expYield": 34
  },
  {
   "id": "m187",
   "no": 172,
   "name": "リリルン",
   "types": [
    "fairy"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 62,
    "atk": 62,
    "def": 49,
    "spd": 46
   },
   "evo": {
    "to": "m188",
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
    "normal_05",
    "normal_09",
    "ground_02",
    "ground_01",
    "dragon_01",
    "dragon_02",
    "fairy_x02",
    "fairy_x08",
    "fairy_x03",
    "fairy_x11",
    "fairy_x05",
    "fairy_x06",
    "fairy_x09",
    "dragon_x03",
    "dragon_x06"
   ],
   "desc": "にじのふもとに すむ。ほしくずを まとって とぶ。",
   "sprite": {
    "seed": 1512189340,
    "plan": "biped",
    "size": 1,
    "image": "img/mon/187.webp?v=4",
    "back": "img/mon/187_b.webp?v=4",
    "shiny": "img/mon/187_s.webp?v=4",
    "shinyBack": "img/mon/187_sb.webp?v=4"
   },
   "expYield": 22
  },
  {
   "id": "m188",
   "no": 173,
   "name": "リリガルド",
   "types": [
    "fairy"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 98,
    "atk": 92,
    "def": 71,
    "spd": 67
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
    "normal_05",
    "normal_09",
    "ground_02",
    "ground_01",
    "dragon_01",
    "dragon_02",
    "fairy_x02",
    "fairy_x08",
    "fairy_x03",
    "fairy_x11",
    "fairy_x05",
    "fairy_x06",
    "fairy_x09",
    "dragon_x03",
    "dragon_x06",
    "fairy_04",
    "fairy_05",
    "ghost_03",
    "ghost_01",
    "fairy_x12",
    "fairy_x04",
    "fairy_x15",
    "fairy_x01",
    "water_x03",
    "water_x04"
   ],
   "desc": "にじのふもとに すむ。みたものを しあわせに する。",
   "sprite": {
    "seed": 1512189340,
    "plan": "biped",
    "size": 3,
    "image": "img/mon/188.webp?v=4",
    "back": "img/mon/188_b.webp?v=4",
    "shiny": "img/mon/188_s.webp?v=4",
    "shinyBack": "img/mon/188_sb.webp?v=4"
   },
   "expYield": 33
  },
  {
   "id": "m189",
   "no": 174,
   "name": "モチルン",
   "types": [
    "normal"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 66,
    "atk": 54,
    "def": 62,
    "spd": 55
   },
   "evo": {
    "to": "m190",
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
    "psychic_03",
    "psychic_04",
    "normal_x02",
    "normal_x10",
    "normal_x09",
    "normal_x17",
    "normal_x06",
    "normal_x07",
    "normal_x03",
    "psychic_x03",
    "psychic_x10"
   ],
   "desc": "まちはずれに すむ。げんきな なきごえで なかまを よぶ。",
   "sprite": {
    "seed": 1864428800,
    "plan": "quad",
    "size": 1,
    "image": "img/mon/189.webp?v=4",
    "back": "img/mon/189_b.webp?v=4",
    "shiny": "img/mon/189_s.webp?v=4",
    "shinyBack": "img/mon/189_sb.webp?v=4"
   },
   "expYield": 24
  },
  {
   "id": "m190",
   "no": 175,
   "name": "モチガルド",
   "types": [
    "normal"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 96,
    "atk": 82,
    "def": 94,
    "spd": 83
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
    "psychic_03",
    "psychic_04",
    "normal_x02",
    "normal_x10",
    "normal_x09",
    "normal_x17",
    "normal_x06",
    "normal_x07",
    "normal_x03",
    "psychic_x03",
    "psychic_x10",
    "normal_06",
    "normal_07",
    "psychic_02",
    "psychic_05",
    "normal_x11",
    "normal_x04",
    "normal_x15",
    "normal_x12",
    "fire_x03",
    "fire_x17"
   ],
   "desc": "くさむらに すむ。げんきな なきごえで なかまを よぶ。",
   "sprite": {
    "seed": 1864428800,
    "plan": "quad",
    "size": 3,
    "image": "img/mon/190.webp?v=4",
    "back": "img/mon/190_b.webp?v=4",
    "shiny": "img/mon/190_s.webp?v=4",
    "shinyBack": "img/mon/190_sb.webp?v=4"
   },
   "expYield": 36
  },
  {
   "id": "m191",
   "no": 176,
   "name": "サンルン",
   "types": [
    "fire",
    "rock"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 48,
    "atk": 58,
    "def": 74,
    "spd": 65
   },
   "evo": {
    "to": "m192",
    "level": 22
   },
   "stage": 1,
   "learnset": [
    "fire_01",
    "fire_02",
    "fire_03",
    "fire_04",
    "fire_08",
    "fire_09",
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_05",
    "rock_07",
    "normal_10",
    "normal_09",
    "normal_03",
    "fairy_01",
    "fairy_06",
    "fire_x09",
    "fire_x11",
    "fire_x07",
    "fire_x10",
    "fire_x05",
    "fire_x02",
    "fire_x04",
    "fire_x17",
    "rock_x16",
    "rock_x08",
    "rock_x04",
    "rock_x05",
    "rock_x01",
    "rock_x17",
    "rock_x09",
    "bug_x10",
    "bug_x11"
   ],
   "desc": "かざんのふもとに すむ。たいおんは 400ど いじょう。いわを たべて おおきくなる。",
   "sprite": {
    "seed": 149676447,
    "plan": "quad",
    "size": 1,
    "image": "img/mon/191.webp?v=4",
    "back": "img/mon/191_b.webp?v=4",
    "shiny": "img/mon/191_s.webp?v=4",
    "shinyBack": "img/mon/191_sb.webp?v=4"
   },
   "expYield": 24
  },
  {
   "id": "m192",
   "no": 177,
   "name": "サンガルド",
   "types": [
    "fire",
    "rock"
   ],
   "rarity": 5,
   "legendary": false,
   "base": {
    "hp": 71,
    "atk": 90,
    "def": 113,
    "spd": 95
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
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_05",
    "rock_07",
    "normal_10",
    "normal_09",
    "normal_03",
    "fairy_01",
    "fairy_06",
    "fire_x09",
    "fire_x11",
    "fire_x07",
    "fire_x10",
    "fire_x05",
    "fire_x02",
    "fire_x04",
    "fire_x17",
    "rock_x16",
    "rock_x08",
    "rock_x04",
    "rock_x05",
    "rock_x01",
    "rock_x17",
    "rock_x09",
    "bug_x10",
    "bug_x11",
    "fire_05",
    "fire_06",
    "fire_07",
    "rock_04",
    "rock_06",
    "normal_08",
    "ice_05",
    "ice_01",
    "flying_03",
    "flying_02",
    "fire_x14",
    "fire_x12",
    "fire_x13",
    "fire_x03",
    "rock_x11",
    "rock_x13",
    "rock_x10",
    "normal_x01",
    "normal_x02"
   ],
   "desc": "あたたかい岩場に すむ。ひばなを ちらして なわばりを しめす。なんぜんねんも ねむっていた。",
   "sprite": {
    "seed": 149676447,
    "plan": "quad",
    "size": 3,
    "image": "img/mon/192.webp?v=4",
    "back": "img/mon/192_b.webp?v=4",
    "shiny": "img/mon/192_s.webp?v=4",
    "shinyBack": "img/mon/192_sb.webp?v=4"
   },
   "expYield": 37
  },
  {
   "id": "m193",
   "no": 178,
   "name": "アオルン",
   "types": [
    "water",
    "grass"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 70,
    "atk": 53,
    "def": 53,
    "spd": 62
   },
   "evo": {
    "to": "m194",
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
    "grass_01",
    "grass_02",
    "grass_03",
    "grass_04",
    "grass_05",
    "grass_08",
    "grass_09",
    "normal_04",
    "normal_10",
    "normal_02",
    "poison_03",
    "poison_01",
    "steel_07",
    "steel_01",
    "water_x06",
    "water_x08",
    "water_x17",
    "water_x03",
    "water_x10",
    "water_x05",
    "water_x01",
    "grass_x04",
    "grass_x01",
    "grass_x05",
    "grass_x03",
    "grass_x11",
    "ghost_x03",
    "ghost_x17"
   ],
   "desc": "きよらかな川に すむ。ひとばんで みずうみを ひとまわり およぐ。つちの なかで ふゆを こす。",
   "sprite": {
    "seed": 1723181949,
    "plan": "fish",
    "size": 1,
    "image": "img/mon/193.webp?v=4",
    "back": "img/mon/193_b.webp?v=4",
    "shiny": "img/mon/193_s.webp?v=4",
    "shinyBack": "img/mon/193_sb.webp?v=4"
   },
   "expYield": 24
  },
  {
   "id": "m194",
   "no": 179,
   "name": "アオガルド",
   "types": [
    "water",
    "grass"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 101,
    "atk": 84,
    "def": 81,
    "spd": 90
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
    "grass_01",
    "grass_02",
    "grass_03",
    "grass_04",
    "grass_05",
    "grass_08",
    "grass_09",
    "normal_04",
    "normal_10",
    "normal_02",
    "poison_03",
    "poison_01",
    "steel_07",
    "steel_01",
    "water_x06",
    "water_x08",
    "water_x17",
    "water_x03",
    "water_x10",
    "water_x05",
    "water_x01",
    "grass_x04",
    "grass_x01",
    "grass_x05",
    "grass_x03",
    "grass_x11",
    "ghost_x03",
    "ghost_x17",
    "water_04",
    "water_06",
    "grass_06",
    "grass_07",
    "normal_09",
    "ground_01",
    "ground_04",
    "water_x15",
    "water_x09",
    "water_x02",
    "water_x13",
    "grass_x13",
    "grass_x07",
    "grass_x06",
    "grass_x15",
    "grass_x14",
    "grass_x02",
    "grass_x12",
    "electric_x06",
    "electric_x07"
   ],
   "desc": "いずみの底に すむ。みずを はじく つやつやの ひふ。せなかの はっぱで ひかりを たべる。",
   "sprite": {
    "seed": 1723181949,
    "plan": "fish",
    "size": 3,
    "image": "img/mon/194.webp?v=4",
    "back": "img/mon/194_b.webp?v=4",
    "shiny": "img/mon/194_s.webp?v=4",
    "shinyBack": "img/mon/194_sb.webp?v=4"
   },
   "expYield": 36
  },
  {
   "id": "m195",
   "no": 180,
   "name": "ツラルン",
   "types": [
    "ice",
    "bug"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 66,
    "atk": 61,
    "def": 53,
    "spd": 54
   },
   "evo": {
    "to": "m196",
    "level": 20
   },
   "stage": 1,
   "learnset": [
    "ice_01",
    "ice_02",
    "ice_03",
    "ice_04",
    "ice_07",
    "ice_08",
    "bug_01",
    "bug_02",
    "bug_03",
    "bug_04",
    "bug_07",
    "bug_08",
    "normal_05",
    "normal_01",
    "normal_02",
    "rock_07",
    "rock_05",
    "ice_x09",
    "ice_x08",
    "ice_x06",
    "ice_x07",
    "ice_x10",
    "ice_x02",
    "ice_x03",
    "bug_x07",
    "bug_x06",
    "bug_x09",
    "bug_x05",
    "bug_x04",
    "bug_x02",
    "fighting_x11",
    "fighting_x10"
   ],
   "desc": "こおった湖に すむ。ゆきを まとって すがたを かくす。なんども だっぴを くりかえす。",
   "sprite": {
    "seed": 957813463,
    "plan": "quad",
    "size": 1,
    "image": "img/mon/195.webp?v=4",
    "back": "img/mon/195_b.webp?v=4",
    "shiny": "img/mon/195_s.webp?v=4",
    "shinyBack": "img/mon/195_sb.webp?v=4"
   },
   "expYield": 23
  },
  {
   "id": "m196",
   "no": 181,
   "name": "ツラガルド",
   "types": [
    "ice",
    "bug"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 97,
    "atk": 95,
    "def": 81,
    "spd": 78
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
    "bug_01",
    "bug_02",
    "bug_03",
    "bug_04",
    "bug_07",
    "bug_08",
    "normal_05",
    "normal_01",
    "normal_02",
    "rock_07",
    "rock_05",
    "ice_x09",
    "ice_x08",
    "ice_x06",
    "ice_x07",
    "ice_x10",
    "ice_x02",
    "ice_x03",
    "bug_x07",
    "bug_x06",
    "bug_x09",
    "bug_x05",
    "bug_x04",
    "bug_x02",
    "fighting_x11",
    "fighting_x10",
    "ice_05",
    "ice_06",
    "bug_05",
    "bug_06",
    "normal_03",
    "normal_09",
    "psychic_05",
    "psychic_04",
    "ice_x01",
    "ice_x14",
    "ice_x11",
    "bug_x01",
    "bug_x11",
    "bug_x14",
    "bug_x08",
    "fighting_x17",
    "fighting_x13"
   ],
   "desc": "ゆきやまに すむ。からだの けっしょうは とけない。ちいさな はねで すばやく とぶ。",
   "sprite": {
    "seed": 957813463,
    "plan": "quad",
    "size": 3,
    "image": "img/mon/196.webp?v=4",
    "back": "img/mon/196_b.webp?v=4",
    "shiny": "img/mon/196_s.webp?v=4",
    "shinyBack": "img/mon/196_sb.webp?v=4"
   },
   "expYield": 35
  },
  {
   "id": "m197",
   "no": 182,
   "name": "ユウルン",
   "types": [
    "ghost",
    "grass"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 57,
    "atk": 61,
    "def": 59,
    "spd": 56
   },
   "evo": {
    "to": "m198",
    "level": 20
   },
   "stage": 1,
   "learnset": [
    "ghost_01",
    "ghost_02",
    "ghost_03",
    "ghost_04",
    "ghost_07",
    "ghost_08",
    "grass_01",
    "grass_02",
    "grass_03",
    "grass_04",
    "grass_05",
    "grass_08",
    "grass_09",
    "normal_05",
    "normal_10",
    "normal_04",
    "dark_03",
    "dark_07",
    "bug_04",
    "bug_03",
    "ghost_x09",
    "ghost_x16",
    "ghost_x08",
    "ghost_x05",
    "ghost_x06",
    "ghost_x01",
    "ghost_x03",
    "ghost_x07",
    "grass_x07",
    "grass_x04",
    "grass_x01",
    "grass_x09",
    "grass_x05",
    "grass_x11",
    "dragon_x17",
    "dragon_x08"
   ],
   "desc": "きりの深い森に すむ。うしろに たっていても きづかない。ねむると からだから あまい においが する。",
   "sprite": {
    "seed": 813408035,
    "plan": "floaty",
    "size": 1,
    "image": "img/mon/197.webp?v=4",
    "back": "img/mon/197_b.webp?v=4",
    "shiny": "img/mon/197_s.webp?v=4",
    "shinyBack": "img/mon/197_sb.webp?v=4"
   },
   "expYield": 23
  },
  {
   "id": "m198",
   "no": 183,
   "name": "ユウガルド",
   "types": [
    "ghost",
    "grass"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 83,
    "atk": 88,
    "def": 91,
    "spd": 86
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
    "grass_01",
    "grass_02",
    "grass_03",
    "grass_04",
    "grass_05",
    "grass_08",
    "grass_09",
    "normal_05",
    "normal_10",
    "normal_04",
    "dark_03",
    "dark_07",
    "bug_04",
    "bug_03",
    "ghost_x09",
    "ghost_x16",
    "ghost_x08",
    "ghost_x05",
    "ghost_x06",
    "ghost_x01",
    "ghost_x03",
    "ghost_x07",
    "grass_x07",
    "grass_x04",
    "grass_x01",
    "grass_x09",
    "grass_x05",
    "grass_x11",
    "dragon_x17",
    "dragon_x08",
    "ghost_05",
    "ghost_06",
    "grass_06",
    "grass_07",
    "normal_03",
    "fighting_05",
    "fighting_03",
    "steel_04",
    "steel_01",
    "ice_07",
    "ice_01",
    "ghost_x14",
    "ghost_x17",
    "ghost_x13",
    "grass_x15",
    "grass_x16",
    "dragon_x04"
   ],
   "desc": "ぼちに すむ。うしろに たっていても きづかない。ねむると からだから あまい においが する。",
   "sprite": {
    "seed": 813408035,
    "plan": "floaty",
    "size": 3,
    "image": "img/mon/198.webp?v=4",
    "back": "img/mon/198_b.webp?v=4",
    "shiny": "img/mon/198_s.webp?v=4",
    "shinyBack": "img/mon/198_sb.webp?v=4"
   },
   "expYield": 35
  },
  {
   "id": "m199",
   "no": 184,
   "name": "ジオルン",
   "types": [
    "ground",
    "steel"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 57,
    "atk": 53,
    "def": 72,
    "spd": 38
   },
   "evo": {
    "to": "m200",
    "level": 24
   },
   "stage": 1,
   "learnset": [
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_07",
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_07",
    "normal_10",
    "normal_04",
    "normal_05",
    "bug_03",
    "bug_04",
    "rock_07",
    "rock_02",
    "ground_x06",
    "ground_x05",
    "ground_x09",
    "ground_x03",
    "ground_x02",
    "ground_x11",
    "ground_x07",
    "steel_x17",
    "steel_x11",
    "steel_x06",
    "steel_x02",
    "steel_x04",
    "bug_x08",
    "bug_x04"
   ],
   "desc": "すなはまに すむ。じめんに もぐって ねむる。からだは はがねで できている。",
   "sprite": {
    "seed": 1740909996,
    "plan": "blob",
    "size": 1,
    "image": "img/mon/199.webp?v=4",
    "back": "img/mon/199_b.webp?v=4",
    "shiny": "img/mon/199_s.webp?v=4",
    "shinyBack": "img/mon/199_sb.webp?v=4"
   },
   "expYield": 22
  },
  {
   "id": "m200",
   "no": 185,
   "name": "ジオガルド",
   "types": [
    "ground",
    "steel"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 88,
    "atk": 76,
    "def": 104,
    "spd": 57
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_07",
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_07",
    "normal_10",
    "normal_04",
    "normal_05",
    "bug_03",
    "bug_04",
    "rock_07",
    "rock_02",
    "ground_x06",
    "ground_x05",
    "ground_x09",
    "ground_x03",
    "ground_x02",
    "ground_x11",
    "ground_x07",
    "steel_x17",
    "steel_x11",
    "steel_x06",
    "steel_x02",
    "steel_x04",
    "bug_x08",
    "bug_x04",
    "ground_05",
    "ground_06",
    "steel_05",
    "steel_06",
    "normal_09",
    "psychic_02",
    "psychic_08",
    "flying_02",
    "flying_04",
    "ground_x01",
    "ground_x04",
    "ground_x10",
    "ground_x14",
    "steel_x07",
    "steel_x14",
    "steel_x09",
    "steel_x13",
    "steel_x12",
    "steel_x10",
    "water_x10",
    "water_x11"
   ],
   "desc": "こうやに すむ。じめんに もぐって ねむる。さびないように ていれを かかさない。",
   "sprite": {
    "seed": 1740909996,
    "plan": "blob",
    "size": 3,
    "image": "img/mon/200.webp?v=4",
    "back": "img/mon/200_b.webp?v=4",
    "shiny": "img/mon/200_s.webp?v=4",
    "shinyBack": "img/mon/200_sb.webp?v=4"
   },
   "expYield": 32
  },
  {
   "id": "m201",
   "no": 186,
   "name": "ハクルン",
   "types": [
    "fairy",
    "dark"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 60,
    "atk": 62,
    "def": 45,
    "spd": 61
   },
   "evo": {
    "to": "m202",
    "level": 22
   },
   "stage": 1,
   "learnset": [
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_06",
    "fairy_07",
    "dark_01",
    "dark_02",
    "dark_03",
    "dark_04",
    "dark_07",
    "dark_08",
    "normal_10",
    "normal_04",
    "normal_09",
    "poison_01",
    "poison_07",
    "bug_07",
    "bug_04",
    "fairy_x03",
    "fairy_x05",
    "fairy_x11",
    "fairy_x16",
    "fairy_x06",
    "fairy_x02",
    "fairy_x08",
    "fairy_x17",
    "dark_x05",
    "dark_x11",
    "dark_x06",
    "dark_x08",
    "dark_x09",
    "dark_x02",
    "normal_x11",
    "normal_x07"
   ],
   "desc": "にじのふもとに すむ。あまい かおりで ひとを いやす。ずるがしこく わなを しかける。",
   "sprite": {
    "seed": 997310479,
    "plan": "floaty",
    "size": 1,
    "image": "img/mon/201.webp?v=4",
    "back": "img/mon/201_b.webp?v=4",
    "shiny": "img/mon/201_s.webp?v=4",
    "shinyBack": "img/mon/201_sb.webp?v=4"
   },
   "expYield": 23
  },
  {
   "id": "m202",
   "no": 187,
   "name": "ハクガルド",
   "types": [
    "fairy",
    "dark"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 93,
    "atk": 91,
    "def": 65,
    "spd": 91
   },
   "evo": null,
   "stage": 2,
   "learnset": [
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_06",
    "fairy_07",
    "dark_01",
    "dark_02",
    "dark_03",
    "dark_04",
    "dark_07",
    "dark_08",
    "normal_10",
    "normal_04",
    "normal_09",
    "poison_01",
    "poison_07",
    "bug_07",
    "bug_04",
    "fairy_x03",
    "fairy_x05",
    "fairy_x11",
    "fairy_x16",
    "fairy_x06",
    "fairy_x02",
    "fairy_x08",
    "fairy_x17",
    "dark_x05",
    "dark_x11",
    "dark_x06",
    "dark_x08",
    "dark_x09",
    "dark_x02",
    "normal_x11",
    "normal_x07",
    "fairy_04",
    "fairy_05",
    "dark_05",
    "dark_06",
    "normal_05",
    "steel_05",
    "steel_02",
    "fairy_x12",
    "fairy_x04",
    "fairy_x07",
    "fairy_x14",
    "dark_x17",
    "dark_x15",
    "dark_x04",
    "dark_x03",
    "dark_x16",
    "dark_x10",
    "ground_x13",
    "ground_x07"
   ],
   "desc": "ようせいの泉に すむ。ほしくずを まとって とぶ。くらやみで めが ひかる。",
   "sprite": {
    "seed": 997310479,
    "plan": "floaty",
    "size": 3,
    "image": "img/mon/202.webp?v=4",
    "back": "img/mon/202_b.webp?v=4",
    "shiny": "img/mon/202_s.webp?v=4",
    "shinyBack": "img/mon/202_sb.webp?v=4"
   },
   "expYield": 34
  },
  {
   "id": "m203",
   "no": 188,
   "name": "ミツチ",
   "types": [
    "bug",
    "fairy"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 45,
    "atk": 50,
    "def": 58,
    "spd": 48
   },
   "evo": {
    "to": "m204",
    "level": 15
   },
   "stage": 1,
   "learnset": [
    "bug_01",
    "bug_02",
    "bug_03",
    "bug_04",
    "bug_07",
    "bug_08",
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_06",
    "fairy_07",
    "normal_09",
    "normal_04",
    "normal_10",
    "grass_05",
    "grass_08",
    "electric_02",
    "electric_03",
    "bug_x11",
    "bug_x07",
    "bug_x09",
    "bug_x01",
    "bug_x04",
    "bug_x03",
    "bug_x06",
    "bug_x02",
    "fairy_x03",
    "fairy_x01",
    "fairy_x17",
    "fairy_x06",
    "fairy_x04",
    "fairy_x16",
    "fairy_x07",
    "fairy_x10",
    "dragon_x16",
    "dragon_x03"
   ],
   "desc": "じゅえきのでる木に すむ。じゅえきを もとめて あつまる。みたものを しあわせに する。",
   "sprite": {
    "seed": 129144958,
    "plan": "blob",
    "size": 1,
    "image": "img/mon/203.webp?v=4",
    "back": "img/mon/203_b.webp?v=4",
    "shiny": "img/mon/203_s.webp?v=4",
    "shinyBack": "img/mon/203_sb.webp?v=4"
   },
   "expYield": 20
  },
  {
   "id": "m204",
   "no": 189,
   "name": "ミツラ",
   "types": [
    "bug",
    "fairy"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 59,
    "atk": 68,
    "def": 76,
    "spd": 66
   },
   "evo": {
    "to": "m205",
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
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_06",
    "fairy_07",
    "normal_09",
    "normal_04",
    "normal_10",
    "grass_05",
    "grass_08",
    "electric_02",
    "electric_03",
    "bug_x11",
    "bug_x07",
    "bug_x09",
    "bug_x01",
    "bug_x04",
    "bug_x03",
    "bug_x06",
    "bug_x02",
    "fairy_x03",
    "fairy_x01",
    "fairy_x17",
    "fairy_x06",
    "fairy_x04",
    "fairy_x16",
    "fairy_x07",
    "fairy_x10",
    "dragon_x16",
    "dragon_x03",
    "bug_05",
    "fairy_04",
    "normal_08",
    "normal_05",
    "rock_05",
    "rock_02",
    "bug_x17",
    "bug_x05",
    "bug_x10",
    "bug_x16",
    "fairy_x05",
    "fairy_x11",
    "fighting_x09",
    "fighting_x06"
   ],
   "desc": "はなばたけに すむ。なんども だっぴを くりかえす。みたものを しあわせに する。",
   "sprite": {
    "seed": 129144958,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/204.webp?v=4",
    "back": "img/mon/204_b.webp?v=4",
    "shiny": "img/mon/204_s.webp?v=4",
    "shinyBack": "img/mon/204_sb.webp?v=4"
   },
   "expYield": 27
  },
  {
   "id": "m205",
   "no": 190,
   "name": "ミツリオン",
   "types": [
    "bug",
    "fairy"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 81,
    "atk": 92,
    "def": 107,
    "spd": 83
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
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_06",
    "fairy_07",
    "normal_09",
    "normal_04",
    "normal_10",
    "grass_05",
    "grass_08",
    "electric_02",
    "electric_03",
    "bug_x11",
    "bug_x07",
    "bug_x09",
    "bug_x01",
    "bug_x04",
    "bug_x03",
    "bug_x06",
    "bug_x02",
    "fairy_x03",
    "fairy_x01",
    "fairy_x17",
    "fairy_x06",
    "fairy_x04",
    "fairy_x16",
    "fairy_x07",
    "fairy_x10",
    "dragon_x16",
    "dragon_x03",
    "bug_05",
    "fairy_04",
    "normal_08",
    "normal_05",
    "rock_05",
    "rock_02",
    "bug_x17",
    "bug_x05",
    "bug_x10",
    "bug_x16",
    "fairy_x05",
    "fairy_x11",
    "fighting_x09",
    "fighting_x06",
    "bug_06",
    "fairy_05",
    "normal_03",
    "normal_01",
    "ground_01",
    "ground_05",
    "steel_03",
    "steel_04",
    "bug_x12",
    "bug_x15",
    "fairy_x09",
    "fairy_x12",
    "fairy_x13",
    "grass_x11",
    "grass_x13"
   ],
   "desc": "じゅえきのでる木に すむ。なんども だっぴを くりかえす。みたものを しあわせに する。",
   "sprite": {
    "seed": 129144958,
    "plan": "blob",
    "size": 3,
    "image": "img/mon/205.webp?v=4",
    "back": "img/mon/205_b.webp?v=4",
    "shiny": "img/mon/205_s.webp?v=4",
    "shinyBack": "img/mon/205_sb.webp?v=4"
   },
   "expYield": 36
  },
  {
   "id": "m206",
   "no": 191,
   "name": "コハチ",
   "types": [
    "rock",
    "bug"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 48,
    "atk": 52,
    "def": 59,
    "spd": 32
   },
   "evo": {
    "to": "m207",
    "level": 17
   },
   "stage": 1,
   "learnset": [
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_05",
    "rock_07",
    "bug_01",
    "bug_02",
    "bug_03",
    "bug_04",
    "bug_07",
    "bug_08",
    "normal_03",
    "normal_05",
    "normal_08",
    "fighting_03",
    "fighting_08",
    "dragon_07",
    "dragon_03",
    "rock_x08",
    "rock_x02",
    "rock_x03",
    "rock_x04",
    "rock_x09",
    "bug_x05",
    "bug_x10",
    "bug_x03",
    "bug_x17",
    "bug_x04",
    "bug_x06",
    "bug_x08",
    "normal_x03",
    "normal_x10"
   ],
   "desc": "いせきに すむ。ぶつかると いしの かけらが とびちる。なんども だっぴを くりかえす。",
   "sprite": {
    "seed": 2144407451,
    "plan": "quad",
    "size": 1,
    "image": "img/mon/206.webp?v=4",
    "back": "img/mon/206_b.webp?v=4",
    "shiny": "img/mon/206_s.webp?v=4",
    "shinyBack": "img/mon/206_sb.webp?v=4"
   },
   "expYield": 19
  },
  {
   "id": "m207",
   "no": 192,
   "name": "コハラ",
   "types": [
    "rock",
    "bug"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 68,
    "atk": 71,
    "def": 85,
    "spd": 45
   },
   "evo": {
    "to": "m208",
    "level": 33
   },
   "stage": 2,
   "learnset": [
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_05",
    "rock_07",
    "bug_01",
    "bug_02",
    "bug_03",
    "bug_04",
    "bug_07",
    "bug_08",
    "normal_03",
    "normal_05",
    "normal_08",
    "fighting_03",
    "fighting_08",
    "dragon_07",
    "dragon_03",
    "rock_x08",
    "rock_x02",
    "rock_x03",
    "rock_x04",
    "rock_x09",
    "bug_x05",
    "bug_x10",
    "bug_x03",
    "bug_x17",
    "bug_x04",
    "bug_x06",
    "bug_x08",
    "normal_x03",
    "normal_x10",
    "rock_04",
    "bug_05",
    "normal_09",
    "normal_02",
    "water_07",
    "water_04",
    "steel_01",
    "steel_03",
    "rock_x17",
    "rock_x13",
    "rock_x16",
    "rock_x01",
    "rock_x07",
    "bug_x13",
    "bug_x16",
    "grass_x12",
    "grass_x11"
   ],
   "desc": "がけに すむ。いわを たべて おおきくなる。かたい からで みを まもる。",
   "sprite": {
    "seed": 2144407451,
    "plan": "quad",
    "size": 2,
    "image": "img/mon/207.webp?v=4",
    "back": "img/mon/207_b.webp?v=4",
    "shiny": "img/mon/207_s.webp?v=4",
    "shinyBack": "img/mon/207_sb.webp?v=4"
   },
   "expYield": 27
  },
  {
   "id": "m208",
   "no": 193,
   "name": "コハリオン",
   "types": [
    "rock",
    "bug"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 82,
    "atk": 89,
    "def": 101,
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
    "bug_01",
    "bug_02",
    "bug_03",
    "bug_04",
    "bug_07",
    "bug_08",
    "normal_03",
    "normal_05",
    "normal_08",
    "fighting_03",
    "fighting_08",
    "dragon_07",
    "dragon_03",
    "rock_x08",
    "rock_x02",
    "rock_x03",
    "rock_x04",
    "rock_x09",
    "bug_x05",
    "bug_x10",
    "bug_x03",
    "bug_x17",
    "bug_x04",
    "bug_x06",
    "bug_x08",
    "normal_x03",
    "normal_x10",
    "rock_04",
    "bug_05",
    "normal_09",
    "normal_02",
    "water_07",
    "water_04",
    "steel_01",
    "steel_03",
    "rock_x17",
    "rock_x13",
    "rock_x16",
    "rock_x01",
    "rock_x07",
    "bug_x13",
    "bug_x16",
    "grass_x12",
    "grass_x11",
    "rock_06",
    "bug_06",
    "normal_06",
    "dragon_02",
    "dragon_04",
    "ghost_05",
    "ghost_04",
    "rock_x14",
    "rock_x05",
    "rock_x06",
    "bug_x11",
    "water_x07",
    "water_x03"
   ],
   "desc": "がけに すむ。ぶつかると いしの かけらが とびちる。かたい からで みを まもる。",
   "sprite": {
    "seed": 2144407451,
    "plan": "quad",
    "size": 3,
    "image": "img/mon/208.webp?v=4",
    "back": "img/mon/208_b.webp?v=4",
    "shiny": "img/mon/208_s.webp?v=4",
    "shinyBack": "img/mon/208_sb.webp?v=4"
   },
   "expYield": 33
  },
  {
   "id": "m209",
   "no": 194,
   "name": "カイチ",
   "types": [
    "water",
    "steel"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 46,
    "atk": 52,
    "def": 60,
    "spd": 35
   },
   "evo": {
    "to": "m210",
    "level": 18
   },
   "stage": 1,
   "learnset": [
    "water_01",
    "water_02",
    "water_03",
    "water_05",
    "water_07",
    "water_08",
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_07",
    "normal_01",
    "normal_10",
    "normal_09",
    "fairy_02",
    "fairy_01",
    "flying_07",
    "flying_04",
    "fire_01",
    "fire_02",
    "water_x09",
    "water_x04",
    "water_x02",
    "water_x11",
    "water_x16",
    "steel_x03",
    "steel_x02",
    "steel_x10",
    "steel_x16",
    "steel_x07",
    "steel_x17",
    "steel_x06",
    "ghost_x08",
    "ghost_x05"
   ],
   "desc": "きよらかな川に すむ。ひとばんで みずうみを ひとまわり およぐ。ギアの おとで きもちを つたえる。",
   "sprite": {
    "seed": 53614740,
    "plan": "blob",
    "size": 1,
    "image": "img/mon/209.webp?v=4",
    "back": "img/mon/209_b.webp?v=4",
    "shiny": "img/mon/209_s.webp?v=4",
    "shinyBack": "img/mon/209_sb.webp?v=4"
   },
   "expYield": 19
  },
  {
   "id": "m210",
   "no": 195,
   "name": "カイラ",
   "types": [
    "water",
    "steel"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 65,
    "atk": 75,
    "def": 87,
    "spd": 50
   },
   "evo": {
    "to": "m211",
    "level": 30
   },
   "stage": 2,
   "learnset": [
    "water_01",
    "water_02",
    "water_03",
    "water_05",
    "water_07",
    "water_08",
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_07",
    "normal_01",
    "normal_10",
    "normal_09",
    "fairy_02",
    "fairy_01",
    "flying_07",
    "flying_04",
    "fire_01",
    "fire_02",
    "water_x09",
    "water_x04",
    "water_x02",
    "water_x11",
    "water_x16",
    "steel_x03",
    "steel_x02",
    "steel_x10",
    "steel_x16",
    "steel_x07",
    "steel_x17",
    "steel_x06",
    "ghost_x08",
    "ghost_x05",
    "water_04",
    "steel_05",
    "normal_02",
    "psychic_02",
    "psychic_03",
    "water_x12",
    "water_x03",
    "steel_x09",
    "steel_x11",
    "steel_x01",
    "steel_x12",
    "electric_x05",
    "electric_x11"
   ],
   "desc": "きよらかな川に すむ。ひとばんで みずうみを ひとまわり およぐ。ギアの おとで きもちを つたえる。",
   "sprite": {
    "seed": 53614740,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/210.webp?v=4",
    "back": "img/mon/210_b.webp?v=4",
    "shiny": "img/mon/210_s.webp?v=4",
    "shinyBack": "img/mon/210_sb.webp?v=4"
   },
   "expYield": 28
  },
  {
   "id": "m211",
   "no": 196,
   "name": "カイリオン",
   "types": [
    "water",
    "steel"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 84,
    "atk": 94,
    "def": 103,
    "spd": 61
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
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_07",
    "normal_01",
    "normal_10",
    "normal_09",
    "fairy_02",
    "fairy_01",
    "flying_07",
    "flying_04",
    "fire_01",
    "fire_02",
    "water_x09",
    "water_x04",
    "water_x02",
    "water_x11",
    "water_x16",
    "steel_x03",
    "steel_x02",
    "steel_x10",
    "steel_x16",
    "steel_x07",
    "steel_x17",
    "steel_x06",
    "ghost_x08",
    "ghost_x05",
    "water_04",
    "steel_05",
    "normal_02",
    "psychic_02",
    "psychic_03",
    "water_x12",
    "water_x03",
    "steel_x09",
    "steel_x11",
    "steel_x01",
    "steel_x12",
    "electric_x05",
    "electric_x11",
    "water_06",
    "steel_06",
    "normal_05",
    "dragon_04",
    "dragon_05",
    "dark_05",
    "dark_02",
    "water_x07",
    "water_x06",
    "water_x14",
    "steel_x04",
    "steel_x15",
    "ground_x04",
    "ground_x02"
   ],
   "desc": "みずうみに すむ。みずを はじく つやつやの ひふ。ギアの おとで きもちを つたえる。",
   "sprite": {
    "seed": 53614740,
    "plan": "blob",
    "size": 3,
    "image": "img/mon/211.webp?v=4",
    "back": "img/mon/211_b.webp?v=4",
    "shiny": "img/mon/211_s.webp?v=4",
    "shinyBack": "img/mon/211_sb.webp?v=4"
   },
   "expYield": 34
  },
  {
   "id": "m212",
   "no": 197,
   "name": "キリチ",
   "types": [
    "ghost",
    "flying"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 41,
    "atk": 55,
    "def": 47,
    "spd": 62
   },
   "evo": {
    "to": "m213",
    "level": 15
   },
   "stage": 1,
   "learnset": [
    "ghost_01",
    "ghost_02",
    "ghost_03",
    "ghost_04",
    "ghost_07",
    "ghost_08",
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_07",
    "normal_05",
    "normal_03",
    "normal_08",
    "water_01",
    "water_08",
    "psychic_03",
    "psychic_02",
    "ghost_x06",
    "ghost_x17",
    "ghost_x07",
    "ghost_x01",
    "ghost_x16",
    "ghost_x09",
    "ghost_x11",
    "flying_x09",
    "flying_x03",
    "flying_x16",
    "flying_x10",
    "flying_x01",
    "flying_x06",
    "flying_x11",
    "flying_x04",
    "rock_x01",
    "rock_x03"
   ],
   "desc": "ぼちに すむ。さわろうとすると すりぬける。かぜを よんで そらを まう。",
   "sprite": {
    "seed": 1849646317,
    "plan": "floaty",
    "size": 1,
    "image": "img/mon/212.webp?v=4",
    "back": "img/mon/212_b.webp?v=4",
    "shiny": "img/mon/212_s.webp?v=4",
    "shinyBack": "img/mon/212_sb.webp?v=4"
   },
   "expYield": 20
  },
  {
   "id": "m213",
   "no": 198,
   "name": "キリラ",
   "types": [
    "ghost",
    "flying"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 60,
    "atk": 74,
    "def": 62,
    "spd": 83
   },
   "evo": {
    "to": "m214",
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
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_07",
    "normal_05",
    "normal_03",
    "normal_08",
    "water_01",
    "water_08",
    "psychic_03",
    "psychic_02",
    "ghost_x06",
    "ghost_x17",
    "ghost_x07",
    "ghost_x01",
    "ghost_x16",
    "ghost_x09",
    "ghost_x11",
    "flying_x09",
    "flying_x03",
    "flying_x16",
    "flying_x10",
    "flying_x01",
    "flying_x06",
    "flying_x11",
    "flying_x04",
    "rock_x01",
    "rock_x03",
    "ghost_05",
    "flying_05",
    "normal_04",
    "normal_01",
    "water_05",
    "water_02",
    "poison_01",
    "poison_02",
    "ghost_x04",
    "ghost_x03",
    "ghost_x05",
    "flying_x05",
    "flying_x02",
    "flying_x08",
    "flying_x17",
    "poison_x05",
    "poison_x10"
   ],
   "desc": "よるの遺跡に すむ。さわろうとすると すりぬける。たかい ところから えものを さがす。",
   "sprite": {
    "seed": 1849646317,
    "plan": "floaty",
    "size": 2,
    "image": "img/mon/213.webp?v=4",
    "back": "img/mon/213_b.webp?v=4",
    "shiny": "img/mon/213_s.webp?v=4",
    "shinyBack": "img/mon/213_sb.webp?v=4"
   },
   "expYield": 28
  },
  {
   "id": "m214",
   "no": 199,
   "name": "キリリオン",
   "types": [
    "ghost",
    "flying"
   ],
   "rarity": 5,
   "legendary": false,
   "base": {
    "hp": 73,
    "atk": 99,
    "def": 82,
    "spd": 111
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
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_07",
    "normal_05",
    "normal_03",
    "normal_08",
    "water_01",
    "water_08",
    "psychic_03",
    "psychic_02",
    "ghost_x06",
    "ghost_x17",
    "ghost_x07",
    "ghost_x01",
    "ghost_x16",
    "ghost_x09",
    "ghost_x11",
    "flying_x09",
    "flying_x03",
    "flying_x16",
    "flying_x10",
    "flying_x01",
    "flying_x06",
    "flying_x11",
    "flying_x04",
    "rock_x01",
    "rock_x03",
    "ghost_05",
    "flying_05",
    "normal_04",
    "normal_01",
    "water_05",
    "water_02",
    "poison_01",
    "poison_02",
    "ghost_x04",
    "ghost_x03",
    "ghost_x05",
    "flying_x05",
    "flying_x02",
    "flying_x08",
    "flying_x17",
    "poison_x05",
    "poison_x10",
    "ghost_06",
    "flying_06",
    "normal_02",
    "grass_02",
    "grass_08",
    "ghost_x02",
    "ghost_x10",
    "flying_x14",
    "ground_x17",
    "ground_x01"
   ],
   "desc": "ぼちに すむ。ふしぎな わらいごえが きこえる。わたりの きせつに なると むれを つくる。",
   "sprite": {
    "seed": 1849646317,
    "plan": "floaty",
    "size": 3,
    "image": "img/mon/214.webp?v=4",
    "back": "img/mon/214_b.webp?v=4",
    "shiny": "img/mon/214_s.webp?v=4",
    "shinyBack": "img/mon/214_sb.webp?v=4"
   },
   "expYield": 36
  },
  {
   "id": "m215",
   "no": 200,
   "name": "ボルチ",
   "types": [
    "electric",
    "rock"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 58,
    "atk": 49,
    "def": 47,
    "spd": 54
   },
   "evo": {
    "to": "m216",
    "level": 18
   },
   "stage": 1,
   "learnset": [
    "electric_01",
    "electric_02",
    "electric_03",
    "electric_04",
    "electric_07",
    "electric_08",
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_05",
    "rock_07",
    "normal_10",
    "normal_09",
    "normal_08",
    "dragon_03",
    "dragon_07",
    "bug_04",
    "bug_03",
    "poison_06",
    "poison_01",
    "electric_x01",
    "electric_x07",
    "electric_x02",
    "electric_x06",
    "electric_x11",
    "rock_x01",
    "rock_x09",
    "rock_x03",
    "rock_x05",
    "rock_x06",
    "rock_x16",
    "rock_x07",
    "rock_x11",
    "dragon_x03",
    "dragon_x04"
   ],
   "desc": "ネオン街に すむ。かみなりの よるは おおはしゃぎ。いわを たべて おおきくなる。",
   "sprite": {
    "seed": 75930800,
    "plan": "quad",
    "size": 1,
    "image": "img/mon/215.webp?v=4",
    "back": "img/mon/215_b.webp?v=4",
    "shiny": "img/mon/215_s.webp?v=4",
    "shinyBack": "img/mon/215_sb.webp?v=4"
   },
   "expYield": 21
  },
  {
   "id": "m216",
   "no": 201,
   "name": "ボルラ",
   "types": [
    "electric",
    "rock"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 77,
    "atk": 68,
    "def": 68,
    "spd": 75
   },
   "evo": {
    "to": "m217",
    "level": 35
   },
   "stage": 2,
   "learnset": [
    "electric_01",
    "electric_02",
    "electric_03",
    "electric_04",
    "electric_07",
    "electric_08",
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_05",
    "rock_07",
    "normal_10",
    "normal_09",
    "normal_08",
    "dragon_03",
    "dragon_07",
    "bug_04",
    "bug_03",
    "poison_06",
    "poison_01",
    "electric_x01",
    "electric_x07",
    "electric_x02",
    "electric_x06",
    "electric_x11",
    "rock_x01",
    "rock_x09",
    "rock_x03",
    "rock_x05",
    "rock_x06",
    "rock_x16",
    "rock_x07",
    "rock_x11",
    "dragon_x03",
    "dragon_x04",
    "electric_05",
    "rock_04",
    "normal_03",
    "normal_04",
    "grass_03",
    "grass_06",
    "bug_05",
    "electric_x05",
    "electric_x04",
    "electric_x17",
    "rock_x04",
    "rock_x13",
    "rock_x17",
    "rock_x10",
    "dark_x11",
    "dark_x03"
   ],
   "desc": "はつでんしょに すむ。かみなりの よるは おおはしゃぎ。いわを たべて おおきくなる。",
   "sprite": {
    "seed": 75930800,
    "plan": "quad",
    "size": 2,
    "image": "img/mon/216.webp?v=4",
    "back": "img/mon/216_b.webp?v=4",
    "shiny": "img/mon/216_s.webp?v=4",
    "shinyBack": "img/mon/216_sb.webp?v=4"
   },
   "expYield": 29
  },
  {
   "id": "m217",
   "no": 202,
   "name": "ボルリオン",
   "types": [
    "electric",
    "rock"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 103,
    "atk": 91,
    "def": 87,
    "spd": 101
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
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_05",
    "rock_07",
    "normal_10",
    "normal_09",
    "normal_08",
    "dragon_03",
    "dragon_07",
    "bug_04",
    "bug_03",
    "poison_06",
    "poison_01",
    "electric_x01",
    "electric_x07",
    "electric_x02",
    "electric_x06",
    "electric_x11",
    "rock_x01",
    "rock_x09",
    "rock_x03",
    "rock_x05",
    "rock_x06",
    "rock_x16",
    "rock_x07",
    "rock_x11",
    "dragon_x03",
    "dragon_x04",
    "electric_05",
    "rock_04",
    "normal_03",
    "normal_04",
    "grass_03",
    "grass_06",
    "bug_05",
    "electric_x05",
    "electric_x04",
    "electric_x17",
    "rock_x04",
    "rock_x13",
    "rock_x17",
    "rock_x10",
    "dark_x11",
    "dark_x03",
    "electric_06",
    "rock_06",
    "normal_02",
    "normal_06",
    "water_05",
    "water_03",
    "dark_08",
    "dark_01",
    "electric_x14",
    "electric_x13",
    "rock_x15",
    "rock_x12",
    "ground_x01",
    "ground_x07"
   ],
   "desc": "でんせんの上に すむ。かみなりの よるは おおはしゃぎ。いわを たべて おおきくなる。",
   "sprite": {
    "seed": 75930800,
    "plan": "quad",
    "size": 3,
    "image": "img/mon/217.webp?v=4",
    "back": "img/mon/217_b.webp?v=4",
    "shiny": "img/mon/217_s.webp?v=4",
    "shinyBack": "img/mon/217_sb.webp?v=4"
   },
   "expYield": 38
  },
  {
   "id": "m218",
   "no": 203,
   "name": "セツチ",
   "types": [
    "ice",
    "ground"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 57,
    "atk": 49,
    "def": 54,
    "spd": 47
   },
   "evo": {
    "to": "m219",
    "level": 15
   },
   "stage": 1,
   "learnset": [
    "ice_01",
    "ice_02",
    "ice_03",
    "ice_04",
    "ice_07",
    "ice_08",
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_07",
    "normal_03",
    "normal_01",
    "normal_02",
    "fire_08",
    "fire_01",
    "bug_07",
    "bug_04",
    "ice_x07",
    "ice_x04",
    "ice_x02",
    "ice_x03",
    "ice_x09",
    "ice_x01",
    "ice_x11",
    "ground_x01",
    "ground_x03",
    "ground_x06",
    "ground_x17",
    "ground_x09",
    "ground_x02",
    "ground_x04",
    "poison_x01",
    "poison_x08"
   ],
   "desc": "つめたい洞窟に すむ。あたたかい ばしょが にがて。じめんに もぐって ねむる。",
   "sprite": {
    "seed": 756261945,
    "plan": "floaty",
    "size": 1,
    "image": "img/mon/218.webp?v=4",
    "back": "img/mon/218_b.webp?v=4",
    "shiny": "img/mon/218_s.webp?v=4",
    "shinyBack": "img/mon/218_sb.webp?v=4"
   },
   "expYield": 21
  },
  {
   "id": "m219",
   "no": 204,
   "name": "セツラ",
   "types": [
    "ice",
    "ground"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 78,
    "atk": 68,
    "def": 72,
    "spd": 65
   },
   "evo": {
    "to": "m220",
    "level": 30
   },
   "stage": 2,
   "learnset": [
    "ice_01",
    "ice_02",
    "ice_03",
    "ice_04",
    "ice_07",
    "ice_08",
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_07",
    "normal_03",
    "normal_01",
    "normal_02",
    "fire_08",
    "fire_01",
    "bug_07",
    "bug_04",
    "ice_x07",
    "ice_x04",
    "ice_x02",
    "ice_x03",
    "ice_x09",
    "ice_x01",
    "ice_x11",
    "ground_x01",
    "ground_x03",
    "ground_x06",
    "ground_x17",
    "ground_x09",
    "ground_x02",
    "ground_x04",
    "poison_x01",
    "poison_x08",
    "ice_05",
    "ground_05",
    "normal_10",
    "normal_04",
    "ghost_08",
    "ghost_01",
    "psychic_05",
    "psychic_02",
    "ice_x16",
    "ice_x06",
    "ice_x05",
    "ground_x05",
    "ground_x16",
    "fire_x10",
    "fire_x13"
   ],
   "desc": "こおった湖に すむ。あたたかい ばしょが にがて。すなを まきあげて てきを まどわす。",
   "sprite": {
    "seed": 756261945,
    "plan": "floaty",
    "size": 2,
    "image": "img/mon/219.webp?v=4",
    "back": "img/mon/219_b.webp?v=4",
    "shiny": "img/mon/219_s.webp?v=4",
    "shinyBack": "img/mon/219_sb.webp?v=4"
   },
   "expYield": 28
  },
  {
   "id": "m220",
   "no": 205,
   "name": "セツリオン",
   "types": [
    "ice",
    "ground"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 103,
    "atk": 90,
    "def": 93,
    "spd": 83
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
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_07",
    "normal_03",
    "normal_01",
    "normal_02",
    "fire_08",
    "fire_01",
    "bug_07",
    "bug_04",
    "ice_x07",
    "ice_x04",
    "ice_x02",
    "ice_x03",
    "ice_x09",
    "ice_x01",
    "ice_x11",
    "ground_x01",
    "ground_x03",
    "ground_x06",
    "ground_x17",
    "ground_x09",
    "ground_x02",
    "ground_x04",
    "poison_x01",
    "poison_x08",
    "ice_05",
    "ground_05",
    "normal_10",
    "normal_04",
    "ghost_08",
    "ghost_01",
    "psychic_05",
    "psychic_02",
    "ice_x16",
    "ice_x06",
    "ice_x05",
    "ground_x05",
    "ground_x16",
    "fire_x10",
    "fire_x13",
    "ice_06",
    "ground_06",
    "normal_09",
    "grass_03",
    "grass_02",
    "flying_03",
    "flying_04",
    "ice_x13",
    "ice_x14",
    "ground_x14",
    "ground_x10",
    "ground_x12",
    "ground_x07",
    "poison_x11",
    "poison_x05"
   ],
   "desc": "ゆきやまに すむ。ゆきを まとって すがたを かくす。じめんに もぐって ねむる。",
   "sprite": {
    "seed": 756261945,
    "plan": "floaty",
    "size": 3,
    "image": "img/mon/220.webp?v=4",
    "back": "img/mon/220_b.webp?v=4",
    "shiny": "img/mon/220_s.webp?v=4",
    "shinyBack": "img/mon/220_sb.webp?v=4"
   },
   "expYield": 37
  },
  {
   "id": "m221",
   "no": 206,
   "name": "ホウチ",
   "types": [
    "fire",
    "flying"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 41,
    "atk": 63,
    "def": 47,
    "spd": 45
   },
   "evo": {
    "to": "m222",
    "level": 15
   },
   "stage": 1,
   "learnset": [
    "fire_01",
    "fire_02",
    "fire_03",
    "fire_04",
    "fire_08",
    "fire_09",
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_07",
    "normal_10",
    "normal_05",
    "normal_02",
    "fairy_06",
    "fairy_02",
    "fire_x01",
    "fire_x03",
    "fire_x09",
    "fire_x02",
    "fire_x05",
    "fire_x10",
    "flying_x02",
    "flying_x16",
    "flying_x01",
    "flying_x06",
    "flying_x07",
    "flying_x04",
    "flying_x11",
    "electric_x05",
    "electric_x03"
   ],
   "desc": "あたたかい岩場に すむ。ひばなを ちらして なわばりを しめす。かぜを よんで そらを まう。",
   "sprite": {
    "seed": 1730571909,
    "plan": "blob",
    "size": 1,
    "image": "img/mon/221.webp?v=4",
    "back": "img/mon/221_b.webp?v=4",
    "shiny": "img/mon/221_s.webp?v=4",
    "shinyBack": "img/mon/221_sb.webp?v=4"
   },
   "expYield": 20
  },
  {
   "id": "m222",
   "no": 207,
   "name": "ホウラ",
   "types": [
    "fire",
    "flying"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 55,
    "atk": 85,
    "def": 67,
    "spd": 59
   },
   "evo": {
    "to": "m223",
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
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_07",
    "normal_10",
    "normal_05",
    "normal_02",
    "fairy_06",
    "fairy_02",
    "fire_x01",
    "fire_x03",
    "fire_x09",
    "fire_x02",
    "fire_x05",
    "fire_x10",
    "flying_x02",
    "flying_x16",
    "flying_x01",
    "flying_x06",
    "flying_x07",
    "flying_x04",
    "flying_x11",
    "electric_x05",
    "electric_x03",
    "fire_05",
    "fire_06",
    "flying_05",
    "normal_01",
    "normal_03",
    "normal_06",
    "rock_03",
    "rock_07",
    "dark_07",
    "dark_08",
    "fairy_04",
    "fairy_01",
    "fire_x17",
    "fire_x11",
    "fire_x06",
    "fire_x07",
    "flying_x13",
    "flying_x09",
    "flying_x03",
    "ground_x04",
    "ground_x13"
   ],
   "desc": "たき火のそばに すむ。ひばなを ちらして なわばりを しめす。わたりの きせつに なると むれを つくる。",
   "sprite": {
    "seed": 1730571909,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/222.webp?v=4",
    "back": "img/mon/222_b.webp?v=4",
    "shiny": "img/mon/222_s.webp?v=4",
    "shinyBack": "img/mon/222_sb.webp?v=4"
   },
   "expYield": 27
  },
  {
   "id": "m223",
   "no": 208,
   "name": "ホウリオン",
   "types": [
    "fire",
    "flying"
   ],
   "rarity": 5,
   "legendary": false,
   "base": {
    "hp": 71,
    "atk": 116,
    "def": 85,
    "spd": 83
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
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_07",
    "normal_10",
    "normal_05",
    "normal_02",
    "fairy_06",
    "fairy_02",
    "fire_x01",
    "fire_x03",
    "fire_x09",
    "fire_x02",
    "fire_x05",
    "fire_x10",
    "flying_x02",
    "flying_x16",
    "flying_x01",
    "flying_x06",
    "flying_x07",
    "flying_x04",
    "flying_x11",
    "electric_x05",
    "electric_x03",
    "fire_05",
    "fire_06",
    "flying_05",
    "normal_01",
    "normal_03",
    "normal_06",
    "rock_03",
    "rock_07",
    "dark_07",
    "dark_08",
    "fairy_04",
    "fairy_01",
    "fire_x17",
    "fire_x11",
    "fire_x06",
    "fire_x07",
    "flying_x13",
    "flying_x09",
    "flying_x03",
    "ground_x04",
    "ground_x13",
    "fire_07",
    "flying_06",
    "bug_04",
    "bug_08",
    "fighting_02",
    "fighting_06",
    "fire_x16",
    "fire_x13",
    "fire_x04",
    "flying_x15",
    "flying_x08",
    "poison_x04",
    "poison_x08"
   ],
   "desc": "たき火のそばに すむ。ひばなを ちらして なわばりを しめす。わたりの きせつに なると むれを つくる。",
   "sprite": {
    "seed": 1730571909,
    "plan": "blob",
    "size": 3,
    "image": "img/mon/223.webp?v=4",
    "back": "img/mon/223_b.webp?v=4",
    "shiny": "img/mon/223_s.webp?v=4",
    "shinyBack": "img/mon/223_sb.webp?v=4"
   },
   "expYield": 36
  },
  {
   "id": "m224",
   "no": 209,
   "name": "センチ",
   "types": [
    "fighting",
    "steel"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 42,
    "atk": 46,
    "def": 59,
    "spd": 48
   },
   "evo": {
    "to": "m225",
    "level": 17
   },
   "stage": 1,
   "learnset": [
    "fighting_01",
    "fighting_02",
    "fighting_03",
    "fighting_04",
    "fighting_08",
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_07",
    "normal_04",
    "normal_03",
    "normal_10",
    "poison_06",
    "poison_01",
    "ghost_02",
    "ghost_08",
    "fighting_x09",
    "fighting_x16",
    "fighting_x05",
    "fighting_x03",
    "fighting_x02",
    "fighting_x11",
    "fighting_x07",
    "fighting_x04",
    "steel_x01",
    "steel_x05",
    "steel_x07",
    "steel_x04",
    "steel_x10",
    "ice_x01",
    "ice_x05"
   ],
   "desc": "ふるい修行場に すむ。きんにくが じまん。ギアの おとで きもちを つたえる。",
   "sprite": {
    "seed": 1874167075,
    "plan": "biped",
    "size": 1,
    "image": "img/mon/224.webp?v=4",
    "back": "img/mon/224_b.webp?v=4",
    "shiny": "img/mon/224_s.webp?v=4",
    "shinyBack": "img/mon/224_sb.webp?v=4"
   },
   "expYield": 20
  },
  {
   "id": "m225",
   "no": 210,
   "name": "センラ",
   "types": [
    "fighting",
    "steel"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 58,
    "atk": 65,
    "def": 86,
    "spd": 69
   },
   "evo": {
    "to": "m226",
    "level": 34
   },
   "stage": 2,
   "learnset": [
    "fighting_01",
    "fighting_02",
    "fighting_03",
    "fighting_04",
    "fighting_08",
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_07",
    "normal_04",
    "normal_03",
    "normal_10",
    "poison_06",
    "poison_01",
    "ghost_02",
    "ghost_08",
    "fighting_x09",
    "fighting_x16",
    "fighting_x05",
    "fighting_x03",
    "fighting_x02",
    "fighting_x11",
    "fighting_x07",
    "fighting_x04",
    "steel_x01",
    "steel_x05",
    "steel_x07",
    "steel_x04",
    "steel_x10",
    "ice_x01",
    "ice_x05",
    "fighting_05",
    "fighting_06",
    "steel_05",
    "normal_01",
    "normal_05",
    "ice_02",
    "ice_07",
    "fire_09",
    "fire_06",
    "fighting_x01",
    "fighting_x12",
    "fighting_x06",
    "fighting_x10",
    "steel_x11",
    "steel_x08",
    "steel_x17",
    "steel_x16",
    "steel_x13",
    "steel_x12",
    "fire_x10",
    "fire_x08"
   ],
   "desc": "やまの道場に すむ。つよい あいてを みると わくわくする。じしゃくに すいよせられる。",
   "sprite": {
    "seed": 1874167075,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/225.webp?v=4",
    "back": "img/mon/225_b.webp?v=4",
    "shiny": "img/mon/225_s.webp?v=4",
    "shinyBack": "img/mon/225_sb.webp?v=4"
   },
   "expYield": 28
  },
  {
   "id": "m226",
   "no": 211,
   "name": "センリオン",
   "types": [
    "fighting",
    "steel"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 75,
    "atk": 85,
    "def": 111,
    "spd": 89
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "fighting_01",
    "fighting_02",
    "fighting_03",
    "fighting_04",
    "fighting_08",
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_07",
    "normal_04",
    "normal_03",
    "normal_10",
    "poison_06",
    "poison_01",
    "ghost_02",
    "ghost_08",
    "fighting_x09",
    "fighting_x16",
    "fighting_x05",
    "fighting_x03",
    "fighting_x02",
    "fighting_x11",
    "fighting_x07",
    "fighting_x04",
    "steel_x01",
    "steel_x05",
    "steel_x07",
    "steel_x04",
    "steel_x10",
    "ice_x01",
    "ice_x05",
    "fighting_05",
    "fighting_06",
    "steel_05",
    "normal_01",
    "normal_05",
    "ice_02",
    "ice_07",
    "fire_09",
    "fire_06",
    "fighting_x01",
    "fighting_x12",
    "fighting_x06",
    "fighting_x10",
    "steel_x11",
    "steel_x08",
    "steel_x17",
    "steel_x16",
    "steel_x13",
    "steel_x12",
    "fire_x10",
    "fire_x08",
    "fighting_07",
    "steel_06",
    "normal_09",
    "dark_03",
    "dark_01",
    "ghost_07",
    "steel_x03",
    "steel_x14",
    "normal_x04",
    "normal_x05"
   ],
   "desc": "がけの上に すむ。きんにくが じまん。じしゃくに すいよせられる。",
   "sprite": {
    "seed": 1874167075,
    "plan": "biped",
    "size": 3,
    "image": "img/mon/226.webp?v=4",
    "back": "img/mon/226_b.webp?v=4",
    "shiny": "img/mon/226_s.webp?v=4",
    "shinyBack": "img/mon/226_sb.webp?v=4"
   },
   "expYield": 36
  },
  {
   "id": "m227",
   "no": 212,
   "name": "ビオチ",
   "types": [
    "poison",
    "grass"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 52,
    "atk": 42,
    "def": 49,
    "spd": 47
   },
   "evo": {
    "to": "m228",
    "level": 14
   },
   "stage": 1,
   "learnset": [
    "poison_01",
    "poison_02",
    "poison_03",
    "poison_06",
    "poison_07",
    "grass_01",
    "grass_02",
    "grass_03",
    "grass_04",
    "grass_05",
    "grass_08",
    "grass_09",
    "normal_01",
    "normal_08",
    "normal_03",
    "psychic_02",
    "psychic_03",
    "fire_03",
    "fire_01",
    "poison_x11",
    "poison_x09",
    "poison_x05",
    "poison_x03",
    "poison_x17",
    "grass_x06",
    "grass_x03",
    "grass_x04",
    "grass_x01",
    "grass_x10",
    "grass_x16",
    "grass_x07",
    "grass_x05",
    "fighting_x04",
    "fighting_x05"
   ],
   "desc": "ごみすてばに すむ。ふれた くさが たちまち かれる。つちの なかで ふゆを こす。",
   "sprite": {
    "seed": 1415344355,
    "plan": "bug",
    "size": 1,
    "image": "img/mon/227.webp?v=4",
    "back": "img/mon/227_b.webp?v=4",
    "shiny": "img/mon/227_s.webp?v=4",
    "shinyBack": "img/mon/227_sb.webp?v=4"
   },
   "expYield": 19
  },
  {
   "id": "m228",
   "no": 213,
   "name": "ビオラ",
   "types": [
    "poison",
    "grass"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 69,
    "atk": 56,
    "def": 70,
    "spd": 66
   },
   "evo": {
    "to": "m229",
    "level": 31
   },
   "stage": 2,
   "learnset": [
    "poison_01",
    "poison_02",
    "poison_03",
    "poison_06",
    "poison_07",
    "grass_01",
    "grass_02",
    "grass_03",
    "grass_04",
    "grass_05",
    "grass_08",
    "grass_09",
    "normal_01",
    "normal_08",
    "normal_03",
    "psychic_02",
    "psychic_03",
    "fire_03",
    "fire_01",
    "poison_x11",
    "poison_x09",
    "poison_x05",
    "poison_x03",
    "poison_x17",
    "grass_x06",
    "grass_x03",
    "grass_x04",
    "grass_x01",
    "grass_x10",
    "grass_x16",
    "grass_x07",
    "grass_x05",
    "fighting_x04",
    "fighting_x05",
    "poison_04",
    "grass_06",
    "normal_04",
    "normal_06",
    "normal_05",
    "dragon_04",
    "dragon_01",
    "fire_08",
    "fire_04",
    "ghost_02",
    "ghost_05",
    "poison_x10",
    "poison_x02",
    "poison_x16",
    "poison_x12",
    "grass_x11",
    "grass_x17",
    "grass_x09",
    "ghost_x08",
    "ghost_x06"
   ],
   "desc": "くらい下水道に すむ。どくガスで みを まもる。あめあがりに おおきく せいちょうする。",
   "sprite": {
    "seed": 1415344355,
    "plan": "bug",
    "size": 2,
    "image": "img/mon/228.webp?v=4",
    "back": "img/mon/228_b.webp?v=4",
    "shiny": "img/mon/228_s.webp?v=4",
    "shinyBack": "img/mon/228_sb.webp?v=4"
   },
   "expYield": 26
  },
  {
   "id": "m229",
   "no": 214,
   "name": "ビオリオン",
   "types": [
    "poison",
    "grass"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 97,
    "atk": 75,
    "def": 89,
    "spd": 84
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "poison_01",
    "poison_02",
    "poison_03",
    "poison_06",
    "poison_07",
    "grass_01",
    "grass_02",
    "grass_03",
    "grass_04",
    "grass_05",
    "grass_08",
    "grass_09",
    "normal_01",
    "normal_08",
    "normal_03",
    "psychic_02",
    "psychic_03",
    "fire_03",
    "fire_01",
    "poison_x11",
    "poison_x09",
    "poison_x05",
    "poison_x03",
    "poison_x17",
    "grass_x06",
    "grass_x03",
    "grass_x04",
    "grass_x01",
    "grass_x10",
    "grass_x16",
    "grass_x07",
    "grass_x05",
    "fighting_x04",
    "fighting_x05",
    "poison_04",
    "grass_06",
    "normal_04",
    "normal_06",
    "normal_05",
    "dragon_04",
    "dragon_01",
    "fire_08",
    "fire_04",
    "ghost_02",
    "ghost_05",
    "poison_x10",
    "poison_x02",
    "poison_x16",
    "poison_x12",
    "grass_x11",
    "grass_x17",
    "grass_x09",
    "ghost_x08",
    "ghost_x06",
    "poison_05",
    "grass_07",
    "normal_09",
    "normal_10",
    "bug_04",
    "bug_01",
    "poison_x06",
    "poison_x07",
    "poison_x13",
    "grass_x14",
    "grass_x02",
    "grass_x12",
    "grass_x15",
    "grass_x13",
    "water_x01",
    "water_x02"
   ],
   "desc": "ごみすてばに すむ。どくガスで みを まもる。せなかの はっぱで ひかりを たべる。",
   "sprite": {
    "seed": 1415344355,
    "plan": "bug",
    "size": 3,
    "image": "img/mon/229.webp?v=4",
    "back": "img/mon/229_b.webp?v=4",
    "shiny": "img/mon/229_s.webp?v=4",
    "shinyBack": "img/mon/229_sb.webp?v=4"
   },
   "expYield": 34
  },
  {
   "id": "m230",
   "no": 215,
   "name": "トウチ",
   "types": [
    "grass",
    "ground"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 44,
    "atk": 45,
    "def": 54,
    "spd": 47
   },
   "evo": {
    "to": "m231",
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
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_07",
    "normal_08",
    "normal_09",
    "normal_02",
    "fairy_02",
    "fairy_07",
    "dragon_03",
    "dragon_01",
    "grass_x05",
    "grass_x02",
    "grass_x10",
    "grass_x07",
    "grass_x03",
    "ground_x05",
    "ground_x06",
    "ground_x17",
    "ground_x07",
    "ground_x03",
    "fairy_x02",
    "fairy_x09"
   ],
   "desc": "こけむした林に すむ。ねむると からだから あまい においが する。じしんを よちできる という。",
   "sprite": {
    "seed": 1905837711,
    "plan": "quad",
    "size": 1,
    "image": "img/mon/230.webp?v=4",
    "back": "img/mon/230_b.webp?v=4",
    "shiny": "img/mon/230_s.webp?v=4",
    "shinyBack": "img/mon/230_sb.webp?v=4"
   },
   "expYield": 19
  },
  {
   "id": "m231",
   "no": 216,
   "name": "トウラ",
   "types": [
    "grass",
    "ground"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 60,
    "atk": 64,
    "def": 75,
    "spd": 62
   },
   "evo": {
    "to": "m232",
    "level": 32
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
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_07",
    "normal_08",
    "normal_09",
    "normal_02",
    "fairy_02",
    "fairy_07",
    "dragon_03",
    "dragon_01",
    "grass_x05",
    "grass_x02",
    "grass_x10",
    "grass_x07",
    "grass_x03",
    "ground_x05",
    "ground_x06",
    "ground_x17",
    "ground_x07",
    "ground_x03",
    "fairy_x02",
    "fairy_x09",
    "grass_06",
    "ground_05",
    "normal_01",
    "normal_03",
    "psychic_01",
    "psychic_03",
    "dragon_07",
    "dragon_02",
    "grass_x01",
    "grass_x16",
    "grass_x09",
    "grass_x11",
    "grass_x08",
    "ground_x10",
    "ground_x04",
    "ground_x02",
    "ground_x01",
    "ground_x08",
    "ground_x16",
    "ground_x11",
    "flying_x10",
    "flying_x01"
   ],
   "desc": "こけむした林に すむ。ねむると からだから あまい においが する。すなを まきあげて てきを まどわす。",
   "sprite": {
    "seed": 1905837711,
    "plan": "quad",
    "size": 2,
    "image": "img/mon/231.webp?v=4",
    "back": "img/mon/231_b.webp?v=4",
    "shiny": "img/mon/231_s.webp?v=4",
    "shinyBack": "img/mon/231_sb.webp?v=4"
   },
   "expYield": 26
  },
  {
   "id": "m232",
   "no": 217,
   "name": "トウリオン",
   "types": [
    "grass",
    "ground"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 80,
    "atk": 79,
    "def": 98,
    "spd": 81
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
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_07",
    "normal_08",
    "normal_09",
    "normal_02",
    "fairy_02",
    "fairy_07",
    "dragon_03",
    "dragon_01",
    "grass_x05",
    "grass_x02",
    "grass_x10",
    "grass_x07",
    "grass_x03",
    "ground_x05",
    "ground_x06",
    "ground_x17",
    "ground_x07",
    "ground_x03",
    "fairy_x02",
    "fairy_x09",
    "grass_06",
    "ground_05",
    "normal_01",
    "normal_03",
    "psychic_01",
    "psychic_03",
    "dragon_07",
    "dragon_02",
    "grass_x01",
    "grass_x16",
    "grass_x09",
    "grass_x11",
    "grass_x08",
    "ground_x10",
    "ground_x04",
    "ground_x02",
    "ground_x01",
    "ground_x08",
    "ground_x16",
    "ground_x11",
    "flying_x10",
    "flying_x01",
    "grass_07",
    "ground_06",
    "normal_10",
    "fairy_06",
    "fairy_01",
    "steel_01",
    "steel_07",
    "psychic_07",
    "grass_x13",
    "grass_x15",
    "ground_x13",
    "ground_x12",
    "dark_x08",
    "dark_x05"
   ],
   "desc": "ふかい森に すむ。ねむると からだから あまい においが する。じしんを よちできる という。",
   "sprite": {
    "seed": 1905837711,
    "plan": "quad",
    "size": 3,
    "image": "img/mon/232.webp?v=4",
    "back": "img/mon/232_b.webp?v=4",
    "shiny": "img/mon/232_s.webp?v=4",
    "shinyBack": "img/mon/232_sb.webp?v=4"
   },
   "expYield": 34
  },
  {
   "id": "m233",
   "no": 218,
   "name": "アマチ",
   "types": [
    "water",
    "psychic"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 54,
    "atk": 49,
    "def": 50,
    "spd": 53
   },
   "evo": {
    "to": "m234",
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
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_07",
    "psychic_08",
    "normal_04",
    "normal_10",
    "normal_08",
    "flying_03",
    "flying_07",
    "grass_08",
    "grass_09",
    "rock_01",
    "rock_05",
    "water_x09",
    "water_x03",
    "water_x01",
    "water_x16",
    "water_x06",
    "water_x11",
    "water_x17",
    "psychic_x11",
    "psychic_x04",
    "psychic_x02",
    "psychic_x10",
    "psychic_x09",
    "psychic_x17",
    "flying_x05",
    "flying_x08"
   ],
   "desc": "きよらかな川に すむ。みずを はじく つやつやの ひふ。めを とじて めいそうを する。",
   "sprite": {
    "seed": 298690537,
    "plan": "serpent",
    "size": 1,
    "image": "img/mon/233.webp?v=4",
    "back": "img/mon/233_b.webp?v=4",
    "shiny": "img/mon/233_s.webp?v=4",
    "shinyBack": "img/mon/233_sb.webp?v=4"
   },
   "expYield": 21
  },
  {
   "id": "m234",
   "no": 219,
   "name": "アマラ",
   "types": [
    "water",
    "psychic"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 77,
    "atk": 64,
    "def": 70,
    "spd": 71
   },
   "evo": {
    "to": "m235",
    "level": 33
   },
   "stage": 2,
   "learnset": [
    "water_01",
    "water_02",
    "water_03",
    "water_05",
    "water_07",
    "water_08",
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_07",
    "psychic_08",
    "normal_04",
    "normal_10",
    "normal_08",
    "flying_03",
    "flying_07",
    "grass_08",
    "grass_09",
    "rock_01",
    "rock_05",
    "water_x09",
    "water_x03",
    "water_x01",
    "water_x16",
    "water_x06",
    "water_x11",
    "water_x17",
    "psychic_x11",
    "psychic_x04",
    "psychic_x02",
    "psychic_x10",
    "psychic_x09",
    "psychic_x17",
    "flying_x05",
    "flying_x08",
    "water_04",
    "psychic_05",
    "normal_03",
    "poison_01",
    "poison_04",
    "dragon_01",
    "dragon_04",
    "water_x08",
    "water_x07",
    "water_x04",
    "water_x05",
    "water_x12",
    "water_x02",
    "psychic_x01",
    "psychic_x05",
    "psychic_x07",
    "psychic_x06",
    "psychic_x12",
    "ground_x05",
    "ground_x03"
   ],
   "desc": "うみべに すむ。あめの ひは とても きげんが いい。めを とじて めいそうを する。",
   "sprite": {
    "seed": 298690537,
    "plan": "serpent",
    "size": 2,
    "image": "img/mon/234.webp?v=4",
    "back": "img/mon/234_b.webp?v=4",
    "shiny": "img/mon/234_s.webp?v=4",
    "shinyBack": "img/mon/234_sb.webp?v=4"
   },
   "expYield": 28
  },
  {
   "id": "m235",
   "no": 220,
   "name": "アマリオン",
   "types": [
    "water",
    "psychic"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 96,
    "atk": 90,
    "def": 85,
    "spd": 96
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
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_07",
    "psychic_08",
    "normal_04",
    "normal_10",
    "normal_08",
    "flying_03",
    "flying_07",
    "grass_08",
    "grass_09",
    "rock_01",
    "rock_05",
    "water_x09",
    "water_x03",
    "water_x01",
    "water_x16",
    "water_x06",
    "water_x11",
    "water_x17",
    "psychic_x11",
    "psychic_x04",
    "psychic_x02",
    "psychic_x10",
    "psychic_x09",
    "psychic_x17",
    "flying_x05",
    "flying_x08",
    "water_04",
    "psychic_05",
    "normal_03",
    "poison_01",
    "poison_04",
    "dragon_01",
    "dragon_04",
    "water_x08",
    "water_x07",
    "water_x04",
    "water_x05",
    "water_x12",
    "water_x02",
    "psychic_x01",
    "psychic_x05",
    "psychic_x07",
    "psychic_x06",
    "psychic_x12",
    "ground_x05",
    "ground_x03",
    "water_06",
    "psychic_06",
    "normal_05",
    "normal_02",
    "steel_07",
    "steel_04",
    "fairy_03",
    "fairy_02",
    "water_x14",
    "psychic_x08",
    "rock_x05",
    "rock_x08"
   ],
   "desc": "いずみの底に すむ。あめの ひは とても きげんが いい。すこし さきの みらいが みえる。",
   "sprite": {
    "seed": 298690537,
    "plan": "serpent",
    "size": 3,
    "image": "img/mon/235.webp?v=4",
    "back": "img/mon/235_b.webp?v=4",
    "shiny": "img/mon/235_s.webp?v=4",
    "shinyBack": "img/mon/235_sb.webp?v=4"
   },
   "expYield": 37
  },
  {
   "id": "m236",
   "no": 221,
   "name": "カザチ",
   "types": [
    "flying",
    "dragon"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 44,
    "atk": 56,
    "def": 47,
    "spd": 49
   },
   "evo": {
    "to": "m237",
    "level": 16
   },
   "stage": 1,
   "learnset": [
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_07",
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_07",
    "normal_10",
    "normal_08",
    "normal_03",
    "steel_04",
    "steel_07",
    "poison_01",
    "poison_06",
    "bug_08",
    "bug_01",
    "flying_x02",
    "flying_x03",
    "flying_x07",
    "flying_x09",
    "flying_x04",
    "dragon_x03",
    "dragon_x06",
    "dragon_x01",
    "dragon_x09",
    "dragon_x07",
    "dragon_x05",
    "water_x09",
    "water_x16"
   ],
   "desc": "ひろい草原の上空に すむ。はねの おとが ここちよい。しんわに うたわれる りゅうの すえ。",
   "sprite": {
    "seed": 559313454,
    "plan": "bird",
    "size": 1,
    "image": "img/mon/236.webp?v=4",
    "back": "img/mon/236_b.webp?v=4",
    "shiny": "img/mon/236_s.webp?v=4",
    "shinyBack": "img/mon/236_sb.webp?v=4"
   },
   "expYield": 20
  },
  {
   "id": "m237",
   "no": 222,
   "name": "カザラ",
   "types": [
    "flying",
    "dragon"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 64,
    "atk": 77,
    "def": 66,
    "spd": 66
   },
   "evo": {
    "to": "m238",
    "level": 34
   },
   "stage": 2,
   "learnset": [
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_07",
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_07",
    "normal_10",
    "normal_08",
    "normal_03",
    "steel_04",
    "steel_07",
    "poison_01",
    "poison_06",
    "bug_08",
    "bug_01",
    "flying_x02",
    "flying_x03",
    "flying_x07",
    "flying_x09",
    "flying_x04",
    "dragon_x03",
    "dragon_x06",
    "dragon_x01",
    "dragon_x09",
    "dragon_x07",
    "dragon_x05",
    "water_x09",
    "water_x16",
    "flying_05",
    "dragon_04",
    "dragon_05",
    "normal_09",
    "normal_06",
    "ground_04",
    "ground_01",
    "grass_05",
    "grass_09",
    "flying_x08",
    "flying_x01",
    "flying_x12",
    "flying_x13",
    "flying_x05",
    "dragon_x12",
    "dragon_x13",
    "dragon_x17",
    "dark_x07",
    "dark_x16"
   ],
   "desc": "たかい空に すむ。たかい ところから えものを さがす。しんわに うたわれる りゅうの すえ。",
   "sprite": {
    "seed": 559313454,
    "plan": "bird",
    "size": 2,
    "image": "img/mon/237.webp?v=4",
    "back": "img/mon/237_b.webp?v=4",
    "shiny": "img/mon/237_s.webp?v=4",
    "shinyBack": "img/mon/237_sb.webp?v=4"
   },
   "expYield": 27
  },
  {
   "id": "m238",
   "no": 223,
   "name": "カザリオン",
   "types": [
    "flying",
    "dragon"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 76,
    "atk": 106,
    "def": 81,
    "spd": 90
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_07",
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_07",
    "normal_10",
    "normal_08",
    "normal_03",
    "steel_04",
    "steel_07",
    "poison_01",
    "poison_06",
    "bug_08",
    "bug_01",
    "flying_x02",
    "flying_x03",
    "flying_x07",
    "flying_x09",
    "flying_x04",
    "dragon_x03",
    "dragon_x06",
    "dragon_x01",
    "dragon_x09",
    "dragon_x07",
    "dragon_x05",
    "water_x09",
    "water_x16",
    "flying_05",
    "dragon_04",
    "dragon_05",
    "normal_09",
    "normal_06",
    "ground_04",
    "ground_01",
    "grass_05",
    "grass_09",
    "flying_x08",
    "flying_x01",
    "flying_x12",
    "flying_x13",
    "flying_x05",
    "dragon_x12",
    "dragon_x13",
    "dragon_x17",
    "dark_x07",
    "dark_x16",
    "flying_06",
    "dragon_06",
    "normal_01",
    "normal_04",
    "fairy_02",
    "fairy_01",
    "bug_02",
    "flying_x06",
    "flying_x17",
    "dragon_x11",
    "dragon_x08",
    "grass_x13",
    "grass_x04"
   ],
   "desc": "がけの巣に すむ。はねの おとが ここちよい。うろこは どんな やいばも とおさない。",
   "sprite": {
    "seed": 559313454,
    "plan": "bird",
    "size": 3,
    "image": "img/mon/238.webp?v=4",
    "back": "img/mon/238_b.webp?v=4",
    "shiny": "img/mon/238_s.webp?v=4",
    "shinyBack": "img/mon/238_sb.webp?v=4"
   },
   "expYield": 35
  },
  {
   "id": "m239",
   "no": 224,
   "name": "メイチ",
   "types": [
    "psychic",
    "fairy"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 54,
    "atk": 54,
    "def": 43,
    "spd": 65
   },
   "evo": {
    "to": "m240",
    "level": 17
   },
   "stage": 1,
   "learnset": [
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_07",
    "psychic_08",
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_06",
    "fairy_07",
    "normal_04",
    "normal_03",
    "normal_05",
    "grass_09",
    "grass_03",
    "dragon_07",
    "dragon_01",
    "poison_06",
    "poison_03",
    "psychic_x08",
    "psychic_x03",
    "psychic_x07",
    "psychic_x06",
    "psychic_x11",
    "psychic_x02",
    "fairy_x17",
    "fairy_x05",
    "fairy_x01",
    "fairy_x07",
    "fairy_x03",
    "fairy_x08",
    "fairy_x10",
    "bug_x11",
    "bug_x10"
   ],
   "desc": "ふるい図書館に すむ。すこし さきの みらいが みえる。みたものを しあわせに する。",
   "sprite": {
    "seed": 1004354289,
    "plan": "biped",
    "size": 1,
    "image": "img/mon/239.webp?v=4",
    "back": "img/mon/239_b.webp?v=4",
    "shiny": "img/mon/239_s.webp?v=4",
    "shinyBack": "img/mon/239_sb.webp?v=4"
   },
   "expYield": 22
  },
  {
   "id": "m240",
   "no": 225,
   "name": "メイラ",
   "types": [
    "psychic",
    "fairy"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 78,
    "atk": 74,
    "def": 61,
    "spd": 90
   },
   "evo": {
    "to": "m241",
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
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_06",
    "fairy_07",
    "normal_04",
    "normal_03",
    "normal_05",
    "grass_09",
    "grass_03",
    "dragon_07",
    "dragon_01",
    "poison_06",
    "poison_03",
    "psychic_x08",
    "psychic_x03",
    "psychic_x07",
    "psychic_x06",
    "psychic_x11",
    "psychic_x02",
    "fairy_x17",
    "fairy_x05",
    "fairy_x01",
    "fairy_x07",
    "fairy_x03",
    "fairy_x08",
    "fairy_x10",
    "bug_x11",
    "bug_x10",
    "psychic_05",
    "fairy_04",
    "normal_01",
    "normal_10",
    "steel_01",
    "steel_07",
    "psychic_x12",
    "psychic_x01",
    "psychic_x16",
    "fairy_x13",
    "fairy_x04",
    "rock_x12",
    "rock_x03"
   ],
   "desc": "ふるい図書館に すむ。ひとの ゆめに はいりこむ。つきの ひかりを あびて おどる。",
   "sprite": {
    "seed": 1004354289,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/240.webp?v=4",
    "back": "img/mon/240_b.webp?v=4",
    "shiny": "img/mon/240_s.webp?v=4",
    "shinyBack": "img/mon/240_sb.webp?v=4"
   },
   "expYield": 30
  },
  {
   "id": "m241",
   "no": 226,
   "name": "メイリオン",
   "types": [
    "psychic",
    "fairy"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 97,
    "atk": 92,
    "def": 77,
    "spd": 113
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
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_06",
    "fairy_07",
    "normal_04",
    "normal_03",
    "normal_05",
    "grass_09",
    "grass_03",
    "dragon_07",
    "dragon_01",
    "poison_06",
    "poison_03",
    "psychic_x08",
    "psychic_x03",
    "psychic_x07",
    "psychic_x06",
    "psychic_x11",
    "psychic_x02",
    "fairy_x17",
    "fairy_x05",
    "fairy_x01",
    "fairy_x07",
    "fairy_x03",
    "fairy_x08",
    "fairy_x10",
    "bug_x11",
    "bug_x10",
    "psychic_05",
    "fairy_04",
    "normal_01",
    "normal_10",
    "steel_01",
    "steel_07",
    "psychic_x12",
    "psychic_x01",
    "psychic_x16",
    "fairy_x13",
    "fairy_x04",
    "rock_x12",
    "rock_x03",
    "psychic_06",
    "fairy_05",
    "normal_02",
    "dragon_04",
    "dragon_02",
    "bug_02",
    "bug_08",
    "psychic_x13",
    "psychic_x10",
    "fairy_x09",
    "fairy_x06",
    "fairy_x14",
    "fairy_x11",
    "grass_x11",
    "grass_x09"
   ],
   "desc": "ゆめのなかに すむ。めを とじて めいそうを する。あまい かおりで ひとを いやす。",
   "sprite": {
    "seed": 1004354289,
    "plan": "biped",
    "size": 3,
    "image": "img/mon/241.webp?v=4",
    "back": "img/mon/241_b.webp?v=4",
    "shiny": "img/mon/241_s.webp?v=4",
    "shinyBack": "img/mon/241_sb.webp?v=4"
   },
   "expYield": 38
  },
  {
   "id": "m242",
   "no": 227,
   "name": "フジチ",
   "types": [
    "rock",
    "dragon"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 48,
    "atk": 48,
    "def": 66,
    "spd": 39
   },
   "evo": {
    "to": "m243",
    "level": 16
   },
   "stage": 1,
   "learnset": [
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_05",
    "rock_07",
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_07",
    "normal_09",
    "normal_03",
    "normal_01",
    "water_05",
    "water_07",
    "rock_x06",
    "rock_x05",
    "rock_x04",
    "rock_x07",
    "rock_x09",
    "dragon_x07",
    "dragon_x16",
    "dragon_x08",
    "dragon_x02",
    "dragon_x03",
    "dragon_x05",
    "dragon_x04",
    "steel_x03",
    "steel_x16"
   ],
   "desc": "どうくつに すむ。なんぜんねんも ねむっていた。ほこりたかく めったに ひとに なつかない。",
   "sprite": {
    "seed": 1356115868,
    "plan": "biped",
    "size": 1,
    "image": "img/mon/242.webp?v=4",
    "back": "img/mon/242_b.webp?v=4",
    "shiny": "img/mon/242_s.webp?v=4",
    "shinyBack": "img/mon/242_sb.webp?v=4"
   },
   "expYield": 20
  },
  {
   "id": "m243",
   "no": 228,
   "name": "フジラ",
   "types": [
    "rock",
    "dragon"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 66,
    "atk": 64,
    "def": 88,
    "spd": 52
   },
   "evo": {
    "to": "m244",
    "level": 31
   },
   "stage": 2,
   "learnset": [
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_05",
    "rock_07",
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_07",
    "normal_09",
    "normal_03",
    "normal_01",
    "water_05",
    "water_07",
    "rock_x06",
    "rock_x05",
    "rock_x04",
    "rock_x07",
    "rock_x09",
    "dragon_x07",
    "dragon_x16",
    "dragon_x08",
    "dragon_x02",
    "dragon_x03",
    "dragon_x05",
    "dragon_x04",
    "steel_x03",
    "steel_x16",
    "rock_04",
    "dragon_04",
    "dragon_05",
    "normal_06",
    "normal_08",
    "normal_10",
    "poison_01",
    "poison_04",
    "steel_07",
    "steel_02",
    "rock_x10",
    "rock_x12",
    "rock_x16",
    "rock_x08",
    "rock_x03",
    "dragon_x12",
    "dragon_x11",
    "dragon_x06",
    "ice_x04",
    "ice_x07"
   ],
   "desc": "どうくつに すむ。なんぜんねんも ねむっていた。うろこは どんな やいばも とおさない。",
   "sprite": {
    "seed": 1356115868,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/243.webp?v=4",
    "back": "img/mon/243_b.webp?v=4",
    "shiny": "img/mon/243_s.webp?v=4",
    "shinyBack": "img/mon/243_sb.webp?v=4"
   },
   "expYield": 27
  },
  {
   "id": "m244",
   "no": 229,
   "name": "フジリオン",
   "types": [
    "rock",
    "dragon"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 83,
    "atk": 86,
    "def": 123,
    "spd": 68
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_05",
    "rock_07",
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_07",
    "normal_09",
    "normal_03",
    "normal_01",
    "water_05",
    "water_07",
    "rock_x06",
    "rock_x05",
    "rock_x04",
    "rock_x07",
    "rock_x09",
    "dragon_x07",
    "dragon_x16",
    "dragon_x08",
    "dragon_x02",
    "dragon_x03",
    "dragon_x05",
    "dragon_x04",
    "steel_x03",
    "steel_x16",
    "rock_04",
    "dragon_04",
    "dragon_05",
    "normal_06",
    "normal_08",
    "normal_10",
    "poison_01",
    "poison_04",
    "steel_07",
    "steel_02",
    "rock_x10",
    "rock_x12",
    "rock_x16",
    "rock_x08",
    "rock_x03",
    "dragon_x12",
    "dragon_x11",
    "dragon_x06",
    "ice_x04",
    "ice_x07",
    "rock_06",
    "dragon_06",
    "normal_04",
    "normal_05",
    "ground_05",
    "ground_04",
    "rock_x11",
    "dragon_x14",
    "dragon_x10",
    "dragon_x15",
    "ground_x13",
    "ground_x09"
   ],
   "desc": "がけに すむ。ぶつかると いしの かけらが とびちる。しんわに うたわれる りゅうの すえ。",
   "sprite": {
    "seed": 1356115868,
    "plan": "biped",
    "size": 3,
    "image": "img/mon/244.webp?v=4",
    "back": "img/mon/244_b.webp?v=4",
    "shiny": "img/mon/244_s.webp?v=4",
    "shinyBack": "img/mon/244_sb.webp?v=4"
   },
   "expYield": 36
  },
  {
   "id": "m245",
   "no": 230,
   "name": "ノクチ",
   "types": [
    "dark",
    "ghost"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 46,
    "atk": 53,
    "def": 44,
    "spd": 53
   },
   "evo": {
    "to": "m246",
    "level": 17
   },
   "stage": 1,
   "learnset": [
    "dark_01",
    "dark_02",
    "dark_03",
    "dark_04",
    "dark_07",
    "dark_08",
    "ghost_01",
    "ghost_02",
    "ghost_03",
    "ghost_04",
    "ghost_07",
    "ghost_08",
    "normal_09",
    "normal_05",
    "normal_02",
    "electric_08",
    "electric_01",
    "fighting_01",
    "fighting_08",
    "dark_x06",
    "dark_x02",
    "dark_x01",
    "dark_x07",
    "dark_x08",
    "dark_x11",
    "ghost_x17",
    "ghost_x11",
    "ghost_x06",
    "ghost_x07",
    "ghost_x02",
    "ghost_x16",
    "ghost_x03",
    "ghost_x04",
    "dragon_x04",
    "dragon_x07"
   ],
   "desc": "つきのない夜道に すむ。ずるがしこく わなを しかける。ふしぎな わらいごえが きこえる。",
   "sprite": {
    "seed": 1379094953,
    "plan": "quad",
    "size": 1,
    "image": "img/mon/245.webp?v=4",
    "back": "img/mon/245_b.webp?v=4",
    "shiny": "img/mon/245_s.webp?v=4",
    "shinyBack": "img/mon/245_sb.webp?v=4"
   },
   "expYield": 20
  },
  {
   "id": "m246",
   "no": 231,
   "name": "ノクラ",
   "types": [
    "dark",
    "ghost"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 61,
    "atk": 74,
    "def": 64,
    "spd": 75
   },
   "evo": {
    "to": "m247",
    "level": 36
   },
   "stage": 2,
   "learnset": [
    "dark_01",
    "dark_02",
    "dark_03",
    "dark_04",
    "dark_07",
    "dark_08",
    "ghost_01",
    "ghost_02",
    "ghost_03",
    "ghost_04",
    "ghost_07",
    "ghost_08",
    "normal_09",
    "normal_05",
    "normal_02",
    "electric_08",
    "electric_01",
    "fighting_01",
    "fighting_08",
    "dark_x06",
    "dark_x02",
    "dark_x01",
    "dark_x07",
    "dark_x08",
    "dark_x11",
    "ghost_x17",
    "ghost_x11",
    "ghost_x06",
    "ghost_x07",
    "ghost_x02",
    "ghost_x16",
    "ghost_x03",
    "ghost_x04",
    "dragon_x04",
    "dragon_x07",
    "dark_05",
    "ghost_05",
    "normal_03",
    "grass_03",
    "grass_02",
    "rock_04",
    "rock_07",
    "dark_x05",
    "dark_x17",
    "dark_x10",
    "dark_x12",
    "dark_x03",
    "ghost_x12",
    "ghost_x01",
    "ghost_x09",
    "ghost_x13",
    "poison_x02",
    "poison_x12"
   ],
   "desc": "つきのない夜道に すむ。ずるがしこく わなを しかける。うしろに たっていても きづかない。",
   "sprite": {
    "seed": 1379094953,
    "plan": "quad",
    "size": 2,
    "image": "img/mon/246.webp?v=4",
    "back": "img/mon/246_b.webp?v=4",
    "shiny": "img/mon/246_s.webp?v=4",
    "shinyBack": "img/mon/246_sb.webp?v=4"
   },
   "expYield": 27
  },
  {
   "id": "m247",
   "no": 232,
   "name": "ノクリオン",
   "types": [
    "dark",
    "ghost"
   ],
   "rarity": 5,
   "legendary": false,
   "base": {
    "hp": 80,
    "atk": 96,
    "def": 78,
    "spd": 99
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
    "ghost_01",
    "ghost_02",
    "ghost_03",
    "ghost_04",
    "ghost_07",
    "ghost_08",
    "normal_09",
    "normal_05",
    "normal_02",
    "electric_08",
    "electric_01",
    "fighting_01",
    "fighting_08",
    "dark_x06",
    "dark_x02",
    "dark_x01",
    "dark_x07",
    "dark_x08",
    "dark_x11",
    "ghost_x17",
    "ghost_x11",
    "ghost_x06",
    "ghost_x07",
    "ghost_x02",
    "ghost_x16",
    "ghost_x03",
    "ghost_x04",
    "dragon_x04",
    "dragon_x07",
    "dark_05",
    "ghost_05",
    "normal_03",
    "grass_03",
    "grass_02",
    "rock_04",
    "rock_07",
    "dark_x05",
    "dark_x17",
    "dark_x10",
    "dark_x12",
    "dark_x03",
    "ghost_x12",
    "ghost_x01",
    "ghost_x09",
    "ghost_x13",
    "poison_x02",
    "poison_x12",
    "dark_06",
    "ghost_06",
    "normal_04",
    "normal_06",
    "ice_03",
    "ice_05",
    "electric_07",
    "dark_x13",
    "dark_x04",
    "ghost_x15",
    "ghost_x08",
    "ghost_x10",
    "water_x06",
    "water_x12"
   ],
   "desc": "うらろじに すむ。ひとの ものを こっそり もちさる。さわろうとすると すりぬける。",
   "sprite": {
    "seed": 1379094953,
    "plan": "quad",
    "size": 3,
    "image": "img/mon/247.webp?v=4",
    "back": "img/mon/247_b.webp?v=4",
    "shiny": "img/mon/247_s.webp?v=4",
    "shinyBack": "img/mon/247_sb.webp?v=4"
   },
   "expYield": 35
  },
  {
   "id": "m248",
   "no": 233,
   "name": "ギンチ",
   "types": [
    "steel",
    "ice"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 49,
    "atk": 49,
    "def": 57,
    "spd": 44
   },
   "evo": {
    "to": "m249",
    "level": 15
   },
   "stage": 1,
   "learnset": [
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_07",
    "ice_01",
    "ice_02",
    "ice_03",
    "ice_04",
    "ice_07",
    "ice_08",
    "normal_01",
    "normal_09",
    "normal_05",
    "fairy_07",
    "fairy_01",
    "psychic_01",
    "psychic_08",
    "steel_x03",
    "steel_x07",
    "steel_x04",
    "steel_x10",
    "steel_x11",
    "ice_x04",
    "ice_x02",
    "ice_x16",
    "ice_x06",
    "ice_x03",
    "psychic_x02",
    "psychic_x11"
   ],
   "desc": "てっこうざんに すむ。ギアの おとで きもちを つたえる。あたたかい ばしょが にがて。",
   "sprite": {
    "seed": 237108579,
    "plan": "floaty",
    "size": 1,
    "image": "img/mon/248.webp?v=4",
    "back": "img/mon/248_b.webp?v=4",
    "shiny": "img/mon/248_s.webp?v=4",
    "shinyBack": "img/mon/248_sb.webp?v=4"
   },
   "expYield": 20
  },
  {
   "id": "m249",
   "no": 234,
   "name": "ギンラ",
   "types": [
    "steel",
    "ice"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 69,
    "atk": 71,
    "def": 76,
    "spd": 58
   },
   "evo": {
    "to": "m250",
    "level": 31
   },
   "stage": 2,
   "learnset": [
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_07",
    "ice_01",
    "ice_02",
    "ice_03",
    "ice_04",
    "ice_07",
    "ice_08",
    "normal_01",
    "normal_09",
    "normal_05",
    "fairy_07",
    "fairy_01",
    "psychic_01",
    "psychic_08",
    "steel_x03",
    "steel_x07",
    "steel_x04",
    "steel_x10",
    "steel_x11",
    "ice_x04",
    "ice_x02",
    "ice_x16",
    "ice_x06",
    "ice_x03",
    "psychic_x02",
    "psychic_x11",
    "steel_05",
    "ice_05",
    "normal_08",
    "normal_06",
    "dragon_07",
    "dragon_03",
    "dark_03",
    "dark_01",
    "electric_03",
    "electric_02",
    "steel_x06",
    "steel_x02",
    "steel_x09",
    "steel_x08",
    "steel_x01",
    "ice_x08",
    "ice_x07",
    "ice_x12",
    "ice_x01",
    "dragon_x17",
    "dragon_x06"
   ],
   "desc": "こうじょうに すむ。さびないように ていれを かかさない。いきを はくと あたりが こおりつく。",
   "sprite": {
    "seed": 237108579,
    "plan": "floaty",
    "size": 2,
    "image": "img/mon/249.webp?v=4",
    "back": "img/mon/249_b.webp?v=4",
    "shiny": "img/mon/249_s.webp?v=4",
    "shinyBack": "img/mon/249_sb.webp?v=4"
   },
   "expYield": 27
  },
  {
   "id": "m250",
   "no": 235,
   "name": "ギンリオン",
   "types": [
    "steel",
    "ice"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 91,
    "atk": 85,
    "def": 97,
    "spd": 78
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_07",
    "ice_01",
    "ice_02",
    "ice_03",
    "ice_04",
    "ice_07",
    "ice_08",
    "normal_01",
    "normal_09",
    "normal_05",
    "fairy_07",
    "fairy_01",
    "psychic_01",
    "psychic_08",
    "steel_x03",
    "steel_x07",
    "steel_x04",
    "steel_x10",
    "steel_x11",
    "ice_x04",
    "ice_x02",
    "ice_x16",
    "ice_x06",
    "ice_x03",
    "psychic_x02",
    "psychic_x11",
    "steel_05",
    "ice_05",
    "normal_08",
    "normal_06",
    "dragon_07",
    "dragon_03",
    "dark_03",
    "dark_01",
    "electric_03",
    "electric_02",
    "steel_x06",
    "steel_x02",
    "steel_x09",
    "steel_x08",
    "steel_x01",
    "ice_x08",
    "ice_x07",
    "ice_x12",
    "ice_x01",
    "dragon_x17",
    "dragon_x06",
    "steel_06",
    "ice_06",
    "normal_04",
    "normal_10",
    "dark_08",
    "dark_05",
    "bug_01",
    "bug_04",
    "steel_x15",
    "steel_x17",
    "ice_x10",
    "ice_x17",
    "ice_x11",
    "ice_x09",
    "ice_x13",
    "ice_x14",
    "normal_x05",
    "normal_x08"
   ],
   "desc": "てっこうざんに すむ。ギアの おとで きもちを つたえる。ゆきを まとって すがたを かくす。",
   "sprite": {
    "seed": 237108579,
    "plan": "floaty",
    "size": 3,
    "image": "img/mon/250.webp?v=4",
    "back": "img/mon/250_b.webp?v=4",
    "shiny": "img/mon/250_s.webp?v=4",
    "shinyBack": "img/mon/250_sb.webp?v=4"
   },
   "expYield": 35
  },
  {
   "id": "m251",
   "no": 236,
   "name": "エルチ",
   "types": [
    "fairy",
    "grass"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 52,
    "atk": 52,
    "def": 42,
    "spd": 48
   },
   "evo": {
    "to": "m252",
    "level": 18
   },
   "stage": 1,
   "learnset": [
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_06",
    "fairy_07",
    "grass_01",
    "grass_02",
    "grass_03",
    "grass_04",
    "grass_05",
    "grass_08",
    "grass_09",
    "normal_09",
    "normal_01",
    "normal_10",
    "dark_04",
    "dark_07",
    "fairy_x10",
    "fairy_x08",
    "fairy_x03",
    "fairy_x05",
    "fairy_x09",
    "fairy_x04",
    "grass_x10",
    "grass_x06",
    "grass_x05",
    "grass_x07",
    "grass_x02",
    "grass_x17",
    "grass_x08",
    "grass_x16",
    "ghost_x10",
    "ghost_x06"
   ],
   "desc": "つきあかりの庭に すむ。みたものを しあわせに する。つちの なかで ふゆを こす。",
   "sprite": {
    "seed": 1303587315,
    "plan": "blob",
    "size": 1,
    "image": "img/mon/251.webp?v=4",
    "back": "img/mon/251_b.webp?v=4",
    "shiny": "img/mon/251_s.webp?v=4",
    "shinyBack": "img/mon/251_sb.webp?v=4"
   },
   "expYield": 19
  },
  {
   "id": "m252",
   "no": 237,
   "name": "エルラ",
   "types": [
    "fairy",
    "grass"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 75,
    "atk": 73,
    "def": 60,
    "spd": 64
   },
   "evo": {
    "to": "m253",
    "level": 31
   },
   "stage": 2,
   "learnset": [
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_06",
    "fairy_07",
    "grass_01",
    "grass_02",
    "grass_03",
    "grass_04",
    "grass_05",
    "grass_08",
    "grass_09",
    "normal_09",
    "normal_01",
    "normal_10",
    "dark_04",
    "dark_07",
    "fairy_x10",
    "fairy_x08",
    "fairy_x03",
    "fairy_x05",
    "fairy_x09",
    "fairy_x04",
    "grass_x10",
    "grass_x06",
    "grass_x05",
    "grass_x07",
    "grass_x02",
    "grass_x17",
    "grass_x08",
    "grass_x16",
    "ghost_x10",
    "ghost_x06",
    "fairy_04",
    "grass_06",
    "normal_08",
    "normal_04",
    "water_08",
    "water_05",
    "ice_07",
    "ice_02",
    "fire_03",
    "fire_01",
    "fairy_x17",
    "fairy_x07",
    "fairy_x13",
    "fairy_x16",
    "grass_x09",
    "grass_x13",
    "dragon_x09",
    "dragon_x07"
   ],
   "desc": "にじのふもとに すむ。みたものを しあわせに する。せなかの はっぱで ひかりを たべる。",
   "sprite": {
    "seed": 1303587315,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/252.webp?v=4",
    "back": "img/mon/252_b.webp?v=4",
    "shiny": "img/mon/252_s.webp?v=4",
    "shinyBack": "img/mon/252_sb.webp?v=4"
   },
   "expYield": 27
  },
  {
   "id": "m253",
   "no": 238,
   "name": "エルリオン",
   "types": [
    "fairy",
    "grass"
   ],
   "rarity": 5,
   "legendary": false,
   "base": {
    "hp": 89,
    "atk": 97,
    "def": 76,
    "spd": 87
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_06",
    "fairy_07",
    "grass_01",
    "grass_02",
    "grass_03",
    "grass_04",
    "grass_05",
    "grass_08",
    "grass_09",
    "normal_09",
    "normal_01",
    "normal_10",
    "dark_04",
    "dark_07",
    "fairy_x10",
    "fairy_x08",
    "fairy_x03",
    "fairy_x05",
    "fairy_x09",
    "fairy_x04",
    "grass_x10",
    "grass_x06",
    "grass_x05",
    "grass_x07",
    "grass_x02",
    "grass_x17",
    "grass_x08",
    "grass_x16",
    "ghost_x10",
    "ghost_x06",
    "fairy_04",
    "grass_06",
    "normal_08",
    "normal_04",
    "water_08",
    "water_05",
    "ice_07",
    "ice_02",
    "fire_03",
    "fire_01",
    "fairy_x17",
    "fairy_x07",
    "fairy_x13",
    "fairy_x16",
    "grass_x09",
    "grass_x13",
    "dragon_x09",
    "dragon_x07",
    "fairy_05",
    "grass_07",
    "normal_02",
    "psychic_08",
    "psychic_02",
    "bug_03",
    "bug_04",
    "electric_04",
    "electric_02",
    "fairy_x15",
    "fairy_x01",
    "grass_x03",
    "electric_x01",
    "electric_x16"
   ],
   "desc": "ようせいの泉に すむ。ほしくずを まとって とぶ。ねむると からだから あまい においが する。",
   "sprite": {
    "seed": 1303587315,
    "plan": "blob",
    "size": 3,
    "image": "img/mon/253.webp?v=4",
    "back": "img/mon/253_b.webp?v=4",
    "shiny": "img/mon/253_s.webp?v=4",
    "shinyBack": "img/mon/253_sb.webp?v=4"
   },
   "expYield": 35
  },
  {
   "id": "m254",
   "no": 239,
   "name": "コロチ",
   "types": [
    "normal",
    "fighting"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 62,
    "atk": 54,
    "def": 40,
    "spd": 49
   },
   "evo": {
    "to": "m255",
    "level": 17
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
    "fighting_01",
    "fighting_02",
    "fighting_03",
    "fighting_04",
    "fighting_08",
    "electric_03",
    "electric_01",
    "grass_05",
    "grass_08",
    "fairy_03",
    "fairy_01",
    "normal_x10",
    "normal_x03",
    "normal_x09",
    "normal_x06",
    "normal_x16",
    "normal_x08",
    "fighting_x08",
    "fighting_x09",
    "fighting_x07",
    "fighting_x04",
    "fighting_x17",
    "fire_x05",
    "fire_x10"
   ],
   "desc": "ひろい野原に すむ。げんきな なきごえで なかまを よぶ。きんにくが じまん。",
   "sprite": {
    "seed": 1590799807,
    "plan": "blob",
    "size": 1,
    "image": "img/mon/254.webp?v=4",
    "back": "img/mon/254_b.webp?v=4",
    "shiny": "img/mon/254_s.webp?v=4",
    "shinyBack": "img/mon/254_sb.webp?v=4"
   },
   "expYield": 20
  },
  {
   "id": "m255",
   "no": 240,
   "name": "コロラ",
   "types": [
    "normal",
    "fighting"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 82,
    "atk": 77,
    "def": 56,
    "spd": 67
   },
   "evo": {
    "to": "m256",
    "level": 33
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
    "fighting_01",
    "fighting_02",
    "fighting_03",
    "fighting_04",
    "fighting_08",
    "electric_03",
    "electric_01",
    "grass_05",
    "grass_08",
    "fairy_03",
    "fairy_01",
    "normal_x10",
    "normal_x03",
    "normal_x09",
    "normal_x06",
    "normal_x16",
    "normal_x08",
    "fighting_x08",
    "fighting_x09",
    "fighting_x07",
    "fighting_x04",
    "fighting_x17",
    "fire_x05",
    "fire_x10",
    "normal_06",
    "fighting_05",
    "fighting_06",
    "poison_07",
    "poison_03",
    "fairy_06",
    "ghost_03",
    "ghost_07",
    "normal_x12",
    "normal_x01",
    "normal_x02",
    "normal_x04",
    "fighting_x06",
    "fighting_x10",
    "fighting_x13",
    "fighting_x03",
    "dragon_x01",
    "dragon_x06"
   ],
   "desc": "くさむらに すむ。まるい からだで ころがって いどうする。しゅぎょうの ために たびを する。",
   "sprite": {
    "seed": 1590799807,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/255.webp?v=4",
    "back": "img/mon/255_b.webp?v=4",
    "shiny": "img/mon/255_s.webp?v=4",
    "shinyBack": "img/mon/255_sb.webp?v=4"
   },
   "expYield": 28
  },
  {
   "id": "m256",
   "no": 241,
   "name": "コロリオン",
   "types": [
    "normal",
    "fighting"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 109,
    "atk": 99,
    "def": 75,
    "spd": 87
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
    "fighting_01",
    "fighting_02",
    "fighting_03",
    "fighting_04",
    "fighting_08",
    "electric_03",
    "electric_01",
    "grass_05",
    "grass_08",
    "fairy_03",
    "fairy_01",
    "normal_x10",
    "normal_x03",
    "normal_x09",
    "normal_x06",
    "normal_x16",
    "normal_x08",
    "fighting_x08",
    "fighting_x09",
    "fighting_x07",
    "fighting_x04",
    "fighting_x17",
    "fire_x05",
    "fire_x10",
    "normal_06",
    "fighting_05",
    "fighting_06",
    "poison_07",
    "poison_03",
    "fairy_06",
    "ghost_03",
    "ghost_07",
    "normal_x12",
    "normal_x01",
    "normal_x02",
    "normal_x04",
    "fighting_x06",
    "fighting_x10",
    "fighting_x13",
    "fighting_x03",
    "dragon_x01",
    "dragon_x06",
    "normal_07",
    "fighting_07",
    "fire_02",
    "fire_06",
    "normal_x07",
    "normal_x13",
    "fighting_x12",
    "fighting_x01",
    "fighting_x02",
    "fighting_x15",
    "fighting_x16",
    "psychic_x07",
    "psychic_x16"
   ],
   "desc": "ひとざとの近くに すむ。なにを たべても げんき。まいにち 1000かい せいけんづきを する。",
   "sprite": {
    "seed": 1590799807,
    "plan": "blob",
    "size": 3,
    "image": "img/mon/256.webp?v=4",
    "back": "img/mon/256_b.webp?v=4",
    "shiny": "img/mon/256_s.webp?v=4",
    "shinyBack": "img/mon/256_sb.webp?v=4"
   },
   "expYield": 37
  },
  {
   "id": "m257",
   "no": 242,
   "name": "サビチ",
   "types": [
    "ground",
    "poison"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 54,
    "atk": 50,
    "def": 53,
    "spd": 36
   },
   "evo": {
    "to": "m258",
    "level": 17
   },
   "stage": 1,
   "learnset": [
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_07",
    "poison_01",
    "poison_02",
    "poison_03",
    "poison_06",
    "poison_07",
    "normal_08",
    "normal_01",
    "normal_10",
    "fairy_01",
    "fairy_06",
    "ground_x01",
    "ground_x06",
    "ground_x17",
    "ground_x10",
    "ground_x07",
    "poison_x10",
    "poison_x09",
    "poison_x16",
    "poison_x05",
    "poison_x04",
    "poison_x01",
    "poison_x02",
    "ghost_x05",
    "ghost_x02"
   ],
   "desc": "すなはまに すむ。ほねを だいじに もちあるく。くさった ものが だいこうぶつ。",
   "sprite": {
    "seed": 860016009,
    "plan": "biped",
    "size": 1,
    "image": "img/mon/257.webp?v=4",
    "back": "img/mon/257_b.webp?v=4",
    "shiny": "img/mon/257_s.webp?v=4",
    "shinyBack": "img/mon/257_sb.webp?v=4"
   },
   "expYield": 19
  },
  {
   "id": "m258",
   "no": 243,
   "name": "サビラ",
   "types": [
    "ground",
    "poison"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 74,
    "atk": 72,
    "def": 70,
    "spd": 50
   },
   "evo": {
    "to": "m259",
    "level": 30
   },
   "stage": 2,
   "learnset": [
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_07",
    "poison_01",
    "poison_02",
    "poison_03",
    "poison_06",
    "poison_07",
    "normal_08",
    "normal_01",
    "normal_10",
    "fairy_01",
    "fairy_06",
    "ground_x01",
    "ground_x06",
    "ground_x17",
    "ground_x10",
    "ground_x07",
    "poison_x10",
    "poison_x09",
    "poison_x16",
    "poison_x05",
    "poison_x04",
    "poison_x01",
    "poison_x02",
    "ghost_x05",
    "ghost_x02",
    "ground_05",
    "poison_04",
    "normal_06",
    "normal_04",
    "water_03",
    "water_05",
    "ground_x16",
    "ground_x08",
    "ground_x04",
    "poison_x11",
    "poison_x08",
    "poison_x12",
    "poison_x13",
    "poison_x03",
    "fire_x08",
    "fire_x02"
   ],
   "desc": "こうやに すむ。すなを まきあげて てきを まどわす。どくガスで みを まもる。",
   "sprite": {
    "seed": 860016009,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/258.webp?v=4",
    "back": "img/mon/258_b.webp?v=4",
    "shiny": "img/mon/258_s.webp?v=4",
    "shinyBack": "img/mon/258_sb.webp?v=4"
   },
   "expYield": 27
  },
  {
   "id": "m259",
   "no": 244,
   "name": "サビリオン",
   "types": [
    "ground",
    "poison"
   ],
   "rarity": 5,
   "legendary": false,
   "base": {
    "hp": 96,
    "atk": 92,
    "def": 93,
    "spd": 67
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_07",
    "poison_01",
    "poison_02",
    "poison_03",
    "poison_06",
    "poison_07",
    "normal_08",
    "normal_01",
    "normal_10",
    "fairy_01",
    "fairy_06",
    "ground_x01",
    "ground_x06",
    "ground_x17",
    "ground_x10",
    "ground_x07",
    "poison_x10",
    "poison_x09",
    "poison_x16",
    "poison_x05",
    "poison_x04",
    "poison_x01",
    "poison_x02",
    "ghost_x05",
    "ghost_x02",
    "ground_05",
    "poison_04",
    "normal_06",
    "normal_04",
    "water_03",
    "water_05",
    "ground_x16",
    "ground_x08",
    "ground_x04",
    "poison_x11",
    "poison_x08",
    "poison_x12",
    "poison_x13",
    "poison_x03",
    "fire_x08",
    "fire_x02",
    "ground_06",
    "poison_05",
    "normal_05",
    "normal_09",
    "dragon_01",
    "dragon_05",
    "ice_02",
    "ice_07",
    "ground_x03",
    "ground_x12",
    "ground_x05",
    "ground_x09",
    "poison_x14",
    "poison_x17",
    "poison_x06",
    "poison_x15",
    "poison_x07",
    "fighting_x11",
    "fighting_x13"
   ],
   "desc": "こうやに すむ。じめんに もぐって ねむる。どくガスで みを まもる。",
   "sprite": {
    "seed": 860016009,
    "plan": "biped",
    "size": 3,
    "image": "img/mon/259.webp?v=4",
    "back": "img/mon/259_b.webp?v=4",
    "shiny": "img/mon/259_s.webp?v=4",
    "shinyBack": "img/mon/259_sb.webp?v=4"
   },
   "expYield": 35
  },
  {
   "id": "m260",
   "no": 245,
   "name": "ハルチ",
   "types": [
    "bug",
    "flying"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 50,
    "atk": 46,
    "def": 49,
    "spd": 50
   },
   "evo": {
    "to": "m261",
    "level": 18
   },
   "stage": 1,
   "learnset": [
    "bug_01",
    "bug_02",
    "bug_03",
    "bug_04",
    "bug_07",
    "bug_08",
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_07",
    "normal_10",
    "normal_04",
    "normal_03",
    "fighting_02",
    "fighting_03",
    "grass_08",
    "grass_03",
    "bug_x10",
    "bug_x08",
    "bug_x06",
    "bug_x04",
    "bug_x01",
    "flying_x07",
    "flying_x06",
    "flying_x11",
    "flying_x04",
    "flying_x05",
    "flying_x01",
    "flying_x10",
    "grass_x08",
    "grass_x01"
   ],
   "desc": "はなばたけに すむ。かたい からで みを まもる。たかい ところから えものを さがす。",
   "sprite": {
    "seed": 1400792947,
    "plan": "bug",
    "size": 1,
    "image": "img/mon/260.webp?v=4",
    "back": "img/mon/260_b.webp?v=4",
    "shiny": "img/mon/260_s.webp?v=4",
    "shinyBack": "img/mon/260_sb.webp?v=4"
   },
   "expYield": 20
  },
  {
   "id": "m261",
   "no": 246,
   "name": "ハルラ",
   "types": [
    "bug",
    "flying"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 67,
    "atk": 65,
    "def": 70,
    "spd": 67
   },
   "evo": {
    "to": "m262",
    "level": 31
   },
   "stage": 2,
   "learnset": [
    "bug_01",
    "bug_02",
    "bug_03",
    "bug_04",
    "bug_07",
    "bug_08",
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_07",
    "normal_10",
    "normal_04",
    "normal_03",
    "fighting_02",
    "fighting_03",
    "grass_08",
    "grass_03",
    "bug_x10",
    "bug_x08",
    "bug_x06",
    "bug_x04",
    "bug_x01",
    "flying_x07",
    "flying_x06",
    "flying_x11",
    "flying_x04",
    "flying_x05",
    "flying_x01",
    "flying_x10",
    "grass_x08",
    "grass_x01",
    "bug_05",
    "flying_05",
    "normal_09",
    "normal_08",
    "ice_02",
    "ice_07",
    "fighting_08",
    "dark_04",
    "dark_07",
    "bug_x09",
    "bug_x13",
    "bug_x07",
    "bug_x02",
    "bug_x16",
    "flying_x03",
    "flying_x13",
    "flying_x08",
    "flying_x02",
    "flying_x09",
    "flying_x16",
    "dragon_x03",
    "dragon_x12"
   ],
   "desc": "くさむらに すむ。なんども だっぴを くりかえす。かぜを よんで そらを まう。",
   "sprite": {
    "seed": 1400792947,
    "plan": "bug",
    "size": 2,
    "image": "img/mon/261.webp?v=4",
    "back": "img/mon/261_b.webp?v=4",
    "shiny": "img/mon/261_s.webp?v=4",
    "shinyBack": "img/mon/261_sb.webp?v=4"
   },
   "expYield": 27
  },
  {
   "id": "m262",
   "no": 247,
   "name": "ハルリオン",
   "types": [
    "bug",
    "flying"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 89,
    "atk": 79,
    "def": 85,
    "spd": 85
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
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_07",
    "normal_10",
    "normal_04",
    "normal_03",
    "fighting_02",
    "fighting_03",
    "grass_08",
    "grass_03",
    "bug_x10",
    "bug_x08",
    "bug_x06",
    "bug_x04",
    "bug_x01",
    "flying_x07",
    "flying_x06",
    "flying_x11",
    "flying_x04",
    "flying_x05",
    "flying_x01",
    "flying_x10",
    "grass_x08",
    "grass_x01",
    "bug_05",
    "flying_05",
    "normal_09",
    "normal_08",
    "ice_02",
    "ice_07",
    "fighting_08",
    "dark_04",
    "dark_07",
    "bug_x09",
    "bug_x13",
    "bug_x07",
    "bug_x02",
    "bug_x16",
    "flying_x03",
    "flying_x13",
    "flying_x08",
    "flying_x02",
    "flying_x09",
    "flying_x16",
    "dragon_x03",
    "dragon_x12",
    "bug_06",
    "flying_06",
    "normal_02",
    "electric_04",
    "electric_01",
    "bug_x15",
    "bug_x03",
    "bug_x17",
    "bug_x12",
    "flying_x15",
    "dragon_x07"
   ],
   "desc": "くさむらに すむ。じゅえきを もとめて あつまる。たかい ところから えものを さがす。",
   "sprite": {
    "seed": 1400792947,
    "plan": "bug",
    "size": 3,
    "image": "img/mon/262.webp?v=4",
    "back": "img/mon/262_b.webp?v=4",
    "shiny": "img/mon/262_s.webp?v=4",
    "shinyBack": "img/mon/262_sb.webp?v=4"
   },
   "expYield": 34
  },
  {
   "id": "m263",
   "no": 248,
   "name": "ソルチ",
   "types": [
    "fire",
    "psychic"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 40,
    "atk": 57,
    "def": 43,
    "spd": 55
   },
   "evo": {
    "to": "m264",
    "level": 16
   },
   "stage": 1,
   "learnset": [
    "fire_01",
    "fire_02",
    "fire_03",
    "fire_04",
    "fire_08",
    "fire_09",
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_07",
    "psychic_08",
    "normal_08",
    "normal_10",
    "normal_02",
    "rock_01",
    "rock_07",
    "water_02",
    "water_07",
    "fire_x16",
    "fire_x11",
    "fire_x03",
    "fire_x10",
    "fire_x17",
    "psychic_x07",
    "psychic_x03",
    "psychic_x16",
    "psychic_x11",
    "psychic_x05",
    "psychic_x10",
    "steel_x09",
    "steel_x03"
   ],
   "desc": "あたたかい岩場に すむ。ひばなを ちらして なわばりを しめす。ひとの ゆめに はいりこむ。",
   "sprite": {
    "seed": 875127857,
    "plan": "blob",
    "size": 1,
    "image": "img/mon/263.webp?v=4",
    "back": "img/mon/263_b.webp?v=4",
    "shiny": "img/mon/263_s.webp?v=4",
    "shinyBack": "img/mon/263_sb.webp?v=4"
   },
   "expYield": 20
  },
  {
   "id": "m264",
   "no": 249,
   "name": "ソルラ",
   "types": [
    "fire",
    "psychic"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 58,
    "atk": 78,
    "def": 57,
    "spd": 78
   },
   "evo": {
    "to": "m265",
    "level": 34
   },
   "stage": 2,
   "learnset": [
    "fire_01",
    "fire_02",
    "fire_03",
    "fire_04",
    "fire_08",
    "fire_09",
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_07",
    "psychic_08",
    "normal_08",
    "normal_10",
    "normal_02",
    "rock_01",
    "rock_07",
    "water_02",
    "water_07",
    "fire_x16",
    "fire_x11",
    "fire_x03",
    "fire_x10",
    "fire_x17",
    "psychic_x07",
    "psychic_x03",
    "psychic_x16",
    "psychic_x11",
    "psychic_x05",
    "psychic_x10",
    "steel_x09",
    "steel_x03",
    "fire_05",
    "fire_06",
    "psychic_05",
    "normal_03",
    "fairy_04",
    "fairy_03",
    "bug_05",
    "bug_04",
    "electric_01",
    "electric_05",
    "fire_x01",
    "fire_x04",
    "fire_x02",
    "fire_x09",
    "fire_x07",
    "fire_x08",
    "psychic_x01",
    "psychic_x17",
    "psychic_x12",
    "grass_x01",
    "grass_x02"
   ],
   "desc": "さばくの奥に すむ。おこると からだが まっかに もえあがる。めを とじて めいそうを する。",
   "sprite": {
    "seed": 875127857,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/264.webp?v=4",
    "back": "img/mon/264_b.webp?v=4",
    "shiny": "img/mon/264_s.webp?v=4",
    "shinyBack": "img/mon/264_sb.webp?v=4"
   },
   "expYield": 27
  },
  {
   "id": "m265",
   "no": 250,
   "name": "ソルリオン",
   "types": [
    "fire",
    "psychic"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 72,
    "atk": 106,
    "def": 74,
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
    "psychic_01",
    "psychic_02",
    "psychic_03",
    "psychic_04",
    "psychic_07",
    "psychic_08",
    "normal_08",
    "normal_10",
    "normal_02",
    "rock_01",
    "rock_07",
    "water_02",
    "water_07",
    "fire_x16",
    "fire_x11",
    "fire_x03",
    "fire_x10",
    "fire_x17",
    "psychic_x07",
    "psychic_x03",
    "psychic_x16",
    "psychic_x11",
    "psychic_x05",
    "psychic_x10",
    "steel_x09",
    "steel_x03",
    "fire_05",
    "fire_06",
    "psychic_05",
    "normal_03",
    "fairy_04",
    "fairy_03",
    "bug_05",
    "bug_04",
    "electric_01",
    "electric_05",
    "fire_x01",
    "fire_x04",
    "fire_x02",
    "fire_x09",
    "fire_x07",
    "fire_x08",
    "psychic_x01",
    "psychic_x17",
    "psychic_x12",
    "grass_x01",
    "grass_x02",
    "fire_07",
    "psychic_06",
    "normal_01",
    "rock_04",
    "poison_06",
    "poison_04",
    "fire_x13",
    "fire_x15",
    "psychic_x04",
    "psychic_x08",
    "steel_x17",
    "steel_x05"
   ],
   "desc": "さばくの奥に すむ。たいおんは 400ど いじょう。ひとの ゆめに はいりこむ。",
   "sprite": {
    "seed": 875127857,
    "plan": "blob",
    "size": 3,
    "image": "img/mon/265.webp?v=4",
    "back": "img/mon/265_b.webp?v=4",
    "shiny": "img/mon/265_s.webp?v=4",
    "shinyBack": "img/mon/265_sb.webp?v=4"
   },
   "expYield": 35
  },
  {
   "id": "m266",
   "no": 251,
   "name": "ルナチ",
   "types": [
    "dark",
    "fairy"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 44,
    "atk": 59,
    "def": 39,
    "spd": 65
   },
   "evo": {
    "to": "m267",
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
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_06",
    "fairy_07",
    "normal_08",
    "normal_04",
    "normal_01",
    "rock_07",
    "rock_03",
    "ground_02",
    "ground_07",
    "dark_x11",
    "dark_x09",
    "dark_x01",
    "dark_x03",
    "dark_x05",
    "fairy_x10",
    "fairy_x03",
    "fairy_x01",
    "fairy_x16",
    "fairy_x17",
    "fairy_x02",
    "fairy_x07",
    "ground_x02",
    "ground_x17"
   ],
   "desc": "すてられた倉庫に すむ。ひとの ものを こっそり もちさる。みたものを しあわせに する。",
   "sprite": {
    "seed": 555264226,
    "plan": "biped",
    "size": 1,
    "image": "img/mon/266.webp?v=4",
    "back": "img/mon/266_b.webp?v=4",
    "shiny": "img/mon/266_s.webp?v=4",
    "shinyBack": "img/mon/266_sb.webp?v=4"
   },
   "expYield": 21
  },
  {
   "id": "m267",
   "no": 252,
   "name": "ルナラ",
   "types": [
    "dark",
    "fairy"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 63,
    "atk": 83,
    "def": 51,
    "spd": 93
   },
   "evo": {
    "to": "m268",
    "level": 34
   },
   "stage": 2,
   "learnset": [
    "dark_01",
    "dark_02",
    "dark_03",
    "dark_04",
    "dark_07",
    "dark_08",
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_06",
    "fairy_07",
    "normal_08",
    "normal_04",
    "normal_01",
    "rock_07",
    "rock_03",
    "ground_02",
    "ground_07",
    "dark_x11",
    "dark_x09",
    "dark_x01",
    "dark_x03",
    "dark_x05",
    "fairy_x10",
    "fairy_x03",
    "fairy_x01",
    "fairy_x16",
    "fairy_x17",
    "fairy_x02",
    "fairy_x07",
    "ground_x02",
    "ground_x17",
    "dark_05",
    "fairy_04",
    "normal_06",
    "normal_05",
    "water_05",
    "water_07",
    "dark_x16",
    "dark_x12",
    "dark_x07",
    "dark_x02",
    "dark_x10",
    "fairy_x11",
    "fairy_x05",
    "fairy_x04",
    "fairy_x13",
    "ice_x04",
    "ice_x10"
   ],
   "desc": "よるの森に すむ。ひとの ものを こっそり もちさる。あまい かおりで ひとを いやす。",
   "sprite": {
    "seed": 555264226,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/267.webp?v=4",
    "back": "img/mon/267_b.webp?v=4",
    "shiny": "img/mon/267_s.webp?v=4",
    "shinyBack": "img/mon/267_sb.webp?v=4"
   },
   "expYield": 29
  },
  {
   "id": "m268",
   "no": 253,
   "name": "ルナリオン",
   "types": [
    "dark",
    "fairy"
   ],
   "rarity": 5,
   "legendary": false,
   "base": {
    "hp": 79,
    "atk": 105,
    "def": 70,
    "spd": 111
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
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_06",
    "fairy_07",
    "normal_08",
    "normal_04",
    "normal_01",
    "rock_07",
    "rock_03",
    "ground_02",
    "ground_07",
    "dark_x11",
    "dark_x09",
    "dark_x01",
    "dark_x03",
    "dark_x05",
    "fairy_x10",
    "fairy_x03",
    "fairy_x01",
    "fairy_x16",
    "fairy_x17",
    "fairy_x02",
    "fairy_x07",
    "ground_x02",
    "ground_x17",
    "dark_05",
    "fairy_04",
    "normal_06",
    "normal_05",
    "water_05",
    "water_07",
    "dark_x16",
    "dark_x12",
    "dark_x07",
    "dark_x02",
    "dark_x10",
    "fairy_x11",
    "fairy_x05",
    "fairy_x04",
    "fairy_x13",
    "ice_x04",
    "ice_x10",
    "dark_06",
    "fairy_05",
    "normal_09",
    "normal_03",
    "normal_02",
    "grass_05",
    "grass_06",
    "flying_01",
    "flying_03",
    "water_08",
    "dark_x15",
    "dark_x14",
    "fairy_x09",
    "fairy_x14",
    "flying_x05",
    "flying_x03"
   ],
   "desc": "すてられた倉庫に すむ。くらやみで めが ひかる。あまい かおりで ひとを いやす。",
   "sprite": {
    "seed": 555264226,
    "plan": "biped",
    "size": 3,
    "image": "img/mon/268.webp?v=4",
    "back": "img/mon/268_b.webp?v=4",
    "shiny": "img/mon/268_s.webp?v=4",
    "shinyBack": "img/mon/268_sb.webp?v=4"
   },
   "expYield": 36
  },
  {
   "id": "m269",
   "no": 254,
   "name": "ワダチ",
   "types": [
    "water",
    "dragon"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 48,
    "atk": 51,
    "def": 47,
    "spd": 54
   },
   "evo": {
    "to": "m270",
    "level": 15
   },
   "stage": 1,
   "learnset": [
    "water_01",
    "water_02",
    "water_03",
    "water_05",
    "water_07",
    "water_08",
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_07",
    "normal_05",
    "normal_03",
    "normal_04",
    "grass_02",
    "grass_01",
    "rock_03",
    "rock_01",
    "water_x08",
    "water_x06",
    "water_x07",
    "water_x10",
    "water_x02",
    "water_x11",
    "water_x04",
    "water_x05",
    "dragon_x17",
    "dragon_x07",
    "dragon_x09",
    "dragon_x16",
    "dragon_x04",
    "fairy_x01",
    "fairy_x08"
   ],
   "desc": "きよらかな川に すむ。みずを はじく つやつやの ひふ。うろこは どんな やいばも とおさない。",
   "sprite": {
    "seed": 520627747,
    "plan": "serpent",
    "size": 1,
    "image": "img/mon/269.webp?v=4",
    "back": "img/mon/269_b.webp?v=4",
    "shiny": "img/mon/269_s.webp?v=4",
    "shinyBack": "img/mon/269_sb.webp?v=4"
   },
   "expYield": 20
  },
  {
   "id": "m270",
   "no": 255,
   "name": "ワダラ",
   "types": [
    "water",
    "dragon"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 67,
    "atk": 69,
    "def": 67,
    "spd": 72
   },
   "evo": {
    "to": "m271",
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
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_07",
    "normal_05",
    "normal_03",
    "normal_04",
    "grass_02",
    "grass_01",
    "rock_03",
    "rock_01",
    "water_x08",
    "water_x06",
    "water_x07",
    "water_x10",
    "water_x02",
    "water_x11",
    "water_x04",
    "water_x05",
    "dragon_x17",
    "dragon_x07",
    "dragon_x09",
    "dragon_x16",
    "dragon_x04",
    "fairy_x01",
    "fairy_x08",
    "water_04",
    "dragon_04",
    "dragon_05",
    "normal_06",
    "normal_09",
    "normal_08",
    "electric_07",
    "electric_01",
    "fire_08",
    "fire_04",
    "water_x16",
    "water_x12",
    "dragon_x03",
    "dragon_x05",
    "dragon_x08",
    "dragon_x12",
    "dragon_x10",
    "dragon_x02",
    "grass_x01",
    "grass_x02"
   ],
   "desc": "みずうみに すむ。みずを はじく つやつやの ひふ。ほこりたかく めったに ひとに なつかない。",
   "sprite": {
    "seed": 520627747,
    "plan": "serpent",
    "size": 2,
    "image": "img/mon/270.webp?v=4",
    "back": "img/mon/270_b.webp?v=4",
    "shiny": "img/mon/270_s.webp?v=4",
    "shinyBack": "img/mon/270_sb.webp?v=4"
   },
   "expYield": 28
  },
  {
   "id": "m271",
   "no": 256,
   "name": "ワダリオン",
   "types": [
    "water",
    "dragon"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 87,
    "atk": 96,
    "def": 86,
    "spd": 93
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
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_07",
    "normal_05",
    "normal_03",
    "normal_04",
    "grass_02",
    "grass_01",
    "rock_03",
    "rock_01",
    "water_x08",
    "water_x06",
    "water_x07",
    "water_x10",
    "water_x02",
    "water_x11",
    "water_x04",
    "water_x05",
    "dragon_x17",
    "dragon_x07",
    "dragon_x09",
    "dragon_x16",
    "dragon_x04",
    "fairy_x01",
    "fairy_x08",
    "water_04",
    "dragon_04",
    "dragon_05",
    "normal_06",
    "normal_09",
    "normal_08",
    "electric_07",
    "electric_01",
    "fire_08",
    "fire_04",
    "water_x16",
    "water_x12",
    "dragon_x03",
    "dragon_x05",
    "dragon_x08",
    "dragon_x12",
    "dragon_x10",
    "dragon_x02",
    "grass_x01",
    "grass_x02",
    "water_06",
    "dragon_06",
    "normal_10",
    "steel_04",
    "steel_05",
    "water_x15",
    "dragon_x11",
    "dragon_x06",
    "normal_x02",
    "normal_x01"
   ],
   "desc": "みずうみに すむ。ひとばんで みずうみを ひとまわり およぐ。ほこりたかく めったに ひとに なつかない。",
   "sprite": {
    "seed": 520627747,
    "plan": "serpent",
    "size": 3,
    "image": "img/mon/271.webp?v=4",
    "back": "img/mon/271_b.webp?v=4",
    "shiny": "img/mon/271_s.webp?v=4",
    "shinyBack": "img/mon/271_sb.webp?v=4"
   },
   "expYield": 36
  },
  {
   "id": "m272",
   "no": 257,
   "name": "ジンチ",
   "types": [
    "steel",
    "fighting"
   ],
   "rarity": 1,
   "legendary": false,
   "base": {
    "hp": 50,
    "atk": 58,
    "def": 63,
    "spd": 44
   },
   "evo": {
    "to": "m273",
    "level": 18
   },
   "stage": 1,
   "learnset": [
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_07",
    "fighting_01",
    "fighting_02",
    "fighting_03",
    "fighting_04",
    "fighting_08",
    "normal_09",
    "normal_05",
    "normal_01",
    "dragon_03",
    "dragon_07",
    "rock_07",
    "rock_05",
    "steel_x07",
    "steel_x10",
    "steel_x09",
    "steel_x08",
    "steel_x17",
    "fighting_x17",
    "fighting_x02",
    "fighting_x16",
    "fighting_x09",
    "fighting_x01",
    "fighting_x07",
    "water_x10",
    "water_x17"
   ],
   "desc": "てっこうざんに すむ。からだは はがねで できている。つよい あいてを みると わくわくする。",
   "sprite": {
    "seed": 1046992643,
    "plan": "blob",
    "size": 1,
    "image": "img/mon/272.webp?v=4",
    "back": "img/mon/272_b.webp?v=4",
    "shiny": "img/mon/272_s.webp?v=4",
    "shinyBack": "img/mon/272_sb.webp?v=4"
   },
   "expYield": 22
  },
  {
   "id": "m273",
   "no": 258,
   "name": "ジンラ",
   "types": [
    "steel",
    "fighting"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 70,
    "atk": 76,
    "def": 92,
    "spd": 58
   },
   "evo": {
    "to": "m274",
    "level": 33
   },
   "stage": 2,
   "learnset": [
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_07",
    "fighting_01",
    "fighting_02",
    "fighting_03",
    "fighting_04",
    "fighting_08",
    "normal_09",
    "normal_05",
    "normal_01",
    "dragon_03",
    "dragon_07",
    "rock_07",
    "rock_05",
    "steel_x07",
    "steel_x10",
    "steel_x09",
    "steel_x08",
    "steel_x17",
    "fighting_x17",
    "fighting_x02",
    "fighting_x16",
    "fighting_x09",
    "fighting_x01",
    "fighting_x07",
    "water_x10",
    "water_x17",
    "steel_05",
    "fighting_05",
    "fighting_06",
    "normal_10",
    "normal_02",
    "bug_05",
    "bug_01",
    "ground_05",
    "ground_02",
    "steel_x11",
    "steel_x05",
    "steel_x06",
    "steel_x12",
    "steel_x02",
    "fighting_x03",
    "fighting_x06",
    "fighting_x05",
    "fighting_x13",
    "psychic_x07",
    "psychic_x04"
   ],
   "desc": "ふるい線路に すむ。ギアの おとで きもちを つたえる。しゅぎょうの ために たびを する。",
   "sprite": {
    "seed": 1046992643,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/273.webp?v=4",
    "back": "img/mon/273_b.webp?v=4",
    "shiny": "img/mon/273_s.webp?v=4",
    "shinyBack": "img/mon/273_sb.webp?v=4"
   },
   "expYield": 30
  },
  {
   "id": "m274",
   "no": 259,
   "name": "ジンリオン",
   "types": [
    "steel",
    "fighting"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 91,
    "atk": 100,
    "def": 118,
    "spd": 75
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_07",
    "fighting_01",
    "fighting_02",
    "fighting_03",
    "fighting_04",
    "fighting_08",
    "normal_09",
    "normal_05",
    "normal_01",
    "dragon_03",
    "dragon_07",
    "rock_07",
    "rock_05",
    "steel_x07",
    "steel_x10",
    "steel_x09",
    "steel_x08",
    "steel_x17",
    "fighting_x17",
    "fighting_x02",
    "fighting_x16",
    "fighting_x09",
    "fighting_x01",
    "fighting_x07",
    "water_x10",
    "water_x17",
    "steel_05",
    "fighting_05",
    "fighting_06",
    "normal_10",
    "normal_02",
    "bug_05",
    "bug_01",
    "ground_05",
    "ground_02",
    "steel_x11",
    "steel_x05",
    "steel_x06",
    "steel_x12",
    "steel_x02",
    "fighting_x03",
    "fighting_x06",
    "fighting_x05",
    "fighting_x13",
    "psychic_x07",
    "psychic_x04",
    "steel_06",
    "fighting_07",
    "normal_06",
    "grass_09",
    "grass_03",
    "bug_03",
    "steel_x03",
    "steel_x16",
    "steel_x14",
    "fighting_x12",
    "fighting_x10",
    "electric_x16",
    "electric_x02"
   ],
   "desc": "ジャンクヤードに すむ。さびないように ていれを かかさない。しゅぎょうの ために たびを する。",
   "sprite": {
    "seed": 1046992643,
    "plan": "blob",
    "size": 3,
    "image": "img/mon/274.webp?v=4",
    "back": "img/mon/274_b.webp?v=4",
    "shiny": "img/mon/274_s.webp?v=4",
    "shinyBack": "img/mon/274_sb.webp?v=4"
   },
   "expYield": 38
  },
  {
   "id": "m275",
   "no": 260,
   "name": "ショウチ",
   "types": [
    "grass",
    "rock"
   ],
   "rarity": 2,
   "legendary": false,
   "base": {
    "hp": 52,
    "atk": 52,
    "def": 67,
    "spd": 42
   },
   "evo": {
    "to": "m276",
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
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_05",
    "rock_07",
    "normal_10",
    "normal_04",
    "normal_08",
    "steel_02",
    "steel_04",
    "ice_03",
    "ice_04",
    "grass_x03",
    "grass_x06",
    "grass_x09",
    "grass_x01",
    "grass_x17",
    "grass_x05",
    "rock_x09",
    "rock_x17",
    "rock_x08",
    "rock_x05",
    "rock_x03",
    "rock_x04",
    "rock_x01",
    "rock_x02",
    "ice_x02",
    "ice_x11"
   ],
   "desc": "ふかい森に すむ。ねむると からだから あまい においが する。ぶつかると いしの かけらが とびちる。",
   "sprite": {
    "seed": 1539448173,
    "plan": "blob",
    "size": 1,
    "image": "img/mon/275.webp?v=4",
    "back": "img/mon/275_b.webp?v=4",
    "shiny": "img/mon/275_s.webp?v=4",
    "shinyBack": "img/mon/275_sb.webp?v=4"
   },
   "expYield": 21
  },
  {
   "id": "m276",
   "no": 261,
   "name": "ショウラ",
   "types": [
    "grass",
    "rock"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 70,
    "atk": 75,
    "def": 96,
    "spd": 58
   },
   "evo": {
    "to": "m277",
    "level": 30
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
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_05",
    "rock_07",
    "normal_10",
    "normal_04",
    "normal_08",
    "steel_02",
    "steel_04",
    "ice_03",
    "ice_04",
    "grass_x03",
    "grass_x06",
    "grass_x09",
    "grass_x01",
    "grass_x17",
    "grass_x05",
    "rock_x09",
    "rock_x17",
    "rock_x08",
    "rock_x05",
    "rock_x03",
    "rock_x04",
    "rock_x01",
    "rock_x02",
    "ice_x02",
    "ice_x11",
    "grass_06",
    "rock_04",
    "normal_02",
    "normal_09",
    "flying_05",
    "flying_04",
    "fairy_03",
    "fairy_04",
    "grass_x07",
    "grass_x10",
    "grass_x02",
    "rock_x07",
    "rock_x11",
    "steel_x12",
    "steel_x01"
   ],
   "desc": "たんぼのあぜに すむ。つちの なかで ふゆを こす。ぶつかると いしの かけらが とびちる。",
   "sprite": {
    "seed": 1539448173,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/276.webp?v=4",
    "back": "img/mon/276_b.webp?v=4",
    "shiny": "img/mon/276_s.webp?v=4",
    "shinyBack": "img/mon/276_sb.webp?v=4"
   },
   "expYield": 30
  },
  {
   "id": "m277",
   "no": 262,
   "name": "ショウリオン",
   "types": [
    "grass",
    "rock"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 93,
    "atk": 88,
    "def": 115,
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
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_05",
    "rock_07",
    "normal_10",
    "normal_04",
    "normal_08",
    "steel_02",
    "steel_04",
    "ice_03",
    "ice_04",
    "grass_x03",
    "grass_x06",
    "grass_x09",
    "grass_x01",
    "grass_x17",
    "grass_x05",
    "rock_x09",
    "rock_x17",
    "rock_x08",
    "rock_x05",
    "rock_x03",
    "rock_x04",
    "rock_x01",
    "rock_x02",
    "ice_x02",
    "ice_x11",
    "grass_06",
    "rock_04",
    "normal_02",
    "normal_09",
    "flying_05",
    "flying_04",
    "fairy_03",
    "fairy_04",
    "grass_x07",
    "grass_x10",
    "grass_x02",
    "rock_x07",
    "rock_x11",
    "steel_x12",
    "steel_x01",
    "grass_07",
    "rock_06",
    "normal_05",
    "psychic_05",
    "psychic_02",
    "dragon_01",
    "dragon_03",
    "grass_x04",
    "grass_x16",
    "grass_x14",
    "rock_x14",
    "rock_x15",
    "rock_x12",
    "normal_x08",
    "normal_x07"
   ],
   "desc": "ふかい森に すむ。せなかの はっぱで ひかりを たべる。ぶつかると いしの かけらが とびちる。",
   "sprite": {
    "seed": 1539448173,
    "plan": "blob",
    "size": 3,
    "image": "img/mon/277.webp?v=4",
    "back": "img/mon/277_b.webp?v=4",
    "shiny": "img/mon/277_s.webp?v=4",
    "shinyBack": "img/mon/277_sb.webp?v=4"
   },
   "expYield": 37
  },
  {
   "id": "m278",
   "no": 263,
   "name": "オウチ",
   "types": [
    "dragon",
    "electric"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 51,
    "atk": 51,
    "def": 43,
    "spd": 52
   },
   "evo": {
    "to": "m279",
    "level": 18
   },
   "stage": 1,
   "learnset": [
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_07",
    "electric_01",
    "electric_02",
    "electric_03",
    "electric_04",
    "electric_07",
    "electric_08",
    "normal_08",
    "normal_05",
    "normal_01",
    "bug_07",
    "bug_03",
    "dark_04",
    "dark_07",
    "ice_01",
    "ice_08",
    "dragon_x10",
    "dragon_x04",
    "dragon_x16",
    "dragon_x08",
    "dragon_x05",
    "electric_x08",
    "electric_x17",
    "electric_x02",
    "electric_x09",
    "electric_x10",
    "fighting_x04",
    "fighting_x08"
   ],
   "desc": "しんぴの湖に すむ。ほこりたかく めったに ひとに なつかない。ほおぶくろに でんきを ためる。",
   "sprite": {
    "seed": 803922484,
    "plan": "biped",
    "size": 1,
    "image": "img/mon/278.webp?v=4",
    "back": "img/mon/278_b.webp?v=4",
    "shiny": "img/mon/278_s.webp?v=4",
    "shinyBack": "img/mon/278_sb.webp?v=4"
   },
   "expYield": 20
  },
  {
   "id": "m279",
   "no": 264,
   "name": "オウラ",
   "types": [
    "dragon",
    "electric"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 68,
    "atk": 71,
    "def": 58,
    "spd": 76
   },
   "evo": {
    "to": "m280",
    "level": 36
   },
   "stage": 2,
   "learnset": [
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_07",
    "electric_01",
    "electric_02",
    "electric_03",
    "electric_04",
    "electric_07",
    "electric_08",
    "normal_08",
    "normal_05",
    "normal_01",
    "bug_07",
    "bug_03",
    "dark_04",
    "dark_07",
    "ice_01",
    "ice_08",
    "dragon_x10",
    "dragon_x04",
    "dragon_x16",
    "dragon_x08",
    "dragon_x05",
    "electric_x08",
    "electric_x17",
    "electric_x02",
    "electric_x09",
    "electric_x10",
    "fighting_x04",
    "fighting_x08",
    "dragon_04",
    "dragon_05",
    "electric_05",
    "normal_03",
    "normal_02",
    "fighting_06",
    "fighting_04",
    "psychic_03",
    "psychic_01",
    "poison_02",
    "poison_06",
    "dragon_x11",
    "dragon_x17",
    "dragon_x07",
    "electric_x06",
    "electric_x13",
    "grass_x01",
    "grass_x02"
   ],
   "desc": "いにしえの遺跡に すむ。しんわに うたわれる りゅうの すえ。ほおぶくろに でんきを ためる。",
   "sprite": {
    "seed": 803922484,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/279.webp?v=4",
    "back": "img/mon/279_b.webp?v=4",
    "shiny": "img/mon/279_s.webp?v=4",
    "shinyBack": "img/mon/279_sb.webp?v=4"
   },
   "expYield": 27
  },
  {
   "id": "m280",
   "no": 265,
   "name": "オウリオン",
   "types": [
    "dragon",
    "electric"
   ],
   "rarity": 5,
   "legendary": false,
   "base": {
    "hp": 94,
    "atk": 90,
    "def": 81,
    "spd": 95
   },
   "evo": null,
   "stage": 3,
   "learnset": [
    "dragon_01",
    "dragon_02",
    "dragon_03",
    "dragon_07",
    "electric_01",
    "electric_02",
    "electric_03",
    "electric_04",
    "electric_07",
    "electric_08",
    "normal_08",
    "normal_05",
    "normal_01",
    "bug_07",
    "bug_03",
    "dark_04",
    "dark_07",
    "ice_01",
    "ice_08",
    "dragon_x10",
    "dragon_x04",
    "dragon_x16",
    "dragon_x08",
    "dragon_x05",
    "electric_x08",
    "electric_x17",
    "electric_x02",
    "electric_x09",
    "electric_x10",
    "fighting_x04",
    "fighting_x08",
    "dragon_04",
    "dragon_05",
    "electric_05",
    "normal_03",
    "normal_02",
    "fighting_06",
    "fighting_04",
    "psychic_03",
    "psychic_01",
    "poison_02",
    "poison_06",
    "dragon_x11",
    "dragon_x17",
    "dragon_x07",
    "electric_x06",
    "electric_x13",
    "grass_x01",
    "grass_x02",
    "dragon_06",
    "electric_06",
    "normal_09",
    "normal_04",
    "bug_04",
    "bug_05",
    "grass_02",
    "grass_09",
    "fairy_06",
    "fairy_03",
    "electric_x01",
    "electric_x14",
    "electric_x11",
    "electric_x04",
    "electric_x05",
    "electric_x07",
    "psychic_x12",
    "psychic_x03"
   ],
   "desc": "いにしえの遺跡に すむ。うろこは どんな やいばも とおさない。ふれると ピリッと しびれる。",
   "sprite": {
    "seed": 803922484,
    "plan": "biped",
    "size": 3,
    "image": "img/mon/280.webp?v=4",
    "back": "img/mon/280_b.webp?v=4",
    "shiny": "img/mon/280_s.webp?v=4",
    "shinyBack": "img/mon/280_sb.webp?v=4"
   },
   "expYield": 36
  },
  {
   "id": "m281",
   "no": 266,
   "name": "ミズカガミ",
   "types": [
    "water",
    "psychic"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 99,
    "atk": 77,
    "def": 102,
    "spd": 80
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
    "normal_06",
    "fighting_01",
    "fighting_05",
    "grass_02",
    "grass_06",
    "bug_08",
    "bug_01",
    "water_x04",
    "water_x09",
    "water_x16",
    "water_x07",
    "water_x11",
    "psychic_x09",
    "psychic_x13",
    "psychic_x07",
    "psychic_x05",
    "psychic_x16",
    "psychic_x02",
    "dark_x17",
    "dark_x08"
   ],
   "desc": "いずみの底に すむ。くちから すいてきを とばして えものを とる。すこし さきの みらいが みえる。",
   "sprite": {
    "seed": 1204990460,
    "plan": "serpent",
    "size": 2,
    "image": "img/mon/281.webp?v=4",
    "back": "img/mon/281_b.webp?v=4",
    "shiny": "img/mon/281_s.webp?v=4",
    "shinyBack": "img/mon/281_sb.webp?v=4"
   },
   "expYield": 36
  },
  {
   "id": "m282",
   "no": 267,
   "name": "ヒトツメン",
   "types": [
    "ghost",
    "rock"
   ],
   "rarity": 5,
   "legendary": false,
   "base": {
    "hp": 74,
    "atk": 95,
    "def": 102,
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
    "rock_01",
    "rock_02",
    "rock_03",
    "rock_04",
    "rock_05",
    "rock_06",
    "rock_07",
    "normal_05",
    "normal_02",
    "normal_03",
    "fire_06",
    "fire_04",
    "ghost_x08",
    "ghost_x17",
    "ghost_x03",
    "ghost_x05",
    "ghost_x01",
    "ghost_x14",
    "ghost_x11",
    "ghost_x16",
    "rock_x05",
    "rock_x14",
    "rock_x12",
    "rock_x06",
    "rock_x15",
    "dark_x11",
    "dark_x17"
   ],
   "desc": "きりの深い森に すむ。うしろに たっていても きづかない。いわを たべて おおきくなる。",
   "sprite": {
    "seed": 338969032,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/282.webp?v=4",
    "back": "img/mon/282_b.webp?v=4",
    "shiny": "img/mon/282_s.webp?v=4",
    "shinyBack": "img/mon/282_sb.webp?v=4"
   },
   "expYield": 38
  },
  {
   "id": "m283",
   "no": 268,
   "name": "アマグリ",
   "types": [
    "grass",
    "normal"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 108,
    "atk": 81,
    "def": 81,
    "spd": 76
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
    "ice_05",
    "ice_07",
    "grass_x09",
    "grass_x16",
    "grass_x15",
    "grass_x08",
    "grass_x02",
    "grass_x11",
    "grass_x07",
    "grass_x05",
    "normal_x01",
    "normal_x09",
    "normal_x12",
    "normal_x16",
    "normal_x03",
    "normal_x07",
    "fire_x01",
    "fire_x17"
   ],
   "desc": "ふかい森に すむ。ねむると からだから あまい においが する。なにを たべても げんき。",
   "sprite": {
    "seed": 521293036,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/283.webp?v=4",
    "back": "img/mon/283_b.webp?v=4",
    "shiny": "img/mon/283_s.webp?v=4",
    "shinyBack": "img/mon/283_sb.webp?v=4"
   },
   "expYield": 35
  },
  {
   "id": "m284",
   "no": 269,
   "name": "ユキコン",
   "types": [
    "ice",
    "fairy"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 76,
    "atk": 88,
    "def": 101,
    "spd": 91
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
    "normal_04",
    "normal_06",
    "normal_02",
    "psychic_04",
    "psychic_07",
    "ground_04",
    "ground_03",
    "ice_x06",
    "ice_x16",
    "ice_x14",
    "ice_x04",
    "ice_x12",
    "ice_x01",
    "ice_x05",
    "ice_x08",
    "fairy_x01",
    "fairy_x15",
    "fairy_x02",
    "fairy_x07",
    "fairy_x08",
    "fairy_x11",
    "normal_x17",
    "normal_x04"
   ],
   "desc": "つめたい洞窟に すむ。あたたかい ばしょが にがて。つきの ひかりを あびて おどる。",
   "sprite": {
    "seed": 826535291,
    "plan": "quad",
    "size": 2,
    "image": "img/mon/284.webp?v=4",
    "back": "img/mon/284_b.webp?v=4",
    "shiny": "img/mon/284_s.webp?v=4",
    "shinyBack": "img/mon/284_sb.webp?v=4"
   },
   "expYield": 36
  },
  {
   "id": "m285",
   "no": 270,
   "name": "ライホタル",
   "types": [
    "electric",
    "bug"
   ],
   "rarity": 3,
   "legendary": false,
   "base": {
    "hp": 70,
    "atk": 82,
    "def": 83,
    "spd": 95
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
    "bug_01",
    "bug_02",
    "bug_03",
    "bug_04",
    "bug_05",
    "bug_06",
    "bug_07",
    "bug_08",
    "normal_02",
    "normal_10",
    "normal_03",
    "poison_02",
    "poison_04",
    "grass_02",
    "grass_06",
    "electric_x09",
    "electric_x11",
    "electric_x03",
    "electric_x12",
    "electric_x01",
    "electric_x15",
    "electric_x17",
    "electric_x02",
    "bug_x02",
    "bug_x12",
    "bug_x09",
    "bug_x05",
    "bug_x15",
    "bug_x16",
    "bug_x03",
    "bug_x10",
    "dark_x10",
    "dark_x03"
   ],
   "desc": "でんせんの上に すむ。ほおぶくろに でんきを ためる。なんども だっぴを くりかえす。",
   "sprite": {
    "seed": 461056005,
    "plan": "quad",
    "size": 2,
    "image": "img/mon/285.webp?v=4",
    "back": "img/mon/285_b.webp?v=4",
    "shiny": "img/mon/285_s.webp?v=4",
    "shinyBack": "img/mon/285_sb.webp?v=4"
   },
   "expYield": 33
  },
  {
   "id": "m286",
   "no": 271,
   "name": "シオハサミ",
   "types": [
    "water",
    "ground"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 92,
    "atk": 92,
    "def": 88,
    "spd": 75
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
    "ground_01",
    "ground_02",
    "ground_03",
    "ground_04",
    "ground_05",
    "ground_06",
    "ground_07",
    "normal_01",
    "normal_05",
    "normal_06",
    "fire_03",
    "fire_08",
    "ice_07",
    "ice_03",
    "water_x02",
    "water_x08",
    "water_x04",
    "water_x01",
    "water_x17",
    "water_x15",
    "water_x03",
    "ground_x07",
    "ground_x03",
    "ground_x10",
    "ground_x06",
    "ground_x01",
    "ground_x02",
    "ground_x14",
    "fighting_x05",
    "fighting_x04"
   ],
   "desc": "みずうみに すむ。ひとばんで みずうみを ひとまわり およぐ。じしんを よちできる という。",
   "sprite": {
    "seed": 476946810,
    "plan": "fish",
    "size": 2,
    "image": "img/mon/286.webp?v=4",
    "back": "img/mon/286_b.webp?v=4",
    "shiny": "img/mon/286_s.webp?v=4",
    "shinyBack": "img/mon/286_sb.webp?v=4"
   },
   "expYield": 35
  },
  {
   "id": "m287",
   "no": 272,
   "name": "オボロメ",
   "types": [
    "ghost",
    "psychic"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 73,
    "atk": 93,
    "def": 80,
    "spd": 110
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
    "normal_09",
    "fighting_06",
    "fighting_04",
    "flying_05",
    "flying_03",
    "fairy_04",
    "fairy_03",
    "ghost_x09",
    "ghost_x05",
    "ghost_x04",
    "ghost_x16",
    "ghost_x12",
    "ghost_x03",
    "psychic_x15",
    "psychic_x14",
    "psychic_x08",
    "psychic_x01",
    "psychic_x16",
    "fighting_x07",
    "fighting_x08"
   ],
   "desc": "よるの遺跡に すむ。ふしぎな わらいごえが きこえる。ねんりきで ものを うかせる。",
   "sprite": {
    "seed": 618230377,
    "plan": "floaty",
    "size": 2,
    "image": "img/mon/287.webp?v=4",
    "back": "img/mon/287_b.webp?v=4",
    "shiny": "img/mon/287_s.webp?v=4",
    "shinyBack": "img/mon/287_sb.webp?v=4"
   },
   "expYield": 36
  },
  {
   "id": "m288",
   "no": 273,
   "name": "テツハシ",
   "types": [
    "steel",
    "flying"
   ],
   "rarity": 4,
   "legendary": false,
   "base": {
    "hp": 66,
    "atk": 95,
    "def": 104,
    "spd": 77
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
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_05",
    "flying_06",
    "flying_07",
    "normal_02",
    "normal_09",
    "normal_01",
    "ghost_02",
    "ghost_08",
    "poison_03",
    "poison_01",
    "fighting_05",
    "fighting_08",
    "steel_x06",
    "steel_x03",
    "steel_x04",
    "steel_x12",
    "steel_x17",
    "flying_x07",
    "flying_x15",
    "flying_x05",
    "flying_x08",
    "flying_x06",
    "flying_x02",
    "flying_x12",
    "flying_x10",
    "fire_x08",
    "fire_x13"
   ],
   "desc": "てっこうざんに すむ。さびないように ていれを かかさない。わたりの きせつに なると むれを つくる。",
   "sprite": {
    "seed": 619506457,
    "plan": "biped",
    "size": 2,
    "image": "img/mon/288.webp?v=4",
    "back": "img/mon/288_b.webp?v=4",
    "shiny": "img/mon/288_s.webp?v=4",
    "shinyBack": "img/mon/288_sb.webp?v=4"
   },
   "expYield": 34
  },
  {
   "id": "m289",
   "no": 274,
   "name": "ハナマネ",
   "types": [
    "fairy",
    "poison"
   ],
   "rarity": 5,
   "legendary": false,
   "base": {
    "hp": 85,
    "atk": 93,
    "def": 100,
    "spd": 100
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
    "poison_01",
    "poison_02",
    "poison_03",
    "poison_04",
    "poison_05",
    "poison_06",
    "poison_07",
    "normal_10",
    "normal_01",
    "normal_05",
    "steel_02",
    "steel_04",
    "dragon_03",
    "dragon_04",
    "rock_03",
    "rock_07",
    "fairy_x06",
    "fairy_x13",
    "fairy_x14",
    "fairy_x10",
    "fairy_x12",
    "fairy_x01",
    "fairy_x15",
    "poison_x17",
    "poison_x13",
    "poison_x04",
    "poison_x15",
    "poison_x16",
    "poison_x14",
    "poison_x09",
    "poison_x01",
    "ice_x09",
    "ice_x13"
   ],
   "desc": "ようせいの泉に すむ。みたものを しあわせに する。からだの もようは もうどくの しるし。",
   "sprite": {
    "seed": 666292681,
    "plan": "floaty",
    "size": 2,
    "image": "img/mon/289.webp?v=4",
    "back": "img/mon/289_b.webp?v=4",
    "shiny": "img/mon/289_s.webp?v=4",
    "shinyBack": "img/mon/289_sb.webp?v=4"
   },
   "expYield": 38
  },
  {
   "id": "m290",
   "no": 275,
   "name": "ドウホウ",
   "types": [
    "fire",
    "steel"
   ],
   "rarity": 5,
   "legendary": false,
   "base": {
    "hp": 83,
    "atk": 87,
    "def": 103,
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
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_05",
    "steel_06",
    "steel_07",
    "normal_02",
    "normal_10",
    "normal_04",
    "fighting_06",
    "fighting_04",
    "psychic_08",
    "psychic_04",
    "fire_x14",
    "fire_x12",
    "fire_x17",
    "fire_x05",
    "fire_x02",
    "fire_x13",
    "fire_x01",
    "steel_x16",
    "steel_x13",
    "steel_x10",
    "steel_x17",
    "steel_x14",
    "ghost_x09",
    "ghost_x13"
   ],
   "desc": "たき火のそばに すむ。ひばなを ちらして なわばりを しめす。さびないように ていれを かかさない。",
   "sprite": {
    "seed": 532451178,
    "plan": "blob",
    "size": 2,
    "image": "img/mon/290.webp?v=4",
    "back": "img/mon/290_b.webp?v=4",
    "shiny": "img/mon/290_s.webp?v=4",
    "shinyBack": "img/mon/290_sb.webp?v=4"
   },
   "expYield": 37
  },
  {
   "id": "m291",
   "no": 276,
   "name": "ソルガレイア",
   "types": [
    "fire",
    "flying"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 107,
    "atk": 121,
    "def": 86,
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
    "flying_01",
    "flying_02",
    "flying_03",
    "flying_04",
    "flying_05",
    "flying_06",
    "flying_07",
    "normal_02",
    "normal_03",
    "normal_09",
    "psychic_05",
    "psychic_01",
    "electric_04",
    "electric_07",
    "fire_x05",
    "fire_x15",
    "fire_x10",
    "fire_x17",
    "fire_x14",
    "flying_x12",
    "flying_x10",
    "flying_x09",
    "flying_x05",
    "flying_x04",
    "flying_x15",
    "flying_x17",
    "bug_x05",
    "bug_x13"
   ],
   "desc": "いにしえより かたりつがれる しんわの ファイモン。たいおんは 400ど いじょう。",
   "sprite": {
    "seed": 2128467257,
    "plan": "blob",
    "size": 4,
    "image": "img/mon/291.webp?v=4",
    "back": "img/mon/291_b.webp?v=4",
    "shiny": "img/mon/291_s.webp?v=4",
    "shinyBack": "img/mon/291_sb.webp?v=4"
   },
   "expYield": 45
  },
  {
   "id": "m292",
   "no": 277,
   "name": "ルナヴェール",
   "types": [
    "ghost",
    "fairy"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 93,
    "atk": 134,
    "def": 95,
    "spd": 132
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
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_04",
    "fairy_05",
    "fairy_06",
    "fairy_07",
    "normal_09",
    "normal_05",
    "normal_03",
    "poison_02",
    "poison_03",
    "dragon_01",
    "dragon_05",
    "fire_06",
    "fire_03",
    "ghost_x11",
    "ghost_x05",
    "ghost_x13",
    "ghost_x04",
    "ghost_x07",
    "ghost_x06",
    "fairy_x04",
    "fairy_x11",
    "fairy_x10",
    "fairy_x17",
    "fairy_x06",
    "fairy_x16",
    "bug_x07",
    "bug_x08"
   ],
   "desc": "いにしえより かたりつがれる しんわの ファイモン。うしろに たっていても きづかない。",
   "sprite": {
    "seed": 2146471731,
    "plan": "floaty",
    "size": 4,
    "image": "img/mon/292.webp?v=4",
    "back": "img/mon/292_b.webp?v=4",
    "shiny": "img/mon/292_s.webp?v=4",
    "shinyBack": "img/mon/292_sb.webp?v=4"
   },
   "expYield": 45
  },
  {
   "id": "m293",
   "no": 278,
   "name": "カイオルディア",
   "types": [
    "water",
    "dragon"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 136,
    "atk": 107,
    "def": 126,
    "spd": 103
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
    "normal_08",
    "normal_03",
    "normal_05",
    "fighting_08",
    "fighting_04",
    "steel_01",
    "steel_03",
    "fire_06",
    "fire_08",
    "water_x08",
    "water_x15",
    "water_x17",
    "water_x07",
    "water_x13",
    "water_x02",
    "water_x16",
    "dragon_x06",
    "dragon_x17",
    "dragon_x07",
    "dragon_x02",
    "dragon_x10",
    "dragon_x13",
    "dragon_x03",
    "dragon_x04",
    "poison_x16",
    "poison_x09"
   ],
   "desc": "いにしえより かたりつがれる しんわの ファイモン。ひとばんで みずうみを ひとまわり およぐ。",
   "sprite": {
    "seed": 1143261558,
    "plan": "blob",
    "size": 4,
    "image": "img/mon/293.webp?v=4",
    "back": "img/mon/293_b.webp?v=4",
    "shiny": "img/mon/293_s.webp?v=4",
    "shinyBack": "img/mon/293_sb.webp?v=4"
   },
   "expYield": 47
  },
  {
   "id": "m294",
   "no": 279,
   "name": "ガイアグラン",
   "types": [
    "ground",
    "grass"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 123,
    "atk": 128,
    "def": 109,
    "spd": 102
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
    "normal_09",
    "normal_02",
    "steel_04",
    "steel_03",
    "fighting_02",
    "fighting_05",
    "ground_x07",
    "ground_x06",
    "ground_x17",
    "ground_x10",
    "ground_x16",
    "ground_x11",
    "ground_x05",
    "grass_x13",
    "grass_x08",
    "grass_x09",
    "grass_x05",
    "grass_x11",
    "grass_x10",
    "grass_x01",
    "ghost_x11",
    "ghost_x04"
   ],
   "desc": "いにしえより かたりつがれる しんわの ファイモン。すなを まきあげて てきを まどわす。",
   "sprite": {
    "seed": 85788102,
    "plan": "biped",
    "size": 4,
    "image": "img/mon/294.webp?v=4",
    "back": "img/mon/294_b.webp?v=4",
    "shiny": "img/mon/294_s.webp?v=4",
    "shinyBack": "img/mon/294_sb.webp?v=4"
   },
   "expYield": 46
  },
  {
   "id": "m295",
   "no": 280,
   "name": "テンライジン",
   "types": [
    "electric",
    "steel"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 88,
    "atk": 135,
    "def": 125,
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
    "normal_01",
    "normal_06",
    "normal_04",
    "bug_01",
    "bug_02",
    "fighting_08",
    "fighting_01",
    "electric_x10",
    "electric_x05",
    "electric_x03",
    "electric_x16",
    "electric_x07",
    "electric_x13",
    "electric_x04",
    "electric_x06",
    "steel_x13",
    "steel_x04",
    "steel_x01",
    "steel_x11",
    "steel_x05",
    "grass_x17",
    "grass_x13"
   ],
   "desc": "いにしえより かたりつがれる しんわの ファイモン。でんぱで なかまと はなしを する。",
   "sprite": {
    "seed": 1698483960,
    "plan": "blob",
    "size": 4,
    "image": "img/mon/295.webp?v=4",
    "back": "img/mon/295_b.webp?v=4",
    "shiny": "img/mon/295_s.webp?v=4",
    "shinyBack": "img/mon/295_sb.webp?v=4"
   },
   "expYield": 48
  },
  {
   "id": "m296",
   "no": 281,
   "name": "ヒョウセレネ",
   "types": [
    "ice",
    "psychic"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 122,
    "atk": 101,
    "def": 115,
    "spd": 132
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
    "normal_04",
    "water_04",
    "water_03",
    "ground_02",
    "ground_05",
    "ice_x04",
    "ice_x10",
    "ice_x05",
    "ice_x14",
    "ice_x12",
    "ice_x11",
    "ice_x06",
    "psychic_x12",
    "psychic_x05",
    "psychic_x17",
    "psychic_x15",
    "psychic_x03",
    "psychic_x13",
    "psychic_x01",
    "dark_x06",
    "dark_x02"
   ],
   "desc": "いにしえより かたりつがれる しんわの ファイモン。からだの けっしょうは とけない。",
   "sprite": {
    "seed": 84185918,
    "plan": "quad",
    "size": 4,
    "image": "img/mon/296.webp?v=4",
    "back": "img/mon/296_b.webp?v=4",
    "shiny": "img/mon/296_s.webp?v=4",
    "shinyBack": "img/mon/296_sb.webp?v=4"
   },
   "expYield": 47
  },
  {
   "id": "m297",
   "no": 282,
   "name": "ヨミノヴァ",
   "types": [
    "dark",
    "ghost"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 98,
    "atk": 119,
    "def": 106,
    "spd": 125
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
    "ghost_01",
    "ghost_02",
    "ghost_03",
    "ghost_04",
    "ghost_05",
    "ghost_06",
    "ghost_07",
    "ghost_08",
    "normal_09",
    "normal_06",
    "normal_01",
    "steel_07",
    "steel_02",
    "fire_03",
    "fire_06",
    "dark_x17",
    "dark_x06",
    "dark_x14",
    "dark_x04",
    "dark_x12",
    "dark_x02",
    "ghost_x07",
    "ghost_x15",
    "ghost_x04",
    "ghost_x17",
    "ghost_x09",
    "ghost_x13",
    "ghost_x03",
    "ghost_x10",
    "rock_x11",
    "rock_x17"
   ],
   "desc": "いにしえより かたりつがれる しんわの ファイモン。つきのない よるに かりを する。",
   "sprite": {
    "seed": 1439092862,
    "plan": "quad",
    "size": 4,
    "image": "img/mon/297.webp?v=4",
    "back": "img/mon/297_b.webp?v=4",
    "shiny": "img/mon/297_s.webp?v=4",
    "shinyBack": "img/mon/297_sb.webp?v=4"
   },
   "expYield": 45
  },
  {
   "id": "m298",
   "no": 283,
   "name": "セイリュディア",
   "types": [
    "dragon",
    "fairy"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 111,
    "atk": 130,
    "def": 121,
    "spd": 107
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
    "fairy_01",
    "fairy_02",
    "fairy_03",
    "fairy_04",
    "fairy_05",
    "fairy_06",
    "fairy_07",
    "normal_10",
    "normal_02",
    "normal_03",
    "rock_07",
    "rock_02",
    "dark_01",
    "dark_04",
    "fighting_02",
    "fighting_05",
    "dragon_x04",
    "dragon_x15",
    "dragon_x16",
    "dragon_x08",
    "dragon_x12",
    "fairy_x06",
    "fairy_x13",
    "fairy_x04",
    "fairy_x05",
    "fairy_x01",
    "fairy_x14",
    "fairy_x03",
    "fairy_x12",
    "psychic_x11",
    "psychic_x13"
   ],
   "desc": "いにしえより かたりつがれる しんわの ファイモン。くもを つきやぶって とぶ。",
   "sprite": {
    "seed": 1595634159,
    "plan": "quad",
    "size": 4,
    "image": "img/mon/298.webp?v=4",
    "back": "img/mon/298_b.webp?v=4",
    "shiny": "img/mon/298_s.webp?v=4",
    "shinyBack": "img/mon/298_sb.webp?v=4"
   },
   "expYield": 47
  },
  {
   "id": "m299",
   "no": 284,
   "name": "コンゴウザン",
   "types": [
    "rock",
    "fighting"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 93,
    "atk": 123,
    "def": 156,
    "spd": 94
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
    "fighting_01",
    "fighting_02",
    "fighting_03",
    "fighting_04",
    "fighting_05",
    "fighting_06",
    "fighting_07",
    "fighting_08",
    "normal_02",
    "normal_10",
    "normal_04",
    "ice_08",
    "ice_05",
    "rock_x02",
    "rock_x12",
    "rock_x10",
    "rock_x03",
    "rock_x17",
    "rock_x09",
    "rock_x06",
    "fighting_x10",
    "fighting_x01",
    "fighting_x09",
    "fighting_x02",
    "fighting_x05",
    "fighting_x03",
    "fighting_x04",
    "fighting_x12",
    "ice_x08",
    "ice_x13"
   ],
   "desc": "いにしえより かたりつがれる しんわの ファイモン。いわを たべて おおきくなる。",
   "sprite": {
    "seed": 1209124063,
    "plan": "biped",
    "size": 4,
    "image": "img/mon/299.webp?v=4",
    "back": "img/mon/299_b.webp?v=4",
    "shiny": "img/mon/299_s.webp?v=4",
    "shinyBack": "img/mon/299_sb.webp?v=4"
   },
   "expYield": 47
  },
  {
   "id": "m300",
   "no": 285,
   "name": "トキノアーク",
   "types": [
    "psychic",
    "steel"
   ],
   "rarity": 5,
   "legendary": true,
   "base": {
    "hp": 116,
    "atk": 124,
    "def": 93,
    "spd": 110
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
    "steel_01",
    "steel_02",
    "steel_03",
    "steel_04",
    "steel_05",
    "steel_06",
    "steel_07",
    "normal_04",
    "normal_10",
    "normal_03",
    "poison_01",
    "poison_06",
    "fairy_02",
    "fairy_06",
    "psychic_x09",
    "psychic_x16",
    "psychic_x15",
    "psychic_x06",
    "psychic_x04",
    "psychic_x02",
    "psychic_x03",
    "steel_x04",
    "steel_x09",
    "steel_x08",
    "steel_x05",
    "steel_x17",
    "steel_x01",
    "steel_x02",
    "steel_x10",
    "flying_x16",
    "flying_x17"
   ],
   "desc": "いにしえより かたりつがれる しんわの ファイモン。すこし さきの みらいが みえる。",
   "sprite": {
    "seed": 2002357192,
    "plan": "biped",
    "size": 4,
    "image": "img/mon/300.webp?v=4",
    "back": "img/mon/300_b.webp?v=4",
    "shiny": "img/mon/300_s.webp?v=4",
    "shinyBack": "img/mon/300_sb.webp?v=4"
   },
   "expYield": 44
  }
 ],
 "items": [
  {
   "id": "dice_basic",
   "name": "きのダイス",
   "cat": "dice",
   "price": 200,
   "desc": "のらのファイモンを捕まえるダイス。",
   "shop": true,
   "rarity": 1,
   "effect": {
    "mult": 1.0
   }
  },
  {
   "id": "dice_super",
   "name": "ガラスのダイス",
   "cat": "dice",
   "price": 600,
   "desc": "きのダイスより捕まえやすい銀色のダイス。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "mult": 1.5
   }
  },
  {
   "id": "dice_hyper",
   "name": "こはくのダイス",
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
   "name": "かみさまのダイス",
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
   "name": "このはダイス",
   "cat": "dice",
   "price": 500,
   "desc": "しんりょく・こんちゅう・てんくうぞくせいが とても捕まえやすい。",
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
   "name": "かいがらダイス",
   "cat": "dice",
   "price": 500,
   "desc": "すいりゅう・ひょうせつぞくせいが とても捕まえやすい。",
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
   "name": "つきよのダイス",
   "cat": "dice",
   "price": 500,
   "desc": "れいかい・やみ・ちょうのうが とても捕まえやすい。",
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
   "name": "かこうがんダイス",
   "cat": "dice",
   "price": 500,
   "desc": "がんせき・だいち・こうてつが とても捕まえやすい。",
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
   "name": "ようがんダイス",
   "cat": "dice",
   "price": 500,
   "desc": "かえん・いかずち・ぶとうが とても捕まえやすい。",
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
   "name": "にじいろダイス",
   "cat": "dice",
   "price": 500,
   "desc": "ふつう・ようせい・りゅう・どくそが とても捕まえやすい。",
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
   "name": "せんてダイス",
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
   "name": "とどめのダイス",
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
   "name": "すくすくダイス",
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
   "name": "ゆりかごダイス",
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
   "name": "めききダイス",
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
   "name": "ぐるぐるほうたい",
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
   "name": "ハーブこうやく",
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
   "name": "ごちそうシチュー",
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
   "name": "みんなのおにぎり",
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
   "name": "めざめのすず",
   "cat": "heal",
   "price": 700,
   "desc": "ダウンのファイモンをHP50%で復活させる。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "revive": 0.5
   }
  },
  {
   "id": "revive2",
   "name": "よみがえりのつぼみ",
   "cat": "heal",
   "price": 2000,
   "desc": "ダウンのファイモンをHP全快で復活させる。",
   "shop": false,
   "rarity": 4,
   "effect": {
    "revive": 1.0
   }
  },
  {
   "id": "antidote",
   "name": "どくけしキャンディ",
   "cat": "status",
   "price": 100,
   "desc": "ちゅうどく状態を治す。",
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
   "name": "ひんやりシート",
   "cat": "status",
   "price": 100,
   "desc": "ねっしょう状態を治す。",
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
   "name": "しびれほぐしオイル",
   "cat": "status",
   "price": 100,
   "desc": "しびれ状態を治す。",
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
   "name": "まんのうバーム",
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
   "name": "げきからチリ",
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
   "name": "かちかちせんべい",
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
   "name": "しゅんそくソーダ",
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
   "name": "フルコースべんとう",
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
   "id": "spray_atk",
   "name": "しょんぼりパウダー",
   "cat": "battle",
   "price": 400,
   "desc": "戦闘中、相手全員のこうげきを1段階下げる。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "foeStats": {
     "atk": -1
    }
   }
  },
  {
   "id": "spray_def",
   "name": "ぼろぼろサビこ",
   "cat": "battle",
   "price": 400,
   "desc": "戦闘中、相手全員のぼうぎょを1段階下げる。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "foeStats": {
     "def": -1
    }
   }
  },
  {
   "id": "spray_spd",
   "name": "どろんこスライム",
   "cat": "battle",
   "price": 400,
   "desc": "戦闘中、相手全員のすばやさを1段階下げる。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "foeStats": {
     "spd": -1
    }
   }
  },
  {
   "id": "dice_fix",
   "name": "ねらいうちダイス",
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
   "name": "やりなおしコイン",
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
   "name": "がんばりマフィン",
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
   "id": "dope_hp",
   "name": "くまのたまごやき",
   "cat": "special",
   "price": 2500,
   "desc": "ファイモン1体の たいりょくが ずっと 4 あがる",
   "shop": true,
   "rarity": 3,
   "effect": {
    "dope": {
     "hp": 4
    }
   }
  },
  {
   "id": "dope_atk",
   "name": "とらのきばせんべい",
   "cat": "special",
   "price": 2500,
   "desc": "ファイモン1体の こうげきが ずっと 2 あがる",
   "shop": true,
   "rarity": 3,
   "effect": {
    "dope": {
     "atk": 2
    }
   }
  },
  {
   "id": "dope_def",
   "name": "かめのこうらもち",
   "cat": "special",
   "price": 2500,
   "desc": "ファイモン1体の ぼうぎょが ずっと 2 あがる",
   "shop": true,
   "rarity": 3,
   "effect": {
    "dope": {
     "def": 2
    }
   }
  },
  {
   "id": "dope_spd",
   "name": "うさぎのはねまめ",
   "cat": "special",
   "price": 2500,
   "desc": "ファイモン1体の すばやさが ずっと 2 あがる",
   "shop": true,
   "rarity": 3,
   "effect": {
    "dope": {
     "spd": 2
    }
   }
  },
  {
   "id": "dope_all",
   "name": "せんにんのももまん",
   "cat": "special",
   "price": 9000,
   "desc": "ファイモン1体の すべての のうりょくが ずっと あがる",
   "shop": false,
   "rarity": 5,
   "effect": {
    "dope": {
     "hp": 4,
     "atk": 2,
     "def": 2,
     "spd": 2
    }
   }
  },
  {
   "id": "tm",
   "name": "ひらめきのまきもの",
   "cat": "special",
   "price": 700,
   "desc": "ファイモン1体が新しいアーツを覚えるチャンス。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "learnMove": true
   }
  },
  {
   "id": "erase",
   "name": "ミスとりのふで",
   "cat": "special",
   "price": 900,
   "desc": "アーツスロットの「ミス」を1つ消して新しいアーツにする。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "eraseMiss": true
   }
  },
  {
   "id": "h_atk",
   "name": "もうけんのうでわ",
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
   "name": "かめのこうらたて",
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
   "name": "はやぶさのはね",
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
   "name": "くまのけがわ",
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
   "name": "いやしのこけだま",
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
   "name": "いのちづなロープ",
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
   "name": "ちしきのめがね",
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
   "name": "まねきだるま",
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
   "name": "よつばのクローバー",
   "cat": "held",
   "price": 1000,
   "desc": "「ミス」が出たとき50%で別のアーツを出す。",
   "shop": true,
   "rarity": 3,
   "effect": {
    "missDodge": 0.5
   }
  },
  {
   "id": "h_crit",
   "name": "たかのめスコープ",
   "cat": "held",
   "price": 700,
   "desc": "クリティカルが出やすくなる。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "critUp": 2
   }
  },
  {
   "id": "h_power",
   "name": "あばれだいこ",
   "cat": "held",
   "price": 1400,
   "desc": "持たせると アーツの威力が1.2倍。ただし反動で毎ターン1/16ダメージ。",
   "shop": true,
   "rarity": 4,
   "effect": {
    "allPower": 1.2,
    "selfDmg": 0.0625
   }
  },
  {
   "id": "potion_mid",
   "name": "やくそうだんご",
   "cat": "heal",
   "price": 280,
   "desc": "HPを45%回復する。",
   "shop": true,
   "rarity": 1,
   "effect": {
    "pct": 0.45
   }
  },
  {
   "id": "potion_cure",
   "name": "いやしのハーブティー",
   "cat": "heal",
   "price": 1100,
   "desc": "HPを50%回復し、状態異常も治す。",
   "shop": true,
   "rarity": 3,
   "effect": {
    "pct": 0.5,
    "cure": [
     "poison",
     "burn",
     "paralyze",
     "sleep",
     "freeze"
    ]
   }
  },
  {
   "id": "potion_all2",
   "name": "おおなべシチュー",
   "cat": "heal",
   "price": 1800,
   "desc": "味方全員のHPを75%回復する。",
   "shop": true,
   "rarity": 3,
   "effect": {
    "pct": 0.75,
    "all": true
   }
  },
  {
   "id": "revive0",
   "name": "きつけぐさ",
   "cat": "heal",
   "price": 350,
   "desc": "ダウンしたファイモンをHP25%で復活させる。",
   "shop": true,
   "rarity": 1,
   "effect": {
    "revive": 0.25
   }
  },
  {
   "id": "wake",
   "name": "めざましどけい",
   "cat": "status",
   "price": 120,
   "desc": "すいみん状態を治す。",
   "shop": true,
   "rarity": 1,
   "effect": {
    "cure": [
     "sleep"
    ]
   }
  },
  {
   "id": "thaw",
   "name": "ぽかぽかカイロ",
   "cat": "status",
   "price": 120,
   "desc": "とうけつ状態を治す。",
   "shop": true,
   "rarity": 1,
   "effect": {
    "cure": [
     "freeze"
    ]
   }
  },
  {
   "id": "x_atkspd",
   "name": "とっしんジュース",
   "cat": "battle",
   "price": 700,
   "desc": "戦闘中、味方全員のこうげきとすばやさを1段階上げる。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "stats": {
     "atk": 1,
     "spd": 1
    }
   }
  },
  {
   "id": "x_defspd",
   "name": "ふわふわゼリー",
   "cat": "battle",
   "price": 700,
   "desc": "戦闘中、味方全員のぼうぎょとすばやさを1段階上げる。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "stats": {
     "def": 1,
     "spd": 1
    }
   }
  },
  {
   "id": "x_atk2",
   "name": "げきからスパイス",
   "cat": "battle",
   "price": 900,
   "desc": "戦闘中、味方全員のこうげきを2段階上げる。",
   "shop": true,
   "rarity": 3,
   "effect": {
    "stats": {
     "atk": 2
    }
   }
  },
  {
   "id": "spray_all",
   "name": "へろへろけむりだま",
   "cat": "battle",
   "price": 1300,
   "desc": "戦闘中、相手全員のこうげき・ぼうぎょ・すばやさを1段階下げる。",
   "shop": true,
   "rarity": 3,
   "effect": {
    "foeStats": {
     "atk": -1,
     "def": -1,
     "spd": -1
    }
   }
  },
  {
   "id": "trick_card",
   "name": "かけひきカード",
   "cat": "battle",
   "price": 1000,
   "desc": "戦闘中、味方全員のこうげきを1段階上げ、相手全員のぼうぎょを1段階下げる。",
   "shop": true,
   "rarity": 3,
   "effect": {
    "stats": {
     "atk": 1
    },
    "foeStats": {
     "def": -1
    }
   }
  },
  {
   "id": "dice_lucky",
   "name": "よつばダイス",
   "cat": "dice",
   "price": 350,
   "desc": "きのダイスより少し捕まえやすい、おてごろなダイス。",
   "shop": true,
   "rarity": 1,
   "effect": {
    "mult": 1.3
   }
  },
  {
   "id": "dice_sky",
   "name": "そらいろダイス",
   "cat": "dice",
   "price": 500,
   "desc": "てんくう・りゅう・ようせいが とても捕まえやすい。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "mult": 1.0,
    "types": [
     "flying",
     "dragon",
     "fairy"
    ],
    "typeMult": 3.0
   }
  },
  {
   "id": "dice_sun",
   "name": "おひさまダイス",
   "cat": "dice",
   "price": 1100,
   "desc": "捕まえたファイモンが全回復し、レベルも1上がる。",
   "shop": true,
   "rarity": 3,
   "effect": {
    "mult": 1.3,
    "heal": true,
    "levelUp": 1
   }
  },
  {
   "id": "candy3",
   "name": "ごちそうマフィン",
   "cat": "special",
   "price": 3200,
   "desc": "ファイモン1体のレベルを3上げる。",
   "shop": true,
   "rarity": 4,
   "effect": {
    "levelUp": 3
   }
  },
  {
   "id": "h_atkspd",
   "name": "かぜきりのはちまき",
   "cat": "held",
   "price": 900,
   "desc": "持たせると こうげきと すばやさが1.1倍。",
   "shop": true,
   "rarity": 3,
   "effect": {
    "statMult": {
     "atk": 1.1,
     "spd": 1.1
    }
   }
  },
  {
   "id": "h_defhp",
   "name": "どっしりよろい",
   "cat": "held",
   "price": 900,
   "desc": "持たせると ぼうぎょと たいりょくが1.1倍。",
   "shop": true,
   "rarity": 3,
   "effect": {
    "statMult": {
     "def": 1.1,
     "hp": 1.1
    }
   }
  },
  {
   "id": "h_lefto2",
   "name": "みずがめのつぼ",
   "cat": "held",
   "price": 1600,
   "desc": "毎ターンHPが1/10ずつ回復する。",
   "shop": true,
   "rarity": 4,
   "effect": {
    "turnHeal": 0.1
   }
  },
  {
   "id": "h_exp2",
   "name": "けんじゃのめがね",
   "cat": "held",
   "price": 1600,
   "desc": "持たせると もらえる経験値が1.5倍。",
   "shop": true,
   "rarity": 4,
   "effect": {
    "expMult": 1.5
   }
  },
  {
   "id": "h_miss2",
   "name": "まもりのすず",
   "cat": "held",
   "price": 600,
   "desc": "「ミス」が出たとき30%で別のアーツを出す。",
   "shop": true,
   "rarity": 2,
   "effect": {
    "missDodge": 0.3
   }
  },
  {
   "id": "h_power2",
   "name": "たたかいのたいこ",
   "cat": "held",
   "price": 1800,
   "desc": "持たせると アーツの威力が1.1倍（反動なし）。",
   "shop": true,
   "rarity": 4,
   "effect": {
    "allPower": 1.1
   }
  },
  {
   "id": "gem_normal",
   "name": "ふつうのおふだ",
   "cat": "held",
   "price": 500,
   "desc": "持たせると ふつうぞくせいのアーツの威力が1.25倍。",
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
   "name": "かえんのおふだ",
   "cat": "held",
   "price": 500,
   "desc": "持たせると かえんぞくせいのアーツの威力が1.25倍。",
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
   "name": "すいりゅうのおふだ",
   "cat": "held",
   "price": 500,
   "desc": "持たせると すいりゅうぞくせいのアーツの威力が1.25倍。",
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
   "name": "しんりょくのおふだ",
   "cat": "held",
   "price": 500,
   "desc": "持たせると しんりょくぞくせいのアーツの威力が1.25倍。",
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
   "name": "いかずちのおふだ",
   "cat": "held",
   "price": 500,
   "desc": "持たせると いかずちぞくせいのアーツの威力が1.25倍。",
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
   "name": "ひょうせつのおふだ",
   "cat": "held",
   "price": 500,
   "desc": "持たせると ひょうせつぞくせいのアーツの威力が1.25倍。",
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
   "name": "ぶとうのおふだ",
   "cat": "held",
   "price": 500,
   "desc": "持たせると ぶとうぞくせいのアーツの威力が1.25倍。",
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
   "name": "どくそのおふだ",
   "cat": "held",
   "price": 500,
   "desc": "持たせると どくそぞくせいのアーツの威力が1.25倍。",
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
   "name": "だいちのおふだ",
   "cat": "held",
   "price": 500,
   "desc": "持たせると だいちぞくせいのアーツの威力が1.25倍。",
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
   "name": "てんくうのおふだ",
   "cat": "held",
   "price": 500,
   "desc": "持たせると てんくうぞくせいのアーツの威力が1.25倍。",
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
   "name": "ちょうのうのおふだ",
   "cat": "held",
   "price": 500,
   "desc": "持たせると ちょうのうぞくせいのアーツの威力が1.25倍。",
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
   "name": "こんちゅうのおふだ",
   "cat": "held",
   "price": 500,
   "desc": "持たせると こんちゅうぞくせいのアーツの威力が1.25倍。",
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
   "name": "がんせきのおふだ",
   "cat": "held",
   "price": 500,
   "desc": "持たせると がんせきぞくせいのアーツの威力が1.25倍。",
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
   "name": "れいかいのおふだ",
   "cat": "held",
   "price": 500,
   "desc": "持たせると れいかいぞくせいのアーツの威力が1.25倍。",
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
   "name": "りゅうのおふだ",
   "cat": "held",
   "price": 500,
   "desc": "持たせると りゅうぞくせいのアーツの威力が1.25倍。",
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
   "name": "やみのおふだ",
   "cat": "held",
   "price": 500,
   "desc": "持たせると やみぞくせいのアーツの威力が1.25倍。",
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
   "name": "こうてつのおふだ",
   "cat": "held",
   "price": 500,
   "desc": "持たせると こうてつぞくせいのアーツの威力が1.25倍。",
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
   "name": "ようせいのおふだ",
   "cat": "held",
   "price": 500,
   "desc": "持たせると ようせいぞくせいのアーツの威力が1.25倍。",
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
   "name": "タイチ",
   "type": "normal",
   "gender": "m",
   "ability": {
    "name": "まんべんなく",
    "desc": "ふつうぞくせいのアーツの威力1.2倍。ショップの値段が20%やすくなる。",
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
    "seed": 1511832536,
    "image": "img/people/hero_normal_face.webp?v=4",
    "full": "img/people/hero_normal_full.webp?v=4",
    "back": "img/people/hero_normal_back.webp?v=4",
    "walk": "img/people/hero_normal_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/hero_normal_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "hero_fire",
   "name": "ホムラ",
   "type": "fire",
   "gender": "m",
   "ability": {
    "name": "ねっけつ",
    "desc": "かえんぞくせいのアーツの威力1.2倍。戦闘開始時、味方のこうげきが1段階上がる。",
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
    "seed": 1772023327,
    "image": "img/people/hero_fire_face.webp?v=4",
    "full": "img/people/hero_fire_full.webp?v=4",
    "back": "img/people/hero_fire_back.webp?v=4",
    "walk": "img/people/hero_fire_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/hero_fire_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "hero_water",
   "name": "ミナミ",
   "type": "water",
   "gender": "f",
   "ability": {
    "name": "みずみずしさ",
    "desc": "すいりゅうぞくせいのアーツの威力1.2倍。戦闘のあと味方のHPが15%回復する。",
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
    "seed": 1518483155,
    "image": "img/people/hero_water_face.webp?v=4",
    "full": "img/people/hero_water_full.webp?v=4",
    "back": "img/people/hero_water_back.webp?v=4",
    "walk": "img/people/hero_water_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/hero_water_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "hero_grass",
   "name": "ハル",
   "type": "grass",
   "gender": "f",
   "ability": {
    "name": "ひなたぼっこ",
    "desc": "しんりょくぞくせいのアーツの威力1.2倍。毎ターン終了時、味方のHPが5%回復する。",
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
    "seed": 156104451,
    "image": "img/people/hero_grass_face.webp?v=4",
    "full": "img/people/hero_grass_full.webp?v=4",
    "back": "img/people/hero_grass_back.webp?v=4",
    "walk": "img/people/hero_grass_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/hero_grass_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "hero_electric",
   "name": "ライガ",
   "type": "electric",
   "gender": "m",
   "ability": {
    "name": "すばしこさ",
    "desc": "いかずちぞくせいのアーツの威力1.2倍。戦闘開始時、味方のすばやさが1段階上がる。",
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
    "seed": 1098832738,
    "image": "img/people/hero_electric_face.webp?v=4",
    "full": "img/people/hero_electric_full.webp?v=4",
    "back": "img/people/hero_electric_back.webp?v=4",
    "walk": "img/people/hero_electric_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/hero_electric_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "hero_ice",
   "name": "シズク",
   "type": "ice",
   "gender": "f",
   "ability": {
    "name": "こごえるいき",
    "desc": "ひょうせつぞくせいのアーツの威力1.2倍。戦闘開始時、相手のすばやさが1段階下がる。",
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
    "seed": 1976449694,
    "image": "img/people/hero_ice_face.webp?v=4",
    "full": "img/people/hero_ice_full.webp?v=4",
    "back": "img/people/hero_ice_back.webp?v=4",
    "walk": "img/people/hero_ice_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/hero_ice_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "hero_fighting",
   "name": "リン",
   "type": "fighting",
   "gender": "f",
   "ability": {
    "name": "めききのけん",
    "desc": "ぶとうぞくせいのアーツの威力1.2倍。味方のアーツがクリティカルが出やすい。",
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
    "seed": 1377928032,
    "image": "img/people/hero_fighting_face.webp?v=4",
    "full": "img/people/hero_fighting_full.webp?v=4",
    "back": "img/people/hero_fighting_back.webp?v=4",
    "walk": "img/people/hero_fighting_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/hero_fighting_foe.webp?v=4",
    "foeFlip": true
   }
  },
  {
   "id": "hero_poison",
   "name": "シオン",
   "type": "poison",
   "gender": "f",
   "ability": {
    "name": "どくばりのゆび",
    "desc": "どくそぞくせいのアーツの威力1.2倍。味方の攻撃が12%で相手をちゅうどくにする。",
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
    "seed": 1030339972,
    "image": "img/people/hero_poison_face.webp?v=4",
    "full": "img/people/hero_poison_full.webp?v=4",
    "back": "img/people/hero_poison_back.webp?v=4",
    "walk": "img/people/hero_poison_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/hero_poison_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "hero_ground",
   "name": "ダイチ",
   "type": "ground",
   "gender": "m",
   "ability": {
    "name": "だいちのまもり",
    "desc": "だいちぞくせいのアーツの威力1.2倍。戦闘開始時、味方のぼうぎょが1段階上がる。",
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
    "seed": 695119593,
    "image": "img/people/hero_ground_face.webp?v=4",
    "full": "img/people/hero_ground_full.webp?v=4",
    "back": "img/people/hero_ground_back.webp?v=4",
    "walk": "img/people/hero_ground_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/hero_ground_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "hero_flying",
   "name": "ソラト",
   "type": "flying",
   "gender": "m",
   "ability": {
    "name": "かざよみ",
    "desc": "てんくうぞくせいのアーツの威力1.2倍。1回の戦闘で1度、サイコロを振り直せる。",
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
    "seed": 552891049,
    "image": "img/people/hero_flying_face.webp?v=4",
    "full": "img/people/hero_flying_full.webp?v=4",
    "back": "img/people/hero_flying_back.webp?v=4",
    "walk": "img/people/hero_flying_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/hero_flying_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "hero_psychic",
   "name": "ミコ",
   "type": "psychic",
   "gender": "f",
   "ability": {
    "name": "よちむ",
    "desc": "ちょうのうぞくせいのアーツの威力1.2倍。1回の戦闘で1度、サイコロの目を自由に選べる。",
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
    "seed": 606543427,
    "image": "img/people/hero_psychic_face.webp?v=4",
    "full": "img/people/hero_psychic_full.webp?v=4",
    "back": "img/people/hero_psychic_back.webp?v=4",
    "walk": "img/people/hero_psychic_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/hero_psychic_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "hero_bug",
   "name": "コハル",
   "type": "bug",
   "gender": "f",
   "ability": {
    "name": "むしとりめいじん",
    "desc": "こんちゅうぞくせいのアーツの威力1.2倍。ファイモンを捕まえやすい(1.35倍)。",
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
    "seed": 838357797,
    "image": "img/people/hero_bug_face.webp?v=4",
    "full": "img/people/hero_bug_full.webp?v=4",
    "back": "img/people/hero_bug_back.webp?v=4",
    "walk": "img/people/hero_bug_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/hero_bug_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "hero_rock",
   "name": "ガンテツ",
   "type": "rock",
   "gender": "m",
   "ability": {
    "name": "いわはだ",
    "desc": "がんせきぞくせいのアーツの威力1.2倍。味方の受けるダメージが12%へる。",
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
    "seed": 375446169,
    "image": "img/people/hero_rock_face.webp?v=4",
    "full": "img/people/hero_rock_full.webp?v=4",
    "back": "img/people/hero_rock_back.webp?v=4",
    "walk": "img/people/hero_rock_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/hero_rock_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "hero_ghost",
   "name": "レイ",
   "type": "ghost",
   "gender": "m",
   "ability": {
    "name": "しぶといたましい",
    "desc": "れいかいぞくせいのアーツの威力1.2倍。味方が倒れるダメージを受けても30%でHP1で耐える。",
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
    "seed": 1295271669,
    "image": "img/people/hero_ghost_face.webp?v=4",
    "full": "img/people/hero_ghost_full.webp?v=4",
    "back": "img/people/hero_ghost_back.webp?v=4",
    "walk": "img/people/hero_ghost_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/hero_ghost_foe.webp?v=4",
    "foeFlip": true
   }
  },
  {
   "id": "hero_dragon",
   "name": "リュウジ",
   "type": "dragon",
   "gender": "m",
   "ability": {
    "name": "りゅうのちすじ",
    "desc": "りゅうぞくせいのアーツの威力1.2倍。もらえる経験値が1.2倍。",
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
    "seed": 998613879,
    "image": "img/people/hero_dragon_face.webp?v=4",
    "full": "img/people/hero_dragon_full.webp?v=4",
    "back": "img/people/hero_dragon_back.webp?v=4",
    "walk": "img/people/hero_dragon_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/hero_dragon_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "hero_dark",
   "name": "クロウ",
   "type": "dark",
   "gender": "m",
   "ability": {
    "name": "ぬけめなさ",
    "desc": "やみぞくせいのアーツの威力1.2倍。もらえるお金が1.35倍。",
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
    "seed": 1744658658,
    "image": "img/people/hero_dark_face.webp?v=4",
    "full": "img/people/hero_dark_full.webp?v=4",
    "back": "img/people/hero_dark_back.webp?v=4",
    "walk": "img/people/hero_dark_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/hero_dark_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "hero_steel",
   "name": "テツヤ",
   "type": "steel",
   "gender": "m",
   "ability": {
    "name": "てつのかべ",
    "desc": "こうてつぞくせいのアーツの威力1.2倍。味方は ちゅうどく・ねっしょう にならない。",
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
    "seed": 1583186797,
    "image": "img/people/hero_steel_face.webp?v=4",
    "full": "img/people/hero_steel_full.webp?v=4",
    "back": "img/people/hero_steel_back.webp?v=4",
    "walk": "img/people/hero_steel_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/hero_steel_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "hero_fairy",
   "name": "ユメ",
   "type": "fairy",
   "gender": "f",
   "ability": {
    "name": "いやしのこころ",
    "desc": "ようせいぞくせいのアーツの威力1.2倍。回復アイテムの効果が1.5倍。",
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
    "seed": 166372557,
    "image": "img/people/hero_fairy_face.webp?v=4",
    "full": "img/people/hero_fairy_full.webp?v=4",
    "back": "img/people/hero_fairy_back.webp?v=4",
    "walk": "img/people/hero_fairy_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/hero_fairy_foe.webp?v=4",
    "foeFlip": false
   }
  }
 ],
 "gymLeaders": [
  {
   "id": "gym_normal",
   "name": "ツネオ",
   "title": "ふつうアリーナマスター",
   "type": "normal",
   "gender": "m",
   "ability": {
    "name": "ぜんりょく",
    "desc": "ふつうアーツの威力1.15倍。味方のアーツの威力が1.1倍。",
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
    "m283",
    "m256",
    "m072"
   ],
   "intro": "ふつうが いちばん つよいって ことを おしえてあげよう！",
   "lose": "まいった！ きみの ふつうは とくべつだったね。",
   "portrait": {
    "seed": 165614839,
    "image": "img/people/gym_normal_face.webp?v=4",
    "full": "img/people/gym_normal_full.webp?v=4",
    "back": "img/people/gym_normal_back.webp?v=4",
    "walk": "img/people/gym_normal_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gym_normal_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gym_fire",
   "name": "カグラ",
   "title": "かえんアリーナマスター",
   "type": "fire",
   "gender": "f",
   "ability": {
    "name": "もえあがる",
    "desc": "かえんアーツの威力1.15倍。戦闘開始時、こうげき+1。",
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
    "m223",
    "m073",
    "m290"
   ],
   "intro": "あたしの ほのおで まるこげに してあげる！",
   "lose": "あっつい バトルだったわ… みとめてあげる！",
   "portrait": {
    "seed": 826080017,
    "image": "img/people/gym_fire_face.webp?v=4",
    "full": "img/people/gym_fire_full.webp?v=4",
    "back": "img/people/gym_fire_back.webp?v=4",
    "walk": "img/people/gym_fire_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gym_fire_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gym_water",
   "name": "カイト",
   "title": "すいりゅうアリーナマスター",
   "type": "water",
   "gender": "m",
   "ability": {
    "name": "みずのころも",
    "desc": "すいりゅうアーツの威力1.15倍。毎ターンHPが4%回復。",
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
    "m211",
    "m020",
    "m158"
   ],
   "intro": "おおなみの ような パワーを みせてやるぜ！",
   "lose": "なみに のまれたのは おれの ほうだったか！",
   "portrait": {
    "seed": 56634838,
    "image": "img/people/gym_water_face.webp?v=4",
    "full": "img/people/gym_water_full.webp?v=4",
    "back": "img/people/gym_water_back.webp?v=4",
    "walk": "img/people/gym_water_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gym_water_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gym_grass",
   "name": "モリエ",
   "title": "しんりょくアリーナマスター",
   "type": "grass",
   "gender": "f",
   "ability": {
    "name": "もりのめぐみ",
    "desc": "しんりょくアーツの威力1.15倍。毎ターンHPが5%回復。",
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
    "m232",
    "m003",
    "m198"
   ],
   "intro": "もりの ちからを あなどらないでね。",
   "lose": "うふふ… わかい めが よく そだっているわ。",
   "portrait": {
    "seed": 755743297,
    "image": "img/people/gym_grass_face.webp?v=4",
    "full": "img/people/gym_grass_full.webp?v=4",
    "back": "img/people/gym_grass_back.webp?v=4",
    "walk": "img/people/gym_grass_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gym_grass_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gym_electric",
   "name": "ビリコ",
   "title": "いかずちアリーナマスター",
   "type": "electric",
   "gender": "f",
   "ability": {
    "name": "いなずまのあし",
    "desc": "いかずちアーツの威力1.15倍。つねに先攻をとる。",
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
    "m022",
    "m280",
    "m040"
   ],
   "intro": "シビれる バトルに しようぜ！",
   "lose": "くぅ〜っ！ さいこうに シビれた！",
   "portrait": {
    "seed": 1533199756,
    "image": "img/people/gym_electric_face.webp?v=4",
    "full": "img/people/gym_electric_full.webp?v=4",
    "back": "img/people/gym_electric_back.webp?v=4",
    "walk": "img/people/gym_electric_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gym_electric_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gym_ice",
   "name": "ヒョウガ",
   "title": "ひょうせつアリーナマスター",
   "type": "ice",
   "gender": "m",
   "ability": {
    "name": "ひょうけつ",
    "desc": "ひょうせつアーツの威力1.15倍。相手のすばやさ-1で開始。",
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
    "m196",
    "m041",
    "m250"
   ],
   "intro": "こおりの ように つめたく いかせてもらう。",
   "lose": "わたしの こころまで とかされるとは…",
   "portrait": {
    "seed": 558968022,
    "image": "img/people/gym_ice_face.webp?v=4",
    "full": "img/people/gym_ice_full.webp?v=4",
    "back": "img/people/gym_ice_back.webp?v=4",
    "walk": "img/people/gym_ice_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gym_ice_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gym_fighting",
   "name": "タケミ",
   "title": "ぶとうアリーナマスター",
   "type": "fighting",
   "gender": "f",
   "ability": {
    "name": "めききのけん",
    "desc": "ぶとうアーツの威力1.15倍。クリティカルが出やすい。",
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
    "m024",
    "m006",
    "m168"
   ],
   "intro": "おす！ ちからと ちからの ぶつかりあいだ！",
   "lose": "おす… きみの きあい、ほんものだ！",
   "portrait": {
    "seed": 24383123,
    "image": "img/people/gym_fighting_face.webp?v=4",
    "full": "img/people/gym_fighting_full.webp?v=4",
    "back": "img/people/gym_fighting_back.webp?v=4",
    "walk": "img/people/gym_fighting_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gym_fighting_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gym_poison",
   "name": "シドウ",
   "title": "どくそアリーナマスター",
   "type": "poison",
   "gender": "m",
   "ability": {
    "name": "どくばりのゆび",
    "desc": "どくそアーツの威力1.15倍。攻撃が15%で相手をちゅうどくにする。",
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
    "m007",
    "m229",
    "m170"
   ],
   "intro": "じわじわと くるしめて さしあげましょう。",
   "lose": "どくが まわったのは わたしの ほうでしたか…",
   "portrait": {
    "seed": 2093181995,
    "image": "img/people/gym_poison_face.webp?v=4",
    "full": "img/people/gym_poison_full.webp?v=4",
    "back": "img/people/gym_poison_back.webp?v=4",
    "walk": "img/people/gym_poison_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gym_poison_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gym_ground",
   "name": "サバナ",
   "title": "だいちアリーナマスター",
   "type": "ground",
   "gender": "f",
   "ability": {
    "name": "だいちのまもり",
    "desc": "だいちアーツの威力1.15倍。ぼうぎょ+1で開始。",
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
    "m232",
    "m200",
    "m286"
   ],
   "intro": "だいちの ように どっしりと うけとめてやる！",
   "lose": "じひびきが するほどの つよさだ！",
   "portrait": {
    "seed": 1507971296,
    "image": "img/people/gym_ground_face.webp?v=4",
    "full": "img/people/gym_ground_full.webp?v=4",
    "back": "img/people/gym_ground_back.webp?v=4",
    "walk": "img/people/gym_ground_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gym_ground_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gym_flying",
   "name": "ツバサ",
   "title": "てんくうアリーナマスター",
   "type": "flying",
   "gender": "m",
   "ability": {
    "name": "せなかのかぜ",
    "desc": "てんくうアーツの威力1.15倍。すばやさ+1で開始。",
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
    "m262",
    "m063",
    "m223"
   ],
   "intro": "おおぞらの したで いざ しょうぶ！",
   "lose": "きみは もっと たかく とべる！",
   "portrait": {
    "seed": 328266010,
    "image": "img/people/gym_flying_face.webp?v=4",
    "full": "img/people/gym_flying_full.webp?v=4",
    "back": "img/people/gym_flying_back.webp?v=4",
    "walk": "img/people/gym_flying_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gym_flying_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gym_psychic",
   "name": "サヨ",
   "title": "ちょうのうアリーナマスター",
   "type": "psychic",
   "gender": "f",
   "ability": {
    "name": "いあつかん",
    "desc": "ちょうのうアーツの威力1.15倍。相手のこうげき-1で開始。",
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
    "m281",
    "m265",
    "m064"
   ],
   "intro": "あなたの まけは もう みえているわ。",
   "lose": "みらいが… かわった…？",
   "portrait": {
    "seed": 1286443163,
    "image": "img/people/gym_psychic_face.webp?v=4",
    "full": "img/people/gym_psychic_full.webp?v=4",
    "back": "img/people/gym_psychic_back.webp?v=4",
    "walk": "img/people/gym_psychic_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gym_psychic_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gym_bug",
   "name": "ハチロウ",
   "title": "こんちゅうアリーナマスター",
   "type": "bug",
   "gender": "m",
   "ability": {
    "name": "むれのちから",
    "desc": "こんちゅうアーツの威力1.15倍。「ミス」が出ても50%で別のアーツを出す。",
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
    "m029",
    "m178",
    "m205"
   ],
   "intro": "むしは ちいさいけど すごいんだぞ！",
   "lose": "むしの ように ねばりづよいね、きみ！",
   "portrait": {
    "seed": 1869646479,
    "image": "img/people/gym_bug_face.webp?v=4",
    "full": "img/people/gym_bug_full.webp?v=4",
    "back": "img/people/gym_bug_back.webp?v=4",
    "walk": "img/people/gym_bug_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gym_bug_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gym_rock",
   "name": "イワオ",
   "title": "がんせきアリーナマスター",
   "type": "rock",
   "gender": "m",
   "ability": {
    "name": "いわはだ",
    "desc": "がんせきアーツの威力1.15倍。受けるダメージが15%へる。",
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
    "m030",
    "m217",
    "m244"
   ],
   "intro": "おれの いわの かべは くずせんぞ！",
   "lose": "がははっ！ いわを くだくとはな！",
   "portrait": {
    "seed": 933237043,
    "image": "img/people/gym_rock_face.webp?v=4",
    "full": "img/people/gym_rock_full.webp?v=4",
    "back": "img/people/gym_rock_back.webp?v=4",
    "walk": "img/people/gym_rock_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gym_rock_foe.webp?v=4",
    "foeFlip": true
   }
  },
  {
   "id": "gym_ghost",
   "name": "ユウレン",
   "title": "れいかいアリーナマスター",
   "type": "ghost",
   "gender": "m",
   "ability": {
    "name": "しぶといたましい",
    "desc": "れいかいアーツの威力1.15倍。倒れるダメージを30%でHP1で耐える。",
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
    "m180",
    "m198",
    "m013"
   ],
   "intro": "ふふふ… いっしょに あそびましょう…",
   "lose": "おや… つれていかれるのは わたしの ほうですか…",
   "portrait": {
    "seed": 1125608327,
    "image": "img/people/gym_ghost_face.webp?v=4",
    "full": "img/people/gym_ghost_full.webp?v=4",
    "back": "img/people/gym_ghost_back.webp?v=4",
    "walk": "img/people/gym_ghost_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gym_ghost_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gym_dragon",
   "name": "リンカ",
   "title": "りゅうアリーナマスター",
   "type": "dragon",
   "gender": "f",
   "ability": {
    "name": "りゅうのいげん",
    "desc": "りゅうアーツの威力1.15倍。アーツの威力が1.1倍。",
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
    "m238",
    "m100",
    "m068"
   ],
   "intro": "りゅうの いかりに ふれる かくごは ある？",
   "lose": "りゅうが あなたを みとめたようね。",
   "portrait": {
    "seed": 929706605,
    "image": "img/people/gym_dragon_face.webp?v=4",
    "full": "img/people/gym_dragon_full.webp?v=4",
    "back": "img/people/gym_dragon_back.webp?v=4",
    "walk": "img/people/gym_dragon_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gym_dragon_foe.webp?v=4",
    "foeFlip": true
   }
  },
  {
   "id": "gym_dark",
   "name": "ジャッカル",
   "title": "やみアリーナマスター",
   "type": "dark",
   "gender": "m",
   "ability": {
    "name": "ぬきあしのこころえ",
    "desc": "やみアーツの威力1.15倍。クリティカルが出やすい。",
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
    "m202",
    "m033",
    "m184"
   ],
   "intro": "ルールなんて しったこっちゃ ねえ！",
   "lose": "ちっ… やるじゃねえか。",
   "portrait": {
    "seed": 1166764677,
    "image": "img/people/gym_dark_face.webp?v=4",
    "full": "img/people/gym_dark_full.webp?v=4",
    "back": "img/people/gym_dark_back.webp?v=4",
    "walk": "img/people/gym_dark_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gym_dark_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gym_steel",
   "name": "カナエ",
   "title": "こうてつアリーナマスター",
   "type": "steel",
   "gender": "f",
   "ability": {
    "name": "こうてつのからだ",
    "desc": "こうてつアーツの威力1.15倍。状態異常にならず、受けるダメージ10%減。",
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
    "m211",
    "m274",
    "m186"
   ],
   "intro": "はがねの いしで うけとめるわ。",
   "lose": "わたしの よろいに ひびが はいるなんて…",
   "portrait": {
    "seed": 962256094,
    "image": "img/people/gym_steel_face.webp?v=4",
    "full": "img/people/gym_steel_full.webp?v=4",
    "back": "img/people/gym_steel_back.webp?v=4",
    "walk": "img/people/gym_steel_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gym_steel_foe.webp?v=4",
    "foeFlip": true
   }
  },
  {
   "id": "gym_fairy",
   "name": "ミルキー",
   "title": "ようせいアリーナマスター",
   "type": "fairy",
   "gender": "f",
   "ability": {
    "name": "うっとりオーラ",
    "desc": "ようせいアーツの威力1.15倍。相手のこうげき-1で開始。",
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
    "m017",
    "m289",
    "m253"
   ],
   "intro": "かわいさも つよさの うちよ♪",
   "lose": "まけちゃった… でも たのしかった♪",
   "portrait": {
    "seed": 1533013107,
    "image": "img/people/gym_fairy_face.webp?v=4",
    "full": "img/people/gym_fairy_full.webp?v=4",
    "back": "img/people/gym_fairy_back.webp?v=4",
    "walk": "img/people/gym_fairy_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gym_fairy_foe.webp?v=4",
    "foeFlip": false
   }
  }
 ],
 "eliteFour": [
  {
   "id": "elite_normal",
   "name": "ゲンスイ",
   "title": "よつぼし（ふつう）",
   "type": "normal",
   "gender": "m",
   "ability": {
    "name": "ぜんりょく",
    "desc": "ふつうアーツの威力1.2倍。味方のアーツの威力が1.1倍。「ミス」が出ても30%で別のアーツ。",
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
    "m045",
    "m063",
    "m036"
   ],
   "intro": "ようこそ よつぼしの まへ。ふつうぞくせいの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 92014494,
    "image": "img/people/elite_normal_face.webp?v=4",
    "full": "img/people/elite_normal_full.webp?v=4",
    "back": "img/people/elite_normal_back.webp?v=4",
    "walk": "img/people/elite_normal_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/elite_normal_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "elite_fire",
   "name": "エンジュ",
   "title": "よつぼし（かえん）",
   "type": "fire",
   "gender": "f",
   "ability": {
    "name": "もえあがる",
    "desc": "かえんアーツの威力1.2倍。戦闘開始時、こうげき+1。「ミス」が出ても30%で別のアーツ。",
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
    "m238",
    "m265",
    "m280"
   ],
   "intro": "ようこそ よつぼしの まへ。かえんぞくせいの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 1791559186,
    "image": "img/people/elite_fire_face.webp?v=4",
    "full": "img/people/elite_fire_full.webp?v=4",
    "back": "img/people/elite_fire_back.webp?v=4",
    "walk": "img/people/elite_fire_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/elite_fire_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "elite_water",
   "name": "カイエン",
   "title": "よつぼし（すいりゅう）",
   "type": "water",
   "gender": "m",
   "ability": {
    "name": "みずのころも",
    "desc": "すいりゅうアーツの威力1.2倍。毎ターンHPが4%回復。「ミス」が出ても30%で別のアーツ。",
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
    "m041",
    "m092",
    "m074"
   ],
   "intro": "ようこそ よつぼしの まへ。すいりゅうぞくせいの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 1108447689,
    "image": "img/people/elite_water_face.webp?v=4",
    "full": "img/people/elite_water_full.webp?v=4",
    "back": "img/people/elite_water_back.webp?v=4",
    "walk": "img/people/elite_water_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/elite_water_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "elite_grass",
   "name": "コノハ",
   "title": "よつぼし（しんりょく）",
   "type": "grass",
   "gender": "f",
   "ability": {
    "name": "もりのめぐみ",
    "desc": "しんりょくアーツの威力1.2倍。毎ターンHPが5%回復。「ミス」が出ても30%で別のアーツ。",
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
    "m283",
    "m017",
    "m268"
   ],
   "intro": "ようこそ よつぼしの まへ。しんりょくぞくせいの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 866162685,
    "image": "img/people/elite_grass_face.webp?v=4",
    "full": "img/people/elite_grass_full.webp?v=4",
    "back": "img/people/elite_grass_back.webp?v=4",
    "walk": "img/people/elite_grass_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/elite_grass_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "elite_electric",
   "name": "ボルタ",
   "title": "よつぼし（いかずち）",
   "type": "electric",
   "gender": "f",
   "ability": {
    "name": "いなずまのあし",
    "desc": "いかずちアーツの威力1.2倍。つねに先攻をとる。「ミス」が出ても30%で別のアーツ。",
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
    "m022",
    "m217",
    "m058"
   ],
   "intro": "ようこそ よつぼしの まへ。いかずちぞくせいの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 1016321651,
    "image": "img/people/elite_electric_face.webp?v=4",
    "full": "img/people/elite_electric_full.webp?v=4",
    "back": "img/people/elite_electric_back.webp?v=4",
    "walk": "img/people/elite_electric_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/elite_electric_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "elite_ice",
   "name": "ヒョウマ",
   "title": "よつぼし（ひょうせつ）",
   "type": "ice",
   "gender": "m",
   "ability": {
    "name": "ひょうけつ",
    "desc": "ひょうせつアーツの威力1.2倍。相手のすばやさ-1で開始。「ミス」が出ても30%で別のアーツ。",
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
    "m046",
    "m196",
    "m220"
   ],
   "intro": "ようこそ よつぼしの まへ。ひょうせつぞくせいの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 2024337444,
    "image": "img/people/elite_ice_face.webp?v=4",
    "full": "img/people/elite_ice_full.webp?v=4",
    "back": "img/people/elite_ice_back.webp?v=4",
    "walk": "img/people/elite_ice_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/elite_ice_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "elite_fighting",
   "name": "ゴウカ",
   "title": "よつぼし（ぶとう）",
   "type": "fighting",
   "gender": "f",
   "ability": {
    "name": "めききのけん",
    "desc": "ぶとうアーツの威力1.2倍。クリティカルが出やすい。「ミス」が出ても30%で別のアーツ。",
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
    "m069",
    "m168",
    "m051"
   ],
   "intro": "ようこそ よつぼしの まへ。ぶとうぞくせいの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 1544992212,
    "image": "img/people/elite_fighting_face.webp?v=4",
    "full": "img/people/elite_fighting_full.webp?v=4",
    "back": "img/people/elite_fighting_back.webp?v=4",
    "walk": "img/people/elite_fighting_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/elite_fighting_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "elite_poison",
   "name": "ベノム",
   "title": "よつぼし（どくそ）",
   "type": "poison",
   "gender": "m",
   "ability": {
    "name": "どくばりのゆび",
    "desc": "どくそアーツの威力1.2倍。攻撃が15%で相手をちゅうどくにする。「ミス」が出ても30%で別のアーツ。",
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
    "m202",
    "m097",
    "m247"
   ],
   "intro": "ようこそ よつぼしの まへ。どくそぞくせいの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 710776496,
    "image": "img/people/elite_poison_face.webp?v=4",
    "full": "img/people/elite_poison_full.webp?v=4",
    "back": "img/people/elite_poison_back.webp?v=4",
    "walk": "img/people/elite_poison_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/elite_poison_foe.webp?v=4",
    "foeFlip": true
   }
  },
  {
   "id": "elite_ground",
   "name": "ドルカ",
   "title": "よつぼし（だいち）",
   "type": "ground",
   "gender": "f",
   "ability": {
    "name": "だいちのまもり",
    "desc": "だいちアーツの威力1.2倍。ぼうぎょ+1で開始。「ミス」が出ても30%で別のアーツ。",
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
    "m280",
    "m182",
    "m014"
   ],
   "intro": "ようこそ よつぼしの まへ。だいちぞくせいの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 342069987,
    "image": "img/people/elite_ground_face.webp?v=4",
    "full": "img/people/elite_ground_full.webp?v=4",
    "back": "img/people/elite_ground_back.webp?v=4",
    "walk": "img/people/elite_ground_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/elite_ground_foe.webp?v=4",
    "foeFlip": true
   }
  },
  {
   "id": "elite_flying",
   "name": "ハヤテ",
   "title": "よつぼし（てんくう）",
   "type": "flying",
   "gender": "m",
   "ability": {
    "name": "せなかのかぜ",
    "desc": "てんくうアーツの威力1.2倍。すばやさ+1で開始。「ミス」が出ても30%で別のアーツ。",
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
    "m262",
    "m223",
    "m069"
   ],
   "intro": "ようこそ よつぼしの まへ。てんくうぞくせいの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 242404566,
    "image": "img/people/elite_flying_face.webp?v=4",
    "full": "img/people/elite_flying_full.webp?v=4",
    "back": "img/people/elite_flying_back.webp?v=4",
    "walk": "img/people/elite_flying_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/elite_flying_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "elite_psychic",
   "name": "カゲロウ",
   "title": "よつぼし（ちょうのう）",
   "type": "psychic",
   "gender": "f",
   "ability": {
    "name": "いあつかん",
    "desc": "ちょうのうアーツの威力1.2倍。相手のこうげき-1で開始。「ミス」が出ても30%で別のアーツ。",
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
    "m035",
    "m265",
    "m064"
   ],
   "intro": "ようこそ よつぼしの まへ。ちょうのうぞくせいの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 749603367,
    "image": "img/people/elite_psychic_face.webp?v=4",
    "full": "img/people/elite_psychic_full.webp?v=4",
    "back": "img/people/elite_psychic_back.webp?v=4",
    "walk": "img/people/elite_psychic_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/elite_psychic_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "elite_bug",
   "name": "カブト",
   "title": "よつぼし（こんちゅう）",
   "type": "bug",
   "gender": "m",
   "ability": {
    "name": "むれのちから",
    "desc": "こんちゅうアーツの威力1.2倍。「ミス」が出ても50%で別のアーツを出す。「ミス」が出ても30%で別のアーツ。",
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
    "m208",
    "m170",
    "m259"
   ],
   "intro": "ようこそ よつぼしの まへ。こんちゅうぞくせいの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 161221299,
    "image": "img/people/elite_bug_face.webp?v=4",
    "full": "img/people/elite_bug_full.webp?v=4",
    "back": "img/people/elite_bug_back.webp?v=4",
    "walk": "img/people/elite_bug_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/elite_bug_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "elite_rock",
   "name": "ゲンブ",
   "title": "よつぼし（がんせき）",
   "type": "rock",
   "gender": "m",
   "ability": {
    "name": "いわはだ",
    "desc": "がんせきアーツの威力1.2倍。受けるダメージが15%へる。「ミス」が出ても30%で別のアーツ。",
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
    "m244",
    "m098",
    "m271"
   ],
   "intro": "ようこそ よつぼしの まへ。がんせきぞくせいの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 7329876,
    "image": "img/people/elite_rock_face.webp?v=4",
    "full": "img/people/elite_rock_full.webp?v=4",
    "back": "img/people/elite_rock_back.webp?v=4",
    "walk": "img/people/elite_rock_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/elite_rock_foe.webp?v=4",
    "foeFlip": true
   }
  },
  {
   "id": "elite_ghost",
   "name": "ヨミジ",
   "title": "よつぼし（れいかい）",
   "type": "ghost",
   "gender": "m",
   "ability": {
    "name": "しぶといたましい",
    "desc": "れいかいアーツの威力1.2倍。倒れるダメージを30%でHP1で耐える。「ミス」が出ても30%で別のアーツ。",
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
    "m202",
    "m031",
    "m287"
   ],
   "intro": "ようこそ よつぼしの まへ。れいかいぞくせいの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 965025317,
    "image": "img/people/elite_ghost_face.webp?v=4",
    "full": "img/people/elite_ghost_full.webp?v=4",
    "back": "img/people/elite_ghost_back.webp?v=4",
    "walk": "img/people/elite_ghost_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/elite_ghost_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "elite_dragon",
   "name": "リュウカ",
   "title": "よつぼし（りゅう）",
   "type": "dragon",
   "gender": "f",
   "ability": {
    "name": "りゅうのいげん",
    "desc": "りゅうアーツの威力1.2倍。アーツの威力が1.1倍。「ミス」が出ても30%で別のアーツ。",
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
    "m068",
    "m014",
    "m174"
   ],
   "intro": "ようこそ よつぼしの まへ。りゅうぞくせいの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 176341512,
    "image": "img/people/elite_dragon_face.webp?v=4",
    "full": "img/people/elite_dragon_full.webp?v=4",
    "back": "img/people/elite_dragon_back.webp?v=4",
    "walk": "img/people/elite_dragon_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/elite_dragon_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "elite_dark",
   "name": "ヤイバ",
   "title": "よつぼし（やみ）",
   "type": "dark",
   "gender": "m",
   "ability": {
    "name": "ぬきあしのこころえ",
    "desc": "やみアーツの威力1.2倍。クリティカルが出やすい。「ミス」が出ても30%で別のアーツ。",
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
    "m051",
    "m198",
    "m031"
   ],
   "intro": "ようこそ よつぼしの まへ。やみぞくせいの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 1587201338,
    "image": "img/people/elite_dark_face.webp?v=4",
    "full": "img/people/elite_dark_full.webp?v=4",
    "back": "img/people/elite_dark_back.webp?v=4",
    "walk": "img/people/elite_dark_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/elite_dark_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "elite_steel",
   "name": "クロミ",
   "title": "よつぼし（こうてつ）",
   "type": "steel",
   "gender": "f",
   "ability": {
    "name": "こうてつのからだ",
    "desc": "こうてつアーツの威力1.2倍。状態異常にならず、受けるダメージ10%減。「ミス」が出ても30%で別のアーツ。",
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
    "m285",
    "m034",
    "m186"
   ],
   "intro": "ようこそ よつぼしの まへ。こうてつぞくせいの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 1918588536,
    "image": "img/people/elite_steel_face.webp?v=4",
    "full": "img/people/elite_steel_full.webp?v=4",
    "back": "img/people/elite_steel_back.webp?v=4",
    "walk": "img/people/elite_steel_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/elite_steel_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "elite_fairy",
   "name": "ティアラ",
   "title": "よつぼし（ようせい）",
   "type": "fairy",
   "gender": "f",
   "ability": {
    "name": "うっとりオーラ",
    "desc": "ようせいアーツの威力1.2倍。相手のこうげき-1で開始。「ミス」が出ても30%で別のアーツ。",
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
    "m205",
    "m289",
    "m256"
   ],
   "intro": "ようこそ よつぼしの まへ。ようせいぞくせいの しんずいを みせてあげよう。",
   "lose": "みごとだ。さきへ すすむが いい。",
   "portrait": {
    "seed": 1586377213,
    "image": "img/people/elite_fairy_face.webp?v=4",
    "full": "img/people/elite_fairy_full.webp?v=4",
    "back": "img/people/elite_fairy_back.webp?v=4",
    "walk": "img/people/elite_fairy_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/elite_fairy_foe.webp?v=4",
    "foeFlip": false
   }
  }
 ],
 "champions": [
  {
   "id": "champ_normal",
   "name": "アルト",
   "title": "おうじゃ",
   "type": "normal",
   "gender": "m",
   "ability": {
    "name": "ぜんりょく",
    "desc": "ふつうアーツの威力1.25倍。味方のアーツの威力が1.1倍。「ミス」が出ても50%で別のアーツ。",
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
    "m205",
    "m262",
    "m065",
    "m178"
   ],
   "intro": "よく ここまで きたね。ぼくが この ちほうの おうじゃだ。さいこうの バトルを しよう！",
   "lose": "きみこそが あたらしい おうじゃだ…！ おめでとう！",
   "portrait": {
    "seed": 1630478510,
    "image": "img/people/champ_normal_face.webp?v=4",
    "full": "img/people/champ_normal_full.webp?v=4",
    "back": "img/people/champ_normal_back.webp?v=4",
    "walk": "img/people/champ_normal_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/champ_normal_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "champ_fire",
   "name": "グレンダ",
   "title": "おうじゃ",
   "type": "fire",
   "gender": "f",
   "ability": {
    "name": "もえあがる",
    "desc": "かえんアーツの威力1.25倍。戦闘開始時、こうげき+1。「ミス」が出ても50%で別のアーツ。",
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
    "m244",
    "m182",
    "m290",
    "m054"
   ],
   "intro": "よく ここまで きたわね。わたしが この ちほうの おうじゃ。さいこうの バトルを しましょう！",
   "lose": "あなたこそが あたらしい おうじゃよ…！ おめでとう！",
   "portrait": {
    "seed": 1289935821,
    "image": "img/people/champ_fire_face.webp?v=4",
    "full": "img/people/champ_fire_full.webp?v=4",
    "back": "img/people/champ_fire_back.webp?v=4",
    "walk": "img/people/champ_fire_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/champ_fire_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "champ_water",
   "name": "カイリ",
   "title": "おうじゃ",
   "type": "water",
   "gender": "m",
   "ability": {
    "name": "みずのころも",
    "desc": "すいりゅうアーツの威力1.25倍。毎ターンHPが4%回復。「ミス」が出ても50%で別のアーツ。",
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
    "m284",
    "m253",
    "m071",
    "m202"
   ],
   "intro": "よく ここまで きたね。ぼくが この ちほうの おうじゃだ。さいこうの バトルを しよう！",
   "lose": "きみこそが あたらしい おうじゃだ…！ おめでとう！",
   "portrait": {
    "seed": 1783359548,
    "image": "img/people/champ_water_face.webp?v=4",
    "full": "img/people/champ_water_full.webp?v=4",
    "back": "img/people/champ_water_back.webp?v=4",
    "walk": "img/people/champ_water_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/champ_water_foe.webp?v=4",
    "foeFlip": true
   }
  },
  {
   "id": "champ_grass",
   "name": "シルヴァ",
   "title": "おうじゃ",
   "type": "grass",
   "gender": "f",
   "ability": {
    "name": "もりのめぐみ",
    "desc": "しんりょくアーツの威力1.25倍。毎ターンHPが5%回復。「ミス」が出ても50%で別のアーツ。",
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
    "m039",
    "m004",
    "m241",
    "m217"
   ],
   "intro": "よく ここまで きたわね。わたしが この ちほうの おうじゃ。さいこうの バトルを しましょう！",
   "lose": "あなたこそが あたらしい おうじゃよ…！ おめでとう！",
   "portrait": {
    "seed": 956080041,
    "image": "img/people/champ_grass_face.webp?v=4",
    "full": "img/people/champ_grass_full.webp?v=4",
    "back": "img/people/champ_grass_back.webp?v=4",
    "walk": "img/people/champ_grass_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/champ_grass_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "champ_electric",
   "name": "ジンナ",
   "title": "おうじゃ",
   "type": "electric",
   "gender": "f",
   "ability": {
    "name": "いなずまのあし",
    "desc": "いかずちアーツの威力1.25倍。つねに先攻をとる。「ミス」が出ても50%で別のアーツ。",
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
    "m192",
    "m186",
    "m030",
    "m094"
   ],
   "intro": "よく ここまで きたわね。わたしが この ちほうの おうじゃ。さいこうの バトルを しましょう！",
   "lose": "あなたこそが あたらしい おうじゃよ…！ おめでとう！",
   "portrait": {
    "seed": 321405363,
    "image": "img/people/champ_electric_face.webp?v=4",
    "full": "img/people/champ_electric_full.webp?v=4",
    "back": "img/people/champ_electric_back.webp?v=4",
    "walk": "img/people/champ_electric_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/champ_electric_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "champ_ice",
   "name": "フロスト",
   "title": "おうじゃ",
   "type": "ice",
   "gender": "m",
   "ability": {
    "name": "ひょうけつ",
    "desc": "ひょうせつアーツの威力1.25倍。相手のすばやさ-1で開始。「ミス」が出ても50%で別のアーツ。",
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
    "m271",
    "m023",
    "m095",
    "m250"
   ],
   "intro": "よく ここまで きたね。ぼくが この ちほうの おうじゃだ。さいこうの バトルを しよう！",
   "lose": "きみこそが あたらしい おうじゃだ…！ おめでとう！",
   "portrait": {
    "seed": 518219445,
    "image": "img/people/champ_ice_face.webp?v=4",
    "full": "img/people/champ_ice_full.webp?v=4",
    "back": "img/people/champ_ice_back.webp?v=4",
    "walk": "img/people/champ_ice_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/champ_ice_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "champ_fighting",
   "name": "キクエ",
   "title": "おうじゃ",
   "type": "fighting",
   "gender": "f",
   "ability": {
    "name": "めききのけん",
    "desc": "ぶとうアーツの威力1.25倍。クリティカルが出やすい。「ミス」が出ても50%で別のアーツ。",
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
    "m024",
    "m220",
    "m008",
    "m044"
   ],
   "intro": "よく ここまで きたわね。わたしが この ちほうの おうじゃ。さいこうの バトルを しましょう！",
   "lose": "あなたこそが あたらしい おうじゃよ…！ おめでとう！",
   "portrait": {
    "seed": 474413813,
    "image": "img/people/champ_fighting_face.webp?v=4",
    "full": "img/people/champ_fighting_full.webp?v=4",
    "back": "img/people/champ_fighting_back.webp?v=4",
    "walk": "img/people/champ_fighting_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/champ_fighting_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "champ_poison",
   "name": "ベルモ",
   "title": "おうじゃ",
   "type": "poison",
   "gender": "m",
   "ability": {
    "name": "どくばりのゆび",
    "desc": "どくそアーツの威力1.25倍。攻撃が15%で相手をちゅうどくにする。「ミス」が出ても50%で別のアーツ。",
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
    "m289",
    "m016",
    "m007",
    "m290"
   ],
   "intro": "よく ここまで きたね。ぼくが この ちほうの おうじゃだ。さいこうの バトルを しよう！",
   "lose": "きみこそが あたらしい おうじゃだ…！ おめでとう！",
   "portrait": {
    "seed": 1549396935,
    "image": "img/people/champ_poison_face.webp?v=4",
    "full": "img/people/champ_poison_full.webp?v=4",
    "back": "img/people/champ_poison_back.webp?v=4",
    "walk": "img/people/champ_poison_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/champ_poison_foe.webp?v=4",
    "foeFlip": true
   }
  },
  {
   "id": "champ_ground",
   "name": "サハラ",
   "title": "おうじゃ",
   "type": "ground",
   "gender": "f",
   "ability": {
    "name": "だいちのまもり",
    "desc": "だいちアーツの威力1.25倍。ぼうぎょ+1で開始。「ミス」が出ても50%で別のアーツ。",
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
    "m052",
    "m005",
    "m070",
    "m034"
   ],
   "intro": "よく ここまで きたわね。わたしが この ちほうの おうじゃ。さいこうの バトルを しましょう！",
   "lose": "あなたこそが あたらしい おうじゃよ…！ おめでとう！",
   "portrait": {
    "seed": 40922266,
    "image": "img/people/champ_ground_face.webp?v=4",
    "full": "img/people/champ_ground_full.webp?v=4",
    "back": "img/people/champ_ground_back.webp?v=4",
    "walk": "img/people/champ_ground_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/champ_ground_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "champ_flying",
   "name": "アマギ",
   "title": "おうじゃ",
   "type": "flying",
   "gender": "m",
   "ability": {
    "name": "せなかのかぜ",
    "desc": "てんくうアーツの威力1.25倍。すばやさ+1で開始。「ミス」が出ても50%で別のアーツ。",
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
    "m073",
    "m290",
    "m045",
    "m011"
   ],
   "intro": "よく ここまで きたね。ぼくが この ちほうの おうじゃだ。さいこうの バトルを しよう！",
   "lose": "きみこそが あたらしい おうじゃだ…！ おめでとう！",
   "portrait": {
    "seed": 970693918,
    "image": "img/people/champ_flying_face.webp?v=4",
    "full": "img/people/champ_flying_full.webp?v=4",
    "back": "img/people/champ_flying_back.webp?v=4",
    "walk": "img/people/champ_flying_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/champ_flying_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "champ_psychic",
   "name": "シオリ",
   "title": "おうじゃ",
   "type": "psychic",
   "gender": "f",
   "ability": {
    "name": "いあつかん",
    "desc": "ちょうのうアーツの威力1.25倍。相手のこうげき-1で開始。「ミス」が出ても50%で別のアーツ。",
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
    "m284",
    "m287",
    "m030",
    "m188"
   ],
   "intro": "よく ここまで きたわね。わたしが この ちほうの おうじゃ。さいこうの バトルを しましょう！",
   "lose": "あなたこそが あたらしい おうじゃよ…！ おめでとう！",
   "portrait": {
    "seed": 287773484,
    "image": "img/people/champ_psychic_face.webp?v=4",
    "full": "img/people/champ_psychic_full.webp?v=4",
    "back": "img/people/champ_psychic_back.webp?v=4",
    "walk": "img/people/champ_psychic_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/champ_psychic_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "champ_bug",
   "name": "ジョウ",
   "title": "おうじゃ",
   "type": "bug",
   "gender": "m",
   "ability": {
    "name": "むれのちから",
    "desc": "こんちゅうアーツの威力1.25倍。「ミス」が出ても50%で別のアーツを出す。「ミス」が出ても50%で別のアーツ。",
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
    "m186",
    "m046",
    "m274",
    "m196"
   ],
   "intro": "よく ここまで きたね。ぼくが この ちほうの おうじゃだ。さいこうの バトルを しよう！",
   "lose": "きみこそが あたらしい おうじゃだ…！ おめでとう！",
   "portrait": {
    "seed": 2027567714,
    "image": "img/people/champ_bug_face.webp?v=4",
    "full": "img/people/champ_bug_full.webp?v=4",
    "back": "img/people/champ_bug_back.webp?v=4",
    "walk": "img/people/champ_bug_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/champ_bug_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "champ_rock",
   "name": "ゴウセキ",
   "title": "おうじゃ",
   "type": "rock",
   "gender": "m",
   "ability": {
    "name": "いわはだ",
    "desc": "がんせきアーツの威力1.25倍。受けるダメージが15%へる。「ミス」が出ても50%で別のアーツ。",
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
    "m286",
    "m194",
    "m020",
    "m271"
   ],
   "intro": "よく ここまで きたね。ぼくが この ちほうの おうじゃだ。さいこうの バトルを しよう！",
   "lose": "きみこそが あたらしい おうじゃだ…！ おめでとう！",
   "portrait": {
    "seed": 613873177,
    "image": "img/people/champ_rock_face.webp?v=4",
    "full": "img/people/champ_rock_full.webp?v=4",
    "back": "img/people/champ_rock_back.webp?v=4",
    "walk": "img/people/champ_rock_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/champ_rock_foe.webp?v=4",
    "foeFlip": true
   }
  },
  {
   "id": "champ_ghost",
   "name": "ミカゲ",
   "title": "おうじゃ",
   "type": "ghost",
   "gender": "m",
   "ability": {
    "name": "しぶといたましい",
    "desc": "れいかいアーツの威力1.25倍。倒れるダメージを30%でHP1で耐える。「ミス」が出ても50%で別のアーツ。",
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
    "m282",
    "m055",
    "m022",
    "m091"
   ],
   "intro": "よく ここまで きたね。ぼくが この ちほうの おうじゃだ。さいこうの バトルを しよう！",
   "lose": "きみこそが あたらしい おうじゃだ…！ おめでとう！",
   "portrait": {
    "seed": 1707960497,
    "image": "img/people/champ_ghost_face.webp?v=4",
    "full": "img/people/champ_ghost_full.webp?v=4",
    "back": "img/people/champ_ghost_back.webp?v=4",
    "walk": "img/people/champ_ghost_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/champ_ghost_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "champ_dragon",
   "name": "タツキ",
   "title": "おうじゃ",
   "type": "dragon",
   "gender": "f",
   "ability": {
    "name": "りゅうのいげん",
    "desc": "りゅうアーツの威力1.25倍。アーツの威力が1.1倍。「ミス」が出ても50%で別のアーツ。",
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
    "m047",
    "m065",
    "m262",
    "m196"
   ],
   "intro": "よく ここまで きたわね。わたしが この ちほうの おうじゃ。さいこうの バトルを しましょう！",
   "lose": "あなたこそが あたらしい おうじゃよ…！ おめでとう！",
   "portrait": {
    "seed": 1028907305,
    "image": "img/people/champ_dragon_face.webp?v=4",
    "full": "img/people/champ_dragon_full.webp?v=4",
    "back": "img/people/champ_dragon_back.webp?v=4",
    "walk": "img/people/champ_dragon_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/champ_dragon_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "champ_dark",
   "name": "ノクト",
   "title": "おうじゃ",
   "type": "dark",
   "gender": "m",
   "ability": {
    "name": "ぬきあしのこころえ",
    "desc": "やみアーツの威力1.25倍。クリティカルが出やすい。「ミス」が出ても50%で別のアーツ。",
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
    "m033",
    "m268",
    "m027",
    "m045"
   ],
   "intro": "よく ここまで きたね。ぼくが この ちほうの おうじゃだ。さいこうの バトルを しよう！",
   "lose": "きみこそが あたらしい おうじゃだ…！ おめでとう！",
   "portrait": {
    "seed": 608164130,
    "image": "img/people/champ_dark_face.webp?v=4",
    "full": "img/people/champ_dark_full.webp?v=4",
    "back": "img/people/champ_dark_back.webp?v=4",
    "walk": "img/people/champ_dark_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/champ_dark_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "champ_steel",
   "name": "セイラ",
   "title": "おうじゃ",
   "type": "steel",
   "gender": "f",
   "ability": {
    "name": "こうてつのからだ",
    "desc": "こうてつアーツの威力1.25倍。状態異常にならず、受けるダメージ10%減。「ミス」が出ても50%で別のアーツ。",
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
    "m052",
    "m070",
    "m211",
    "m063"
   ],
   "intro": "よく ここまで きたわね。わたしが この ちほうの おうじゃ。さいこうの バトルを しましょう！",
   "lose": "あなたこそが あたらしい おうじゃよ…！ おめでとう！",
   "portrait": {
    "seed": 1955855796,
    "image": "img/people/champ_steel_face.webp?v=4",
    "full": "img/people/champ_steel_full.webp?v=4",
    "back": "img/people/champ_steel_back.webp?v=4",
    "walk": "img/people/champ_steel_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/champ_steel_foe.webp?v=4",
    "foeFlip": true
   }
  },
  {
   "id": "champ_fairy",
   "name": "アリア",
   "title": "おうじゃ",
   "type": "fairy",
   "gender": "f",
   "ability": {
    "name": "うっとりオーラ",
    "desc": "ようせいアーツの威力1.25倍。相手のこうげき-1で開始。「ミス」が出ても50%で別のアーツ。",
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
    "m253",
    "m176",
    "m072",
    "m071"
   ],
   "intro": "よく ここまで きたわね。わたしが この ちほうの おうじゃ。さいこうの バトルを しましょう！",
   "lose": "あなたこそが あたらしい おうじゃよ…！ おめでとう！",
   "portrait": {
    "seed": 197170075,
    "image": "img/people/champ_fairy_face.webp?v=4",
    "full": "img/people/champ_fairy_full.webp?v=4",
    "back": "img/people/champ_fairy_back.webp?v=4",
    "walk": "img/people/champ_fairy_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/champ_fairy_foe.webp?v=4",
    "foeFlip": false
   }
  }
 ],
 "professor": {
  "id": "prof",
  "role": "prof",
  "name": "ツクモせんせい",
  "gender": "f",
  "type": "psychic",
  "portrait": {
   "seed": 777,
   "image": "img/people/prof_face.webp?v=4",
   "full": "img/people/prof_full.webp?v=4",
   "back": "img/people/prof_back.webp?v=4",
   "walk": "img/people/prof_walk.webp?v=4",
   "walkCell": [
    64,
    88
   ],
   "foe": "img/people/prof_foe.webp?v=4",
   "foeFlip": false
  }
 },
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
    "name": "ヨタカ",
    "title": "ダスク団 かんぶ",
    "type": "dark",
    "gender": "f",
    "ability": {
     "name": "ぬきあしのこころえ",
     "desc": "やみアーツの威力1.2倍。クリティカルが出やすい。",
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
     "m229",
     "m184",
     "m259"
    ],
    "intro": "われわれ ダスク団の けいかくの じゃまは させない！",
    "lose": "くっ… おぼえていろ！",
    "intro2": "また おまえか！ こんどこそ ここで おわりだ！",
    "lose2": "そんな… ボス、あとは たのみます…！",
    "portrait": {
     "seed": 998417985,
     "image": "img/people/evilexec2_face.webp?v=4",
     "full": "img/people/evilexec2_full.webp?v=4",
     "back": "img/people/evilexec2_back.webp?v=4",
     "walk": "img/people/evilexec2_walk.webp?v=4",
     "walkCell": [
      64,
      88
     ],
     "foe": "img/people/evilexec2_foe.webp?v=4",
     "foeFlip": false
    }
   },
   "exec2": {
    "name": "クロギ",
    "title": "ダスク団 かんぶ",
    "type": "poison",
    "gender": "m",
    "ability": {
     "name": "どくばりのゆび",
     "desc": "どくそアーツの威力1.2倍。攻撃が15%で相手をちゅうどくにする。",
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
      }
     ]
    },
    "team": [
     "m025",
     "m247",
     "m170"
    ],
    "intro": "ここまで きたか。わたしは ダスク団 かんぶ クロギ。ぎしきの じゃまは させない！",
    "lose": "ばかな… ボス、あとは たのみます…！",
    "portrait": {
     "seed": 2089930414,
     "image": "img/people/evilexec1_face.webp?v=4",
     "full": "img/people/evilexec1_full.webp?v=4",
     "back": "img/people/evilexec1_back.webp?v=4",
     "walk": "img/people/evilexec1_walk.webp?v=4",
     "walkCell": [
      64,
      88
     ],
     "foe": "img/people/evilexec1_foe.webp?v=4",
     "foeFlip": false
    }
   },
   "grunts": [
    {
     "gender": "m",
     "portrait": {
      "seed": 650816430,
      "image": "img/people/grunt1_face.webp?v=4",
      "full": "img/people/grunt1_full.webp?v=4",
      "back": "img/people/grunt1_back.webp?v=4",
      "walk": "img/people/grunt1_walk.webp?v=4",
      "walkCell": [
       64,
       88
      ],
      "foe": "img/people/grunt1_foe.webp?v=4",
      "foeFlip": false
     }
    },
    {
     "gender": "f",
     "portrait": {
      "seed": 1155163523,
      "image": "img/people/grunt2_face.webp?v=4",
      "full": "img/people/grunt2_full.webp?v=4",
      "back": "img/people/grunt2_back.webp?v=4",
      "walk": "img/people/grunt2_walk.webp?v=4",
      "walkCell": [
       64,
       88
      ],
      "foe": "img/people/grunt2_foe.webp?v=4",
      "foeFlip": false
     }
    }
   ],
   "boss": {
    "name": "ノクティス",
    "title": "ダスク団 ボス",
    "type": "dark",
    "gender": "m",
    "ability": {
     "name": "ぬきあしのこころえ",
     "desc": "やみアーツの威力1.2倍。クリティカルが出やすい。「ミス」が出ても30%で別のアーツ。",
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
     "m097",
     "m170",
     "m259",
     "m184"
    ],
    "intro": "わたしこそが ダスク団の ボス。しんわの ファイモンの ちからで せかいを えいえんの よるで つつむのだ！",
    "lose": "ばかな… わたしの けいかくが… こんな こどもに…！",
    "portrait": {
     "seed": 1506319863,
     "image": "img/people/evilboss1_face.webp?v=4",
     "full": "img/people/evilboss1_full.webp?v=4",
     "back": "img/people/evilboss1_back.webp?v=4",
     "walk": "img/people/evilboss1_walk.webp?v=4",
     "walkCell": [
      64,
      88
     ],
     "foe": "img/people/evilboss1_foe.webp?v=4",
     "foeFlip": false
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
     "name": "いなずまのあし",
     "desc": "いかずちアーツの威力1.2倍。つねに先攻をとる。",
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
     "m070",
     "m058",
     "m290"
    ],
    "intro": "われわれ ギア・コンツェルンの けいかくの じゃまは させない！",
    "lose": "くっ… おぼえていろ！",
    "intro2": "また おまえか！ こんどこそ ここで おわりだ！",
    "lose2": "そんな… ボス、あとは たのみます…！",
    "portrait": {
     "seed": 872989908,
     "image": "img/people/evilexec5_face.webp?v=4",
     "full": "img/people/evilexec5_full.webp?v=4",
     "back": "img/people/evilexec5_back.webp?v=4",
     "walk": "img/people/evilexec5_walk.webp?v=4",
     "walkCell": [
      64,
      88
     ],
     "foe": "img/people/evilexec5_foe.webp?v=4",
     "foeFlip": false
    }
   },
   "exec2": {
    "name": "ジーン",
    "title": "ギア・コンツェルン かんぶ",
    "type": "steel",
    "gender": "f",
    "ability": {
     "name": "こうてつのからだ",
     "desc": "こうてつアーツの威力1.2倍。状態異常にならず、受けるダメージ10%減。",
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
      }
     ]
    },
    "team": [
     "m217",
     "m004",
     "m200"
    ],
    "intro": "ここまで きたか。わたしは ギア・コンツェルン かんぶ ジーン。ぎしきの じゃまは させない！",
    "lose": "ばかな… ボス、あとは たのみます…！",
    "portrait": {
     "seed": 1775623473,
     "image": "img/people/evilexec4_face.webp?v=4",
     "full": "img/people/evilexec4_full.webp?v=4",
     "back": "img/people/evilexec4_back.webp?v=4",
     "walk": "img/people/evilexec4_walk.webp?v=4",
     "walkCell": [
      64,
      88
     ],
     "foe": "img/people/evilexec4_foe.webp?v=4",
     "foeFlip": true
    }
   },
   "grunts": [
    {
     "gender": "m",
     "portrait": {
      "seed": 1784451736,
      "image": "img/people/grunt1_face.webp?v=4",
      "full": "img/people/grunt1_full.webp?v=4",
      "back": "img/people/grunt1_back.webp?v=4",
      "walk": "img/people/grunt1_walk.webp?v=4",
      "walkCell": [
       64,
       88
      ],
      "foe": "img/people/grunt1_foe.webp?v=4",
      "foeFlip": false
     }
    },
    {
     "gender": "f",
     "portrait": {
      "seed": 1865819038,
      "image": "img/people/grunt2_face.webp?v=4",
      "full": "img/people/grunt2_full.webp?v=4",
      "back": "img/people/grunt2_back.webp?v=4",
      "walk": "img/people/grunt2_walk.webp?v=4",
      "walkCell": [
       64,
       88
      ],
      "foe": "img/people/grunt2_foe.webp?v=4",
      "foeFlip": false
     }
    }
   ],
   "boss": {
    "name": "ドクター・ギアス",
    "title": "ギア・コンツェルン ボス",
    "type": "steel",
    "gender": "f",
    "ability": {
     "name": "こうてつのからだ",
     "desc": "こうてつアーツの威力1.2倍。状態異常にならず、受けるダメージ10%減。「ミス」が出ても30%で別のアーツ。",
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
     "m200",
     "m288",
     "m250",
     "m226"
    ],
    "intro": "わたしこそが ギア・コンツェルンの ボス。しんわの ファイモンの ちからで すべての ファイモンを きかいで しはいするのだ！",
    "lose": "ばかな… わたしの けいかくが… こんな こどもに…！",
    "portrait": {
     "seed": 971241728,
     "image": "img/people/evilboss4_face.webp?v=4",
     "full": "img/people/evilboss4_full.webp?v=4",
     "back": "img/people/evilboss4_back.webp?v=4",
     "walk": "img/people/evilboss4_walk.webp?v=4",
     "walkCell": [
      64,
      88
     ],
     "foe": "img/people/evilboss4_foe.webp?v=4",
     "foeFlip": false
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
    "name": "ガンロウ",
    "title": "ブレイズ教団 かんぶ",
    "type": "ground",
    "gender": "m",
    "ability": {
     "name": "だいちのまもり",
     "desc": "だいちアーツの威力1.2倍。ぼうぎょ+1で開始。",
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
    "team": [
     "m259",
     "m286",
     "m172"
    ],
    "intro": "われわれ ブレイズ教団の けいかくの じゃまは させない！",
    "lose": "くっ… おぼえていろ！",
    "intro2": "また おまえか！ こんどこそ ここで おわりだ！",
    "lose2": "そんな… ボス、あとは たのみます…！",
    "portrait": {
     "seed": 1713637569,
     "image": "img/people/evilexec3_face.webp?v=4",
     "full": "img/people/evilexec3_full.webp?v=4",
     "back": "img/people/evilexec3_back.webp?v=4",
     "walk": "img/people/evilexec3_walk.webp?v=4",
     "walkCell": [
      64,
      88
     ],
     "foe": "img/people/evilexec3_foe.webp?v=4",
     "foeFlip": false
    }
   },
   "exec2": {
    "name": "ヒムロ",
    "title": "ブレイズ教団 かんぶ",
    "type": "fire",
    "gender": "f",
    "ability": {
     "name": "もえあがる",
     "desc": "かえんアーツの威力1.2倍。戦闘開始時、こうげき+1。",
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
     "m172",
     "m192",
     "m091"
    ],
    "intro": "ここまで きたか。わたしは ブレイズ教団 かんぶ ヒムロ。ぎしきの じゃまは させない！",
    "lose": "ばかな… ボス、あとは たのみます…！",
    "portrait": {
     "seed": 707505255,
     "image": "img/people/evilexec8_face.webp?v=4",
     "full": "img/people/evilexec8_full.webp?v=4",
     "back": "img/people/evilexec8_back.webp?v=4",
     "walk": "img/people/evilexec8_walk.webp?v=4",
     "walkCell": [
      64,
      88
     ],
     "foe": "img/people/evilexec8_foe.webp?v=4",
     "foeFlip": false
    }
   },
   "grunts": [
    {
     "gender": "m",
     "portrait": {
      "seed": 447155808,
      "image": "img/people/grunt1_face.webp?v=4",
      "full": "img/people/grunt1_full.webp?v=4",
      "back": "img/people/grunt1_back.webp?v=4",
      "walk": "img/people/grunt1_walk.webp?v=4",
      "walkCell": [
       64,
       88
      ],
      "foe": "img/people/grunt1_foe.webp?v=4",
      "foeFlip": false
     }
    },
    {
     "gender": "f",
     "portrait": {
      "seed": 944401654,
      "image": "img/people/grunt2_face.webp?v=4",
      "full": "img/people/grunt2_full.webp?v=4",
      "back": "img/people/grunt2_back.webp?v=4",
      "walk": "img/people/grunt2_walk.webp?v=4",
      "walkCell": [
       64,
       88
      ],
      "foe": "img/people/grunt2_foe.webp?v=4",
      "foeFlip": false
     }
    }
   ],
   "boss": {
    "name": "だいしきょう カザン",
    "title": "ブレイズ教団 ボス",
    "type": "ground",
    "gender": "m",
    "ability": {
     "name": "だいちのまもり",
     "desc": "だいちアーツの威力1.2倍。ぼうぎょ+1で開始。「ミス」が出ても30%で別のアーツ。",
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
     "m093",
     "m044",
     "m055",
     "m290"
    ],
    "intro": "わたしこそが ブレイズ教団の ボス。しんわの ファイモンの ちからで だいちを ほのおで やきつくし つくりなおすのだ！",
    "lose": "ばかな… わたしの けいかくが… こんな こどもに…！",
    "portrait": {
     "seed": 651731546,
     "image": "img/people/evilboss3_face.webp?v=4",
     "full": "img/people/evilboss3_full.webp?v=4",
     "back": "img/people/evilboss3_back.webp?v=4",
     "walk": "img/people/evilboss3_walk.webp?v=4",
     "walkCell": [
      64,
      88
     ],
     "foe": "img/people/evilboss3_foe.webp?v=4",
     "foeFlip": false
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
     "name": "しぶといたましい",
     "desc": "れいかいアーツの威力1.2倍。倒れるダメージを30%でHP1で耐える。",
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
     "m247",
     "m067",
     "m271"
    ],
    "intro": "われわれ アビス・シンジケートの けいかくの じゃまは させない！",
    "lose": "くっ… おぼえていろ！",
    "intro2": "また おまえか！ こんどこそ ここで おわりだ！",
    "lose2": "そんな… ボス、あとは たのみます…！",
    "portrait": {
     "seed": 541598775,
     "image": "img/people/evilexec6_face.webp?v=4",
     "full": "img/people/evilexec6_full.webp?v=4",
     "back": "img/people/evilexec6_back.webp?v=4",
     "walk": "img/people/evilexec6_walk.webp?v=4",
     "walkCell": [
      64,
      88
     ],
     "foe": "img/people/evilexec6_foe.webp?v=4",
     "foeFlip": false
    }
   },
   "exec2": {
    "name": "ドレイク",
    "title": "アビス・シンジケート かんぶ",
    "type": "water",
    "gender": "m",
    "ability": {
     "name": "みずのころも",
     "desc": "すいりゅうアーツの威力1.2倍。毎ターンHPが4%回復。",
     "effects": [
      {
       "k": "typePower",
       "type": "water",
       "mult": 1.2
      },
      {
       "k": "turnHeal",
       "pct": 0.04
      }
     ]
    },
    "team": [
     "m247",
     "m211",
     "m002"
    ],
    "intro": "ここまで きたか。わたしは アビス・シンジケート かんぶ ドレイク。ぎしきの じゃまは させない！",
    "lose": "ばかな… ボス、あとは たのみます…！",
    "portrait": {
     "seed": 598593280,
     "image": "img/people/evilexec7_face.webp?v=4",
     "full": "img/people/evilexec7_full.webp?v=4",
     "back": "img/people/evilexec7_back.webp?v=4",
     "walk": "img/people/evilexec7_walk.webp?v=4",
     "walkCell": [
      64,
      88
     ],
     "foe": "img/people/evilexec7_foe.webp?v=4",
     "foeFlip": false
    }
   },
   "grunts": [
    {
     "gender": "m",
     "portrait": {
      "seed": 238541899,
      "image": "img/people/grunt1_face.webp?v=4",
      "full": "img/people/grunt1_full.webp?v=4",
      "back": "img/people/grunt1_back.webp?v=4",
      "walk": "img/people/grunt1_walk.webp?v=4",
      "walkCell": [
       64,
       88
      ],
      "foe": "img/people/grunt1_foe.webp?v=4",
      "foeFlip": false
     }
    },
    {
     "gender": "f",
     "portrait": {
      "seed": 1100173559,
      "image": "img/people/grunt2_face.webp?v=4",
      "full": "img/people/grunt2_full.webp?v=4",
      "back": "img/people/grunt2_back.webp?v=4",
      "walk": "img/people/grunt2_walk.webp?v=4",
      "walkCell": [
       64,
       88
      ],
      "foe": "img/people/grunt2_foe.webp?v=4",
      "foeFlip": false
     }
    }
   ],
   "boss": {
    "name": "リヴァイア",
    "title": "アビス・シンジケート ボス",
    "type": "water",
    "gender": "f",
    "ability": {
     "name": "みずのころも",
     "desc": "すいりゅうアーツの威力1.2倍。毎ターンHPが4%回復。「ミス」が出ても30%で別のアーツ。",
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
     "m092",
     "m214",
     "m010",
     "m265"
    ],
    "intro": "わたしこそが アビス・シンジケートの ボス。しんわの ファイモンの ちからで うみの そこに ねむる ちからで せかいを しずめるのだ！",
    "lose": "ばかな… わたしの けいかくが… こんな こどもに…！",
    "portrait": {
     "seed": 1824513948,
     "image": "img/people/evilboss2_face.webp?v=4",
     "full": "img/people/evilboss2_full.webp?v=4",
     "back": "img/people/evilboss2_back.webp?v=4",
     "walk": "img/people/evilboss2_walk.webp?v=4",
     "walkCell": [
      64,
      88
     ],
     "foe": "img/people/evilboss2_foe.webp?v=4",
     "foeFlip": false
    }
   }
  }
 ],
 "towerSeeds": [
  {
   "id": "seed_001",
   "name": "ほしぞらのネネ",
   "hero": "hero_steel",
   "party": [
    {
     "sp": "m043",
     "lv": 54,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m057",
     "lv": 54,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m039",
     "lv": 53,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 2,
   "rate": 1086
  },
  {
   "id": "seed_002",
   "name": "やみのアヤ",
   "hero": "hero_dark",
   "party": [
    {
     "sp": "m158",
     "lv": 57,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m299",
     "lv": 61,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m282",
     "lv": 60,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 6,
   "rate": 1294
  },
  {
   "id": "seed_003",
   "name": "はやてのゴロウ",
   "hero": "hero_electric",
   "party": [
    {
     "sp": "m202",
     "lv": 68,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m281",
     "lv": 67,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m020",
     "lv": 69,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 25,
   "rate": 2938
  },
  {
   "id": "seed_004",
   "name": "もふもふユウナ",
   "hero": "hero_grass",
   "party": [
    {
     "sp": "m096",
     "lv": 63,
     "moves": null,
     "shiny": true,
     "held": null
    },
    {
     "sp": "m075",
     "lv": 60,
     "moves": null,
     "shiny": true,
     "held": null
    },
    {
     "sp": "m002",
     "lv": 64,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 13,
   "rate": 1774
  },
  {
   "id": "seed_005",
   "name": "さすらいのチエ",
   "hero": "hero_ice",
   "party": [
    {
     "sp": "m057",
     "lv": 67,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m035",
     "lv": 65,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m021",
     "lv": 67,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 18,
   "rate": 2206
  },
  {
   "id": "seed_006",
   "name": "まよなかのキョウコ",
   "hero": "hero_bug",
   "party": [
    {
     "sp": "m001",
     "lv": 64,
     "moves": null,
     "shiny": true,
     "held": null
    },
    {
     "sp": "m164",
     "lv": 63,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m073",
     "lv": 62,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 15,
   "rate": 1938
  },
  {
   "id": "seed_007",
   "name": "あかつきのチエ",
   "hero": "hero_grass",
   "party": [
    {
     "sp": "m208",
     "lv": 59,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m200",
     "lv": 61,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m202",
     "lv": 63,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 17,
   "rate": 2114
  },
  {
   "id": "seed_008",
   "name": "ほしぞらのユウナ",
   "hero": "hero_poison",
   "party": [
    {
     "sp": "m010",
     "lv": 61,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m097",
     "lv": 60,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m017",
     "lv": 59,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 19,
   "rate": 2302
  },
  {
   "id": "seed_009",
   "name": "ねっけつテツ",
   "hero": "hero_rock",
   "party": [
    {
     "sp": "m277",
     "lv": 61,
     "moves": null,
     "shiny": true,
     "held": null
    },
    {
     "sp": "m190",
     "lv": 59,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m284",
     "lv": 59,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 12,
   "rate": 1696
  },
  {
   "id": "seed_010",
   "name": "てつのヒロ",
   "hero": "hero_ghost",
   "party": [
    {
     "sp": "m229",
     "lv": 60,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m068",
     "lv": 63,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m042",
     "lv": 61,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 21,
   "rate": 2502
  },
  {
   "id": "seed_011",
   "name": "ねっけつシズカ",
   "hero": "hero_electric",
   "party": [
    {
     "sp": "m286",
     "lv": 54,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m235",
     "lv": 56,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m058",
     "lv": 55,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 7,
   "rate": 1354
  },
  {
   "id": "seed_012",
   "name": "てつのミドリ",
   "hero": "hero_normal",
   "party": [
    {
     "sp": "m176",
     "lv": 52,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m277",
     "lv": 53,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m057",
     "lv": 56,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 6,
   "rate": 1294
  },
  {
   "id": "seed_013",
   "name": "もりのカイ",
   "hero": "hero_electric",
   "party": [
    {
     "sp": "m096",
     "lv": 61,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m241",
     "lv": 57,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m220",
     "lv": 58,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 9,
   "rate": 1482
  },
  {
   "id": "seed_014",
   "name": "やみのミキ",
   "hero": "hero_flying",
   "party": [
    {
     "sp": "m196",
     "lv": 57,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m037",
     "lv": 56,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m032",
     "lv": 57,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 10,
   "rate": 1550
  },
  {
   "id": "seed_015",
   "name": "ほのおのミナト",
   "hero": "hero_ground",
   "party": [
    {
     "sp": "m202",
     "lv": 58,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m034",
     "lv": 58,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m060",
     "lv": 60,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 8,
   "rate": 1416
  },
  {
   "id": "seed_016",
   "name": "さすらいのマユ",
   "hero": "hero_steel",
   "party": [
    {
     "sp": "m174",
     "lv": 74,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m223",
     "lv": 71,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m172",
     "lv": 74,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 34,
   "rate": 4094
  },
  {
   "id": "seed_017",
   "name": "かぜのハジメ",
   "hero": "hero_flying",
   "party": [
    {
     "sp": "m066",
     "lv": 55,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m098",
     "lv": 54,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m284",
     "lv": 54,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 2,
   "rate": 1086
  },
  {
   "id": "seed_018",
   "name": "ゆめみるタマキ",
   "hero": "hero_ice",
   "party": [
    {
     "sp": "m247",
     "lv": 55,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m013",
     "lv": 53,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m220",
     "lv": 56,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 4,
   "rate": 1184
  },
  {
   "id": "seed_019",
   "name": "きんいろのシゲキ",
   "hero": "hero_poison",
   "party": [
    {
     "sp": "m092",
     "lv": 53,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m200",
     "lv": 57,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m277",
     "lv": 57,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 6,
   "rate": 1294
  },
  {
   "id": "seed_020",
   "name": "こおりのチヒロ",
   "hero": "hero_fire",
   "party": [
    {
     "sp": "m023",
     "lv": 66,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m010",
     "lv": 66,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m039",
     "lv": 62,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 27,
   "rate": 3174
  },
  {
   "id": "seed_021",
   "name": "かぜのハヤオ",
   "hero": "hero_ground",
   "party": [
    {
     "sp": "m012",
     "lv": 59,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m250",
     "lv": 57,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m091",
     "lv": 59,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 3,
   "rate": 1134
  },
  {
   "id": "seed_022",
   "name": "もふもふトモヤ",
   "hero": "hero_psychic",
   "party": [
    {
     "sp": "m205",
     "lv": 52,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m007",
     "lv": 50,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m024",
     "lv": 54,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 1,
   "rate": 1042
  },
  {
   "id": "seed_023",
   "name": "きんいろのナオキ",
   "hero": "hero_poison",
   "party": [
    {
     "sp": "m042",
     "lv": 56,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m017",
     "lv": 57,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m232",
     "lv": 54,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 4,
   "rate": 1184
  },
  {
   "id": "seed_024",
   "name": "こおりのハヅキ",
   "hero": "hero_ghost",
   "party": [
    {
     "sp": "m091",
     "lv": 57,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m003",
     "lv": 58,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m064",
     "lv": 57,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 6,
   "rate": 1294
  },
  {
   "id": "seed_025",
   "name": "みなとのリオ",
   "hero": "hero_bug",
   "party": [
    {
     "sp": "m262",
     "lv": 65,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m015",
     "lv": 66,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m007",
     "lv": 63,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 28,
   "rate": 3296
  },
  {
   "id": "seed_026",
   "name": "さすらいのカイ",
   "hero": "hero_steel",
   "party": [
    {
     "sp": "m293",
     "lv": 56,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m190",
     "lv": 58,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m196",
     "lv": 57,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 5,
   "rate": 1238
  },
  {
   "id": "seed_027",
   "name": "まよなかのクルミ",
   "hero": "hero_steel",
   "party": [
    {
     "sp": "m168",
     "lv": 66,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m065",
     "lv": 63,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m031",
     "lv": 64,
     "moves": null,
     "shiny": true,
     "held": null
    }
   ],
   "floor": 18,
   "rate": 2206
  },
  {
   "id": "seed_028",
   "name": "さすらいのカエデ",
   "hero": "hero_grass",
   "party": [
    {
     "sp": "m092",
     "lv": 53,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m048",
     "lv": 55,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m277",
     "lv": 54,
     "moves": null,
     "shiny": true,
     "held": null
    }
   ],
   "floor": 4,
   "rate": 1184
  },
  {
   "id": "seed_029",
   "name": "こおりのタロウ",
   "hero": "hero_ground",
   "party": [
    {
     "sp": "m299",
     "lv": 52,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m290",
     "lv": 56,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m174",
     "lv": 55,
     "moves": null,
     "shiny": true,
     "held": null
    }
   ],
   "floor": 0,
   "rate": 1000
  },
  {
   "id": "seed_030",
   "name": "はやてのテツ",
   "hero": "hero_steel",
   "party": [
    {
     "sp": "m238",
     "lv": 55,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m030",
     "lv": 56,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m003",
     "lv": 56,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 1,
   "rate": 1042
  },
  {
   "id": "seed_031",
   "name": "かぜのカオリ",
   "hero": "hero_bug",
   "party": [
    {
     "sp": "m029",
     "lv": 54,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m205",
     "lv": 55,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m037",
     "lv": 55,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 2,
   "rate": 1086
  },
  {
   "id": "seed_032",
   "name": "きんいろのミキ",
   "hero": "hero_ice",
   "party": [
    {
     "sp": "m040",
     "lv": 53,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m023",
     "lv": 50,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m055",
     "lv": 50,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 0,
   "rate": 1000
  },
  {
   "id": "seed_033",
   "name": "ねっけつフウカ",
   "hero": "hero_ghost",
   "party": [
    {
     "sp": "m032",
     "lv": 80,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m268",
     "lv": 82,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m280",
     "lv": 83,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 60,
   "rate": 8800
  },
  {
   "id": "seed_034",
   "name": "てつのナギ",
   "hero": "hero_psychic",
   "party": [
    {
     "sp": "m008",
     "lv": 59,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m176",
     "lv": 58,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m196",
     "lv": 58,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 11,
   "rate": 1622
  },
  {
   "id": "seed_035",
   "name": "さすらいのハジメ",
   "hero": "hero_flying",
   "party": [
    {
     "sp": "m283",
     "lv": 58,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m019",
     "lv": 61,
     "moves": null,
     "shiny": true,
     "held": null
    },
    {
     "sp": "m182",
     "lv": 58,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 7,
   "rate": 1354
  },
  {
   "id": "seed_036",
   "name": "ほのおのヒカル",
   "hero": "hero_ice",
   "party": [
    {
     "sp": "m208",
     "lv": 63,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m032",
     "lv": 60,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m156",
     "lv": 60,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 10,
   "rate": 1550
  },
  {
   "id": "seed_037",
   "name": "しずかなミオ",
   "hero": "hero_ghost",
   "party": [
    {
     "sp": "m241",
     "lv": 55,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m018",
     "lv": 54,
     "moves": null,
     "shiny": true,
     "held": null
    },
    {
     "sp": "m065",
     "lv": 56,
     "moves": null,
     "shiny": true,
     "held": null
    }
   ],
   "floor": 8,
   "rate": 1416
  },
  {
   "id": "seed_038",
   "name": "みなとのヨシオ",
   "hero": "hero_rock",
   "party": [
    {
     "sp": "m180",
     "lv": 60,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m051",
     "lv": 58,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m029",
     "lv": 59,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 6,
   "rate": 1294
  },
  {
   "id": "seed_039",
   "name": "ほのおのレン",
   "hero": "hero_flying",
   "party": [
    {
     "sp": "m073",
     "lv": 62,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m096",
     "lv": 58,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m176",
     "lv": 59,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 9,
   "rate": 1482
  },
  {
   "id": "seed_040",
   "name": "はやてのシゲキ",
   "hero": "hero_flying",
   "party": [
    {
     "sp": "m044",
     "lv": 72,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m001",
     "lv": 73,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m003",
     "lv": 70,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 41,
   "rate": 5162
  },
  {
   "id": "seed_041",
   "name": "サイコロゲンタ",
   "hero": "hero_ice",
   "party": [
    {
     "sp": "m091",
     "lv": 50,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m064",
     "lv": 50,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m031",
     "lv": 50,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 1,
   "rate": 1042
  },
  {
   "id": "seed_042",
   "name": "サイコロコハク",
   "hero": "hero_ghost",
   "party": [
    {
     "sp": "m053",
     "lv": 54,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m040",
     "lv": 57,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m005",
     "lv": 56,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 8,
   "rate": 1416
  },
  {
   "id": "seed_043",
   "name": "こおりのノボル",
   "hero": "hero_dark",
   "party": [
    {
     "sp": "m172",
     "lv": 57,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m027",
     "lv": 56,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m281",
     "lv": 56,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 5,
   "rate": 1238
  },
  {
   "id": "seed_044",
   "name": "あかつきのナナ",
   "hero": "hero_electric",
   "party": [
    {
     "sp": "m025",
     "lv": 70,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m284",
     "lv": 71,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m288",
     "lv": 69,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 31,
   "rate": 3682
  },
  {
   "id": "seed_045",
   "name": "はやてのユウト",
   "hero": "hero_dragon",
   "party": [
    {
     "sp": "m268",
     "lv": 55,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m060",
     "lv": 52,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m022",
     "lv": 52,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 5,
   "rate": 1238
  },
  {
   "id": "seed_046",
   "name": "ほしぞらのマリ",
   "hero": "hero_normal",
   "party": [
    {
     "sp": "m241",
     "lv": 57,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m284",
     "lv": 54,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m205",
     "lv": 58,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 0,
   "rate": 1000
  },
  {
   "id": "seed_047",
   "name": "もりのハルナ",
   "hero": "hero_ghost",
   "party": [
    {
     "sp": "m027",
     "lv": 61,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m065",
     "lv": 62,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m040",
     "lv": 58,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 6,
   "rate": 1294
  },
  {
   "id": "seed_048",
   "name": "ぎんがのスズ",
   "hero": "hero_water",
   "party": [
    {
     "sp": "m268",
     "lv": 54,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m287",
     "lv": 52,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m066",
     "lv": 53,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 6,
   "rate": 1294
  },
  {
   "id": "seed_049",
   "name": "やみのニナ",
   "hero": "hero_steel",
   "party": [
    {
     "sp": "m190",
     "lv": 61,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m071",
     "lv": 60,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m170",
     "lv": 59,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 14,
   "rate": 1854
  },
  {
   "id": "seed_050",
   "name": "ゆめみるガクト",
   "hero": "hero_bug",
   "party": [
    {
     "sp": "m198",
     "lv": 54,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m259",
     "lv": 58,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m072",
     "lv": 55,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 4,
   "rate": 1184
  },
  {
   "id": "seed_051",
   "name": "ほしぞらのヒロ",
   "hero": "hero_ice",
   "party": [
    {
     "sp": "m232",
     "lv": 55,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m194",
     "lv": 54,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m178",
     "lv": 54,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 0,
   "rate": 1000
  },
  {
   "id": "seed_052",
   "name": "きんいろのリオ",
   "hero": "hero_poison",
   "party": [
    {
     "sp": "m211",
     "lv": 60,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m028",
     "lv": 57,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m018",
     "lv": 56,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 11,
   "rate": 1622
  },
  {
   "id": "seed_053",
   "name": "あかつきのトワ",
   "hero": "hero_electric",
   "party": [
    {
     "sp": "m064",
     "lv": 56,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m012",
     "lv": 57,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m031",
     "lv": 57,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 1,
   "rate": 1042
  },
  {
   "id": "seed_054",
   "name": "もりのモモ",
   "hero": "hero_water",
   "party": [
    {
     "sp": "m058",
     "lv": 65,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m026",
     "lv": 63,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m069",
     "lv": 62,
     "moves": null,
     "shiny": true,
     "held": null
    }
   ],
   "floor": 14,
   "rate": 1854
  },
  {
   "id": "seed_055",
   "name": "こおりのダイスケ",
   "hero": "hero_dragon",
   "party": [
    {
     "sp": "m004",
     "lv": 53,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m010",
     "lv": 51,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m008",
     "lv": 52,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 1,
   "rate": 1042
  },
  {
   "id": "seed_056",
   "name": "もりのナナ",
   "hero": "hero_water",
   "party": [
    {
     "sp": "m051",
     "lv": 69,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m058",
     "lv": 72,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m287",
     "lv": 71,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 31,
   "rate": 3682
  },
  {
   "id": "seed_057",
   "name": "やみのキョウコ",
   "hero": "hero_ground",
   "party": [
    {
     "sp": "m013",
     "lv": 55,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m050",
     "lv": 55,
     "moves": null,
     "shiny": true,
     "held": null
    },
    {
     "sp": "m288",
     "lv": 55,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 9,
   "rate": 1482
  },
  {
   "id": "seed_058",
   "name": "もふもふリョウ",
   "hero": "hero_poison",
   "party": [
    {
     "sp": "m007",
     "lv": 50,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m003",
     "lv": 54,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m268",
     "lv": 53,
     "moves": null,
     "shiny": true,
     "held": null
    }
   ],
   "floor": 1,
   "rate": 1042
  },
  {
   "id": "seed_059",
   "name": "みなとのサトル",
   "hero": "hero_ghost",
   "party": [
    {
     "sp": "m300",
     "lv": 63,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m259",
     "lv": 66,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m232",
     "lv": 66,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 17,
   "rate": 2114
  },
  {
   "id": "seed_060",
   "name": "もりのノゾミ",
   "hero": "hero_dark",
   "party": [
    {
     "sp": "m192",
     "lv": 61,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m012",
     "lv": 61,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m035",
     "lv": 62,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 8,
   "rate": 1416
  },
  {
   "id": "seed_061",
   "name": "かぜのユウナ",
   "hero": "hero_water",
   "party": [
    {
     "sp": "m035",
     "lv": 65,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m027",
     "lv": 65,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m048",
     "lv": 64,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 19,
   "rate": 2302
  },
  {
   "id": "seed_062",
   "name": "ゆうしゃカイ",
   "hero": "hero_fighting",
   "party": [
    {
     "sp": "m174",
     "lv": 65,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m096",
     "lv": 65,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m282",
     "lv": 67,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 20,
   "rate": 2400
  },
  {
   "id": "seed_063",
   "name": "サイコロヨシオ",
   "hero": "hero_fire",
   "party": [
    {
     "sp": "m005",
     "lv": 56,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m281",
     "lv": 56,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m250",
     "lv": 57,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 2,
   "rate": 1086
  },
  {
   "id": "seed_064",
   "name": "やみのトオル",
   "hero": "hero_poison",
   "party": [
    {
     "sp": "m091",
     "lv": 61,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m247",
     "lv": 59,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m044",
     "lv": 61,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 11,
   "rate": 1622
  },
  {
   "id": "seed_065",
   "name": "ぎんがのフウカ",
   "hero": "hero_electric",
   "party": [
    {
     "sp": "m028",
     "lv": 59,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m008",
     "lv": 61,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m071",
     "lv": 59,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 5,
   "rate": 1238
  },
  {
   "id": "seed_066",
   "name": "まよなかのチカ",
   "hero": "hero_rock",
   "party": [
    {
     "sp": "m241",
     "lv": 55,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m025",
     "lv": 52,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m027",
     "lv": 54,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 7,
   "rate": 1354
  },
  {
   "id": "seed_067",
   "name": "きんいろのハルナ",
   "hero": "hero_fairy",
   "party": [
    {
     "sp": "m002",
     "lv": 59,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m067",
     "lv": 63,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m214",
     "lv": 62,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 12,
   "rate": 1696
  },
  {
   "id": "seed_068",
   "name": "こおりのガクト",
   "hero": "hero_fighting",
   "party": [
    {
     "sp": "m009",
     "lv": 61,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m016",
     "lv": 64,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m172",
     "lv": 62,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 10,
   "rate": 1550
  },
  {
   "id": "seed_069",
   "name": "こおりのリク",
   "hero": "hero_ground",
   "party": [
    {
     "sp": "m023",
     "lv": 53,
     "moves": null,
     "shiny": true,
     "held": null
    },
    {
     "sp": "m220",
     "lv": 57,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m045",
     "lv": 53,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 4,
   "rate": 1184
  },
  {
   "id": "seed_070",
   "name": "しずかなヤヨイ",
   "hero": "hero_bug",
   "party": [
    {
     "sp": "m192",
     "lv": 66,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m030",
     "lv": 65,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m282",
     "lv": 65,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 24,
   "rate": 2824
  },
  {
   "id": "seed_071",
   "name": "ほのおのシュン",
   "hero": "hero_water",
   "party": [
    {
     "sp": "m170",
     "lv": 57,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m100",
     "lv": 57,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m268",
     "lv": 57,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 6,
   "rate": 1294
  },
  {
   "id": "seed_072",
   "name": "やみのチカ",
   "hero": "hero_ghost",
   "party": [
    {
     "sp": "m003",
     "lv": 58,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m253",
     "lv": 59,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m280",
     "lv": 61,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 4,
   "rate": 1184
  },
  {
   "id": "seed_073",
   "name": "もふもふスズ",
   "hero": "hero_steel",
   "party": [
    {
     "sp": "m068",
     "lv": 64,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m182",
     "lv": 65,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m002",
     "lv": 65,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 20,
   "rate": 2400
  },
  {
   "id": "seed_074",
   "name": "まよなかのマサオ",
   "hero": "hero_flying",
   "party": [
    {
     "sp": "m211",
     "lv": 54,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m005",
     "lv": 55,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m051",
     "lv": 51,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 1,
   "rate": 1042
  },
  {
   "id": "seed_075",
   "name": "ほしぞらのリク",
   "hero": "hero_ice",
   "party": [
    {
     "sp": "m075",
     "lv": 58,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m284",
     "lv": 57,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m065",
     "lv": 56,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 7,
   "rate": 1354
  },
  {
   "id": "seed_076",
   "name": "こおりのマユ",
   "hero": "hero_dragon",
   "party": [
    {
     "sp": "m268",
     "lv": 59,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m054",
     "lv": 59,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m176",
     "lv": 55,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 2,
   "rate": 1086
  },
  {
   "id": "seed_077",
   "name": "はやてのアヤ",
   "hero": "hero_electric",
   "party": [
    {
     "sp": "m098",
     "lv": 52,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m238",
     "lv": 56,
     "moves": null,
     "shiny": true,
     "held": null
    },
    {
     "sp": "m071",
     "lv": 53,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 1,
   "rate": 1042
  },
  {
   "id": "seed_078",
   "name": "ゆめみるアオバ",
   "hero": "hero_flying",
   "party": [
    {
     "sp": "m158",
     "lv": 65,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m048",
     "lv": 62,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m280",
     "lv": 64,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 12,
   "rate": 1696
  },
  {
   "id": "seed_079",
   "name": "しずかなメイ",
   "hero": "hero_ice",
   "party": [
    {
     "sp": "m052",
     "lv": 60,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m054",
     "lv": 64,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m205",
     "lv": 60,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 12,
   "rate": 1696
  },
  {
   "id": "seed_080",
   "name": "ほのおのエリ",
   "hero": "hero_normal",
   "party": [
    {
     "sp": "m298",
     "lv": 79,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m028",
     "lv": 77,
     "moves": null,
     "shiny": true,
     "held": null
    },
    {
     "sp": "m162",
     "lv": 80,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 42,
   "rate": 5326
  },
  {
   "id": "seed_081",
   "name": "みなとのアキラ",
   "hero": "hero_flying",
   "party": [
    {
     "sp": "m016",
     "lv": 70,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m011",
     "lv": 66,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m009",
     "lv": 69,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 26,
   "rate": 3054
  },
  {
   "id": "seed_082",
   "name": "きんいろのカナ",
   "hero": "hero_electric",
   "party": [
    {
     "sp": "m037",
     "lv": 69,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m235",
     "lv": 68,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m182",
     "lv": 66,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 34,
   "rate": 4094
  },
  {
   "id": "seed_083",
   "name": "サイコロリサ",
   "hero": "hero_fighting",
   "party": [
    {
     "sp": "m047",
     "lv": 54,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m259",
     "lv": 53,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m160",
     "lv": 57,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 3,
   "rate": 1134
  },
  {
   "id": "seed_084",
   "name": "かぜのミツオ",
   "hero": "hero_ground",
   "party": [
    {
     "sp": "m022",
     "lv": 50,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m093",
     "lv": 52,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m198",
     "lv": 52,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 3,
   "rate": 1134
  },
  {
   "id": "seed_085",
   "name": "もりのトモヤ",
   "hero": "hero_ghost",
   "party": [
    {
     "sp": "m188",
     "lv": 56,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m156",
     "lv": 58,
     "moves": null,
     "shiny": true,
     "held": null
    },
    {
     "sp": "m194",
     "lv": 55,
     "moves": null,
     "shiny": true,
     "held": null
    }
   ],
   "floor": 1,
   "rate": 1042
  },
  {
   "id": "seed_086",
   "name": "ぎんがのチエ",
   "hero": "hero_normal",
   "party": [
    {
     "sp": "m001",
     "lv": 55,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m198",
     "lv": 56,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m256",
     "lv": 56,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 2,
   "rate": 1086
  },
  {
   "id": "seed_087",
   "name": "こおりのシゲキ",
   "hero": "hero_fire",
   "party": [
    {
     "sp": "m024",
     "lv": 58,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m265",
     "lv": 59,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m040",
     "lv": 58,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 7,
   "rate": 1354
  },
  {
   "id": "seed_088",
   "name": "サイコロフミヤ",
   "hero": "hero_electric",
   "party": [
    {
     "sp": "m202",
     "lv": 57,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m253",
     "lv": 56,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m097",
     "lv": 58,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 0,
   "rate": 1000
  },
  {
   "id": "seed_089",
   "name": "てつのミキ",
   "hero": "hero_ice",
   "party": [
    {
     "sp": "m099",
     "lv": 64,
     "moves": null,
     "shiny": true,
     "held": null
    },
    {
     "sp": "m200",
     "lv": 64,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m289",
     "lv": 65,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 20,
   "rate": 2400
  },
  {
   "id": "seed_090",
   "name": "はやてのエミ",
   "hero": "hero_steel",
   "party": [
    {
     "sp": "m211",
     "lv": 58,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m030",
     "lv": 61,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m051",
     "lv": 60,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 15,
   "rate": 1938
  },
  {
   "id": "seed_091",
   "name": "ゆめみるヤヨイ",
   "hero": "hero_steel",
   "party": [
    {
     "sp": "m223",
     "lv": 63,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m050",
     "lv": 62,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m005",
     "lv": 63,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 17,
   "rate": 2114
  },
  {
   "id": "seed_092",
   "name": "しずかなナギ",
   "hero": "hero_dark",
   "party": [
    {
     "sp": "m002",
     "lv": 57,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m065",
     "lv": 57,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m052",
     "lv": 58,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 5,
   "rate": 1238
  },
  {
   "id": "seed_093",
   "name": "きんいろのケンタ",
   "hero": "hero_poison",
   "party": [
    {
     "sp": "m007",
     "lv": 60,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m075",
     "lv": 57,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m014",
     "lv": 57,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 7,
   "rate": 1354
  },
  {
   "id": "seed_094",
   "name": "かぜのシズカ",
   "hero": "hero_poison",
   "party": [
    {
     "sp": "m250",
     "lv": 62,
     "moves": null,
     "shiny": true,
     "held": null
    },
    {
     "sp": "m285",
     "lv": 62,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m062",
     "lv": 60,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 14,
   "rate": 1854
  },
  {
   "id": "seed_095",
   "name": "あかつきのフミヤ",
   "hero": "hero_fighting",
   "party": [
    {
     "sp": "m055",
     "lv": 56,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m002",
     "lv": 58,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m074",
     "lv": 56,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 2,
   "rate": 1086
  },
  {
   "id": "seed_096",
   "name": "ほしぞらのリン",
   "hero": "hero_poison",
   "party": [
    {
     "sp": "m015",
     "lv": 56,
     "moves": null,
     "shiny": true,
     "held": null
    },
    {
     "sp": "m004",
     "lv": 52,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m065",
     "lv": 56,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 0,
   "rate": 1000
  },
  {
   "id": "seed_097",
   "name": "ねっけつトオル",
   "hero": "hero_water",
   "party": [
    {
     "sp": "m032",
     "lv": 71,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m170",
     "lv": 70,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m009",
     "lv": 72,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 36,
   "rate": 4384
  },
  {
   "id": "seed_098",
   "name": "あかつきのレイナ",
   "hero": "hero_flying",
   "party": [
    {
     "sp": "m168",
     "lv": 55,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m172",
     "lv": 58,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m244",
     "lv": 57,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 3,
   "rate": 1134
  },
  {
   "id": "seed_099",
   "name": "ねっけつライト",
   "hero": "hero_ground",
   "party": [
    {
     "sp": "m039",
     "lv": 59,
     "moves": null,
     "shiny": true,
     "held": null
    },
    {
     "sp": "m093",
     "lv": 59,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m054",
     "lv": 62,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 18,
   "rate": 2206
  },
  {
   "id": "seed_100",
   "name": "あかつきのアカリ",
   "hero": "hero_fighting",
   "party": [
    {
     "sp": "m095",
     "lv": 64,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m284",
     "lv": 67,
     "moves": null,
     "shiny": false,
     "held": null
    },
    {
     "sp": "m211",
     "lv": 64,
     "moves": null,
     "shiny": false,
     "held": null
    }
   ],
   "floor": 24,
   "rate": 2824
  }
 ],
 "gachaChars": [
  {
   "id": "gc_normal_01",
   "type": "normal",
   "name": "アキラ",
   "title": "和風の人間",
   "race": "人間",
   "theme": "和風",
   "gender": "m",
   "rarity": "UR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_normal_01_face.webp?v=4",
    "full": "img/people/gc_normal_01_full.webp?v=4",
    "back": "img/people/gc_normal_01_back.webp?v=4",
    "walk": "img/people/gc_normal_01_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_normal_01_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_normal_02",
   "type": "normal",
   "name": "レイナ",
   "title": "中華風の狐獣人",
   "race": "狐獣人",
   "theme": "中華風",
   "gender": "f",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_normal_02_face.webp?v=4",
    "full": "img/people/gc_normal_02_full.webp?v=4",
    "back": "img/people/gc_normal_02_back.webp?v=4",
    "walk": "img/people/gc_normal_02_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_normal_02_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_normal_03",
   "type": "normal",
   "name": "ガクト",
   "title": "近未来のエルフ",
   "race": "エルフ",
   "theme": "近未来",
   "gender": "m",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_normal_03_face.webp?v=4",
    "full": "img/people/gc_normal_03_full.webp?v=4",
    "back": "img/people/gc_normal_03_back.webp?v=4",
    "walk": "img/people/gc_normal_03_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_normal_03_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_normal_04",
   "type": "normal",
   "name": "ハヤオ",
   "title": "島国風のドワーフ",
   "race": "ドワーフ",
   "theme": "島国風",
   "gender": "m",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_normal_04_face.webp?v=4",
    "full": "img/people/gc_normal_04_full.webp?v=4",
    "back": "img/people/gc_normal_04_back.webp?v=4",
    "walk": "img/people/gc_normal_04_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_normal_04_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_normal_05",
   "type": "normal",
   "name": "ハヅキ",
   "title": "砂漠の民族衣装の竜人",
   "race": "竜人",
   "theme": "砂漠の民族衣装",
   "gender": "f",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_normal_05_face.webp?v=4",
    "full": "img/people/gc_normal_05_full.webp?v=4",
    "back": "img/people/gc_normal_05_back.webp?v=4",
    "walk": "img/people/gc_normal_05_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_normal_05_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_normal_06",
   "type": "normal",
   "name": "ナギ",
   "title": "北欧風の人間",
   "race": "人間",
   "theme": "北欧風",
   "gender": "f",
   "rarity": "SSR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_normal_06_face.webp?v=4",
    "full": "img/people/gc_normal_06_full.webp?v=4",
    "back": "img/people/gc_normal_06_back.webp?v=4",
    "walk": "img/people/gc_normal_06_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_normal_06_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_normal_07",
   "type": "normal",
   "name": "ルイ",
   "title": "古代地中海風の鳥獣人",
   "race": "鳥獣人",
   "theme": "古代地中海風",
   "gender": "m",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_normal_07_face.webp?v=4",
    "full": "img/people/gc_normal_07_full.webp?v=4",
    "back": "img/people/gc_normal_07_back.webp?v=4",
    "walk": "img/people/gc_normal_07_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_normal_07_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_normal_08",
   "type": "normal",
   "name": "サキ",
   "title": "西洋冒険者の兎獣人",
   "race": "兎獣人",
   "theme": "西洋冒険者",
   "gender": "f",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_normal_08_face.webp?v=4",
    "full": "img/people/gc_normal_08_full.webp?v=4",
    "back": "img/people/gc_normal_08_back.webp?v=4",
    "walk": "img/people/gc_normal_08_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_normal_08_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_normal_09",
   "type": "normal",
   "name": "モモ",
   "title": "南アジア風の鬼人",
   "race": "鬼人",
   "theme": "南アジア風",
   "gender": "f",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_normal_09_face.webp?v=4",
    "full": "img/people/gc_normal_09_full.webp?v=4",
    "back": "img/people/gc_normal_09_back.webp?v=4",
    "walk": "img/people/gc_normal_09_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_normal_09_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_normal_10",
   "type": "normal",
   "name": "マユ",
   "title": "韓国風の人間",
   "race": "人間",
   "theme": "韓国風",
   "gender": "f",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_normal_10_face.webp?v=4",
    "full": "img/people/gc_normal_10_full.webp?v=4",
    "back": "img/people/gc_normal_10_back.webp?v=4",
    "walk": "img/people/gc_normal_10_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_normal_10_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_fire_01",
   "type": "fire",
   "name": "テツ",
   "title": "西洋冒険者の人間",
   "race": "人間",
   "theme": "西洋冒険者",
   "gender": "m",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_fire_01_face.webp?v=4",
    "full": "img/people/gc_fire_01_full.webp?v=4",
    "back": "img/people/gc_fire_01_back.webp?v=4",
    "walk": "img/people/gc_fire_01_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_fire_01_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_fire_02",
   "type": "fire",
   "name": "ハナ",
   "title": "南アジア風の狼獣人",
   "race": "狼獣人",
   "theme": "南アジア風",
   "gender": "f",
   "rarity": "SSR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_fire_02_face.webp?v=4",
    "full": "img/people/gc_fire_02_full.webp?v=4",
    "back": "img/people/gc_fire_02_back.webp?v=4",
    "walk": "img/people/gc_fire_02_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_fire_02_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_fire_03",
   "type": "fire",
   "name": "ユキ",
   "title": "韓国風のエルフ",
   "race": "エルフ",
   "theme": "韓国風",
   "gender": "f",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_fire_03_face.webp?v=4",
    "full": "img/people/gc_fire_03_full.webp?v=4",
    "back": "img/people/gc_fire_03_back.webp?v=4",
    "walk": "img/people/gc_fire_03_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_fire_03_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_fire_04",
   "type": "fire",
   "name": "ツバサ",
   "title": "和風のドワーフ",
   "race": "ドワーフ",
   "theme": "和風",
   "gender": "m",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_fire_04_face.webp?v=4",
    "full": "img/people/gc_fire_04_full.webp?v=4",
    "back": "img/people/gc_fire_04_back.webp?v=4",
    "walk": "img/people/gc_fire_04_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_fire_04_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_fire_05",
   "type": "fire",
   "name": "ワカバ",
   "title": "中華風の竜人",
   "race": "竜人",
   "theme": "中華風",
   "gender": "f",
   "rarity": "UR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_fire_05_face.webp?v=4",
    "full": "img/people/gc_fire_05_full.webp?v=4",
    "back": "img/people/gc_fire_05_back.webp?v=4",
    "walk": "img/people/gc_fire_05_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_fire_05_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_fire_06",
   "type": "fire",
   "name": "チエ",
   "title": "近未来の人間",
   "race": "人間",
   "theme": "近未来",
   "gender": "f",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_fire_06_face.webp?v=4",
    "full": "img/people/gc_fire_06_full.webp?v=4",
    "back": "img/people/gc_fire_06_back.webp?v=4",
    "walk": "img/people/gc_fire_06_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_fire_06_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_fire_07",
   "type": "fire",
   "name": "キョウヘイ",
   "title": "島国風の鳥獣人",
   "race": "鳥獣人",
   "theme": "島国風",
   "gender": "m",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_fire_07_face.webp?v=4",
    "full": "img/people/gc_fire_07_full.webp?v=4",
    "back": "img/people/gc_fire_07_back.webp?v=4",
    "walk": "img/people/gc_fire_07_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_fire_07_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_fire_08",
   "type": "fire",
   "name": "ヘイタ",
   "title": "砂漠の民族衣装の鹿獣人",
   "race": "鹿獣人",
   "theme": "砂漠の民族衣装",
   "gender": "m",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_fire_08_face.webp?v=4",
    "full": "img/people/gc_fire_08_full.webp?v=4",
    "back": "img/people/gc_fire_08_back.webp?v=4",
    "walk": "img/people/gc_fire_08_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_fire_08_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_fire_09",
   "type": "fire",
   "name": "ヨウコ",
   "title": "北欧風のオーク",
   "race": "オーク",
   "theme": "北欧風",
   "gender": "f",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_fire_09_face.webp?v=4",
    "full": "img/people/gc_fire_09_full.webp?v=4",
    "back": "img/people/gc_fire_09_back.webp?v=4",
    "walk": "img/people/gc_fire_09_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_fire_09_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_fire_10",
   "type": "fire",
   "name": "ケイ",
   "title": "古代地中海風の両生人",
   "race": "両生人",
   "theme": "古代地中海風",
   "gender": "m",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_fire_10_face.webp?v=4",
    "full": "img/people/gc_fire_10_full.webp?v=4",
    "back": "img/people/gc_fire_10_back.webp?v=4",
    "walk": "img/people/gc_fire_10_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_fire_10_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_water_01",
   "type": "water",
   "name": "フミヤ",
   "title": "砂漠の民族衣装の人間",
   "race": "人間",
   "theme": "砂漠の民族衣装",
   "gender": "m",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_water_01_face.webp?v=4",
    "full": "img/people/gc_water_01_full.webp?v=4",
    "back": "img/people/gc_water_01_back.webp?v=4",
    "walk": "img/people/gc_water_01_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_water_01_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_water_02",
   "type": "water",
   "name": "カエデ",
   "title": "北欧風の猫獣人",
   "race": "猫獣人",
   "theme": "北欧風",
   "gender": "f",
   "rarity": "UR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_water_02_face.webp?v=4",
    "full": "img/people/gc_water_02_full.webp?v=4",
    "back": "img/people/gc_water_02_back.webp?v=4",
    "walk": "img/people/gc_water_02_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_water_02_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_water_03",
   "type": "water",
   "name": "ミオ",
   "title": "古代地中海風のエルフ",
   "race": "エルフ",
   "theme": "古代地中海風",
   "gender": "f",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_water_03_face.webp?v=4",
    "full": "img/people/gc_water_03_full.webp?v=4",
    "back": "img/people/gc_water_03_back.webp?v=4",
    "walk": "img/people/gc_water_03_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_water_03_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_water_04",
   "type": "water",
   "name": "タクミ",
   "title": "西洋冒険者のドワーフ",
   "race": "ドワーフ",
   "theme": "西洋冒険者",
   "gender": "m",
   "rarity": "SSR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_water_04_face.webp?v=4",
    "full": "img/people/gc_water_04_full.webp?v=4",
    "back": "img/people/gc_water_04_back.webp?v=4",
    "walk": "img/people/gc_water_04_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_water_04_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_water_05",
   "type": "water",
   "name": "ハジメ",
   "title": "南アジア風の竜人",
   "race": "竜人",
   "theme": "南アジア風",
   "gender": "m",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_water_05_face.webp?v=4",
    "full": "img/people/gc_water_05_full.webp?v=4",
    "back": "img/people/gc_water_05_back.webp?v=4",
    "walk": "img/people/gc_water_05_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_water_05_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_water_06",
   "type": "water",
   "name": "ユイ",
   "title": "韓国風の人間",
   "race": "人間",
   "theme": "韓国風",
   "gender": "f",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_water_06_face.webp?v=4",
    "full": "img/people/gc_water_06_full.webp?v=4",
    "back": "img/people/gc_water_06_back.webp?v=4",
    "walk": "img/people/gc_water_06_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_water_06_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_water_07",
   "type": "water",
   "name": "マサト",
   "title": "和風の鳥獣人",
   "race": "鳥獣人",
   "theme": "和風",
   "gender": "m",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_water_07_face.webp?v=4",
    "full": "img/people/gc_water_07_full.webp?v=4",
    "back": "img/people/gc_water_07_back.webp?v=4",
    "walk": "img/people/gc_water_07_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_water_07_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_water_08",
   "type": "water",
   "name": "ヒロ",
   "title": "中華風の兎獣人",
   "race": "兎獣人",
   "theme": "中華風",
   "gender": "m",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_water_08_face.webp?v=4",
    "full": "img/people/gc_water_08_full.webp?v=4",
    "back": "img/people/gc_water_08_back.webp?v=4",
    "walk": "img/people/gc_water_08_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_water_08_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_water_09",
   "type": "water",
   "name": "ニナ",
   "title": "近未来の蜥蜴人",
   "race": "蜥蜴人",
   "theme": "近未来",
   "gender": "f",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_water_09_face.webp?v=4",
    "full": "img/people/gc_water_09_full.webp?v=4",
    "back": "img/people/gc_water_09_back.webp?v=4",
    "walk": "img/people/gc_water_09_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_water_09_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_water_10",
   "type": "water",
   "name": "ミソラ",
   "title": "島国風の人間",
   "race": "人間",
   "theme": "島国風",
   "gender": "f",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_water_10_face.webp?v=4",
    "full": "img/people/gc_water_10_full.webp?v=4",
    "back": "img/people/gc_water_10_back.webp?v=4",
    "walk": "img/people/gc_water_10_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_water_10_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_grass_01",
   "type": "grass",
   "name": "ユズル",
   "title": "南アジア風の人間",
   "race": "人間",
   "theme": "南アジア風",
   "gender": "m",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_grass_01_face.webp?v=4",
    "full": "img/people/gc_grass_01_full.webp?v=4",
    "back": "img/people/gc_grass_01_back.webp?v=4",
    "walk": "img/people/gc_grass_01_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_grass_01_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_grass_02",
   "type": "grass",
   "name": "チヒロ",
   "title": "韓国風の狼獣人",
   "race": "狼獣人",
   "theme": "韓国風",
   "gender": "m",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_grass_02_face.webp?v=4",
    "full": "img/people/gc_grass_02_full.webp?v=4",
    "back": "img/people/gc_grass_02_back.webp?v=4",
    "walk": "img/people/gc_grass_02_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_grass_02_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_grass_03",
   "type": "grass",
   "name": "クルミ",
   "title": "和風のエルフ",
   "race": "エルフ",
   "theme": "和風",
   "gender": "f",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_grass_03_face.webp?v=4",
    "full": "img/people/gc_grass_03_full.webp?v=4",
    "back": "img/people/gc_grass_03_back.webp?v=4",
    "walk": "img/people/gc_grass_03_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_grass_03_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_grass_04",
   "type": "grass",
   "name": "ナツミ",
   "title": "中華風のドワーフ",
   "race": "ドワーフ",
   "theme": "中華風",
   "gender": "f",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_grass_04_face.webp?v=4",
    "full": "img/people/gc_grass_04_full.webp?v=4",
    "back": "img/people/gc_grass_04_back.webp?v=4",
    "walk": "img/people/gc_grass_04_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_grass_04_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_grass_05",
   "type": "grass",
   "name": "タロウ",
   "title": "近未来の竜人",
   "race": "竜人",
   "theme": "近未来",
   "gender": "m",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_grass_05_face.webp?v=4",
    "full": "img/people/gc_grass_05_full.webp?v=4",
    "back": "img/people/gc_grass_05_back.webp?v=4",
    "walk": "img/people/gc_grass_05_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_grass_05_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_grass_06",
   "type": "grass",
   "name": "アヤ",
   "title": "島国風の人間",
   "race": "人間",
   "theme": "島国風",
   "gender": "f",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_grass_06_face.webp?v=4",
    "full": "img/people/gc_grass_06_full.webp?v=4",
    "back": "img/people/gc_grass_06_back.webp?v=4",
    "walk": "img/people/gc_grass_06_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_grass_06_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_grass_07",
   "type": "grass",
   "name": "セナ",
   "title": "砂漠の民族衣装の鳥獣人",
   "race": "鳥獣人",
   "theme": "砂漠の民族衣装",
   "gender": "f",
   "rarity": "UR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_grass_07_face.webp?v=4",
    "full": "img/people/gc_grass_07_full.webp?v=4",
    "back": "img/people/gc_grass_07_back.webp?v=4",
    "walk": "img/people/gc_grass_07_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_grass_07_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_grass_08",
   "type": "grass",
   "name": "ソウタ",
   "title": "北欧風の兎獣人",
   "race": "兎獣人",
   "theme": "北欧風",
   "gender": "m",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_grass_08_face.webp?v=4",
    "full": "img/people/gc_grass_08_full.webp?v=4",
    "back": "img/people/gc_grass_08_back.webp?v=4",
    "walk": "img/people/gc_grass_08_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_grass_08_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_grass_09",
   "type": "grass",
   "name": "カズマ",
   "title": "古代地中海風のオーク",
   "race": "オーク",
   "theme": "古代地中海風",
   "gender": "m",
   "rarity": "SSR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_grass_09_face.webp?v=4",
    "full": "img/people/gc_grass_09_full.webp?v=4",
    "back": "img/people/gc_grass_09_back.webp?v=4",
    "walk": "img/people/gc_grass_09_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_grass_09_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_grass_10",
   "type": "grass",
   "name": "サヤカ",
   "title": "西洋冒険者の人間",
   "race": "人間",
   "theme": "西洋冒険者",
   "gender": "f",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_grass_10_face.webp?v=4",
    "full": "img/people/gc_grass_10_full.webp?v=4",
    "back": "img/people/gc_grass_10_back.webp?v=4",
    "walk": "img/people/gc_grass_10_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_grass_10_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_electric_01",
   "type": "electric",
   "name": "タイガ",
   "title": "中華風の人間",
   "race": "人間",
   "theme": "中華風",
   "gender": "m",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_electric_01_face.webp?v=4",
    "full": "img/people/gc_electric_01_full.webp?v=4",
    "back": "img/people/gc_electric_01_back.webp?v=4",
    "walk": "img/people/gc_electric_01_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_electric_01_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_electric_02",
   "type": "electric",
   "name": "スバル",
   "title": "近未来の狐獣人",
   "race": "狐獣人",
   "theme": "近未来",
   "gender": "m",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_electric_02_face.webp?v=4",
    "full": "img/people/gc_electric_02_full.webp?v=4",
    "back": "img/people/gc_electric_02_back.webp?v=4",
    "walk": "img/people/gc_electric_02_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_electric_02_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_electric_03",
   "type": "electric",
   "name": "フウカ",
   "title": "島国風のエルフ",
   "race": "エルフ",
   "theme": "島国風",
   "gender": "f",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_electric_03_face.webp?v=4",
    "full": "img/people/gc_electric_03_full.webp?v=4",
    "back": "img/people/gc_electric_03_back.webp?v=4",
    "walk": "img/people/gc_electric_03_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_electric_03_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_electric_04",
   "type": "electric",
   "name": "シュン",
   "title": "砂漠の民族衣装のドワーフ",
   "race": "ドワーフ",
   "theme": "砂漠の民族衣装",
   "gender": "m",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_electric_04_face.webp?v=4",
    "full": "img/people/gc_electric_04_full.webp?v=4",
    "back": "img/people/gc_electric_04_back.webp?v=4",
    "walk": "img/people/gc_electric_04_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_electric_04_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_electric_05",
   "type": "electric",
   "name": "ユウト",
   "title": "北欧風の竜人",
   "race": "竜人",
   "theme": "北欧風",
   "gender": "m",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_electric_05_face.webp?v=4",
    "full": "img/people/gc_electric_05_full.webp?v=4",
    "back": "img/people/gc_electric_05_back.webp?v=4",
    "walk": "img/people/gc_electric_05_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_electric_05_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_electric_06",
   "type": "electric",
   "name": "ハルナ",
   "title": "古代地中海風の人間",
   "race": "人間",
   "theme": "古代地中海風",
   "gender": "f",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_electric_06_face.webp?v=4",
    "full": "img/people/gc_electric_06_full.webp?v=4",
    "back": "img/people/gc_electric_06_back.webp?v=4",
    "walk": "img/people/gc_electric_06_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_electric_06_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_electric_07",
   "type": "electric",
   "name": "ネネ",
   "title": "西洋冒険者の鳥獣人",
   "race": "鳥獣人",
   "theme": "西洋冒険者",
   "gender": "f",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_electric_07_face.webp?v=4",
    "full": "img/people/gc_electric_07_full.webp?v=4",
    "back": "img/people/gc_electric_07_back.webp?v=4",
    "walk": "img/people/gc_electric_07_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_electric_07_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_electric_08",
   "type": "electric",
   "name": "カイ",
   "title": "南アジア風の鹿獣人",
   "race": "鹿獣人",
   "theme": "南アジア風",
   "gender": "m",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_electric_08_face.webp?v=4",
    "full": "img/people/gc_electric_08_full.webp?v=4",
    "back": "img/people/gc_electric_08_back.webp?v=4",
    "walk": "img/people/gc_electric_08_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_electric_08_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_electric_09",
   "type": "electric",
   "name": "ユウナ",
   "title": "韓国風の鬼人",
   "race": "鬼人",
   "theme": "韓国風",
   "gender": "f",
   "rarity": "SSR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_electric_09_face.webp?v=4",
    "full": "img/people/gc_electric_09_full.webp?v=4",
    "back": "img/people/gc_electric_09_back.webp?v=4",
    "walk": "img/people/gc_electric_09_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_electric_09_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_electric_10",
   "type": "electric",
   "name": "ムサシ",
   "title": "和風の両生人",
   "race": "両生人",
   "theme": "和風",
   "gender": "m",
   "rarity": "UR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_electric_10_face.webp?v=4",
    "full": "img/people/gc_electric_10_full.webp?v=4",
    "back": "img/people/gc_electric_10_back.webp?v=4",
    "walk": "img/people/gc_electric_10_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_electric_10_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_ice_01",
   "type": "ice",
   "name": "ソノコ",
   "title": "北欧風の人間",
   "race": "人間",
   "theme": "北欧風",
   "gender": "f",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_ice_01_face.webp?v=4",
    "full": "img/people/gc_ice_01_full.webp?v=4",
    "back": "img/people/gc_ice_01_back.webp?v=4",
    "walk": "img/people/gc_ice_01_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_ice_01_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_ice_02",
   "type": "ice",
   "name": "ミナト",
   "title": "古代地中海風の猫獣人",
   "race": "猫獣人",
   "theme": "古代地中海風",
   "gender": "m",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_ice_02_face.webp?v=4",
    "full": "img/people/gc_ice_02_full.webp?v=4",
    "back": "img/people/gc_ice_02_back.webp?v=4",
    "walk": "img/people/gc_ice_02_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_ice_02_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_ice_03",
   "type": "ice",
   "name": "アカリ",
   "title": "西洋冒険者のエルフ",
   "race": "エルフ",
   "theme": "西洋冒険者",
   "gender": "f",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_ice_03_face.webp?v=4",
    "full": "img/people/gc_ice_03_full.webp?v=4",
    "back": "img/people/gc_ice_03_back.webp?v=4",
    "walk": "img/people/gc_ice_03_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_ice_03_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_ice_04",
   "type": "ice",
   "name": "リン",
   "title": "南アジア風のドワーフ",
   "race": "ドワーフ",
   "theme": "南アジア風",
   "gender": "f",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_ice_04_face.webp?v=4",
    "full": "img/people/gc_ice_04_full.webp?v=4",
    "back": "img/people/gc_ice_04_back.webp?v=4",
    "walk": "img/people/gc_ice_04_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_ice_04_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_ice_05",
   "type": "ice",
   "name": "ワタリ",
   "title": "韓国風の竜人",
   "race": "竜人",
   "theme": "韓国風",
   "gender": "m",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_ice_05_face.webp?v=4",
    "full": "img/people/gc_ice_05_full.webp?v=4",
    "back": "img/people/gc_ice_05_back.webp?v=4",
    "walk": "img/people/gc_ice_05_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_ice_05_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_ice_06",
   "type": "ice",
   "name": "トオル",
   "title": "和風の人間",
   "race": "人間",
   "theme": "和風",
   "gender": "m",
   "rarity": "SSR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_ice_06_face.webp?v=4",
    "full": "img/people/gc_ice_06_full.webp?v=4",
    "back": "img/people/gc_ice_06_back.webp?v=4",
    "walk": "img/people/gc_ice_06_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_ice_06_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_ice_07",
   "type": "ice",
   "name": "マリ",
   "title": "中華風の鳥獣人",
   "race": "鳥獣人",
   "theme": "中華風",
   "gender": "f",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_ice_07_face.webp?v=4",
    "full": "img/people/gc_ice_07_full.webp?v=4",
    "back": "img/people/gc_ice_07_back.webp?v=4",
    "walk": "img/people/gc_ice_07_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_ice_07_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_ice_08",
   "type": "ice",
   "name": "ナオキ",
   "title": "近未来の鹿獣人",
   "race": "鹿獣人",
   "theme": "近未来",
   "gender": "m",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_ice_08_face.webp?v=4",
    "full": "img/people/gc_ice_08_full.webp?v=4",
    "back": "img/people/gc_ice_08_back.webp?v=4",
    "walk": "img/people/gc_ice_08_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_ice_08_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_ice_09",
   "type": "ice",
   "name": "エイタ",
   "title": "島国風の蜥蜴人",
   "race": "蜥蜴人",
   "theme": "島国風",
   "gender": "m",
   "rarity": "UR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_ice_09_face.webp?v=4",
    "full": "img/people/gc_ice_09_full.webp?v=4",
    "back": "img/people/gc_ice_09_back.webp?v=4",
    "walk": "img/people/gc_ice_09_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_ice_09_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_ice_10",
   "type": "ice",
   "name": "ホノカ",
   "title": "砂漠の民族衣装の両生人",
   "race": "両生人",
   "theme": "砂漠の民族衣装",
   "gender": "f",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_ice_10_face.webp?v=4",
    "full": "img/people/gc_ice_10_full.webp?v=4",
    "back": "img/people/gc_ice_10_back.webp?v=4",
    "walk": "img/people/gc_ice_10_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_ice_10_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_fighting_01",
   "type": "fighting",
   "name": "ツムギ",
   "title": "近未来の人間",
   "race": "人間",
   "theme": "近未来",
   "gender": "f",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_fighting_01_face.webp?v=4",
    "full": "img/people/gc_fighting_01_full.webp?v=4",
    "back": "img/people/gc_fighting_01_back.webp?v=4",
    "walk": "img/people/gc_fighting_01_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_fighting_01_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_fighting_02",
   "type": "fighting",
   "name": "シゲキ",
   "title": "島国風の狐獣人",
   "race": "狐獣人",
   "theme": "島国風",
   "gender": "m",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_fighting_02_face.webp?v=4",
    "full": "img/people/gc_fighting_02_full.webp?v=4",
    "back": "img/people/gc_fighting_02_back.webp?v=4",
    "walk": "img/people/gc_fighting_02_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_fighting_02_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_fighting_03",
   "type": "fighting",
   "name": "ミツオ",
   "title": "砂漠の民族衣装のエルフ",
   "race": "エルフ",
   "theme": "砂漠の民族衣装",
   "gender": "m",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_fighting_03_face.webp?v=4",
    "full": "img/people/gc_fighting_03_full.webp?v=4",
    "back": "img/people/gc_fighting_03_back.webp?v=4",
    "walk": "img/people/gc_fighting_03_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_fighting_03_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_fighting_04",
   "type": "fighting",
   "name": "メイ",
   "title": "北欧風のドワーフ",
   "race": "ドワーフ",
   "theme": "北欧風",
   "gender": "f",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_fighting_04_face.webp?v=4",
    "full": "img/people/gc_fighting_04_full.webp?v=4",
    "back": "img/people/gc_fighting_04_back.webp?v=4",
    "walk": "img/people/gc_fighting_04_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_fighting_04_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_fighting_05",
   "type": "fighting",
   "name": "ケンタ",
   "title": "古代地中海風の竜人",
   "race": "竜人",
   "theme": "古代地中海風",
   "gender": "m",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_fighting_05_face.webp?v=4",
    "full": "img/people/gc_fighting_05_full.webp?v=4",
    "back": "img/people/gc_fighting_05_back.webp?v=4",
    "walk": "img/people/gc_fighting_05_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_fighting_05_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_fighting_06",
   "type": "fighting",
   "name": "セイヤ",
   "title": "西洋冒険者の人間",
   "race": "人間",
   "theme": "西洋冒険者",
   "gender": "m",
   "rarity": "SSR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_fighting_06_face.webp?v=4",
    "full": "img/people/gc_fighting_06_full.webp?v=4",
    "back": "img/people/gc_fighting_06_back.webp?v=4",
    "walk": "img/people/gc_fighting_06_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_fighting_06_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_fighting_07",
   "type": "fighting",
   "name": "ナナ",
   "title": "南アジア風の鳥獣人",
   "race": "鳥獣人",
   "theme": "南アジア風",
   "gender": "f",
   "rarity": "UR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_fighting_07_face.webp?v=4",
    "full": "img/people/gc_fighting_07_full.webp?v=4",
    "back": "img/people/gc_fighting_07_back.webp?v=4",
    "walk": "img/people/gc_fighting_07_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_fighting_07_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_fighting_08",
   "type": "fighting",
   "name": "シオリ",
   "title": "韓国風の兎獣人",
   "race": "兎獣人",
   "theme": "韓国風",
   "gender": "f",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_fighting_08_face.webp?v=4",
    "full": "img/people/gc_fighting_08_full.webp?v=4",
    "back": "img/people/gc_fighting_08_back.webp?v=4",
    "walk": "img/people/gc_fighting_08_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_fighting_08_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_fighting_09",
   "type": "fighting",
   "name": "ショウ",
   "title": "和風の鬼人",
   "race": "鬼人",
   "theme": "和風",
   "gender": "m",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_fighting_09_face.webp?v=4",
    "full": "img/people/gc_fighting_09_full.webp?v=4",
    "back": "img/people/gc_fighting_09_back.webp?v=4",
    "walk": "img/people/gc_fighting_09_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_fighting_09_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_fighting_10",
   "type": "fighting",
   "name": "ルナ",
   "title": "中華風の人間",
   "race": "人間",
   "theme": "中華風",
   "gender": "f",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_fighting_10_face.webp?v=4",
    "full": "img/people/gc_fighting_10_full.webp?v=4",
    "back": "img/people/gc_fighting_10_back.webp?v=4",
    "walk": "img/people/gc_fighting_10_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_fighting_10_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_poison_01",
   "type": "poison",
   "name": "ウタ",
   "title": "韓国風の人間",
   "race": "人間",
   "theme": "韓国風",
   "gender": "f",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_poison_01_face.webp?v=4",
    "full": "img/people/gc_poison_01_full.webp?v=4",
    "back": "img/people/gc_poison_01_back.webp?v=4",
    "walk": "img/people/gc_poison_01_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_poison_01_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_poison_02",
   "type": "poison",
   "name": "マサオ",
   "title": "和風の狼獣人",
   "race": "狼獣人",
   "theme": "和風",
   "gender": "m",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_poison_02_face.webp?v=4",
    "full": "img/people/gc_poison_02_full.webp?v=4",
    "back": "img/people/gc_poison_02_back.webp?v=4",
    "walk": "img/people/gc_poison_02_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_poison_02_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_poison_03",
   "type": "poison",
   "name": "リョウ",
   "title": "中華風のエルフ",
   "race": "エルフ",
   "theme": "中華風",
   "gender": "m",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_poison_03_face.webp?v=4",
    "full": "img/people/gc_poison_03_full.webp?v=4",
    "back": "img/people/gc_poison_03_back.webp?v=4",
    "walk": "img/people/gc_poison_03_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_poison_03_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_poison_04",
   "type": "poison",
   "name": "サクラ",
   "title": "近未来のドワーフ",
   "race": "ドワーフ",
   "theme": "近未来",
   "gender": "f",
   "rarity": "SSR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_poison_04_face.webp?v=4",
    "full": "img/people/gc_poison_04_full.webp?v=4",
    "back": "img/people/gc_poison_04_back.webp?v=4",
    "walk": "img/people/gc_poison_04_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_poison_04_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_poison_05",
   "type": "poison",
   "name": "スズ",
   "title": "島国風の竜人",
   "race": "竜人",
   "theme": "島国風",
   "gender": "f",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_poison_05_face.webp?v=4",
    "full": "img/people/gc_poison_05_full.webp?v=4",
    "back": "img/people/gc_poison_05_back.webp?v=4",
    "walk": "img/people/gc_poison_05_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_poison_05_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_poison_06",
   "type": "poison",
   "name": "ゲンタ",
   "title": "砂漠の民族衣装の人間",
   "race": "人間",
   "theme": "砂漠の民族衣装",
   "gender": "m",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_poison_06_face.webp?v=4",
    "full": "img/people/gc_poison_06_full.webp?v=4",
    "back": "img/people/gc_poison_06_back.webp?v=4",
    "walk": "img/people/gc_poison_06_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_poison_06_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_poison_07",
   "type": "poison",
   "name": "エミ",
   "title": "北欧風の鳥獣人",
   "race": "鳥獣人",
   "theme": "北欧風",
   "gender": "f",
   "rarity": "UR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_poison_07_face.webp?v=4",
    "full": "img/people/gc_poison_07_full.webp?v=4",
    "back": "img/people/gc_poison_07_back.webp?v=4",
    "walk": "img/people/gc_poison_07_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_poison_07_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_poison_08",
   "type": "poison",
   "name": "キョウコ",
   "title": "古代地中海風の鹿獣人",
   "race": "鹿獣人",
   "theme": "古代地中海風",
   "gender": "f",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_poison_08_face.webp?v=4",
    "full": "img/people/gc_poison_08_full.webp?v=4",
    "back": "img/people/gc_poison_08_back.webp?v=4",
    "walk": "img/people/gc_poison_08_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_poison_08_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_poison_09",
   "type": "poison",
   "name": "ジロウ",
   "title": "西洋冒険者のオーク",
   "race": "オーク",
   "theme": "西洋冒険者",
   "gender": "m",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_poison_09_face.webp?v=4",
    "full": "img/people/gc_poison_09_full.webp?v=4",
    "back": "img/people/gc_poison_09_back.webp?v=4",
    "walk": "img/people/gc_poison_09_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_poison_09_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_poison_10",
   "type": "poison",
   "name": "ライト",
   "title": "南アジア風の両生人",
   "race": "両生人",
   "theme": "南アジア風",
   "gender": "m",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_poison_10_face.webp?v=4",
    "full": "img/people/gc_poison_10_full.webp?v=4",
    "back": "img/people/gc_poison_10_back.webp?v=4",
    "walk": "img/people/gc_poison_10_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_poison_10_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_ground_01",
   "type": "ground",
   "name": "シズカ",
   "title": "古代地中海風の人間",
   "race": "人間",
   "theme": "古代地中海風",
   "gender": "f",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_ground_01_face.webp?v=4",
    "full": "img/people/gc_ground_01_full.webp?v=4",
    "back": "img/people/gc_ground_01_back.webp?v=4",
    "walk": "img/people/gc_ground_01_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_ground_01_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_ground_02",
   "type": "ground",
   "name": "ココロ",
   "title": "西洋冒険者の猫獣人",
   "race": "猫獣人",
   "theme": "西洋冒険者",
   "gender": "f",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_ground_02_face.webp?v=4",
    "full": "img/people/gc_ground_02_full.webp?v=4",
    "back": "img/people/gc_ground_02_back.webp?v=4",
    "walk": "img/people/gc_ground_02_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_ground_02_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_ground_03",
   "type": "ground",
   "name": "ゴロウ",
   "title": "南アジア風のエルフ",
   "race": "エルフ",
   "theme": "南アジア風",
   "gender": "m",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_ground_03_face.webp?v=4",
    "full": "img/people/gc_ground_03_full.webp?v=4",
    "back": "img/people/gc_ground_03_back.webp?v=4",
    "walk": "img/people/gc_ground_03_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_ground_03_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_ground_04",
   "type": "ground",
   "name": "アオバ",
   "title": "韓国風のドワーフ",
   "race": "ドワーフ",
   "theme": "韓国風",
   "gender": "f",
   "rarity": "UR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_ground_04_face.webp?v=4",
    "full": "img/people/gc_ground_04_full.webp?v=4",
    "back": "img/people/gc_ground_04_back.webp?v=4",
    "walk": "img/people/gc_ground_04_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_ground_04_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_ground_05",
   "type": "ground",
   "name": "ミドリ",
   "title": "和風の竜人",
   "race": "竜人",
   "theme": "和風",
   "gender": "f",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_ground_05_face.webp?v=4",
    "full": "img/people/gc_ground_05_full.webp?v=4",
    "back": "img/people/gc_ground_05_back.webp?v=4",
    "walk": "img/people/gc_ground_05_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_ground_05_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_ground_06",
   "type": "ground",
   "name": "ノブ",
   "title": "中華風の人間",
   "race": "人間",
   "theme": "中華風",
   "gender": "m",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_ground_06_face.webp?v=4",
    "full": "img/people/gc_ground_06_full.webp?v=4",
    "back": "img/people/gc_ground_06_back.webp?v=4",
    "walk": "img/people/gc_ground_06_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_ground_06_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_ground_07",
   "type": "ground",
   "name": "イッセイ",
   "title": "近未来の鳥獣人",
   "race": "鳥獣人",
   "theme": "近未来",
   "gender": "m",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_ground_07_face.webp?v=4",
    "full": "img/people/gc_ground_07_full.webp?v=4",
    "back": "img/people/gc_ground_07_back.webp?v=4",
    "walk": "img/people/gc_ground_07_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_ground_07_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_ground_08",
   "type": "ground",
   "name": "カオリ",
   "title": "島国風の兎獣人",
   "race": "兎獣人",
   "theme": "島国風",
   "gender": "f",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_ground_08_face.webp?v=4",
    "full": "img/people/gc_ground_08_full.webp?v=4",
    "back": "img/people/gc_ground_08_back.webp?v=4",
    "walk": "img/people/gc_ground_08_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_ground_08_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_ground_09",
   "type": "ground",
   "name": "アラタ",
   "title": "砂漠の民族衣装の蜥蜴人",
   "race": "蜥蜴人",
   "theme": "砂漠の民族衣装",
   "gender": "m",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_ground_09_face.webp?v=4",
    "full": "img/people/gc_ground_09_full.webp?v=4",
    "back": "img/people/gc_ground_09_back.webp?v=4",
    "walk": "img/people/gc_ground_09_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_ground_09_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_ground_10",
   "type": "ground",
   "name": "トモヤ",
   "title": "北欧風の人間",
   "race": "人間",
   "theme": "北欧風",
   "gender": "m",
   "rarity": "SSR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_ground_10_face.webp?v=4",
    "full": "img/people/gc_ground_10_full.webp?v=4",
    "back": "img/people/gc_ground_10_back.webp?v=4",
    "walk": "img/people/gc_ground_10_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_ground_10_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_flying_01",
   "type": "flying",
   "name": "アスカ",
   "title": "島国風の人間",
   "race": "人間",
   "theme": "島国風",
   "gender": "f",
   "rarity": "UR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_flying_01_face.webp?v=4",
    "full": "img/people/gc_flying_01_full.webp?v=4",
    "back": "img/people/gc_flying_01_back.webp?v=4",
    "walk": "img/people/gc_flying_01_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_flying_01_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_flying_02",
   "type": "flying",
   "name": "イズミ",
   "title": "砂漠の民族衣装の狐獣人",
   "race": "狐獣人",
   "theme": "砂漠の民族衣装",
   "gender": "f",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_flying_02_face.webp?v=4",
    "full": "img/people/gc_flying_02_full.webp?v=4",
    "back": "img/people/gc_flying_02_back.webp?v=4",
    "walk": "img/people/gc_flying_02_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_flying_02_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_flying_03",
   "type": "flying",
   "name": "ダイスケ",
   "title": "北欧風のエルフ",
   "race": "エルフ",
   "theme": "北欧風",
   "gender": "m",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_flying_03_face.webp?v=4",
    "full": "img/people/gc_flying_03_full.webp?v=4",
    "back": "img/people/gc_flying_03_back.webp?v=4",
    "walk": "img/people/gc_flying_03_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_flying_03_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_flying_04",
   "type": "flying",
   "name": "ヒカル",
   "title": "古代地中海風のドワーフ",
   "race": "ドワーフ",
   "theme": "古代地中海風",
   "gender": "m",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_flying_04_face.webp?v=4",
    "full": "img/people/gc_flying_04_full.webp?v=4",
    "back": "img/people/gc_flying_04_back.webp?v=4",
    "walk": "img/people/gc_flying_04_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_flying_04_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_flying_05",
   "type": "flying",
   "name": "ヒナ",
   "title": "西洋冒険者の竜人",
   "race": "竜人",
   "theme": "西洋冒険者",
   "gender": "f",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_flying_05_face.webp?v=4",
    "full": "img/people/gc_flying_05_full.webp?v=4",
    "back": "img/people/gc_flying_05_back.webp?v=4",
    "walk": "img/people/gc_flying_05_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_flying_05_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_flying_06",
   "type": "flying",
   "name": "コウジ",
   "title": "南アジア風の人間",
   "race": "人間",
   "theme": "南アジア風",
   "gender": "m",
   "rarity": "SSR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_flying_06_face.webp?v=4",
    "full": "img/people/gc_flying_06_full.webp?v=4",
    "back": "img/people/gc_flying_06_back.webp?v=4",
    "walk": "img/people/gc_flying_06_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_flying_06_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_flying_07",
   "type": "flying",
   "name": "ユウゴ",
   "title": "韓国風の鳥獣人",
   "race": "鳥獣人",
   "theme": "韓国風",
   "gender": "m",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_flying_07_face.webp?v=4",
    "full": "img/people/gc_flying_07_full.webp?v=4",
    "back": "img/people/gc_flying_07_back.webp?v=4",
    "walk": "img/people/gc_flying_07_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_flying_07_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_flying_08",
   "type": "flying",
   "name": "リオ",
   "title": "和風の鹿獣人",
   "race": "鹿獣人",
   "theme": "和風",
   "gender": "f",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_flying_08_face.webp?v=4",
    "full": "img/people/gc_flying_08_full.webp?v=4",
    "back": "img/people/gc_flying_08_back.webp?v=4",
    "walk": "img/people/gc_flying_08_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_flying_08_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_flying_09",
   "type": "flying",
   "name": "ヤヨイ",
   "title": "中華風の鬼人",
   "race": "鬼人",
   "theme": "中華風",
   "gender": "f",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_flying_09_face.webp?v=4",
    "full": "img/people/gc_flying_09_full.webp?v=4",
    "back": "img/people/gc_flying_09_back.webp?v=4",
    "walk": "img/people/gc_flying_09_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_flying_09_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_flying_10",
   "type": "flying",
   "name": "エリ",
   "title": "近未来の両生人",
   "race": "両生人",
   "theme": "近未来",
   "gender": "f",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_flying_10_face.webp?v=4",
    "full": "img/people/gc_flying_10_full.webp?v=4",
    "back": "img/people/gc_flying_10_back.webp?v=4",
    "walk": "img/people/gc_flying_10_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_flying_10_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_psychic_01",
   "type": "psychic",
   "name": "レン",
   "title": "和風の人間",
   "race": "人間",
   "theme": "和風",
   "gender": "m",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_psychic_01_face.webp?v=4",
    "full": "img/people/gc_psychic_01_full.webp?v=4",
    "back": "img/people/gc_psychic_01_back.webp?v=4",
    "walk": "img/people/gc_psychic_01_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_psychic_01_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_psychic_02",
   "type": "psychic",
   "name": "リサ",
   "title": "中華風の狼獣人",
   "race": "狼獣人",
   "theme": "中華風",
   "gender": "f",
   "rarity": "UR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_psychic_02_face.webp?v=4",
    "full": "img/people/gc_psychic_02_full.webp?v=4",
    "back": "img/people/gc_psychic_02_back.webp?v=4",
    "walk": "img/people/gc_psychic_02_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_psychic_02_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_psychic_03",
   "type": "psychic",
   "name": "ノボル",
   "title": "近未来のエルフ",
   "race": "エルフ",
   "theme": "近未来",
   "gender": "m",
   "rarity": "SSR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_psychic_03_face.webp?v=4",
    "full": "img/people/gc_psychic_03_full.webp?v=4",
    "back": "img/people/gc_psychic_03_back.webp?v=4",
    "walk": "img/people/gc_psychic_03_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_psychic_03_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_psychic_04",
   "type": "psychic",
   "name": "ヤマト",
   "title": "島国風のドワーフ",
   "race": "ドワーフ",
   "theme": "島国風",
   "gender": "m",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_psychic_04_face.webp?v=4",
    "full": "img/people/gc_psychic_04_full.webp?v=4",
    "back": "img/people/gc_psychic_04_back.webp?v=4",
    "walk": "img/people/gc_psychic_04_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_psychic_04_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_psychic_05",
   "type": "psychic",
   "name": "ミキ",
   "title": "砂漠の民族衣装の竜人",
   "race": "竜人",
   "theme": "砂漠の民族衣装",
   "gender": "f",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_psychic_05_face.webp?v=4",
    "full": "img/people/gc_psychic_05_full.webp?v=4",
    "back": "img/people/gc_psychic_05_back.webp?v=4",
    "walk": "img/people/gc_psychic_05_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_psychic_05_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_psychic_06",
   "type": "psychic",
   "name": "コハク",
   "title": "北欧風の人間",
   "race": "人間",
   "theme": "北欧風",
   "gender": "f",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_psychic_06_face.webp?v=4",
    "full": "img/people/gc_psychic_06_full.webp?v=4",
    "back": "img/people/gc_psychic_06_back.webp?v=4",
    "walk": "img/people/gc_psychic_06_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_psychic_06_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_psychic_07",
   "type": "psychic",
   "name": "ヒナタ",
   "title": "古代地中海風の鳥獣人",
   "race": "鳥獣人",
   "theme": "古代地中海風",
   "gender": "m",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_psychic_07_face.webp?v=4",
    "full": "img/people/gc_psychic_07_full.webp?v=4",
    "back": "img/people/gc_psychic_07_back.webp?v=4",
    "walk": "img/people/gc_psychic_07_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_psychic_07_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_psychic_08",
   "type": "psychic",
   "name": "タマキ",
   "title": "西洋冒険者の兎獣人",
   "race": "兎獣人",
   "theme": "西洋冒険者",
   "gender": "f",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_psychic_08_face.webp?v=4",
    "full": "img/people/gc_psychic_08_full.webp?v=4",
    "back": "img/people/gc_psychic_08_back.webp?v=4",
    "walk": "img/people/gc_psychic_08_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_psychic_08_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_psychic_09",
   "type": "psychic",
   "name": "カナ",
   "title": "南アジア風のオーク",
   "race": "オーク",
   "theme": "南アジア風",
   "gender": "f",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_psychic_09_face.webp?v=4",
    "full": "img/people/gc_psychic_09_full.webp?v=4",
    "back": "img/people/gc_psychic_09_back.webp?v=4",
    "walk": "img/people/gc_psychic_09_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_psychic_09_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_psychic_10",
   "type": "psychic",
   "name": "ヨシオ",
   "title": "韓国風の人間",
   "race": "人間",
   "theme": "韓国風",
   "gender": "m",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_psychic_10_face.webp?v=4",
    "full": "img/people/gc_psychic_10_full.webp?v=4",
    "back": "img/people/gc_psychic_10_back.webp?v=4",
    "walk": "img/people/gc_psychic_10_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_psychic_10_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_bug_01",
   "type": "bug",
   "name": "マコト",
   "title": "西洋冒険者の人間",
   "race": "人間",
   "theme": "西洋冒険者",
   "gender": "m",
   "rarity": "UR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_bug_01_face.webp?v=4",
    "full": "img/people/gc_bug_01_full.webp?v=4",
    "back": "img/people/gc_bug_01_back.webp?v=4",
    "walk": "img/people/gc_bug_01_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_bug_01_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_bug_02",
   "type": "bug",
   "name": "トワ",
   "title": "南アジア風の猫獣人",
   "race": "猫獣人",
   "theme": "南アジア風",
   "gender": "f",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_bug_02_face.webp?v=4",
    "full": "img/people/gc_bug_02_full.webp?v=4",
    "back": "img/people/gc_bug_02_back.webp?v=4",
    "walk": "img/people/gc_bug_02_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_bug_02_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_bug_03",
   "type": "bug",
   "name": "ナギ",
   "title": "韓国風のエルフ",
   "race": "エルフ",
   "theme": "韓国風",
   "gender": "f",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_bug_03_face.webp?v=4",
    "full": "img/people/gc_bug_03_full.webp?v=4",
    "back": "img/people/gc_bug_03_back.webp?v=4",
    "walk": "img/people/gc_bug_03_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_bug_03_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_bug_04",
   "type": "bug",
   "name": "ノブ",
   "title": "和風のドワーフ",
   "race": "ドワーフ",
   "theme": "和風",
   "gender": "m",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_bug_04_face.webp?v=4",
    "full": "img/people/gc_bug_04_full.webp?v=4",
    "back": "img/people/gc_bug_04_back.webp?v=4",
    "walk": "img/people/gc_bug_04_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_bug_04_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_bug_05",
   "type": "bug",
   "name": "アオバ",
   "title": "中華風の竜人",
   "race": "竜人",
   "theme": "中華風",
   "gender": "f",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_bug_05_face.webp?v=4",
    "full": "img/people/gc_bug_05_full.webp?v=4",
    "back": "img/people/gc_bug_05_back.webp?v=4",
    "walk": "img/people/gc_bug_05_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_bug_05_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_bug_06",
   "type": "bug",
   "name": "ノゾミ",
   "title": "近未来の人間",
   "race": "人間",
   "theme": "近未来",
   "gender": "f",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_bug_06_face.webp?v=4",
    "full": "img/people/gc_bug_06_full.webp?v=4",
    "back": "img/people/gc_bug_06_back.webp?v=4",
    "walk": "img/people/gc_bug_06_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_bug_06_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_bug_07",
   "type": "bug",
   "name": "ノブ",
   "title": "島国風の鳥獣人",
   "race": "鳥獣人",
   "theme": "島国風",
   "gender": "m",
   "rarity": "SSR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_bug_07_face.webp?v=4",
    "full": "img/people/gc_bug_07_full.webp?v=4",
    "back": "img/people/gc_bug_07_back.webp?v=4",
    "walk": "img/people/gc_bug_07_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_bug_07_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_bug_08",
   "type": "bug",
   "name": "シュン",
   "title": "砂漠の民族衣装の鹿獣人",
   "race": "鹿獣人",
   "theme": "砂漠の民族衣装",
   "gender": "m",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_bug_08_face.webp?v=4",
    "full": "img/people/gc_bug_08_full.webp?v=4",
    "back": "img/people/gc_bug_08_back.webp?v=4",
    "walk": "img/people/gc_bug_08_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_bug_08_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_bug_09",
   "type": "bug",
   "name": "ユウナ",
   "title": "北欧風の蜥蜴人",
   "race": "蜥蜴人",
   "theme": "北欧風",
   "gender": "f",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_bug_09_face.webp?v=4",
    "full": "img/people/gc_bug_09_full.webp?v=4",
    "back": "img/people/gc_bug_09_back.webp?v=4",
    "walk": "img/people/gc_bug_09_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_bug_09_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_bug_10",
   "type": "bug",
   "name": "テツ",
   "title": "古代地中海風の両生人",
   "race": "両生人",
   "theme": "古代地中海風",
   "gender": "m",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_bug_10_face.webp?v=4",
    "full": "img/people/gc_bug_10_full.webp?v=4",
    "back": "img/people/gc_bug_10_back.webp?v=4",
    "walk": "img/people/gc_bug_10_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_bug_10_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_rock_01",
   "type": "rock",
   "name": "リク",
   "title": "砂漠の民族衣装の人間",
   "race": "人間",
   "theme": "砂漠の民族衣装",
   "gender": "m",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_rock_01_face.webp?v=4",
    "full": "img/people/gc_rock_01_full.webp?v=4",
    "back": "img/people/gc_rock_01_back.webp?v=4",
    "walk": "img/people/gc_rock_01_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_rock_01_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_rock_02",
   "type": "rock",
   "name": "チカ",
   "title": "北欧風の狐獣人",
   "race": "狐獣人",
   "theme": "北欧風",
   "gender": "f",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_rock_02_face.webp?v=4",
    "full": "img/people/gc_rock_02_full.webp?v=4",
    "back": "img/people/gc_rock_02_back.webp?v=4",
    "walk": "img/people/gc_rock_02_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_rock_02_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_rock_03",
   "type": "rock",
   "name": "ヒマリ",
   "title": "古代地中海風のエルフ",
   "race": "エルフ",
   "theme": "古代地中海風",
   "gender": "f",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_rock_03_face.webp?v=4",
    "full": "img/people/gc_rock_03_full.webp?v=4",
    "back": "img/people/gc_rock_03_back.webp?v=4",
    "walk": "img/people/gc_rock_03_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_rock_03_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_rock_04",
   "type": "rock",
   "name": "マコト",
   "title": "西洋冒険者のドワーフ",
   "race": "ドワーフ",
   "theme": "西洋冒険者",
   "gender": "m",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_rock_04_face.webp?v=4",
    "full": "img/people/gc_rock_04_full.webp?v=4",
    "back": "img/people/gc_rock_04_back.webp?v=4",
    "walk": "img/people/gc_rock_04_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_rock_04_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_rock_05",
   "type": "rock",
   "name": "コタロウ",
   "title": "南アジア風の竜人",
   "race": "竜人",
   "theme": "南アジア風",
   "gender": "m",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_rock_05_face.webp?v=4",
    "full": "img/people/gc_rock_05_full.webp?v=4",
    "back": "img/people/gc_rock_05_back.webp?v=4",
    "walk": "img/people/gc_rock_05_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_rock_05_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_rock_06",
   "type": "rock",
   "name": "ツムギ",
   "title": "韓国風の人間",
   "race": "人間",
   "theme": "韓国風",
   "gender": "f",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_rock_06_face.webp?v=4",
    "full": "img/people/gc_rock_06_full.webp?v=4",
    "back": "img/people/gc_rock_06_back.webp?v=4",
    "walk": "img/people/gc_rock_06_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_rock_06_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_rock_07",
   "type": "rock",
   "name": "レン",
   "title": "和風の鳥獣人",
   "race": "鳥獣人",
   "theme": "和風",
   "gender": "m",
   "rarity": "SSR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_rock_07_face.webp?v=4",
    "full": "img/people/gc_rock_07_full.webp?v=4",
    "back": "img/people/gc_rock_07_back.webp?v=4",
    "walk": "img/people/gc_rock_07_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_rock_07_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_rock_08",
   "type": "rock",
   "name": "カイ",
   "title": "中華風の兎獣人",
   "race": "兎獣人",
   "theme": "中華風",
   "gender": "m",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_rock_08_face.webp?v=4",
    "full": "img/people/gc_rock_08_full.webp?v=4",
    "back": "img/people/gc_rock_08_back.webp?v=4",
    "walk": "img/people/gc_rock_08_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_rock_08_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_rock_09",
   "type": "rock",
   "name": "ユウナ",
   "title": "近未来の鬼人",
   "race": "鬼人",
   "theme": "近未来",
   "gender": "f",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_rock_09_face.webp?v=4",
    "full": "img/people/gc_rock_09_full.webp?v=4",
    "back": "img/people/gc_rock_09_back.webp?v=4",
    "walk": "img/people/gc_rock_09_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_rock_09_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_rock_10",
   "type": "rock",
   "name": "シズカ",
   "title": "島国風の人間",
   "race": "人間",
   "theme": "島国風",
   "gender": "f",
   "rarity": "UR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_rock_10_face.webp?v=4",
    "full": "img/people/gc_rock_10_full.webp?v=4",
    "back": "img/people/gc_rock_10_back.webp?v=4",
    "walk": "img/people/gc_rock_10_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_rock_10_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_ghost_01",
   "type": "ghost",
   "name": "フミヤ",
   "title": "中華風の人間",
   "race": "人間",
   "theme": "中華風",
   "gender": "m",
   "rarity": "UR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_ghost_01_face.webp?v=4",
    "full": "img/people/gc_ghost_01_full.webp?v=4",
    "back": "img/people/gc_ghost_01_back.webp?v=4",
    "walk": "img/people/gc_ghost_01_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_ghost_01_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_ghost_02",
   "type": "ghost",
   "name": "キョウヘイ",
   "title": "近未来の狼獣人",
   "race": "狼獣人",
   "theme": "近未来",
   "gender": "m",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_ghost_02_face.webp?v=4",
    "full": "img/people/gc_ghost_02_full.webp?v=4",
    "back": "img/people/gc_ghost_02_back.webp?v=4",
    "walk": "img/people/gc_ghost_02_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_ghost_02_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_ghost_03",
   "type": "ghost",
   "name": "タマキ",
   "title": "島国風のエルフ",
   "race": "エルフ",
   "theme": "島国風",
   "gender": "f",
   "rarity": "SSR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_ghost_03_face.webp?v=4",
    "full": "img/people/gc_ghost_03_full.webp?v=4",
    "back": "img/people/gc_ghost_03_back.webp?v=4",
    "walk": "img/people/gc_ghost_03_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_ghost_03_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_ghost_04",
   "type": "ghost",
   "name": "シゲキ",
   "title": "砂漠の民族衣装のドワーフ",
   "race": "ドワーフ",
   "theme": "砂漠の民族衣装",
   "gender": "m",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_ghost_04_face.webp?v=4",
    "full": "img/people/gc_ghost_04_full.webp?v=4",
    "back": "img/people/gc_ghost_04_back.webp?v=4",
    "walk": "img/people/gc_ghost_04_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_ghost_04_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_ghost_05",
   "type": "ghost",
   "name": "マコト",
   "title": "北欧風の竜人",
   "race": "竜人",
   "theme": "北欧風",
   "gender": "m",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_ghost_05_face.webp?v=4",
    "full": "img/people/gc_ghost_05_full.webp?v=4",
    "back": "img/people/gc_ghost_05_back.webp?v=4",
    "walk": "img/people/gc_ghost_05_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_ghost_05_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_ghost_06",
   "type": "ghost",
   "name": "リサ",
   "title": "古代地中海風の人間",
   "race": "人間",
   "theme": "古代地中海風",
   "gender": "f",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_ghost_06_face.webp?v=4",
    "full": "img/people/gc_ghost_06_full.webp?v=4",
    "back": "img/people/gc_ghost_06_back.webp?v=4",
    "walk": "img/people/gc_ghost_06_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_ghost_06_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_ghost_07",
   "type": "ghost",
   "name": "ヒナ",
   "title": "西洋冒険者の鳥獣人",
   "race": "鳥獣人",
   "theme": "西洋冒険者",
   "gender": "f",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_ghost_07_face.webp?v=4",
    "full": "img/people/gc_ghost_07_full.webp?v=4",
    "back": "img/people/gc_ghost_07_back.webp?v=4",
    "walk": "img/people/gc_ghost_07_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_ghost_07_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_ghost_08",
   "type": "ghost",
   "name": "ユズル",
   "title": "南アジア風の鹿獣人",
   "race": "鹿獣人",
   "theme": "南アジア風",
   "gender": "m",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_ghost_08_face.webp?v=4",
    "full": "img/people/gc_ghost_08_full.webp?v=4",
    "back": "img/people/gc_ghost_08_back.webp?v=4",
    "walk": "img/people/gc_ghost_08_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_ghost_08_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_ghost_09",
   "type": "ghost",
   "name": "ココロ",
   "title": "韓国風のオーク",
   "race": "オーク",
   "theme": "韓国風",
   "gender": "f",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_ghost_09_face.webp?v=4",
    "full": "img/people/gc_ghost_09_full.webp?v=4",
    "back": "img/people/gc_ghost_09_back.webp?v=4",
    "walk": "img/people/gc_ghost_09_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_ghost_09_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_ghost_10",
   "type": "ghost",
   "name": "ソノコ",
   "title": "和風の両生人",
   "race": "両生人",
   "theme": "和風",
   "gender": "f",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_ghost_10_face.webp?v=4",
    "full": "img/people/gc_ghost_10_full.webp?v=4",
    "back": "img/people/gc_ghost_10_back.webp?v=4",
    "walk": "img/people/gc_ghost_10_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_ghost_10_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_dragon_01",
   "type": "dragon",
   "name": "ゲンタ",
   "title": "南アジア風の人間",
   "race": "人間",
   "theme": "南アジア風",
   "gender": "m",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_dragon_01_face.webp?v=4",
    "full": "img/people/gc_dragon_01_full.webp?v=4",
    "back": "img/people/gc_dragon_01_back.webp?v=4",
    "walk": "img/people/gc_dragon_01_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_dragon_01_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_dragon_02",
   "type": "dragon",
   "name": "ミツオ",
   "title": "韓国風の猫獣人",
   "race": "猫獣人",
   "theme": "韓国風",
   "gender": "m",
   "rarity": "UR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_dragon_02_face.webp?v=4",
    "full": "img/people/gc_dragon_02_full.webp?v=4",
    "back": "img/people/gc_dragon_02_back.webp?v=4",
    "walk": "img/people/gc_dragon_02_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_dragon_02_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_dragon_03",
   "type": "dragon",
   "name": "シオリ",
   "title": "和風のエルフ",
   "race": "エルフ",
   "theme": "和風",
   "gender": "f",
   "rarity": "SSR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_dragon_03_face.webp?v=4",
    "full": "img/people/gc_dragon_03_full.webp?v=4",
    "back": "img/people/gc_dragon_03_back.webp?v=4",
    "walk": "img/people/gc_dragon_03_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_dragon_03_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_dragon_04",
   "type": "dragon",
   "name": "イズミ",
   "title": "中華風のドワーフ",
   "race": "ドワーフ",
   "theme": "中華風",
   "gender": "f",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_dragon_04_face.webp?v=4",
    "full": "img/people/gc_dragon_04_full.webp?v=4",
    "back": "img/people/gc_dragon_04_back.webp?v=4",
    "walk": "img/people/gc_dragon_04_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_dragon_04_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_dragon_05",
   "type": "dragon",
   "name": "ユウゴ",
   "title": "近未来の竜人",
   "race": "竜人",
   "theme": "近未来",
   "gender": "m",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_dragon_05_face.webp?v=4",
    "full": "img/people/gc_dragon_05_full.webp?v=4",
    "back": "img/people/gc_dragon_05_back.webp?v=4",
    "walk": "img/people/gc_dragon_05_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_dragon_05_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_dragon_06",
   "type": "dragon",
   "name": "ナツミ",
   "title": "島国風の人間",
   "race": "人間",
   "theme": "島国風",
   "gender": "f",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_dragon_06_face.webp?v=4",
    "full": "img/people/gc_dragon_06_full.webp?v=4",
    "back": "img/people/gc_dragon_06_back.webp?v=4",
    "walk": "img/people/gc_dragon_06_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_dragon_06_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_dragon_07",
   "type": "dragon",
   "name": "ユキ",
   "title": "砂漠の民族衣装の鳥獣人",
   "race": "鳥獣人",
   "theme": "砂漠の民族衣装",
   "gender": "f",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_dragon_07_face.webp?v=4",
    "full": "img/people/gc_dragon_07_full.webp?v=4",
    "back": "img/people/gc_dragon_07_back.webp?v=4",
    "walk": "img/people/gc_dragon_07_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_dragon_07_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_dragon_08",
   "type": "dragon",
   "name": "ワタリ",
   "title": "北欧風の兎獣人",
   "race": "兎獣人",
   "theme": "北欧風",
   "gender": "m",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_dragon_08_face.webp?v=4",
    "full": "img/people/gc_dragon_08_full.webp?v=4",
    "back": "img/people/gc_dragon_08_back.webp?v=4",
    "walk": "img/people/gc_dragon_08_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_dragon_08_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_dragon_09",
   "type": "dragon",
   "name": "ユズル",
   "title": "古代地中海風の蜥蜴人",
   "race": "蜥蜴人",
   "theme": "古代地中海風",
   "gender": "m",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_dragon_09_face.webp?v=4",
    "full": "img/people/gc_dragon_09_full.webp?v=4",
    "back": "img/people/gc_dragon_09_back.webp?v=4",
    "walk": "img/people/gc_dragon_09_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_dragon_09_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_dragon_10",
   "type": "dragon",
   "name": "チカ",
   "title": "西洋冒険者の人間",
   "race": "人間",
   "theme": "西洋冒険者",
   "gender": "f",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_dragon_10_face.webp?v=4",
    "full": "img/people/gc_dragon_10_full.webp?v=4",
    "back": "img/people/gc_dragon_10_back.webp?v=4",
    "walk": "img/people/gc_dragon_10_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_dragon_10_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_dark_01",
   "type": "dark",
   "name": "アオバ",
   "title": "北欧風の人間",
   "race": "人間",
   "theme": "北欧風",
   "gender": "f",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_dark_01_face.webp?v=4",
    "full": "img/people/gc_dark_01_full.webp?v=4",
    "back": "img/people/gc_dark_01_back.webp?v=4",
    "walk": "img/people/gc_dark_01_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_dark_01_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_dark_02",
   "type": "dark",
   "name": "ノブ",
   "title": "古代地中海風の狐獣人",
   "race": "狐獣人",
   "theme": "古代地中海風",
   "gender": "m",
   "rarity": "SSR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_dark_02_face.webp?v=4",
    "full": "img/people/gc_dark_02_full.webp?v=4",
    "back": "img/people/gc_dark_02_back.webp?v=4",
    "walk": "img/people/gc_dark_02_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_dark_02_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_dark_03",
   "type": "dark",
   "name": "サキ",
   "title": "西洋冒険者のエルフ",
   "race": "エルフ",
   "theme": "西洋冒険者",
   "gender": "f",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_dark_03_face.webp?v=4",
    "full": "img/people/gc_dark_03_full.webp?v=4",
    "back": "img/people/gc_dark_03_back.webp?v=4",
    "walk": "img/people/gc_dark_03_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_dark_03_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_dark_04",
   "type": "dark",
   "name": "ノゾミ",
   "title": "南アジア風のドワーフ",
   "race": "ドワーフ",
   "theme": "南アジア風",
   "gender": "f",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_dark_04_face.webp?v=4",
    "full": "img/people/gc_dark_04_full.webp?v=4",
    "back": "img/people/gc_dark_04_back.webp?v=4",
    "walk": "img/people/gc_dark_04_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_dark_04_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_dark_05",
   "type": "dark",
   "name": "ユウト",
   "title": "韓国風の竜人",
   "race": "竜人",
   "theme": "韓国風",
   "gender": "m",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_dark_05_face.webp?v=4",
    "full": "img/people/gc_dark_05_full.webp?v=4",
    "back": "img/people/gc_dark_05_back.webp?v=4",
    "walk": "img/people/gc_dark_05_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_dark_05_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_dark_06",
   "type": "dark",
   "name": "コウジ",
   "title": "和風の人間",
   "race": "人間",
   "theme": "和風",
   "gender": "m",
   "rarity": "UR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_dark_06_face.webp?v=4",
    "full": "img/people/gc_dark_06_full.webp?v=4",
    "back": "img/people/gc_dark_06_back.webp?v=4",
    "walk": "img/people/gc_dark_06_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_dark_06_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_dark_07",
   "type": "dark",
   "name": "ミオ",
   "title": "中華風の鳥獣人",
   "race": "鳥獣人",
   "theme": "中華風",
   "gender": "f",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_dark_07_face.webp?v=4",
    "full": "img/people/gc_dark_07_full.webp?v=4",
    "back": "img/people/gc_dark_07_back.webp?v=4",
    "walk": "img/people/gc_dark_07_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_dark_07_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_dark_08",
   "type": "dark",
   "name": "ソウタ",
   "title": "近未来の鹿獣人",
   "race": "鹿獣人",
   "theme": "近未来",
   "gender": "m",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_dark_08_face.webp?v=4",
    "full": "img/people/gc_dark_08_full.webp?v=4",
    "back": "img/people/gc_dark_08_back.webp?v=4",
    "walk": "img/people/gc_dark_08_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_dark_08_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_dark_09",
   "type": "dark",
   "name": "タクミ",
   "title": "島国風の鬼人",
   "race": "鬼人",
   "theme": "島国風",
   "gender": "m",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_dark_09_face.webp?v=4",
    "full": "img/people/gc_dark_09_full.webp?v=4",
    "back": "img/people/gc_dark_09_back.webp?v=4",
    "walk": "img/people/gc_dark_09_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_dark_09_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_dark_10",
   "type": "dark",
   "name": "テツ",
   "title": "砂漠の民族衣装の両生人",
   "race": "両生人",
   "theme": "砂漠の民族衣装",
   "gender": "m",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_dark_10_face.webp?v=4",
    "full": "img/people/gc_dark_10_full.webp?v=4",
    "back": "img/people/gc_dark_10_back.webp?v=4",
    "walk": "img/people/gc_dark_10_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_dark_10_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_steel_01",
   "type": "steel",
   "name": "アスカ",
   "title": "近未来の人間",
   "race": "人間",
   "theme": "近未来",
   "gender": "f",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_steel_01_face.webp?v=4",
    "full": "img/people/gc_steel_01_full.webp?v=4",
    "back": "img/people/gc_steel_01_back.webp?v=4",
    "walk": "img/people/gc_steel_01_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_steel_01_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_steel_02",
   "type": "steel",
   "name": "リョウ",
   "title": "島国風の狼獣人",
   "race": "狼獣人",
   "theme": "島国風",
   "gender": "m",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_steel_02_face.webp?v=4",
    "full": "img/people/gc_steel_02_full.webp?v=4",
    "back": "img/people/gc_steel_02_back.webp?v=4",
    "walk": "img/people/gc_steel_02_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_steel_02_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_steel_03",
   "type": "steel",
   "name": "カズマ",
   "title": "砂漠の民族衣装のエルフ",
   "race": "エルフ",
   "theme": "砂漠の民族衣装",
   "gender": "m",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_steel_03_face.webp?v=4",
    "full": "img/people/gc_steel_03_full.webp?v=4",
    "back": "img/people/gc_steel_03_back.webp?v=4",
    "walk": "img/people/gc_steel_03_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_steel_03_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_steel_04",
   "type": "steel",
   "name": "トワ",
   "title": "北欧風のドワーフ",
   "race": "ドワーフ",
   "theme": "北欧風",
   "gender": "f",
   "rarity": "SSR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_steel_04_face.webp?v=4",
    "full": "img/people/gc_steel_04_full.webp?v=4",
    "back": "img/people/gc_steel_04_back.webp?v=4",
    "walk": "img/people/gc_steel_04_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_steel_04_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_steel_05",
   "type": "steel",
   "name": "ソウタ",
   "title": "古代地中海風の竜人",
   "race": "竜人",
   "theme": "古代地中海風",
   "gender": "m",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_steel_05_face.webp?v=4",
    "full": "img/people/gc_steel_05_full.webp?v=4",
    "back": "img/people/gc_steel_05_back.webp?v=4",
    "walk": "img/people/gc_steel_05_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_steel_05_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_steel_06",
   "type": "steel",
   "name": "ヒナタ",
   "title": "西洋冒険者の人間",
   "race": "人間",
   "theme": "西洋冒険者",
   "gender": "m",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_steel_06_face.webp?v=4",
    "full": "img/people/gc_steel_06_full.webp?v=4",
    "back": "img/people/gc_steel_06_back.webp?v=4",
    "walk": "img/people/gc_steel_06_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_steel_06_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_steel_07",
   "type": "steel",
   "name": "マリ",
   "title": "南アジア風の鳥獣人",
   "race": "鳥獣人",
   "theme": "南アジア風",
   "gender": "f",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_steel_07_face.webp?v=4",
    "full": "img/people/gc_steel_07_full.webp?v=4",
    "back": "img/people/gc_steel_07_back.webp?v=4",
    "walk": "img/people/gc_steel_07_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_steel_07_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_steel_08",
   "type": "steel",
   "name": "サキ",
   "title": "韓国風の兎獣人",
   "race": "兎獣人",
   "theme": "韓国風",
   "gender": "f",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_steel_08_face.webp?v=4",
    "full": "img/people/gc_steel_08_full.webp?v=4",
    "back": "img/people/gc_steel_08_back.webp?v=4",
    "walk": "img/people/gc_steel_08_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_steel_08_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_steel_09",
   "type": "steel",
   "name": "ショウ",
   "title": "和風のオーク",
   "race": "オーク",
   "theme": "和風",
   "gender": "m",
   "rarity": "UR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_steel_09_face.webp?v=4",
    "full": "img/people/gc_steel_09_full.webp?v=4",
    "back": "img/people/gc_steel_09_back.webp?v=4",
    "walk": "img/people/gc_steel_09_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_steel_09_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_steel_10",
   "type": "steel",
   "name": "マリ",
   "title": "中華風の人間",
   "race": "人間",
   "theme": "中華風",
   "gender": "f",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_steel_10_face.webp?v=4",
    "full": "img/people/gc_steel_10_full.webp?v=4",
    "back": "img/people/gc_steel_10_back.webp?v=4",
    "walk": "img/people/gc_steel_10_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_steel_10_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_fairy_01",
   "type": "fairy",
   "name": "ココロ",
   "title": "韓国風の人間",
   "race": "人間",
   "theme": "韓国風",
   "gender": "f",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_fairy_01_face.webp?v=4",
    "full": "img/people/gc_fairy_01_full.webp?v=4",
    "back": "img/people/gc_fairy_01_back.webp?v=4",
    "walk": "img/people/gc_fairy_01_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_fairy_01_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_fairy_02",
   "type": "fairy",
   "name": "カズマ",
   "title": "和風の猫獣人",
   "race": "猫獣人",
   "theme": "和風",
   "gender": "m",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_fairy_02_face.webp?v=4",
    "full": "img/people/gc_fairy_02_full.webp?v=4",
    "back": "img/people/gc_fairy_02_back.webp?v=4",
    "walk": "img/people/gc_fairy_02_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_fairy_02_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_fairy_03",
   "type": "fairy",
   "name": "アラタ",
   "title": "中華風のエルフ",
   "race": "エルフ",
   "theme": "中華風",
   "gender": "m",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_fairy_03_face.webp?v=4",
    "full": "img/people/gc_fairy_03_full.webp?v=4",
    "back": "img/people/gc_fairy_03_back.webp?v=4",
    "walk": "img/people/gc_fairy_03_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_fairy_03_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_fairy_04",
   "type": "fairy",
   "name": "タマキ",
   "title": "近未来のドワーフ",
   "race": "ドワーフ",
   "theme": "近未来",
   "gender": "f",
   "rarity": "R",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_fairy_04_face.webp?v=4",
    "full": "img/people/gc_fairy_04_full.webp?v=4",
    "back": "img/people/gc_fairy_04_back.webp?v=4",
    "walk": "img/people/gc_fairy_04_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_fairy_04_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_fairy_05",
   "type": "fairy",
   "name": "サキ",
   "title": "島国風の竜人",
   "race": "竜人",
   "theme": "島国風",
   "gender": "f",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_fairy_05_face.webp?v=4",
    "full": "img/people/gc_fairy_05_full.webp?v=4",
    "back": "img/people/gc_fairy_05_back.webp?v=4",
    "walk": "img/people/gc_fairy_05_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_fairy_05_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_fairy_06",
   "type": "fairy",
   "name": "マサト",
   "title": "砂漠の民族衣装の人間",
   "race": "人間",
   "theme": "砂漠の民族衣装",
   "gender": "m",
   "rarity": "UR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_fairy_06_face.webp?v=4",
    "full": "img/people/gc_fairy_06_full.webp?v=4",
    "back": "img/people/gc_fairy_06_back.webp?v=4",
    "walk": "img/people/gc_fairy_06_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_fairy_06_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_fairy_07",
   "type": "fairy",
   "name": "ヤヨイ",
   "title": "北欧風の鳥獣人",
   "race": "鳥獣人",
   "theme": "北欧風",
   "gender": "f",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_fairy_07_face.webp?v=4",
    "full": "img/people/gc_fairy_07_full.webp?v=4",
    "back": "img/people/gc_fairy_07_back.webp?v=4",
    "walk": "img/people/gc_fairy_07_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_fairy_07_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_fairy_08",
   "type": "fairy",
   "name": "ハナ",
   "title": "古代地中海風の鹿獣人",
   "race": "鹿獣人",
   "theme": "古代地中海風",
   "gender": "f",
   "rarity": "SR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_fairy_08_face.webp?v=4",
    "full": "img/people/gc_fairy_08_full.webp?v=4",
    "back": "img/people/gc_fairy_08_back.webp?v=4",
    "walk": "img/people/gc_fairy_08_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_fairy_08_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_fairy_09",
   "type": "fairy",
   "name": "ユウゴ",
   "title": "西洋冒険者の蜥蜴人",
   "race": "蜥蜴人",
   "theme": "西洋冒険者",
   "gender": "m",
   "rarity": "SSR",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_fairy_09_face.webp?v=4",
    "full": "img/people/gc_fairy_09_full.webp?v=4",
    "back": "img/people/gc_fairy_09_back.webp?v=4",
    "walk": "img/people/gc_fairy_09_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_fairy_09_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "gc_fairy_10",
   "type": "fairy",
   "name": "リョウ",
   "title": "南アジア風の両生人",
   "race": "両生人",
   "theme": "南アジア風",
   "gender": "m",
   "rarity": "N",
   "portrait": {
    "seed": 0,
    "image": "img/people/gc_fairy_10_face.webp?v=4",
    "full": "img/people/gc_fairy_10_full.webp?v=4",
    "back": "img/people/gc_fairy_10_back.webp?v=4",
    "walk": "img/people/gc_fairy_10_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/gc_fairy_10_foe.webp?v=4",
    "foeFlip": false
   }
  }
 ],
 "online": {
  "provider": "supabase",
  "url": "https://bmzgmfznxfvzvhojsbnr.supabase.co",
  "key": "sb_publishable_4hkGipLP4x7uzxBokviG3w_tvAGp7Kn"
 },
 "trainerClasses": [
  {
   "id": "trainer01",
   "title": "旅立ちの青年",
   "types": [
    "normal",
    "flying"
   ],
   "gender": "m",
   "portrait": {
    "seed": 1827535937,
    "image": "img/people/trainer01_face.webp?v=4",
    "full": "img/people/trainer01_full.webp?v=4",
    "back": "img/people/trainer01_back.webp?v=4",
    "walk": "img/people/trainer01_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer01_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer02",
   "title": "野外調査員",
   "types": [
    "bug",
    "grass",
    "ground"
   ],
   "gender": "f",
   "portrait": {
    "seed": 1944038285,
    "image": "img/people/trainer02_face.webp?v=4",
    "full": "img/people/trainer02_full.webp?v=4",
    "back": "img/people/trainer02_back.webp?v=4",
    "walk": "img/people/trainer02_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer02_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer03",
   "title": "山道の登山家",
   "types": [
    "rock",
    "ground"
   ],
   "gender": "m",
   "portrait": {
    "seed": 884893696,
    "image": "img/people/trainer03_face.webp?v=4",
    "full": "img/people/trainer03_full.webp?v=4",
    "back": "img/people/trainer03_back.webp?v=4",
    "walk": "img/people/trainer03_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer03_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer04",
   "title": "海辺のライフセーバー",
   "types": [
    "water"
   ],
   "gender": "f",
   "portrait": {
    "seed": 1227937556,
    "image": "img/people/trainer04_face.webp?v=4",
    "full": "img/people/trainer04_full.webp?v=4",
    "back": "img/people/trainer04_back.webp?v=4",
    "walk": "img/people/trainer04_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer04_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer05",
   "title": "森の園芸家",
   "types": [
    "grass"
   ],
   "gender": "m",
   "portrait": {
    "seed": 1847947906,
    "image": "img/people/trainer05_face.webp?v=4",
    "full": "img/people/trainer05_full.webp?v=4",
    "back": "img/people/trainer05_back.webp?v=4",
    "walk": "img/people/trainer05_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer05_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer06",
   "title": "街角の配達員",
   "types": [
    "normal",
    "electric",
    "flying"
   ],
   "gender": "f",
   "portrait": {
    "seed": 1012402609,
    "image": "img/people/trainer06_face.webp?v=4",
    "full": "img/people/trainer06_full.webp?v=4",
    "back": "img/people/trainer06_back.webp?v=4",
    "walk": "img/people/trainer06_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer06_foe.webp?v=4",
    "foeFlip": true
   }
  },
  {
   "id": "trainer07",
   "title": "道場の空手家",
   "types": [
    "fighting"
   ],
   "gender": "m",
   "portrait": {
    "seed": 839965588,
    "image": "img/people/trainer07_face.webp?v=4",
    "full": "img/people/trainer07_full.webp?v=4",
    "back": "img/people/trainer07_back.webp?v=4",
    "walk": "img/people/trainer07_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer07_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer08",
   "title": "湖畔の釣り人",
   "types": [
    "water"
   ],
   "gender": "f",
   "portrait": {
    "seed": 482555333,
    "image": "img/people/trainer08_face.webp?v=4",
    "full": "img/people/trainer08_full.webp?v=4",
    "back": "img/people/trainer08_back.webp?v=4",
    "walk": "img/people/trainer08_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer08_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer09",
   "title": "星見の学生",
   "types": [
    "psychic",
    "fairy"
   ],
   "gender": "m",
   "portrait": {
    "seed": 1205829888,
    "image": "img/people/trainer09_face.webp?v=4",
    "full": "img/people/trainer09_full.webp?v=4",
    "back": "img/people/trainer09_back.webp?v=4",
    "walk": "img/people/trainer09_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer09_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer10",
   "title": "虫の観察家",
   "types": [
    "bug"
   ],
   "gender": "f",
   "portrait": {
    "seed": 40215137,
    "image": "img/people/trainer10_face.webp?v=4",
    "full": "img/people/trainer10_full.webp?v=4",
    "back": "img/people/trainer10_back.webp?v=4",
    "walk": "img/people/trainer10_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer10_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer11",
   "title": "採掘作業員",
   "types": [
    "rock",
    "steel",
    "ground"
   ],
   "gender": "m",
   "portrait": {
    "seed": 789440859,
    "image": "img/people/trainer11_face.webp?v=4",
    "full": "img/people/trainer11_full.webp?v=4",
    "back": "img/people/trainer11_back.webp?v=4",
    "walk": "img/people/trainer11_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer11_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer12",
   "title": "陶芸職人",
   "types": [
    "ground",
    "fire"
   ],
   "gender": "f",
   "portrait": {
    "seed": 633013799,
    "image": "img/people/trainer12_face.webp?v=4",
    "full": "img/people/trainer12_full.webp?v=4",
    "back": "img/people/trainer12_back.webp?v=4",
    "walk": "img/people/trainer12_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer12_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer13",
   "title": "夜勤の駅員",
   "types": [
    "electric",
    "dark"
   ],
   "gender": "m",
   "portrait": {
    "seed": 488780452,
    "image": "img/people/trainer13_face.webp?v=4",
    "full": "img/people/trainer13_full.webp?v=4",
    "back": "img/people/trainer13_back.webp?v=4",
    "walk": "img/people/trainer13_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer13_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer14",
   "title": "風を読む航海士",
   "types": [
    "water",
    "flying"
   ],
   "gender": "f",
   "portrait": {
    "seed": 439762169,
    "image": "img/people/trainer14_face.webp?v=4",
    "full": "img/people/trainer14_full.webp?v=4",
    "back": "img/people/trainer14_back.webp?v=4",
    "walk": "img/people/trainer14_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer14_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer15",
   "title": "古書店の店員",
   "types": [
    "psychic",
    "ghost"
   ],
   "gender": "m",
   "portrait": {
    "seed": 697298402,
    "image": "img/people/trainer15_face.webp?v=4",
    "full": "img/people/trainer15_full.webp?v=4",
    "back": "img/people/trainer15_back.webp?v=4",
    "walk": "img/people/trainer15_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer15_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer16",
   "title": "牧場の世話係",
   "types": [
    "normal",
    "grass"
   ],
   "gender": "f",
   "portrait": {
    "seed": 1809466603,
    "image": "img/people/trainer16_face.webp?v=4",
    "full": "img/people/trainer16_full.webp?v=4",
    "back": "img/people/trainer16_back.webp?v=4",
    "walk": "img/people/trainer16_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer16_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer17",
   "title": "工房の整備士",
   "types": [
    "steel",
    "electric"
   ],
   "gender": "m",
   "portrait": {
    "seed": 278095767,
    "image": "img/people/trainer17_face.webp?v=4",
    "full": "img/people/trainer17_full.webp?v=4",
    "back": "img/people/trainer17_back.webp?v=4",
    "walk": "img/people/trainer17_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer17_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer18",
   "title": "茶屋の給仕",
   "types": [
    "grass",
    "fairy"
   ],
   "gender": "f",
   "portrait": {
    "seed": 968471374,
    "image": "img/people/trainer18_face.webp?v=4",
    "full": "img/people/trainer18_full.webp?v=4",
    "back": "img/people/trainer18_back.webp?v=4",
    "walk": "img/people/trainer18_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer18_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer19",
   "title": "屋台の料理人",
   "types": [
    "fire",
    "normal"
   ],
   "gender": "m",
   "portrait": {
    "seed": 1400285148,
    "image": "img/people/trainer19_face.webp?v=4",
    "full": "img/people/trainer19_full.webp?v=4",
    "back": "img/people/trainer19_back.webp?v=4",
    "walk": "img/people/trainer19_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer19_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer20",
   "title": "花屋の店主",
   "types": [
    "grass",
    "fairy"
   ],
   "gender": "f",
   "portrait": {
    "seed": 778313716,
    "image": "img/people/trainer20_face.webp?v=4",
    "full": "img/people/trainer20_full.webp?v=4",
    "back": "img/people/trainer20_back.webp?v=4",
    "walk": "img/people/trainer20_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer20_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer21",
   "title": "ストリートダンサー",
   "types": [
    "fighting",
    "electric"
   ],
   "gender": "m",
   "portrait": {
    "seed": 182118712,
    "image": "img/people/trainer21_face.webp?v=4",
    "full": "img/people/trainer21_full.webp?v=4",
    "back": "img/people/trainer21_back.webp?v=4",
    "walk": "img/people/trainer21_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer21_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer22",
   "title": "祭りの踊り手",
   "types": [
    "fire",
    "fairy"
   ],
   "gender": "f",
   "portrait": {
    "seed": 1409720275,
    "image": "img/people/trainer22_face.webp?v=4",
    "full": "img/people/trainer22_full.webp?v=4",
    "back": "img/people/trainer22_back.webp?v=4",
    "walk": "img/people/trainer22_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer22_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer23",
   "title": "町の音楽家",
   "types": [
    "normal",
    "psychic"
   ],
   "gender": "m",
   "portrait": {
    "seed": 638790994,
    "image": "img/people/trainer23_face.webp?v=4",
    "full": "img/people/trainer23_full.webp?v=4",
    "back": "img/people/trainer23_back.webp?v=4",
    "walk": "img/people/trainer23_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer23_foe.webp?v=4",
    "foeFlip": true
   }
  },
  {
   "id": "trainer24",
   "title": "劇場の役者",
   "types": [
    "psychic",
    "dark",
    "fairy"
   ],
   "gender": "f",
   "portrait": {
    "seed": 828408541,
    "image": "img/people/trainer24_face.webp?v=4",
    "full": "img/people/trainer24_full.webp?v=4",
    "back": "img/people/trainer24_back.webp?v=4",
    "walk": "img/people/trainer24_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer24_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer25",
   "title": "陸上ランナー",
   "types": [
    "fighting",
    "flying"
   ],
   "gender": "m",
   "portrait": {
    "seed": 1860490476,
    "image": "img/people/trainer25_face.webp?v=4",
    "full": "img/people/trainer25_full.webp?v=4",
    "back": "img/people/trainer25_back.webp?v=4",
    "walk": "img/people/trainer25_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer25_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer26",
   "title": "スケート愛好家",
   "types": [
    "ice",
    "steel"
   ],
   "gender": "f",
   "portrait": {
    "seed": 1179002529,
    "image": "img/people/trainer26_face.webp?v=4",
    "full": "img/people/trainer26_full.webp?v=4",
    "back": "img/people/trainer26_back.webp?v=4",
    "walk": "img/people/trainer26_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer26_foe.webp?v=4",
    "foeFlip": true
   }
  },
  {
   "id": "trainer27",
   "title": "球技チームの主将",
   "types": [
    "fighting",
    "normal"
   ],
   "gender": "m",
   "portrait": {
    "seed": 577328029,
    "image": "img/people/trainer27_face.webp?v=4",
    "full": "img/people/trainer27_full.webp?v=4",
    "back": "img/people/trainer27_back.webp?v=4",
    "walk": "img/people/trainer27_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer27_foe.webp?v=4",
    "foeFlip": true
   }
  },
  {
   "id": "trainer28",
   "title": "弓道の稽古人",
   "types": [
    "flying",
    "steel"
   ],
   "gender": "f",
   "portrait": {
    "seed": 1403465483,
    "image": "img/people/trainer28_face.webp?v=4",
    "full": "img/people/trainer28_full.webp?v=4",
    "back": "img/people/trainer28_back.webp?v=4",
    "walk": "img/people/trainer28_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer28_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer29",
   "title": "砂漠の案内人",
   "types": [
    "ground",
    "fire"
   ],
   "gender": "m",
   "portrait": {
    "seed": 253530707,
    "image": "img/people/trainer29_face.webp?v=4",
    "full": "img/people/trainer29_full.webp?v=4",
    "back": "img/people/trainer29_back.webp?v=4",
    "walk": "img/people/trainer29_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer29_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer30",
   "title": "雪国の旅人",
   "types": [
    "ice"
   ],
   "gender": "f",
   "portrait": {
    "seed": 1864115115,
    "image": "img/people/trainer30_face.webp?v=4",
    "full": "img/people/trainer30_full.webp?v=4",
    "back": "img/people/trainer30_back.webp?v=4",
    "walk": "img/people/trainer30_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer30_foe.webp?v=4",
    "foeFlip": true
   }
  },
  {
   "id": "trainer31",
   "title": "湿原の研究員",
   "types": [
    "poison",
    "water",
    "bug"
   ],
   "gender": "m",
   "portrait": {
    "seed": 2003129206,
    "image": "img/people/trainer31_face.webp?v=4",
    "full": "img/people/trainer31_full.webp?v=4",
    "back": "img/people/trainer31_back.webp?v=4",
    "walk": "img/people/trainer31_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer31_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer32",
   "title": "洞窟探検家",
   "types": [
    "rock",
    "dark"
   ],
   "gender": "f",
   "portrait": {
    "seed": 1821201375,
    "image": "img/people/trainer32_face.webp?v=4",
    "full": "img/people/trainer32_full.webp?v=4",
    "back": "img/people/trainer32_back.webp?v=4",
    "walk": "img/people/trainer32_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer32_foe.webp?v=4",
    "foeFlip": true
   }
  },
  {
   "id": "trainer33",
   "title": "遺跡の考古学者",
   "types": [
    "rock",
    "ghost",
    "dragon"
   ],
   "gender": "m",
   "portrait": {
    "seed": 710432011,
    "image": "img/people/trainer33_face.webp?v=4",
    "full": "img/people/trainer33_full.webp?v=4",
    "back": "img/people/trainer33_back.webp?v=4",
    "walk": "img/people/trainer33_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer33_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer34",
   "title": "博物館の学芸員",
   "types": [
    "dragon",
    "rock",
    "psychic"
   ],
   "gender": "f",
   "portrait": {
    "seed": 500365504,
    "image": "img/people/trainer34_face.webp?v=4",
    "full": "img/people/trainer34_full.webp?v=4",
    "back": "img/people/trainer34_back.webp?v=4",
    "walk": "img/people/trainer34_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer34_foe.webp?v=4",
    "foeFlip": true
   }
  },
  {
   "id": "trainer35",
   "title": "温室の管理人",
   "types": [
    "grass",
    "bug"
   ],
   "gender": "m",
   "portrait": {
    "seed": 2017298801,
    "image": "img/people/trainer35_face.webp?v=4",
    "full": "img/people/trainer35_full.webp?v=4",
    "back": "img/people/trainer35_back.webp?v=4",
    "walk": "img/people/trainer35_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer35_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer36",
   "title": "養蜂家",
   "types": [
    "bug",
    "fairy"
   ],
   "gender": "f",
   "portrait": {
    "seed": 1094820865,
    "image": "img/people/trainer36_face.webp?v=4",
    "full": "img/people/trainer36_full.webp?v=4",
    "back": "img/people/trainer36_back.webp?v=4",
    "walk": "img/people/trainer36_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer36_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer37",
   "title": "パン職人",
   "types": [
    "fire",
    "normal"
   ],
   "gender": "m",
   "portrait": {
    "seed": 223202640,
    "image": "img/people/trainer37_face.webp?v=4",
    "full": "img/people/trainer37_full.webp?v=4",
    "back": "img/people/trainer37_back.webp?v=4",
    "walk": "img/people/trainer37_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer37_foe.webp?v=4",
    "foeFlip": true
   }
  },
  {
   "id": "trainer38",
   "title": "仕立て職人",
   "types": [
    "bug",
    "normal",
    "fairy"
   ],
   "gender": "f",
   "portrait": {
    "seed": 1374139805,
    "image": "img/people/trainer38_face.webp?v=4",
    "full": "img/people/trainer38_full.webp?v=4",
    "back": "img/people/trainer38_back.webp?v=4",
    "walk": "img/people/trainer38_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer38_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer39",
   "title": "染め物職人",
   "types": [
    "poison",
    "grass"
   ],
   "gender": "m",
   "portrait": {
    "seed": 81126766,
    "image": "img/people/trainer39_face.webp?v=4",
    "full": "img/people/trainer39_full.webp?v=4",
    "back": "img/people/trainer39_back.webp?v=4",
    "walk": "img/people/trainer39_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer39_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer40",
   "title": "港の荷役係",
   "types": [
    "water",
    "fighting"
   ],
   "gender": "f",
   "portrait": {
    "seed": 767544671,
    "image": "img/people/trainer40_face.webp?v=4",
    "full": "img/people/trainer40_full.webp?v=4",
    "back": "img/people/trainer40_back.webp?v=4",
    "walk": "img/people/trainer40_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer40_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer41",
   "title": "航空整備員",
   "types": [
    "flying",
    "steel"
   ],
   "gender": "m",
   "portrait": {
    "seed": 1164370779,
    "image": "img/people/trainer41_face.webp?v=4",
    "full": "img/people/trainer41_full.webp?v=4",
    "back": "img/people/trainer41_back.webp?v=4",
    "walk": "img/people/trainer41_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer41_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer42",
   "title": "気象観測員",
   "types": [
    "electric",
    "ice",
    "flying"
   ],
   "gender": "f",
   "portrait": {
    "seed": 1310563093,
    "image": "img/people/trainer42_face.webp?v=4",
    "full": "img/people/trainer42_full.webp?v=4",
    "back": "img/people/trainer42_back.webp?v=4",
    "walk": "img/people/trainer42_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer42_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer43",
   "title": "海洋調査員",
   "types": [
    "water",
    "dragon"
   ],
   "gender": "m",
   "portrait": {
    "seed": 2086919409,
    "image": "img/people/trainer43_face.webp?v=4",
    "full": "img/people/trainer43_full.webp?v=4",
    "back": "img/people/trainer43_back.webp?v=4",
    "walk": "img/people/trainer43_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer43_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer44",
   "title": "救護スタッフ",
   "types": [
    "fairy",
    "normal"
   ],
   "gender": "f",
   "portrait": {
    "seed": 1072578091,
    "image": "img/people/trainer44_face.webp?v=4",
    "full": "img/people/trainer44_full.webp?v=4",
    "back": "img/people/trainer44_back.webp?v=4",
    "walk": "img/people/trainer44_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer44_foe.webp?v=4",
    "foeFlip": true
   }
  },
  {
   "id": "trainer45",
   "title": "図書館の司書",
   "types": [
    "psychic",
    "ghost"
   ],
   "gender": "m",
   "portrait": {
    "seed": 1673123226,
    "image": "img/people/trainer45_face.webp?v=4",
    "full": "img/people/trainer45_full.webp?v=4",
    "back": "img/people/trainer45_back.webp?v=4",
    "walk": "img/people/trainer45_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer45_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer46",
   "title": "温泉宿の番頭",
   "types": [
    "fire",
    "water"
   ],
   "gender": "f",
   "portrait": {
    "seed": 1214486680,
    "image": "img/people/trainer46_face.webp?v=4",
    "full": "img/people/trainer46_full.webp?v=4",
    "back": "img/people/trainer46_back.webp?v=4",
    "walk": "img/people/trainer46_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer46_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer47",
   "title": "都市の写真家",
   "types": [
    "electric",
    "dark"
   ],
   "gender": "m",
   "portrait": {
    "seed": 650598291,
    "image": "img/people/trainer47_face.webp?v=4",
    "full": "img/people/trainer47_full.webp?v=4",
    "back": "img/people/trainer47_back.webp?v=4",
    "walk": "img/people/trainer47_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer47_foe.webp?v=4",
    "foeFlip": true
   }
  },
  {
   "id": "trainer48",
   "title": "広場のマジシャン",
   "types": [
    "psychic",
    "ghost",
    "dark"
   ],
   "gender": "f",
   "portrait": {
    "seed": 140780443,
    "image": "img/people/trainer48_face.webp?v=4",
    "full": "img/people/trainer48_full.webp?v=4",
    "back": "img/people/trainer48_back.webp?v=4",
    "walk": "img/people/trainer48_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer48_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer49",
   "title": "島の木工職人",
   "types": [
    "grass",
    "steel"
   ],
   "gender": "m",
   "portrait": {
    "seed": 366419364,
    "image": "img/people/trainer49_face.webp?v=4",
    "full": "img/people/trainer49_full.webp?v=4",
    "back": "img/people/trainer49_back.webp?v=4",
    "walk": "img/people/trainer49_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer49_foe.webp?v=4",
    "foeFlip": false
   }
  },
  {
   "id": "trainer50",
   "title": "旅のベテラン",
   "types": [],
   "gender": "f",
   "portrait": {
    "seed": 2097835744,
    "image": "img/people/trainer50_face.webp?v=4",
    "full": "img/people/trainer50_full.webp?v=4",
    "back": "img/people/trainer50_back.webp?v=4",
    "walk": "img/people/trainer50_walk.webp?v=4",
    "walkCell": [
     64,
     88
    ],
    "foe": "img/people/trainer50_foe.webp?v=4",
    "foeFlip": false
   }
  }
 ],
 "trainerNames": {
  "m": [
   "タロウ",
   "ケンタ",
   "ショウ",
   "ヒロ",
   "マサト",
   "リク",
   "カイ",
   "ユウト",
   "ハヤオ",
   "ジロウ",
   "ダイスケ",
   "コウジ",
   "トオル",
   "ゲンタ",
   "シュン",
   "アキラ",
   "イッセイ",
   "エイタ",
   "カズマ",
   "キョウヘイ",
   "ケイ",
   "ゴロウ",
   "サトル",
   "シンヤ",
   "スバル",
   "セイヤ",
   "タクミ",
   "チヒロ",
   "ツバサ",
   "テツ",
   "ナオキ",
   "ノボル",
   "ハジメ",
   "ヒカル",
   "フミヤ",
   "ヘイタ",
   "マコト",
   "ミツオ",
   "ムサシ",
   "ヤマト",
   "ユウゴ",
   "ヨシオ",
   "リョウ",
   "レン",
   "ワタリ",
   "アラタ",
   "ガクト",
   "ソウタ",
   "トモヤ",
   "ヒナタ",
   "ミナト",
   "ライト",
   "ルイ",
   "コタロウ",
   "シゲキ",
   "タイガ",
   "ノブ",
   "マサオ",
   "ユズル",
   "ジン"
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
   "アオバ",
   "ヒマリ",
   "ノゾミ",
   "マユ",
   "チカ",
   "アカリ",
   "イズミ",
   "ウタ",
   "エリ",
   "カオリ",
   "キョウコ",
   "クルミ",
   "ココロ",
   "サキ",
   "シズカ",
   "スズ",
   "セナ",
   "ソノコ",
   "タマキ",
   "チエ",
   "ツムギ",
   "ナツミ",
   "ニナ",
   "ネネ",
   "ハルナ",
   "ヒナ",
   "フウカ",
   "ホノカ",
   "マリ",
   "ミオ",
   "メイ",
   "ヤヨイ",
   "ユキ",
   "ヨウコ",
   "リン",
   "ルナ",
   "レイナ",
   "ワカバ",
   "アスカ",
   "カエデ",
   "サヤカ",
   "ナギ",
   "ミドリ",
   "ユウナ",
   "コハク",
   "シオリ",
   "トワ",
   "ハヅキ",
   "ミソラ",
   "リオ"
  ]
 },
 "trainerLines": {
  "intro": [
   "みつけた！ さあ サイコロバトルだ！",
   "ぼくの ファイモンは つよいよ！",
   "サイコロの かみさま、たのむ！",
   "いちど しょうぶ してみたかったんだ！",
   "ここを とおりたければ わたしを たおしていきなさい！",
   "きょうの ラッキーナンバーは 6！",
   "まけないぞー！",
   "ちょうど たいくつ してたんだ！",
   "しごとの あいまに ひと しょうぶ！",
   "きたえた ファイモンを みせてあげる！",
   "いい サイコロの めが でる きが する！",
   "たびの きねんに バトルしよう！"
  ],
  "lose": [
   "うわー まけた！",
   "サイコロの めが わるかった…",
   "つよいなー きみ！",
   "くやしいけど みとめるよ。",
   "つぎは まけないからね！",
   "もっと きたえて でなおすよ！",
   "いい しょうぶだった！",
   "まいった まいった！"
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
   "sub": "ねむれる しんわ",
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
  "professor": "ツクモせんせい",
  "intro": [
   "やあ、よく きたね！ わたしは ツクモ。ファイトモンスターの けんきゅうを している せんせいだ。",
   "この ロクメン地方には ファイトモンスター… りゃくして ファイモン と よばれる いきものが すんでいる。",
   "ファイモンたちは サイコロの めに あわせて アーツを くりだす ふしぎな いきものなんだ。",
   "きみは {hero}くん だね。きょうから きみも ファイモンテイマーだ！",
   "さあ、さいしょの パートナーを えらんでくれ！"
  ],
  "afterStarter": [
   "{starter}を えらんだんだね！ いい コンビに なりそうだ！",
   "この さきの ミドリノ街道を ぬけた まちには アリーナマスターが いる。",
   "たびの とちゅうで ファイモンを つかまえるなら ホカクダイスを つかうといい。すこし わけてあげよう！",
   "それと、てもちは 3たいまで。なかまを ふやしたら はいちを くふうするんだよ。",
   "では いってらっしゃい！ きみの ぼうけんが いま はじまる！"
  ],
  "stage": {
   "1": [
    "はじまりの森を ぬけて アリーナの ある まちを めざそう！"
   ],
   "2": [
    "ネオンシティに ついた。なにやら まちが さわがしい…",
    "うわさでは {org}という あやしい だんたいが うごいているらしい。"
   ],
   "3": [
    "{org}は アマツ古代遺跡で しんわの ファイモンを めざめさせようと している！",
    "いそいで あとを おいかけよう！"
   ],
   "4": [
    "しんわの さわぎは おさまった。",
    "のこるは ファイモンせんしゅけん… くらやみ洞窟の さきに ある 天空の聖殿だ！",
    "よつぼしと おうじゃが まっている！"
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
   "{legend}が なかまに なった！ しんわの ちからが きみと ともに ある！"
  ],
  "ending": [
   "おめでとう！ {hero}は ロクメン地方の あたらしい おうじゃに なった！",
   "ともに たたかった ファイモンたちの なまえは えいゆうにんていとして ノートに きろくされる。",
   "…でも ぼうけんは まだ おわらない。サイコロを ふれば、また あたらしい たびが はじまる！"
  ],
  "gameover": [
   "てもちが ぜんめつして ぼうけんは ここで おわった…"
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
  "postBattleRegen": 0,
  "damageDiv": 42,
  "shinyRate": 0.0078125,
  "shinyStatMult": 1.12,
  "shinyExtraMoves": 14,
  "gruntRate": 0.3,
  "towerLvBase": 50,
  "towerLvStep": 2,
  "towerHpStep": 0.04,
  "towerItemEvery": 5,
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
