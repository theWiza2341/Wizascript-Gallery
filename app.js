// Wizascript Card Gallery website 0.1.0-dev29 (gallery code from Wizascript 1.10.2). Built by build.mjs from src/; edit src/, not this file.
(() => {
  // ../../home/claude/wizascript/packages/core/privacy.js
  var PRIVACY_URL = "https://github.com/theWiza2341/Wizascript/blob/main/legal/PRIVACY.md";

  // src/setup.js
  var PREFIX = "wzg:";
  function store() {
    try {
      return window.localStorage;
    } catch (e) {
      return null;
    }
  }
  var memory = /* @__PURE__ */ new Map();
  window.GM_getValue = (key2, fallback) => {
    const ls = store();
    let raw = null;
    try {
      raw = ls ? ls.getItem(PREFIX + key2) : null;
    } catch (e) {
      raw = null;
    }
    if (raw === null) return memory.has(key2) ? memory.get(key2) : fallback;
    try {
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  };
  window.GM_setValue = (key2, value) => {
    memory.set(key2, value);
    const ls = store();
    try {
      if (ls) ls.setItem(PREFIX + key2, JSON.stringify(value));
    } catch (e) {
    }
  };
  window.GM_deleteValue = (key2) => {
    memory.delete(key2);
    const ls = store();
    try {
      if (ls) ls.removeItem(PREFIX + key2);
    } catch (e) {
    }
  };
  window.GM_xmlhttpRequest = (o) => {
    const ctl = typeof AbortController === "function" ? new AbortController() : null;
    let timer = null;
    if (o.timeout && ctl) timer = setTimeout(() => {
      ctl.abort();
      if (o.ontimeout) o.ontimeout();
    }, o.timeout);
    const headers = { ...o.headers || {} };
    if (o.data === void 0 || o.data === null) Object.keys(headers).forEach((k) => {
      if (k.toLowerCase() === "content-type") delete headers[k];
    });
    fetch(o.url, { method: o.method || "GET", headers, body: o.data, signal: ctl ? ctl.signal : void 0 }).then(async (r) => {
      clearTimeout(timer);
      const text = await r.text();
      if (o.onload) o.onload({ status: r.status, responseText: text });
    }, (e) => {
      clearTimeout(timer);
      if (e && e.name === "AbortError") return;
      if (o.onerror) o.onerror(e);
    });
  };
  window.WZ_ASSET_ORIGIN = "https://undercards.net";

  // src/card-names.js
  window.WZ_CARD_NAMES = [
    "ACT Button",
    "Absolute Pack",
    "Abstract Art",
    "Action Figures",
    "Aesthetic Aaron",
    "Allergic Temmie",
    "Angel Doll",
    "Angel of Death",
    "Anime Sword",
    "Annoying Dog",
    "Another Chance",
    "Apoca Duck",
    "Arcade Bat",
    "Arcade Machine",
    "Arcade Mew Mew",
    "Arcade Samurai",
    "Arcane Codes",
    "Armored Undyne",
    "Asgore's Truck",
    "Asriel Dreemurr",
    "BIG SHOT!!!",
    "Bag o' Goodies",
    "Baking Queen",
    "Ball Dancer",
    "Ball Person",
    "Battle Ball",
    "Berdly Plush",
    "Berdly Statue",
    "Big Bob",
    "Big Bomb",
    "Big Hat Charles",
    "Big Mine",
    "Big Mouth",
    "Biker Lancer",
    "Black Knife",
    "Blitz Quiz",
    "Blockler B",
    "Blockler O",
    "Bloody Tree",
    "Blowing Rabbick",
    "Blue House",
    "Blue Laser",
    "Blue Rose",
    "Blue Snail",
    "Bone Box",
    "Bone Drawer",
    "Bone Painting",
    "Book Register",
    "Box Splitter",
    "Boxed Body",
    "Breaking Love",
    "Bridge Seed",
    "Broken Car",
    "Broken Key",
    "Broken NEO",
    "Broken Pillar",
    "Burger Bush",
    "Burning Snail",
    "Business Dude",
    "Business Snail",
    "Butler Ralsei",
    "Buttercup Treat",
    "CLICK HERE TO DIE",
    "Cafe Jukebox",
    "Cafe Table",
    "Caged Jester",
    "Caged Kings",
    "Call for Help",
    "Call of the Grave",
    "Candy Dish",
    "Captain Rouxls",
    "Carnival Tent",
    "Cash Register",
    "Casino Sans",
    "Casual Guard 1",
    "Casual Guard 2",
    "Casual Undyne",
    "Catty's Dad",
    "Cell Key",
    "Ceroba Ketsukane",
    "Change of Winds",
    "Chaos Blaster",
    "Chaos Bomb",
    "Chaos Duck",
    "Cheese Block",
    "Chef Rouxls",
    "Cherry Tree",
    "Christmas Tree",
    "Chujin Tombstone",
    "Clam Boy",
    "Clam Girl",
    "Clean Rabbick",
    "Clover Head",
    "Clover Hydra",
    "Club Chaos",
    "Coat Rack",
    "Coffee Man",
    "Cold Winter",
    "Control Panel",
    "Control Wire",
    "Cooking Poster",
    "Cool Bone",
    "Cool Papyrus",
    "Cool Vulkin",
    "Cooler Cooler",
    "Cop Undyne",
    "Cotton Madness",
    "Cracked Geode",
    "Cracked Table",
    "Crazy Bun",
    "Create a Machine",
    "Cross Bomb",
    "Crystal Cheese",
    "Crystal Downpour",
    "Crystal Shard",
    "Crystal Tombstone",
    "Cyber Balloon",
    "Cyber Cage",
    "Cyber Timer",
    "Cyber Trash",
    "Cyber Tree",
    "Cyber World Sign",
    "DT Extractor",
    "Dad Dragon",
    "Dad Slime",
    "Dalv's Wardrobe",
    "Dancer Mettaton",
    "Dancing Stickman",
    "Dark Candy Tree",
    "Dark Ponman",
    "Dark Throne",
    "Date Alphys",
    "Deflated Mascot",
    "Demon Flowey",
    "Desk Lamp",
    "Detachable Hands",
    "Devil Doll",
    "Diamond Boy 1",
    "Diamond Boy 2",
    "Diamond Chaos",
    "Diamond Receptionist",
    "Dimensional Box",
    "Disco Ball",
    "Disguised Lancer",
    "Dog Cone",
    "Dog Food",
    "Dog House",
    "Dog Residue",
    "Dog Slots",
    "Dog Treats",
    "Donation Stump",
    "Dragon Kid",
    "Dress Lion",
    "Duck Off",
    "Duck of Doom",
    "Dummy Bot",
    "Dusty Chest",
    "Dynamite Stick",
    "Easy to Draw Bed",
    "Echo Fish",
    "Echo Flower",
    "Eggplant Trashbag",
    "El Bailador",
    "El Undercardio",
    "Elder Puzzler",
    "Elimination Duck",
    "Evil Blueprints",
    "Evil Eye",
    "Failed Design",
    "Fake Train",
    "Fan Rudinn",
    "Father Alvin",
    "Feather Storm",
    "Ficus Licker",
    "Final Froggit",
    "Final Gambit!",
    "Final Pack",
    "Fire Chimney",
    "Fire Fountain",
    "Fire Trap",
    "Fish Receptionist",
    "Fishing Rod",
    "Flame of Love",
    "Flower Can",
    "Flower Fingers",
    "Flower Jar",
    "Fluid Dance",
    "Flying Heads",
    "Food Enjoyer",
    "Food Stack",
    "Force of Nature",
    "Forest Worm",
    "Fortune Teller",
    "Fox Bodyguard",
    "Fox Head",
    "Friendliness Pellets",
    "Frisk Laser",
    "Froggit Trio",
    "Frost Igloo",
    "Frozen Energy",
    "Fuku Fire",
    "G Follower 1",
    "G Follower 2",
    "G Follower 3",
    "G Machine",
    "GIGA Balls",
    "GIGA Baseball",
    "GIGA Glass",
    "GIGA Missiles",
    "GIGA Punch",
    "GIGA Queen",
    "Gacha Ball",
    "Gachapon Machine",
    "Game Bomb",
    "Gardener Asgore",
    "Gaster Blaster",
    "Gerson Tombstone",
    "Ghost Tree",
    "Giant Shrubbery",
    "Giant Toilet",
    "Gift Bear",
    "Gift Bomb",
    "Giga Froggit",
    "Girlboss Cactus",
    "Glad Dummy",
    "Glowing Shroom",
    "Golden Flowers",
    "Golden Hit",
    "Golden Mascot",
    "Golden Mirror",
    "Golden Piano",
    "Goner Clam",
    "Goner Kid",
    "Grand Prize",
    "Great Door",
    "Greater Dog",
    "Green Clover",
    "Green Fire",
    "Grilling King",
    "Hammer of Justice",
    "Hand Receptionist",
    "Hanging Plug",
    "Hanging Spider",
    "Hard Hat",
    "Head Hathy",
    "Heart Chaos",
    "Heats Flamesman",
    "Hooded Ralsei",
    "Hot Dog Harpy",
    "Hot Dog Vulkin",
    "Hyper Goner",
    "Hyperlink Blocked",
    "Ice Cap",
    "Ice Crystal",
    "Ice Drink Wolf",
    "Ice Prison",
    "Ice Replica",
    "Ice Shock",
    "Ice Wolf",
    "Ice-E Banner",
    "Ice-E Mascot",
    "Iced Butterfly",
    "Instant Noodles",
    "Irresistible Deal",
    "Jar of Worms",
    "Jogboy Papyrus",
    "Jumping Frog",
    "Jumping Rabbit",
    "Junk for Sale",
    "Kid Slime",
    "Killer Cook",
    "Knight Knight",
    "Knight's Blade",
    "Knight's Shield",
    "Lab Sign",
    "Lady Garf",
    "Laggy TV",
    "Lancer Painting",
    "Lancer's Bike",
    "Lancer's Bike Bed",
    "Large Chest",
    "Laser Pointere",
    "Laser Topper",
    "Last Dream",
    "Left Tentacle",
    "Legendary Artifact",
    "Lemon Bread",
    "Lesser Dog",
    "Librarby Sign",
    "Library Loox",
    "Lightning Bolt",
    "Little Mine",
    "Long Sink",
    "Lost Alphys",
    "Lost Asgore",
    "Lost Noelle",
    "Lost Papyrus",
    "Lost Sans",
    "Lost Toriel",
    "Lost Undyne",
    "MTT Fountain",
    "MTT TV",
    "Mad Dragon",
    "Mad Dummy",
    "Mad Mew Mew",
    "Magic Crystal",
    "Magic Dummy",
    "Magic Lantern",
    "Mane Ax",
    "Mantis Dancer",
    "Maus Cage",
    "Maus Hand",
    "Maus Hole",
    "Memorial Statue",
    "Memory Head",
    "Memory Keeper",
    "Mercenary Hire",
    "Meta Flowey",
    "Mettabot Factory",
    "Mettaton Ex",
    "Mettaton NEO",
    "Mew Mew Magic",
    "Mew Mew Wand",
    "Milk Looker",
    "Mines Sign",
    "Mio Mio San",
    "Miss Mizzle",
    "Mister Elegance",
    "Mister Ruckus",
    "Mister Society",
    "Mobility Tracks",
    "Mocking Dance",
    "Mom Slime",
    "Monster Kid",
    "Monster Poster",
    "Mr Butterfly",
    "Ms Pipis",
    "Muffet's Pet",
    "Multi Shot",
    "Mushroom Dance",
    "Muttler Tombstone",
    "Mystery Machine",
    "Nacarat Jester",
    "Nice Cream Guy",
    "Normal NPC",
    "Nurse Mouth",
    "Omega Flowey",
    "Orange Laser",
    "Organ Piano",
    "Our OMEGA",
    "Overlord Migosp",
    "Papyrus Statue",
    "Petrified Monster",
    "Pezza Time",
    "Pile of Bones",
    "Pile of Dust",
    "Pink Crystals",
    "Pink Laser",
    "Pink's Ghost",
    "Pipis Cannon",
    "Pixel Elnina",
    "Pixel Kris",
    "Pixel Lancer",
    "Pixel Lanino",
    "Pixel Lizard",
    "Pixel Monster",
    "Pixel Susie",
    "Pixel Vase",
    "Placeholder Kris",
    "Plague Doctor",
    "Plated Pipe",
    "Police Line",
    "Politician Bear",
    "Politics Bear",
    "Pollutant Spores",
    "Ponman Statue",
    "Popato Chisps",
    "Press F1 For HELP",
    "Prison Bars",
    "Pumpkin Head",
    "Punk Hamster",
    "Purple Mascot",
    "Puzzle Box",
    "Queen Painting",
    "Quick Draw",
    "Rabbick Hole",
    "Raincoat Spider",
    "Ralsei Dummy",
    "Ranger Rudinn",
    "Real Knife",
    "Reaper Bird",
    "Recycle Bin",
    "Red Bird",
    "Red Bush",
    "Red Buster",
    "Red Flower",
    "Red House",
    "Red Snail",
    "Red Wagon",
    "Red Wisp",
    "Reporter MTT",
    "Rescue Helicopter",
    "Right Tentacle",
    "River Boat",
    "River Person",
    "Roaring Fire",
    "Roaring Knight",
    "Robot 98",
    "Rock Chord",
    "Rock Pet",
    "Rock Poster",
    "Rockstar Kris",
    "Rockstar Ralsei",
    "Rockstar Susie",
    "Rope Dog",
    "Rotating Slash",
    "Round Devices",
    "Rouxls Kaard",
    "Royal Bravery",
    "Royal Determination",
    "Royal Guard 1",
    "Royal Guard 2",
    "Royal Guard 3",
    "Royal Guard 4",
    "Royal Integrity",
    "Royal Justice",
    "Royal Kindness",
    "Royal Loox",
    "Royal Papyrus",
    "Royal Patience",
    "Royal Perseverance",
    "Royal Signup",
    "Rude Buster",
    "Ruins Tree",
    "Sad Bunbun",
    "Sad Customer",
    "Sad Dragon",
    "Sad Dummy",
    "Sand Dog",
    "Sans Deltarune",
    "Sans Dog",
    "Sans Milk",
    "Scarf Lady",
    "Scarf Mouse",
    "School Tem",
    "Script Bomb",
    "Seat of Gods",
    "Self Reflection",
    "Sever Strings",
    "Shadow Crystal",
    "Shambling Mass",
    "Shovels x999",
    "Shyra Tombstone",
    "Shyren's Agent",
    "Sidewalk Froggit",
    "Silly Strings",
    "Skateboard Girl",
    "Small Bird",
    "Small Plug",
    "Smolder Cake",
    "Snail Bucket",
    "Snail Pen",
    "Snail Trainer",
    "Snake Miner",
    "Snoring Monsters",
    "Snow Frisk",
    "Snow Poff",
    "Snow Warning",
    "Snowdin Sign",
    "Snowdrake's Mom",
    "So Sorry",
    "Soul Cage",
    "Soul Drain",
    "Soulless Kris",
    "Space Cooler",
    "Space Stickers",
    "Spade Chain",
    "Spade Chaos",
    "Spade King",
    "Spamton NEO",
    "Spamton Painting",
    "Spamton Poster",
    "Spamton Shop",
    "Spider Bakery",
    "Spider Croissant",
    "Spider Donut",
    "Spider Flower",
    "Spider Reporter",
    "Spider Sign",
    "Spider Web",
    "Spider Workers",
    "Spike Trap",
    "Stage Lights",
    "Star Blazing",
    "Starwalker Bird",
    "Steam Vent",
    "Stoned Lancer",
    "Strange Machine",
    "Strike the Earth",
    "Stuck Tasque",
    "Stuffed Doll",
    "Sugar Pot",
    "Super Pack",
    "Susie Plush",
    "Susie Statue",
    "Suspicious Poff",
    "Sweet Corn",
    "Sweet Dance",
    "Swift Dance",
    "Sword Emblem",
    "Sword Tunnel",
    "TNT Man",
    "Tall Bloxer",
    "Tall Miner",
    "Tasque Manager",
    "Tasque Painting",
    "Tasque Singer",
    "Tea Set",
    "Teacher Alphys",
    "Teacher Toriel",
    "Temmie 2",
    "Temmie Egg",
    "Temmie Statue",
    "Terakota Archer",
    "Test of Will",
    "The Barrier",
    "The Fifth Round",
    "The Final Round",
    "The First Round",
    "The Fourth Round",
    "The Heroine",
    "The Manual",
    "The Mascot",
    "The Original",
    "The Reflection",
    "The Second Round",
    "The Shufflers",
    "The Stars",
    "The Third Round",
    "The Tropical",
    "The Vessel",
    "The Warrior",
    "Thrashing M",
    "Throw the Stick",
    "Time Warp",
    "Tiny Bookshelf",
    "Tiny Froggit",
    "Tiny Tornado",
    "Titan Fuzzy",
    "Titan Hand",
    "Titan Maw",
    "Titan Serpent",
    "Titan Spawn",
    "Too Many Dogs",
    "Top Chef",
    "Toriel's Car",
    "Totemic Carvings",
    "Totemic Guard",
    "Tough Body",
    "Town Hall Guy",
    "Town Hall Hand",
    "Toxic Spores",
    "Toy Block",
    "Toy Bricks",
    "Tracking Swords",
    "Trader Temmie",
    "Traffic Car",
    "Traffic Light",
    "Trash Ball",
    "Trash Rudinn",
    "Trash Tornado",
    "Treat Catcher",
    "Trial Kris",
    "Trial Ralsei",
    "Trial Susie",
    "Trick Question",
    "Trolley Problem",
    "True Self",
    "True Vessel",
    "Tuning Fork",
    "Tutorial Guy",
    "Ugly Fish",
    "Ultimate Heal",
    "Undyne's Spears",
    "Useless Bird",
    "Vampire Alvin",
    "Vending Machine",
    "Vengeful Virgil",
    "Void Laser",
    "Vulkin's Cloud",
    "Walk Sign",
    "Wall of Fire",
    "Watching Man",
    "Water Cooler",
    "Water Sausage",
    "Waterfall Sign",
    "White Cloak",
    "White Flower",
    "Wig Person",
    "Wild Revolver",
    "Will to Fight",
    "Wind Struggler",
    "Wobbly Thing",
    "Worm Infusion",
    "Woshing Soap",
    "Yarn Ball",
    "Yellow Snail",
    "Zap Cannon",
    "Zenith Martlet",
    "Zoot Kris",
    "Zoot Ralsei",
    "Zoot Susie"
  ];

  // ../../home/claude/wizascript/packages/card-maker/gallery/dom.js
  function h(tag, props = {}, ...kids) {
    const el2 = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v === null || v === void 0 || v === false) continue;
      if (k === "class") el2.className = v;
      else if (k === "text") el2.textContent = v;
      else if (k === "html") el2.innerHTML = v;
      else if (k === "style" && typeof v === "object") Object.assign(el2.style, v);
      else if (k.startsWith("on") && typeof v === "function") el2.addEventListener(k.slice(2), v);
      else if (k in el2 && typeof v !== "string") el2[k] = v;
      else el2.setAttribute(k, v === true ? "" : String(v));
    }
    kids.flat(Infinity).forEach((c) => {
      if (c !== null && c !== void 0 && c !== false) el2.append(c);
    });
    return el2;
  }
  var esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  function button(label, onclick, { title, primary, cls } = {}) {
    return h("button", { type: "button", class: `wz-cm-btn${primary ? " wz-gl-primary" : ""}${cls ? " " + cls : ""}`, title, onclick }, label);
  }

  // ../../home/claude/wizascript/packages/patch-maker/formatting.js
  var BASE_WORD_COLORS = {
    ATK: "#f0003c",
    HP: "#0dd000",
    cost: "#00d0ff",
    DMG: "#ffcc00",
    DETERMINATION: "red",
    PATIENCE: "#41fcff",
    BRAVERY: "#fca500",
    INTEGRITY: "#0064ff",
    PERSEVERANCE: "#d535d9",
    KINDNESS: "#00c000",
    JUSTICE: "#ffff00",
    MONSTER: "#ffffff",
    TOKEN: "#00c800",
    BASE: "gray",
    COMMON: "#fff",
    RARE: "#00b8ff",
    EPIC: "#d535d9",
    LEGENDARY: "gold",
    DT: "red",
    COST: "#00d0ff",
    G: "gold",
    KR: "#d535d9"
  };
  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  function escapeHtml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  // ../../home/claude/wizascript/packages/deltacards/uc-artifacts.js
  var TEXT = "1 Health, 2 Draw, 3 Swarm, 4 Power, 5 Froggits, 6 ChainMail, 7 Experience, 8 Reinforcement, 9 Ambition, 10 Prosperity, 11 Preservation, 12 Science, 14 NetskieHat, 15 Cat Bomb, 16 Arcane Scepter, 17 Spike Band, 18 Power Band, 19 Insider Info, 20 Silver Watch, 24 Torn Notebook, 25 Genocide, 26 Parachutism, 27 Doom, 28 Collection, 29 Wiggle, 30 AbsorbAx, 31 Noodles, 32 Seedlings, 33 Save, 34 Dark Fountain, 35 Criticals, 36 Evil Plan, 37 True Justice, 38 Economics, 39 Reverberation, 40 Blue Ribbon, 43 Ultimate Fusion, 44 Hail, 45 Freedom, 46 FREE KROMER, 47 Endgame, 48 Dealmaker, 49 Puppet Scarf, 50 Thorn Ring, 51 Elite Soldiers, 52 Seam's Seap, 53 Glamburger, 54 Generous Gifts, 55 Toy Knife, 56 Tough Glove, 57 Ballet Shoes, 58 Burnt Pan, 59 Empty Gun, 60 Worn Dagger, 61 Brave Ax, 62 Underground Army, 63 Imminent Showdown, 64 Unstable Serum, 65 Dark World, 66 Gachapon, 67 Constricting Darkness, 68 The Roaring, 69 DARK ZONE, 70 Odd Controller, 71 Gold Widow, 72 Stick, 73 Electro Guitar, 74 Pixel Camera, 75 Petal Feather, 76 Doki Meter, 77 Power of Friendship, 78 Susie's Apron, 79 Shattered Rose, 80 The Forbidden Path, 81 Chasing Spears, 82 Ambushing Spears, 83 You're All Fired, 84 Undying Soul, 85 Respite, 86 The Mantle, 87 Strife, 88 Tempest, 89 Black Shards, 90 The Final Tragedy, 91 Blade Prophecy, 92 Roots Prophecy, 93 Lancer Prophecy, 94 Heroes Prophecy, 95 The Dragon";
  var LIST = TEXT.split(", ").map((x) => {
    const at2 = x.indexOf(" ");
    return [Number(x.slice(0, at2)), x.slice(at2 + 1)];
  });
  var UC_ARTIFACT_NAMES = new Map(LIST);
  var UC_ARTIFACTS = new Map(LIST.map(([id, n]) => [n.toLowerCase(), id]));

  // ../../home/claude/wizascript/packages/deltacards/text-pieces.js
  var list = (s) => s.split(", ");
  var KEYWORDS = list("Turn start, Turn end, Magic, Dust, Charge, Haste, Armor, Disarmed, Candy, Fatigue, Turbo, Support, Paralyze, Silence, Transparency, Invulnerable, Taunt, Dodge, Burn, Synergy, Shock, Delay, Generated, Need, Loop, Program, Switch, Catch, Bullseye, Wanted, Erase, Darkspawn, Flowery Power, Mold Spore, Fade, Prophecy Murals, Quest, Goal, Reward, Cycle, Kill, Overflow");
  var TRIBES = {
    Tem: "TEMMIE",
    Temmie: "TEMMIE",
    Dog: "DOG",
    Amalgamate: "AMALGAMATE",
    "G Follower": "G_FOLLOWER",
    "Lost Soul": "LOST_SOUL",
    Frog: "FROGGIT",
    Mold: "MOLD",
    Snail: "SNAIL",
    Bomb: "BOMB",
    Plant: "PLANT",
    "Royal Guard": "ROYAL_GUARD",
    "Chaos Weapon": "CHAOS_WEAPON",
    Piece: "PIECE",
    Arachnid: "ARACHNID",
    "Royal Invention": "ROYAL_INVENTION",
    Plug: "PLUG",
    "Thrashing Part": "THRASHING_PART",
    Bargain: "BARGAIN",
    Dance: "DANCE",
    "Giga Attack": "GIGA_ATTACK",
    Round: "ROUND",
    Pack: "PACK"
  };
  var SOULS = list("DETERMINATION, PATIENCE, BRAVERY, INTEGRITY, PERSEVERANCE, KINDNESS, JUSTICE");
  var RARITIES = list("BASE, COMMON, RARE, EPIC, LEGENDARY, TOKEN");
  var CODES = { Goal: "QUEST_GOAL", Reward: "QUEST_REWARD", Paralyzed: "PARALYZE", Silenced: "SILENCE" };
  var codeOf = (w) => CODES[w] || w.toUpperCase().replace(/[ -]/g, "_");
  var escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  var plainName = (s) => String(s ?? "").replace(/[\u200b-\u200d\u2060\ufeff]/g, "").replace(/^[\s_{]+|[\s_}]+$/g, "");
  var nameKey = (s) => plainName(s).toLowerCase();
  function singulars(name) {
    const k = nameKey(name);
    const out = [k];
    const cut = (end, to) => {
      if (k.length > end.length + 1 && k.endsWith(end)) out.push(k.slice(0, -end.length) + to);
    };
    cut("ies", "y");
    cut("ves", "f");
    cut("ves", "fe");
    cut("men", "man");
    cut("es", "");
    cut("s", "");
    return out;
  }
  var MANY = (n) => /[^aeiou]y$/i.test(n) ? `${escRe(n.slice(0, -1))}(?:y|ys|ies)` : /[^f]fe?$/i.test(n) ? `${escRe(n.replace(/fe?$/i, ""))}(?:fe?s?|ves)` : /(?:s|x|z|ch|sh)$/i.test(n) ? `${escRe(n)}(?:e?s)?` : /man$/.test(n) ? `${escRe(n.slice(0, -2))}(?:ans?|en)` : `${escRe(n)}s?`;
  var manyOf = (n) => /[^aeiou]y$/i.test(n) ? `${n.slice(0, -1)}ies` : /(?:s|x|z|ch|sh)$/i.test(n) ? `${n}es` : `${n}s`;
  function split(pieces, re, make) {
    const out = [];
    for (const p of pieces) {
      if (p.t !== "text" || p.left) {
        out.push(p);
        continue;
      }
      let last = 0;
      re.lastIndex = 0;
      for (const m of p.s.matchAll(re)) {
        const x = make(m);
        if (!x) continue;
        const at2 = m.index + m[1].length;
        if (at2 > last) out.push({ t: "text", s: p.s.slice(last, at2) });
        out.push(x);
        last = m.index + m[0].length;
      }
      if (last < p.s.length) out.push({ t: "text", s: p.s.slice(last) });
    }
    return out;
  }
  var START = "(^|[^\\p{L}\\p{N}_])";
  var END = "(?![\\p{L}\\p{N}_])";
  var any = (words2) => [...words2].sort((a, b) => b.length - a.length).map((w) => escRe(w).replace(/ /g, "\\s")).join("|");
  var words = /* @__PURE__ */ new Map();
  var wordsRe = null;
  var addWord = (map, w, x) => {
    if (!map.has(w)) map.set(w, x);
  };
  for (const k of [...KEYWORDS, "Paralyzed", "Silenced"]) {
    addWord(words, k, { kind: "kw", key: codeOf(k) });
    addWord(words, k.replace(/ [a-z]/g, (x) => x.toUpperCase()), { kind: "kw", key: codeOf(k) });
  }
  for (const [n, key2] of Object.entries(TRIBES)) {
    addWord(words, n, { kind: "tribe", key: key2 });
    addWord(words, `${n}s`, { kind: "tribe", key: key2, many: true });
  }
  function wordsOf(own) {
    if (!own || !((own.keywords || []).length + (own.tribes || []).length)) {
      wordsRe = wordsRe || new RegExp(`${START}(${any(words.keys())})${END}`, "gu");
      return [words, wordsRe];
    }
    const all = /* @__PURE__ */ new Map();
    for (const n of own.keywords || []) if (n) addWord(all, plainName(n), { kind: "kw", own: plainName(n) });
    for (const n of own.tribes || []) if (n) {
      addWord(all, plainName(n), { kind: "tribe", own: plainName(n) });
      addWord(all, `${plainName(n)}s`, { kind: "tribe", own: plainName(n) });
    }
    for (const [w, x] of words) addWord(all, w, x);
    return [all, new RegExp(`${START}(${any(all.keys())})${END}`, "gu")];
  }
  var STAT = { atk: "ATK", hp: "HP", dmg: "DMG", kr: "KR", g: "G", cost: "cost" };
  var EXACT = /* @__PURE__ */ new Set(["SWITCH", ...RARITIES]);
  var COLOR_RE = new RegExp(`${START}(${[...EXACT, ...SOULS, "DT", "COST"].join("|")})${END}`, "giu");
  var STAT_RE = /(^|[^\p{L}_])(ATK|HP|DMG|KR|G(?!['’]\p{L}|\.? ?Blaster))(?![\p{L}\p{N}_])/giu;
  var STATS_RE = /(^|[^\d/])([+-]?\d+\/[+-]?\d+(?:\/[+-]?\d+)?)(?![\d/])/g;
  function namesRe(names) {
    if (!names.size) return null;
    const by = /* @__PURE__ */ new Map();
    for (const [n, as] of names) if (!by.has(nameKey(n))) by.set(nameKey(n), as);
    return [by, new RegExp(`${START}(${[...names.keys()].sort((a, b) => b.length - a.length).map(MANY).join("|")})${END}`, "gu")];
  }
  function readText(text, ctx = {}) {
    const held = [];
    const hold = (x) => `${held.push(x) - 1}`;
    const names = /* @__PURE__ */ new Map();
    for (const n of ctx.names || []) {
      const o = typeof n === "string" ? { name: n } : n;
      const s = plainName(o && o.name);
      if (s && !names.has(s)) names.set(s, o.underline ? "thing" : "card");
    }
    const cards2 = new Set([...names].filter(([, as]) => as === "card").map(([n]) => nameKey(n)));
    const things = new Set([...names].filter(([, as]) => as === "thing").map(([n]) => nameKey(n)));
    const all = String(text ?? "");
    for (const n of ctx.game || []) if (all.includes(n.slice(0, -2)) && !names.has(n)) names.set(n, "card");
    const byName = namesRe(names);
    const [allWords, wordRe] = wordsOf(ctx.own);
    function plain(s, marked) {
      let l = [{ t: "text", s }];
      if (!marked) {
        if (byName) l = split(l, byName[1], (m) => ({ t: "name", s: m[2], as: singulars(m[2]).map((k) => byName[0].get(k)).find(Boolean) || "card" }));
        l = split(l, wordRe, (m) => ({ t: "word", s: m[2], ...allWords.get(m[2].replace(/\s/g, " ")) }));
      }
      l = split(l, COLOR_RE, (m) => {
        const w = m[2];
        const up = w.toUpperCase();
        if (EXACT.has(up)) return w === up ? { t: up === "SWITCH" ? "soul" : "rarity", s: w, key: up } : null;
        return up === "DT" ? { t: "rarity", s: w, key: "DETERMINATION" } : up === "COST" ? { t: "stat", s: w, key: "cost" } : { t: "soul", s: w, key: up };
      });
      l = split(l, STAT_RE, (m) => ({ t: "stat", s: m[2], key: STAT[m[2].toLowerCase()] }));
      return split(l, STATS_RE, (m) => ({ t: "stats", v: m[2].split("/") }));
    }
    function inline(s) {
      const out = [];
      let last = 0;
      const add = (x, marked) => {
        for (const [i, p] of x.split(/(\u0001\d+\u0002|\n)/).entries()) if (i % 2) out.push(p === "\n" ? { t: "br" } : held[Number(p.slice(1, -1))]);
        else if (p) out.push(...plain(p, marked));
      };
      for (const m of s.matchAll(/\{([^{}\u0001\u0002\n]+?)\}|_([^\n]+?)_/g)) {
        if (m.index > last) add(s.slice(last, m.index));
        if (m[1] !== void 0) {
          const n = plainName(m[1]);
          out.push({ t: "name", s: m[1].trim(), as: singulars(n).some((k) => things.has(k) || UC_ARTIFACTS.has(k) && !cards2.has(k)) ? "thing" : "card" });
        } else {
          const word = allWords.get(m[2].trim());
          const at2 = out.length;
          if (word) out.push({ t: "word", s: m[2], ...word });
          else {
            add(m[2], true);
            out.push({ t: "under", in: out.splice(at2) });
          }
        }
        last = m.index + m[0].length;
      }
      if (last < s.length) add(s.slice(last));
      return out;
    }
    let side = 0;
    const read = (s, asIs) => {
      let t = holdCodes(s, (c) => hold(readCode(c, ctx, read)));
      if (asIs) return t.split(/(\u0001\d+\u0002)/).filter(Boolean).map((p) => p[0] === "" ? held[Number(p.slice(1, -1))] : { t: "text", s: p });
      t = t.replace(/\\([A-Za-z0-9-]+|[^\sA-Za-z0-9\u0001\u0002])/g, (m, w) => hold({ t: "text", s: w, left: true }));
      t = t.replace(/\{(#?[A-Za-z0-9]+)[;|]([^{}]*)\}/g, (m, color, x) => hold({ t: "color", color, in: inline(x) }));
      t = t.replace(/\[\[([^\]]+)\]\]/g, (m, x) => hold({ t: "switch", side: side++ % 2, in: inline(x) }));
      return inline(t);
    };
    return join(read(all.replace(/\r\n?|<br ?\/?>/gi, "\n").replace(/[\u0001\u0002]/g, "")));
  }
  function join(l) {
    const out = [];
    for (const p of l) {
      const b = out[out.length - 1];
      if (p.t === "text" && b && b.t === "text" && !p.left && !b.left) b.s += p.s;
      else out.push(p.in ? { ...p, in: join(p.in) } : p);
    }
    return out;
  }
  var said = (c) => c.toLowerCase().replace(/_/g, " ").replace(/^./, (x) => x.toUpperCase());
  var TRIBE_WORD = Object.fromEntries(Object.entries(TRIBES).reverse().map(([n, c]) => [c, n]));
  function readCode(raw, ctx, read) {
    const m = /^\{\{([A-Za-z_]+)(?::([\s\S]*))?\}\}$/.exec(raw);
    if (!m) return { t: "code", code: raw };
    const key2 = m[1].toUpperCase();
    if (key2 === "STATS") return { t: "stats", v: String(m[2] || "").split("|"), code: raw };
    if (key2 === "SWITCH_LEFT" || key2 === "SWITCH_RIGHT") return { t: "switch", side: key2 === "SWITCH_LEFT" ? 0 : 1, in: read(String(m[2] || "").replace(/^[^|]*\|/, "")) };
    const args = String(m[2] || "").split("|");
    const over = args.find((x2) => x2.startsWith("override="));
    const s = over && (over.split("=")[1] || "");
    const [a, b] = args.filter((x2) => !x2.startsWith("override="));
    const many = Number(b) > 1;
    const x = { code: raw };
    const known = (as, id) => {
      const n = s || ctx.nameOf && ctx.nameOf(Number(id), as) || as === "thing" && UC_ARTIFACT_NAMES.get(Number(id));
      return { t: "name", as, s: n ? many && !s ? manyOf(n) : n : as === "card" ? "a card" : "an artifact", lost: !n, ...x };
    };
    if (key2 === "KW") {
      const own = /^WZ_/.test(a || "");
      return { t: "word", kind: "kw", key: a, s: s || said((a || "").replace(/^WZ_|^QUEST_(?=.)/, "")), ...own ? { own: said(a.slice(3)) } : {}, ...x };
    }
    if (key2 === "TRIBE") return { t: "word", kind: "tribe", key: a, many, s: s || (TRIBE_WORD[a] || said(a || "")) + (many ? "s" : ""), ...x };
    if (key2 === "CARD") return known("card", a);
    if (key2 === "ARTIFACT" || key2 === "QUEST") return known("thing", a);
    if (key2 === "ENCHANT") return { t: "name", as: "thing", s: s || said((a || "").replace(/^GALLERY_/, "")), ...x };
    if (key2 === "SOUL") return { t: "soul", key: a, s: s || a || "", ...x };
    if (key2 === "RARITY") return { t: "rarity", key: a, s: s || a || "", ...x };
    const stat = { ATK: "ATK", HP: "HP", DMG: "DMG", KR: "KR", GOLD: "G", COST: "cost" }[key2];
    if (stat) return { t: "stat", key: stat, s: s || stat, n: a || "", ...x };
    if (key2 === "STYLE") return { t: "style", style: a, in: read(args.slice(1).join("|"), true), ...x };
    return { t: "code", code: raw };
  }
  function holdCodes(text, fn) {
    let out = "";
    let from2 = 0;
    let i;
    while ((i = text.indexOf("{{", from2)) >= 0) {
      let depth = 1;
      let j = i + 2;
      while (j < text.length && depth) {
        if (text.startsWith("{{", j)) {
          depth++;
          j += 2;
        } else if (text.startsWith("}}", j)) {
          depth--;
          j += 2;
        } else j++;
      }
      if (depth) break;
      out += text.slice(from2, i) + fn(text.slice(i, j));
      from2 = j;
    }
    return out + text.slice(from2);
  }
  function typedText(pieces, nameCode = () => null) {
    const one = (p) => {
      switch (p.t) {
        case "text":
          return p.left ? `\\${p.s}` : p.s;
        case "br":
          return "\n";
        case "name":
          return nameCode(p) || (p.lost ? p.s : p.as === "thing" ? `_${p.s}_` : `{${p.s}}`);
        case "under": {
          const inside = typedText(p.in, nameCode);
          return nameCode({ t: "name", as: "thing", s: inside }) || `_${inside}_`;
        }
        case "word":
          return p.own || !words.has(p.s) ? `_${p.s}_` : p.s;
        case "stats":
          return p.v.join("/");
        case "stat":
          return `${p.n ? `${p.n} ` : ""}${p.s}`;
        case "switch":
          return `[[${typedText(p.in, nameCode)}]]`;
        case "color":
          return `{${p.color};${typedText(p.in, nameCode)}}`;
        case "style":
          return typedText(p.in, nameCode);
        case "code":
          return "";
        default:
          return p.s;
      }
    };
    return pieces.map(one).join("");
  }

  // ../../home/claude/wizascript/packages/deltacards/card-text.js
  var from = null;
  var several = [];
  function gameNames(W) {
    let l = null;
    try {
      l = W.allCards;
    } catch (e) {
    }
    if (!Array.isArray(l) || !l.length) return [];
    if (from !== l || several.of !== l.length) {
      from = l;
      several = [...new Set(l.filter((c) => !((c && (c.fixedId || c.id)) >= 15e5)).map((c) => plainName(c && c.name)).filter((n) => /\S\s+\S/.test(n) && n.length >= 5 && !/[<>{}[\]_\\]/.test(n)))];
      several.of = l.length;
    }
    return several;
  }

  // ../../home/claude/wizascript/packages/card-maker/gallery/format.js
  var TRIBES2 = Object.keys(TRIBES);
  var SWITCH_NAME = `<span style="color:transparent;text-shadow:none;background:linear-gradient(90deg,${BASE_WORD_COLORS.PATIENCE} 50%,${BASE_WORD_COLORS.DETERMINATION} 50%);-webkit-background-clip:text;background-clip:text;">SWITCH</span>`;
  var SWITCH_BOX = "padding:0 .2em;border-radius:.3em;-webkit-box-decoration-break:clone;box-decoration-break:clone;";
  var SWITCH_BG = ["rgba(0, 255, 255, 0.4)", "rgba(255, 0, 0, 0.4)"];
  var CLASS_LOOK = { underlined: "text-decoration:underline;", yellow: `color:${BASE_WORD_COLORS.G};`, "atk-color": `color:${BASE_WORD_COLORS.ATK};`, "hp-color": `color:${BASE_WORD_COLORS.HP};`, "dmg-color": `color:${BASE_WORD_COLORS.DMG};`, "cost-color": `color:${BASE_WORD_COLORS.cost};` };
  function gameCardNames() {
    if (typeof globalThis !== "undefined" && Array.isArray(globalThis.WZ_CARD_NAMES)) return globalThis.WZ_CARD_NAMES;
    return gameNames(typeof unsafeWindow !== "undefined" ? unsafeWindow : globalThis);
  }
  var span = (style2, html2, cls) => `<span${cls ? ` class="${cls}"` : ""} style="${style2}">${html2}</span>`;
  var under = (html2, cls) => span("text-decoration:underline;", html2, cls);
  var colored = (c, html2) => c ? span(`color:${c};`, html2) : html2;
  function stats(v) {
    const c = ["cost", "ATK", "HP"].slice(3 - v.length);
    return v.map((x, i) => String(x).replace(/^([+-]?)(.*)$/s, (m, sign, n) => `${sign}${colored(BASE_WORD_COLORS[c[i]], escapeHtml(n))}`)).join("/");
  }
  function piece(p) {
    switch (p.t) {
      case "text":
        return escapeHtml(p.s);
      case "br":
        return "<br>";
      case "name":
        return p.lost ? escapeHtml(p.s) : p.as === "thing" ? under(escapeHtml(p.s), "uc-card-ref") : span(`color:${BASE_WORD_COLORS.PATIENCE};`, escapeHtml(p.s), "uc-card-ref");
      case "under":
        return under(html(p.in));
      case "word":
        return under(escapeHtml(p.s));
      case "soul":
        return p.key === "SWITCH" ? SWITCH_NAME : colored(BASE_WORD_COLORS[p.key], escapeHtml(p.s));
      case "rarity":
        return colored(BASE_WORD_COLORS[p.key], escapeHtml(p.s));
      case "stat":
        return `${p.n ? `${escapeHtml(p.n)} ` : ""}${colored(BASE_WORD_COLORS[p.key], escapeHtml(p.s))}`;
      case "stats":
        return stats(p.v);
      case "switch":
        return span(`${SWITCH_BOX}background-color:${SWITCH_BG[p.side ? 1 : 0]};`, html(p.in));
      case "color":
        return span(`color:${/^#?[A-Za-z0-9]+$/.test(p.color) ? p.color : "inherit"}`, html(p.in));
      case "style": {
        const look = CLASS_LOOK[p.style] || (BASE_WORD_COLORS[p.style] ? `color:${BASE_WORD_COLORS[p.style]};` : "");
        return look ? span(look, html(p.in)) : html(p.in);
      }
      default:
        return "";
    }
  }
  var html = (pieces) => pieces.map(piece).join("");
  function formatText(desc, names = []) {
    return desc ? html(readText(desc, { names, game: gameCardNames() })) : "";
  }

  // ../../home/claude/wizascript/packages/card-maker/gallery/powers.js
  var POWERS = [
    { word: "Charge", icon: "charge" },
    { word: "Haste", icon: "haste" },
    { word: "Armor", icon: "armor" },
    { word: "Disarmed", icon: "disarmed", game: "Disarmed" },
    { word: "Candy", icon: "candy" },
    { word: "Transparency", icon: "transparency" },
    { word: "Invulnerable", icon: "invulnerable" },
    { word: "Taunt", icon: "taunt" },
    { word: "Dodge", icon: "dodge", counter: true },
    { word: "Loop", icon: "loop", counter: true },
    { word: "Program", icon: "program", counter: true },
    { word: "Fade", icon: "fade", counter: true },
    { word: "Wanted", icon: "wanted" },
    { word: "Darkspawn", icon: "darkspawn" },
    { word: "KR", icon: "kr", game: "KR" }
  ];
  var TRIGGERS = [
    { word: "Support", icon: "support" },
    { word: "Shock", icon: "shock" },
    { word: "Bullseye", icon: "bullseye" }
  ];
  var ORDER = ["charge", "haste", "taunt", "kr", "candy", "armor", "transparency", "disarmed", "invulnerable", "wanted", "darkspawn", "dodge", "loop", "bullseye", "program", "fade", "shock", "support"];
  var BY_WORD = new Map(POWERS.map((p) => [p.word.toLowerCase(), p]));
  function plainText(desc) {
    return String(desc || "").replace(/\{\{stats:([^}]*)\}\}/gi, (m, a) => a.split("|").join("/")).replace(/\{\{[^}]*\}\}/g, "").replace(/\{#?[A-Za-z0-9]+[;|]([^{}]*)\}/g, "$1").replace(/\{([^{}]+)\}/g, "$1").replace(/\[\[([^\]]+)\]\]/g, "$1").replace(/_(.+?)_/g, "$1").replace(/\\(.)/g, "$1");
  }
  function sentencePowers(sentence) {
    const s = sentence.trim();
    if (!s) return [];
    if (/^can[’']?t attack$/i.test(s)) return [{ ...BY_WORD.get("disarmed") }];
    const out = [];
    for (const piece3 of s.split(/\s*(?:,|\band\b)\s*/)) {
      if (!piece3) continue;
      const m = /^([A-Z][A-Za-z]*)(?:\s*\((\d+)\))?$/.exec(piece3.trim());
      const p = m && BY_WORD.get(m[1].toLowerCase());
      if (!p || m[1][0] !== p.word[0]) return null;
      out.push({ ...p, count: p.counter && m[2] ? Number(m[2]) : null });
    }
    return out;
  }
  function powersFor(part) {
    if (!part || part.type !== "Monster" || part.picture) return [];
    const text = plainText(part.desc);
    const found2 = [];
    const seen = /* @__PURE__ */ new Set();
    const add = (p) => {
      if (!seen.has(p.icon)) {
        seen.add(p.icon);
        found2.push(p);
      }
    };
    const head = text.split(":")[0];
    const hasColon = text.includes(":");
    const sentences = head.split(/[.\n]/);
    if (hasColon) sentences.pop();
    for (const s of sentences) {
      const ps = sentencePowers(s);
      if (ps === null) break;
      ps.forEach(add);
    }
    const heads = [...text.matchAll(/(?:^|[.\n:]\s*)([A-Z][^.:\n]{0,80}):/g)].map((m) => m[1].split(/\s*(?:,|\band\b)\s*/).map((w) => w.trim()));
    for (const t of TRIGGERS) if (heads.some((ws) => ws.includes(t.word))) add({ ...t });
    for (const ws of heads) if (ws.length > 1) for (const w of ws) {
      const p = BY_WORD.get(w.toLowerCase());
      if (p && !p.counter && p.word === w) add({ ...p });
    }
    const program = heads.flat().map((w) => /^Program \((\d+)\)$/.exec(w)).find(Boolean);
    if (program) add({ ...BY_WORD.get("program"), count: Number(program[1]) });
    const fade = /\bFade \((\d+)\):/.exec(text);
    if (fade) add({ ...BY_WORD.get("fade"), count: Number(fade[1]) });
    return found2.sort((a, b) => ORDER.indexOf(a.icon) - ORDER.indexOf(b.icon));
  }
  function powerSources(p, { uce, uc }) {
    const game = p.game || p.icon.charAt(0).toUpperCase() + p.icon.slice(1);
    return [`${uce}images/powers/${p.icon}.png`, `${uc}/images/powers/${game}.png`];
  }

  // ../../home/claude/wizascript/packages/card-maker/gallery/artpic.js
  var ONE = 176;
  var TWO = 176 * 2 + 3;
  var H = 246;
  var BORDER = 2;
  var PAD = 8;
  var cache = /* @__PURE__ */ new Map();
  var ready = /* @__PURE__ */ new Map();
  var listeners = [];
  var notifyTimer = 0;
  function onArtPicsChange(f) {
    listeners.push(f);
  }
  function changed() {
    clearTimeout(notifyTimer);
    notifyTimer = setTimeout(() => listeners.forEach((f) => {
      try {
        f();
      } catch (e) {
      }
    }), 30);
  }
  function load(src) {
    return new Promise((ok) => {
      const img = new Image();
      if (!/^(data|blob):/.test(src)) img.crossOrigin = "anonymous";
      img.onload = () => ok(img);
      img.onerror = () => ok(null);
      img.src = src;
    });
  }
  function stripPieces(px, w, h2) {
    const at2 = (x, y) => (y * w + x) * 4;
    const counts = /* @__PURE__ */ new Map();
    for (let i = 0; i < px.length; i += 16) {
      const k = px[i] >> 4 << 8 | px[i + 1] >> 4 << 4 | px[i + 2] >> 4;
      counts.set(k, (counts.get(k) || 0) + 1);
    }
    let bk = 0, best = -1;
    for (const [k, n] of counts) if (n > best) {
      best = n;
      bk = k;
    }
    let bg = [(bk >> 8 & 15) * 16 + 8, (bk >> 4 & 15) * 16 + 8, (bk & 15) * 16 + 8];
    for (let i = 0; i < px.length; i += 16) {
      if ((px[i] >> 4 << 8 | px[i + 1] >> 4 << 4 | px[i + 2] >> 4) === bk) {
        bg = [px[i], px[i + 1], px[i + 2]];
        break;
      }
    }
    const ink = new Uint8Array(w * h2);
    for (let p = 0, i = 0; p < ink.length; p++, i += 4) {
      if (px[i + 3] >= 40 && Math.abs(px[i] - bg[0]) + Math.abs(px[i + 1] - bg[1]) + Math.abs(px[i + 2] - bg[2]) > 60) ink[p] = 1;
    }
    const colShare = (x, y0, y1) => {
      let n = 0;
      for (let y = y0; y <= y1; y++) n += ink[y * w + x];
      return n / (y1 - y0 + 1);
    };
    const rowShare = (y, x0, x1) => {
      let n = 0;
      for (let x = x0; x <= x1; x++) n += ink[y * w + x];
      return n / (x1 - x0 + 1);
    };
    if (w < 120 || h2 < 20 || w / h2 < 2.2) return null;
    let l = 0, r = w - 1, t = 0, b = h2 - 1;
    const midY0 = Math.floor(h2 * 0.2), midY1 = Math.ceil(h2 * 0.8);
    while (l < 8 && colShare(l, midY0, midY1) > 0.9) l++;
    while (r > w - 9 && colShare(r, midY0, midY1) > 0.9) r--;
    while (t < 8 && rowShare(t, l, r) > 0.9) t++;
    while (b > h2 - 9 && rowShare(b, l, r) > 0.9) b--;
    if (l === 0 || t === 0) return null;
    const border = [px[at2(0, h2 >> 1)], px[at2(0, h2 >> 1) + 1], px[at2(0, h2 >> 1) + 2]];
    const run = (x) => {
      let best2 = 0, n = 0;
      for (let y = t; y <= b; y++) {
        n = ink[y * w + x] ? n + 1 : 0;
        if (n > best2) best2 = n;
      }
      return best2;
    };
    const tall = Math.max(16, Math.round((b - t + 1) * 0.6));
    let dividers = [];
    for (let x = l + 3; x <= r - 3; x++) {
      if (run(x) >= tall) {
        const last = dividers[dividers.length - 1];
        if (last && x - last[1] <= 1) last[1] = x;
        else dividers.push([x, x]);
      }
    }
    dividers = dividers.filter(([a, z]) => z - a >= 1);
    if (!dividers.length || dividers.length > 3) return null;
    const bounds = [l, ...dividers.flatMap(([a, z]) => [a - 1, z + 1]), r];
    const trim = (x0, x1) => {
      let y0 = t, y1 = b;
      const rowHas = (y) => {
        for (let x = x0; x <= x1; x++) if (ink[y * w + x]) return true;
        return false;
      };
      const colHas = (x) => {
        for (let y = y0; y <= y1; y++) if (ink[y * w + x]) return true;
        return false;
      };
      while (y0 < y1 && !rowHas(y0)) y0++;
      while (y1 > y0 && !rowHas(y1)) y1--;
      while (x0 < x1 && !colHas(x0)) x0++;
      while (x1 > x0 && !colHas(x1)) x1--;
      return x1 - x0 < 2 || y1 - y0 < 2 ? null : { x0, y0, x1, y1 };
    };
    const pieces = [];
    for (let i = 0; i < bounds.length; i += 2) pieces.push(trim(bounds[i], bounds[i + 1]));
    const desc = pieces.pop();
    const head = pieces.filter(Boolean);
    if (!desc || !head.length) return null;
    return { ink, border, bg, head, desc, lines: textLines(ink, w, desc) };
  }
  function textLines(ink, w, box) {
    const rowHas = (y) => {
      for (let x = box.x0; x <= box.x1; x++) if (ink[y * w + x]) return true;
      return false;
    };
    const rows = [];
    let s = -1;
    for (let y = box.y0; y <= box.y1 + 1; y++) {
      const on = y <= box.y1 && rowHas(y);
      if (on && s < 0) s = y;
      else if (!on && s >= 0) {
        rows.push([s, y - 1]);
        s = -1;
      }
    }
    if (!rows.length) return null;
    const heights = rows.map(([a, z]) => z - a + 1).sort((a, b) => a - b);
    const lineH = heights[heights.length >> 1];
    const gap = Math.max(5, Math.round(lineH * 0.38));
    const lines = rows.map(([y0, y1]) => {
      const colHas = (x) => {
        for (let y = y0; y <= y1; y++) if (ink[y * w + x]) return true;
        return false;
      };
      const words2 = [];
      let ws = -1, empty = 0;
      for (let x = box.x0; x <= box.x1 + gap; x++) {
        if (x <= box.x1 && colHas(x)) {
          if (ws < 0) ws = x;
          empty = 0;
        } else if (ws >= 0 && (++empty >= gap || x > box.x1)) {
          words2.push([ws, x - empty]);
          ws = -1;
          empty = 0;
        }
      }
      const ends = /* @__PURE__ */ new Map();
      for (let x = box.x0; x <= box.x1; x++) {
        for (let y = y1; y >= y0; y--) if (ink[y * w + x]) {
          ends.set(y, (ends.get(y) || 0) + 1);
          break;
        }
      }
      let base = y1, most = 0;
      for (const [y, n] of ends) if (n > most || n === most && y < base) {
        most = n;
        base = y;
      }
      return { y0, y1, base, words: words2 };
    });
    const gaps = [];
    lines.forEach((ln) => {
      for (let i = 1; i < ln.words.length; i++) gaps.push(ln.words[i][0] - ln.words[i - 1][1] - 1);
    });
    gaps.sort((a, b) => a - b);
    const space = gaps.length ? gaps[gaps.length >> 1] : gap + 2;
    lines.forEach((ln, i) => {
      const next = lines[i + 1];
      ln.forced = !!next && next.words.length > 0 && ln.words.length > 0 && ln.words[ln.words.length - 1][1] + space + (next.words[0][1] - next.words[0][0] + 1) <= box.x1 - 2;
    });
    const pitches = [];
    for (let i = 1; i < lines.length; i++) pitches.push(lines[i].y0 - lines[i - 1].y0);
    pitches.sort((a, b) => a - b);
    return { lines, space, pitch: pitches.length ? pitches[pitches.length >> 1] : lineH + 4 };
  }
  function flow(text, width) {
    const out = [];
    let x = 0, y = 0;
    const asc = Math.max(...text.lines.map((ln) => ln.base - ln.y0));
    const offset = (ln) => asc - (ln.base - ln.y0);
    const wide = Math.max(...text.lines.flatMap((ln) => ln.words.map(([a, z]) => z - a + 1)), 0);
    if (wide > width) return null;
    text.lines.forEach((ln) => {
      ln.words.forEach(([a, z]) => {
        const ww = z - a + 1;
        if (x > 0 && x + text.space + ww > width) {
          x = 0;
          y += text.pitch;
        } else if (x > 0) x += text.space;
        out.push({ src: [a, z, ln.y0, ln.y1], x, y: y + offset(ln) });
        x += ww;
      });
      if (ln.forced) {
        x = 0;
        y += text.pitch;
      }
    });
    if (text.lines[text.lines.length - 1].forced) y -= text.pitch;
    const bottom = Math.max(0, ...out.map((o) => o.y + o.src[3] - o.src[2] + 1));
    return { words: out, height: Math.max(bottom, y + text.pitch) };
  }
  function layoutStrip(p) {
    if (!p.lines) return null;
    for (const tw of [ONE, TWO]) {
      const inner = tw - 2 * (BORDER + PAD);
      const heads = [];
      let x = 0, y = 0, rowH = 0, fits = true;
      for (const b of p.head) {
        const bw = b.x1 - b.x0 + 1, bh = b.y1 - b.y0 + 1;
        if (bw > inner) {
          fits = false;
          break;
        }
        if (x > 0 && x + 10 + bw > inner) {
          x = 0;
          y += rowH + 6;
          rowH = 0;
        } else if (x > 0) x += 10;
        heads.push({ b, x, y });
        x += bw;
        rowH = Math.max(rowH, bh);
      }
      if (!fits) continue;
      heads.forEach((hd) => {
        const rowItems = heads.filter((o) => o.y === hd.y);
        const tall = Math.max(...rowItems.map((o) => o.b.y1 - o.b.y0 + 1));
        hd.dy = Math.floor((tall - (hd.b.y1 - hd.b.y0 + 1)) / 2);
      });
      const headH = y + rowH;
      const text = flow(p.lines, inner);
      if (!text) continue;
      const need = BORDER + PAD + headH + 9 + text.height + PAD + BORDER;
      if (tw === ONE && need > H) continue;
      return { w: tw, h: Math.max(H, need), heads, headH, text };
    }
    return null;
  }
  function draw(img, p, lay) {
    const c = document.createElement("canvas");
    c.width = lay.w;
    c.height = lay.h;
    const g = c.getContext("2d");
    g.imageSmoothingEnabled = false;
    g.fillStyle = `rgb(${p.bg.join(",")})`;
    g.fillRect(0, 0, lay.w, lay.h);
    g.fillStyle = `rgb(${p.border.join(",")})`;
    g.fillRect(0, 0, lay.w, BORDER);
    g.fillRect(0, lay.h - BORDER, lay.w, BORDER);
    g.fillRect(0, 0, BORDER, lay.h);
    g.fillRect(lay.w - BORDER, 0, BORDER, lay.h);
    const ox = BORDER + PAD, oy = BORDER + PAD;
    lay.heads.forEach(({ b, x, y, dy }) => {
      const bw = b.x1 - b.x0 + 1, bh = b.y1 - b.y0 + 1;
      g.drawImage(img, b.x0, b.y0, bw, bh, ox + x, oy + y + dy, bw, bh);
    });
    const ty = oy + lay.headH + 3;
    g.fillRect(BORDER, ty, lay.w - 2 * BORDER, 1);
    lay.text.words.forEach(({ src: [x0, x1, y0, y1], x, y }) => {
      g.drawImage(img, x0, y0, x1 - x0 + 1, y1 - y0 + 1, ox + x, ty + 6 + y, x1 - x0 + 1, y1 - y0 + 1);
    });
    return c.toDataURL("image/png");
  }
  function restackArtifact(src) {
    if (!src) return Promise.resolve(null);
    if (!cache.has(src)) {
      cache.set(src, load(src).then((img) => {
        if (!img) return null;
        const w = img.naturalWidth, h2 = img.naturalHeight;
        let px;
        try {
          const c = document.createElement("canvas");
          c.width = w;
          c.height = h2;
          const g = c.getContext("2d");
          g.drawImage(img, 0, 0);
          px = g.getImageData(0, 0, w, h2).data;
        } catch (e) {
          return { w, h: h2, url: null };
        }
        const pieces = stripPieces(px, w, h2);
        const lay = pieces && layoutStrip(pieces);
        return lay ? { url: draw(img, pieces, lay), w: lay.w, h: lay.h, restacked: true } : { w, h: h2, url: null };
      }).catch(() => null).then((r) => {
        ready.set(src, r);
        return r;
      }));
    }
    return cache.get(src);
  }
  var plainWidth = (w) => Math.min(w || ONE, w > ONE * 1.15 ? TWO : ONE);
  function artPicTile(h2, src) {
    const img = h2("img", { class: "wz-gl-artpic", src, alt: "", style: { width: ONE + "px" } });
    const apply = (r) => {
      if (!r) return false;
      if (r.url) {
        img.src = r.url;
        img.style.width = r.w + "px";
        img.classList.add("wz-gl-restacked");
      } else img.style.width = plainWidth(r.w) + "px";
      return true;
    };
    if (ready.has(src)) apply(ready.get(src));
    else restackArtifact(src).then((r) => {
      if (apply(r)) changed();
    });
    return img;
  }

  // ../../home/claude/wizascript/packages/deltacards/theme.js
  var THEME_SECONDS = 10;
  var MIN_SECONDS = 0.5;
  var MAX_FILE = 80 * 1024 * 1024;
  var MAX_SOURCE_SECONDS = 20 * 60;
  var RATE = 48e3;
  var canHaveTheme = (kind, rarity) => String(kind).toLowerCase() === "monster" && /(^|_)(LEGENDARY|DETERMINATION)$/.test(rarity || "");
  var isTheme = (t) => !!(t && typeof t.data === "string" && t.data.length < 24e5 && /^data:audio\/(ogg|wav);base64,[A-Za-z0-9+/]+=*$/.test(t.data));
  function themeBlob(theme) {
    const [head, body] = theme.data.split(",");
    return new Blob([Uint8Array.from(atob(body), (c) => c.charCodeAt(0))], { type: head.slice(5, head.indexOf(";")) });
  }
  var toData = (bytes2, type) => {
    let t = "";
    for (let i = 0; i < bytes2.length; i += 8192) t += String.fromCharCode(...bytes2.subarray(i, i + 8192));
    return `data:${type};base64,${btoa(t)}`;
  };
  var THEMES_RAW = "https://raw.githubusercontent.com/theWiza2341/Wizascript/sounds/themes/";
  var readThemes = (index) => Object.fromEntries(Object.entries(index && index.themes || {}).filter(([k, t]) => /^[0-9a-z]{3,8}-\d{1,2}$/.test(k) && t && /^[0-9a-z-]{8,40}\.(ogg|wav)$/.test(t.f)).map(([k, t]) => [k, { url: THEMES_RAW + t.f, seconds: Number(t.s) || 0 }]));
  var fetched = /* @__PURE__ */ new Map();
  function hostedSound(url) {
    if (!fetched.has(url)) fetched.set(url, fetch(url, { cache: "force-cache" }).then(async (r) => {
      if (!r.ok) throw new Error(String(r.status));
      return URL.createObjectURL(await r.blob());
    }).catch((e) => {
      fetched.delete(url);
      throw e;
    }));
    return fetched.get(url);
  }
  var POOL_THEMES_RAW = "https://raw.githubusercontent.com/theWiza2341/Wizascript/boss/gallery-boss/themes/";
  var isHosted = (t) => !!(t && typeof t.url === "string" && (t.url.startsWith(THEMES_RAW) || t.url.startsWith(POOL_THEMES_RAW)));
  var CRC = Array.from({ length: 256 }, (_, i) => {
    let r = i << 24;
    for (let k = 0; k < 8; k++) r = r & 2147483648 ? r << 1 ^ 79764919 : r << 1;
    return r >>> 0;
  });
  function oggOpus(packets, channels, preSkip, frames2) {
    const serial = 22362;
    const pages = [];
    let seq = 0;
    const page2 = (list3, granule2, flags) => {
      const lacing = [];
      for (const p of list3) {
        let n = p.length;
        while (n >= 255) {
          lacing.push(255);
          n -= 255;
        }
        lacing.push(n);
      }
      const head = 27 + lacing.length;
      const out2 = new Uint8Array(head + list3.reduce((n, p) => n + p.length, 0));
      const d = new DataView(out2.buffer);
      out2.set([79, 103, 103, 83, 0, flags]);
      d.setUint32(6, granule2 >>> 0, true);
      d.setUint32(10, Math.floor(granule2 / 2 ** 32), true);
      d.setUint32(14, serial, true);
      d.setUint32(18, seq++, true);
      out2[26] = lacing.length;
      out2.set(lacing, 27);
      let at3 = head;
      for (const p of list3) {
        out2.set(p, at3);
        at3 += p.length;
      }
      let c = 0;
      for (const b of out2) c = (c << 8 ^ CRC[(c >>> 24 ^ b) & 255]) >>> 0;
      d.setUint32(22, c, true);
      pages.push(out2);
    };
    const id = new Uint8Array(19);
    const v = new DataView(id.buffer);
    id.set(new TextEncoder().encode("OpusHead"));
    id[8] = 1;
    id[9] = channels;
    v.setUint16(10, preSkip, true);
    v.setUint32(12, RATE, true);
    const tags = new Uint8Array(26);
    tags.set(new TextEncoder().encode("OpusTags"));
    tags[8] = 10;
    tags.set(new TextEncoder().encode("Wizascript"), 12);
    page2([id], 0, 2);
    page2([tags], 0, 0);
    let list2 = [], segments = 0, granule = 0;
    packets.forEach((p, i) => {
      const s = Math.floor(p.bytes.length / 255) + 1;
      if (segments + s > 255 || list2.length >= 50) {
        page2(list2, granule, 0);
        list2 = [];
        segments = 0;
      }
      list2.push(p.bytes);
      segments += s;
      granule += p.frames;
      if (i === packets.length - 1) page2(list2, Math.min(granule, preSkip + frames2), 4);
    });
    const out = new Uint8Array(pages.reduce((n, p) => n + p.length, 0));
    let at2 = 0;
    for (const p of pages) {
      out.set(p, at2);
      at2 += p.length;
    }
    return out;
  }
  async function encodeOpus(buf) {
    const Enc = window.AudioEncoder, Data = window.AudioData;
    if (!Enc || !Data) return null;
    const ch = buf.numberOfChannels;
    const config = { codec: "opus", sampleRate: RATE, numberOfChannels: ch, bitrate: ch === 2 ? 128e3 : 8e4 };
    if (!(await Enc.isConfigSupported(config)).supported) return null;
    const packets = [];
    let head = null, failed = null;
    const enc = new Enc({ error: (e) => {
      failed = e;
    }, output: (c, meta) => {
      const bytes2 = new Uint8Array(c.byteLength);
      c.copyTo(bytes2);
      packets.push({ bytes: bytes2, frames: Math.round((c.duration || 2e4) * RATE / 1e6) });
      const d = meta && meta.decoderConfig && meta.decoderConfig.description;
      if (d && !head) head = new Uint8Array(ArrayBuffer.isView(d) ? d.buffer.slice(d.byteOffset, d.byteOffset + d.byteLength) : d.slice(0));
    } });
    enc.configure(config);
    const total = Math.ceil((buf.length + 1920) / 960) * 960;
    for (let at2 = 0; at2 < total; at2 += 9600) {
      const n = Math.min(9600, total - at2);
      const data = new Float32Array(n * ch);
      for (let c = 0; c < ch; c++) data.set(buf.getChannelData(c).subarray(at2, Math.min(buf.length, at2 + n)), c * n);
      const a = new Data({ format: "f32-planar", sampleRate: RATE, numberOfFrames: n, numberOfChannels: ch, timestamp: Math.round(at2 / RATE * 1e6), data });
      enc.encode(a);
      a.close();
    }
    await enc.flush();
    enc.close();
    if (failed || !packets.length) return null;
    const preSkip = head && head.length >= 12 ? head[10] | head[11] << 8 : 312;
    return oggOpus(packets, ch, preSkip, buf.length);
  }
  function wav(buf) {
    const n = buf.length, x = buf.getChannelData(0);
    const out = new Uint8Array(44 + n * 2), d = new DataView(out.buffer);
    const word = (o, s) => out.set(new TextEncoder().encode(s), o);
    word(0, "RIFF");
    d.setUint32(4, 36 + n * 2, true);
    word(8, "WAVEfmt ");
    d.setUint32(16, 16, true);
    d.setUint16(20, 1, true);
    d.setUint16(22, 1, true);
    d.setUint32(24, buf.sampleRate, true);
    d.setUint32(28, buf.sampleRate * 2, true);
    d.setUint16(32, 2, true);
    d.setUint16(34, 16, true);
    word(36, "data");
    d.setUint32(40, n * 2, true);
    for (let i = 0; i < n; i++) d.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i])) * 32767, true);
    return out;
  }
  async function piece2(buf, start, seconds, rate, channels) {
    const c = new OfflineAudioContext(channels, Math.max(1, Math.round(seconds * rate)), rate);
    const s = c.createBufferSource();
    s.buffer = buf;
    const g = c.createGain();
    const out = start + seconds < buf.duration - 0.05 ? Math.min(0.35, seconds / 4) : 0.01;
    g.gain.setValueAtTime(start > 0.05 ? 0 : 1, 0);
    g.gain.linearRampToValueAtTime(1, 0.01);
    g.gain.setValueAtTime(1, seconds - out);
    g.gain.linearRampToValueAtTime(0, seconds);
    s.connect(g);
    g.connect(c.destination);
    s.start(0, start, seconds);
    return c.startRendering();
  }
  async function makeTheme(buf, start, seconds, name) {
    seconds = Math.min(THEME_SECONDS, seconds, buf.duration - start);
    let bytes2 = null;
    try {
      bytes2 = await encodeOpus(await piece2(buf, start, seconds, RATE, Math.min(2, buf.numberOfChannels)));
    } catch (e) {
      console.warn("[Wizascript] No Opus here, the theme is saved as WAV.", e);
    }
    const type = bytes2 ? "audio/ogg" : "audio/wav";
    if (!bytes2) bytes2 = wav(await piece2(buf, start, seconds, 24e3, 1));
    return { data: toData(bytes2, type), name: String(name || "theme").slice(0, 80), seconds: Math.round(seconds * 10) / 10 };
  }
  async function decode(file) {
    if (file.size > MAX_FILE) throw new Error("That file is over 80 MB. Use a shorter one.");
    const url = URL.createObjectURL(file);
    const long = await new Promise((ok) => {
      const a = document.createElement("video");
      a.preload = "metadata";
      a.onloadedmetadata = () => ok(a.duration);
      a.onerror = () => ok(0);
      setTimeout(() => ok(0), 5e3);
      a.src = url;
    });
    URL.revokeObjectURL(url);
    if (Number.isFinite(long) && long > MAX_SOURCE_SECONDS) throw new Error("That's over 20 minutes long. Use a shorter file.");
    try {
      return await new OfflineAudioContext(2, 1, RATE).decodeAudioData(await file.arrayBuffer());
    } catch (e) {
      throw new Error("Your browser can't read the sound in that file. Try an MP3, OGG, WAV or MP4.");
    }
  }
  var playing = null;
  var playingTheme = () => playing ? playing.key : null;
  function stopTheme() {
    const p = playing;
    playing = null;
    if (p) {
      p.audio.pause();
      if (p.url) URL.revokeObjectURL(p.url);
      if (p.done) p.done();
    }
  }
  function playTheme(theme, key2, done) {
    const again = playing && playing.key === key2;
    stopTheme();
    if (again || !(isTheme(theme) || isHosted(theme))) return false;
    const audio = new Audio();
    audio.volume = previewVolume();
    const me = { key: key2, audio, done };
    playing = me;
    const end = () => {
      if (playing === me) stopTheme();
    };
    audio.addEventListener("ended", end);
    const start = (url) => {
      if (playing !== me) return;
      audio.src = url;
      audio.play().catch(end);
    };
    if (isTheme(theme)) {
      me.url = URL.createObjectURL(themeBlob(theme));
      start(me.url);
    } else hostedSound(theme.url).then(start, end);
    return true;
  }
  function previewVolume() {
    const W = typeof unsafeWindow !== "undefined" ? unsafeWindow : window;
    try {
      const v = W.UCAudio && W.UCAudio.getJingleVolume();
      if (typeof v === "number" && v >= 0 && v <= 1) return v * 0.5;
    } catch (e) {
    }
    return 0.3;
  }
  var CSS = `
.wz-th-back { position: fixed; inset: 0; z-index: 2147482000; background: rgba(0,0,0,.72); display: flex; align-items: center; justify-content: center; }
.wz-th-box { width: min(680px, 94vw); background: #171923; color: #e9e9ef; border: 1px solid #3a3e50; border-radius: 12px; padding: 16px 18px; font: 14px/1.45 system-ui, sans-serif; text-align: left; box-shadow: 0 14px 50px rgba(0,0,0,.6); }
.wz-th-box * { box-sizing: border-box; }
.wz-th-box b.t { font-size: 17px; display: block; margin-bottom: 2px; }
.wz-th-box .note { color: #b4b8c9; font-size: 13px; }
.wz-th-wave { position: relative; height: 110px; margin: 12px 0 6px; background: #0b0c11; border: 1px solid #2a2d3a; border-radius: 8px; overflow: hidden; touch-action: none; cursor: pointer; user-select: none; }
.wz-th-wave canvas { width: 100%; height: 100%; display: block; }
.wz-th-win { position: absolute; top: 0; bottom: 0; background: rgba(255,204,51,.2); border: 2px solid #ffcc33; border-radius: 4px; cursor: grab; min-width: 6px; }
.wz-th-win.drag { cursor: grabbing; }
.wz-th-win i { position: absolute; top: 0; bottom: 0; width: 10px; cursor: ew-resize; }
.wz-th-win i.l { left: -6px; } .wz-th-win i.r { right: -6px; }
.wz-th-head { position: absolute; top: 0; bottom: 0; width: 2px; background: #fff; pointer-events: none; display: none; }
.wz-th-row { display: flex; flex-wrap: wrap; gap: 8px 12px; align-items: center; margin-top: 10px; }
.wz-th-row label { margin: 0; font-weight: 400; display: flex; gap: 6px; align-items: center; }
.wz-th-row input { width: 76px; background: #0b0c11; color: #e9e9ef; border: 1px solid #3a3e50; border-radius: 6px; padding: 4px 6px; font: inherit; }
.wz-th-box button { background: #23263a; color: #e9e9ef; border: 1px solid #3a3e50; border-radius: 8px; padding: 6px 12px; font: 700 14px system-ui, sans-serif; cursor: pointer; }
.wz-th-box button:hover { border-color: #8a90ad; }
.wz-th-box button.go { background: #ffcc33; border-color: #ffcc33; color: #1a1300; margin-left: auto; }
.wz-th-box button:disabled { opacity: .5; cursor: default; }`;
  var el = (tag, props, ...kids) => {
    const e = Object.assign(document.createElement(tag), props);
    e.append(...kids);
    return e;
  };
  var clock = (s) => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, "0")}`;
  function pickTheme() {
    return new Promise((ok) => {
      const input = el("input", { type: "file", accept: "audio/*,video/mp4,video/webm,.mp3,.ogg,.opus,.wav,.m4a,.flac" });
      input.addEventListener("change", () => {
        const f = input.files && input.files[0];
        ok(f ? cropTheme(f) : null);
      });
      input.addEventListener("cancel", () => ok(null));
      input.click();
    });
  }
  async function cropTheme(file) {
    if (!document.getElementById("wz-th-css")) document.head.append(el("style", { id: "wz-th-css", textContent: CSS }));
    stopTheme();
    const box = el("div", { className: "wz-th-box" }, el("b", { className: "t", textContent: "Card theme" }), el("div", { className: "note", textContent: "Reading the file\u2026" }));
    const back = el("div", { className: "wz-th-back", id: "wz-theme-crop" }, box);
    document.body.append(back);
    for (const ev of ["keydown", "keyup", "keypress"]) back.addEventListener(ev, (e) => e.stopPropagation());
    let finish;
    const result = new Promise((r) => {
      finish = r;
    });
    let ctx = null, src = null, timer = 0;
    const silence = () => {
      clearInterval(timer);
      if (src) {
        src.onended = null;
        try {
          src.stop();
        } catch (e) {
        }
        src = null;
      }
    };
    const close = (theme) => {
      silence();
      if (ctx) ctx.close().catch(() => {
      });
      back.remove();
      finish(theme || null);
    };
    const esc2 = (e) => {
      if (e.key !== "Escape") return;
      if (!back.isConnected) {
        window.removeEventListener("keydown", esc2, true);
        return;
      }
      e.stopPropagation();
      window.removeEventListener("keydown", esc2, true);
      close(null);
    };
    window.addEventListener("keydown", esc2, true);
    const fail = (text) => {
      box.replaceChildren(el("b", { className: "t", textContent: "Card theme" }), el("div", { className: "note", id: "wz-th-error", textContent: text }), el("div", { className: "wz-th-row" }, el("button", { textContent: "Close", onclick: () => close(null) })));
    };
    let buf;
    try {
      buf = await decode(file);
      if (buf.duration < MIN_SECONDS) throw new Error("That sound is too short.");
    } catch (e) {
      fail(e.message);
      return result;
    }
    if (!back.isConnected) return result;
    const D = buf.duration;
    let start = 0, len = Math.min(THEME_SECONDS, D);
    const canvas = el("canvas", {});
    const win = el("div", { className: "wz-th-win", title: "Drag to move, or drag an edge" }, el("i", { className: "l" }), el("i", { className: "r" }));
    const head = el("div", { className: "wz-th-head" });
    const wave = el("div", { className: "wz-th-wave" }, canvas, win, head);
    const num = (id, label) => el("input", { id, type: "number", step: "0.1", min: "0", ariaLabel: label });
    const from2 = num("wz-th-from", "Start in seconds"), size = num("wz-th-len", "Length in seconds");
    const said2 = el("span", { className: "note" });
    const play = el("button", { id: "wz-th-play", textContent: "\u25B6 Listen" });
    const use = el("button", { className: "go", id: "wz-th-use", textContent: "Use this part" });
    box.replaceChildren(
      el("b", { className: "t", textContent: "Card theme" }),
      el("div", { className: "note", textContent: D > THEME_SECONDS ? `A theme can be up to ${THEME_SECONDS} seconds. Drag the yellow window over the part you want.` : "Drag the edges if you want it shorter." }),
      wave,
      el("div", { className: "wz-th-row" }, el("label", {}, "Start", from2, "s"), el("label", {}, "Length", size, "s"), said2),
      el("div", { className: "wz-th-row" }, play, el("button", { textContent: "Cancel", id: "wz-th-cancel", onclick: () => close(null) }), use)
    );
    const draw2 = () => {
      win.style.left = `${start / D * 100}%`;
      win.style.width = `${len / D * 100}%`;
      said2.textContent = `${clock(start)} to ${clock(start + len)} of ${clock(D)}`;
      if (document.activeElement !== from2) from2.value = start.toFixed(1);
      if (document.activeElement !== size) size.value = len.toFixed(1);
    };
    const set = (s, l) => {
      len = Math.max(Math.min(MIN_SECONDS, D), Math.min(THEME_SECONDS, D, l));
      start = Math.max(0, Math.min(D - len, s));
      draw2();
    };
    {
      const w = canvas.width = 1280, hh = canvas.height = 220, g = canvas.getContext("2d"), x = buf.getChannelData(0), k = x.length / w;
      g.fillStyle = "#7f88b8";
      const tops = [];
      for (let i = 0; i < w; i++) {
        let m = 0;
        const a = Math.floor(i * k), b = Math.floor((i + 1) * k), step = Math.max(1, Math.floor((b - a) / 60));
        for (let j = a; j < b; j += step) m = Math.max(m, Math.abs(x[j]));
        tops.push(m);
      }
      const max = Math.max(...tops) || 1;
      tops.forEach((m, i) => {
        const y = Math.max(2, m / max * hh * 0.92);
        g.fillRect(i, (hh - y) / 2, 1, y);
      });
    }
    const stop = () => {
      silence();
      play.textContent = "\u25B6 Listen";
      head.style.display = "none";
    };
    const listen = async () => {
      silence();
      ctx = ctx || new AudioContext();
      await ctx.resume();
      const cut = await piece2(buf, start, len, ctx.sampleRate, Math.min(2, buf.numberOfChannels));
      if (!back.isConnected) return;
      silence();
      src = ctx.createBufferSource();
      src.buffer = cut;
      const g = ctx.createGain();
      g.gain.value = previewVolume();
      src.connect(g);
      g.connect(ctx.destination);
      src.onended = stop;
      src.start();
      const t0 = ctx.currentTime, s0 = start;
      play.textContent = "\u25A0 Stop";
      head.style.display = "block";
      timer = setInterval(() => {
        head.style.left = `${(s0 + ctx.currentTime - t0) / D * 100}%`;
      }, 40);
    };
    play.addEventListener("click", () => {
      if (src) stop();
      else listen();
    });
    from2.addEventListener("input", () => {
      stop();
      if (from2.value !== "") set(Number(from2.value), len);
    });
    size.addEventListener("input", () => {
      stop();
      if (size.value !== "") set(start, Number(size.value));
    });
    for (const i of [from2, size]) i.addEventListener("blur", draw2);
    wave.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      stop();
      const r = wave.getBoundingClientRect();
      const at2 = (ev) => (ev.clientX - r.left) / r.width * D;
      const mode = e.target.className === "l" ? "l" : e.target.className === "r" ? "r" : "m";
      if (e.target !== win && mode === "m") set(at2(e) - len / 2, len);
      const p0 = at2(e), s0 = start, l0 = len;
      wave.setPointerCapture(e.pointerId);
      win.classList.add("drag");
      const move = (ev) => {
        const d = at2(ev) - p0;
        if (mode === "m") set(s0 + d, l0);
        else if (mode === "r") set(s0, Math.min(l0 + d, D - s0));
        else {
          const s = Math.max(0, s0 + l0 - THEME_SECONDS, Math.min(s0 + l0 - MIN_SECONDS, s0 + d));
          set(s, s0 + l0 - s);
        }
      };
      const up = () => {
        wave.removeEventListener("pointermove", move);
        win.classList.remove("drag");
      };
      wave.addEventListener("pointermove", move);
      wave.addEventListener("pointerup", up, { once: true });
      wave.addEventListener("pointercancel", up, { once: true });
    });
    use.addEventListener("click", async () => {
      stop();
      use.disabled = true;
      use.textContent = "Saving\u2026";
      try {
        close(await makeTheme(buf, start, len, String(file.name || "").replace(/\.[a-z0-9]+$/i, "")));
      } catch (e) {
        fail("That didn't work: " + (e.message || e));
      }
    });
    draw2();
    return result;
  }

  // ../../home/claude/wizascript/packages/deltacards/content.js
  var UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  var STANDARD_SOULS = ["DETERMINATION", "BRAVERY", "JUSTICE", "KINDNESS", "PATIENCE", "INTEGRITY", "PERSEVERANCE"];
  var SOUL_KEY = /^WZS[0-9A-F]{32}$/;
  var soulId = (key2) => SOUL_KEY.test(key2) ? key2.slice(3).toLowerCase().replace(/^(.{8})(.{4})(.{4})(.{4})/, "$1-$2-$3-$4-") : null;
  var hex = (c) => /^#[0-9a-f]{6}$/i.test(String(c)) ? String(c).toLowerCase() : "#ffffff";
  var SOUL_NAMES = new RegExp(`^\\s*(?:(?:\\{\\{SOUL:\\w+\\}\\}|${STANDARD_SOULS.join("|")})(?:\\s+|$)){2,}`);
  var dropSoulNames = (t) => String(t ?? "").replace(SOUL_NAMES, "");
  var soulsNamed = (t) => {
    const m = SOUL_NAMES.exec(String(t ?? ""));
    return m ? m[0].match(new RegExp(STANDARD_SOULS.join("|"), "g")) : [];
  };
  var BY_NAME = /_by_name$|card_name|has_artifact$|artifact_of_player$|slot_has_enchantment$/;
  function eachNamed(x, f) {
    if (Array.isArray(x)) {
      for (const v of x) eachNamed(v, f);
      return;
    }
    if (!x || typeof x !== "object") return;
    if (BY_NAME.test(x.node || "")) for (const o of [x, x.name]) {
      const k = o === x ? "name" : "value";
      if (o && typeof o === "object" && typeof o[k] === "string") {
        const to = f(x, o[k]);
        if (typeof to === "string") o[k] = to;
      }
    }
    for (const v of Object.values(x)) eachNamed(v, f);
  }
  var numericId = (uuid) => 1e9 + [...String(uuid).replace(/-/g, "")].reduce((n, d) => (n * 16 + parseInt(d, 16)) % 1e9, 0);
  var isIcon = (u) => /^data:image\/(png|jpeg|gif|webp);base64,[A-Za-z0-9+/=]+$/.test(String(u || ""));
  var CODE = /^[A-Z][A-Z0-9_]*$/;
  var cleanText = (t) => String(t ?? "").slice(0, 2e3).replace(/{{([^{}]*)}}/g, (m, c) => /^SWITCH_/.test(c) ? m.replace(/["`\\]/g, "") : `{{${c.split("|").map((x) => /^override=/.test(x) ? `override=${x.slice(9).replace(/["`\\=<>]|&(?! )/g, "")}` : x.replace(/['"`\\()=;&<>]/g, "")).join("|")}}}`);
  var cleanName = (t, max = 60) => String(t ?? "").replace(/[<>"{}]/g, "").trim().slice(0, max);
  var whole = (n, lo, hi, other) => Number.isInteger(n) ? Math.max(lo, Math.min(hi, n)) : other;
  function cleanDef(d) {
    const o = Object.assign({}, d);
    const list2 = (a) => Array.isArray(a) ? a.filter((x) => typeof x === "string" && CODE.test(x)) : [];
    o.name = cleanName(d.name) || "Unnamed";
    if ("description" in d) o.description = cleanText(d.description).replace(/[<>]/g, "");
    if ("rarity" in d) o.rarity = ["BASE", "COMMON", "RARE", "EPIC", "LEGENDARY", "DETERMINATION", "TOKEN"].includes(d.rarity) ? d.rarity : "COMMON";
    if ("tribes" in d) o.tribes = list2(d.tribes);
    if ("keywords" in d) o.keywords = list2(d.keywords);
    if ("statuses" in d) o.statuses = Object.fromEntries(Object.entries(d.statuses || {}).filter(([k, n]) => CODE.test(k) && Number.isInteger(n)));
    for (const [k, max] of [["cost", 99], ["attack", 999], ["hp", 999]]) if (k in d) o[k] = whole(d[k], 0, max, 0);
    const souls = (a) => [...new Set((Array.isArray(a) ? a : []).filter((x) => STANDARD_SOULS.includes(x) || UUID.test(x)))].slice(0, 40);
    if (d.soulId != null) o.soulId = souls([d.soulId])[0] || null;
    if ("wzSouls" in d) {
      const l = souls(d.wzSouls);
      if (l.length > 1) {
        o.wzSouls = l;
        o.soulId = l[0];
        if (o.description) o.description = dropSoulNames(o.description);
      } else {
        delete o.wzSouls;
        o.soulId = l[0] || o.soulId || null;
      }
    }
    if ("wzSoul" in d) {
      if (d.wzSoul && typeof d.wzSoul === "object") o.wzSoul = { color: hex(d.wzSoul.color), spells: souls(d.wzSoul.spells) };
      else delete o.wzSoul;
    }
    if ("wzGallery" in d && !/^[0-9a-z]{3,8}-\d{1,2}$/.test(String(d.wzGallery))) delete o.wzGallery;
    if (d.wzExtension != null) {
      if (CODE.test(d.wzExtension)) o.wzExtension = d.wzExtension;
      else delete o.wzExtension;
    }
    if ("wzCustomTribes" in d) o.wzCustomTribes = (Array.isArray(d.wzCustomTribes) ? d.wzCustomTribes : []).slice(0, 8).filter(Boolean).map((t) => ({ name: cleanName(t.name, 24), icon: isIcon(t.icon) ? t.icon : null }));
    if ("wzKeywords" in d) o.wzKeywords = (Array.isArray(d.wzKeywords) ? d.wzKeywords : []).slice(0, 8).filter(Boolean).map((k) => Object.assign({}, k, { name: cleanName(k.name, 40), text: cleanText(k.text).replace(/[<>]/g, ""), icon: isIcon(k.icon) ? k.icon : null, x: Number.isInteger(k.x) ? whole(k.x, 0, 99) : null }));
    if (d.image && d.image.source === "existing" && !/^[\w .,'!&()-]+$/.test(String(d.image.name || ""))) o.image = null;
    return o;
  }
  var GALLERY_RAW = "https://raw.githubusercontent.com/theWiza2341/Wizascript/gallery/";
  var POOL_SRC = "https://raw.githubusercontent.com/theWiza2341/Wizascript/boss/gallery-boss/";
  var reading = { wait: 1500 };
  async function readFile(url, parse) {
    const box = await (async () => caches.open("wizascript-gallery"))().catch(() => null);
    const copy3 = async () => {
      try {
        const had = box && await box.match(url);
        return had ? parse(await had.text()) : null;
      } catch (e) {
        return null;
      }
    };
    const news = (async () => {
      const stop = new AbortController();
      const timer = setTimeout(() => stop.abort(), 1e4);
      try {
        const r = await fetch(url, { cache: "no-cache", signal: stop.signal });
        if (!r.ok) throw new Error(`${r.status} for ${url}`);
        const text = await r.text();
        const got2 = parse(text);
        if (box) box.put(url, new Response(text)).catch(() => {
        });
        return got2;
      } finally {
        clearTimeout(timer);
      }
    })();
    let why = null;
    const first = await Promise.race([news.catch((e) => {
      why = e;
      return null;
    }), new Promise((ok) => setTimeout(ok, reading.wait, null))]);
    if (first) return first;
    const old = await copy3();
    if (why) console.warn("[Wizascript] A gallery file was not read.", why);
    return old || news;
  }
  var POOL_COPY = "underscript.plugin.Wizascript.deltacards.decks.pool";
  var poolGot = null;
  var usable = (v) => !!(v && v.format === 1 && Array.isArray(v.cards) && Array.isArray(v.artifacts));
  var tidy = (v) => {
    if (!usable(v)) throw new Error("unknown format");
    for (const c of v.cards) if (c.souls && c.souls.length > 1) c.text = dropSoulNames(c.text);
    return v;
  };
  function readPool(fresh) {
    if (!poolGot || fresh) {
      try {
        localStorage.removeItem(POOL_COPY);
      } catch (e) {
      }
      const mine2 = poolGot = readFile(`${POOL_SRC}view.json`, (t) => tidy(JSON.parse(t))).catch(() => {
        if (poolGot === mine2) poolGot = null;
        return null;
      });
    }
    return poolGot;
  }
  var isPoolSoul = (key2) => /^WZS7100000000/.test(String(key2 || ""));

  // ../../home/claude/wizascript/packages/card-maker/gallery/render.js
  var CARD_W = 176;
  var CARD_H = 246;
  var UCE = "https://sernon158.github.io/uc-editor/";
  var UC = typeof globalThis !== "undefined" && typeof globalThis.WZ_ASSET_ORIGIN === "string" ? globalThis.WZ_ASSET_ORIGIN : "";
  var ASSET_BASES = [`${UC}/images/`, `${UCE}images/`];
  var assetBase = null;
  var FRAME = (kind) => `${assetBase || ASSET_BASES[0]}frameSkins/Undertale/frame_${kind}.png`;
  var SPECIAL = { cost: "#00d0ff", ATK: "#f0003c", HP: "#0dd000", DMG: "gold", G: "gold", KR: "#d535d9", KINDNESS: "#00c000", DETERMINATION: "red", DT: "red", PATIENCE: "#41fcff", BRAVERY: "#fca500", INTEGRITY: "#0064ff", PERSEVERANCE: "#d535d9", JUSTICE: "#ffff00", TOKEN: "#00c800", BASE: "gray", COMMON: "#fff", RARE: "#00b8ff", EPIC: "#d535d9", LEGENDARY: "gold" };
  var rarityColor = (r) => SPECIAL[(r || "").split("_").pop()] || "#fff";
  var blend = (souls) => {
    const c = souls.map((s) => /^#[0-9a-f]{6}$/.test(s) ? s : soulColor(s) || "#fff");
    return c.length < 2 ? { color: c[0] } : { background: `linear-gradient(90deg, ${c.join(", ")})`, webkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" };
  };
  var isSwitchSoul = (s) => String(s || "").toUpperCase() === "SWITCH";
  var soulColor = (s) => SPECIAL[s] || (/^#[0-9a-f]{3,8}$/i.test(s || "") ? s : "");
  var ON_GITHUB = "https://raw.githubusercontent.com/theWiza2341/Wizascript/gallery/";
  var MIRROR = "https://cdn.jsdelivr.net/gh/theWiza2341/Wizascript@gallery/";
  function pic(props, gone) {
    const img = h("img", { loading: "lazy", ...props });
    let n = 0;
    img.addEventListener("error", () => {
      if (n >= 3 || !/^https:/.test(props.src)) {
        if (gone) gone(img);
        return;
      }
      n++;
      const other = n === 1 && props.src.startsWith(ON_GITHUB) ? MIRROR + props.src.slice(ON_GITHUB.length) : `${props.src}?again=${n}`;
      setTimeout(() => {
        img.src = other;
      }, n === 1 ? 300 : n * 2e3);
    });
    return img;
  }
  var frameImages = null;
  var checking = null;
  function checkFrameImages() {
    if (frameImages !== null) return Promise.resolve(frameImages);
    if (checking) return checking;
    const tryBase = (i) => new Promise((ok) => {
      if (i >= ASSET_BASES.length) return ok(false);
      const img = new Image();
      img.onload = () => {
        assetBase = ASSET_BASES[i];
        ok(true);
      };
      img.onerror = () => tryBase(i + 1).then(ok);
      img.src = `${ASSET_BASES[i]}frameSkins/Undertale/frame_monster.png`;
    });
    checking = tryBase(0).then((found2) => frameImages = found2);
    return checking;
  }
  function powerIcons(p) {
    const list2 = powersFor(p);
    if (!list2.length) return null;
    return h("div", { class: "wz-gl-powers" }, list2.map((pw, i) => {
      const tries = powerSources(pw, { uce: UCE, uc: UC });
      if (!UC) tries.reverse();
      const img = h("img", { alt: "", title: pw.word || "" });
      let n = 0;
      const box = h("span", { style: { right: i * 20 + "px" } }, img, pw.count ? h("b", { text: String(pw.count) }) : null);
      img.addEventListener("error", () => {
        if (++n < tries.length) img.src = tries[n];
        else box.remove();
      });
      img.src = tries[0];
      return box;
    }));
  }
  function themeSpot(p) {
    const t = p.theme;
    if (!t || !t.url || !canHaveTheme(p.type, p.rarity)) return null;
    const mark = (on) => document.querySelectorAll(".wz-gl-theme").forEach((x) => {
      if (x.dataset.theme === t.url) x.classList.toggle("on", on);
    });
    return h("div", {
      class: `wz-gl-theme${playingTheme() === t.url ? " on" : ""}`,
      "data-theme": t.url,
      role: "button",
      title: "Click to play its theme",
      onclick: (e) => {
        e.stopPropagation();
        if (playTheme(t, t.url, () => mark(false))) mark(true);
      }
    }, h("span", { text: "\u266A" }));
  }
  function rarityImage(name) {
    if (!/^[A-Za-z0-9_]{1,40}$/.test(String(name || ""))) return null;
    const tries = [assetBase, ...ASSET_BASES.filter((b) => b !== assetBase)].filter(Boolean).map((b) => `${b}rarity/${name}.png`);
    const img = h("img", { class: "wz-gl-rar", alt: "" });
    let n = 0;
    img.addEventListener("error", () => {
      if (++n < tries.length) img.src = tries[n];
      else img.remove();
    });
    img.src = tries[0];
    return img;
  }
  function tile(p, parts = null) {
    const names = (parts || []).filter((x) => x !== p && x && x.name).map((x) => x.type === "Artifact" || x.type === "Enchantment" ? { name: String(x.name), underline: true } : String(x.name));
    const named = p.type === "Spell" && !p.soul && !(p.souls || []).length ? soulsNamed(p.desc) : [];
    const souls = named.length ? named : p.souls || [], desc = named.length ? dropSoulNames(p.desc) : p.desc;
    if (p.picture && p.type === "Artifact") return artPicTile(h, p.picture);
    if (p.picture) return h("div", { class: "wz-gl-card wz-gl-pic" }, pic({ src: p.picture, alt: "" }));
    if (p.type === "Artifact") {
      const colour = rarityColor(p.rarity);
      const icon2 = pic({ class: "wz-gl-icon", src: p.art || "", alt: "" }, (n) => {
        n.style.visibility = "hidden";
      });
      return h(
        "div",
        { class: "wz-gl-artifact", style: { borderColor: colour } },
        h(
          "div",
          { class: "wz-gl-arthead" },
          icon2,
          h("div", { class: "wz-gl-artname", style: { color: colour } }, h("span", { text: p.name || "(no name)" }))
        ),
        h("div", { class: "wz-gl-rarity", text: (p.rarity || "").split("_").pop(), style: { color: colour } }),
        h("div", { class: "wz-gl-arttext" }, h("div", { html: formatText(p.desc, names) }))
      );
    }
    const kind = p.type === "Enchantment" ? "enchant" : p.type.toLowerCase();
    const name = h("div", { class: "wz-gl-name" }, p.type === "Spell" && souls.length ? h("span", { class: souls.length > 1 ? "many" : "", text: p.name || "(no name)", style: blend(souls) }) : p.type === "Spell" && isSwitchSoul(p.soul) ? h("span", {}, h("b", { class: "wz-gl-switch", text: p.name || "(no name)" })) : h("span", { text: p.name || "(no name)", style: { color: p.type === "Spell" ? soulColor(p.soul) : "" } }));
    const tribes = h("div", { class: "wz-gl-tribes" }, (p.tribes || []).map((t, i) => h("img", { src: t.icon, title: t.name || "", alt: "", style: { right: i * 17 + "px" } })));
    let rarity = null;
    if (p.type !== "Enchantment") {
      if (p.rarityIcon) {
        rarity = h("img", { class: "wz-gl-rar", src: p.rarityIcon, alt: "" });
        rarity.addEventListener("error", () => rarity.remove(), { once: true });
      } else if (p.rarity) rarity = rarityImage(p.rarity);
    }
    const framed = frameImages && kind !== "enchant";
    return h(
      "div",
      { class: `wz-gl-card t-${kind}${framed ? " framed" : ""}` },
      h("div", { class: "wz-gl-bg" }),
      p.art ? pic({ class: "wz-gl-art", src: p.art, alt: "" }) : null,
      h("div", { class: "wz-gl-shade" }),
      h("div", { class: "wz-gl-frame", style: framed ? { backgroundImage: `url(${FRAME(kind)})` } : {} }),
      ["l1", "l2", "l3", "v1", "v2", "v3"].map((c) => h("i", { class: c })),
      name,
      h("div", { class: "wz-gl-cost", text: p.type === "Enchantment" ? "" : String(p.cost ?? "") }),
      tribes,
      p.type === "Monster" ? powerIcons(p) : null,
      themeSpot(p),
      h("div", { class: "wz-gl-text" }, h("div", { html: formatText(desc, names) })),
      p.type === "Monster" ? h("div", { class: "wz-gl-atk", text: String(p.atk ?? "") }) : null,
      rarity,
      p.type === "Monster" ? h("div", { class: "wz-gl-hp", text: String(p.hp ?? "") }) : null
    );
  }
  var FIT_STEPS = 10;
  var fitCache = /* @__PURE__ */ new Map();
  var measureHost = null;
  function host() {
    if (!measureHost || !measureHost.isConnected) {
      measureHost = h("div", { "aria-hidden": "true", style: { position: "fixed", left: "-10000px", top: "0", visibility: "hidden", pointerEvents: "none", zoom: "1" } });
      (document.body || document.documentElement).appendChild(measureHost);
    }
    return measureHost;
  }
  function shrink(sizeEl, measureEl, start, max, wide) {
    let size = start, i = 0;
    sizeEl.style.fontSize = size + "px";
    const over = () => measureEl.offsetHeight >= max || wide && measureEl.scrollWidth > measureEl.clientWidth + 1;
    while (i < FIT_STEPS && over()) {
      size -= 0.5;
      sizeEl.style.fontSize = size + "px";
      i++;
    }
    return size;
  }
  var fontsReady = false;
  var fontListeners = [];
  function onFontsChange(f) {
    fontListeners.push(f);
  }
  if (typeof document !== "undefined" && document.fonts) {
    document.fonts.addEventListener("loadingdone", () => {
      fitCache.clear();
      fontListeners.forEach((f) => f());
    });
  }
  function whenFontsReady() {
    if (fontsReady || !document.fonts) return Promise.resolve();
    return Promise.all([document.fonts.load('12px "DTM-Mono"'), document.fonts.load('12px "WZ DTM Mono"')].map((p) => p.catch(() => null))).then(() => document.fonts.ready).then(() => {
      fontsReady = true;
      fitCache.clear();
    });
  }
  function fitCard(card) {
    const name = card.querySelector(".wz-gl-name"), text = card.querySelector(".wz-gl-text > div"), art = card.querySelector(".wz-gl-arttext");
    const isArt = card.classList.contains("wz-gl-artifact");
    const key2 = card.className.replace(" wz-gl-wide", "") + "" + (name ? name.innerHTML : "") + "" + (text ? text.innerHTML : "") + "" + (art ? art.innerHTML : "");
    let r = fitCache.get(key2);
    if (!r) {
      const c = card.cloneNode(true);
      c.style.zoom = "1";
      c.classList.remove("wz-gl-wide");
      host().appendChild(c);
      r = {};
      const n = c.querySelector(".wz-gl-name");
      if (n) r.name = shrink(n, n.firstElementChild || n, 12, 25, n);
      const t = c.querySelector(".wz-gl-text > div");
      if (t) r.text = shrink(t, t, 12, card.classList.contains("t-enchant") ? 184 : 81);
      if (isArt) {
        const an = c.querySelector(".wz-gl-artname");
        r.artName = shrinkBox(an, 14, 8);
        const a = c.querySelector(".wz-gl-arttext");
        r.art = shrinkBox(a, 12, 9);
        if (a.scrollHeight > a.clientHeight + 1) {
          c.classList.add("wz-gl-wide");
          r.wide = true;
          r.artName = shrinkBox(an, 14, 8);
          r.art = shrinkBox(a, 12, 7);
        }
      }
      c.remove();
      if (fontsReady) {
        if (fitCache.size > 2e3) fitCache.clear();
        fitCache.set(key2, r);
      }
    }
    if (name && r.name) name.style.fontSize = r.name + "px";
    if (text && r.text) text.style.fontSize = r.text + "px";
    if (isArt) {
      card.classList.toggle("wz-gl-wide", !!r.wide);
      const an = card.querySelector(".wz-gl-artname");
      if (an && r.artName) an.style.fontSize = r.artName + "px";
      if (art && r.art) art.style.fontSize = r.art + "px";
    }
  }
  function shrinkBox(el2, start, min) {
    let size = start;
    el2.style.fontSize = size + "px";
    while (size > min && el2.scrollHeight > el2.clientHeight + 1) {
      size -= 0.5;
      el2.style.fontSize = size + "px";
    }
    return size;
  }
  function fitText(root) {
    root.querySelectorAll(".wz-gl-card:not(.wz-gl-pic), .wz-gl-artifact").forEach(fitCard);
  }
  var CARD_FONT = `"DTM-Mono", "DTM Mono", "WZ DTM Mono", monospace`;
  var TILE_CSS = `
@font-face { font-family: "WZ DTM Mono"; src: ${UC ? "" : `url("/fonts/DTM-Mono.otf") format("opentype"), `}url("${UCE}images/fonts/DTM-Mono.otf") format("opentype"); font-display: swap; }
.wz-gl-card, .wz-gl-artifact { font-family: ${CARD_FONT}; }
/* Like the game (Bootstrap): sizes include padding and borders, inside or outside the window. */
.wz-gl-card, .wz-gl-card *, .wz-gl-artifact, .wz-gl-artifact * { box-sizing: border-box; }
.wz-gl-card { position: relative; width: ${CARD_W}px; height: ${CARD_H}px; color: #fff; font-size: 12px; line-height: 1.42857; text-align: center; overflow: hidden; flex: none; text-shadow: -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000; }
.wz-gl-card > * { position: absolute; }
.wz-gl-bg { left: 8px; top: 8px; width: 160px; height: 230px; background: #000; }
.wz-gl-art { left: 8px; top: 36px; width: 160px; height: 90px; image-rendering: pixelated; }
.t-enchant .wz-gl-art { top: 54px; height: 183px; }
.wz-gl-shade { left: 8px; top: 54px; width: 160px; height: 183px; background: rgba(0,0,0,.6); display: none; }
.t-enchant .wz-gl-shade { display: block; }
.wz-gl-frame { left: 0; top: 0; width: 176px; height: 246px; background-repeat: no-repeat; z-index: 3; }
.wz-gl-card:not(.framed) .wz-gl-frame { left: 6px; top: 6px; width: 164px; height: 234px; border: 2px solid #fff; }
.wz-gl-card i { background: #fff; z-index: 3; display: none; }
.wz-gl-card:not(.framed) i { display: block; }
.wz-gl-card .l1 { left: 6px; top: 34px; width: 164px; height: 2px; }
.t-monster .l2, .t-spell .l2 { left: 6px; top: 126px; width: 164px; height: 2px; }
.t-monster .l3, .t-spell .l3 { left: 6px; top: 210px; width: 164px; height: 2px; }
.t-monster .v1, .t-spell .v1 { left: 125px; top: 6px; width: 2px; height: 30px; }
.t-monster .v2 { left: 49px; top: 210px; width: 2px; height: 30px; }
.t-monster .v3 { left: 125px; top: 210px; width: 2px; height: 30px; }
.t-enchant .l2 { left: 6px; top: 52px; width: 164px; height: 2px; }
.wz-gl-name { left: 8px; top: 9px; width: 116px; height: 24px; line-height: 24px; font-size: 12px; padding: 0 5px; overflow: hidden; text-align: left; z-index: 5; }
.wz-gl-name > span { display: block; min-height: 100%; overflow-wrap: normal; }
.wz-gl-name > .many { width: fit-content; text-shadow: none; }
.wz-gl-switch { font-weight: inherit; color: transparent; text-shadow: none; background: linear-gradient(90deg, ${SPECIAL.PATIENCE} 50%, ${SPECIAL.DETERMINATION} 50%); -webkit-background-clip: text; background-clip: text; }
.t-enchant .wz-gl-name { width: 160px; }
.wz-gl-cost { left: 128px; top: 9px; width: 40px; height: 24px; line-height: 24px; font-size: 20px; color: #00d0ff; z-index: 5; }
.wz-gl-tribes { right: 12px; top: 106px; height: 16px; width: 80px; z-index: 6; }
.wz-gl-tribes img { position: absolute; top: 0; max-width: 16px; max-height: 16px; }
.wz-gl-theme { left: 8px; top: 36px; width: 160px; height: 90px; z-index: 5; cursor: pointer; }
.wz-gl-theme span { position: absolute; left: 3px; bottom: 3px; width: 18px; height: 18px; border-radius: 9px; background: rgba(0, 0, 0, .7); color: #ffd84a; font: 13px/18px "Segoe UI", Arial, sans-serif; }
.wz-gl-theme:hover span, .wz-gl-theme.on span { background: #ffd84a; color: #000; }
.wz-gl-theme.on { box-shadow: inset 0 0 0 2px #ffd84a; }
.shot .wz-gl-theme { display: none; }
.wz-gl-powers { left: 164px; top: 40px; width: 0; height: 16px; z-index: 6; }
.wz-gl-powers > span { position: absolute; top: 0; width: 16px; height: 16px; }
.wz-gl-powers img { position: absolute; top: 0; right: 0; max-width: 16px; max-height: 16px; image-rendering: pixelated; }
.wz-gl-powers b { position: absolute; right: -3px; top: 8px; width: 10px; height: 10px; font: 10px/10px "Segoe UI", sans-serif; text-align: center; background: rgba(0, 0, 0, .5); border-radius: 5px; color: #fff; }
.wz-gl-text { left: 8px; top: 129px; width: 160px; height: 80px; display: table; z-index: 5; font-size: 12px; }
.t-enchant .wz-gl-text { top: 54px; height: 183px; }
.wz-gl-text > div { display: table-cell; vertical-align: middle; }
.wz-gl-atk, .wz-gl-hp { top: 213px; width: 40px; height: 24px; line-height: 24px; font-size: 20px; z-index: 5; }
.wz-gl-atk { left: 8px; color: #f0003c; } .wz-gl-hp { left: 128px; color: #0dd000; }
.wz-gl-rar { left: 76px; top: 213px; width: 24px; height: 24px; z-index: 5; image-rendering: pixelated; }
.wz-gl-pic img { left: 0; top: 0; width: 176px; height: 246px; }
.wz-gl-artpic { display: block; width: 176px; height: auto; flex: none; }
.wz-gl-restacked { image-rendering: pixelated; }
.wz-gl-artifact { width: ${CARD_W}px; height: ${CARD_H}px; border: 2px solid #fff; background: #000; padding: 8px; color: #fff; font-size: 12px; line-height: 1.42857; text-align: left; flex: none; display: flex; flex-direction: column; overflow: hidden; }
.wz-gl-artifact.wz-gl-wide { width: ${CARD_W * 2 + 3}px; }
.t-enchant i { display: none !important; }
.wz-gl-arthead { display: flex; align-items: center; gap: 8px; flex: none; }
.wz-gl-icon { width: 32px; height: 32px; image-rendering: pixelated; border: 1px solid #fff; flex: none; }
.wz-gl-artname { flex: 1 1 auto; min-width: 0; height: 40px; font-size: 14px; line-height: 1.25; overflow: hidden; display: flex; align-items: center; overflow-wrap: anywhere; }
.wz-gl-artname > span { max-height: 100%; }
.wz-gl-rarity { font-size: 10px; margin: 3px 0; }
.wz-gl-rarity { flex: none; padding-bottom: 4px; margin-bottom: 5px; border-bottom: 2px solid currentColor; }
.wz-gl-arttext { flex: 1 1 auto; min-height: 0; overflow: hidden; }
`;

  // ../../home/claude/wizascript/packages/card-maker/gallery/feild.js
  var isUuid = (v) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v || "");
  async function feildPart(e, ctx) {
    if (!e) return null;
    const base = { name: e.name || "", desc: e.description || "", image: await ctx.image(e.image) };
    if (!base.image && ctx.why && ctx.why(e.image)) base.artNote = ctx.why(e.image);
    if (e.type === "text") return { type: "Artifact", ...base, rarity: e.rarity || "COMMON" };
    if (e.type !== "card") return null;
    const spell = e.health === void 0 || e.health === null;
    return {
      type: spell ? "Spell" : "Monster",
      ...base,
      cost: e.cost ?? 0,
      atk: spell ? null : e.attack ?? 0,
      hp: spell ? null : e.health ?? 0,
      soul: e.soul || null,
      rarity: isUuid(e.rarity) ? null : e.rarity || "COMMON",
      rarityIcon: isUuid(e.rarity) ? await ctx.image(e.rarity) : null,
      tribes: await Promise.all((e.tribes || []).filter((t) => t && t !== "none").map(async (t) => ({
        name: isUuid(t) ? null : t,
        icon: isUuid(t) ? await ctx.image(t) : await ctx.tribeIcon(t)
      }))),
      imageType: "standard"
    };
  }
  async function feildGroups({ el: el2, groupIds, allIds }, ctx, looseName = "Not in a group") {
    const groups = [];
    const seen = /* @__PURE__ */ new Set();
    for (const gid of groupIds) {
      const g = el2(gid);
      if (!g) continue;
      const parts = [];
      for (const cid of g.content || []) {
        seen.add(cid);
        const p = await feildPart(el2(cid), ctx);
        if (p) parts.push(p);
      }
      groups.push({ name: g.name || "Group", parts });
    }
    const loose = [];
    for (const id of allIds) {
      const e = el2(id);
      if (seen.has(id) || groupIds.includes(id) || !e || e.type === "group") continue;
      const p = await feildPart(e, ctx);
      if (p) loose.push(p);
    }
    if (loose.length) groups.push({ name: looseName, parts: loose });
    return groups;
  }

  // ../../home/claude/wizascript/packages/core/page-window.js
  function getPageWindow() {
    return typeof unsafeWindow !== "undefined" ? unsafeWindow : window;
  }

  // ../../home/claude/wizascript/packages/core/uc-report.js
  var TAG = "WZ";
  var VERSION = 1;
  var HEADER = `#${TAG}${VERSION} `;
  var canOpenVoid = () => typeof getPageWindow().openRoom === "function";
  function closeDialogs() {
    const BD = getPageWindow().BootstrapDialog;
    if (!BD) return false;
    let any2 = false;
    try {
      if (BD.dialogs) Object.values(BD.dialogs).forEach((d) => {
        if (d && typeof d.close === "function" && (!d.isOpened || d.isOpened())) {
          d.close();
          any2 = true;
        }
      });
      else if (typeof BD.closeAll === "function") {
        BD.closeAll();
        any2 = true;
      }
    } catch (e) {
    }
    return any2;
  }
  function openVoid(message, select) {
    const w = getPageWindow();
    if (!canOpenVoid()) return false;
    const go2 = () => {
      if (!document.querySelector("#chat-public-0")) w.openRoom(0);
      let tries = 0;
      const fill = () => {
        const input = document.querySelector("#chat-public-0 .chat-text");
        if (!input) {
          if (++tries < 40) setTimeout(fill, 100);
          return;
        }
        input.value = message;
        input.focus();
        const at2 = select ? message.indexOf(select) : -1;
        if (at2 >= 0) input.setSelectionRange(at2, at2 + select.length);
        else input.setSelectionRange(message.length, message.length);
        input.dispatchEvent(new Event("input", { bubbles: true }));
      };
      fill();
    };
    if (closeDialogs()) setTimeout(go2, 350);
    else go2();
    return true;
  }

  // ../../home/claude/wizascript/packages/core/http.js
  function gmRequest() {
    if (typeof GM_xmlhttpRequest === "function") return GM_xmlhttpRequest;
    if (typeof GM !== "undefined" && GM && typeof GM.xmlHttpRequest === "function") return GM.xmlHttpRequest.bind(GM);
    return null;
  }
  var failure = (kind, message) => Object.assign(new Error(message), { kind });
  function http(method, url, { headers = {}, body, timeout = 2e4 } = {}) {
    const h2 = { ...headers };
    if (body === void 0 || body === null) Object.keys(h2).forEach((k) => {
      if (k.toLowerCase() === "content-type") delete h2[k];
    });
    const gm = gmRequest();
    if (gm) {
      return new Promise((resolve, reject) => {
        try {
          gm({
            method,
            url,
            headers: h2,
            data: body,
            timeout,
            onload: (r) => resolve({ status: r.status, text: r.responseText || "" }),
            onerror: () => reject(failure("network", "network error")),
            ontimeout: () => reject(failure("timeout", "timed out"))
          });
        } catch (e) {
          reject(failure("network", e && e.message || "network error"));
        }
      });
    }
    const ctl = typeof AbortController === "function" ? new AbortController() : null;
    let timedOut = false;
    const timer = ctl && timeout ? setTimeout(() => {
      timedOut = true;
      ctl.abort();
    }, timeout) : null;
    return fetch(url, { method, headers: h2, body: body === null ? void 0 : body, signal: ctl ? ctl.signal : void 0, credentials: "omit" }).then(async (r) => ({ status: r.status, text: await r.text() })).catch(() => {
      throw timedOut ? failure("timeout", "timed out") : failure("network", "network error");
    }).finally(() => clearTimeout(timer));
  }

  // ../../home/claude/wizascript/packages/core/account.js
  var DEFAULT_WORKER = "https://wizascript-gallery.thewiza2341.workers.dev";
  var WORKER_HOSTS = ["wizascript-gallery.thewiza2341.workers.dev"];
  var SERVER_FILE = "https://raw.githubusercontent.com/theWiza2341/Wizascript/sounds/server.json";
  var SERVER_KEY = "wizascript.account.server";
  var SERVER_TTL = 30 * 60 * 1e3;
  var WORKER_RE = /^https:\/\/[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)*\.workers\.dev$/i;
  var isWorkerUrl = (u) => {
    if (typeof u !== "string") return false;
    const v = u.replace(/\/+$/, "");
    return WORKER_RE.test(v) && WORKER_HOSTS.includes(v.slice("https://".length).toLowerCase());
  };
  function cachedServer() {
    try {
      const c = JSON.parse(GM_getValue(SERVER_KEY, "null"));
      return c && isWorkerUrl(c.url) ? c : null;
    } catch (e) {
      return null;
    }
  }
  var worker = (cachedServer() || {}).url || DEFAULT_WORKER;
  var checking2 = null;
  function fetchServer() {
    return http("GET", SERVER_FILE + "?t=" + Math.floor(Date.now() / 6e4), { timeout: 6e3 }).then((r) => {
      try {
        const u = r.status === 200 ? String(JSON.parse(r.text).worker || "").replace(/\/+$/, "") : "";
        if (isWorkerUrl(u)) {
          worker = u;
          GM_setValue(SERVER_KEY, JSON.stringify({ at: Date.now(), url: u }));
        }
      } catch (e) {
      }
      return worker;
    }, () => worker);
  }
  function server() {
    const c = cachedServer();
    if (c && Date.now() - c.at < SERVER_TTL) return Promise.resolve(c.url);
    if (!checking2) checking2 = fetchServer().finally(() => {
      checking2 = null;
    });
    return c ? Promise.resolve(c.url) : checking2;
  }
  var call = (method, path, opts) => server().then((base) => request(method, base + path, opts));
  var AUTH_KEY = "wizascript.cardMaker.galleryAuth";
  var ApiError = class extends Error {
    constructor(status, code, message, extra) {
      super(message);
      this.status = status;
      this.code = code;
      this.extra = extra || {};
    }
  };
  function request(method, url, { body, auth: auth2, adminKey } = {}) {
    const headers = {};
    if (body) headers["Content-Type"] = "application/json";
    if (auth2) {
      headers["X-WZ-Install"] = auth2.install;
      headers["X-WZ-Secret"] = auth2.secret;
    }
    if (adminKey) headers["X-WZ-Admin"] = adminKey;
    return http(method, url, { headers, body: body ? JSON.stringify(body) : void 0, timeout: 3e4 }).then((r) => {
      let data = null;
      try {
        data = r.text ? JSON.parse(r.text) : null;
      } catch (e) {
      }
      if (r.status >= 200 && r.status < 300) return data;
      if (r.status === 404 && !data) return null;
      throw new ApiError(r.status, data && data.error || "http", data && data.message || `The gallery server answered ${r.status}.`, data);
    }, (e) => {
      throw e && e.kind === "timeout" ? new ApiError(0, "timeout", "The gallery server took too long to answer.") : new ApiError(0, "network", "Couldn't reach the gallery server.");
    });
  }
  function loadAuth() {
    try {
      const a = JSON.parse(GM_getValue(AUTH_KEY, "null"));
      return a && a.install && a.secret ? a : null;
    } catch (e) {
      return null;
    }
  }
  var auth = null;
  var making = null;
  async function getAuth() {
    if (auth) return auth;
    auth = loadAuth();
    if (auth) return auth;
    if (!making) {
      making = call("POST", "/v1/install").then((a) => {
        GM_setValue(AUTH_KEY, JSON.stringify({ install: a.install, secret: a.secret }));
        auth = a;
        return a;
      }).finally(() => {
        making = null;
      });
    }
    return making;
  }
  async function authed(method, path, body, extra = {}) {
    const a = await getAuth();
    try {
      return await call(method, path, { body, auth: a, ...extra });
    } catch (e) {
      if (e.code === "bad_install" || e.code === "no_install") {
        GM_deleteValue(AUTH_KEY);
        auth = null;
        return call(method, path, { body, auth: await getAuth(), ...extra });
      }
      throw e;
    }
  }
  function selfInfo() {
    const w = getPageWindow();
    const id = Number(w.selfId);
    return { selfId: Number.isInteger(id) && id > 0 ? id : null, selfName: typeof w.selfUsername === "string" && w.selfUsername ? w.selfUsername : null };
  }
  var getMe = () => authed("GET", "/v1/me");
  var linkStart = () => authed("POST", "/v1/link/start");
  var linkCheck = () => authed("POST", "/v1/link/check", selfInfo());
  var keyBridge = { get: () => "", put: async () => null };
  var setGalleryKeyBridge = (b) => {
    keyBridge = { ...keyBridge, ...b };
  };
  var galleryKeyHere = () => {
    try {
      return keyBridge.get() || "";
    } catch (e) {
      return "";
    }
  };
  async function linkShare(withKey = true) {
    const k = withKey ? galleryKeyHere() : "";
    if (!k) return authed("POST", "/v1/link/share");
    try {
      return await authed("POST", "/v1/link/share", void 0, { adminKey: k });
    } catch (e) {
      if (e.code !== "not_admin" && e.code !== "key_expired") throw e;
      const r = await authed("POST", "/v1/link/share");
      return { ...r, keyDropped: true };
    }
  }
  var isDeviceCode = (raw) => /^\s*wzl[\s-]*[0-9a-z]{4}[\s-]*[0-9a-z]{4}\s*$/i.test(String(raw || ""));
  async function redeemDeviceCode(raw) {
    let r;
    try {
      r = await authed("POST", "/v1/link/redeem", { code: String(raw || "").trim(), ...selfInfo() });
    } catch (e) {
      const why = {
        bad_code: "That code isn't valid. Codes work once.",
        code_expired: "That code has expired. Make a new one on your linked device.",
        wrong_account: e.message,
        cooldown: "This install switched accounts less than a day ago. Try again later.",
        rate_limited: "Too many wrong codes. Try again in an hour."
      }[e && e.code];
      throw new Error(why || e && e.message || "Couldn't reach the Wizascript server.");
    }
    accountChanged(r.account, r.cooldownUntil, true);
    let key2 = null;
    if (r.galleryKey) {
      try {
        key2 = await keyBridge.put(r.galleryKey);
      } catch (e) {
        key2 = null;
      }
    }
    return { account: r.account, key: key2 };
  }
  var state = { name: null, cooldownUntil: null, known: false };
  var listeners2 = [];
  var linkedAccount = () => state.name;
  var onAccountChange = (fn) => {
    listeners2.push(fn);
    return () => listeners2.splice(listeners2.indexOf(fn), 1);
  };
  var linkListeners = [];
  function accountChanged(name, cooldownUntil, justLinked = false) {
    const was = state.name;
    state.name = name || null;
    state.cooldownUntil = cooldownUntil || null;
    state.known = true;
    if (was !== state.name) listeners2.slice().forEach((f) => {
      try {
        f(state.name);
      } catch (e) {
      }
    });
    if (justLinked && state.name) linkListeners.slice().forEach((f) => {
      try {
        f(state.name);
      } catch (e) {
      }
    });
  }

  // ../../home/claude/wizascript/packages/card-maker/gallery/parts.js
  var ART = { Monster: [160, 90], Spell: [160, 90], Enchantment: [160, 183], Artifact: [64, 64] };
  var ARTIFACT_MAX_W = 704;
  var UCE2 = "https://sernon158.github.io/uc-editor/";
  function loadImg(src) {
    return new Promise((ok, bad) => {
      const i = new Image();
      if (/^https?:/.test(src) && !src.startsWith(location.origin)) i.crossOrigin = "anonymous";
      i.onload = () => ok(i);
      i.onerror = () => bad(new Error("image failed to load"));
      i.src = src;
    });
  }
  var readFile2 = (f, how) => new Promise((ok) => {
    const r = new FileReader();
    r.onload = () => ok(r.result);
    r[how](f);
  });
  async function fit(src, w, h2, mode = "cover") {
    if (!src) return null;
    const img = await loadImg(src);
    const iw = img.naturalWidth, ih = img.naturalHeight;
    const s = mode === "cover" ? Math.max(w / iw, h2 / ih) : Math.min(w / iw, h2 / ih);
    const dw = iw * s, dh = ih * s;
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h2;
    const g = c.getContext("2d");
    const whole2 = Math.abs(s - Math.round(s)) < 0.01 || Math.abs(1 / s - Math.round(1 / s)) < 0.01;
    g.imageSmoothingEnabled = !whole2;
    g.imageSmoothingQuality = "high";
    g.drawImage(img, (w - dw) / 2, (h2 - dh) / 2, dw, dh);
    return { src: c.toDataURL("image/png"), from: `${iw}x${ih}` };
  }
  var rarityKey = (type, r) => !r ? null : type === "Artifact" || r.includes("_") ? r : "BASE_" + r;
  async function partFromRaw(raw, { source, from: from2, editorGroup }) {
    const [w, h2] = ART[raw.type] || ART.Monster;
    let art = null;
    let note = "";
    try {
      art = await fit(raw.image, w, h2, raw.type === "Artifact" ? "contain" : "cover");
    } catch (e) {
      note = raw.artNote || "art didn't load";
    }
    if (!art && raw.artNote) note = raw.artNote;
    if (art && raw.type !== "Artifact" && raw.type !== "Enchantment" && raw.imageType && raw.imageType !== "standard") note = `${raw.imageType} art cropped to 160x90`;
    return {
      type: raw.type,
      name: raw.name || "",
      desc: raw.desc || "",
      cost: raw.cost ?? null,
      atk: raw.atk ?? null,
      hp: raw.hp ?? null,
      soul: raw.soul || null,
      rarity: rarityKey(raw.type, raw.rarity),
      rarityIcon: raw.rarityIcon || null,
      tribes: (raw.tribes || []).filter((t) => t && t.icon).slice(0, 4),
      art: art ? art.src : null,
      artFrom: art ? art.from : "",
      note,
      source,
      from: from2,
      editorGroup,
      group: null
    };
  }
  function isFeildmasterExport(text) {
    try {
      const b = JSON.parse(text);
      return !!(b && b.version === 1 && Array.isArray(b.elements) && b.elements.length && typeof b.assets === "object");
    } catch (e) {
      return false;
    }
  }
  var feildArt = async (kind, name) => urlToDataUrl(`${await server()}/v1/feild/${kind}/${encodeURIComponent(name)}`);
  async function urlToDataUrl(url) {
    try {
      const r = await fetch(url);
      if (!r.ok) return null;
      const blob = await r.blob();
      return await new Promise((ok) => {
        const fr = new FileReader();
        fr.onload = () => ok(fr.result);
        fr.onerror = () => ok(null);
        fr.readAsDataURL(blob);
      });
    } catch (e) {
      return null;
    }
  }
  async function readFeildmasterFile(text) {
    const b = JSON.parse(text);
    const byId = new Map(b.elements.filter((e) => e && e.id).map((e) => [e.id, e]));
    const assets = b.assets || {};
    const contained = /* @__PURE__ */ new Set();
    b.elements.forEach((e) => (e && e.type === "group" ? e.content || [] : []).forEach((id) => contained.add(id)));
    const groupIds = b.elements.filter((e) => e && e.type === "group" && !contained.has(e.id)).map((e) => e.id);
    const notes = /* @__PURE__ */ new Map();
    const image = async (id) => {
      if (!id) return null;
      if (isUuid(id)) {
        const a = assets[id];
        if (a && typeof a.src === "string") return a.src.startsWith("data:") ? a.src : urlToDataUrl(a.src);
        return null;
      }
      if (/^https?:/.test(id)) return urlToDataUrl(id);
      const data = await feildArt("avatar", id);
      if (!data) notes.set(id, "built-in art from feildmaster's editor couldn't be loaded");
      return data;
    };
    const groups = await feildGroups(
      { el: (id) => byId.get(id), groupIds, allIds: [...byId.keys()] },
      { image, tribeIcon: (t) => feildArt("tribe", String(t).toUpperCase().replace(/ /g, "_")), why: (id) => notes.get(id) }
    );
    const root = groupIds.length === 1 ? byId.get(groupIds[0]) : null;
    return { name: root && root.name || "", groups };
  }
  function readUcEditorFile(text) {
    const json = JSON.parse(new TextDecoder().decode(Uint8Array.from(text.trim().match(/../g).map((b) => parseInt(b, 16)))));
    const abs = (u) => !u ? null : /^(data|blob|https?):/.test(u) ? u : new URL(u, UCE2).href;
    const cssUrl = (v) => (/url\(["']?([^"')]+)["']?\)/.exec(v || "") || [])[1] || (v && v !== "none" ? v : null);
    const rarityName = (u) => (/([A-Z]+_[A-Z]+)\.png/i.exec(u || "") || [])[1] || null;
    const parts = [];
    for (const a of json.artifacts || []) parts.push({ type: "Artifact", name: a.name, desc: a.desc || "", rarity: a.rarity || null, image: abs(a.image) });
    for (const c of json.cards || []) {
      const type = { 0: "Monster", 1: "Spell", 99: "Enchantment" }[c.cardType];
      if (!type) continue;
      const r = cssUrl(c.rarity);
      parts.push({
        type,
        name: c.name,
        desc: c.desc || "",
        cost: type === "Monster" ? (c.stats || [])[0] : type === "Spell" ? c.stats : null,
        atk: type === "Monster" ? (c.stats || [])[1] : null,
        hp: type === "Monster" ? (c.stats || [])[2] : null,
        soul: c.spellSoul || null,
        rarity: c.isRarityCustom ? null : rarityName(r),
        rarityIcon: c.isRarityCustom ? abs(r) : null,
        tribes: (c.tribes || []).map((t) => ({ name: t.name || null, icon: abs(t.src) })),
        imageType: c.imageType || "standard",
        image: abs(cssUrl(c.image))
      });
    }
    return { name: json.name || "Group", parts };
  }
  async function picturesFromPng(dataUrl, { from: from2, editorGroup }) {
    const r = extractPicture(await loadImg(dataUrl));
    const single = r.parts.length === 1;
    const out = [];
    for (const p of r.parts) {
      let art = null;
      if (p.type !== "Artifact") {
        const [aw, ah] = ART[p.type];
        const top2 = p.type === "Enchantment" ? 54 : 36;
        const c = document.createElement("canvas");
        c.width = aw;
        c.height = ah;
        c.getContext("2d").drawImage(await loadImg(p.src), 8, top2, aw, ah, 0, 0, aw, ah);
        art = c.toDataURL();
      }
      out.push({ type: p.type, name: single ? editorGroup : "", picture: p.src, art, artFrom: p.from, note: "picture only", source: "picture", from: from2, editorGroup, group: null });
    }
    return out;
  }
  function extractPicture(img) {
    const w = img.naturalWidth, h2 = img.naturalHeight;
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h2;
    const g = c.getContext("2d");
    g.drawImage(img, 0, 0);
    const px = g.getImageData(0, 0, w, h2).data;
    const counts = /* @__PURE__ */ new Map();
    for (let i = 0; i < px.length; i += 16) {
      if (px[i + 3] < 40) continue;
      const k = px[i] >> 4 << 8 | px[i + 1] >> 4 << 4 | px[i + 2] >> 4;
      counts.set(k, (counts.get(k) || 0) + 1);
    }
    let bgKey = 0, best = -1;
    for (const [k, n] of counts) if (n > best) {
      best = n;
      bgKey = k;
    }
    const bg = [(bgKey >> 8 & 15) * 16 + 8, (bgKey >> 4 & 15) * 16 + 8, (bgKey & 15) * 16 + 8];
    const on = new Uint8Array(w * h2);
    for (let p = 0, i = 0; p < on.length; p++, i += 4) {
      if (px[i + 3] >= 40 && Math.abs(px[i] - bg[0]) + Math.abs(px[i + 1] - bg[1]) + Math.abs(px[i + 2] - bg[2]) > 60) on[p] = 1;
    }
    const rowHas = (y, x0, x1) => {
      for (let x = x0; x <= x1; x++) if (on[y * w + x]) return true;
      return false;
    };
    const colHas = (x, y0, y1) => {
      for (let y = y0; y <= y1; y++) if (on[y * w + x]) return true;
      return false;
    };
    const runs = (from2, to, has, gap = 3) => {
      const out2 = [];
      let s = -1, empty = 0;
      for (let i = from2; i <= to; i++) {
        if (has(i)) {
          if (s < 0) s = i;
          empty = 0;
        } else if (s >= 0 && ++empty >= gap) {
          out2.push([s, i - empty]);
          s = -1;
          empty = 0;
        }
      }
      if (s >= 0) out2.push([s, to - empty]);
      return out2;
    };
    const trim = (b) => {
      let { x0, y0, x1, y1 } = b;
      while (y0 < y1 && !rowHas(y0, x0, x1)) y0++;
      while (y1 > y0 && !rowHas(y1, x0, x1)) y1--;
      while (x0 < x1 && !colHas(x0, y0, y1)) x0++;
      while (x1 > x0 && !colHas(x1, y0, y1)) x1--;
      return { x0, y0, x1, y1 };
    };
    const dims = (b) => ({ w: b.x1 - b.x0 + 1, h: b.y1 - b.y0 + 1 });
    const cardShaped = (b) => {
      const { w: bw, h: bh } = dims(b);
      const r = bh / bw;
      return r >= 1.3 && r <= 1.65 && bh >= 120;
    };
    const leaves = [];
    function split2(b, depth) {
      b = trim(b);
      const { w: bw, h: bh } = dims(b);
      if (bw * bh < 1200) return;
      if (depth > 0 && (cardShaped(b) || depth > 4)) return leaves.push(b);
      const rws = runs(b.y0, b.y1, (y) => rowHas(y, b.x0, b.x1));
      if (rws.length > 1) return rws.forEach(([a, z]) => split2({ ...b, y0: a, y1: z }, depth + 1));
      const cls = runs(b.x0, b.x1, (x) => colHas(x, b.y0, b.y1));
      if (cls.length > 1) return cls.forEach(([a, z]) => split2({ ...b, x0: a, x1: z }, depth + 1));
      leaves.push(b);
    }
    split2({ x0: 0, y0: 0, x1: w - 1, y1: h2 - 1 }, 0);
    for (let again = true; again; ) {
      again = false;
      leaves.sort((a, b) => a.y0 - b.y0 || a.x0 - b.x0);
      outer: for (let i = 0; i < leaves.length; i++) for (let j = 0; j < leaves.length; j++) {
        const a = leaves[i], b = leaves[j];
        if (i === j || b.y0 <= a.y1 || b.y0 - a.y1 > 24 || cardShaped(a) || cardShaped(b)) continue;
        const ov = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0);
        if (ov < 0.85 * Math.max(dims(a).w, dims(b).w)) continue;
        const m = { x0: Math.min(a.x0, b.x0), y0: a.y0, x1: Math.max(a.x1, b.x1), y1: b.y1 };
        if (!cardShaped(m)) continue;
        leaves.splice(Math.max(i, j), 1);
        leaves.splice(Math.min(i, j), 1, m);
        again = true;
        break outer;
      }
    }
    leaves.sort((a, b) => a.y0 - b.y0 || a.x0 - b.x0);
    const pixel = (x, y) => {
      const i = (y * w + x) * 4;
      return [px[i], px[i + 1], px[i + 2], px[i + 3]];
    };
    const share = (b, test) => {
      let n = 0, t = 0;
      for (let y = b.y0; y <= b.y1; y++) for (let x = b.x0; x <= b.x1; x++) {
        t++;
        if (test(pixel(x, y))) n++;
      }
      return t ? n / t : 0;
    };
    const out = [];
    leaves.forEach((b, i) => {
      const { w: bw, h: bh } = dims(b);
      if (i === 0 && leaves.length > 1 && bw >= 0.8 * w && bh < 90 && !cardShaped(b)) return;
      let type;
      if (cardShaped(b)) {
        const white = ([r, g2, bl, a]) => a > 40 && r + g2 + bl > 600;
        const top2 = { y0: b.y0 + Math.round(bh * 0.02), y1: b.y0 + Math.round(bh * 0.08) };
        let costBox = false;
        for (let x = b.x0 + Math.round(bw * 0.55); x <= b.x1 - 6 && !costBox; x++) costBox = share({ x0: x, x1: x, ...top2 }, white) > 0.85;
        const foot = { x0: b.x0 + 4, x1: b.x0 + Math.round(bw * 0.3), y0: b.y1 - Math.round(bh * 0.14), y1: b.y1 - 3 };
        const red = share(foot, ([r, g2, bl]) => r > 150 && g2 < 90 && bl < 90);
        type = !costBox ? "Enchantment" : red > 0.01 ? "Monster" : "Spell";
      } else type = "Artifact";
      const k = document.createElement("canvas");
      const kg = () => {
        const x = k.getContext("2d");
        x.imageSmoothingQuality = "high";
        return x;
      };
      if (type === "Artifact") {
        const scale = Math.min(1, ARTIFACT_MAX_W / bw);
        k.width = Math.round(bw * scale);
        k.height = Math.round(bh * scale);
        kg().drawImage(c, b.x0, b.y0, bw, bh, 0, 0, k.width, k.height);
      } else {
        k.width = CARD_W;
        k.height = CARD_H;
        kg().drawImage(c, b.x0, b.y0, bw, bh, 6, 6, CARD_W - 12, CARD_H - 12);
      }
      out.push({ type, src: k.toDataURL("image/png"), from: `${bw}x${bh}@${b.x0},${b.y0}`, size: `${k.width}x${k.height}` });
    });
    return { w, h: h2, bg: bg.join(","), parts: out };
  }

  // ../../home/claude/wizascript/packages/card-maker/gallery/draft.js
  var KEY = "wizascript.cardMaker.gallery";
  var draft = null;
  var saveTimer = null;
  function getDraft() {
    if (draft) return draft;
    try {
      const raw = GM_getValue(KEY, null);
      draft = raw ? JSON.parse(raw) : null;
    } catch (e) {
      draft = null;
    }
    if (!draft || !Array.isArray(draft.parts)) draft = { parts: [], groups: [], nextId: 1, uploads: {} };
    draft.groups = draft.groups || [];
    draft.uploads = draft.uploads || {};
    delete draft.posted;
    delete draft.votes;
    draft.parts.forEach((p) => {
      p.sel = false;
    });
    return draft;
  }
  function saveDraft() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try {
        const clean2 = { ...draft, parts: draft.parts.map(({ sel, ...p }) => p) };
        GM_setValue(KEY, JSON.stringify(clean2));
      } catch (e) {
        console.warn("[Card Gallery] Couldn't save the draft", e);
      }
    }, 300);
  }
  function nextId() {
    const d = getDraft();
    return d.nextId++;
  }
  function tidySets() {
    const d = getDraft();
    for (let i = d.groups.length - 1; i >= 0; i--) {
      const members = d.parts.filter((p) => p.group === d.groups[i].id);
      if (members.length < 2) {
        members.forEach((p) => {
          p.group = null;
        });
        d.groups.splice(i, 1);
      }
    }
  }
  var SET_CAP = 15;
  function makeSet(members, name = "") {
    const d = getDraft();
    if (members.length < 2 || members.length > SET_CAP) return null;
    const used = new Set(d.groups.map((g) => g.letter));
    let letter = "A";
    while (used.has(letter)) letter = String.fromCharCode(letter.charCodeAt(0) + 1);
    const set = { id: nextId(), letter, name };
    d.groups.push(set);
    members.forEach((p) => {
      p.group = set.id;
      p.sel = false;
    });
    tidySets();
    return set;
  }
  function markUploaded(sent) {
    const d = getDraft();
    const gone = /* @__PURE__ */ new Set();
    sent.forEach(({ id, kind, title, local }) => {
      d.uploads[id] = { kind, title, postedAt: Date.now(), parts: local.parts.map(({ sel, group, theme, blocks, id: _, ...p }) => p) };
      local.parts.forEach((p) => gone.add(p));
    });
    d.parts = d.parts.filter((p) => !gone.has(p));
    tidySets();
    saveDraft();
  }
  function pruneUploads(statusById, inIndex) {
    const d = getDraft();
    let changed4 = false;
    Object.keys(d.uploads).forEach((id) => {
      const st = statusById[id];
      const old = Date.now() - d.uploads[id].postedAt > 14 * 864e5;
      if (st === "approved" && inIndex.has(id) || (st === "rejected" || st === "removed") && old || !st && old) {
        delete d.uploads[id];
        changed4 = true;
      }
    });
    if (changed4) saveDraft();
  }
  function entries() {
    const d = getDraft();
    const out = d.groups.map((g) => ({ key: "g" + g.id, kind: "set", label: g.letter, title: g.name, parts: d.parts.filter((p) => p.group === g.id) }));
    d.parts.filter((p) => !p.group).forEach((p) => out.push({ key: "p" + p.id, kind: "single", title: p.name, parts: [p] }));
    return out;
  }

  // ../../home/claude/wizascript/packages/deltacards/collection.js
  var KEY2 = "underscript.plugin.Wizascript.deltacards.blacklist";
  var OLD_KEY = "underscript.plugin.Wizascript.deltacards.collection";
  var POST = /^[0-9a-z]{3,8}$/;
  var REF = /^[0-9a-z]{3,8}-\d{1,2}$/;
  function stored() {
    try {
      return Object.fromEntries(Object.entries(JSON.parse(localStorage.getItem(KEY2)) || {}).filter(([ref]) => REF.test(ref)));
    } catch (e) {
      return {};
    }
  }
  var readBlacklist = () => new Set(Object.keys(stored()));
  function setBlacklisted(refs, on) {
    const b = stored();
    for (const ref of [].concat(refs)) if (!on) delete b[ref];
    else if (REF.test(ref)) b[ref] = b[ref] || Date.now();
    localStorage.setItem(KEY2, JSON.stringify(b));
    localStorage.removeItem(OLD_KEY);
  }
  var got = null;
  var at = 0;
  function galleryIndex(force) {
    if (!got || force || Date.now() - at > 6e4) {
      at = Date.now();
      const mine2 = got = readFile(`${GALLERY_RAW}index.json`, readIndex).catch(() => {
        if (got === mine2) got = null;
        return null;
      });
    }
    return got;
  }
  function readIndex(text) {
    const x = JSON.parse(text);
    if (!x || !Array.isArray(x.posts)) throw new Error("unknown format");
    const ok = (p) => p && POST.test(p.id) && Array.isArray(p.parts);
    const posts = new Map([...Array.isArray(x.kept) ? x.kept : [], ...x.posts].filter(ok).map((p) => [p.id, p]));
    return { posts, gone: new Set((Array.isArray(x.gone) ? x.gone : []).filter((id) => POST.test(id) && !posts.has(id))) };
  }
  var level = (r) => String(r || "").replace(/^[A-Z]+_/, "");
  var splitKey = (art) => {
    const m = /^([0-9a-z]{3,8})-(\d{1,2})(?:-|$)/.exec(art || "");
    return m ? [m[1], Number(m[2])] : null;
  };
  function marksOf(part, { rarity, kind }) {
    const dc = part && part.dc;
    if (dc && (dc.pool || dc.id)) return { add: !!dc.add, random: !!dc.random, queue: !!dc.queue };
    const deck = kind === "soul" || rarity !== "TOKEN";
    return { add: deck && kind !== "quest", random: kind === "card" && !["TOKEN", "LEGENDARY", "DETERMINATION"].includes(rarity), queue: false };
  }
  function poolItems(view, index) {
    const out = [];
    if (!view) return out;
    const put = (id, art, kind, rarity) => {
      const k = splitKey(art);
      if (!k) return;
      const [post, n] = k;
      const p = index && index.posts.get(post);
      const gone = !!(index && index.gone.has(post));
      const m = marksOf(p && p.parts[n], { rarity: level(rarity), kind });
      out.push({ id, ref: `${post}-${n}`, post, n, kind, add: m.add && !gone, random: m.random && !gone && kind === "card" });
    };
    for (const c of view.cards) put(c.id, c.art, "card", c.rarity);
    for (const a of view.artifacts) put(a.id, a.art, a.quest ? "quest" : "artifact", a.rarity);
    for (const s of view.souls || []) if (s && isPoolSoul(s.key)) put(s.key, s.art, "soul", "SOUL");
    return out;
  }
  function hash(text) {
    const h2 = [2654435769, 608135816, 3084996962, 3735928559];
    for (let i = 0; i < text.length; i++) {
      const c = text.charCodeAt(i);
      for (let k = 0; k < 4; k++) h2[k] = Math.imul(h2[k] ^ c + k * 131, [2246822507, 3266489909, 668265263, 374761393][k]) ^ h2[(k + 1) % 4] >>> 13;
    }
    for (let k = 0; k < 8; k++) h2[k % 4] = Math.imul(h2[k % 4] ^ h2[(k + 1) % 4] >>> 15, 739982445) >>> 0;
    return h2.map((x) => (x >>> 0).toString(16).padStart(8, "0")).join("");
  }
  var galleryId = (post, id) => hash(`${post}/${id}`).replace(/^(.{8})(.{4}).(.{3}).(.{3})(.{12})$/, "$1-$2-4$3-8$4-$5");
  var hasBlocks = (post) => !!post && typeof post.blocks === "string" && post.parts.some((p) => p.dc && p.dc.id && p.dc.add);
  function galleryCards(view, index) {
    const out = poolItems(view, index).filter((i) => (i.add || i.random) && i.kind !== "quest");
    for (const p of index ? index.posts.values() : []) if (hasBlocks(p)) p.parts.forEach((x, n) => {
      const dc = x.dc;
      const kind = /(^|_)SOUL$/.test(x.rarity || "") ? "soul" : x.type === "Artifact" ? "artifact" : "card";
      if (dc && dc.id && (dc.add || dc.random || kind === "soul")) out.push({ id: galleryId(p.id, dc.id), ref: `${p.id}-${n}`, post: p.id, n, kind, add: !!dc.add, random: !!dc.random && (x.type === "Monster" || x.type === "Spell") });
    });
    return out;
  }
  function usedIn(decks, cards2) {
    const out = /* @__PURE__ */ new Map();
    const ref = new Map(cards2.map((c) => [c.id, c.ref]));
    for (const d of decks) for (const r of new Set([...(d.cards || []).map((c) => c && typeof c === "object" ? c.id : c), ...d.artifacts || [], d.soul, soulId(d.soul)].map((id) => ref.get(id)).filter(Boolean))) out.set(r, (out.get(r) || 0) + 1);
    return out;
  }

  // ../../home/claude/wizascript/packages/deltacards/duel/pictures.js
  var HIDDEN_ART = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="160" height="90" viewBox="0 0 160 90"><rect width="160" height="90" fill="#1c1c22"/><text x="80" y="60" font-family="monospace" font-size="44" font-weight="bold" fill="#666" text-anchor="middle">?</text></svg>')}`;

  // ../../home/claude/wizascript/packages/deltacards/duel/cards.js
  var CSS2 = `${TILE_CSS}
.wz-duel-cards { display: flex; flex-wrap: wrap; gap: 14px; justify-content: center; max-height: 62vh; overflow: auto; padding: 4px; }
.wz-duel-card { width: 176px; } .wz-duel-card.wide { width: 355px; } .wz-duel-more { font-size: 12px; line-height: 1.4; color: #bbb; margin-top: 4px; overflow-wrap: anywhere; }`;

  // ../../home/claude/wizascript/packages/deltacards/submit.js
  function mergeBlocks(parts) {
    if (!parts.some((p) => p.blocks)) return null;
    const all = /* @__PURE__ */ new Map(), pictures2 = {};
    for (const p of parts.filter((x) => x.blocks).sort((a, b) => a.blocks.at - b.blocks.at)) {
      for (const e of p.blocks.entities) all.set(e.contentId, e);
      Object.assign(pictures2, p.blocks.pictures);
    }
    const cards2 = parts.map((p) => p.blocks ? p.blocks.id : null), used = new Set([...all.values()].filter((e) => !cards2.includes(e.contentId)).map((e) => ((e.definition || {}).image || {}).assetId));
    return { cards: cards2, texts: parts.map((p) => p.blocks ? p.blocks.text : null), entities: [...all.values()], pictures: Object.fromEntries(Object.entries(pictures2).filter(([id]) => used.has(id))) };
  }
  function postText(post, i, ids, kinds) {
    const others = post.parts.map((p, n) => ({ name: plainName(p.name), underline: p.type === "Artifact" || p.type === "Enchantment", n })).filter((o) => o.n !== i && o.name);
    const code = (p) => {
      if (p.code) return null;
      const forms = singulars(p.s), o = others.find((x) => forms.includes(nameKey(x.name)) && ids[x.n] && x.underline === (p.as === "thing"));
      if (!o || kinds.get(ids[o.n]) === "enchantment") return null;
      return `{{${o.underline ? "ARTIFACT" : "CARD"}:${numericId(ids[o.n])}|1|override=${p.s}}}`;
    };
    return typedText(readText(post.parts[i].desc, { names: others }), code);
  }
  function postPack(post, blocks) {
    const ids = blocks.cards || [], pictures2 = { ...blocks.pictures };
    const num = (v, was) => Number.isInteger(v) ? v : was;
    const renamed = new Map(ids.map((id, i) => {
      const e = (blocks.entities || []).find((x) => x.contentId === id);
      return e && post.parts[i] && e.definition.name !== post.parts[i].name ? [String(e.definition.name).trim().toLowerCase(), post.parts[i].name] : null;
    }).filter(Boolean));
    const program = (impl) => {
      if (!renamed.size) return impl;
      const c = JSON.parse(JSON.stringify(impl));
      eachNamed(c, (node, n) => renamed.get(n.trim().toLowerCase()));
      return c;
    };
    const kinds = new Map((blocks.entities || []).map((e) => [e.contentId, e.kind]));
    const entities = (blocks.entities || []).map((e) => {
      const d = { ...e.definition }, i = ids.indexOf(e.contentId), p = i >= 0 ? post.parts[i] : null;
      if (p) {
        d.name = p.name;
        d.description = postText(post, i, ids, kinds);
        if ("cost" in d) d.cost = num(p.cost, d.cost);
        if ("attack" in d) d.attack = num(p.atk, d.attack);
        if ("hp" in d) d.hp = num(p.hp, d.hp);
        const [, set, level2] = /^(?:([A-Z]+)_)?([A-Z]+)$/.exec(p.rarity || "") || [];
        if (level2 && level2 !== "SOUL" && "rarity" in d) {
          d.rarity = level2;
          if (set && e.kind !== "artifact") d.wzExtension = set;
        }
        if (e.kind === "spell" && !(p.souls || []).length && STANDARD_SOULS.includes(p.soul)) {
          d.soulId = p.soul;
          delete d.wzSouls;
        }
        const art = p.art || p.picture;
        if (art) {
          d.image = { source: "client", assetId: e.contentId };
          pictures2[e.contentId] = art;
        }
      }
      return { contentId: e.contentId, kind: e.kind, definition: cleanDef(d), implementation: program(e.implementation), workspaceValid: true };
    });
    return { entities, pictures: pictures2, cards: ids.filter(Boolean) };
  }
  var TRY = "https://wz-try.invalid/post";
  var RESULTS = "wizascript.tryResults";
  async function putTry(W, id, pack) {
    const c = await W.caches.open("wizascript-try");
    await c.put(TRY, new Response(JSON.stringify({ id, ...pack })));
  }
  var tryResults = () => {
    try {
      return JSON.parse(localStorage.getItem(RESULTS) || "{}") || {};
    } catch (e) {
      return {};
    }
  };

  // ../../home/claude/wizascript/packages/card-maker/gallery/api.js
  var GALLERY_RAW2 = "https://raw.githubusercontent.com/theWiza2341/Wizascript/gallery/";
  var UPLOAD_MAX_ENTRIES = 10;
  var UPLOAD_MAX_PICTURES = 40;
  var UPLOAD_MAX_BYTES = 1.4 * 1024 * 1024;
  var UPLOAD_MAX_THEMES = 1.1 * 1024 * 1024;
  var BLOCKS_MAX = 48e4;
  var PICTURE_MAX_BYTES = 150 * 1024;
  var sendVotes = (votes, flairs) => authed("POST", "/v1/votes", { votes, ...flairs && Object.keys(flairs).length ? { flairs } : {} });
  var postFlairs = (id, key2) => key2 ? admin("GET", `/v1/flairs?id=${encodeURIComponent(id)}`, key2) : authed("GET", `/v1/flairs?id=${encodeURIComponent(id)}`);
  var deleteOwnPost = (id) => authed("POST", "/v1/posts/delete", { id });
  var themeAdd = (post, part, t) => authed("POST", "/v1/themes", { post, part, theme: { data: t.data, name: t.name } });
  var themeDelete = (id) => authed("POST", "/v1/themes/delete", { id });
  var reviewTheme = (key2, id) => admin("GET", `/v1/admin/theme?id=${encodeURIComponent(id)}`, key2);
  var reviewThemeDecide = (key2, id, action, reason) => admin("POST", "/v1/admin/theme", key2, { id, action, reason: reason || "" });
  var reviewThemeDown = (key2, post, part, reason) => admin("POST", "/v1/admin/theme", key2, { post, part, action: "remove", reason: reason || "" });
  var getTotals = () => call("GET", "/v1/totals");
  var getHealth = () => call("GET", "/v1/health");
  var admin = (method, path, key2, body) => call(method, path, { body, adminKey: key2 });
  var reviewWhoami = (key2) => admin("GET", "/v1/admin/whoami", key2);
  var reviewLog = (key2, only) => admin("GET", "/v1/admin/log" + (only ? `?only=${encodeURIComponent(only)}` : ""), key2);
  var reviewUndo = (key2, n) => admin("POST", "/v1/admin/undo", key2, { n });
  var reviewContext = (key2, id) => admin("GET", `/v1/admin/context?id=${encodeURIComponent(id)}`, key2);
  var reviewersList = (key2) => admin("GET", "/v1/admin/reviewers", key2);
  var reviewerAdd = (key2, name) => admin("POST", "/v1/admin/reviewers/add", key2, { name });
  var reviewerRevoke = (key2, id) => admin("POST", "/v1/admin/reviewers/revoke", key2, { id });
  var reviewerAddJudge = (key2, name) => admin("POST", "/v1/admin/reviewers/add", key2, { name, role: "judge" });
  var reviewContest = (key2, id) => admin("GET", `/v1/admin/contest?id=${encodeURIComponent(id)}`, key2);
  var reviewScore = (key2, contest, post, score) => admin("POST", "/v1/admin/score", key2, { contest, post, score });
  var manageContest = (key2, body) => admin("POST", "/v1/admin/contests", key2, body);
  var pauseGet = (key2) => admin("GET", "/v1/admin/pause", key2);
  var pauseSet = (key2, body) => admin("POST", "/v1/admin/pause", key2, body);
  var duelsGet = (key2) => admin("GET", "/v1/admin/duel", key2);
  var duelClose = (key2, id) => admin("POST", "/v1/admin/duel", key2, { close: id });
  var bossTags = (key2, full) => admin("GET", "/v1/admin/boss" + (full ? "?full=1" : ""), key2);
  var bossTag = (key2, post, part, tag) => admin("POST", "/v1/admin/boss", key2, { post, part, tag: !!tag });
  var BOSS_REGISTRY = "https://raw.githubusercontent.com/theWiza2341/Wizascript/boss/gallery-boss/pool.json";
  async function getBossRegistry() {
    const r = await request("GET", `${BOSS_REGISTRY}?t=${Math.floor(Date.now() / 6e4)}`);
    return r && Array.isArray(r.cards) ? r : { cards: [] };
  }
  async function bossSig(p) {
    const text = JSON.stringify([p.type, p.name, p.cost ?? null, p.atk ?? null, p.hp ?? null, p.desc || "", p.rarity || ""]);
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 12);
  }
  var getContests = () => call("GET", "/v1/contests");
  var reviewPending = (key2) => admin("GET", "/v1/admin/pending", key2);
  var reviewPost = (key2, id) => admin("GET", `/v1/admin/post?id=${encodeURIComponent(id)}`, key2);
  var postBlocks = (path) => request("GET", GALLERY_RAW2 + path);
  var reviewPlayMany = (key2, posts) => admin("POST", "/v1/admin/play", key2, { posts });
  var reviewPlay = (key2, id, play) => admin("POST", "/v1/admin/play", key2, { id, play });
  var reviewDecide = (key2, id, approve, reason, edits, play) => admin("POST", "/v1/admin/decide", key2, { id, approve: !!approve, reason: reason || "", ...edits ? { edits } : {}, ...play ? { play } : {} });
  var reviewEdit = (key2, posts) => admin("POST", "/v1/admin/edit", key2, { posts });
  var ownEditGet = (id) => authed("GET", `/v1/posts/edit?id=${encodeURIComponent(id)}`);
  var ownEditSend = (id, edits, note) => authed("POST", "/v1/posts/edit", { id, edits, note: note || "" });
  var ownEditCancel = (id) => authed("POST", "/v1/posts/edit/cancel", { id });
  var reviewChange = async (key2, id) => {
    const r = await admin("GET", `/v1/admin/change?id=${encodeURIComponent(id)}`, key2);
    return { ...r, post: withArt({ id, ...r.post }) };
  };
  var reviewChangeDecide = (key2, id, approve, at2, reason, edits) => admin("POST", "/v1/admin/change", key2, { id, approve: !!approve, at: at2, reason: reason || "", ...edits ? { edits } : {} });
  var reviewRemove = (key2, id) => admin("POST", "/v1/admin/remove", key2, { id });
  var notesList = (key2, closed) => admin("GET", "/v1/admin/threads" + (closed ? "?status=closed" : ""), key2);
  var noteGet = (key2, id) => admin("GET", `/v1/admin/thread?id=${encodeURIComponent(id)}`, key2);
  var noteOpen = (key2, post, text) => admin("POST", "/v1/admin/thread/open", key2, { post, text });
  var noteReply = (key2, id, text) => admin("POST", "/v1/admin/thread/reply", key2, { id, text });
  var noteClose = (key2, id) => admin("POST", "/v1/admin/thread/close", key2, { id });
  var myNotes = () => authed("GET", "/v1/threads");
  var myNote = (id) => authed("GET", `/v1/thread?id=${encodeURIComponent(id)}`);
  var myNoteReply = (id, text) => authed("POST", "/v1/thread/reply", { id, text });
  var myNoteClose = (id) => authed("POST", "/v1/thread/close", { id });
  var NOTE_MAX = 500;
  var artUrl = (p) => typeof p === "string" && /^art\/[a-z0-9-]{1,40}\.png$/.test(p) ? GALLERY_RAW2 + p : "";
  var validId = (p) => p && /^[0-9a-z]{3,8}$/.test(p.id);
  function withArt(p) {
    return {
      ...p,
      parts: (p.parts || []).map((c) => ({
        ...c,
        art: artUrl(c.art),
        picture: c.picture ? artUrl(c.picture) || void 0 : void 0,
        tribes: (c.tribes || []).map((t) => ({ ...t, icon: artUrl(t.icon) }))
      }))
    };
  }
  var themesAt = 0;
  var themesGot = null;
  function getThemes() {
    if (!themesGot || Date.now() - themesAt > 6e4) {
      themesAt = Date.now();
      themesGot = request("GET", `${THEMES_RAW}index.json?t=${Math.floor(Date.now() / 6e4)}`).then(readThemes, () => ({}));
    }
    return themesGot;
  }
  var withThemes = (themes) => (p) => ({ ...p, parts: p.parts.map(({ theme: _, ...c }, i) => themes[`${p.id}-${i}`] && canHaveTheme(c.type, c.rarity) ? { ...c, theme: themes[`${p.id}-${i}`] } : c) });
  async function getIndex() {
    const [idx, themes] = await Promise.all([request("GET", `${GALLERY_RAW2}index.json?t=${Math.floor(Date.now() / 6e4)}`), getThemes()]);
    return (idx && Array.isArray(idx.posts) ? idx.posts : []).filter(validId).map(withArt).map(withThemes(themes));
  }
  async function getKept() {
    const x = await request("GET", `${GALLERY_RAW2}index.json?t=${Math.floor(Date.now() / 6e4)}`);
    return (x && Array.isArray(x.kept) ? x.kept : []).filter(validId).map(withArt);
  }
  async function getContestsFile() {
    const [f, themes] = await Promise.all([request("GET", `${GALLERY_RAW2}contests.json?t=${Math.floor(Date.now() / 6e4)}`), getThemes()]);
    return (f && Array.isArray(f.contests) ? f.contests : []).filter((c) => c && /^c[0-9a-z]{1,8}$/.test(c.id)).map((c) => ({
      ...c,
      entries: (Array.isArray(c.entries) ? c.entries : []).filter(validId).map(withArt).map(withThemes(themes))
    }));
  }
  var dataBytes = (s) => typeof s === "string" && s.startsWith("data:") ? Math.floor((s.length - s.indexOf(",") - 1) * 3 / 4) : 0;
  function toUploadPart(p) {
    const out = { type: p.type, name: p.name, desc: p.desc || "" };
    ["cost", "atk", "hp"].forEach((k) => {
      if (Number.isInteger(p[k])) out[k] = p[k];
    });
    if (p.rarity) out.rarity = p.rarity;
    if (p.soul) out.soul = p.soul;
    if (p.type === "Spell" && !p.soul && (p.souls || []).length) out.souls = p.souls;
    if (p.picture) out.picture = p.picture;
    else if (p.art) out.art = p.art;
    const tribes = (p.tribes || []).filter((t) => t && typeof t.icon === "string" && t.icon.startsWith("data:image/png"));
    if (tribes.length) out.tribes = tribes.map((t) => ({ name: t.name || "", icon: t.icon }));
    if (canHaveTheme(p.type, p.rarity) && isTheme(p.theme)) out.theme = { data: p.theme.data, name: p.theme.name };
    return out;
  }
  var pictures = (u) => [u.art, u.picture, ...(u.tribes || []).map((t) => t.icon)].filter(Boolean);
  function uploadProblems(entries2) {
    const out = [];
    entries2.forEach((e) => e.parts.forEach((p) => {
      const u = toUploadPart(p);
      pictures(u).forEach((pic2) => {
        if (!/^data:image\/png;base64,/.test(pic2)) out.push(`${p.name || "A card"}: its art isn't a PNG.`);
        else if (dataBytes(pic2) > PICTURE_MAX_BYTES) out.push(`${p.name || "A card"}: its art is too big (over 150 KB).`);
      });
      if (!u.art && !u.picture && p.type !== "Enchantment") out.push(`${p.name || "A card"}: no art.`);
    }));
    entries2.forEach((e) => {
      const blocks = mergeBlocks(e.parts);
      if (blocks && JSON.stringify(blocks).length > BLOCKS_MAX) out.push(`${e.title || "A set"}: its blocks are too big together. Make the set smaller.`);
      if (e.parts.reduce((n, p) => {
        const u = toUploadPart(p);
        return n + (u.theme ? dataBytes(u.theme.data) : 0);
      }, 0) > UPLOAD_MAX_THEMES) out.push(`${e.title || "A set"}: its themes are too big together. Add some after it's uploaded (\u266A under it in Browse).`);
    });
    return [...new Set(out)];
  }
  function splitUploads(entries2) {
    const batches2 = [];
    let cur = [], pics2 = 0, bytes2 = 0, sounds = 0;
    for (const e of entries2) {
      const parts = e.parts.map(toUploadPart);
      const ePics = parts.reduce((n, u) => n + pictures(u).length, 0);
      const blocks = mergeBlocks(e.parts);
      const eBytes = parts.reduce((n, u) => n + pictures(u).reduce((m, s) => m + dataBytes(s), 0), 0) + (blocks ? JSON.stringify(blocks).length : 0);
      const eSounds = parts.reduce((n, u) => n + (u.theme ? dataBytes(u.theme.data) : 0), 0);
      if (cur.length && (cur.length >= UPLOAD_MAX_ENTRIES || pics2 + ePics > UPLOAD_MAX_PICTURES || bytes2 + eBytes > UPLOAD_MAX_BYTES || sounds + eSounds > UPLOAD_MAX_THEMES)) {
        batches2.push(cur);
        cur = [];
        pics2 = 0;
        bytes2 = 0;
        sounds = 0;
      }
      cur.push({ kind: e.kind, title: e.title || "", parts, ...blocks ? { blocks } : {}, local: e });
      pics2 += ePics;
      bytes2 += eBytes;
      sounds += eSounds;
    }
    if (cur.length) batches2.push(cur);
    return batches2;
  }
  async function uploadEntries(entries2, onProgress, contest) {
    const batches2 = splitUploads(entries2);
    const sent = [];
    for (let i = 0; i < batches2.length; i++) {
      if (onProgress) onProgress(i, batches2.length);
      let res;
      try {
        res = await authed("POST", "/v1/posts", { entries: batches2[i].map(({ local, ...e }) => e), ...contest ? { contest } : {} });
      } catch (e) {
        e.extra = { ...e.extra || {}, sent };
        throw e;
      }
      res.posts.forEach((p, k) => sent.push({ ...p, local: batches2[i][k].local }));
    }
    if (onProgress) onProgress(batches2.length, batches2.length);
    return sent;
  }
  function createVoteQueue({ onSent, onError }) {
    let queue = {};
    let timer = null;
    let sending = null;
    const flush = async () => {
      clearTimeout(timer);
      if (sending) await sending.catch(() => null);
      const batch = queue;
      if (!Object.keys(batch).length) return;
      queue = {};
      sending = (async () => {
        const ids = Object.keys(batch);
        for (let i = 0; i < ids.length; i += 100) {
          const part = Object.fromEntries(ids.slice(i, i + 100).map((id) => [id, batch[id]]));
          try {
            const r = await sendVotes(Object.fromEntries(Object.entries(part).map(([id, x]) => [id, x.v])), Object.fromEntries(Object.entries(part).filter(([, x]) => x.f && x.v).map(([id, x]) => [id, x.f])));
            if (onSent) onSent(part, r);
          } catch (e) {
            Object.entries(part).forEach(([id, x]) => {
              if (!(id in queue)) queue[id] = x;
            });
            if (onError) onError(e);
            return;
          }
        }
      })();
      await sending;
      sending = null;
    };
    return {
      add(id, v, f) {
        queue[id] = { v, f };
        clearTimeout(timer);
        timer = setTimeout(flush, 2e3);
      },
      flush,
      pending: () => ({ ...queue })
    };
  }
  var GUIDELINES_URL = "https://raw.githubusercontent.com/theWiza2341/Wizascript/sounds/gallery-guidelines.md";
  var GUIDE_KEY = "wizascript.cardMaker.guidelines";
  var GUIDE_TTL = 60 * 60 * 1e3;
  var DEFAULT_GUIDELINES = `# Gallery guidelines
- **Explain it.** Using a custom keyword? Upload it as a set that includes its description. Existing UC cards and artifacts can just be named.
- **Keep it codable.** Effects that would be very hard to build in UC (multi-selects, aura keywords) are usually turned down. Judged case by case.
- **New ideas, not number tweaks.** No +1/-1 buffs or nerfs of existing cards. Reworks and big effect changes are fine.
- **UT, UTY and Deltarune sprites only.** Art from other fangames gets rejected.
- **Cardifacts rules apply.** Don't post anything you couldn't post in the channel.`;
  function parseGuidelines(text) {
    const out = { title: "", intro: [], rules: [] };
    String(text || "").split(/\r?\n/).forEach((raw) => {
      const line = raw.trim();
      if (!line) return;
      if (/^#\s+/.test(line)) {
        if (!out.title) out.title = line.replace(/^#+\s+/, "");
        return;
      }
      if (/^[-*]\s+/.test(line)) out.rules.push(line.replace(/^[-*]\s+/, ""));
      else if (out.rules.length) out.rules[out.rules.length - 1] += " " + line;
      else out.intro.push(line);
    });
    return out;
  }
  function cachedGuidelines() {
    try {
      const c = JSON.parse(GM_getValue(GUIDE_KEY, "null"));
      return c && typeof c.text === "string" ? c : null;
    } catch (e) {
      return null;
    }
  }
  function getGuidelines() {
    const c = cachedGuidelines();
    if (c && Date.now() - c.at < GUIDE_TTL) return Promise.resolve(c.text);
    const fallback = () => c ? c.text : DEFAULT_GUIDELINES;
    return http("GET", GUIDELINES_URL + "?t=" + Math.floor(Date.now() / 6e4), { timeout: 8e3 }).then((r) => {
      const text = r.status === 200 ? String(r.text || "") : "";
      if (!parseGuidelines(text).rules.length) return fallback();
      try {
        GM_setValue(GUIDE_KEY, JSON.stringify({ at: Date.now(), text }));
      } catch (e) {
      }
      return text;
    }, fallback);
  }

  // ../../home/claude/wizascript/packages/card-maker/gallery/notes.js
  var NOTES_CSS = `
.wz-nt-list { display: flex; flex-direction: column; gap: 6px; }
.wz-nt-row { display: flex; align-items: center; gap: 8px; text-align: left; background: #111; border: 1px solid #444; border-radius: 3px; color: #ddd; padding: 8px 10px; font: 13px Arial, sans-serif; cursor: pointer; }
.wz-nt-row:hover { border-color: #aaa; color: #fff; }
.wz-nt-row.unread { border-color: #ffd84a; }
.wz-nt-row .t { font-weight: bold; color: #fff; }
.wz-nt-row .grow { flex: 1 1 auto; }
.wz-nt-dot { display: inline-block; width: 8px; height: 8px; border-radius: 4px; background: #ffd84a; flex: none; }
.wz-nt-thread { display: flex; flex-direction: column; gap: 8px; max-width: 760px; }
.wz-nt-msgs { display: flex; flex-direction: column; gap: 6px; }
.wz-nt-msg { max-width: 85%; padding: 6px 10px; border-radius: 6px; background: #1d1d1d; border: 1px solid #444; font: 13px/1.4 Arial, sans-serif; white-space: pre-wrap; overflow-wrap: anywhere; }
.wz-nt-msg.me { align-self: flex-end; background: #1d2a44; border-color: #4464bd; }
.wz-nt-msg .who { display: block; font-size: 11px; opacity: .7; margin-bottom: 2px; white-space: normal; }
.wz-nt-compose textarea { width: 100%; min-height: 64px; resize: vertical; box-sizing: border-box; background: #222; color: #fff; border: 1px solid #666; border-radius: 3px; padding: 6px 8px; font: 13px Arial, sans-serif; }
.wz-nt-compose textarea:focus { border-color: #8ea6e8; outline: none; }
.wz-nt-closed { padding: 6px 10px; border: 1px dashed #666; border-radius: 3px; color: #aaa; font-size: 12px; }
.wz-nt-btn { background: none; border: 1px solid #888; border-radius: 3px; color: #ddd; font: 11px Arial, sans-serif; padding: 0 5px; height: 18px; cursor: pointer; }
.wz-nt-btn:hover { color: #fff; border-color: #fff; }
.wz-nt-btn.unread { border-color: #ffd84a; color: #ffd84a; }
`;
  var ago = (t) => {
    const m = Math.max(0, Math.round((Date.now() - t) / 6e4));
    return m < 1 ? "just now" : m < 60 ? `${m} min ago` : m < 48 * 60 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} days ago`;
  };
  var WHY = { closed: "closed", approved: "the post was approved", cancelled: "the upload was cancelled", withdrawn: "the entry was withdrawn", deleted: "the post was deleted" };
  function createNotes(ctx) {
    const staff = { open: null, closed: null, archive: false, loading: false, error: "", at: 0 };
    const mine2 = { list: null, loading: false, error: "", at: 0 };
    let cur = null;
    let compose = null;
    async function refreshStaff(force) {
      const key2 = ctx.reviewerKey();
      if (!key2 || !ctx.isStaff() || staff.loading || !force && staff.at && Date.now() - staff.at < 3e4) return;
      staff.loading = true;
      try {
        const [o, c] = await Promise.all([notesList(key2, false), staff.archive ? notesList(key2, true) : Promise.resolve(null)]);
        staff.open = o.threads;
        if (c) staff.closed = c.threads;
        staff.error = "";
        staff.at = Date.now();
      } catch (e) {
        staff.error = ctx.errText(e);
      }
      staff.loading = false;
      ctx.changed();
    }
    async function refreshMine(force) {
      if (mine2.loading || !force && mine2.at && Date.now() - mine2.at < 3e4) return;
      mine2.loading = true;
      try {
        mine2.list = (await myNotes()).threads;
        mine2.error = "";
        mine2.at = Date.now();
      } catch (e) {
        mine2.list = e && e.code === "not_linked" ? [] : mine2.list;
        mine2.error = e && e.code === "not_linked" ? "" : ctx.errText(e);
      }
      mine2.loading = false;
      ctx.changed();
    }
    const staffUnread = () => (staff.open || []).filter((t) => t.unread).length;
    const mineUnread = () => (mine2.list || []).filter((t) => t.unread).length;
    const hasMine = () => !!(mine2.list && mine2.list.length);
    const mineFor = (postId) => (mine2.list || []).find((t) => t.post === postId && t.status === "open") || null;
    async function openThread(id, side) {
      compose = null;
      cur = { id, side, thread: null, messages: [], error: "", draft: cur && cur.id === id ? cur.draft : "", sending: false };
      ctx.render();
      try {
        const r = side === "staff" ? await noteGet(ctx.reviewerKey(), id) : await myNote(id);
        if (!cur || cur.id !== id) return;
        cur.thread = r.thread;
        cur.messages = r.messages;
        const list2 = side === "staff" ? [...staff.open || [], ...staff.closed || []] : mine2.list || [];
        list2.filter((t) => t.id === id).forEach((t) => {
          t.unread = false;
        });
      } catch (e) {
        if (cur && cur.id === id) cur.error = ctx.errText(e);
      }
      ctx.changed();
      ctx.render();
    }
    function closeThreadView() {
      cur = null;
      compose = null;
      ctx.render();
    }
    function startNote(post) {
      cur = null;
      compose = { post: post.id, title: post.title || "", draft: "", sending: false, error: "" };
      ctx.render();
    }
    async function send() {
      if (!cur || cur.sending) return;
      const text = cur.draft.trim();
      if (!text) return;
      cur.sending = true;
      cur.error = "";
      ctx.render();
      try {
        if (cur.side === "staff") await noteReply(ctx.reviewerKey(), cur.id, text);
        else await myNoteReply(cur.id, text);
        cur.draft = "";
        cur.sending = false;
        await openThread(cur.id, cur.side);
        if (cur.side === "staff") refreshStaff(true);
        else refreshMine(true);
        return;
      } catch (e) {
        cur.error = ctx.errText(e);
      }
      cur.sending = false;
      ctx.render();
    }
    async function closeIt() {
      if (!cur) return;
      try {
        if (cur.side === "staff") await noteClose(ctx.reviewerKey(), cur.id);
        else await myNoteClose(cur.id);
        ctx.say("Note closed. It's kept in the log.");
        const { id, side } = cur;
        await openThread(id, side);
        if (side === "staff") refreshStaff(true);
        else refreshMine(true);
      } catch (e) {
        cur.error = ctx.errText(e);
        ctx.render();
      }
    }
    async function sendNew() {
      if (!compose || compose.sending) return;
      const text = compose.draft.trim();
      if (!text) return;
      compose.sending = true;
      compose.error = "";
      ctx.render();
      try {
        const r = await noteOpen(ctx.reviewerKey(), compose.post, text);
        compose = null;
        refreshStaff(true);
        await openThread(r.id, "staff");
      } catch (e) {
        compose.error = ctx.errText(e);
        compose.sending = false;
        ctx.render();
      }
    }
    const textBox = (state2, onEnter) => {
      const counter = h("span", { class: "dim", text: `${state2.draft.length}/${NOTE_MAX}` });
      const ta = h("textarea", {
        maxLength: NOTE_MAX,
        placeholder: "Write a note (text only, no links)",
        oninput: (e) => {
          state2.draft = e.target.value;
          counter.textContent = `${state2.draft.length}/${NOTE_MAX}`;
        },
        onkeydown: (e) => {
          if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
            e.preventDefault();
            onEnter();
          }
          e.stopPropagation();
        }
      });
      ta.value = state2.draft;
      return { ta, counter };
    };
    function closeButton() {
      const b = button("Close note", () => {
      }, { title: "End this conversation. It stays in the log." });
      let armed = null;
      b.onclick = () => {
        if (!armed) {
          b.textContent = "Close it?";
          b.classList.add("wz-key-danger");
          armed = setTimeout(() => {
            armed = null;
            b.textContent = "Close note";
            b.classList.remove("wz-key-danger");
          }, 3e3);
          return;
        }
        clearTimeout(armed);
        b.disabled = true;
        closeIt();
      };
      return b;
    }
    function threadView() {
      const t = cur.thread;
      const back = button("\u2190 Back", closeThreadView);
      if (!t) return h("div", { class: "wz-nt-thread" }, h("div", { class: "wz-gl-bar" }, back), cur.error ? h("div", { class: "wz-gl-issues", text: cur.error }) : h("p", { class: "wz-gl-note", text: "Loading\u2026" }));
      const meSide = cur.side;
      const head = h("div", { class: "wz-gl-bar" }, back, h("b", { text: ` "${t.title}"` }), h("span", { class: "dim", text: ` #${t.post}${meSide === "staff" ? ` \xB7 by ${t.author}` : ""}` }));
      const msgs = h("div", { class: "wz-nt-msgs" }, cur.messages.map((m) => h(
        "div",
        { class: `wz-nt-msg${m.side === meSide ? " me" : ""}` },
        h("span", { class: "who", text: `${m.side === "staff" ? meSide === "author" ? `${m.who} (gallery staff)` : m.who : m.who} \xB7 ${ago(m.at)}` }),
        m.text
      )));
      const parts = [head, msgs];
      if (t.status === "open") {
        const { ta, counter } = textBox(cur, send);
        parts.push(
          h("div", { class: "wz-nt-compose" }, ta),
          h("div", { class: "wz-gl-bar" }, button(cur.sending ? "Sending\u2026" : "Send", send, { primary: true, title: "Ctrl+Enter sends" }), counter, h("span", { class: "wz-gl-grow" }), closeButton())
        );
        setTimeout(() => {
          if (ta.isConnected && !cur.draft) ta.focus();
        }, 30);
      } else {
        parts.push(h("div", { class: "wz-nt-closed", text: `Closed by ${t.closedBy}${t.closeWhy && t.closeWhy !== "closed" ? ` (${WHY[t.closeWhy] || t.closeWhy})` : ""} \xB7 ${ago(t.closedAt)}.${meSide === "author" ? " Kept for the gallery's records." : ""}` }));
      }
      if (cur.error) parts.push(h("div", { class: "wz-gl-issues", text: cur.error }));
      return h("div", { class: "wz-nt-thread" }, parts);
    }
    function row(t, side) {
      const other = side === "staff" ? t.author : "gallery staff";
      return h(
        "button",
        { type: "button", class: `wz-nt-row${t.unread ? " unread" : ""}`, onclick: () => openThread(t.id, side) },
        t.unread ? h("span", { class: "wz-nt-dot", title: "New message" }) : null,
        h("span", { class: "t", text: t.title }),
        h("span", { class: "dim", text: `#${t.post} \xB7 ${other}` }),
        h("span", { class: "grow" }),
        h("span", { class: "dim", text: t.status === "open" ? `${t.msgs} message${t.msgs === 1 ? "" : "s"} \xB7 last from ${t.lastFrom === "staff" ? "staff" : side === "staff" ? t.author : "you"} ${ago(t.lastAt)}` : `closed ${ago(t.closedAt)}` })
      );
    }
    function staffView() {
      if (compose) {
        const { ta, counter } = textBox(compose, sendNew);
        setTimeout(() => {
          if (ta.isConnected) ta.focus();
        }, 30);
        return h(
          "div",
          { class: "wz-nt-thread" },
          h("div", { class: "wz-gl-bar" }, button("\u2190 Back", closeThreadView), h("b", { text: ` New note on "${compose.title}"` }), h("span", { class: "dim", text: ` #${compose.post}` })),
          h("p", { class: "wz-gl-note", text: "The post's author sees it in the gallery and can answer. If the post already has an open note, this adds to it." }),
          h("div", { class: "wz-nt-compose" }, ta),
          h("div", { class: "wz-gl-bar" }, button(compose.sending ? "Sending\u2026" : "Send", sendNew, { primary: true }), counter),
          compose.error ? h("div", { class: "wz-gl-issues", text: compose.error }) : null
        );
      }
      if (cur && cur.side === "staff") return threadView();
      const pick = (archive) => {
        staff.archive = archive;
        refreshStaff(true);
        ctx.render();
      };
      const head = h(
        "div",
        { class: "wz-gl-bar" },
        h("span", { class: "wz-gl-sizes" }, button("Open", () => pick(false), { cls: staff.archive ? "" : "wz-gl-on" }), button("Archive", () => pick(true), { cls: staff.archive ? "wz-gl-on" : "", title: "Closed notes, with every message" })),
        h("span", { class: "wz-gl-grow" }),
        button("\u21BB Refresh", () => refreshStaff(true))
      );
      if (staff.error) return h("div", {}, head, h("div", { class: "wz-gl-issues", text: staff.error }));
      const list2 = staff.archive ? staff.closed : staff.open;
      if (!list2) return h("div", {}, head, h("p", { class: "wz-gl-note", text: "Loading\u2026" }));
      const sorted = staff.archive ? list2 : list2.slice().sort((a, b) => b.unread - a.unread || b.lastAt - a.lastAt);
      const note = h("p", { class: "wz-gl-note", text: staff.archive ? "Closed notes, newest first." : "Notes with each post's author. Start one with Note\u2026 on an upload, \u2709 on a post in Browse, or \u2709 in the Log." });
      if (!sorted.length) return h("div", {}, head, note, h("p", { class: "wz-gl-note", text: staff.archive ? "Nothing closed yet." : "No open notes." }));
      return h("div", {}, head, note, h("div", { class: "wz-nt-list" }, sorted.map((t) => row(t, "staff"))));
    }
    function mineView() {
      if (cur && cur.side === "author") return threadView();
      const head = h("div", { class: "wz-gl-bar" }, h("b", { text: "Notes from the gallery staff" }), h("span", { class: "wz-gl-grow" }), button("\u21BB Refresh", () => refreshMine(true)));
      if (mine2.error) return h("div", {}, head, h("div", { class: "wz-gl-issues", text: mine2.error }));
      if (!mine2.list) return h("div", {}, head, h("p", { class: "wz-gl-note", text: "Loading\u2026" }));
      if (!mine2.list.length) return h("div", {}, head, h("p", { class: "wz-gl-note", text: "No notes. When the gallery staff write about one of your posts, it shows here." }));
      return h(
        "div",
        {},
        head,
        h("p", { class: "wz-gl-note", text: "About your posts. Answer here; either side can close a note when it's settled." }),
        h("div", { class: "wz-nt-list" }, mine2.list.map((t) => row(t, "author")))
      );
    }
    return { refreshStaff, refreshMine, staffUnread, mineUnread, hasMine, mineFor, openThread, startNote, staffView, mineView, inThread: () => !!(cur || compose), reset() {
      cur = null;
      compose = null;
    } };
  }
  var AUTH_KEY2 = "wizascript.cardMaker.galleryAuth";
  var NOTES_CHECK_KEY = "wizascript.cardMaker.notesCheck";
  var NOTES_SHOWN_KEY = "wizascript.cardMaker.notesShown";
  async function newNoteAlerts({ every = 5 * 6e4 } = {}) {
    let auth2 = null;
    try {
      auth2 = GM_getValue(AUTH_KEY2, null);
    } catch (e) {
      return [];
    }
    if (!auth2) return [];
    let check = {};
    try {
      check = JSON.parse(GM_getValue(NOTES_CHECK_KEY, "{}")) || {};
    } catch (e) {
      check = {};
    }
    const wait = check.notLinked ? 6 * 36e5 : every;
    if (check.at && Date.now() - check.at < wait) return [];
    let threads;
    try {
      threads = (await myNotes()).threads || [];
      GM_setValue(NOTES_CHECK_KEY, JSON.stringify({ at: Date.now() }));
    } catch (e) {
      GM_setValue(NOTES_CHECK_KEY, JSON.stringify({ at: Date.now(), notLinked: e && e.code === "not_linked" }));
      return [];
    }
    let shown = {};
    try {
      shown = JSON.parse(GM_getValue(NOTES_SHOWN_KEY, "{}")) || {};
    } catch (e) {
      shown = {};
    }
    const fresh = threads.filter((t) => t.unread && t.status === "open" && shown[t.id] !== t.lastAt);
    const keep = {};
    threads.forEach((t) => {
      if (shown[t.id]) keep[t.id] = shown[t.id];
    });
    fresh.forEach((t) => {
      keep[t.id] = t.lastAt;
    });
    GM_setValue(NOTES_SHOWN_KEY, JSON.stringify(keep));
    return fresh;
  }
  var alertText = (fresh) => fresh.length === 1 ? `New message on "${fresh[0].title}"` : `New messages on ${fresh.length} of your posts`;

  // ../../home/claude/wizascript/packages/card-maker/gallery/share.js
  var SHARE_BASE = "https://thewiza2341.github.io/Wizascript/s/";
  var SHARE_RAW = "https://raw.githubusercontent.com/theWiza2341/Wizascript/gallery-share/";
  var ID_RE = /^[0-9a-z]{3,8}$/;
  function shareSpec(e, n = null) {
    if (!e || !ID_RE.test(e.id || "")) return null;
    const multi = (e.parts || []).length > 1;
    return multi && n !== null ? `${e.id}-${n}` : e.id;
  }
  var shareUrl = (spec) => `${SHARE_BASE}${spec}.html`;
  function parseSpec(spec) {
    const m = /^([0-9a-z]{3,8})(?:-(\d{1,2}))?$/.exec(spec || "");
    return m ? { id: m[1], n: m[2] === void 0 ? null : Number(m[2]) } : null;
  }
  var styled = false;
  function addStyle() {
    if (styled) return;
    styled = true;
    const s = document.createElement("style");
    s.textContent = `
.wz-sh-menu { position: fixed; z-index: 2147483000; min-width: 150px; background: #000; border: 2px solid #fff; padding: 3px 0; font: 14px/1.3 "DTM-Mono", "WZ DTM Mono", monospace; color: #fff; box-shadow: 0 2px 10px rgba(0,0,0,.6); }
.wz-sh-menu button { display: block; width: 100%; padding: 5px 12px; background: none; border: 0; color: inherit; font: inherit; text-align: left; cursor: pointer; }
.wz-sh-menu button:hover, .wz-sh-menu button:focus { background: #333; outline: none; }
.wz-sh-menu .wz-sh-msg { padding: 5px 12px; color: #9f9; max-width: 260px; white-space: normal; }
.wz-sh-menu .wz-sh-msg.later { color: #ffd34d; }
.wz-pv { display: flex; flex-direction: column; align-items: center; gap: 10px; }
.wz-pv-shot { display: inline-flex; flex-direction: column; align-items: center; gap: 8px; padding: 14px 16px 16px; background: #000; color: #fff; font-family: "DTM-Mono", "WZ DTM Mono", monospace; }
.wz-pv-title { font-size: 20px; text-align: center; max-width: 900px; }
.wz-pv-by { font-size: 13px; color: #aaa; }
.wz-pv-row { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; zoom: 1.5; max-width: 760px; }
.wz-pv-foot { display: flex; gap: 10px; }
.wz-pv-missing { color: #ccc; font-size: 15px; padding: 30px; }
`;
    document.head.appendChild(s);
  }
  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
    }
    try {
      const ta = h("textarea", { style: { position: "fixed", left: "-9999px" } });
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    } catch (e) {
      return false;
    }
  }
  async function ready2(spec) {
    try {
      const r = await fetch(`${SHARE_RAW}img/${spec}.png`, { method: "GET", cache: "no-store" });
      return r.ok;
    } catch (e) {
      return null;
    }
  }
  var openMenu = null;
  function closeMenu() {
    if (openMenu) {
      openMenu.remove();
      openMenu = null;
    }
  }
  function showMenu(x, y, items) {
    closeMenu();
    addStyle();
    const menu = h("div", { class: "wz-sh-menu", role: "menu" });
    const msg = (text, later) => {
      menu.replaceChildren(h("div", { class: `wz-sh-msg${later ? " later" : ""}`, text }));
      setTimeout(() => {
        if (openMenu === menu) closeMenu();
      }, later ? 4500 : 1400);
    };
    for (const it of items) {
      menu.append(h("button", { type: "button", role: "menuitem", text: it.label, onclick: async (ev) => {
        ev.stopPropagation();
        const ok = await copy(shareUrl(it.spec));
        if (!ok) {
          msg(`Couldn't copy. The link: ${shareUrl(it.spec)}`, true);
          return;
        }
        const isReady2 = await ready2(it.spec);
        msg(isReady2 === false ? "Link copied. Its picture shows up within about half an hour (new posts)." : "Link copied!", isReady2 === false);
      } }));
    }
    document.body.appendChild(menu);
    const r = menu.getBoundingClientRect();
    menu.style.left = `${Math.max(4, Math.min(x, innerWidth - r.width - 4))}px`;
    menu.style.top = `${Math.max(4, Math.min(y, innerHeight - r.height - 4))}px`;
    openMenu = menu;
    menu.querySelector("button").focus();
  }
  if (typeof document !== "undefined") {
    document.addEventListener("mousedown", (e) => {
      if (openMenu && !openMenu.contains(e.target)) closeMenu();
    }, true);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    }, true);
    addEventListener("blur", closeMenu);
    addEventListener("scroll", closeMenu, true);
  }
  function attachShare(el2, e, n) {
    if (!e || e.status !== "approved" || e.sample || !ID_RE.test(e.id || "")) return el2;
    el2.addEventListener("contextmenu", (ev) => {
      ev.preventDefault();
      const multi = (e.parts || []).length > 1;
      const items = [{ label: "Share card", spec: shareSpec(e, n) }];
      if (multi) items.push({ label: e.kind === "set" ? "Share set" : "Share post", spec: shareSpec(e) });
      showMenu(ev.clientX, ev.clientY, items);
    });
    return el2;
  }
  async function postView(spec, opts = {}) {
    addStyle();
    const root = h("div", { class: "wz-pv" });
    const p = parseSpec(spec);
    const posts = opts.posts || await getIndex().catch(() => []);
    const post = p && posts.find((x) => x.id === p.id);
    const parts = post ? p.n === null ? post.parts : post.parts.filter((_, i) => i === p.n) : [];
    if (!post || !parts.length) {
      root.append(h("div", { class: "wz-pv-missing", text: "* This post isn't in the gallery (any more)." }), opts.foot || null);
      root.dataset.wzReady = "missing";
      return root;
    }
    await checkFrameImages();
    const one = parts.length === 1;
    const title = one ? parts[0].name || post.title || "" : post.title || "(no name)";
    const shot = h(
      "div",
      { class: "wz-pv-shot" },
      one && p.n === null ? null : h("div", { class: "wz-pv-title", text: title }),
      h("div", { class: "wz-pv-row" }, parts.map((c) => tile(c, post.parts))),
      h("div", { class: "wz-pv-by", text: `by ${post.author || "?"} \xB7 Wizascript Card Gallery` })
    );
    root.append(shot, opts.foot || null);
    root.whenShown = async () => {
      requestAnimationFrame(() => fitText(shot));
      try {
        await document.fonts.ready;
      } catch (e) {
      }
      await Promise.all([...shot.querySelectorAll("img")].map((img) => img.complete ? null : new Promise((ok) => {
        img.onload = img.onerror = ok;
        setTimeout(ok, 8e3);
      })));
      await new Promise((ok) => requestAnimationFrame(() => {
        fitText(shot);
        requestAnimationFrame(ok);
      }));
      root.dataset.wzReady = "1";
    };
    root.meta = { title, author: post.author || "", kind: post.kind, count: parts.length };
    return root;
  }

  // ../../home/claude/wizascript/packages/card-maker/gallery/browse.js
  function scrollMode() {
    try {
      return window.matchMedia("(max-width: 700px), (pointer: coarse)").matches;
    } catch (e) {
      return false;
    }
  }
  var ON_A_PAGE = 30;
  function phonePages(sizes) {
    const pages = [];
    let n = Infinity;
    sizes.forEach((size, i) => {
      if (n + size > ON_A_PAGE) {
        pages.push([]);
        n = 0;
      }
      pages[pages.length - 1].push(i);
      n += size;
    });
    return pages;
  }
  function phonePage(area, state2, pages, itemAt) {
    const width = area.clientWidth;
    const old = area.querySelector(".wz-gl-grid");
    const items = (pages[state2.page] || []).map(itemAt);
    if (old && old.__wzWidth === width && old.children.length === items.length && items.every((it, i) => old.children[i] === it)) return;
    const grid = h("div", { class: "wz-gl-grid" });
    grid.__wzWidth = width;
    grid.append(...items);
    area.replaceChildren(grid);
    items.forEach((it) => {
      it.style.display = "";
      it.querySelectorAll(".wz-gl-card:not(.wz-gl-pic), .wz-gl-artifact").forEach(fitCard);
    });
    area.scrollTop = state2.top || 0;
  }
  var keepPlace = (area, state2) => area.addEventListener("scroll", () => {
    if (area.classList.contains("wz-gl-scroll") && area.isConnected) state2.top = area.scrollTop;
  }, { passive: true });
  var LISTS = [["new", "Newest"], ["week", "This Week"], ["month", "This Month"], ["all", "All Time"]];
  var DT = `"DTM-Mono", "DTM Mono", "WZ DTM Mono", monospace`;
  var BROWSE_CSS = `
.wz-gl-browse { --wz-gl-accent: #ffd84a; display: flex; flex-direction: column; height: 100%; min-height: 0; }
.wz-gl-dt { font-family: ${DT}; }
.wz-gl-empty { opacity: .7; padding: 20px 0; text-align: center; }
.wz-gl-pagearea { flex: 1 1 auto; min-height: 0; overflow: hidden; position: relative; }
.wz-gl-pagearea .wz-gl-grid { align-content: flex-start; padding-top: 4px; }
.wz-gl-pagearea.wz-gl-scroll { overflow-x: hidden; overflow-y: auto; -webkit-overflow-scrolling: touch; overscroll-behavior: contain; }
.wz-gl-pagearea.wz-gl-scroll .wz-gl-grid { justify-content: center; padding-bottom: 48px; }
.wz-gl-pagearea.wz-gl-scroll .wz-gl-item { max-width: 100%; }
.wz-gl-foot { display: flex; align-items: center; gap: 8px; padding-top: 6px; border-top: 1px solid #2a2a2a; min-height: 30px; }
.wz-gl-foot .note { opacity: .5; font-size: 11px; }
.wz-gl-foot .grow { flex: 1; }
.wz-gl-refresh { background: #000; border: 2px solid #777; color: #ccc; width: 26px; height: 24px; padding: 0; cursor: pointer; font-size: 14px; line-height: 18px; }
.wz-gl-refresh:hover { border-color: #fff; color: #fff; }
.wz-gl-pager { display: flex; align-items: center; gap: 6px; }
.wz-gl-pager button { background: #000; border: 2px solid #fff; color: #fff; width: 28px; height: 26px; padding: 0; font: 15px/20px ${DT}; cursor: pointer; }
.wz-gl-pager button:hover:not(:disabled) { color: var(--wz-gl-accent); border-color: var(--wz-gl-accent); }
.wz-gl-pager button:disabled { opacity: .3; cursor: default; }
.wz-gl-pager .n { font: 13px ${DT}; min-width: 54px; text-align: center; }

/* item + votes */
.wz-gl-item { position: relative; transition: transform .12s; }
.wz-gl-item:hover { transform: translateY(-2px); }
.wz-gl-item.set { border: 2px solid #555; background: #0a0a0a; padding: 4px 6px 3px; }
.wz-gl-item.set:hover { border-color: #fff; }
.wz-gl-setname { font-family: ${DT}; font-size: 12px; color: var(--wz-gl-accent); letter-spacing: .5px; }
.wz-gl-votes { gap: 6px; }
.wz-gl-vote { background: none; border: 0; padding: 0 3px; cursor: pointer; font-size: 13px; line-height: 16px; color: #777; }
.wz-gl-vote:hover { color: #fff; }
.wz-gl-vote.up.on { color: #3ee05a; }
.wz-gl-vote.down.on { color: #ff4d4d; }
.wz-gl-score { font-family: ${DT}; font-size: 13px; min-width: 28px; }
.wz-gl-score.pos { color: #b9f5c3; } .wz-gl-score.neg { color: #f5b9b9; }
.wz-gl-rank { color: var(--wz-gl-accent); font: 12px/16px ${DT}; margin-right: 4px; }
.wz-gl-sethead { display: flex; align-items: center; gap: 8px; align-self: stretch; min-width: 0; }
.wz-gl-sethead .wz-gl-setname { flex: 1 1 auto; min-width: 0; text-align: center; }
.wz-gl-mine { flex: none; background: #4464bd; border: 1px solid #8ea6e8; color: #fff; font: 9px/13px Arial, sans-serif; padding: 0 4px; white-space: nowrap; }
.wz-gl-votes .wz-gl-mine { order: 9; margin-left: 2px; }

/* slide-in */
@keyframes wz-gl-in-r { from { transform: translateX(60px); opacity: 0; } to { transform: none; opacity: 1; } }
@keyframes wz-gl-in-l { from { transform: translateX(-60px); opacity: 0; } to { transform: none; opacity: 1; } }
.wz-gl-in-r { animation: wz-gl-in-r .25s ease-out; }
.wz-gl-in-l { animation: wz-gl-in-l .25s ease-out; }

/* list bar */
.wz-gl-listbar { display: flex; align-items: center; justify-content: center; gap: 12px; flex-wrap: wrap; margin-bottom: 10px; flex: none; }
.wz-gl-filters { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; }
.wz-gl-find { width: 190px; height: 32px; box-sizing: border-box; background: #000; color: #fff; border: 2px solid #777; border-radius: 0; padding: 0 8px; font: 13px ${DT}; }
.wz-gl-find:focus { border-color: #fff; outline: none; }
.wz-gl-filter { display: flex; align-items: center; gap: 6px; height: 32px; padding: 0 10px; background: #000; border: 2px solid #777; color: #bbb; font: 13px ${DT}; cursor: pointer; }
.wz-gl-filter:hover { border-color: #fff; color: #fff; }
.wz-gl-filter .box { display: inline-block; width: 12px; height: 12px; border: 2px solid currentColor; font-size: 10px; line-height: 9px; text-align: center; }
.wz-gl-filter.on { border-color: var(--wz-gl-accent); color: var(--wz-gl-accent); }
.wz-gl-mine.pending { background: #6b5a14; border-color: #ffd84a; }
.wz-gl-remove { background: none; border: 1px solid #553; color: #a88; font-size: 10px; line-height: 14px; padding: 0 4px; margin-left: 4px; cursor: pointer; }
.wz-gl-remove:hover, .wz-gl-remove.armed { border-color: #e07a7a; color: #ffb4b4; }
.wz-gl-mine.rejected { background: #5a1f1f; border-color: #e07a7a; }
.wz-gl-seg { position: relative; display: flex; margin: 0; width: 100%; max-width: 560px; flex: 1 1 360px; border: 2px solid #fff; background: #000; }
.wz-gl-seg button { flex: 1 1 0; position: relative; z-index: 1; background: none; border: 0; color: #bbb; padding: 6px 0 5px; font-size: 14px; cursor: pointer; font-family: ${DT}; }
.wz-gl-seg button:hover { color: #fff; }
.wz-gl-seg button.on { color: #000; }
.wz-gl-seg .pill { position: absolute; top: 0; bottom: 0; width: 25%; background: var(--wz-gl-accent); transition: left .25s ease; }
`;
  function allEntries({ approved, own, totals, baseVotes, current: current2, account }) {
    const now = Date.now();
    const days = (t) => Math.max(0, Math.floor((now - (t || now)) / 864e5));
    const server2 = approved.map((p) => {
      const t = totals[p.id] || [0, 0];
      const vote = current2[p.id] || 0;
      return {
        key: p.id,
        id: p.id,
        kind: p.kind,
        title: p.title,
        parts: p.parts,
        author: p.author,
        status: "approved",
        ...p.contest ? { contest: p.contest } : {},
        ...p.blocks ? { blocks: p.blocks } : {},
        mine: !!account && p.author === account,
        days: days(p.approvedAt || p.postedAt),
        vote,
        score: t[0] - t[1] - (baseVotes[p.id] || 0) + vote
      };
    });
    const waiting = own.map((p) => ({
      key: p.id,
      id: p.id,
      kind: p.kind,
      title: p.title,
      parts: p.parts,
      author: account,
      status: p.status,
      reason: p.reason,
      mine: true,
      days: days(p.postedAt),
      vote: 0,
      score: 0
    }));
    return server2.concat(waiting);
  }
  function filtered(entries2, { mineOnly, likedOnly, playOnly, blackOnly, find }, collect) {
    const words2 = plainWords(find).split(" ").filter(Boolean);
    return entries2.filter((e) => (!mineOnly || e.mine) && (!likedOnly || e.vote === 1) && (!playOnly || !collect || collect.can(e)) && (!blackOnly || !collect || collect.isBlack(e)) && (!words2.length || found(e, words2)));
  }
  var plainWords = (t) => String(t || "").replace(/\{\{stats:([^}]*)\}\}/gi, (m, a) => a.split("|").join("/")).replace(/\{#?[A-Za-z0-9]+[;|]([^{}]*)\}/g, "$1").replace(/[{}[\]_\\]/g, "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();
  var texts = /* @__PURE__ */ new WeakMap();
  function found(e, words2) {
    let t = texts.get(e.parts);
    if (t === void 0) {
      t = plainWords([e.kind === "set" ? e.title : "", e.author, ...e.parts.flatMap((p) => [p.name, p.desc, ...(p.tribes || []).map((x) => x.name)])].join(" \n "));
      texts.set(e.parts, t);
    }
    return words2.every((w) => t.includes(w));
  }
  function listFor(entries2, key2) {
    if (key2 === "new") return entries2.slice().sort((a, b) => a.days - b.days || b.score - a.score);
    const max = key2 === "week" ? 7 : key2 === "month" ? 30 : Infinity;
    return entries2.filter((e) => e.days < max).sort((a, b) => b.score - a.score);
  }
  function browseView(ctx) {
    const { state: state2 } = ctx;
    const collect = ctx.collect && ctx.collect.on ? ctx.collect : null;
    const list2 = listFor(filtered(ctx.entries, state2, collect), state2.list);
    const ranks = state2.find && state2.list !== "new" ? new Map(listFor(filtered(ctx.entries, { ...state2, find: "" }, collect), state2.list).map((e, i) => [e.key, i + 1])) : null;
    const dir = state2.dir;
    state2.dir = null;
    const area = h("div", { class: "wz-gl-pagearea" });
    const count = h("span", { class: "n" });
    const prev = h("button", { title: "Previous page", text: "\u2039", onclick: () => turn(-1) });
    const next = h("button", { title: "Next page", text: "\u203A", onclick: () => turn(1) });
    const pagerEl = h("div", { class: "wz-gl-pager" }, prev, count, next);
    const foot = h(
      "div",
      { class: "wz-gl-foot" },
      h("span", { class: "note", text: ctx.note || "" }),
      h("span", { class: "grow" }),
      ctx.onRefresh ? h("button", { type: "button", class: "wz-gl-refresh", title: "Load the latest posts and votes", text: "\u21BB", onclick: () => ctx.onRefresh() }) : null,
      pagerEl
    );
    const el2 = h("div", { class: "wz-gl-browse" }, h("div", { class: "wz-gl-listbar" }, segBar(ctx, dir), filterButtons(ctx)), collect ? collect.bulk(list2, !!(state2.find || state2.mineOnly || state2.likedOnly || state2.playOnly || state2.blackOnly)) : null, area, foot);
    const made = [];
    const itemAt = (i) => made[i] = made[i] || item(ctx, list2[i], ranks ? ranks.get(list2[i].key) : i + 1, state2.list);
    const same2 = `${state2.list}|${state2.find || ""}|${[state2.mineOnly, state2.likedOnly, state2.playOnly, state2.blackOnly].map(Number)}`;
    if (state2.same !== same2) {
      state2.same = same2;
      state2.top = 0;
    }
    let items = [];
    keepPlace(area, state2);
    let pages = [[]];
    let animate = dir;
    function layout() {
      if (typeof state2.finding === "number") {
        const b = el2.querySelector(".wz-gl-find"), at2 = state2.finding;
        state2.finding = false;
        b.focus({ preventScroll: true });
        b.setSelectionRange(at2, at2);
      }
      const H2 = area.clientHeight;
      const scrolling = scrollMode();
      area.classList.toggle("wz-gl-scroll", scrolling);
      if (scrolling && list2.length) {
        pages = phonePages(list2.map((e) => e.parts.length));
        state2.page = Math.max(0, Math.min(state2.page || 0, pages.length - 1));
        return show();
      }
      items = list2.map((e, i) => itemAt(i));
      const grid = h("div", { class: "wz-gl-grid" });
      area.replaceChildren(grid);
      if (!items.length) {
        area.replaceChildren(h("div", { class: "wz-gl-empty wz-gl-dt", text: ctx.emptyText ? ctx.emptyText : state2.find ? `* Nothing found for "${state2.find}"${state2.list === "week" || state2.list === "month" ? " in this list. Try All Time" : ""}.` : state2.mineOnly && !ctx.entries.some((e) => e.mine) ? "* You haven't uploaded anything yet." : state2.likedOnly ? "* Nothing you've liked here yet." : state2.blackOnly ? "* Nothing on your Blacklist here." : "* Nothing here yet." }));
        pages = [[]];
        return show();
      }
      items.forEach((it) => {
        it.style.display = "";
        grid.appendChild(it);
      });
      items.forEach((it) => it.querySelectorAll(".wz-gl-card:not(.wz-gl-pic), .wz-gl-artifact").forEach(fitCard));
      const rows = [];
      let lastLeft = Infinity;
      items.forEach((it, i) => {
        const t = it.offsetTop, l = it.offsetLeft;
        if (!rows.length || l <= lastLeft) rows.push({ start: i, top: t, bottom: t + it.offsetHeight });
        lastLeft = l;
        const r = rows[rows.length - 1];
        r.end = i;
        r.top = Math.min(r.top, t);
        r.bottom = Math.max(r.bottom, t + it.offsetHeight);
      });
      pages = [];
      let page2 = null, pageTop = 0;
      rows.forEach((r) => {
        if (!page2 || r.bottom - pageTop > H2) {
          page2 = [];
          pages.push(page2);
          pageTop = r.top;
        }
        for (let i = r.start; i <= r.end; i++) page2.push(i);
      });
      state2.page = Math.max(0, Math.min(state2.page || 0, pages.length - 1));
      show();
    }
    function show() {
      if (area.classList.contains("wz-gl-scroll") && list2.length) phonePage(area, state2, pages, itemAt);
      const grid = area.querySelector(".wz-gl-grid");
      if (grid) {
        const on = new Set(pages[state2.page] || []);
        if (!area.classList.contains("wz-gl-scroll")) items.forEach((it, i) => {
          it.style.display = on.has(i) ? "" : "none";
        });
        grid.classList.remove("wz-gl-in-r", "wz-gl-in-l");
        if (animate) {
          void grid.offsetWidth;
          grid.classList.add("wz-gl-in-" + animate);
          animate = null;
        }
      }
      count.textContent = `${pages.length ? state2.page + 1 : 0} / ${pages.length}`;
      prev.disabled = state2.page <= 0;
      next.disabled = state2.page >= pages.length - 1;
    }
    function turn(d) {
      const to = state2.page + d;
      if (to < 0 || to >= pages.length) return false;
      state2.page = to;
      state2.top = 0;
      animate = d > 0 ? "r" : "l";
      ctx.onPage && ctx.onPage();
      show();
      return true;
    }
    let wheelLock = 0;
    area.addEventListener("wheel", (e) => {
      if (!ctx.wheelPages() || scrollMode()) return;
      e.preventDefault();
      const now = Date.now();
      if (now < wheelLock || Math.abs(e.deltaY) < 4) return;
      if (turn(e.deltaY > 0 ? 1 : -1)) wheelLock = now + 280;
    }, { passive: false });
    return { el: el2, layout };
  }
  function filterButtons(ctx) {
    const { state: state2 } = ctx;
    const toggle = (key2, label, title) => h("button", {
      type: "button",
      class: `wz-gl-filter${state2[key2] ? " on" : ""}`,
      title,
      "aria-pressed": state2[key2] ? "true" : "false",
      onclick: () => {
        state2[key2] = !state2[key2];
        state2.page = 0;
        ctx.rerender();
      }
    }, h("span", { class: "box", text: state2[key2] ? "\u2713" : "" }), label);
    let timer = null;
    const go2 = () => {
      clearTimeout(timer);
      if (!box.isConnected || box.value.trim() === (state2.find || "").trim()) return;
      state2.find = box.value;
      state2.page = 0;
      state2.finding = box.selectionStart ?? box.value.length;
      ctx.rerender();
    };
    const box = h("input", {
      type: "search",
      class: "wz-gl-find",
      placeholder: "Search",
      title: "Card names, set names, card text, tribes and authors",
      "aria-label": "Search the gallery",
      maxLength: 60,
      value: state2.find || "",
      oninput: (e) => {
        clearTimeout(timer);
        if (!e.isComposing) timer = setTimeout(go2, 250);
      },
      oncompositionend: () => {
        timer = setTimeout(go2, 250);
      },
      onkeydown: (e) => {
        e.stopPropagation();
        if (e.key === "Enter") go2();
        if (e.key === "Escape") {
          box.value = "";
          go2();
        }
      }
    });
    return h(
      "div",
      { class: "wz-gl-filters" },
      box,
      toggle("mineOnly", "My posts", "Only what you've uploaded"),
      toggle("likedOnly", "Liked", "Only what you've liked"),
      ctx.collect && ctx.collect.on ? [toggle("playOnly", "Playable", "Only cards you can put in Deltacards decks or meet in matches"), toggle("blackOnly", `Blacklisted (${ctx.collect.count()})`, "Only cards on your Blacklist")] : null
    );
  }
  function segBar(ctx, dir) {
    const { state: state2 } = ctx;
    const i = LISTS.findIndex((l) => l[0] === state2.list);
    const pill = h("span", { class: "pill", style: { left: (dir ? (i + (dir === "r" ? -1 : 1)) * 25 : i * 25) + "%" } });
    if (dir) requestAnimationFrame(() => requestAnimationFrame(() => {
      pill.style.left = i * 25 + "%";
    }));
    const go2 = (key2) => {
      if (key2 === state2.list) return;
      const to = LISTS.findIndex((l) => l[0] === key2);
      state2.dir = to > i ? "r" : "l";
      state2.list = key2;
      state2.page = 0;
      ctx.rerender();
    };
    return h("div", { class: "wz-gl-seg" }, pill, LISTS.map(([k, l]) => h("button", { type: "button", class: k === state2.list ? "on" : "", text: l, onclick: () => go2(k) })));
  }
  function removeButton(ctx, e, { label = "\u2715", confirm = "Remove?", title = "Remove from the gallery (reviewer)", run = ctx.onRemove } = {}) {
    const b = h("button", { type: "button", class: "wz-gl-remove", title, text: label });
    let armed = null;
    b.addEventListener("click", () => {
      if (!armed) {
        b.classList.add("armed");
        b.textContent = confirm;
        armed = setTimeout(() => {
          armed = null;
          b.classList.remove("armed");
          b.textContent = label;
        }, 3e3);
        return;
      }
      clearTimeout(armed);
      b.disabled = true;
      b.textContent = "\u2026";
      run(e);
    });
    return b;
  }
  function item(ctx, e, rank, listKey) {
    const isSet = e.kind === "set";
    const vote = (dir) => ctx.vote(e, dir);
    const pending = e.status === "pending", rejected = e.status === "rejected";
    const tag = e.mine ? h("span", {
      class: `wz-gl-mine${pending ? " pending" : rejected ? " rejected" : ""}`,
      text: pending ? isSet ? "awaiting approval" : "pending" : rejected ? "not approved" : "yours",
      title: pending ? "Awaiting approval: shows to everyone once approved" : rejected ? "This upload wasn't approved" : "Your post"
    }) : null;
    const canVote = e.status === "approved";
    return h(
      "div",
      { class: `wz-gl-item${isSet ? " set" : ""}`, "data-key": e.key },
      isSet ? h("div", { class: "wz-gl-sethead" }, h("div", { class: "wz-gl-setname", text: e.title || "(no name)", title: e.title || "" }), tag) : null,
      h("div", { class: "wz-gl-row" }, e.parts.map((p, i) => {
        const node = attachShare(ctx.hoverable(h("div", { class: "wz-gl-zoom" }, tile(p, e.parts)), p, e), e, i);
        return ctx.collect ? ctx.collect.card(e, i, node) : node;
      })),
      h(
        "div",
        { class: "wz-gl-votes" },
        listKey !== "new" ? h("span", { class: "wz-gl-rank", title: "Rank", text: "# " + rank }) : null,
        isSet ? null : tag,
        canVote ? [
          h("button", { type: "button", class: `wz-gl-vote up${e.vote === 1 ? " on" : ""}`, title: "Like", text: "\u25B2", onclick: () => vote(1) }),
          h("span", { class: `wz-gl-score${e.score > 0 ? " pos" : e.score < 0 ? " neg" : ""}`, text: String(e.score) }),
          h("button", { type: "button", class: `wz-gl-vote down${e.vote === -1 ? " on" : ""}`, title: "Dislike", text: "\u25BC", onclick: () => vote(-1) }),
          ctx.flairs ? ctx.flairs.buttons(e) : null
        ] : null,
        ctx.collect ? ctx.collect.postButton(e) : null,
        ctx.onRemove && e.status === "approved" ? removeButton(ctx, e) : null,
        noteButton(ctx, e),
        ctx.themeButton ? ctx.themeButton(e) : null,
        ctx.editButton ? ctx.editButton(e) : null,
        ctx.onDelete && e.mine ? ownButton(ctx, e) : null
      ),
      ctx.flairs ? ctx.flairs.box(e) : null
    );
  }
  function noteButton(ctx, e) {
    const mineNote = ctx.noteFor ? ctx.noteFor(e) : null;
    if (mineNote) return h("button", { type: "button", class: `wz-nt-btn${mineNote.unread ? " unread" : ""}`, text: "\u2709", title: mineNote.unread ? "New message from the gallery staff" : "Your note with the gallery staff", onclick: () => ctx.openNote(mineNote) });
    if (ctx.onNote && e.status === "approved" && !e.sample) return h("button", { type: "button", class: "wz-nt-btn", text: "\u2709", title: "Start a note with this post's author", onclick: () => ctx.onNote(e) });
    return null;
  }
  function ownButton(ctx, e) {
    const run = ctx.onDelete;
    if (e.status === "pending") return removeButton(ctx, e, { label: "Cancel", confirm: "Cancel upload?", title: "Take this upload back before it's reviewed", run });
    if (e.status === "approved" && !e.contest) return removeButton(ctx, e, { label: "Delete", confirm: "Delete for everyone?", title: e.blocks ? "Take it out of the gallery. Players can still use its cards" : "Take your post out of the gallery (its votes go with it)", run });
    if (e.status === "rejected") return removeButton(ctx, e, { label: "Delete", confirm: "Delete for good?", title: "Delete this post: it wasn't approved, so it's only taking up space", run });
    return null;
  }
  function pagedGrid(items, { state: state2, wheelPages = () => true, onPage, empty = "* Nothing here yet." }) {
    const area = h("div", { class: "wz-gl-pagearea" });
    const count = h("span", { class: "n" });
    const prev = h("button", { type: "button", title: "Previous page", text: "\u2039", onclick: () => turn(-1) });
    const next = h("button", { type: "button", title: "Next page", text: "\u203A", onclick: () => turn(1) });
    const pager = h("div", { class: "wz-gl-pager" }, prev, count, next);
    const pagerEl = pager;
    let pages = [[]];
    keepPlace(area, state2);
    let animate = null;
    function layout() {
      const H2 = area.clientHeight;
      const scrolling = scrollMode();
      area.classList.toggle("wz-gl-scroll", scrolling);
      if (scrolling && items.length) {
        pages = phonePages(items.map((it) => Math.max(1, it.querySelectorAll(".wz-gl-card, .wz-gl-artifact").length)));
        state2.page = Math.max(0, Math.min(state2.page || 0, pages.length - 1));
        return show();
      }
      const grid = h("div", { class: "wz-gl-grid" });
      area.replaceChildren(grid);
      if (!items.length) {
        area.replaceChildren(h("div", { class: "wz-gl-empty wz-gl-dt", text: empty }));
        pages = [[]];
        return show();
      }
      items.forEach((it) => {
        it.style.display = "";
        grid.appendChild(it);
      });
      items.forEach((it) => it.querySelectorAll(".wz-gl-card:not(.wz-gl-pic), .wz-gl-artifact").forEach(fitCard));
      const rows = [];
      let lastLeft = Infinity;
      items.forEach((it, i) => {
        const t = it.offsetTop, l = it.offsetLeft;
        if (!rows.length || l <= lastLeft) rows.push({ start: i, top: t, bottom: t + it.offsetHeight });
        lastLeft = l;
        const r = rows[rows.length - 1];
        r.end = i;
        r.top = Math.min(r.top, t);
        r.bottom = Math.max(r.bottom, t + it.offsetHeight);
      });
      pages = [];
      let page2 = null, pageTop = 0;
      rows.forEach((r) => {
        if (!page2 || r.bottom - pageTop > H2) {
          page2 = [];
          pages.push(page2);
          pageTop = r.top;
        }
        for (let i = r.start; i <= r.end; i++) page2.push(i);
      });
      state2.page = Math.max(0, Math.min(state2.page || 0, pages.length - 1));
      show();
    }
    function show() {
      if (area.classList.contains("wz-gl-scroll") && items.length) phonePage(area, state2, pages, (i) => items[i]);
      const grid = area.querySelector(".wz-gl-grid");
      if (grid) {
        const on = new Set(pages[state2.page] || []);
        if (!area.classList.contains("wz-gl-scroll")) items.forEach((it, i) => {
          it.style.display = on.has(i) ? "" : "none";
        });
        grid.classList.remove("wz-gl-in-r", "wz-gl-in-l");
        if (animate) {
          void grid.offsetWidth;
          grid.classList.add("wz-gl-in-" + animate);
          animate = null;
        }
      }
      count.textContent = `${pages.length ? (state2.page || 0) + 1 : 0} / ${pages.length}`;
      prev.disabled = (state2.page || 0) <= 0;
      next.disabled = (state2.page || 0) >= pages.length - 1;
    }
    function turn(d) {
      const to = (state2.page || 0) + d;
      if (to < 0 || to >= pages.length) return false;
      state2.page = to;
      state2.top = 0;
      animate = d > 0 ? "r" : "l";
      if (onPage) onPage();
      show();
      return true;
    }
    let wheelLock = 0;
    area.addEventListener("wheel", (e) => {
      if (!wheelPages() || scrollMode()) return;
      e.preventDefault();
      const now = Date.now();
      if (now < wheelLock || Math.abs(e.deltaY) < 4) return;
      if (turn(e.deltaY > 0 ? 1 : -1)) wheelLock = now + 280;
    }, { passive: false });
    return { area, pager, layout };
  }

  // ../../home/claude/wizascript/packages/card-maker/gallery/contest.js
  var DT2 = `"DTM-Mono", "DTM Mono", "WZ DTM Mono", monospace`;
  var PLACES = ["1st", "2nd", "3rd"];
  var CONTEST_CSS = `
.wz-gl-cbar { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin-bottom: 10px; }
.wz-gl-chead { border: 2px solid #fff; background: #000; padding: 8px 12px; margin-bottom: 10px; }
.wz-gl-ctitle { font: 18px ${DT2}; color: #ffd84a; margin-bottom: 4px; }
.wz-gl-crules { white-space: pre-wrap; margin: 4px 0 6px; line-height: 1.4; }
.wz-gl-cmeta { opacity: .85; }
.wz-gl-cmeta b { color: #fff; }
.wz-gl-csub { font: 13px ${DT2}; margin: 12px 0 6px; color: #ddd; }
.wz-gl-place { font: 12px/16px ${DT2}; color: #ffd84a; }
.wz-gl-place.p1 { color: #ffd84a; } .wz-gl-place.p2 { color: #d8d8d8; } .wz-gl-place.p3 { color: #e09a5a; }
.wz-gl-item.p1 { border: 2px solid #ffd84a; } .wz-gl-item.p2 { border: 2px solid #d8d8d8; } .wz-gl-item.p3 { border: 2px solid #e09a5a; }
.wz-gl-avg { font-size: 11px; opacity: .8; }
.wz-gl-scores { display: flex; gap: 2px; align-items: center; }
.wz-gl-scorebtn { background: #000; border: 1px solid #777; color: #ccc; width: 20px; height: 18px; padding: 0; font: 11px/16px ${DT2}; cursor: pointer; }
.wz-gl-scorebtn:hover { border-color: #fff; color: #fff; }
.wz-gl-scorebtn.half { width: 26px; font-size: 10px; opacity: .85; }
.wz-gl-scorebtn.on { background: #ffd84a; border-color: #ffd84a; color: #000; }
.wz-gl-judge { display: flex; flex-direction: column; align-items: center; gap: 3px; }
.wz-gl-judge .by { font-size: 10px; opacity: .7; max-width: 200px; text-align: center; }
.wz-gl-form { display: grid; grid-template-columns: max-content minmax(0, 1fr); gap: 6px 10px; align-items: center; max-width: 620px; margin: 6px 0 10px; }
.wz-gl-form label { margin: 0; font-weight: normal; opacity: .85; }
.wz-gl-panel textarea { color: #fff !important; background: #222 !important; border: 1px solid #666 !important; border-radius: 3px; font: 12px Arial, sans-serif; padding: 4px; min-height: 70px; resize: vertical; width: 100%; box-sizing: border-box; }
.wz-gl-panel input[type="datetime-local"], .wz-gl-panel input[type="number"] { color: #fff !important; background: #222 !important; border: 1px solid #666 !important; border-radius: 3px; font: 11px Arial, sans-serif; height: 22px; padding: 0 4px; color-scheme: dark; }
.wz-gl-cbox { border: 1px solid #444; background: #111; padding: 8px 10px; margin-bottom: 10px; }

/* roomier Contest tab (dev16 prototypes A/B/C) */
.wz-gl-cv { font-size: 14px; line-height: 1.45; }
.wz-gl-cv .wz-cm-btn { height: 28px; font-size: 13px; padding: 0 12px; }
.wz-gl-cnav { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; padding-bottom: 10px; border-bottom: 1px solid #333; position: relative; flex-wrap: wrap; }
.wz-gl-cnow { background: #17150c; border: 2px solid #ffd84a; color: #ffd84a; padding: 4px 14px; font: 15px ${DT2}; cursor: pointer; display: flex; flex-direction: column; align-items: flex-start; line-height: 1.25; }
.wz-gl-cnow small { font: 11px Arial, sans-serif; opacity: .85; }
.wz-gl-cnow.on { background: #ffd84a; color: #000; }
.wz-gl-carch { background: #000; border: 2px solid #666; color: #bbb; padding: 0 10px; height: 32px; font: 13px ${DT2}; cursor: pointer; max-width: 190px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.wz-gl-carch:hover { border-color: #fff; color: #fff; }
.wz-gl-carch.on { border-color: #fff; color: #000; background: #ddd; }
.wz-gl-cnav .lbl { opacity: .6; font-size: 12px; }
.wz-gl-cdropwrap { position: relative; }
.wz-gl-cdrop { position: absolute; right: 0; top: calc(100% + 4px); z-index: 30; background: #000; border: 2px solid #fff; min-width: 260px; max-height: 300px; overflow: auto; padding: 4px 0; box-shadow: 0 8px 24px rgba(0,0,0,.8); }
.wz-gl-cdrop button { display: flex; justify-content: space-between; gap: 12px; width: 100%; background: none; border: 0; color: #ddd; padding: 6px 12px; text-align: left; font: 13px ${DT2}; cursor: pointer; }
.wz-gl-cdrop button:hover, .wz-gl-cdrop button.on { background: #222; color: #ffd84a; }
.wz-gl-cdrop button small { font: 11px Arial, sans-serif; opacity: .6; }
.wz-gl-chero { border: 2px solid #fff; background: #000; padding: 14px 18px; margin-bottom: 14px; }
.wz-gl-chero .t { font: 28px ${DT2}; color: #ffd84a; margin-bottom: 6px; }
.wz-gl-chero .r { white-space: pre-wrap; font-size: 15px; margin-bottom: 10px; }
.wz-gl-chero .m { font-size: 14px; opacity: .9; }
.wz-gl-cact { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; margin-top: 10px; }
.wz-gl-big { height: 38px !important; padding: 0 20px !important; font: 16px ${DT2} !important; }
.wz-gl-pips { display: inline-flex; gap: 4px; align-items: center; }
.wz-gl-pips i { width: 12px; height: 12px; border: 2px solid #ffd84a; border-radius: 50%; display: inline-block; }
.wz-gl-pips i.on { background: #ffd84a; }
.wz-gl-chip { display: inline-block; border: 1px solid #ffd84a; color: #ffd84a; padding: 1px 8px; font: 12px ${DT2}; }
.wz-gl-csec { font: 16px ${DT2}; color: #fff; margin: 16px 0 8px; display: flex; align-items: center; gap: 10px; }
.wz-gl-csec .n { opacity: .6; font-size: 13px; }
.wz-gl-cv .wz-gl-note { font-size: 13px; }
.wz-gl-cv .wz-gl-grid { gap: 16px 14px; }
.wz-gl-cv .wz-gl-avg { font-size: 12px; }
.wz-gl-cv .wz-gl-place { font-size: 14px; }
/* paged layouts: the tab fills the panel */
.wz-gl-cvp { display: flex; flex-direction: column; flex: 1 1 auto; min-height: 0; }
.wz-gl-cvp > .wz-gl-cnav { flex: none; }
.wz-gl-cvbody { flex: 1 1 auto; min-height: 0; }
.wz-gl-cside { display: grid; grid-template-columns: 290px minmax(0, 1fr); grid-template-rows: minmax(0, 1fr); gap: 18px; }
.wz-gl-cside > .side { border: 2px solid #fff; background: #000; padding: 12px 14px; overflow: auto; min-height: 0; max-height: 100%; box-sizing: border-box; align-self: start; }
.wz-gl-cside > .side .t { font: 22px ${DT2}; color: #ffd84a; margin-bottom: 6px; }
.wz-gl-cside > .side .r { white-space: pre-wrap; margin-bottom: 10px; }
.wz-gl-cside > .side .wz-gl-big { width: 100%; margin-top: 8px; }
.wz-gl-cmain { display: flex; flex-direction: column; min-height: 0; min-width: 0; }
.wz-gl-cmain > .wz-gl-csec { flex: none; margin: 0 0 8px; }
.wz-gl-cmain > .wz-gl-pagearea { flex: 1 1 auto; }
.wz-gl-cmain > .wz-gl-foot { flex: none; }
.wz-gl-csort { display: inline-flex; gap: 4px; }
.wz-gl-cmine { margin-top: 12px; border-top: 1px solid #333; padding-top: 8px; display: flex; flex-direction: column; gap: 5px; }
.wz-gl-cmine div { display: flex; justify-content: space-between; gap: 8px; font-size: 13px; }
.wz-gl-podlist { margin-top: 10px; display: flex; flex-direction: column; gap: 6px; }
.wz-gl-podlist div { display: flex; gap: 8px; align-items: baseline; flex-wrap: wrap; }
`;
  var pad = (n) => String(n).padStart(2, "0");
  var toLocalInput = (ms) => {
    const d = new Date(ms);
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  };
  var fromLocalInput = (v) => {
    const t = new Date(v).getTime();
    return Number.isFinite(t) ? t : null;
  };
  var when = (ms) => new Date(ms).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
  function inTime(ms) {
    const m = Math.round((ms - Date.now()) / 6e4);
    if (m <= 0) return "now";
    if (m < 60) return `in ${m} min`;
    const hrs = Math.floor(m / 60);
    if (hrs < 48) return `in ${hrs} h${m % 60 ? ` ${m % 60} min` : ""}`;
    return `in ${Math.floor(hrs / 24)} days`;
  }
  var plural = (n) => `${n} entr${n === 1 ? "y" : "ies"}`;
  var daysAgo = (t) => Math.max(0, Math.floor((Date.now() - (t || Date.now())) / 864e5));
  function createContests(ctx) {
    const cs = { list: null, file: null, at: 0, loading: false, error: "", pick: null, sort: "rank", drop: false, pages: {} };
    const js = { id: null, data: null, at: 0, loading: false, error: "", top: null };
    const cf = { title: "", rules: "", closes: "", max: 3, busy: false, editFor: null };
    async function refresh(force) {
      if (cs.loading || !force && cs.at && Date.now() - cs.at < 3e4) return;
      cs.loading = true;
      try {
        const [api, file] = await Promise.all([getContests(), getContestsFile().catch(() => null)]);
        cs.list = api && api.contests || [];
        if (file) cs.file = file;
        cs.error = "";
        cs.at = Date.now();
      } catch (e) {
        cs.error = ctx.errText(e);
      } finally {
        cs.loading = false;
        ctx.changed();
      }
    }
    const shownList = () => cs.list;
    const shownFile = (id) => (cs.file || []).find((c) => c.id === id) || null;
    const active = () => (cs.list || []).find((c) => c.status !== "archived") || null;
    const shownActive = active;
    function slots() {
      const c = active();
      if (!c || c.status !== "open") return null;
      const mine2 = ctx.acct.contest && ctx.acct.contest.id === c.id ? ctx.acct.contest : null;
      const used = mine2 ? mine2.used : 0;
      return { contest: c, used, max: c.maxEntries, left: Math.max(0, c.maxEntries - used) };
    }
    function shownSlots(c) {
      const s = slots();
      return s && s.contest.id === c.id ? s : null;
    }
    function ownEntries(c) {
      return ctx.acct.posts.filter((p) => p.contest === c.id && ctx.draft.uploads[p.id]).map((p) => ({ ...ctx.draft.uploads[p.id], id: p.id, status: p.status, reason: p.reason, author: ctx.acct.account, postedAt: p.postedAt }));
    }
    function ranked(f) {
      const res = f.results || { order: [], scores: {} };
      const byId = new Map(f.entries.map((e) => [e.id, e]));
      const out = res.order.map((id) => byId.get(id)).filter(Boolean);
      f.entries.forEach((e) => {
        if (!res.order.includes(e.id)) out.push(e);
      });
      return { res, list: out };
    }
    function entryItem(e, { place, cls, below, style: style2 } = {}) {
      const isSet = e.kind === "set";
      const info = { author: e.author, days: daysAgo(e.approvedAt || e.postedAt), status: e.status || "approved", reason: e.reason };
      return h(
        "div",
        { class: `wz-gl-item${isSet ? " set" : ""}${cls ? " " + cls : ""}`, "data-key": e.id, style: style2 },
        isSet ? h("div", { class: "wz-gl-sethead" }, h("div", { class: "wz-gl-setname", text: e.title || "(no name)", title: e.title || "" })) : null,
        h("div", { class: "wz-gl-row" }, e.parts.map((p) => ctx.hoverable(h("div", { class: "wz-gl-zoom" }, tile(p, e.parts)), p, info))),
        place || below ? h("div", { class: "wz-gl-votes" }, place || null, below || null) : null
      );
    }
    const placeTag = (i) => h("span", { class: `wz-gl-place${i < 3 ? ` p${i + 1}` : ""}`, text: i < 3 ? PLACES[i] : `# ${i + 1}` });
    const avgTag = (sc) => h("span", { class: "wz-gl-avg", text: sc && sc.n ? `${sc.avg.toFixed(2)} (${sc.n} judge${sc.n === 1 ? "" : "s"})` : "not scored" });
    function nav2(cur, archived) {
      const pick = (id) => {
        cs.pick = id;
        cs.drop = false;
        ctx.render();
      };
      const recent = archived.slice(0, 3);
      const drop = cs.drop ? h("div", { class: "wz-gl-cdrop" }, archived.map((c) => h(
        "button",
        { type: "button", class: cs.pick === c.id ? "on" : "", onclick: () => pick(c.id) },
        h("span", { text: c.title }),
        h("small", { text: `ended ${new Date(c.closesAt).toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" })} \xB7 ${c.entries}` })
      ))) : null;
      if (cs.drop) setTimeout(() => document.addEventListener("click", function off(ev) {
        if (!ev.target.closest(".wz-gl-cdropwrap")) {
          cs.drop = false;
          ctx.render();
        }
        document.removeEventListener("click", off, true);
      }, true), 0);
      return h(
        "div",
        { class: "wz-gl-cnav" },
        cur ? h(
          "button",
          { type: "button", class: `wz-gl-cnow${cs.pick === cur.id ? " on" : ""}`, title: "The contest running now", onclick: () => pick(cur.id) },
          h("span", { text: `\u2605 ${cur.title}` }),
          h("small", { text: cur.status === "open" ? `Open \xB7 closes ${inTime(cur.closesAt)}` : "Judging" })
        ) : h("span", { class: "lbl", text: "No contest running right now." }),
        h("span", { class: "wz-gl-grow" }),
        archived.length ? h("span", { class: "lbl", text: "Past:" }) : null,
        recent.map((c) => h("button", { type: "button", class: `wz-gl-carch${cs.pick === c.id ? " on" : ""}`, text: c.title, title: `${c.title} (ended ${when(c.closesAt)})`, onclick: () => pick(c.id) })),
        archived.length ? h(
          "span",
          { class: "wz-gl-cdropwrap" },
          h("button", { type: "button", class: `wz-gl-carch${cs.drop || cs.pick && !recent.some((c) => c.id === cs.pick) && archived.some((c) => c.id === cs.pick) ? " on" : ""}`, text: `Archive \u25BE`, title: `All ${archived.length} past contests`, onclick: () => {
            cs.drop = !cs.drop;
            ctx.render();
          } }),
          drop
        ) : null,
        h("button", { type: "button", class: "wz-gl-refresh", title: "Load the latest", text: "\u21BB", onclick: () => {
          refresh(true);
          ctx.refreshMe(true);
        } })
      );
    }
    let pagers = [];
    const pageState = (key2) => cs.pages[key2] || (cs.pages[key2] = { page: 0 });
    function paged(items, key2, empty) {
      const g = pagedGrid(items, { state: pageState(key2), wheelPages: () => ctx.wheelPages(), onPage: ctx.hideHover, empty });
      pagers.push(g);
      return g;
    }
    function layout() {
      pagers.forEach((g) => g.layout());
    }
    function view() {
      pagers = [];
      const list2 = shownList();
      if (!list2) return h("p", { class: "wz-gl-note", text: cs.error ? `Couldn't load the contests: ${cs.error}` : "Loading the contests\u2026" });
      if (!list2.length) {
        return h(
          "div",
          { class: "wz-gl-cv" },
          h("p", { class: "wz-gl-note", text: "No contests yet." }),
          h("p", { class: "wz-gl-note", text: "Contests have a theme and a deadline. Enter your designs; the organizers judge them, and the results are kept here." })
        );
      }
      const cur = shownActive();
      const archived = list2.filter((c2) => c2.status === "archived").sort((a, b) => b.closesAt - a.closesAt);
      if (!cs.pick || !list2.some((c2) => c2.id === cs.pick)) cs.pick = cur ? cur.id : archived[0].id;
      const c = list2.find((x) => x.id === cs.pick);
      const body = c.status === "archived" ? archiveView(c) : runningView(c);
      return h("div", { class: "wz-gl-cv wz-gl-cvp" }, nav2(cur, archived), body);
    }
    function enterButton(c, s, big) {
      const label = !ctx.acct.account ? "Link your account to enter" : s && !s.left ? "No entries left" : "Enter cards";
      const b = button(label, () => ctx.startEntry(c.id), { primary: true, cls: big ? "wz-gl-big" : "", title: "Pick cards in Submit and upload them to this contest" });
      b.disabled = !ctx.acct.account || !s || !s.left;
      return b;
    }
    const pips = (s) => s ? h("span", { class: "wz-gl-pips", title: `${s.used} of ${s.max} entries used` }, Array.from({ length: s.max }, (_, i) => h("i", { class: i < s.used ? "on" : "" })), h("span", { text: ` ${s.used} of ${s.max} used` })) : null;
    const deadline = (c) => c.status === "open" ? ["Entries close ", h("b", { text: when(c.closesAt) }), ` (${inTime(c.closesAt)}). Up to ${c.maxEntries} per player; a set counts as one.`] : ["Entries closed ", h("b", { text: when(c.closesAt) }), ". The organizers are judging; results show here when they're done."];
    function ownItems(c) {
      const open = c.status === "open";
      return ownEntries(c).map((e) => {
        const tagText = e.status === "approved" ? "entered" : e.status === "pending" ? "awaiting approval" : "not approved";
        const tag = h("span", { class: `wz-gl-mine${e.status === "pending" ? " pending" : e.status === "rejected" || e.status === "removed" ? " rejected" : ""}`, text: tagText });
        const run2 = ctx.deleteMine;
        const canWithdraw = open && (e.status === "pending" || e.status === "approved");
        const del = canWithdraw ? removeButton({ rerender: ctx.render }, e, { label: "Withdraw", confirm: "Withdraw it?", title: "Take this entry back, to free its slot", run: run2 }) : e.status === "rejected" || e.status === "removed" ? removeButton({ rerender: ctx.render }, e, { label: "Delete", confirm: "Delete for good?", title: "Delete this entry: it wasn't approved", run: run2 }) : null;
        return entryItem(e, { below: [tag, del] });
      });
    }
    function othersOf(c) {
      const own = ownEntries(c);
      const f = shownFile(c.id);
      return (f ? f.entries : []).filter((e) => !own.some((o) => o.id === e.id));
    }
    const noneYet = (c) => h("p", { class: "wz-gl-note", text: c.entries ? "They'll show here in a few minutes." : "None yet. Be the first!" });
    const noVotes = h("p", { class: "wz-gl-note", text: "There's no voting on contest entries: the organizers judge them. They join the gallery once the results are out." });
    function mainPart({ heading, extra, items, key: key2, empty, note }) {
      const g = paged(items, key2, empty);
      return h(
        "div",
        { class: "wz-gl-cmain" },
        h("div", { class: "wz-gl-csec" }, heading, extra || null),
        g.area,
        h("div", { class: "wz-gl-foot" }, h("span", { class: "note", text: note || "" }), h("span", { class: "grow" }), g.pager)
      );
    }
    const sideInfo = (c, more) => h(
      "div",
      { class: "side" },
      h("div", { class: "t" }, c.title),
      c.rules ? h("div", { class: "r", text: c.rules }) : null,
      more
    );
    function runningView(c) {
      const s = shownSlots(c);
      const open = c.status === "open";
      const mine2 = ownItems(c);
      const others = othersOf(c).map((e) => entryItem(e));
      const items = mine2.concat(others);
      const main2 = mainPart({
        heading: "Entries",
        extra: h("span", { class: "n", text: `${c.entries}${mine2.length ? ` \xB7 ${mine2.length} yours` : ""}` }),
        items,
        key: `${c.id}:run`,
        empty: c.entries ? "* They'll show here in a few minutes." : "* None yet. Be the first!",
        note: "No voting: the organizers judge entries. They join the gallery with the results."
      });
      const side = sideInfo(c, [
        h("div", { class: "m" }, deadline(c)),
        open ? [h("div", { style: { marginTop: "10px" } }, h("span", { text: "Your entries: " }), pips(s)), enterButton(c, s, true)] : null,
        mine2.length ? h("div", { class: "wz-gl-cmine" }, h("b", { text: "Your entries" }), ownEntries(c).map((e) => h("div", {}, h("span", { text: e.title || "(no name)" }), h("span", { class: "dim", text: e.status === "approved" ? "entered" : e.status === "pending" ? "waiting" : "not approved" })))) : null
      ]);
      return h("div", { class: "wz-gl-cvbody wz-gl-cside" }, side, main2);
    }
    function archiveView(c) {
      const f = shownFile(c.id);
      const ended = `Ended ${when(c.closesAt)}`;
      if (!f) return h("div", { class: "wz-gl-chero" }, h("div", { class: "t", text: c.title }), h("div", { class: "m", text: `${ended}. Loading the results\u2026` }));
      if (!f.entries.length) return h("div", { class: "wz-gl-chero" }, h("div", { class: "t", text: c.title }), h("div", { class: "m", text: `${ended} \xB7 no entries.` }));
      const { res, list: rank } = ranked(f);
      const how = res.manualTop ? "The organizers picked the top places; the rest are by average score (1 to 5)." : "Places are by average score (1 to 5).";
      const sortBtns = h(
        "span",
        { class: "wz-gl-csort" },
        button("Ranking", () => {
          cs.sort = "rank";
          pageState(`${c.id}:rank`).page = 0;
          ctx.render();
        }, { primary: cs.sort !== "new" }),
        button("Newest", () => {
          cs.sort = "new";
          pageState(`${c.id}:new`).page = 0;
          ctx.render();
        }, { primary: cs.sort === "new" })
      );
      const card = (e) => {
        const i = rank.indexOf(e);
        return entryItem(e, { place: placeTag(i), below: avgTag(res.scores[e.id]), cls: i < 3 && cs.sort !== "new" ? `p${i + 1}` : "" });
      };
      const pageList = cs.sort === "new" ? rank.slice().sort((a, b) => (b.postedAt || 0) - (a.postedAt || 0)) : rank;
      const main2 = mainPart({
        heading: "Entries",
        extra: [h("span", { class: "n", text: String(f.entries.length) }), h("span", { class: "wz-gl-grow" }), sortBtns],
        items: pageList.map(card),
        key: `${c.id}:${cs.sort}`,
        empty: "* No entries.",
        note: how
      });
      const side = sideInfo(c, [
        h("div", { class: "m", text: `${ended} \xB7 ${plural(f.entries.length)}.` }),
        h("div", { class: "wz-gl-podlist" }, rank.slice(0, 3).map((e, i) => h("div", {}, placeTag(i), h("b", { text: e.title || "(no name)" }), h("span", { class: "dim", text: `by ${e.author} \xB7 ${(res.scores[e.id] || {}).avg != null ? res.scores[e.id].avg.toFixed(2) : "\u2013"}` }))))
      ]);
      return h("div", { class: "wz-gl-cvbody wz-gl-cside" }, side, main2);
    }
    const judgeContestId = () => {
      const who = ctx.who();
      if (who && who.role === "judge") return who.contest || active() && active().id;
      const c = active();
      return c ? c.id : null;
    };
    async function loadJudging(force) {
      const id = judgeContestId();
      if (!id || !ctx.reviewerKey()) {
        js.data = null;
        return;
      }
      if (js.loading || !force && js.id === id && js.at && Date.now() - js.at < 3e4) return;
      js.loading = true;
      try {
        const d = await reviewContest(ctx.reviewerKey(), id);
        d.entries = (d.entries || []).filter((e) => e && /^[0-9a-z]{3,8}$/.test(e.id)).map(withArt);
        js.data = d;
        js.id = id;
        js.top = (js.data.contest.top3 || []).slice();
        js.error = "";
        js.at = Date.now();
      } catch (e) {
        if (e.code === "not_admin" || e.code === "key_expired") return ctx.keyRejected(e.code);
        js.error = ctx.errText(e);
      } finally {
        js.loading = false;
        ctx.changed();
      }
    }
    const unscored = () => js.data ? js.data.entries.filter((e) => !js.data.myScores[e.id]).length : 0;
    async function score(e, n) {
      const mine2 = js.data.myScores[e.id] || 0;
      const value = mine2 === n ? 0 : n;
      try {
        await reviewScore(ctx.reviewerKey(), js.id, e.id, value);
        if (value) js.data.myScores[e.id] = value;
        else delete js.data.myScores[e.id];
        ctx.changed();
      } catch (err) {
        ctx.say(`Couldn't save the score: ${ctx.errText(err)}`);
      }
      ctx.render();
    }
    async function saveTop(list2) {
      try {
        await manageContest(ctx.reviewerKey(), { action: "top3", id: js.id, posts: list2 });
        js.top = list2.slice();
        js.data.contest.top3 = list2.slice();
        ctx.say(list2.length ? "Top places saved." : "Top places cleared: places come from the scores.");
      } catch (err) {
        ctx.say(`Couldn't save the top places: ${ctx.errText(err)}`);
      }
      ctx.render();
    }
    const SCORES = [1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5];
    const SCORE_NAMES = { 1: "Extremely poor", 1.5: "Very poor", 2: "Poor", 2.5: "Neutral", 3: "OK for the game", 3.5: "Decent", 4: "Good", 4.5: "Very good", 5: "Extremely good" };
    function judgingView() {
      const id = judgeContestId();
      if (!id) return h("p", { class: "wz-gl-note", text: "No contest is running." });
      if (js.error) return h("div", { class: "wz-gl-issues", text: js.error });
      if (!js.data || js.id !== id) {
        loadJudging(true);
        return h("p", { class: "wz-gl-note", text: "Loading the entries\u2026" });
      }
      const d = js.data, c = d.contest;
      const owner = ctx.who() && ctx.who().role === "owner";
      const scores = d.scores;
      const n = d.entries.length;
      const done = n - unscored();
      const headBar = h(
        "div",
        { class: "wz-gl-bar" },
        h("b", { text: `Judging: ${c.title}` }),
        h("span", { class: "dim", text: c.status === "open" ? ` \xB7 entries close ${when(c.closesAt)}` : " \xB7 entries closed" }),
        h("span", { class: "wz-gl-grow" }),
        h("span", { text: `You've scored ${done} of ${n}` }),
        button("\u21BB Refresh", () => loadJudging(true))
      );
      const notes = [h("p", { class: "wz-gl-note", text: "Score each entry 1 (extremely poor) to 5 (extremely good), in half points: 2.5 is neutral, 3 means it would be OK in the game. Click your score again to take it back. Other judges' scores stay hidden." })];
      if (owner && scores) notes.push(h("p", { class: "wz-gl-note", text: "The deadline has passed, so you see everyone's scores. Places go by average score, unless you pick the top 3 below. Publish the results in Contests." }));
      let topBar = null;
      if (owner && scores) {
        const changedTop = JSON.stringify(js.top) !== JSON.stringify(c.top3 || []);
        topBar = h(
          "div",
          { class: "wz-gl-bar" },
          h("span", { text: js.top.length ? `Top places by hand: ${js.top.map((pid, i) => `${PLACES[i]} #${pid}`).join(", ")}` : "Top places: by score" }),
          button("Save top places", () => saveTop(js.top.filter(Boolean)), { primary: changedTop }),
          js.top.length ? button("Use scores instead", () => saveTop([])) : null
        );
      }
      const extra = (e) => {
        const parts = [];
        if (scores) {
          const s = scores[e.id];
          parts.push(h("span", { class: "wz-gl-avg", text: s ? `avg ${s.avg.toFixed(2)} \xB7 ${s.n} judge${s.n === 1 ? "" : "s"}` : "no scores yet" }));
          if (s && s.by) parts.push(h("span", { class: "by", text: s.by.map((b) => `${b.name} ${b.score}`).join(", ") }));
          if (owner) {
            const at2 = js.top.indexOf(e.id);
            parts.push(h("select", { title: "Place it by hand", onchange: (ev) => {
              const want = Number(ev.target.value);
              js.top = js.top.filter((x) => x !== e.id);
              if (want) {
                js.top.splice(want - 1, 0, e.id);
                js.top = js.top.slice(0, 3);
              }
              ctx.render();
            } }, h("option", { value: "0", text: "place: by score", selected: at2 < 0 }), PLACES.map((p, i) => h("option", { value: String(i + 1), text: p, selected: at2 === i }))));
          }
        }
        return parts;
      };
      if (!n) return h("div", {}, headBar, notes, h("p", { class: "wz-gl-note", text: "No approved entries yet. Approve them in Uploads." }));
      const sorted = scores ? d.entries.slice().sort((a, b) => ((scores[b.id] || {}).avg || 0) - ((scores[a.id] || {}).avg || 0)) : d.entries;
      const items = sorted.map((e) => {
        const mine2 = d.myScores[e.id] || 0;
        const btns = h(
          "div",
          { class: "wz-gl-scores", title: "Your score" },
          SCORES.map((k) => h("button", { type: "button", class: `wz-gl-scorebtn${mine2 === k ? " on" : ""}${k % 1 ? " half" : ""}`, text: String(k), title: `${k}: ${SCORE_NAMES[k]}`, onclick: () => score(e, k) }))
        );
        return entryItem({ ...e, status: "approved" }, { below: h("div", { class: "wz-gl-judge" }, btns, extra(e)) });
      });
      return h("div", {}, headBar, notes, topBar, h("div", { class: "wz-gl-grid" }, items));
    }
    async function run(body, ok) {
      cf.busy = true;
      ctx.render();
      try {
        const r = await manageContest(ctx.reviewerKey(), body);
        ctx.say(ok(r));
        js.at = 0;
        await refresh(true);
      } catch (e) {
        ctx.say(ctx.errText(e));
      }
      cf.busy = false;
      ctx.render();
    }
    function form(c) {
      if (c && cf.editFor !== c.id) Object.assign(cf, { editFor: c.id, title: c.title, rules: c.rules || "", closes: toLocalInput(c.closesAt), max: c.maxEntries });
      if (!c && cf.editFor) Object.assign(cf, { editFor: null, title: "", rules: "", closes: "", max: 3 });
      const input = (key2, props) => h("input", { ...props, value: String(cf[key2]), oninput: (e) => {
        cf[key2] = e.target.value;
      } });
      return h(
        "div",
        { class: "wz-gl-form" },
        h("label", { text: "Title" }),
        input("title", { type: "text", maxLength: 60, placeholder: "e.g. Heart of the Underground" }),
        h("label", { text: "Theme and rules" }),
        h("textarea", { maxLength: 1500, placeholder: "What to make, and any rules", text: cf.rules, oninput: (e) => {
          cf.rules = e.target.value;
        } }),
        h("label", { text: "Deadline" }),
        input("closes", { type: "datetime-local" }),
        h("label", { text: "Entries per player" }),
        input("max", { type: "number", min: 1, max: 10, step: 1, style: { width: "60px" } })
      );
    }
    const fields = () => {
      const closesAt = fromLocalInput(cf.closes);
      return { title: cf.title.trim(), rules: cf.rules.trim(), closesAt, maxEntries: Math.round(Number(cf.max)) };
    };
    function manageView() {
      if (!cs.list) return h("p", { class: "wz-gl-note", text: "Loading the contests\u2026" });
      const cur = active();
      const out = [];
      if (cur) {
        const save = button(cf.busy ? "Saving\u2026" : "Save changes", () => {
          const f = fields();
          if (!f.title || !f.closesAt) return ctx.say("Fill in a title and a deadline.");
          run({ action: "edit", id: cur.id, ...f }, () => "Contest updated.");
        }, { primary: true });
        save.disabled = cf.busy;
        const publish = removeButton({ rerender: ctx.render }, cur, { label: "Publish results", confirm: "Publish? This is final.", title: "Archive the contest: places are frozen, entries join the gallery, judge keys stop working", run: () => run({ action: "archive", id: cur.id }, () => `Results of "${cur.title}" published.`) });
        publish.disabled = cur.status === "open";
        if (cur.status === "open") publish.title = "Available once the deadline has passed";
        out.push(h(
          "div",
          { class: "wz-gl-cbox" },
          h("div", { class: "wz-gl-bar" }, h("b", { text: `Running: ${cur.title}` }), h("span", { class: "dim", text: ` \xB7 ${cur.status === "open" ? `entries close ${when(cur.closesAt)} (${inTime(cur.closesAt)})` : "judging"} \xB7 ${cur.entries} approved entr${cur.entries === 1 ? "y" : "ies"}` })),
          form(cur),
          h(
            "div",
            { class: "wz-gl-bar" },
            save,
            publish,
            h("span", { class: "wz-gl-grow" }),
            removeButton({ rerender: ctx.render }, cur, { label: "Delete contest", confirm: "Delete it and its entries?", title: "For mistakes and tests: removes the contest and everything entered in it", run: () => run({ action: "delete", id: cur.id }, () => "Contest deleted.") })
          ),
          h("p", { class: "wz-gl-note", text: "Judge keys (in Reviewers) work for this contest until you publish the results. Score entries in Judging." })
        ));
      } else {
        const start = button(cf.busy ? "Starting\u2026" : "Start contest", () => {
          const f = fields();
          if (!f.title || !f.closesAt) return ctx.say("Fill in a title and a deadline.");
          if (f.closesAt <= Date.now()) return ctx.say("The deadline must be in the future.");
          run({ action: "create", ...f }, (r) => `Started "${r.contest.title}".`);
        }, { primary: true });
        start.disabled = cf.busy;
        out.push(h("div", { class: "wz-gl-cbox" }, h("b", { text: "Start a contest" }), form(null), h("div", { class: "wz-gl-bar" }, start)));
      }
      const past = cs.list.filter((c) => c.status === "archived");
      if (past.length) {
        out.push(h("div", { class: "wz-gl-csub", text: "Past contests" }), h("div", { class: "wz-gl-revlog" }, past.map((c) => h(
          "div",
          { class: "wz-gl-bar" },
          h("b", { text: c.title }),
          h("span", { class: "dim", text: `ended ${when(c.closesAt)} \xB7 ${c.entries} entr${c.entries === 1 ? "y" : "ies"}` }),
          h("span", { class: "wz-gl-grow" }),
          removeButton({ rerender: ctx.render }, c, { label: "Delete", confirm: "Delete it and its entries?", title: "Remove this contest from the archive, with its entries", run: () => run({ action: "delete", id: c.id }, () => "Contest deleted.") })
        ))));
      }
      return h("div", {}, out);
    }
    return { state: cs, refresh, active, shownActive, slots, view, layout, judgingView, manageView, loadJudging, unscored, judgeContestId };
  }

  // ../../home/claude/wizascript/packages/card-maker/gallery/keybox.js
  var REVIEW_KEY = "wizascript.cardMaker.galleryReview";
  var REVIEW_WHO = "wizascript.cardMaker.galleryReviewWho";
  var ROLE_NAMES = { owner: "owner", reviewer: "reviewer", judge: "judge" };
  var reviewerKey = () => {
    try {
      return String(GM_getValue(REVIEW_KEY, "") || "");
    } catch (e) {
      return "";
    }
  };
  var reviewerWho = () => {
    try {
      return JSON.parse(GM_getValue(REVIEW_WHO, "null"));
    } catch (e) {
      return null;
    }
  };
  var keyLabel = () => {
    const who = reviewerKey() && reviewerWho();
    return who ? `Key: ${who.name} (${ROLE_NAMES[who.role] || "reviewer"})` : "Redeem Key";
  };
  setGalleryKeyBridge({ get: () => reviewerKey(), put: (k) => redeemKey(k) });
  var listeners3 = [];
  var onKeyChange = (fn) => {
    listeners3.push(fn);
  };
  var changed2 = () => listeners3.slice().forEach((f) => {
    try {
      f();
    } catch (e) {
    }
  });
  function forgetKey() {
    if (!reviewerKey()) return false;
    GM_deleteValue(REVIEW_KEY);
    GM_deleteValue(REVIEW_WHO);
    changed2();
    return true;
  }
  async function redeemKey(raw) {
    const k = typeof raw === "string" ? raw.trim() : "";
    if (!k) throw new Error("Enter the key you were given.");
    let me;
    try {
      me = await reviewWhoami(k);
    } catch (e) {
      throw new Error(e && e.code === "not_admin" ? "That key isn't valid." : e && e.code === "key_expired" ? "That key has expired." : e && e.code === "rate_limited" ? "Too many wrong keys. Try again in an hour." : e && e.message || "Couldn't check the key.");
    }
    GM_setValue(REVIEW_KEY, k);
    GM_setValue(REVIEW_WHO, JSON.stringify({ name: me.name, role: me.role }));
    changed2();
    return me;
  }
  function recheckKey(onGone) {
    const k = reviewerKey();
    if (!k) return;
    reviewWhoami(k).then((me) => {
      const who = JSON.stringify({ name: me.name, role: me.role });
      if (GM_getValue(REVIEW_WHO, "") === who) return;
      GM_setValue(REVIEW_WHO, who);
      changed2();
    }, (e) => {
      if (e && (e.code === "key_expired" || e.code === "not_admin") && forgetKey()) {
        onGone(e.code === "key_expired" ? "Your gallery key has expired, so it was removed." : "Your gallery key was revoked, so it was removed.");
      }
    });
  }
  function keyBox({ reviewWhere = "in the title bar" } = {}) {
    const wrap = h("div", { class: "wz-key-box" });
    const status = h("p", { class: "wz-key-status" });
    const show = (text, ok) => {
      status.textContent = text;
      status.style.color = ok ? "#7f7" : "#f77";
    };
    function draw2() {
      wrap.replaceChildren();
      const who = reviewerKey() && reviewerWho();
      const input = h("input", { type: "password", placeholder: "Key", autocomplete: "off", spellcheck: false });
      let busy = false;
      const submit = async () => {
        if (busy) return;
        busy = true;
        go2.disabled = true;
        show("Checking\u2026", true);
        try {
          if (isDeviceCode(input.value)) throw new Error("That's a device code: use the \u{1F4F1} button next to this one.");
          const me = await redeemKey(input.value);
          draw2();
          show(me.role === "judge" ? `Redeemed. You're judging as ${me.name}: press Review ${reviewWhere}.` : `Redeemed. You're reviewing as ${me.name}.`, true);
        } catch (e) {
          show(e.message, false);
        }
        busy = false;
        go2.disabled = false;
      };
      const go2 = button("Redeem", submit, { primary: true });
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          submit();
        }
      });
      if (who) {
        wrap.append(
          h("p", {}, "Active key: ", h("b", { text: who.name }), ` (${ROLE_NAMES[who.role] || "reviewer"}).`),
          h("p", { class: "dim", text: `Review is ${reviewWhere}.` }),
          h("p", {}, button("Remove key", () => {
            forgetKey();
            draw2();
            show("Key removed.", true);
          }, { cls: "wz-key-danger" }))
        );
      } else {
        wrap.append(h("p", { text: "Enter a key you were given to review gallery uploads or judge a contest." }));
      }
      wrap.append(h("div", { class: "wz-key-row" }, input, go2), status);
      if (!who) setTimeout(() => input.focus(), 50);
    }
    draw2();
    return wrap;
  }
  var DEVICE_TITLE = "Link a Mobile Account";
  var fmtLeft = (ms) => {
    const s = Math.max(0, Math.ceil(ms / 1e3));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  };
  function deviceBox({ notLinked = "Link your account first (Link my account), then make the code here." } = {}) {
    const wrap = h("div", { class: "wz-key-box wz-dev-box" });
    let timer = null;
    const stop = () => {
      clearInterval(timer);
      timer = null;
    };
    const back = () => button("Back", () => {
      stop();
      choose();
    });
    let carry = true;
    function choose() {
      const acct = linkedAccount();
      const who = reviewerKey() && reviewerWho();
      const box = who ? h(
        "label",
        { class: "wz-dev-carry" },
        h("input", { type: "checkbox", checked: carry, onchange: (e) => {
          carry = e.target.checked;
        } }),
        ` Bring my gallery key (${who.name}, ${ROLE_NAMES[who.role] || "reviewer"}) too`
      ) : null;
      wrap.replaceChildren(
        h("p", { text: "Use the Card Gallery on your phone or another computer with the same Undercards account." }),
        h(
          "div",
          { class: "wz-dev-choices" },
          button("Generate a code", generate, { primary: true, title: "On a device where your account is linked" }),
          button("Redeem a code", redeem, { title: "On the new device" })
        ),
        box,
        h("p", { class: "dim", text: acct ? `This device is linked as ${acct}.` : "This device isn't linked yet." })
      );
    }
    async function generate() {
      stop();
      if (!linkedAccount()) {
        wrap.replaceChildren(h("p", { class: "wz-key-status", style: "color:#f77", text: `This device isn't linked. ${notLinked}` }), h("p", {}, back()));
        return;
      }
      wrap.replaceChildren(h("p", { text: "Making a code\u2026" }));
      let r;
      try {
        r = await linkShare(carry);
      } catch (e) {
        wrap.replaceChildren(h("p", { class: "wz-key-status", style: "color:#f77", text: e && e.message || "Couldn't reach the Wizascript server." }), h("p", {}, back()));
        return;
      }
      if (!wrap.isConnected) return;
      const code = h("div", { class: "wz-dev-code", text: r.code, title: "Select to copy" });
      const left = h("span", { class: "dim" });
      const tick = () => {
        if (!wrap.isConnected) return stop();
        const ms = r.expiresAt - Date.now();
        if (ms <= 0) {
          stop();
          left.textContent = "Expired. Make a new one.";
          code.style.opacity = ".35";
          return;
        }
        left.textContent = `Expires in ${fmtLeft(ms)}. Works once.`;
      };
      timer = setInterval(tick, 1e3);
      tick();
      wrap.replaceChildren(
        h("p", { text: `A code for ${linkedAccount() || r.account}:` }),
        code,
        h("p", {}, left),
        r.carries ? h("p", { text: `It also brings your gallery key (${r.carries.name}, ${ROLE_NAMES[r.carries.role] || r.carries.role}). Keep the code to yourself.` }) : null,
        r.keyDropped ? h("p", { class: "wz-key-status", style: "color:#f77", text: "Your gallery key isn't valid anymore, so the code doesn't bring it." }) : null,
        h("p", { class: "dim", text: "On the other device, open the Card Gallery (the website, or Card Maker in Wizascript), press \u{1F4F1}, then Redeem a code." }),
        h("div", { class: "wz-key-row" }, back(), button("New code", generate))
      );
    }
    function redeem() {
      stop();
      const acct = linkedAccount();
      const input = h("input", { type: "text", placeholder: "WZL-XXXX-XXXX", autocomplete: "off", spellcheck: false, class: "wz-dev-input" });
      const status = h("p", { class: "wz-key-status" });
      const show = (text, ok) => {
        status.textContent = text;
        status.style.color = ok ? "#7f7" : "#f77";
      };
      let busy = false;
      const submit = async () => {
        if (busy) return;
        if (!isDeviceCode(input.value)) {
          show("Codes look like WZL-XXXX-XXXX.", false);
          return;
        }
        busy = true;
        go2.disabled = true;
        show("Checking\u2026", true);
        try {
          const r = await redeemDeviceCode(input.value);
          input.value = "";
          show(`Linked as ${r.account}.${r.key ? ` Your gallery key came too (${r.key.name}, ${ROLE_NAMES[r.key.role] || r.key.role}).` : ""}`, true);
        } catch (e) {
          show(e.message, false);
        }
        busy = false;
        go2.disabled = false;
      };
      const go2 = button("Redeem", submit, { primary: true });
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          submit();
        }
      });
      wrap.replaceChildren(
        h("p", { text: "Enter the code from a device where your account is linked (\u{1F4F1} \u2192 Generate a code there)." }),
        ...acct ? [h("p", { class: "dim", text: `This device is linked as ${acct}; a code switches it to the code's account.` })] : [],
        h("div", { class: "wz-key-row" }, input, go2),
        status,
        h("p", {}, back())
      );
      setTimeout(() => input.focus(), 50);
    }
    choose();
    return wrap;
  }
  function deviceButton(onClick) {
    return h("button", { type: "button", class: "wz-key-btn wz-dev-btn", title: DEVICE_TITLE, "aria-label": DEVICE_TITLE, onclick: onClick }, h("span", { text: "\u{1F4F1}" }));
  }
  function keyButton(onClick) {
    const b = h("button", { type: "button", class: "wz-key-btn", "aria-label": "Redeem Key", onclick: onClick }, h("span", { text: "\u26BF" }));
    const sync = () => {
      const who = reviewerKey() && reviewerWho();
      b.title = keyLabel();
      b.classList.toggle("on", !!who);
    };
    onKeyChange(sync);
    sync();
    return b;
  }
  var KEYBOX_CSS = `
/* \u26BF and \u{1F4F1} are part of the gallery's top row (panel.js, tools): they take their own room, so they never cover anything */
.wz-gl-tools { display: inline-flex; gap: 6px; flex: none; margin-left: 6px; }
.wz-key-btn { width: 26px; height: 26px; border-radius: 13px; padding: 0; background: #000; color: #bbb; border: 1px solid #666; font-size: 15px; line-height: 24px; text-align: center; cursor: pointer; }
.wz-key-btn:hover, .wz-key-btn:focus-visible { color: #fff; border-color: #fff; }
.wz-key-btn.on { color: #ffd84a; border-color: #ffd84a; }
.wz-key-back { position: absolute; inset: 0; z-index: 40; background: rgba(0,0,0,.7); display: flex; align-items: center; justify-content: center; padding: 16px; }
.wz-key-dialog { width: min(440px, 100%); background: #0d0d0d; border: 2px solid #fff; border-radius: 4px; box-shadow: 0 6px 24px rgba(0,0,0,.8); font-size: 14px; color: #fff; }
.wz-key-dhead { padding: 10px 14px; border-bottom: 1px solid #444; font-size: 18px; }
.wz-key-dialog > .wz-key-box { padding: 12px 14px; }
.wz-key-dfoot { display: flex; justify-content: flex-end; padding: 8px 14px; border-top: 1px solid #444; }
.wz-key-box p { margin: 0 0 10px; }
.wz-key-box .dim { color: #aaa; font-size: 13px; }
.wz-key-row { display: flex; gap: 6px; }
.wz-key-row input { flex: 1; min-width: 0; height: 28px; background: #222; color: #fff; border: 1px solid #666; border-radius: 3px; padding: 0 8px; font: 14px Arial, sans-serif; }
.wz-key-row input:focus { border-color: #8ea6e8; outline: none; }
.wz-key-box .wz-cm-btn, .wz-key-dfoot .wz-cm-btn { height: 28px; padding: 0 14px; }
.wz-key-status { min-height: 1.2em; margin-top: 8px !important; }
.wz-cm-btn.wz-key-danger { background: #6b2f2f; border-color: #bf6f6f; }
.wz-key-btn.wz-dev-btn { font-size: 13px; }
.wz-dev-choices { display: flex; gap: 8px; margin: 0 0 10px; }
.wz-key-box .wz-dev-choices .wz-cm-btn { flex: 1; height: 40px; font-size: 15px; }
.wz-dev-code { font: 24px "DTM-Mono", "DTM Mono", monospace; letter-spacing: 2px; text-align: center; padding: 8px; margin: 0 0 8px; background: #000; border: 1px solid #666; user-select: all; }
.wz-key-row input.wz-dev-input { text-transform: uppercase; }
.wz-dev-carry { display: block; margin: 0 0 10px; font-size: 13px; cursor: pointer; }
`;

  // ../../home/claude/wizascript/packages/card-maker/gallery/play.js
  var PLAY_CSS = `
.wz-gl-play { border: 1px solid #41fcff66; padding: 6px 10px; margin-top: 8px; font-size: 13px; }
.wz-gl-play table { border-collapse: collapse; margin-top: 4px; }
.wz-gl-play td, .wz-gl-play th { padding: 2px 14px 2px 0; text-align: left; font-weight: normal; }
.wz-gl-play th { color: #aaa; font-size: 12px; }
.wz-gl-play select { background: #000; color: #fff; border: 1px solid #777; }
.wz-gl-play .ok { color: #9cff9c; } .wz-gl-play .no { color: #ff9c9c; }
`;
  var MARKS = [["add", "Players can put it in decks"], ["random", "Random effects can make it"], ["queue", "Allowed in the queue"]];
  var SOULS2 = ["DETERMINATION", "BRAVERY", "JUSTICE", "KINDNESS", "PATIENCE", "INTEGRITY", "PERSEVERANCE"];
  var DECK = "wizascript.tryDeck";
  var HERE = /(^|\.)undercards\.net$/.test(location.hostname);
  var startMarks = (p) => ({ add: !/(^|_)(TOKEN|SOUL)$/.test(p.rarity || ""), random: !/(^|_)(TOKEN|SOUL|LEGENDARY|DETERMINATION)$/.test(p.rarity || "") && p.type !== "Artifact" && p.type !== "Enchantment", queue: false });
  function createPlay(ctx) {
    const marks = {}, busy = {}, loaded = {};
    let deck = "KINDNESS";
    try {
      deck = localStorage.getItem(DECK) || deck;
    } catch (e) {
    }
    window.addEventListener("storage", (e) => {
      if (e.key === "wizascript.tryResults") ctx.render();
    });
    const has = (post) => !!(post && post.blocks);
    const idsOf = (post) => typeof post.blocks === "string" ? post.parts.map((p) => p.dc && p.dc.id || null) : post.blocks.cards;
    const keyOf = (post) => typeof post.blocks === "string" ? post.blocks : post.id;
    const marksOf2 = (post) => {
      if (!marks[keyOf(post)]) {
        const r = tryResults()[keyOf(post)];
        if (typeof post.blocks !== "string" && !(r && r.ok)) return post.parts.map(() => ({}));
        marks[keyOf(post)] = post.parts.map((p, i) => !idsOf(post)[i] ? null : typeof post.blocks === "string" ? { add: !!p.dc.add, random: !!p.dc.random, queue: !!p.dc.queue } : startMarks(p));
      }
      return marks[keyOf(post)];
    };
    async function tryIt(post) {
      const tab = window.open("about:blank", "_blank");
      try {
        const blocks = typeof post.blocks === "string" ? loaded[post.blocks] || (loaded[post.blocks] = await postBlocks(post.blocks)) : post.blocks;
        await putTry(ctx.page(), keyOf(post), postPack(post, blocks));
        const url = `${location.origin}/Spectate?wzBoss=gallerytest&mode=normal&wzDeck=${encodeURIComponent(deck)}&wzTry=1`;
        if (tab) tab.location.href = url;
        else window.open(url, "_blank");
      } catch (e) {
        if (tab) tab.close();
        ctx.say(`Couldn't open the test: ${ctx.errText(e)}`);
      }
    }
    async function save(post) {
      busy[post.id] = true;
      ctx.render();
      try {
        const r = await reviewPlay(ctx.key(), post.id, marksOf2(post));
        post.parts.forEach((p, i) => {
          if (p.dc) p.dc = r.play[i];
        });
        delete marks[keyOf(post)];
        ctx.say(`Saved what "${post.title}" may be used for.`);
        ctx.changed(post);
      } catch (e) {
        ctx.say(`Couldn't save that: ${ctx.errText(e)}`);
      }
      delete busy[post.id];
      ctx.render();
    }
    function row(post) {
      if (!has(post)) return null;
      const live = typeof post.blocks === "string", ids = idsOf(post), res = tryResults()[keyOf(post)], ok = !!(res && res.ok), now = marksOf2(post);
      const more = live ? [] : post.blocks.entities.filter((e) => !ids.includes(e.contentId)).map((e) => `${(e.definition || {}).name || "?"}${(e.definition || {}).wzSoul ? " (soul)" : ""}`);
      const can = ctx.isOwner() && (ok || live);
      const changed4 = live && post.parts.some((p, i) => p.dc && p.dc.id && MARKS.some(([k]) => !!p.dc[k] !== !!now[i][k]));
      return h(
        "div",
        { class: "wz-gl-play" },
        h(
          "div",
          { class: "wz-gl-bar" },
          h("b", { text: "Has block code" }),
          more.length ? h("span", { class: "dim", text: `Also comes with: ${more.join(", ")}` }) : null,
          h("span", { class: "wz-gl-grow" }),
          HERE ? [
            "Your deck",
            h("select", { title: "One of your saved Undercards decks", onchange: (e) => {
              deck = e.target.value;
              try {
                localStorage.setItem(DECK, deck);
              } catch (x) {
              }
            } }, SOULS2.map((s) => h("option", { value: s, selected: s === deck, text: s[0] + s.slice(1).toLowerCase() }))),
            button("\u25B6 Try it", () => tryIt(post), { title: "Play it against a CPU in a new tab. Nothing is added to your own cards." })
          ] : null
        ),
        res ? h("div", { class: ok ? "ok" : "no", text: ok ? `\u2713 The engine takes it (tried ${new Date(res.at).toLocaleString()}).` : `\u2717 The engine doesn't take it: ${res.why || "unknown problem"}` }) : h("div", { class: "dim", text: !HERE ? "Try it on Undercards (Card Maker \u2192 Review) before letting players use it." : live ? "Not tried in this browser yet." : ctx.isOwner() ? "Try it first. Then you can say what it may be used for. Approved without that, nobody can play it yet." : "The owner decides what it may be used for." }),
        ctx.isOwner() ? h(
          "table",
          {},
          h("tr", {}, h("th", { text: "Card" }), MARKS.map(([, t]) => h("th", { text: t }))),
          post.parts.map((p, i) => !ids[i] ? null : h("tr", {}, h("td", { text: p.name }), MARKS.map(([k, t]) => h("td", {}, h("input", { type: "checkbox", "aria-label": `${p.name}: ${t}`, disabled: !can || !!busy[post.id], checked: !!(now[i] || {})[k], onchange: (e) => {
            now[i][k] = e.target.checked;
            ctx.render();
          } })))))
        ) : null,
        changed4 ? button(busy[post.id] ? "Saving\u2026" : "Save", () => save(post), { primary: true }) : null
      );
    }
    const chosen = (post) => {
      if (!has(post) || !ctx.isOwner()) return null;
      const r = tryResults()[keyOf(post)];
      return r && r.ok ? marksOf2(post) : null;
    };
    return { row, chosen };
  }

  // ../../home/claude/wizascript/packages/card-maker/gallery/boss-pool.js
  var BOSS_POOL_CSS = `
.wz-gl-boss-bar { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; margin: 4px 0 8px; }
.wz-gl-boss-bar input[type=text] { width: 180px; }
.wz-gl-boss-row { display: flex; gap: 8px; align-items: flex-start; border: 1px solid #333; background: #111; padding: 4px 6px; margin-bottom: 3px; }
.wz-gl-boss-row.on { border-color: #b8860b; background: #1d1806; }
.wz-gl-boss-row.off { opacity: .55; }
.wz-gl-boss-row img { width: 36px; height: 36px; object-fit: cover; flex: none; image-rendering: pixelated; }
.wz-gl-boss-row .t { flex: 1; min-width: 0; }
.wz-gl-boss-row .d { color: #aaa; font-size: 11px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.wz-gl-boss-row input[type=checkbox] { margin-top: 10px; }
.wz-gl-boss-row .m { flex: none; display: flex; gap: 8px; font-size: 11px; color: #ccc; margin-top: 8px; }
.wz-gl-boss-row .m label { display: flex; gap: 3px; align-items: center; margin: 0; font-weight: normal; }
.wz-gl-boss-row .m input[type=checkbox] { margin: 0; }
.wz-gl-boss-row .b { flex: none; font-size: 11px; padding: 1px 5px; border-radius: 3px; margin-top: 9px; }
.wz-gl-boss-row .b.built { background: #164d16; color: #9f9; }
.wz-gl-boss-row .b.changed { background: #5a3d00; color: #fc6; }
.wz-gl-boss-row .b.new { background: #333; color: #ccc; }
`;
  var TYPES = ["Monster", "Spell", "Artifact", "Enchantment"];
  var USABLE = (p) => TYPES.includes(p.type) && (!!p.art || p.type === "Enchantment");
  var key = (post, n) => `${post}:${n}`;
  function createBossPool(ctx) {
    const st = { tags: null, loading: false, error: "", filter: "", show: "all", busy: {}, built: null, sigs: {}, kinds: /* @__PURE__ */ new Map(), marks: {}, saving: false };
    const savedMarks = (p, k) => marksOf(p, { rarity: String(p.rarity || "").replace(/^[A-Z]+_/, ""), kind: st.kinds.get(k) });
    async function saveMarks() {
      const posts = ctx.approved().filter((p) => p.parts.some((c, n) => st.marks[key(p.id, n)])).map((p) => ({ id: p.id, play: p.parts.map((c, n) => st.marks[key(p.id, n)] || (c.dc && c.dc.id ? { add: !!c.dc.add, random: !!c.dc.random, queue: !!c.dc.queue } : null)) }));
      st.saving = true;
      ctx.render();
      try {
        while (posts.length) {
          const some = posts.splice(0, 60);
          const r = await reviewPlayMany(ctx.adminKey(), some);
          for (const x of r.posts) {
            ctx.keep(x.id, x.play.map((dc) => dc ? { dc } : null));
            for (const k of Object.keys(st.marks)) if (k.startsWith(`${x.id}:`)) delete st.marks[k];
          }
        }
        ctx.say("Saved what those cards may be used for. Players have it in a few minutes.");
        ctx.changedGallery();
      } catch (e) {
        ctx.say(`Couldn't save all of it: ${ctx.errText(e)}`);
      }
      st.saving = false;
      ctx.render();
    }
    async function load2(force) {
      if (st.loading || st.tags && !force) return;
      st.loading = true;
      st.error = "";
      try {
        const [r, reg, view2] = await Promise.all([bossTags(ctx.adminKey()), getBossRegistry().catch(() => ({ cards: [] })), readPool()]);
        st.kinds = new Map(poolItems(view2, null).filter((i) => i.kind !== "quest").map((i) => [key(i.post, i.n), i.kind]));
        st.tags = new Set((r.tags || []).map((t) => key(t.post, t.part)));
        st.built = new Map(reg.cards.map((c) => [c.key, c.sig]));
      } catch (e) {
        st.error = ctx.errText(e);
      }
      st.loading = false;
      ctx.render();
    }
    async function toggle(post, n, on) {
      const k = key(post.id, n);
      if (st.busy[k]) return;
      st.busy[k] = true;
      on ? st.tags.add(k) : st.tags.delete(k);
      ctx.render();
      try {
        await bossTag(ctx.adminKey(), post.id, n, on);
      } catch (e) {
        on ? st.tags.delete(k) : st.tags.add(k);
        ctx.say(`Couldn't change it: ${ctx.errText(e)}`);
      }
      delete st.busy[k];
      ctx.render();
    }
    async function download() {
      try {
        const r = await bossTags(ctx.adminKey(), true);
        const text = JSON.stringify(r, null, 1);
        const a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([text], { type: "application/json" }));
        a.download = `gallery-boss-pool-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 5e3);
        ctx.say(`Downloaded the list (${(r.posts || []).reduce((n, p) => n + (p.tagged || []).length, 0)} cards).`);
      } catch (e) {
        ctx.say(`Couldn't download it: ${ctx.errText(e)}`);
      }
    }
    let sigging = false;
    async function fillSigs() {
      if (sigging) return;
      sigging = true;
      let added = 0;
      for (const post of ctx.approved()) {
        for (const [n, p] of (post.parts || []).entries()) {
          const k = key(post.id, n);
          if (TYPES.includes(p.type) && !(k in st.sigs)) {
            st.sigs[k] = await bossSig(p);
            added++;
          }
        }
      }
      sigging = false;
      if (added) ctx.render();
    }
    function view() {
      if (st.error) return h("div", {}, h("div", { class: "wz-gl-issues", text: st.error }), button("Try again", () => load2(true)));
      if (!st.tags) {
        load2();
        return h("p", { class: "wz-gl-note", text: "Loading\u2026" });
      }
      if (ctx.ensureGallery) ctx.ensureGallery();
      const q = st.filter.trim().toLowerCase();
      const rows = [];
      let total = 0;
      for (const post of ctx.approved()) {
        (post.parts || []).forEach((p, n) => {
          if (!TYPES.includes(p.type)) return;
          total++;
          const on = st.tags.has(key(post.id, n));
          if (st.show === "tagged" && !on) return;
          if (st.show === "untagged" && on) return;
          const k = key(post.id, n);
          const was = st.built && st.built.get(k);
          if (!(k in st.sigs)) fillSigs();
          const state2 = !was ? "new" : !(k in st.sigs) ? "new" : was === st.sigs[k] ? "built" : "changed";
          if (st.show === "todo" && !(on && state2 !== "built")) return;
          const hay = `${p.name} ${post.author} ${p.desc || ""}`.toLowerCase();
          const usable2 = USABLE(p);
          const stats2 = p.type === "Monster" ? `${p.cost ?? "?"}G ${p.atk ?? "?"}/${p.hp ?? "?"}` : p.type === "Spell" ? `${p.cost ?? "?"}G spell` : p.type.toLowerCase();
          const rar = String(p.rarity || "").replace(/^[A-Z]+_/, "");
          rows.push(h(
            "div",
            { class: `wz-gl-boss-row${on ? " on" : ""}${usable2 ? "" : " off"}`, "data-hay": hay, style: q && !hay.includes(q) ? { display: "none" } : null, title: usable2 ? "" : "Picture-only upload: it has no card data to build from." },
            h("input", { type: "checkbox", checked: on, disabled: !usable2 || !!st.busy[key(post.id, n)], onchange: (e) => toggle(post, n, e.target.checked) }),
            usable2 && p.art ? h("img", { src: p.art, alt: "", loading: "lazy" }) : h("span", { style: { width: "36px", flex: "none" } }),
            h(
              "div",
              { class: "t" },
              h("div", {}, h("b", { text: p.name }), h("span", { class: "dim", text: ` \xB7 ${stats2} \xB7 ${rar || "?"} \xB7 by ${post.author}` })),
              h("div", { class: "d", text: p.desc || "" })
            ),
            st.kinds.has(k) && !(p.dc && p.dc.id) ? h("span", { class: "m", onclick: (e) => e.stopPropagation() }, MARKS.map(([m, t]) => h("label", { title: t }, h("input", { type: "checkbox", "aria-label": `${p.name}: ${t}`, disabled: st.saving, checked: (st.marks[k] || savedMarks(p, k))[m], onchange: (e) => {
              const was2 = savedMarks(p, k), now = { ...st.marks[k] || was2, [m]: e.target.checked };
              if (MARKS.every(([x]) => now[x] === was2[x])) delete st.marks[k];
              else st.marks[k] = now;
              ctx.render();
            } }), { add: "Players", random: "Random", queue: "Queue" }[m]))) : null,
            h("span", { class: `b ${state2}`, text: state2 === "built" ? "built" : state2 === "changed" ? "changed" : "not built", title: state2 === "built" ? "Already a working card." : state2 === "changed" ? "Built before, but the card has changed since: it gets built again." : "Not built yet." })
          ));
        });
      }
      const pick = (v, label) => button(label, () => {
        st.show = v;
        ctx.render();
      }, { primary: st.show === v, cls: "wz-gl-small" });
      const filter = h("input", { type: "text", value: st.filter, placeholder: "Search name, author, text", oninput: (e) => {
        st.filter = e.target.value;
        const v = st.filter.trim().toLowerCase();
        e.target.closest(".wz-gl-boss").querySelectorAll(".wz-gl-boss-row").forEach((r) => {
          r.style.display = !v || r.dataset.hay.includes(v) ? "" : "none";
        });
      } });
      return h(
        "div",
        { class: "wz-gl-boss" },
        h("p", { class: "wz-gl-note", text: `Tick the cards a Boss Mode fight may use (${st.tags.size} ticked of ${total}; ${[...st.tags].filter((k) => st.built && st.built.get(k) === st.sigs[k]).length} built). Tick a DT card's quest and any enchantment or token it uses too. Only you see this; ticking changes nothing in matches until the cards are built and published. Players, Random, Queue: players can put it in decks, random effects can make it, allowed in the queue. None: only for the Wiza fight.` }),
        Object.keys(st.marks).length ? h("div", { class: "wz-gl-boss-bar" }, button(st.saving ? "Saving\u2026" : `Save marks of ${Object.keys(st.marks).length} card${Object.keys(st.marks).length === 1 ? "" : "s"}`, saveMarks, { primary: true }), button("Undo", () => {
          st.marks = {};
          ctx.render();
        })) : null,
        h(
          "div",
          { class: "wz-gl-boss-bar" },
          filter,
          pick("all", "All"),
          pick("tagged", "Ticked"),
          pick("untagged", "Not ticked"),
          pick("todo", "To build"),
          button("Download list", download, { title: "The ticked cards with their posts, as a .json file to hand over" }),
          button("\u21BB", () => load2(true), { cls: "wz-gl-small", title: "Reload the ticks" })
        ),
        rows.length ? rows : h("p", { class: "dim", text: "Nothing here." })
      );
    }
    return { view, load: load2 };
  }

  // ../../home/claude/wizascript/packages/card-maker/gallery/themes.js
  var themeable = (c) => !!c && canHaveTheme(c.type, c.rarity);
  var THEMES_CSS = `
.wz-gl-throw { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; font-size: 12px; }
.wz-gl-throw .nm { max-width: 260px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.wz-gl-part .wz-gl-throw { gap: 3px; margin: 2px 0; font-size: 11px; }
.wz-gl-part .wz-gl-throw .nm { flex: 1 1 40px; min-width: 0; }
.wz-gl-part .wz-gl-throw .wz-cm-btn { height: 20px; font-size: 11px; padding: 0 5px; line-height: 16px; }
.wz-gl-thlist { display: flex; flex-direction: column; gap: 12px; }
.wz-gl-thone { display: flex; gap: 14px; align-items: flex-start; border: 1px solid #444; background: #111; padding: 10px; }
.wz-gl-thone .wz-gl-zoom { flex: none; margin: 0; cursor: default; }
.wz-gl-thone .info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 8px; }
.wz-gl-thone .info input { max-width: 460px; width: 100%; }
.wz-gl-thback { position: fixed; inset: 0; z-index: 2147481000; background: rgba(0,0,0,.7); display: flex; align-items: center; justify-content: center; }
.wz-gl-thbox { width: min(560px, 94vw); max-height: 88vh; overflow: auto; background: #0d0d0d; color: #fff; border: 2px solid #fff; padding: 14px 16px; font: 13px/1.45 Arial, sans-serif; text-align: left; }
.wz-gl-thbox .card { border-top: 1px solid #333; padding: 9px 0; }
.wz-gl-thbox .bad { color: #ffb4b4; }
.wz-gl-thbox .wait { color: #ffd84a; }
@media (max-width: 700px) { .wz-gl-thone { flex-direction: column; } }
`;
  function playButton(key2, load2, { cls } = {}) {
    const b = button("\u25B6", async () => {
      if (b.textContent === "\u25A0") {
        stopTheme();
        return;
      }
      b.disabled = true;
      try {
        const t = await load2();
        if (t) b.textContent = playTheme(t, key2, () => {
          b.textContent = "\u25B6";
        }) ? "\u25A0" : "\u25B6";
      } finally {
        b.disabled = false;
      }
    }, { title: "Play the theme", cls });
    return b;
  }
  function createThemes(ctx) {
    let list2 = [];
    const got2 = {}, busy = {}, reasons = {};
    function draftRow(p, changed4) {
      if (!themeable(p)) {
        return null;
      }
      const pick = async () => {
        const t = await pickTheme();
        if (t) {
          p.theme = t;
          changed4();
        }
      };
      if (!isTheme(p.theme)) return h("div", { class: "wz-gl-throw" }, button("\u266A Add theme", pick, { title: `A sound for when it's played, up to ${THEME_SECONDS} seconds (optional)` }));
      return h(
        "div",
        { class: "wz-gl-throw" },
        playButton("draft" + p.id, () => p.theme),
        h("span", { class: "nm", text: `\u266A ${p.theme.name}`, title: `${p.theme.name} (${p.theme.seconds} s)` }),
        button("\u2715", () => {
          stopTheme();
          delete p.theme;
          changed4();
        }, { title: "Take the theme off" })
      );
    }
    const mine2 = (post, part) => (ctx.acct.themes || []).filter((t) => t.post === post && t.part === part);
    const canEdit = (e) => e.mine && !e.contest && (e.status === "approved" || e.status === "pending") && e.parts.some(themeable);
    function ownButton2(e) {
      if (!ctx.acct.themes || !canEdit(e)) return null;
      const waiting = e.parts.some((_, i) => mine2(e.id, i).some((t) => t.status === "pending"));
      return h("button", { type: "button", class: `wz-nt-btn wz-gl-thown${waiting ? " unread" : ""}`, text: "\u266A", title: waiting ? "Your theme is waiting for approval" : "Add or change a theme", onclick: () => ownBox(e) });
    }
    function ownBox(e) {
      const box = h("div", { class: "wz-gl-thbox", role: "dialog", "aria-label": "Card themes" });
      const back = h("div", { class: "wz-gl-thback", onclick: (ev) => {
        if (ev.target === back) close();
      } }, box);
      const close = () => {
        stopTheme();
        back.remove();
      };
      let working = "", problem = "";
      const run = async (text, f) => {
        working = text;
        problem = "";
        draw2();
        try {
          const r = await f();
          if (r && r.themes) ctx.acct.themes = r.themes;
          ctx.render();
        } catch (err) {
          problem = ctx.errText(err);
        }
        working = "";
        draw2();
      };
      const add = async (i) => {
        const t = await pickTheme();
        if (t) run("Sending\u2026", () => themeAdd(e.id, i, t));
      };
      function card(c, i) {
        const all = mine2(e.id, i), live = all.find((t) => t.status === "approved"), wait = all.find((t) => t.status === "pending"), no = !wait && all.find((t) => t.status === "rejected");
        const drop = (t, label, title) => button(label, () => run("Removing\u2026", () => themeDelete(t.id)), { title });
        return h(
          "div",
          { class: "card" },
          h("b", { text: c.name }),
          live ? h("div", { class: "wz-gl-throw" }, c.theme ? playButton("own" + live.id, () => c.theme) : null, h("span", { class: "nm", text: `\u266A ${live.name}` }), drop(live, "Remove", "Take it off for everyone")) : null,
          wait ? h("div", { class: "wz-gl-throw" }, h("span", { class: "nm wait", text: `\u266A ${wait.name}: waiting for approval` }), drop(wait, "Cancel", "Take it back before it's reviewed")) : null,
          no ? h("div", { class: "wz-gl-throw" }, h("span", { class: "bad", text: `\u266A ${no.name}: not approved${no.reason ? ` (${no.reason})` : ""}` }), drop(no, "\u2715", "Clear this")) : null,
          h("div", { class: "wz-gl-throw" }, button(live || wait ? "Send another\u2026" : "\u266A Add theme\u2026", () => add(i), { primary: !live && !wait }))
        );
      }
      function draw2() {
        box.replaceChildren(...[
          h("div", { class: "wz-gl-bar" }, h("b", { text: `Themes: ${e.title || e.parts[0].name}` }), h("span", { class: "wz-gl-grow" }), button("Close", close)),
          h("p", { class: "wz-gl-note", text: `A sound for when the card is played, up to ${THEME_SECONDS} seconds. Legendary and DT monsters only. Everyone hears it once it's approved.` }),
          problem ? h("div", { class: "wz-gl-issues", text: problem }) : null,
          working ? h("div", { class: "wz-gl-note", text: working }) : null,
          ...e.parts.map((c, i) => themeable(c) ? card(c, i) : null)
        ].filter(Boolean));
        if (working) box.querySelectorAll("button").forEach((b) => {
          b.disabled = true;
        });
      }
      for (const ev of ["keydown", "keyup", "keypress"]) back.addEventListener(ev, (x) => {
        if (ev === "keydown" && x.key === "Escape") close();
        x.stopPropagation();
      });
      draw2();
      document.body.appendChild(back);
      box.querySelector("button").focus();
    }
    const listen = async (t) => {
      try {
        return got2[t.id] || (got2[t.id] = await reviewTheme(ctx.adminKey(), t.id));
      } catch (e) {
        ctx.say(`Couldn't load that theme: ${ctx.errText(e)}`);
        return null;
      }
    };
    async function act(t, action) {
      busy[t.id] = true;
      ctx.render();
      try {
        const r = await reviewThemeDecide(ctx.adminKey(), t.id, action, reasons[t.id]);
        stopTheme();
        list2 = list2.filter((x) => x.id !== t.id);
        delete got2[t.id];
        ctx.say(action === "reject" ? `Refused the theme "${t.name}".` : r.published === true ? `Approved the theme "${t.name}". Everyone hears it within a few minutes.` : r.published === false ? `Approved "${t.name}". GitHub didn't answer, so it's published within half an hour.` : `Approved "${t.name}". It goes public once its card is approved.`);
        ctx.changed();
      } catch (e) {
        ctx.say(`Couldn't do that: ${ctx.errText(e)}`);
      }
      delete busy[t.id];
      ctx.render();
    }
    function controls(t) {
      const yes = button("Approve theme", () => act(t, "approve"), { primary: true, title: "Publish this sound (its card is decided apart from it)" }), no = button("Refuse theme", () => act(t, "reject"), { title: "Never published; the card isn't affected" });
      yes.disabled = no.disabled = !!busy[t.id];
      return h("div", { class: "wz-gl-throw", "data-theme-id": t.id }, playButton("rev" + t.id, () => listen(t)), h("span", { class: "nm", text: `\u266A ${t.name}`, title: t.name }), h("span", { class: "dim", text: `${t.seconds} s` }), ctx.isOwner() ? [yes, no] : h("span", { class: "dim", text: "(the owner decides themes)" }));
    }
    function uploadRows(postId, post) {
      const rows = list2.filter((t) => t.post === postId);
      return rows.length ? h("div", { class: "wz-gl-thlist", style: { gap: "4px", margin: "4px 0" } }, rows.map((t) => h("div", { class: "wz-gl-throw" }, post && post.parts.length > 1 ? h("b", { text: (post.parts[t.part] || {}).name || "" }) : null, controls(t)))) : null;
    }
    async function takeDown({ post, part, card }) {
      try {
        stopTheme();
        await reviewThemeDown(ctx.adminKey(), post.id, part);
        delete card.theme;
        ctx.say(`Took down the theme of "${card.name}". It's gone for everyone within a few minutes.`);
      } catch (e) {
        ctx.say(`Couldn't do that: ${ctx.errText(e)}`);
      }
      ctx.render();
    }
    function liveList(posts) {
      const live = posts.flatMap((post) => post.parts.map((card, part) => ({ post, part, card }))).filter((x) => x.card.theme);
      return live.length ? h("div", { style: { marginTop: "16px" } }, h("b", { text: `In the gallery: ${live.length}` }), live.map((x) => h(
        "div",
        { class: "wz-gl-throw", style: { padding: "4px 0" } },
        playButton("live" + x.card.theme.url, () => x.card.theme),
        h("span", { class: "nm", text: x.card.name }),
        h("span", { class: "dim", text: `by ${x.post.author} \xB7 #${x.post.id} \xB7 ${x.card.theme.seconds} s` }),
        removeButton({}, x, { label: "Take down", confirm: "Take it down?", title: "The card stays, its theme goes", run: takeDown })
      ))) : null;
    }
    function view(postOf, refresh, approved) {
      const head = h("div", { class: "wz-gl-bar" }, h("b", { text: `${list2.length} theme${list2.length === 1 ? "" : "s"} waiting` }), h("span", { class: "wz-gl-grow" }), button("\u21BB Refresh", refresh, { title: "Look for new themes" }));
      const note = h("p", { class: "wz-gl-note", text: list2.length ? "Listen to each one before approving it: everyone hears it in Browse and in Deltacards matches. A card is approved separately, in Uploads." : "No themes to check. New ones show here and under their upload." });
      return h("div", {}, head, note, h("div", { class: "wz-gl-thlist" }, list2.map((t) => {
        const post = postOf(t.post), c = post && post.parts[t.part];
        return h("div", { class: "wz-gl-thone" }, c ? h("div", { class: "wz-gl-zoom" }, tile({ ...c, theme: null }, post.parts)) : null, h(
          "div",
          { class: "info" },
          h("div", {}, h("b", { text: c && c.name || t.title }), h("span", { class: "dim", text: ` \xB7 by ${t.author} \xB7 #${t.post}${t.inGallery ? "" : " \xB7 its card is still in Uploads"}` }), t.replaces ? h("div", { class: "dim", text: "This card has a theme already; approving this one replaces it." }) : null),
          controls(t),
          ctx.isOwner() ? h("input", { type: "text", maxLength: 300, placeholder: "Reason, if you refuse it (optional; sent to them as a note)", value: reasons[t.id] || "", oninput: (e) => {
            reasons[t.id] = e.target.value;
          } }) : null
        ));
      })), ctx.isOwner() ? liveList(approved) : null);
    }
    return { draftRow, ownButton: ownButton2, uploadRows, view, setWaiting(l) {
      list2 = Array.isArray(l) ? l : [];
    }, cardApproved(id) {
      list2.forEach((t) => {
        if (t.post === id) t.inGallery = true;
      });
    }, count: () => list2.length, stop: stopTheme };
  }

  // ../../home/claude/wizascript/packages/card-maker/gallery/edit-posts.js
  var EDIT_POSTS_CSS = `
.wz-gl-ep { display: flex; flex-direction: column; gap: 10px; }
.wz-gl-ep-cards { display: flex; flex-wrap: wrap; gap: 8px; }
.wz-gl-ep-box { max-height: 520px; overflow: auto; border: 1px solid #333; padding: 8px; }
.wz-gl-ep input[type=text].find { width: 220px; }
`;
  var KIND = "wizascript-gallery-changes";
  var MAX_POSTS = 10;
  var MAX_PICS = 36;
  var MAX_BYTES = 1.4 * 1024 * 1024;
  var SHOWN = 12;
  var same = (a, b) => String(a || "").trim().toLowerCase() === String(b || "").trim().toLowerCase();
  var plural2 = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
  function changed3(c, e) {
    if (!e) return c;
    const { was, type, ...rest } = e;
    const out = { ...c, ...rest };
    if (e.art || e.picture === null && c.type === "Enchantment") delete out.picture;
    return out;
  }
  function readChanges(text, approved) {
    let f = null;
    try {
      f = JSON.parse(text);
    } catch (e) {
    }
    if (!f || f.kind !== KIND || !Array.isArray(f.posts)) throw new Error("That isn't a gallery changes file.");
    if (f.format !== 1) throw new Error("That file is for a newer version of Wizascript.");
    const byId = new Map(approved.map((p) => [p.id, p]));
    const out = { title: String(f.title || ""), posts: [], cards: 0, skipped: [], already: 0 };
    for (const x of f.posts) {
      const post = byId.get(x.id);
      if (!post) {
        out.skipped.push(`#${x.id} isn't in the gallery any more.`);
        continue;
      }
      const parts = (x.parts || []).map((e, i) => {
        if (!e) return null;
        const c = post.parts[i];
        if (!c || c.type !== e.type || !(same(c.name, e.was) || same(c.name, e.name))) {
          out.skipped.push(`#${x.id} card ${i + 1} isn't "${e.was}" any more.`);
          return null;
        }
        if (!c.picture && (c.desc || "") === (e.desc ?? c.desc ?? "") && same(c.name, e.name ?? c.name)) {
          out.already++;
          return null;
        }
        out.cards++;
        return e;
      });
      if (parts.some(Boolean)) out.posts.push({ post, parts });
    }
    return out;
  }
  var bytes = (parts) => JSON.stringify(parts).length;
  var pics = (parts) => parts.reduce((n, e) => n + (e ? [e.art, e.picture, ...(e.tribes || []).map((t) => t.icon)].filter((v) => typeof v === "string" && v.startsWith("data:")).length : 0), 0);
  function batches(posts) {
    const out = [];
    let cur = [], n = 0, b = 0;
    for (const p of posts) {
      const pn = pics(p.parts), pb = bytes(p.parts);
      if (cur.length && (cur.length >= MAX_POSTS || n + pn > MAX_PICS || b + pb > MAX_BYTES)) {
        out.push(cur);
        cur = [];
        n = 0;
        b = 0;
      }
      cur.push(p);
      n += pn;
      b += pb;
    }
    if (cur.length) out.push(cur);
    return out;
  }
  function createEditPosts(ctx) {
    const st = { find: "", only: false, file: null, busy: "", edit: {}, reason: {}, kept: null };
    const sent = /* @__PURE__ */ new Map();
    const keep = (id, parts) => sent.set(id, { at: Date.now(), parts: parts.map((e, i) => e ? { ...(sent.get(id) || { parts: [] }).parts[i] || {}, ...e } : (sent.get(id) || { parts: [] }).parts[i] || null) });
    function fresh(approved) {
      for (const [id, x] of sent) if (Date.now() - x.at > 15 * 6e4) sent.delete(id);
      if (!sent.size) return approved;
      return approved.map((p) => sent.has(p.id) ? { ...p, parts: p.parts.map((c, i) => changed3(c, sent.get(p.id).parts[i])) } : p);
    }
    const why = (e) => e && (e.code === "not_found" || e.status === 404 && !e.code) ? "the gallery server needs its update first (Worker 1.21)" : ctx.errText(e);
    async function send(posts) {
      const r = await reviewEdit(ctx.adminKey(), posts);
      if (!r) throw Object.assign(new Error("old server"), { code: "not_found" });
      return r;
    }
    async function applyFile() {
      const f = st.file;
      if (!f || st.busy) return;
      const groups = batches(f.posts);
      let done = 0;
      try {
        for (const g of groups) {
          st.busy = `Changing cards\u2026 ${done} of ${f.cards}`;
          ctx.render();
          await send(g.map((p) => ({ id: p.post.id, edits: { parts: p.parts.map((e) => {
            if (!e) return null;
            const { was, type, ...x } = e;
            return x;
          }) } })));
          for (const p of g) keep(p.post.id, p.parts);
          done += g.reduce((n, p) => n + p.parts.filter(Boolean).length, 0);
          f.posts = f.posts.filter((p) => !g.includes(p));
        }
        st.file = null;
        ctx.say(`Changed ${plural2(done, "card")}. The gallery can take a few minutes to show it everywhere.`);
      } catch (e) {
        f.cards = f.posts.reduce((n, p) => n + p.parts.filter(Boolean).length, 0);
        ctx.say(`${done ? `Changed ${plural2(done, "card")}, then it stopped` : "Nothing was changed"}: ${why(e)}.`);
      }
      st.busy = "";
      if (done) ctx.changedGallery();
      ctx.render();
    }
    async function save(post) {
      const edits = ctx.editsFrom(st.edit[post.id], post);
      if (!edits || st.busy) return;
      st.busy = "Saving\u2026";
      ctx.render();
      try {
        await send([{ id: post.id, edits, reason: st.reason[post.id] || "" }]);
        keep(post.id, edits.parts || []);
        delete st.edit[post.id];
        delete st.reason[post.id];
        ctx.say(`Changed "${post.title}". The gallery can take a few minutes to show it everywhere.`);
        ctx.changedGallery();
      } catch (e) {
        ctx.say(`Couldn't change it: ${why(e)}.`);
      }
      st.busy = "";
      ctx.render();
    }
    function load2(file) {
      const fr = new FileReader();
      fr.onload = () => {
        try {
          st.file = readChanges(String(fr.result), ctx.approved());
          ctx.say("");
        } catch (e) {
          st.file = null;
          ctx.say(e.message);
        }
        ctx.render();
      };
      fr.readAsText(file);
    }
    function fileView() {
      const f = st.file;
      if (!f) return null;
      const go2 = button(st.busy || `Change ${plural2(f.cards, "card")}`, applyFile, { primary: true, title: "Write these changes to the gallery" });
      go2.disabled = !!st.busy || !f.cards;
      return h(
        "div",
        { class: "wz-gl-revpost" },
        h("div", {}, h("b", { text: f.title || "Changes" }), h("span", { class: "dim", text: ` \xB7 ${plural2(f.cards, "card")} in ${plural2(f.posts.length, "post")}${f.already ? ` \xB7 ${f.already} already changed` : ""}` })),
        f.skipped.length ? h("div", { class: "wz-gl-issues", text: `Left alone: ${f.skipped.join(" ")}` }) : null,
        f.posts.length ? h("p", { class: "wz-gl-note", text: "How they'll look:" }) : null,
        f.posts.length ? h("div", { class: "wz-gl-ep-box wz-gl-ep-cards" }, f.posts.map(({ post, parts }) => {
          const all = post.parts.map((c, i) => changed3(c, parts[i]));
          return parts.map((e, i) => e ? h("div", { class: "wz-gl-zoom", title: `#${post.id} by ${post.author}` }, tile(all[i], all)) : null);
        })) : null,
        h("div", { class: "wz-gl-bar" }, go2, button("Cancel", () => {
          st.file = null;
          ctx.render();
        }))
      );
    }
    function keptView() {
      if (!st.kept) {
        st.kept = [];
        getKept().then((x) => {
          st.kept = x;
          if (x.length) ctx.render();
        }, () => {
        });
      }
      if (!st.kept.length) return null;
      const gone = async (post) => {
        try {
          await reviewRemove(ctx.adminKey(), post.id);
          st.kept = st.kept.filter((p) => p !== post);
          ctx.say(`Nobody can use "${post.title}" any more.`);
        } catch (e) {
          ctx.say(`Couldn't remove it: ${why(e)}.`);
        }
        ctx.render();
      };
      return h("div", {}, h("p", { class: "wz-gl-note", text: "Deleted by their author. Players can still use them:" }), st.kept.map((p) => h(
        "div",
        { class: "wz-gl-bar" },
        h("b", { text: p.title }),
        h("span", { class: "dim", text: `#${p.id} \xB7 ${p.parts.map((c) => c.name).join(", ")}` }),
        removeButton({}, p, { label: "Take down", confirm: "For everyone?", title: "Nobody can use these cards any more", run: gone })
      )));
    }
    const blankEdit = (post) => {
      st.edit[post.id] = { parts: post.parts.map(() => ({})), title: "" };
      ctx.render();
    };
    function postView2(post) {
      const ed = st.edit[post.id];
      const saveBtn = ed ? button(st.busy || "Save changes", () => save(post), { primary: true }) : null;
      const cards2 = h("div", { class: "wz-gl-ep-cards" });
      const live = () => {
        if (ed) {
          saveBtn.disabled = !!st.busy || !ctx.editsFrom(ed, post);
          return;
        }
        const now = post.parts;
        cards2.replaceChildren(...now.map((c) => h("div", { class: "wz-gl-zoom" }, tile(c, now))));
        requestAnimationFrame(() => fitText(cards2));
      };
      live();
      return h(
        "div",
        { class: "wz-gl-revpost" },
        h("div", { class: "wz-gl-revmeta" }, h("b", { text: post.title || "(no name)" }), h("span", { class: "dim", text: ` \xB7 by ${post.author} \xB7 #${post.id}` })),
        ed ? null : cards2,
        ed ? ctx.editBox(ed, post, { artOnly: true, live, reset: () => blankEdit(post), close: () => {
          delete st.edit[post.id];
          ctx.render();
        }, note: "Click any part of a card to change it. The author only gets a note if you write a reason." }) : null,
        ed ? null : ctx.play.row(post),
        h(
          "div",
          { class: "wz-gl-bar wz-gl-revactions" },
          ed ? [
            saveBtn,
            button("Cancel", () => {
              delete st.edit[post.id];
              ctx.render();
            }),
            h("input", { type: "text", placeholder: "Reason (optional; sent to the author as a note)", maxLength: 300, value: st.reason[post.id] || "", oninput: (e) => {
              st.reason[post.id] = e.target.value;
            } })
          ] : button("Change\u2026", () => {
            st.edit[post.id] = { parts: post.parts.map(() => ({})), title: "" };
            ctx.render();
          })
        )
      );
    }
    function view() {
      ctx.ensureGallery();
      const posts = ctx.approved();
      const cards2 = posts.flatMap((p) => p.parts || []);
      const flat = cards2.filter((c) => c.picture).length;
      const q = st.find.trim().toLowerCase();
      const hit = posts.filter((p) => st.edit[p.id] || (q || st.only) && (!st.only || p.parts.some((c) => c.picture)) && (!q || p.id === q || `${p.title} ${p.author} ${p.parts.map((c) => `${c.name} ${c.desc || ""}`).join(" ")}`.toLowerCase().includes(q)));
      const pick = h("input", { type: "file", accept: ".json,application/json", style: { display: "none" }, onchange: (e) => {
        if (e.target.files[0]) load2(e.target.files[0]);
        e.target.value = "";
      } });
      const find = h("input", { type: "text", class: "find", placeholder: "Search name, author, text", value: st.find, onkeydown: (e) => {
        if (e.key === "Enter") {
          st.find = e.target.value;
          ctx.render();
        }
      } });
      return h(
        "div",
        { class: "wz-gl-ep" },
        h("p", { class: "wz-gl-note", text: `${plural2(cards2.length, "card")} in the gallery, ${flat ? `${flat} of them only a picture (no text or stats to read)` : "all with their text and stats"}.` }),
        h(
          "div",
          { class: "wz-gl-bar" },
          find,
          button("Search", () => {
            st.find = find.value;
            ctx.render();
          }),
          button(`Picture only (${flat})`, () => {
            st.only = !st.only;
            st.find = find.value;
            ctx.render();
          }, { primary: st.only }),
          h("span", { class: "wz-gl-grow" }),
          pick,
          button("Load a changes file\u2026", () => pick.click(), { title: "Change many cards at once from a file" })
        ),
        fileView(),
        keptView(),
        hit.slice(0, SHOWN).map(postView2),
        hit.length > SHOWN ? h("p", { class: "wz-gl-note", text: `\u2026and ${hit.length - SHOWN} more. Search to narrow it down.` }) : null,
        (q || st.only) && !hit.length ? h("p", { class: "wz-gl-note", text: "Nothing found." }) : null
      );
    }
    return { view, fresh, keep };
  }

  // ../../home/claude/wizascript/packages/card-maker/gallery/own-edits.js
  var OWN_EDITS_CSS = `
.wz-gl-thbox.wide { --wz-gl-z: .85; width: max-content; min-width: min(480px, 94vw); max-width: min(900px, 94vw); box-sizing: border-box; font-family: ${CARD_FONT}; }
.wz-gl-thbox.wide .wz-gl-edit { border: 0; margin: 0; padding: 6px 0 0; text-align: center; }
.wz-gl-thbox.wide .wz-gl-revactions { display: flex; gap: 6px; }
.wz-gl-thbox.wide .wz-gl-revactions input { background: #000; color: #fff; border: 1px solid #777; padding: 0 6px; font: 12px ${CARD_FONT}; min-width: 0; }
.wz-gl-pair { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; padding: 8px 0; border-top: 1px solid #333; }
.wz-gl-pair .side { display: flex; flex-direction: column; gap: 3px; align-items: center; font-size: 12px; color: #aaa; }
.wz-gl-pair .arrow { font-size: 22px; color: #888; }
.wz-gl-pair .what { flex: 1 1 220px; font-size: 13px; }
.wz-gl-pair .what del { color: #ff9c9c; text-decoration: none; }
.wz-gl-pair .what ins { color: #9cff9c; text-decoration: none; }
.wz-gl-pair .what div { overflow-wrap: anywhere; white-space: pre-wrap; }
.wz-gl-blockwarn { color: #ffd84a; }
`;
  var LABEL = { name: "Name", desc: "Text", cost: "Cost", atk: "ATK", hp: "HP", rarity: "Rarity", soul: "Soul" };
  var blank = (post) => ({ parts: post.parts.map(() => ({})), title: "" });
  var toForm = (post, edits) => ({ parts: post.parts.map((_, i) => ({ ...(edits.parts || [])[i] || {} })), title: edits.title || "" });
  function dialog(title, onClose, keep = () => false) {
    const box = h("div", { class: "wz-gl-thbox wide", role: "dialog", "aria-label": title });
    const back = h("div", { class: "wz-gl-thback" }, box);
    let from2 = null;
    const esc2 = (e) => {
      if (e.key === "Escape" && !keep()) close();
    };
    const close = () => {
      document.removeEventListener("keydown", esc2);
      back.remove();
      if (onClose) onClose();
    };
    document.addEventListener("keydown", esc2);
    back.addEventListener("mousedown", (e) => {
      from2 = e.target;
    });
    back.addEventListener("click", (e) => {
      if (e.target === back && from2 === back && !keep()) close();
    });
    for (const ev of ["keydown", "keyup", "keypress"]) back.addEventListener(ev, (x) => {
      if (ev === "keydown") esc2(x);
      x.stopPropagation();
    });
    document.body.appendChild(back);
    return { box, close };
  }
  function createOwnEdits(ctx) {
    const mine2 = (id) => (ctx.acct.changes || []).find((c) => c.post === id) || null;
    function ownButton2(e) {
      if (!ctx.acct.changes || !e.mine || e.status !== "approved") return null;
      const c = mine2(e.id);
      return h("button", {
        type: "button",
        class: `wz-nt-btn wz-gl-ownedit${c ? " unread" : ""}`,
        text: "\u270E",
        title: !c ? "Edit this post" : c.status === "pending" ? "Your edit is waiting for approval" : "Your edit wasn't accepted",
        onclick: () => ownBox(e)
      });
    }
    async function ownBox(e) {
      const { box, close } = dialog("Edit post", null, () => !!ctx.editsFrom(ed, post));
      const post = { ...e, title: e.title || e.parts[0].name };
      let ed = blank(post), note = "", problem = "", working = "";
      const run = async (text, f) => {
        working = text;
        problem = "";
        draw2();
        try {
          await f();
        } catch (err) {
          problem = ctx.errText(err);
        }
        working = "";
        if (box.isConnected) draw2();
      };
      const got3 = (r) => {
        if (r && r.changes) ctx.acct.changes = r.changes;
        ctx.render();
      };
      function draw2() {
        const c2 = mine2(e.id), waiting = c2 && c2.status === "pending", at2 = box.scrollTop;
        const send = button(working || (waiting ? "Send again" : "Send for approval"), () => run("Sending\u2026", async () => {
          got3(await ownEditSend(e.id, ctx.editsFrom(ed, post), note));
          ctx.say(`Sent your edit of "${post.title}". It shows once it's accepted.`);
          close();
        }), { primary: true });
        const live = () => {
          send.disabled = !!working || !ctx.editsFrom(ed, post);
        };
        live();
        box.replaceChildren(...[
          h("div", { class: "wz-gl-bar" }, h("b", { text: `Edit: ${post.title}` }), h("span", { class: "wz-gl-grow" }), button("Close", close)),
          c2 && !waiting ? h("div", { class: "wz-gl-issues", text: `Your last edit wasn't accepted${c2.reason ? `: ${c2.reason}` : "."}` }) : null,
          c2 ? h(
            "div",
            { class: "wz-gl-bar" },
            waiting ? h("span", { class: "wait", text: `Waiting for approval: ${c2.what}` }) : null,
            button(waiting ? "Take it back" : "Clear", () => run("Removing\u2026", async () => {
              got3(await ownEditCancel(e.id));
              ed = blank(post);
              note = "";
            }), { title: waiting ? "Keep the post as it is" : "Clear this message" })
          ) : null,
          problem ? h("div", { class: "wz-gl-issues", text: problem }) : null,
          ctx.editBox(ed, post, { artOnly: true, live, zoom: e.parts.length > 3 ? 1.15 : 1.5, note: "Click any part of a card to change it. Your edit is checked first: until then the post stays as it is, and it keeps its votes.", reset: () => {
            ed = blank(post);
            draw2();
          }, close: false }),
          h(
            "div",
            { class: "wz-gl-bar wz-gl-revactions", style: { marginTop: "8px" } },
            send,
            h("input", { type: "text", maxLength: 300, placeholder: "What did you change, and why? (optional)", value: note, oninput: (x) => {
              note = x.target.value;
            } })
          )
        ].filter(Boolean));
        if (working) box.querySelectorAll("button, input, textarea, select").forEach((b) => {
          b.disabled = true;
        });
        box.scrollTop = at2;
        requestAnimationFrame(() => fitText(box));
      }
      draw2();
      box.querySelector("button").focus();
      const c = mine2(e.id);
      if (c && c.status === "pending") run("Loading\u2026", async () => {
        const r = await ownEditGet(e.id);
        ed = toForm(post, r.edits);
        note = r.note;
      });
    }
    function draftCard(p, parts, done) {
      const { box, close } = dialog("Edit card", done), was = { ...p }, i = parts.indexOf(p), post = { parts: parts.map((x) => x === p ? was : x) }, ed = blank(post);
      const live = () => {
        for (const k of ["name", "desc", "cost", "atk", "hp", "rarity", "soul", "art"]) p[k] = k in ed.parts[i] ? ed.parts[i][k] : was[k];
        p.rarityIcon = ed.parts[i].rarity ? null : was.rarityIcon;
        if (was.theme) p.theme = canHaveTheme(p.type, p.rarity) ? was.theme : null;
      };
      box.append(
        h("div", { class: "wz-gl-bar" }, h("b", { text: "Edit card" }), h("span", { class: "wz-gl-grow" }), button("Done", close, { primary: true })),
        h("div", { class: "wz-gl-edit" }, h("div", { class: "wz-gl-note", text: "Click any part of the card to change it." }), h("div", { class: "wz-gl-oncards" }, ctx.onCards(ed, post, { artOnly: true, live, zoom: 1.5 })[i]))
      );
      box.querySelector("button").focus();
    }
    let list2 = [];
    const got2 = {}, busy = {}, reason = {}, adjust = {};
    let blocks = null;
    const loadBlocks = () => {
      if (!blocks) {
        blocks = /* @__PURE__ */ new Set();
        getBossRegistry().then((r) => {
          blocks = new Set(r.cards.map((c) => c.key));
          ctx.render();
        }, () => {
        });
      }
    };
    function load2(x) {
      if (got2[x.id] && got2[x.id].at === x.at) return;
      got2[x.id] = { at: x.at };
      reviewChange(ctx.adminKey(), x.id).then((r) => {
        got2[x.id] = { at: x.at, r };
        if (r.at !== x.at) x.at = got2[x.id].at = r.at;
        return Promise.all(r.post.parts.map(async (c, i) => r.edits.parts[i] && await bossSig(c) !== await bossSig(ctx.editedPart(c, r.edits.parts[i]))));
      }).then((s) => {
        got2[x.id].sigs = s;
        ctx.render();
      }, (e) => {
        got2[x.id].error = ctx.errText(e);
        ctx.render();
      });
    }
    async function act(x, approve) {
      const { r } = got2[x.id];
      const own = approve && adjust[x.id] ? ctx.editsFrom(adjust[x.id], r.post) : null;
      if (approve && adjust[x.id] && !own) return ctx.say("Nothing is different from the post any more. Press Don't accept instead.");
      busy[x.id] = approve ? "Accepting\u2026" : "Refusing\u2026";
      ctx.render();
      try {
        await reviewChangeDecide(ctx.adminKey(), x.id, approve, r.at, reason[x.id], own && JSON.stringify(own) !== JSON.stringify(ctx.editsFrom(toForm(r.post, r.edits), r.post)) ? own : null);
        if (approve) ctx.accepted(x.id, (own || r.edits).parts || []);
        list2 = list2.filter((y) => y !== x);
        delete got2[x.id];
        delete adjust[x.id];
        delete reason[x.id];
        ctx.say(approve ? `Changed "${x.title}". The gallery can take a few minutes to show it everywhere.` : `"${x.title}" stays as it was.`);
        if (approve) ctx.changedGallery();
      } catch (e) {
        if (e.code === "changed") {
          delete got2[x.id];
          delete adjust[x.id];
        }
        ctx.say(`Couldn't do that: ${ctx.errText(e)}`);
      }
      delete busy[x.id];
      ctx.render();
    }
    const diff = (a, b) => Object.keys(LABEL).filter((k) => (a[k] ?? "") !== (b[k] ?? "")).map((k) => h("div", {}, h("b", { text: `${LABEL[k]}: ` }), h("del", { text: String(a[k] ?? "") || "(none)" }), " \u2192 ", h("ins", { text: String(b[k] ?? "") || "(none)" })));
    function one(x) {
      load2(x);
      const g = got2[x.id] || {};
      const { r } = g;
      const head = h("div", { class: "wz-gl-revmeta" }, h("b", { text: x.title }), h("span", { class: "dim", text: ` \xB7 by ${x.author} \xB7 #${x.id} \xB7 ${new Date(x.at).toLocaleString()} \xB7 changes: ${x.what}` }));
      if (!r) return h("div", { class: "wz-gl-revpost" }, head, h("p", { class: "wz-gl-note", text: g.error ? `Couldn't load it: ${g.error}` : "Loading\u2026" }));
      const ed = adjust[x.id];
      const pairs = h("div", {});
      const accept = button("", () => act(x, true), { primary: true }), refuse = button("Don't accept", () => act(x, false), { title: "The post stays as it was" });
      accept.textContent = busy[x.id] || (ed ? "Accept my version" : "Accept");
      const edits = () => ed ? ctx.editsFrom(ed, r.post) || { parts: [] } : r.edits, title = h("div", {}), whats = r.post.parts.map(() => h("div", { class: "what" }));
      const live = () => {
        const now = edits();
        title.replaceChildren(...now.title && now.title !== r.post.title && r.post.kind === "set" ? [h("div", { class: "wz-gl-pair" }, h("div", { class: "what" }, h("b", { text: "Set name: " }), h("del", { text: r.post.title }), " \u2192 ", h("ins", { text: now.title })))] : []);
        r.post.parts.forEach((c, i) => whats[i].replaceChildren(...!now.parts[i] ? [h("span", { class: "dim", text: "No change" })] : [
          ...diff(c, ctx.editedPart(c, now.parts[i])),
          now.parts[i].art ? h("div", {}, h("b", { text: "New art" })) : null,
          c.dc && c.dc.id && now.parts[i].desc !== void 0 ? h("div", { class: "wz-gl-blockwarn", text: "\u26A0 This card is played with its own blocks. A new text doesn't change what it does." }) : blocks && blocks.has(`${x.id}:${i}`) && (ed || g.sigs && g.sigs[i]) ? h("div", { class: "wz-gl-blockwarn", text: "\u26A0 This card is played in matches. Its name, text and numbers change there too. What it does only changes when it's made again." }) : null
        ].filter(Boolean)));
      };
      const draw2 = () => {
        const now = edits(), after = r.post.parts.map((c, i) => ctx.editedPart(c, now.parts[i])), cards2 = ed ? ctx.onCards(ed, r.post, { artOnly: true, live, zoom: 1.1 }) : after.map((c) => h("div", { class: "wz-gl-zoom" }, tile(c, after)));
        pairs.replaceChildren(title, ...r.post.parts.map((c, i) => !ed && !now.parts[i] ? null : h(
          "div",
          { class: "wz-gl-pair" },
          h("div", { class: "side" }, h("div", { class: "wz-gl-zoom" }, tile(c, r.post.parts)), "Now"),
          h("span", { class: "arrow", text: "\u2192" }),
          h("div", { class: "side" }, cards2[i], ed ? "After (click it to change it)" : "After"),
          whats[i]
        )).filter(Boolean));
        live();
        requestAnimationFrame(() => fitText(pairs));
      };
      draw2();
      accept.disabled = refuse.disabled = !!busy[x.id];
      return h(
        "div",
        { class: "wz-gl-revpost" },
        head,
        r.note ? h("p", { class: "wz-gl-note", text: `${x.author} says: ${r.note}` }) : null,
        r.stale ? h("p", { class: "wz-gl-note", text: "You changed this post after they sent this. Only what they changed is replaced." }) : null,
        pairs,
        ed ? ctx.editBox(ed, r.post, { cards: false, live, note: "Your version of their edit. They get a note saying what changed.", reset: () => {
          adjust[x.id] = toForm(r.post, r.edits);
          ctx.render();
        }, resetLabel: "Back to theirs", close: () => {
          delete adjust[x.id];
          ctx.render();
        } }) : null,
        h(
          "div",
          { class: "wz-gl-bar wz-gl-revactions" },
          accept,
          refuse,
          h("input", { type: "text", maxLength: 300, placeholder: "Reason (optional; sent to them as a note)", value: reason[x.id] || "", oninput: (e) => {
            reason[x.id] = e.target.value;
          } }),
          button("Note\u2026", () => ctx.noteOn({ id: x.id, title: x.title }), { title: "Ask the author something before deciding" }),
          ed ? null : button("Adjust\u2026", () => {
            adjust[x.id] = toForm(r.post, r.edits);
            ctx.render();
          }, { title: "Change their edit before accepting it" })
        )
      );
    }
    function view(refresh) {
      loadBlocks();
      return h(
        "div",
        {},
        h("div", { class: "wz-gl-bar" }, h("b", { text: `${list2.length} edit${list2.length === 1 ? "" : "s"} waiting` }), h("span", { class: "wz-gl-grow" }), button("\u21BB Refresh", refresh)),
        h("p", { class: "wz-gl-note", text: "Edits authors want on posts that are in the gallery. Nothing changes until you accept." }),
        h("div", { class: "wz-gl-revposts" }, list2.map(one))
      );
    }
    return { ownButton: ownButton2, draftCard, view, count: () => list2.length, setWaiting(l) {
      list2 = Array.isArray(l) ? l : [];
    } };
  }

  // ../../home/claude/wizascript/packages/deltacards/decks/store.js
  var PREFIX2 = "underscript.plugin.Wizascript.deltacards.decks.";
  var KEY3 = PREFIX2 + "saved";
  var ME = PREFIX2 + "me";
  var OLD_KEY2 = "wzDcDecks.v1";
  function user(W) {
    const id = Number(W.selfId);
    if (Number.isInteger(id) && id > 0) {
      if (localStorage.getItem(ME) !== String(id)) localStorage.setItem(ME, String(id));
      return String(id);
    }
    return localStorage.getItem(ME) || "any";
  }
  function readStore() {
    try {
      return JSON.parse(localStorage.getItem(KEY3) || localStorage.getItem(OLD_KEY2)) || {};
    } catch (e) {
      return {};
    }
  }
  function mine(W, s) {
    const id = user(W);
    if (id !== "any" && s.any && !s[id]) {
      s[id] = s.any;
      delete s.any;
    }
    const u = s[id] = s[id] || {};
    u.working = u.working || {};
    u.slots = u.slots || {};
    return u;
  }
  function savedDecks(W) {
    const u = mine(W, readStore());
    const out = [];
    for (const [soul, d] of [...Object.entries(u.working), ...Object.entries(u.slots).flatMap(([s, x]) => Object.values(x || {}).map((d2) => [s, d2]))]) if (isDeck(d)) out.push({ ...d, soul });
    return out;
  }
  var isDeck = (d) => !!(d && Array.isArray(d.cards) && Array.isArray(d.artifacts) && (d.cards.length || d.artifacts.length));

  // ../../home/claude/wizascript/packages/card-maker/gallery/collect.js
  var COLLECT_CSS = `
.wz-gl-col { display: flex; flex-direction: column; align-items: center; gap: 3px; }
.wz-gl-black { background: none; border: 1px solid #777; color: #bbb; font-size: 11px; line-height: 15px; padding: 0 5px; margin-left: 4px; cursor: pointer; white-space: nowrap; }
.wz-gl-black:hover { border-color: #fff; color: #fff; }
.wz-gl-black.on { border-color: #ff5b5b; color: #ff8585; }
.wz-gl-col > .wz-gl-black { margin: 0; }
.wz-gl-out { position: relative; }
.wz-gl-out > * { opacity: .5; }
.wz-gl-out::after { content: ""; position: absolute; left: 0; right: 0; top: 52%; height: 32%; background: url(/images/cardAssets/silence.png) center / contain no-repeat; pointer-events: none; }
.wz-gl-out.mid::after { top: 34%; }
.wz-gl-bulk { display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 8px; margin-bottom: 8px; font-size: 13px; line-height: 1.4; flex: none; }
`;
  var cards = (n) => `${n} card${n === 1 ? "" : "s"}`;
  function createCollect(ctx) {
    const st = { posts: null, used: /* @__PURE__ */ new Map(), loading: false };
    async function load2(force) {
      if (!ctx.on || st.loading || st.posts && !force) return;
      st.loading = true;
      try {
        const [view, index] = await Promise.all([readPool(), galleryIndex(force)]);
        const all = galleryCards(view, index);
        const posts = /* @__PURE__ */ new Map();
        for (const c of all) {
          if (!posts.has(c.post)) posts.set(c.post, /* @__PURE__ */ new Set());
          posts.get(c.post).add(c.n);
        }
        st.posts = posts;
        st.used = usedIn(savedDecks(ctx.page()), all);
      } catch (e) {
        console.warn("[Wizascript] Which cards can be played isn't known.", e);
      }
      st.loading = false;
      ctx.render();
    }
    const refs = (e) => st.posts && e.status === "approved" && st.posts.has(e.id) ? [...st.posts.get(e.id)].filter((n) => n < e.parts.length).map((n) => `${e.id}-${n}`) : [];
    const can = (e) => refs(e).length > 0;
    const isBlack = (e, black = readBlacklist()) => refs(e).some((r) => black.has(r));
    function put(list2, on, name) {
      setBlacklisted(list2, on);
      const decks = on ? Math.max(0, ...list2.map((r) => st.used.get(r) || 0)) : 0;
      const one = list2.length === 1;
      ctx.say(!on ? `${name || cards(list2.length)} ${one ? "is" : "are"} off your Blacklist.` : `${name || cards(list2.length)} ${one ? "is" : "are"} on your Blacklist: not in your decks, and random effects don't make ${one ? "it" : "them"}.${decks ? ` ${decks === 1 ? "One of your decks has" : `${decks} of your decks have`} ${one ? "it" : "some of them"}.` : ""}`);
      ctx.render();
    }
    const toggle = (list2, on, name, label, title) => h("button", { type: "button", class: `wz-gl-black${on ? " on" : ""}`, "aria-pressed": on ? "true" : "false", text: label, title, onclick: () => put(list2, !on, name) });
    function card(e, n, node) {
      if (!ctx.on) return node;
      load2();
      const ref = `${e.id}-${n}`;
      if (!refs(e).includes(ref)) return node;
      const on = readBlacklist().has(ref);
      const p = e.parts[n];
      const shown = on ? h("div", { class: `wz-gl-out${p.type === "Artifact" || p.picture ? " mid" : ""}` }, node) : node;
      return e.parts.length < 2 ? shown : h("div", { class: "wz-gl-col" }, shown, toggle([ref], on, `"${p.name}"`, on ? "Blacklisted" : "Blacklist", on ? "Take it off your Blacklist" : "Don't play with this card"));
    }
    function postButton(e) {
      if (!ctx.on) return null;
      load2();
      const list2 = refs(e);
      if (!list2.length) return null;
      const black = readBlacklist();
      const on = list2.every((r) => black.has(r));
      const set = e.parts.length > 1;
      if (set && list2.length < 2) return null;
      return toggle(list2, on, set ? null : `"${e.title || e.parts[0].name}"`, set ? on ? "Set blacklisted" : "Blacklist set" : on ? "Blacklisted" : "Blacklist", on ? `Take ${set ? "them" : "it"} off your Blacklist` : `Don't play with ${set ? "these cards" : "this card"}`);
    }
    function bulk(entries2, narrowed) {
      if (!ctx.on || !narrowed || !st.posts) return null;
      const list2 = entries2.flatMap(refs);
      if (!list2.length) return null;
      const black = readBlacklist();
      const off = list2.filter((r) => !black.has(r));
      const on = list2.filter((r) => black.has(r));
      return h(
        "div",
        { class: "wz-gl-bulk" },
        h("span", { text: `${cards(list2.length)} you can play with here${on.length ? `, ${on.length} blacklisted` : ""}:` }),
        off.length ? button(`Blacklist ${off.length === 1 ? "it" : `all ${off.length}`}`, () => put(off, true)) : null,
        on.length ? button(`Take ${on.length === 1 ? "it" : `all ${on.length}`} off`, () => put(on, false)) : null
      );
    }
    return { on: ctx.on, can, isBlack, count: () => readBlacklist().size, card, postButton, bulk, load: load2, refresh: () => {
      if (st.posts) load2(true);
    } };
  }

  // ../../home/claude/wizascript/packages/card-maker/gallery/flairs.js
  var FLAIR_MAX = 3;
  var FLAIRS = {
    up: [["fun", "Looks fun"], ["flavor", "Great flavor"], ["balanced", "Well balanced"], ["fresh", "Fresh idea"], ["combos", "Opens combos"], ["design", "Good design"]],
    down: [["unfun", "Unfun to face"], ["offtheme", "Off-theme"], ["strong", "Too strong"], ["weak", "Too weak"], ["confusing", "Confusing"], ["similar", "Too similar"]]
  };
  var NAMES = new Map([...FLAIRS.up, ...FLAIRS.down]);
  var FLAIR_CSS = `
.wz-gl-flbtn { background: none; border: 0; padding: 0 2px; height: 16px; line-height: 0; color: #777; cursor: pointer; }
.wz-gl-flbtn:hover { color: #fff; }
.wz-gl-flbtn.on { color: var(--wz-gl-accent); }
.wz-gl-flbtn svg { width: 13px; height: 13px; fill: currentColor; vertical-align: top; margin-top: 1px; }
.wz-gl-flair { position: absolute; left: 50%; bottom: 24px; transform: translateX(-50%); z-index: 5; box-sizing: border-box; width: 226px; background: #000; border: 2px solid #fff; padding: 7px 8px 8px; font: 12px/16px Arial, sans-serif; color: #ddd; text-align: left; cursor: default; }
/* over the cards next to it, also while this one is hovered (which makes a layer of its own) */
.wz-gl-item:has(> .wz-gl-flair) { z-index: 6; }
.wz-gl-flair .t { display: flex; justify-content: space-between; margin-bottom: 6px; color: #fff; }
.wz-gl-flair .t i { font-style: normal; color: #999; }
.wz-gl-flair .g { display: grid; grid-template-columns: 1fr 1fr; gap: 5px; }
.wz-gl-flair .g button { background: #111; border: 1px solid #777; color: #ddd; padding: 4px 2px; font: 12px/15px Arial, sans-serif; cursor: pointer; white-space: nowrap; }
.wz-gl-flair .g button:hover:not(:disabled) { border-color: #fff; color: #fff; }
.wz-gl-flair .g button:disabled { opacity: .4; cursor: default; }
.wz-gl-flair.up .g button.on { background: #0f3a18; border-color: #3ee05a; color: #b9f5c3; }
.wz-gl-flair.down .g button.on { background: #431313; border-color: #ff4d4d; color: #f5b9b9; }
.wz-gl-flair .r { display: flex; justify-content: space-between; gap: 6px; }
.wz-gl-flair .c.up { color: #b9f5c3; } .wz-gl-flair .c.down { color: #f5b9b9; }
.wz-gl-flair .c b { display: block; font-weight: normal; color: #999; }
.wz-gl-flair .g.res { gap: 12px; }
`;
  var NS = "http://www.w3.org/2000/svg";
  function icon(d) {
    const s = document.createElementNS(NS, "svg"), p = document.createElementNS(NS, "path");
    s.setAttribute("viewBox", "0 0 13 13");
    s.setAttribute("aria-hidden", "true");
    p.setAttribute("d", d);
    p.setAttribute("fill-rule", "evenodd");
    s.append(p);
    return s;
  }
  var TAG2 = "M1 1h5.5L12.5 7 7 12.5 1 6.5zM3.8 2.6a1.2 1.2 0 1 0 .01 0z";
  var BARS = "M1 1.5h11v2.4H1zM1 5.3h7.5v2.4H1zM1 9.1h4.5v2.4H1z";
  function createFlairs(ctx) {
    let open = null;
    const results = /* @__PURE__ */ new Map();
    const side = (id) => ctx.votes()[id] === 1 ? "up" : ctx.votes()[id] === -1 ? "down" : null;
    const inside = (t) => t && t.closest && t.closest(".wz-gl-flair, .wz-gl-flbtn, .wz-gl-vote");
    const outside = (ev) => {
      const t = ev.composedPath ? ev.composedPath()[0] : ev.target;
      if (!inside(t)) close(true);
    };
    const esc2 = (ev) => {
      if (ev.key === "Escape" && open) {
        ev.stopPropagation();
        close(true);
      }
    };
    function show(id, kind) {
      open = { id, kind };
      ctx.hideHover();
      document.addEventListener("pointerdown", outside, true);
      document.addEventListener("keydown", esc2, true);
    }
    function close(redraw) {
      if (!open) return;
      open = null;
      document.removeEventListener("pointerdown", outside, true);
      document.removeEventListener("keydown", esc2, true);
      if (redraw) document.querySelectorAll(".wz-gl-flair").forEach((x) => x.remove());
    }
    function fit2(box) {
      queueMicrotask(() => {
        if (!box.isConnected) return;
        let c = box.parentElement;
        while (c && c !== document.body && getComputedStyle(c).overflowX === "visible") c = c.parentElement;
        const b = box.getBoundingClientRect(), o = (c || document.body).getBoundingClientRect(), scale = b.width / box.offsetWidth || 1;
        const left = Math.max(o.left, 0) + 2, right = Math.min(o.right, innerWidth) - 2, top2 = Math.max(o.top, 0) + 2;
        const x = b.left < left ? left - b.left : b.right > right ? right - b.right : 0, y = b.top < top2 ? top2 - b.top : 0;
        if (x || y) box.style.transform = `translate(calc(-50% + ${x / scale}px), ${y / scale}px)`;
      });
      return box;
    }
    const is = (e, kind) => !!open && open.id === e.id && open.kind === kind;
    const picks = (e) => e.status === "approved" && !e.mine && !!side(e.id);
    const sees = (e) => e.status === "approved" && (e.mine || !!ctx.staffKey());
    async function load2(e) {
      const had = results.get(e.id);
      if (had && had.data && Date.now() - had.at < 3e4) return;
      try {
        results.set(e.id, { at: Date.now(), data: await postFlairs(e.id, e.mine ? null : ctx.staffKey()) });
      } catch (x) {
        results.set(e.id, { at: 0, error: ctx.errText(x) });
      }
      if (is(e, "why")) ctx.render();
    }
    function picker(e) {
      const s = side(e.id), mine2 = ctx.flairs()[e.id] || [];
      return h(
        "div",
        { class: `wz-gl-flair ${s}`, role: "group", "aria-label": "Flairs" },
        h("div", { class: "t" }, h("span", { text: s === "up" ? "What do you like?" : "What's wrong with it?" }), h("i", { text: mine2.length ? `${mine2.length} of ${FLAIR_MAX}` : "optional" })),
        h("div", { class: "g" }, FLAIRS[s].map(([k, name]) => {
          const on = mine2.includes(k);
          return h("button", {
            type: "button",
            class: on ? "on" : "",
            "aria-pressed": String(on),
            disabled: !on && mine2.length >= FLAIR_MAX,
            text: name,
            onclick: () => {
              ctx.set(e.id, ctx.votes()[e.id], FLAIRS[s].map((x) => x[0]).filter((x) => x === k ? !on : mine2.includes(x)));
              ctx.render();
            }
          });
        }))
      );
    }
    function why(e) {
      const r = results.get(e.id), d = r && r.data;
      const col = (s, title) => h("div", { class: `c ${s}` }, h("b", { text: title }), d[s].length ? d[s].map(([k, n]) => h("div", { class: "r" }, h("span", { text: NAMES.get(k) || k }), h("span", { text: String(n) }))) : h("div", { text: "-" }));
      return h(
        "div",
        { class: "wz-gl-flair why", role: "group", "aria-label": "Why people voted" },
        h("div", { class: "t" }, h("span", { text: "Why people voted" })),
        d ? d.up.length || d.down.length ? h("div", { class: "g res" }, col("up", "\u25B2 Top 3"), col("down", "\u25BC Top 3")) : h("div", { text: "Nobody picked a flair yet." }) : h("div", { text: r ? r.error : "Loading\u2026" })
      );
    }
    return {
      // After a click on ▲ or ▼: v is the vote now (0: taken back).
      voted(e, v) {
        close(false);
        if (v && !e.mine) show(e.id, "pick");
      },
      closed: () => close(false),
      // In the votes row, right of the arrows.
      buttons(e) {
        const mine2 = ctx.flairs()[e.id] || [];
        const toggle = (kind) => () => {
          const was = is(e, kind);
          close(false);
          if (!was) {
            show(e.id, kind);
            if (kind === "why") load2(e);
          }
          ctx.render();
        };
        return [
          picks(e) ? h("button", { type: "button", class: `wz-gl-flbtn${mine2.length ? " on" : ""}`, title: mine2.length ? `Your flairs: ${mine2.map((k) => NAMES.get(k) || k).join(", ")}` : "Say why you voted that way (optional)", "aria-label": "Your flairs", onclick: toggle("pick") }, icon(TAG2)) : null,
          sees(e) ? h("button", { type: "button", class: "wz-gl-flbtn why", title: "Why people voted: the top 3 flairs of each side", "aria-label": "Why people voted", onclick: toggle("why") }, icon(BARS)) : null
        ];
      },
      box: (e) => is(e, "pick") && picks(e) ? fit2(picker(e)) : is(e, "why") && sees(e) ? fit2(why(e)) : null
    };
  }

  // ../../home/claude/wizascript/packages/card-maker/gallery/markup.js
  var clean = (n) => String(n || "").replace(/[​-‍⁠﻿]/g, "").trim();
  var page = (k) => {
    try {
      const l = (typeof unsafeWindow !== "undefined" ? unsafeWindow : globalThis)[k];
      return Array.isArray(l) ? l.map((c) => clean(c && c.name)) : [];
    } catch (e) {
      return [];
    }
  };
  var SKIP = new Set([...KEYWORDS, ...TRIBES2, ...TRIBES2.map((t) => t + "s"), ...Object.keys(BASE_WORD_COLORS), "SWITCH", "Artifact", "Spell", "Monster", "Enchantment", "Card", "Deck", "Hand", "Turn", "Soul", "Gold"].map((x) => x.toLowerCase()));
  function possibleNames(text, known, auto = []) {
    const skip = new Set(auto.map((n) => clean(n).toLowerCase()));
    const byName = /* @__PURE__ */ new Map();
    for (const n of known) {
      const k = clean(n.name);
      if (k.length > 1 && !/[<>{}[\]_\\]/.test(k) && /\p{Lu}/u.test(k) && !SKIP.has(k.toLowerCase()) && !skip.has(k.toLowerCase()) && !byName.has(k)) byName.set(k, !!n.underline);
    }
    if (!byName.size || !text) return [];
    const blank2 = (m) => " ".repeat(m.length);
    let t = String(text).replace(/\\[A-Za-z0-9-]+/g, blank2).replace(/\{\{[^}]*\}\}|\{[^{}]*\}/g, blank2).replace(/_[^\n]+?_/g, blank2);
    for (const n of [...skip].sort((a, b) => b.length - a.length)) if (n) t = t.replace(new RegExp(escapeRegExp(n), "gi"), blank2);
    const re = new RegExp(`(?<![\\p{L}\\p{N}_])(${[...byName.keys()].sort((a, b) => b.length - a.length).map(escapeRegExp).join("|")})s?(?![\\p{L}\\p{N}_])`, "gu");
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    for (const m of t.matchAll(re)) if (!seen.has(m[1])) {
      seen.add(m[1]);
      out.push({ text: text.slice(m.index, m.index + m[0].length), at: m.index, underline: byName.get(m[1]) });
    }
    return out;
  }
  var unmarkedNames = (text, names, auto) => possibleNames(
    text,
    [...page("allCards").filter((n) => !/\s/.test(n)).map((name) => ({ name })), ...page("allArtifacts").map((name) => ({ name, underline: true })), ...names],
    [...gameCardNames(), ...auto]
  );

  // ../../home/claude/wizascript/packages/card-maker/gallery/card-editor.js
  var CARD_EDITOR_CSS = `
.wz-gl-oncards { display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; padding: 8px 0; }
.wz-gl-oncard { flex: none; user-select: none; position: relative; }
.wz-gl-oncard .wz-gl-bg, .wz-gl-oncard .wz-gl-shade, .wz-gl-oncard .wz-gl-frame, .wz-gl-oncard i, .wz-gl-oncard .wz-gl-powers, .wz-gl-oncard .wz-gl-tribes, .wz-gl-oncard .wz-gl-theme { pointer-events: none; }
.wz-gl-oncard [data-spot] { cursor: text; }
.wz-gl-oncard [data-spot=art], .wz-gl-oncard [data-spot=rarity] { cursor: pointer; }
.wz-gl-oncard [data-spot]:hover, .wz-gl-oncard [data-spot]:focus-visible { outline: 1px solid rgba(255, 255, 255, .65); outline-offset: -1px; }
.wz-gl-oncard .wz-gl-rar[data-spot]:hover { outline: none; filter: drop-shadow(0 0 3px #fff); }
.wz-gl-oncard .wz-gl-noart { background: #000; color: #888; display: flex; align-items: center; justify-content: center; font-size: 11px; }
.wz-gl-oncard .t-enchant .wz-gl-noart { top: 54px; height: 18px; background: none; }
.wz-gl-oncard .wz-gl-plus { right: 10px; top: 56px; width: 18px; height: 18px; z-index: 7; border-radius: 9px; background: #999; border: 1px solid #fff; color: #fff; font: bold 15px/15px Arial, sans-serif; }
.wz-gl-oncard .wz-gl-plus:hover { filter: drop-shadow(0 0 4px #fff); }
.wz-gl-rarbox:empty:after { content: "?"; color: #888; font-size: 16px; }
.wz-gl-rarbox img { width: 24px; height: 24px; display: block; }
.wz-gl-bub [data-pick]:empty:after { content: attr(title); font-size: 9px; }
.wz-gl-oncard .wz-gl-text:empty, .wz-gl-oncard .wz-gl-dim { color: #777; }
.wz-gl-oncard .wz-gl-artname, .wz-gl-oncard .wz-gl-arttext { position: relative; }
.wz-gl-card .wz-gl-in, .wz-gl-artifact .wz-gl-in { position: absolute !important; inset: 0; width: 100% !important; height: 100% !important; box-sizing: border-box; margin: 0; padding: 0 4px; border: 1px solid #fff; border-radius: 0; outline: none; background: #000 !important; color: inherit; font: inherit; text-align: inherit; box-shadow: none; resize: none; user-select: text; -moz-appearance: textfield; appearance: textfield; }
.wz-gl-in::placeholder { color: inherit; opacity: .45; }
.wz-gl-in::-webkit-inner-spin-button, .wz-gl-in::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
.wz-gl-card textarea.wz-gl-in, .wz-gl-artifact textarea.wz-gl-in { border: 0; padding: 1px 3px; font-size: 12px; line-height: 1.4; white-space: pre-wrap; overflow: auto; }
.wz-gl-bub { position: fixed; z-index: 2147481100; box-sizing: border-box; max-width: min(290px, 94vw); background: #333; color: #fff; border-radius: 4px; padding: 7px 10px; font: 12px/1.45 ${CARD_FONT}; text-align: center; user-select: none; }
.wz-gl-bub:before { content: ""; position: absolute; border: 7px solid transparent; }
.wz-gl-bub.right:before { left: -14px; top: var(--arrow, 12px); border-right-color: #333; }
.wz-gl-bub.left:before { right: -14px; top: var(--arrow, 12px); border-left-color: #333; }
.wz-gl-bub hr { border: 0; border-top: 1px solid #ccc; margin: 6px 0; }
.wz-gl-bub .row { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px 6px; }
.wz-gl-bub .row + .row { margin-top: 5px; }
.wz-gl-bub .row img { position: static; width: 24px; height: 24px; image-rendering: pixelated; }
.wz-gl-bub [data-pick] { cursor: pointer; }
.wz-gl-bub [data-pick]:hover { filter: drop-shadow(0 0 2px #fff); }
.wz-gl-bub [data-pick].on { text-decoration: underline; }
.wz-gl-bub [data-pick].on img { filter: drop-shadow(0 0 5px yellow); }
.wz-gl-bub .how { display: grid; grid-template-columns: auto auto auto; gap: 5px 8px; text-align: left; justify-content: center; }
.wz-gl-bub .bad { color: #ffb4b4; }
.wz-gl-settitle { align-self: center; cursor: text; color: #ffd84a; font: 17px/24px ${CARD_FONT}; min-height: 24px; text-align: center; }
.wz-gl-settitle:hover { outline: 1px solid rgba(255, 255, 255, .5); }
.wz-gl-settitle input { background: #000 !important; color: #ffd84a !important; border: 1px solid #fff; font: inherit; text-align: center; width: 320px; max-width: 80vw; height: 24px; box-sizing: border-box; }
`;
  var SOULS3 = ["KINDNESS", "DETERMINATION", "PATIENCE", "BRAVERY", "INTEGRITY", "PERSEVERANCE", "JUSTICE", "SWITCH"];
  var LEVELS = ["TOKEN", "BASE", "COMMON", "RARE", "EPIC", "LEGENDARY", "DETERMINATION"];
  var SETS = ["BASE", "DELTARUNE", "UTY"];
  var MAX_ART = 150 * 1024;
  var CLASS = { name: ".wz-gl-name", cost: ".wz-gl-cost", atk: ".wz-gl-atk", hp: ".wz-gl-hp", desc: ".wz-gl-text", art: ".wz-gl-art", rarity: ".wz-gl-rar" };
  var ARTIFACT = { name: ".wz-gl-artname", desc: ".wz-gl-arttext", art: ".wz-gl-icon", rarity: ".wz-gl-rarity" };
  var LABEL2 = { name: "Name", cost: "Cost", atk: "ATK", hp: "HP", desc: "Text", art: "Art", rarity: "Rarity" };
  var switchName = () => h("b", { class: "wz-gl-switch", text: "SWITCH" });
  var bub = null;
  function hideBubble() {
    if (!bub) return;
    clearInterval(bub.watch);
    removeEventListener("scroll", bub.place, true);
    removeEventListener("resize", bub.place);
    bub.el.remove();
    bub = null;
  }
  function showBubble(owner, spot, near, content) {
    hideBubble();
    const el2 = h("div", { class: "wz-gl-bub", onmousedown: (e) => e.preventDefault() }, content);
    const place = () => {
      const card = owner.getBoundingClientRect(), at2 = near().getBoundingClientRect(), W = el2.offsetWidth, H2 = el2.offsetHeight;
      const mid = at2.top + at2.height / 2;
      let side = "right", x = card.right + 10, y = Math.max(6, Math.min(mid - 22, innerHeight - H2 - 6));
      if (x + W > innerWidth - 4) {
        side = "left";
        x = card.left - W - 10;
      }
      if (x < 4) {
        side = "below";
        x = Math.max(4, Math.min(card.left + card.width / 2 - W / 2, innerWidth - W - 4));
        y = at2.bottom + 8 + H2 > innerHeight ? Math.max(4, at2.top - H2 - 8) : at2.bottom + 8;
      }
      el2.className = `wz-gl-bub ${side}`;
      el2.style.left = `${x}px`;
      el2.style.top = `${y}px`;
      el2.style.setProperty("--arrow", `${Math.max(6, Math.min(mid - y - 7, H2 - 20))}px`);
    };
    document.body.appendChild(el2);
    place();
    addEventListener("scroll", place, true);
    addEventListener("resize", place);
    bub = { el: el2, spot, owner, place, watch: setInterval(() => {
      if (!owner.isConnected) hideBubble();
    }, 300) };
    return el2;
  }
  function cardEditors(ed, post, opts) {
    const now = (i) => opts.editedPart(post.parts[i], ed.parts[i]);
    const all = () => post.parts.map((_, i) => now(i));
    const list2 = post.parts.map((_, i) => one(i));
    function set(i, k, v) {
      const e = ed.parts[i], was = post.parts[i][k];
      if (v === was || (v === null || v === "") && (was === void 0 || was === null || was === "")) delete e[k];
      else e[k] = v;
      if (opts.live) opts.live();
    }
    function one(i) {
      const type = post.parts[i].type, el2 = h("div", { class: "wz-gl-oncard", style: { zoom: String(opts.zoom || 1.35) } });
      let active = null, timer = null, problem = "";
      const spot = (k) => el2.querySelector(`[data-spot="${k}"]`);
      function draw2() {
        const parts = all(), c = parts[i], t = tile(c, parts), isPic = !!c.picture;
        el2.replaceChildren(t);
        el2.querySelectorAll(".wz-gl-theme").forEach((x) => x.remove());
        const mark = (x, k) => {
          x.dataset.spot = k;
          x.tabIndex = 0;
          x.setAttribute("role", "button");
          x.setAttribute("aria-label", `Change ${LABEL2[k]}`);
        };
        if (isPic) return mark(t, "art");
        const map = type === "Artifact" ? ARTIFACT : CLASS;
        if (type !== "Artifact") {
          if (!c.art) t.append(h("div", { class: "wz-gl-art wz-gl-noart", text: "Click to add art" }));
          else if (type === "Enchantment") {
            t.append(h("div", { class: "wz-gl-plus", text: "+", "data-plus": "1" }));
          }
          if (type !== "Enchantment") {
            const img = t.querySelector(".wz-gl-rar"), r = h("div", { class: "wz-gl-rar wz-gl-rarbox" });
            if (img) {
              img.className = "";
              r.append(img);
            }
            t.append(r);
          }
        } else t.querySelector(".wz-gl-icon").style.visibility = "";
        for (const [k, css] of Object.entries(map)) {
          const x = k === "art" ? t.querySelector("[data-plus]") || t.querySelector(".wz-gl-noart") || t.querySelector(css) : t.querySelector(css);
          if (x && !(type === "Enchantment" && (k === "cost" || k === "rarity"))) mark(x, k);
        }
        if (!c.desc) {
          const d = spot("desc");
          if (d) {
            d.classList.add("wz-gl-dim");
            (d.firstElementChild || d).textContent = "Click to write its text";
          }
        }
        requestAnimationFrame(() => fitText(el2));
      }
      function commit() {
        if (!active) return;
        active = null;
        hideBubble();
        list2.forEach((x) => {
          if (x === el2 || !x.querySelector(".wz-gl-in")) x.wzDraw();
        });
      }
      function open(k) {
        const c = now(i);
        problem = "";
        if (k === "art") return choose();
        if (k === "rarity") return menu(k);
        const box = spot(k);
        if (!box) return;
        const before = ed.parts[i][k], num = k === "cost" || k === "atk" || k === "hp", has = k in ed.parts[i], base = num ? c[k] : null;
        const typed = (v) => {
          if (num) {
            const n = parseInt(v, 10);
            set(i, k, Number.isInteger(n) ? Math.max(0, Math.min(99, n)) : base);
          } else if (k === "name") set(i, k, v.trim() || (post.parts[i].name || ""));
          else set(i, k, v.trim());
        };
        const field = h(k === "desc" ? "textarea" : "input", {
          class: "wz-gl-in",
          "aria-label": LABEL2[k],
          ...num ? { type: "number", min: 0, max: 99, placeholder: String(c[k] ?? "") } : k === "name" ? { type: "text", maxLength: 40, value: c.name || "" } : { maxLength: 600, text: c.desc || "" },
          oninput: () => {
            typed(field.value);
            if (k === "desc") textBubble(field);
          },
          onblur: () => {
            if (active && active.field === field) commit();
          },
          onkeydown: (e) => {
            e.stopPropagation();
            if (e.key === "Escape") {
              if (has) ed.parts[i][k] = before;
              else delete ed.parts[i][k];
              if (opts.live) opts.live();
              commit();
            } else if (e.key === "Enter" && k !== "desc") {
              e.preventDefault();
              commit();
            } else if (e.key === "Tab") {
              const order = ["name", "cost", "desc", "atk", "hp"].filter(spot), to = order[order.indexOf(k) + (e.shiftKey ? -1 : 1)];
              if (to) {
                e.preventDefault();
                commit();
                open(to);
              }
            }
          }
        });
        for (const ev of ["keyup", "keypress"]) field.addEventListener(ev, (e) => e.stopPropagation());
        if (k === "name" && c.type === "Spell") field.style.color = isSwitchSoul(c.soul) ? "#fff" : SPECIAL[c.soul] || "";
        if (!box.classList.contains("wz-gl-text")) box.style.fontSize = k === "name" ? "12px" : "";
        else box.style.fontSize = "12px";
        box.classList.remove("wz-gl-dim");
        box.replaceChildren(field);
        box.removeAttribute("tabindex");
        active = { field, k };
        field.focus();
        if (k === "name") {
          field.select();
          if (c.type === "Spell") soulBubble(field);
        }
        if (k === "desc") {
          field.setSelectionRange(field.value.length, field.value.length);
          textBubble(field);
          if (opts.names) wait(field, 0);
        }
      }
      const wait = (field, n) => {
        if (n < 9 && active && active.field === field) {
          if (opts.names().length) textBubble(field);
          else setTimeout(() => wait(field, n + 1), 700);
        }
      };
      function textBubble(field) {
        const auto = post.parts.filter((_, j) => j !== i).map((_, j) => now(j < i ? j : j + 1).name);
        const found2 = opts.names ? unmarkedNames(field.value, opts.names(), auto).slice(0, 8) : [];
        const how = (code, looks) => [h("span", { text: code }), "\u2192", h("span", { html: formatText(looks || code) })];
        const put = (f) => {
          const [a, b] = f.underline ? ["_", "_"] : ["{", "}"], v = field.value;
          if (v.length + 2 > 600) return;
          field.value = v.slice(0, f.at) + a + f.text + b + v.slice(f.at + f.text.length);
          field.focus();
          set(i, "desc", field.value.trim());
          textBubble(field);
        };
        showBubble(el2, "desc", () => field, [
          h("div", { text: "Information" }),
          h("hr"),
          found2.length ? [h("div", { class: "row" }, "Mark as a name:", found2.map((f) => h("span", { "data-pick": f.text, style: f.underline ? { textDecoration: "underline" } : { color: SPECIAL.PATIENCE }, text: f.text, title: f.underline ? `_${f.text}_` : `{${f.text}}`, onclick: () => put(f) }))), h("hr")] : null,
          h("div", { class: "how" }, how("{Card Name}"), how("_Quest Name_"), how("[[Left]] [[Right]]"), how("{red;text}"), how("\\Magic")),
          h("hr"),
          h("div", { html: formatText("Keywords, tribes, souls and stats get their look by themselves: Magic, Taunt, PATIENCE, DMG, +1/+1") })
        ]);
      }
      function soulBubble(field) {
        const cur = () => String(now(i).soul || "").toUpperCase();
        const items = [["", h("span", { text: "NONE" })], ...SOULS3.map((s) => [s, s === "SWITCH" ? switchName() : h("span", { style: { color: SPECIAL[s] }, text: s })])];
        const row = h("div", { class: "row" }, items.map(([s, x]) => h("span", { "data-pick": s || "NONE", class: cur() === s ? "on" : "", onclick: () => {
          set(i, "soul", s || null);
          field.style.color = s === "SWITCH" ? "#fff" : SPECIAL[s] || "";
          field.focus();
          soulBubble(field);
        } }, x)));
        showBubble(el2, "name", () => field, [h("div", { text: "Choose a Soul:" }), h("hr"), row]);
      }
      function menu(k) {
        const c = now(i);
        if (bub && bub.owner === el2 && bub.spot === k && !problem) return;
        if (k === "rarity") {
          const cur = String(c.rarity || "").toUpperCase(), pick = (r) => {
            set(i, "rarity", r);
            hideBubble();
            draw2();
          };
          const rows = type === "Artifact" ? [["COMMON", "RARE", "EPIC", "LEGENDARY"]] : SETS.map((s) => LEVELS.map((l) => `${s}_${l}`));
          showBubble(el2, k, () => spot(k) || el2, [h("div", { text: "Choose a Rarity:" }), h("hr"), rows.map((r) => h("div", { class: "row" }, r.map((x) => {
            const icon2 = type === "Artifact" ? h("span", { style: { color: rarityColor(x) }, text: x }) : rarityImage(x) || x;
            return h("span", { "data-pick": x, class: cur === x || type === "Artifact" && cur.split("_").pop() === x ? "on" : "", title: x.replace("_", " "), onclick: () => pick(x) }, icon2);
          })))]);
        } else {
          const changed4 = ed.parts[i].art || ed.parts[i].picture;
          showBubble(el2, k, () => spot(k) || el2, [
            c.picture && opts.artOnly ? h("div", { text: "This one is only a picture. Click it to add its art, and it becomes a card you can change." }) : h("div", { text: c.picture ? "Click to change the picture" : type === "Artifact" ? "Click to change the icon" : "Click to change the art" }),
            h("div", { style: { color: "#bbb" }, text: `PNG, up to 150 KB${type === "Monster" || type === "Spell" ? ", 160x90" : ""}` }),
            problem ? h("div", { class: "bad", text: problem }) : null,
            changed4 ? [h("hr"), h("span", { "data-pick": "back", text: "Put the old one back", onclick: () => {
              delete ed.parts[i].art;
              delete ed.parts[i].picture;
              if (opts.live) opts.live();
              hideBubble();
              draw2();
            } })] : null
          ]);
        }
      }
      function choose() {
        const input = h("input", { type: "file", accept: "image/png", style: { display: "none" }, onchange: async () => {
          const f = input.files[0];
          input.remove();
          if (!f) return;
          problem = f.type !== "image/png" ? "The picture must be a PNG." : f.size > MAX_ART ? "That picture is over 150 KB." : "";
          if (problem) return menu("art");
          const data = await new Promise((ok, no) => {
            const fr = new FileReader();
            fr.onload = () => ok(fr.result);
            fr.onerror = no;
            fr.readAsDataURL(f);
          });
          const flat = post.parts[i].picture && !opts.artOnly;
          delete ed.parts[i].art;
          delete ed.parts[i].picture;
          ed.parts[i][flat ? "picture" : "art"] = data;
          if (opts.live) opts.live();
          hideBubble();
          draw2();
        } });
        document.body.append(input);
        input.click();
        menu("art");
      }
      el2.addEventListener("mousedown", (e) => {
        const s = e.target.closest("[data-spot]");
        if (e.button || !s || active && active.field.contains(e.target)) return;
        e.preventDefault();
        const k = s.dataset.spot;
        if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
        commit();
        open(k);
      });
      el2.addEventListener("keydown", (e) => {
        const k = !active && e.target.dataset && e.target.dataset.spot;
        if (k && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          open(k);
        }
      });
      const away = () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          if (bub && bub.owner === el2 && !active && !bub.el.matches(":hover") && !el2.querySelector(`[data-spot="${bub.spot}"]:hover`)) hideBubble();
          else if (bub && bub.owner === el2 && !active) away();
        }, 250);
      };
      el2.addEventListener("mouseover", (e) => {
        const s = e.target.closest("[data-spot]"), k = s && s.dataset.spot;
        if ((k === "art" || k === "rarity") && !document.querySelector(".wz-gl-in")) {
          problem = "";
          menu(k);
          away();
        }
      });
      el2.wzDraw = draw2;
      draw2();
      return el2;
    }
    return list2;
  }
  function setTitle(ed, post, live) {
    const el2 = h("div", { class: "wz-gl-settitle", title: "Click to change the set's name", tabIndex: 0 });
    const draw2 = () => {
      el2.textContent = ed.title || post.title;
    };
    const open = () => {
      if (el2.firstElementChild) return;
      const before = ed.title;
      const f = h("input", {
        type: "text",
        maxLength: 40,
        value: ed.title || post.title,
        "aria-label": "Set name",
        oninput: () => {
          const v = f.value.trim();
          ed.title = v === post.title ? "" : v;
          live && live();
        },
        onblur: draw2,
        onkeydown: (e) => {
          e.stopPropagation();
          if (e.key === "Escape") {
            ed.title = before;
            live && live();
          }
          if (e.key === "Escape" || e.key === "Enter") {
            e.preventDefault();
            f.blur();
          }
        }
      });
      el2.replaceChildren(f);
      f.focus();
      f.select();
    };
    el2.addEventListener("click", open);
    el2.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && e.target === el2) {
        e.preventDefault();
        open();
      }
    });
    draw2();
    return el2;
  }

  // ../../home/claude/wizascript/packages/card-maker/gallery/panel.js
  var STYLE_ID = "wizascript-cardgallery-style";
  var TYPES2 = ["Monster", "Spell", "Enchantment", "Artifact"];
  var COLORS = ["#e6b422", "#4aa3df", "#e05a5a", "#5cc46a", "#b07de0", "#e08a3c", "#3cc8c0", "#d65ca8"];
  var TYPE_COLOR = { Monster: "#f0003c", Spell: "#41fcff", Enchantment: "#fca500", Artifact: "gold" };
  var SOURCE_LABEL = { feildmaster: "feildmaster's editor", sernon: "UC Editor", picture: "picture", deltacards: "Deltacards Editor" };
  var SIZES = [["small", "Small", 0.75, "Small cards"], ["medium", "Medium", 1, "Full-size cards"], ["large", "Large", 0, "Zoom cards to fill the width"]];
  var GAP = 10;
  var CSS3 = `
.wz-gl-panel { --wz-gl-z: .6; position: absolute; inset: 0; z-index: 7; overflow: auto; background: #0d0d0d; padding: 10px; display: none; user-select: text; font: 12px Arial, sans-serif; color: #fff; }
.wz-gl-panel.on { display: block; }
.wz-gl-panel.on.browse { display: flex; flex-direction: column; overflow: hidden; }
.wz-gl-panel.browse > .wz-gl-content { flex: 1 1 auto; min-height: 0; display: flex; flex-direction: column; }
.wz-gl-panel.browse > .wz-gl-content > .wz-gl-browse { flex: 1 1 auto; height: auto; }
.wz-gl-panel.browse > .wz-gl-content > .wz-gl-cv { flex: 1 1 auto; min-height: 0; }
.wz-gl-preview-as { background: #3a1f5a; border: 1px solid #b07de0; color: #e6d4ff; padding: 1px 4px 1px 8px; font-size: 11px; display: inline-flex; align-items: center; gap: 4px; }
.wz-gl-tokenwarn { border: 2px solid #e07a7a; background: #241010; padding: 8px 12px; margin: 0 0 12px; font-size: 14px; }
.wz-gl-viewas { margin: 0; font-weight: normal; display: flex; align-items: center; gap: 6px; }
.wz-gl-viewas select { height: 22px !important; flex: 1; }
/* Review: roomy, with a side menu (dev16) */
.wz-gl-rv { font-size: 14px; line-height: 1.45; }
.wz-gl-rv .wz-cm-btn { height: 28px; font-size: 13px; padding: 0 12px; }
.wz-gl-rv .wz-gl-note { font-size: 13px; }
.wz-gl-rv input[type="text"], .wz-gl-rv select { height: 28px !important; font-size: 13px !important; }
.wz-gl-rv .wz-gl-revpost { padding: 12px 14px; border-width: 2px; }
.wz-gl-rv .wz-gl-revmeta { font-size: 15px; margin-bottom: 10px; }
.wz-gl-rv .wz-gl-revactions .wz-cm-btn { height: 34px; padding: 0 22px; font-size: 14px; }
.wz-gl-rv .wz-gl-revlog { gap: 8px; font-size: 14px; }
.wz-gl-rv .wz-gl-scorebtn { width: 26px; height: 24px; font-size: 13px; }
.wz-gl-rside { display: grid; grid-template-columns: 190px minmax(0, 1fr); gap: 18px; align-items: start; }
.wz-gl-rmenu { position: sticky; top: 0; display: flex; flex-direction: column; border: 2px solid #fff; background: #000; }
.wz-gl-rmenu button { display: flex; justify-content: space-between; align-items: center; background: none; border: 0; color: #bbb; padding: 10px 12px; text-align: left; font: 15px "DTM-Mono", "DTM Mono", "WZ DTM Mono", monospace; cursor: pointer; }
.wz-gl-rmenu button + button { border-top: 1px solid #333; }
.wz-gl-rmenu button:hover { color: #fff; background: #151515; }
.wz-gl-rmenu button.on { background: #ffd84a; color: #000; }
.wz-gl-rmenu .n { background: #e05a5a; color: #fff; border-radius: 9px; padding: 0 6px; font: 11px/16px Arial, sans-serif; }
.wz-gl-rmenu .who { padding: 10px 12px; border-top: 2px solid #fff; font-size: 12px; opacity: .8; }
/* phones (the gallery website): the Review menu goes on top as a row of buttons */
@media (max-width: 640px) {
  .wz-gl-rside { grid-template-columns: minmax(0, 1fr); gap: 10px; }
  .wz-gl-rmenu { position: static; flex-direction: row; flex-wrap: wrap; }
  .wz-gl-rmenu button { flex: 1 1 auto; padding: 8px 10px; font-size: 14px; }
  .wz-gl-rmenu button + button { border-top: 0; border-left: 1px solid #333; }
  .wz-gl-rmenu .who { width: 100%; }
}
.wz-gl-ctag { display: inline-block; background: #3a2f0a; border: 1px solid #ffd84a; color: #ffd84a; font-size: 10px; padding: 0 4px; margin-left: 6px; }
.wz-gl-target { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin: 0 0 8px; }
.wz-gl-tabs { flex: none; }
.wz-gl-part:has(.wz-gl-wide) { width: calc(355px * var(--wz-gl-z) + 14px); }
.wz-gl-toggle.on, .wz-cm-btn.wz-gl-on { background: #4464bd; border-color: #8ea6e8; }
.wz-cm-btn.wz-gl-primary { background: #2f6b3a; border-color: #6fbf7e; }
.wz-cm-btn:disabled { opacity: .4; cursor: default; }
.wz-gl-panel input[type="text"], .wz-gl-panel select { color: #fff !important; background: #222 !important; border: 1px solid #666 !important; border-radius: 3px; font: 11px Arial, sans-serif; height: 22px; padding: 0 4px; box-shadow: none; }
.wz-gl-panel input[type="text"]::placeholder { color: #999; opacity: 1; }
.wz-gl-panel input[type="text"]:focus, .wz-gl-panel select:focus { border-color: #8ea6e8 !important; outline: none; }
.wz-gl-bar { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin-bottom: 8px; }
.wz-gl-tabs { border-bottom: 1px solid #444; padding-bottom: 8px; margin-bottom: 10px; }
.wz-gl-status { opacity: .85; margin-left: 6px; }
.wz-gl-sizes { display: inline-flex; gap: 2px; align-items: center; }
.wz-gl-sizes .wz-cm-btn { min-width: 0; padding: 0 6px; }
.wz-gl-note { opacity: .7; margin: 0 0 8px; }
.wz-gl-grow { flex: 1 1 auto; }
.wz-gl-picker { border: 1px solid #444; background: #151515; padding: 6px 8px; margin: 8px 0; }
.wz-gl-picker label { cursor: pointer; font-weight: normal; }
.wz-gl-pgroup { margin: 5px 0; }
.wz-gl-pparts { display: flex; flex-wrap: wrap; gap: 2px 14px; margin: 2px 0 0 18px; }
.wz-gl-pparts .done { opacity: .5; }
.wz-gl-type { font-size: 10px; text-transform: uppercase; }
.wz-gl-sets { margin: 4px 0; }
.wz-gl-set { display: inline-flex; align-items: center; gap: 4px; margin: 2px 8px 2px 0; padding: 2px 6px; border-left: 6px solid; }
.wz-gl-tray { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
.wz-gl-part { width: calc(176px * var(--wz-gl-z) + 14px); border: 2px solid #444; padding: 4px; position: relative; background: #111; }
.wz-gl-part.sel { border-color: #fff; background: #223; }
.wz-gl-part input, .wz-gl-part select { width: 100%; margin-bottom: 2px; }
.wz-gl-zoom { zoom: var(--wz-gl-z); cursor: pointer; margin: 0 auto 4px; width: max-content; }
.wz-gl-badge { position: absolute; top: -8px; left: -8px; width: 22px; height: 22px; border-radius: 11px; color: #000; font-weight: bold; text-align: center; line-height: 22px; z-index: 9; }
.wz-gl-x { position: absolute; top: 2px; right: 2px; z-index: 9; min-width: 0 !important; padding: 0 5px !important; height: 18px !important; line-height: 16px !important; }
.wz-gl-from { display: block; opacity: .55; font-size: 10px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.wz-gl-preview { white-space: pre-wrap; max-height: 260px; overflow: auto; background: #151515 !important; color: #ddd !important; border: 1px solid #444 !important; border-radius: 3px; padding: 6px; margin-top: 10px; font: 12px monospace; }
.wz-gl-acct { display: inline-flex; align-items: center; gap: 4px; margin-right: 6px; white-space: nowrap; }
.wz-gl-acct b { color: #ffd84a; }
.wz-gl-acct-err { color: #ffb4b4; }
.wz-gl-panel .dim { opacity: .7; }
.wz-cm-btn.wz-gl-small { height: 18px; line-height: 16px; padding: 0 5px; font-size: 10px; }
.wz-gl-link { margin: 0 0 10px; padding: 8px 10px; border: 2px solid #ffd84a; background: #17150c; }
.wz-gl-link ol { margin: 6px 0; padding-left: 20px; }
.wz-gl-link li { margin: 4px 0; }
.wz-gl-line { background: #000 !important; color: #fff !important; border: 1px solid #666; padding: 1px 6px; font: 13px monospace; user-select: all; }
.wz-gl-revposts { display: flex; flex-direction: column; gap: 12px; }
.wz-gl-revpost { border: 1px solid #444; background: #111; padding: 8px; }
.wz-gl-revmeta { margin-bottom: 6px; }
.wz-gl-revpost .wz-gl-item { align-items: flex-start; display: inline-flex; }
.wz-gl-revactions { margin: 8px 0 0; }
.wz-gl-revactions input { flex: 1 1 240px; }
.wz-gl-edit { margin-top: 8px; padding: 8px; border: 1px dashed #666; display: flex; flex-direction: column; gap: 8px; }
.wz-gl-was { margin: 4px 0 6px 14px; padding-left: 8px; border-left: 2px solid #555; font-size: 13px; }
.wz-gl-wastext { color: #ccc; white-space: pre-wrap; }
.wz-gl-hreason { color: #ffb4b4; }
.wz-gl-done.failed { border-color: #e07a7a; background: #241010; }
.wz-gl-upload { display: flex; align-items: center; gap: 8px; margin: 0 0 10px; padding: 8px 10px; border: 2px solid #2f6b3a; background: #0f1a11; }
.wz-gl-upload.open { display: block; }
.wz-gl-revlist { display: flex; flex-wrap: wrap; gap: 8px; margin: 6px 0; max-height: 360px; overflow: auto; }
.wz-gl-rev { border: 1px solid #444; background: #111; padding: 4px 6px; }
.wz-gl-revtabs { margin-bottom: 8px; }
.wz-gl-ctx { margin-top: 10px; padding-top: 8px; border-top: 1px dashed #444; font-size: 13px; }
.wz-gl-ctxhead { display: block; background: none; border: 0; color: #ddd; cursor: pointer; font: 13px Arial, sans-serif; padding: 0; text-align: left; }
.wz-gl-ctxhead:hover b { text-decoration: underline; }
.wz-gl-ctxsame { color: #ffb44a; font-weight: bold; }
.wz-gl-ctxlist { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 8px; }
.wz-gl-ctxitem { border: 1px solid #333; background: #0b0b0b; padding: 6px; max-width: 100%; }
.wz-gl-ctxitem.same { border-color: #ffb44a; }
.wz-gl-ctxitem.gone .wz-gl-revcards { opacity: .75; }
.wz-gl-ctxmeta { font-size: 12px; margin-bottom: 4px; }
.wz-gl-loglist .undone { opacity: .55; }
.wz-gl-loglist .wz-gl-remove { margin-left: 8px; }
.wz-gl-guide { margin: 0 0 10px; padding: 8px 12px; border: 2px solid #4aa3df; background: #0c1620; font-size: 13px; line-height: 1.45; max-width: 980px; }
.wz-gl-guide ul { margin: 4px 0 0; padding-left: 20px; }
.wz-gl-guide li { margin: 3px 0; }
.wz-gl-guide .head { display: flex; align-items: center; gap: 8px; }
.wz-gl-revlog { display: flex; flex-direction: column; gap: 4px; margin-top: 6px; }
.wz-gl-newkey { margin: 8px 0; display: flex; flex-direction: column; gap: 6px; border-color: #ff0; }
.wz-gl-key { flex: 1; min-width: 0; font-family: monospace; }
.wz-gl-revhead { margin-bottom: 3px; }
.wz-gl-revcards { display: flex; gap: 3px; --wz-gl-z: .45; }
.wz-gl-revcards .wz-gl-zoom { margin: 0; cursor: default; }
.wz-gl-issues { color: #ffb4b4; margin: 4px 0; }
.wz-gl-revfoot { margin: 6px 0 0; }
.wz-gl-by { opacity: .8; }
.wz-gl-done { margin: 8px 0; padding: 8px 10px; border: 2px solid #6fbf7e; background: #102414; }
.wz-gl-done ul { margin: 4px 0 6px 18px; padding: 0; }
.wz-gl-grid { display: flex; flex-wrap: wrap; gap: 12px 10px; align-items: flex-end; }
.wz-gl-item { max-width: 100%; box-sizing: border-box; display: flex; flex-direction: column; align-items: center; gap: 3px; }
.wz-gl-item.set { padding: 3px 4px 2px; border: 1px solid #444; border-radius: 4px; background: #141414; }
.wz-gl-setname { font-size: 11px; max-width: 100%; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.wz-gl-row { display: flex; flex-wrap: wrap; justify-content: center; gap: 3px; align-items: flex-end; }
.wz-gl-row .wz-gl-zoom { margin: 0; cursor: default; }
.wz-gl-votes { display: flex; gap: 4px; align-items: center; }
.wz-gl-votes .wz-cm-btn { height: 18px; min-width: 20px; padding: 0 4px; font-size: 10px; line-height: 16px; }
.wz-gl-score { display: inline-block; min-width: 24px; text-align: center; font-weight: bold; }
.wz-gl-hover { position: fixed; z-index: 50; pointer-events: none; background: #000; border: 2px solid #fff; border-radius: 4px; padding: 6px; display: none; box-shadow: 0 6px 24px rgba(0,0,0,.8); color: #fff; font: 12px Arial, sans-serif; }
.wz-gl-hover.on { display: block; }
.wz-gl-hcard { zoom: 1.1; }
.wz-gl-hinfo { margin-top: 5px; line-height: 1.45; max-width: 200px; }
.wz-gl-hinfo b { font-size: 13px; }
.wz-gl-hinfo .dim { opacity: .7; }
${TILE_CSS}
${BROWSE_CSS}
${CONTEST_CSS}
${KEYBOX_CSS}
${BOSS_POOL_CSS}${THEMES_CSS + EDIT_POSTS_CSS + CARD_EDITOR_CSS + OWN_EDITS_CSS + PLAY_CSS + COLLECT_CSS + FLAIR_CSS}
${NOTES_CSS}
`;
  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    const s = document.createElement("style");
    s.id = STYLE_ID;
    s.textContent = CSS3;
    (document.head || document.documentElement).appendChild(s);
  }
  var setColor = (set) => COLORS[(set.letter.charCodeAt(0) - 65) % COLORS.length];
  var sameCard = (p, source, group, raw) => p.source === source && p.editorGroup === group && p.name === (raw.name || "") && p.type === raw.type;
  var privacyLine = (text) => h(
    "div",
    { class: "dim wz-gl-privacy", style: { margin: "4px 0 0", fontSize: "12px" } },
    text + " ",
    h("a", { href: PRIVACY_URL, target: "_blank", rel: "noopener", text: "Privacy" })
  );
  function buildGalleryPanel({ requestRead, editorLabel, wheelPages, reviewerKey: reviewerKey2 = () => "", onKeyRejected = () => {
  }, linkSteps: linkSteps2 = null, watchLink = false, submitNote = null, tools = [], canCollect = false }) {
    injectStyle();
    const draft2 = getDraft();
    let tab = draft2.parts.length ? "browse" : "submit";
    let open = false;
    if (draft2.browseProto) {
      delete draft2.browseProto;
      saveDraft();
    }
    const browse = { list: "new", page: 0, dir: null, mineOnly: false, likedOnly: false, playOnly: false, blackOnly: false, find: "" };
    if (draft2.proto) {
      delete draft2.proto;
      saveDraft();
    }
    draft2.gone = Object.fromEntries(Object.entries(draft2.gone || {}).filter(([, at2]) => Date.now() - at2 < 30 * 6e4));
    let viewAs = "";
    const listeners4 = [];
    const notify = () => listeners4.forEach((f) => f());
    let browseCtl = null;
    let read = null;
    let readTimer = null;
    let reviewing = false;
    let lastUpload = null;
    let uploading = false;
    let submitTo = null;
    const acct = { loaded: false, loading: false, account: null, cooldownUntil: null, votes: {}, flairs: {}, posts: [], themes: null, changes: null, contest: null, error: "", at: 0 };
    let linking = null;
    const gal = { approved: [], totals: {}, base: {}, at: 0, loading: false, error: "" };
    const voteQueue = createVoteQueue({
      onSent(part) {
        Object.entries(part).forEach(([id, x]) => {
          const f = flairsAfter(id, x);
          if (x.v) acct.votes[id] = x.v;
          else delete acct.votes[id];
          if (f.length) acct.flairs[id] = f;
          else delete acct.flairs[id];
        });
      },
      onError(e) {
        say(`Your votes couldn't be sent yet (${e.message}). They'll be tried again.`);
      }
    });
    const author = () => acct.account || "";
    const bossPool = createBossPool({ keep: (id, parts) => editPosts.keep(id, parts), changedGallery: () => refreshGallery(true), adminKey: () => reviewerKey2(), approved: () => gal.approved, ensureGallery: () => {
      if (!gal.at && !gal.loading) refreshGallery();
    }, render: () => render(), say: (t) => say(t), errText: (e) => errText(e) });
    const editPosts = createEditPosts({
      play: { row: (p) => play.row(p) },
      adminKey: () => reviewerKey2(),
      approved: () => gal.approved,
      ensureGallery: () => {
        if (!gal.at && !gal.loading) refreshGallery();
      },
      changedGallery: () => refreshGallery(true),
      render: () => render(),
      say: (t) => say(t),
      errText: (e) => errText(e),
      editBox: (...a) => editBox(...a),
      editsFrom: (...a) => editsFrom(...a),
      editedPart: (...a) => editedPart(...a)
    });
    const ownEdits = createOwnEdits({
      acct,
      adminKey: () => reviewerKey2(),
      render: () => render(),
      say: (t) => say(t),
      errText: (e) => errText(e),
      editBox: (...a) => editBox(...a),
      onCards: (...a) => onCards(...a),
      editsFrom: (...a) => editsFrom(...a),
      editedPart: (...a) => editedPart(...a),
      changedGallery: () => refreshGallery(true),
      accepted: (id, parts) => editPosts.keep(id, parts),
      noteOn: (p) => noteOn(p)
    });
    const play = createPlay({ key: () => reviewerKey2(), isOwner: () => isOwner(), render: () => {
      if (open && tab === "review") render();
    }, say: (t) => say(t), errText: (e) => errText(e), page: () => getPageWindow(), changed: () => refreshGallery(true) });
    const collect = createCollect({ on: !!canCollect, render: () => {
      if (open && tab === "browse") render();
    }, say: (t) => say(t), page: () => getPageWindow() });
    const themes = createThemes({ adminKey: () => reviewerKey2(), isOwner: () => isOwner(), acct, render: () => render(), say: (t) => say(t), errText: (e) => errText(e), changed: () => {
      gal.at = 0;
      notify();
    } });
    const blankRev = () => ({
      list: [],
      posts: {},
      at: 0,
      loading: false,
      error: "",
      busy: {},
      reasons: {},
      who: null,
      section: "uploads",
      log: null,
      logOnly: "",
      reviewers: null,
      pause: null,
      pauseNote: "",
      pausing: false,
      newKey: null,
      newName: "",
      newRole: "reviewer",
      adding: false,
      sectionError: "",
      ctx: {},
      ctxOpen: {},
      edit: {},
      wasOpen: {}
    });
    let rev = blankRev();
    const realRole = () => rev.who ? rev.who.role : null;
    const role = () => realRole() === "owner" && viewAs ? viewAs : realRole();
    const isOwner = () => role() === "owner";
    const isJudge = () => role() === "judge";
    async function refreshReview(force) {
      const key2 = reviewerKey2();
      if (!key2 || rev.loading || !force && rev.at && Date.now() - rev.at < 3e4) return;
      rev.loading = true;
      try {
        if (!rev.who) rev.who = await reviewWhoami(key2);
        if (force) rev.ctx = {};
        if (realRole() === "judge") {
          rev.at = Date.now();
          rev.error = "";
          contests.loadJudging(force);
          return;
        }
        contests.refresh();
        notes.refreshStaff(force);
        if (realRole() === "owner" && !rev.health) rev.health = await getHealth().catch(() => null);
        const r = await reviewPending(key2);
        rev.list = r && r.posts || [];
        themes.setWaiting(r && r.themes);
        ownEdits.setWaiting(r && r.changes);
        rev.error = "";
        rev.at = Date.now();
        for (const p of rev.list) {
          if (!rev.posts[p.id]) rev.posts[p.id] = await reviewPost(key2, p.id).catch(() => null);
        }
      } catch (e) {
        if (e.code === "not_admin" || e.code === "key_expired") {
          rev.loading = false;
          onKeyRejected(e.code);
          return;
        }
        rev.error = errText(e);
      } finally {
        rev.loading = false;
        notify();
        if (open && tab === "review") render();
      }
    }
    async function decide(id, approve) {
      const edits = approve ? editsFor(id) : null;
      rev.busy[id] = approve ? "Approving\u2026" : "Rejecting\u2026";
      render();
      try {
        const r = await reviewDecide(reviewerKey2(), id, approve, rev.reasons[id], edits, approve ? play.chosen(rev.posts[id]) : null);
        rev.list = rev.list.filter((p) => p.id !== id);
        delete rev.posts[id];
        delete rev.edit[id];
        say(approve && r && r.changed ? `Approved ${id} with your changes. The author got a note saying what changed.` : approve ? `Approved ${id}. It's in the gallery now.` : rev.reasons[id] ? `Rejected ${id}. The reason went to them as a note (Review \u2192 Notes).` : `Rejected ${id}.`);
        notes.refreshStaff(true);
        if (approve) themes.cardApproved(id);
        if (approve) gal.at = 0;
      } catch (e) {
        say(`Couldn't ${approve ? "approve" : "reject"} ${id}: ${errText(e)}`);
      }
      delete rev.busy[id];
      notify();
      render();
    }
    const editedPart = (c, e) => {
      if (!e) return c;
      const out = { ...c, ...e };
      if (e.art) delete out.picture;
      if (e.picture) delete out.art;
      if (e.rarity) delete out.rarityIcon;
      return out;
    };
    const editsFor = (id) => editsFrom(rev.edit[id], rev.posts[id]);
    function editsFrom(ed, post) {
      if (!ed || !post) return null;
      const parts = post.parts.map((c, i) => {
        const d = {};
        for (const [k, v] of Object.entries(ed.parts[i] || {})) if (v !== c[k]) d[k] = v;
        return Object.keys(d).length ? d : null;
      });
      const title = post.kind === "set" && ed.title && ed.title !== post.title ? ed.title : "";
      return parts.some(Boolean) || title ? { parts, ...title ? { title } : {} } : null;
    }
    const galleryNames = () => {
      if (!gal.at && !gal.loading && !gal.error) refreshGallery();
      return gal.approved.flatMap((p) => (p.parts || []).filter((c) => c.name).map((c) => ({ name: c.name, underline: c.type === "Artifact" })));
    };
    const onCards = (ed, post, opts = {}) => cardEditors(ed, post, { editedPart, names: galleryNames, artOnly: opts.artOnly, live: opts.live, zoom: opts.zoom });
    function editBox(ed, post, opts = {}) {
      return h(
        "div",
        { class: "wz-gl-edit" },
        h("div", { class: "wz-gl-note", text: opts.note || "Click any part of a card to change it. Approving sends the author a note saying what changed (and your reason, if you wrote one)." }),
        post.kind === "set" ? setTitle(ed, post, opts.live) : null,
        opts.cards === false ? null : h("div", { class: "wz-gl-oncards" }, onCards(ed, post, opts)),
        h(
          "div",
          { class: "wz-gl-bar" },
          button(opts.resetLabel || "Undo my changes", opts.reset || (() => {
            rev.edit[post.id] = { parts: post.parts.map(() => ({})), title: "" };
            render();
          })),
          opts.close === false ? null : button("Close", opts.close || (() => {
            delete rev.edit[post.id];
            render();
          }), { title: "Stop changing it (your changes are dropped)" })
        )
      );
    }
    const uploadList = () => rev.list;
    const uploadPost = (p) => rev.posts[p.id];
    function uploadsView() {
      const list2 = uploadList();
      const head = h(
        "div",
        { class: "wz-gl-bar" },
        h("b", { text: rev.loading && !rev.at ? "Loading uploads\u2026" : `${list2.length} upload${list2.length === 1 ? "" : "s"} waiting` }),
        h("span", { class: "wz-gl-grow" }),
        button("\u21BB Refresh", () => refreshReview(true), { title: "Look for new uploads" })
      );
      if (rev.error) return h("div", {}, head, h("div", { class: "wz-gl-issues", text: rev.error }));
      if (!list2.length && rev.at) return h("div", {}, head, h("p", { class: "wz-gl-note", text: "Nothing to review. New uploads appear here." }));
      const one = (p) => {
        const raw = uploadPost(p);
        const ed = rev.edit[p.id];
        const asEdited = () => raw && ed ? { ...raw, title: raw.kind === "set" && ed.title || raw.title, parts: raw.parts.map((c, i) => editedPart(c, ed.parts[i])) } : raw;
        const post = asEdited();
        const reason = h("input", { type: "text", placeholder: "Reason (optional; sent to them as a note they can answer)", maxLength: 300, value: rev.reasons[p.id] || "", oninput: (e) => {
          rev.reasons[p.id] = e.target.value;
        } });
        const approveBtn = button("", () => decide(p.id, true), { primary: true, title: p.contest ? "Accept it into the contest" : "Add it to the gallery (one commit on the gallery branch)" });
        const rejectBtn = button("Reject", () => decide(p.id, false), { title: "Don't add it; the author sees it as not approved" });
        approveBtn.disabled = rejectBtn.disabled = !!rev.busy[p.id] || !post;
        const shown = post ? h("div", { class: `wz-gl-item${p.kind === "set" ? " set" : ""}` }) : null;
        const live = () => {
          const x = asEdited();
          approveBtn.textContent = rev.busy[p.id] || (editsFor(p.id) ? "Approve with changes" : "Approve");
          if (!shown || ed) return;
          shown.replaceChildren(...[
            p.kind === "set" ? h("div", { class: "wz-gl-sethead" }, h("div", { class: "wz-gl-setname", text: x.title })) : null,
            h("div", { class: "wz-gl-row" }, x.parts.map((c) => hoverable(h("div", { class: "wz-gl-zoom" }, tile(c, x.parts)), c, null)))
          ].filter(Boolean));
          requestAnimationFrame(() => fitText(shown));
        };
        live();
        return h(
          "div",
          { class: "wz-gl-revpost" },
          h(
            "div",
            { class: "wz-gl-revmeta" },
            h("b", { text: p.title || "(no name)" }),
            p.contest ? h("span", { class: "wz-gl-ctag", text: `Contest: ${p.contestTitle || p.contest}`, title: "Entered in this contest: check it follows the theme and rules" }) : null,
            h("span", { class: "dim", text: ` ${p.kind === "set" ? `set of ${post ? post.parts.length : "?"}` : post ? post.parts[0].type : ""} \xB7 by ` }),
            h("b", { text: p.author }),
            h("span", { class: "dim", text: ` \xB7 ${new Date(p.postedAt).toLocaleString()} \xB7 #${p.id}` })
          ),
          shown ? ed && isOwner() ? editBox(ed, raw, { live }) : shown : h("p", { class: "wz-gl-note", text: "Loading its cards\u2026" }),
          h(
            "div",
            { class: "wz-gl-bar wz-gl-revactions" },
            approveBtn,
            rejectBtn,
            reason,
            button("Note\u2026", () => noteOn({ id: p.id, title: p.title }), { title: "Ask the author something before deciding (they can answer)" }),
            isOwner() && raw && !ed ? button("Change\u2026", () => {
              rev.edit[p.id] = { parts: raw.parts.map(() => ({})), title: "" };
              render();
            }, { title: "Change its name, text, picture or stats before approving" }) : null
          ),
          ed ? null : play.row(raw),
          themes.uploadRows(p.id, post),
          contextBox(p, post)
        );
      };
      const note = h("p", { class: "wz-gl-note", text: "Each upload is shown exactly as it will look in Browse. Approving adds it to the gallery for everyone (contest entries: to the contest)." });
      return h("div", {}, head, note, h("div", { class: "wz-gl-revposts" }, list2.map(one)));
    }
    const CTX_LABEL = { approved: "in the gallery", pending: "waiting", rejected: "rejected", removed: "taken down" };
    const CTX_WAS = { approved: "it was in the gallery", pending: "it was waiting", rejected: "it was rejected", removed: "it was taken down" };
    const daysAgo2 = (t) => t ? Math.max(0, Math.floor((Date.now() - t) / 864e5)) : 0;
    const nameKey2 = (x) => String(x || "").trim().toLowerCase();
    function loadContext(id) {
      if (rev.ctx[id]) return;
      rev.ctx[id] = { loading: true };
      reviewContext(reviewerKey2(), id).then((d) => {
        rev.ctx[id] = { data: d || { posts: [] } };
      }, (e) => {
        rev.ctx[id] = { error: errText(e) };
      }).then(() => {
        if (open && tab === "review") render();
      });
    }
    function contextBox(p, post) {
      loadContext(p.id);
      const c = rev.ctx[p.id];
      if (!c || c.loading) return h("div", { class: "wz-gl-ctx dim", text: "Looking for their other posts\u2026" });
      if (c.error) return h("div", { class: "wz-gl-ctx wz-gl-issues", text: `Their other posts couldn't be loaded: ${c.error}` });
      const d = c.data;
      const list2 = d.posts || [];
      const where = d.contest ? `in ${d.contest.title || "this contest"}` : "in the gallery";
      const alts = d.accounts && d.accounts.length > 1 ? ` Accounts: ${d.accounts.join(", ")}.` : "";
      if (!list2.length) return h("div", { class: "wz-gl-ctx dim", text: `No other posts ${where}.${alts}` });
      const names = new Set([nameKey2(p.title), ...(post && post.parts || []).map((x) => nameKey2(x.name))].filter(Boolean));
      const same2 = (o) => names.has(nameKey2(o.title)) || (o.parts || []).some((x) => names.has(nameKey2(x.name)));
      const nSame = list2.filter(same2).length;
      const counts = {};
      list2.forEach((o) => {
        counts[o.status] = (counts[o.status] || 0) + 1;
      });
      const summary = Object.entries(counts).map(([k, n]) => `${n} ${k === "deleted" ? "deleted" : CTX_LABEL[k] || k}`).join(", ");
      const isOpen = rev.ctxOpen[p.id] !== void 0 ? rev.ctxOpen[p.id] : nSame > 0;
      const head = h(
        "button",
        { type: "button", class: "wz-gl-ctxhead", title: "Everything this player (and any alt that shared their install) has posted here", onclick: () => {
          rev.ctxOpen[p.id] = !isOpen;
          render();
        } },
        h("b", { text: `${isOpen ? "\u25BE" : "\u25B8"} Their other posts ${where}: ${list2.length}` }),
        nSame ? h("span", { class: "wz-gl-ctxsame", text: ` \xB7 ${nSame} with a matching name` }) : null,
        h("span", { class: "dim", text: ` (${summary}).${alts}` })
      );
      if (!isOpen) return h("div", { class: "wz-gl-ctx" }, head);
      const items = list2.map((o) => {
        const shown = o.status === "approved" && o.parts ? withArt(o) : o;
        const label = o.status === "deleted" ? `deleted by them (${CTX_WAS[o.deletedFrom] || "earlier"})` : CTX_LABEL[o.status] || o.status;
        const info = { author: o.author, days: daysAgo2(o.postedAt), status: o.status === "rejected" ? "rejected" : "approved", reason: o.reason };
        return h(
          "div",
          { class: `wz-gl-ctxitem${same2(o) ? " same" : ""}${o.status === "approved" ? "" : " gone"}` },
          h(
            "div",
            { class: "wz-gl-ctxmeta" },
            h("b", { text: o.title || "(no name)" }),
            h("span", { class: "dim", text: ` \xB7 ${label}${o.reason ? `: ${o.reason}` : ""} \xB7 #${o.id}${o.author !== d.author ? ` \xB7 ${o.author}` : ""}` })
          ),
          shown.parts ? h("div", { class: "wz-gl-revcards" }, shown.parts.map((x) => hoverable(h("div", { class: "wz-gl-zoom" }, tile(x, shown.parts)), x, info))) : h("div", { class: "dim", text: "Its cards weren't kept." })
        );
      });
      return h("div", { class: "wz-gl-ctx open" }, head, h("div", { class: "wz-gl-ctxlist" }, items));
    }
    const themePost = (id) => {
      if (!gal.at && !gal.loading) refreshGallery();
      return rev.posts[id] || gal.approved.find((p) => p.id === id) || null;
    };
    function reviewView() {
      if (!reviewerKey2()) return h("p", { class: "wz-gl-note", text: "Review is off." });
      const running = contests.active();
      const nUp = uploadList().length, nJudge = contests.unscored();
      const judging = ["judging", "Judging", nJudge];
      const sections = isJudge() ? [judging] : [["uploads", "Uploads", nUp], ["themes", "Themes", themes.count()]];
      if (!isJudge()) {
        if (running) sections.push(judging);
        if (staffNotes()) sections.push(["notes", "Notes", notes.staffUnread()]);
        sections.push(["log", "Log", 0]);
      }
      if (isOwner()) sections.push(["changes", "Post edits", ownEdits.count()], ["contests", "Contests", 0], ["reviewers", "Reviewers", 0], ["switches", "Kill switches", 0], ["boss", "Boss pool", 0], ["edit", "Edit cards", 0]);
      if (!sections.some(([k]) => k === rev.section)) {
        rev.section = sections[0][0];
        if (rev.section === "judging") contests.loadJudging(true);
      }
      const who = rev.who ? `${isJudge() ? "Judging" : "Reviewing"} as ${rev.who.name}${realRole() === "owner" ? " (owner)" : ""}${viewAs ? `, previewing ${viewAs}` : ""}` : "";
      const body = rev.section === "themes" ? themes.view(themePost, () => {
        refreshReview(true);
        refreshGallery(true);
      }, gal.approved) : rev.section === "changes" ? ownEdits.view(() => refreshReview(true)) : rev.section === "edit" ? editPosts.view() : rev.section === "boss" ? bossPool.view() : rev.section === "notes" ? notes.staffView() : rev.section === "log" ? logView() : rev.section === "reviewers" ? reviewersView() : rev.section === "switches" ? switchesView() : rev.section === "judging" ? contests.judgingView() : rev.section === "contests" ? contests.manageView() : uploadsView();
      const count = (n) => n ? h("span", { class: "n", text: String(n) }) : null;
      const menu = h(
        "div",
        { class: "wz-gl-rmenu wz-gl-revtabs" },
        sections.map(([k, label, n]) => h("button", { type: "button", class: rev.section === k ? "on" : "", onclick: () => openSection(k) }, h("span", { text: label }), count(n))),
        h("div", { class: "who wz-gl-rwho", text: who }),
        realRole() === "owner" ? h("div", { class: "who" }, viewAsControl()) : null
      );
      return h("div", { class: "wz-gl-rv" }, h("div", { class: "wz-gl-rside" }, menu, h("div", {}, tokenWarning(), body)));
    }
    function tokenWarning() {
      const d = realRole() === "owner" && rev.health ? rev.health.tokenDaysLeft : null;
      if (d === null || d === void 0 || d >= 30) return null;
      const when2 = rev.health.tokenExpires ? ` (${new Date(rev.health.tokenExpires.replace(" UTC", "Z").replace(" ", "T")).toLocaleDateString()})` : "";
      return h("div", { class: "wz-gl-issues wz-gl-tokenwarn" }, d <= 0 ? `The gallery server's GitHub key has run out${when2}. Approvals and contest results can't be published until you make a new one: see "Once a year" in the Worker's README.` : `The gallery server's GitHub key runs out in ${d} day${d === 1 ? "" : "s"}${when2}. Make a new one before then: see "Once a year" in the Worker's README.`);
    }
    function openSection(k) {
      rev.section = k;
      rev.sectionError = "";
      if (k !== "reviewers") rev.newKey = null;
      if (k === "themes") refreshGallery();
      if (k === "log") loadLog();
      if (k === "notes") {
        notes.reset();
        notes.refreshStaff(true);
      }
      if (k === "reviewers") {
        loadReviewers();
        contests.refresh();
      }
      if (k === "switches") {
        loadPause();
        loadDuels();
      }
      if (k === "boss") bossPool.load(true);
      if (k === "judging") contests.loadJudging(true);
      if (k === "contests") contests.refresh(true);
      render();
    }
    const ago2 = (t) => {
      if (!t) return "never";
      const m = Math.max(0, Math.round((Date.now() - t) / 6e4));
      return m < 1 ? "just now" : m < 60 ? `${m} min ago` : m < 48 * 60 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} days ago`;
    };
    async function loadLog() {
      try {
        rev.log = (await reviewLog(reviewerKey2(), realRole() === "owner" ? rev.logOnly : "")).log;
        rev.sectionError = "";
      } catch (e) {
        rev.sectionError = errText(e);
      }
      if (open && tab === "review") render();
    }
    async function undoEntry(l) {
      try {
        const r = await reviewUndo(reviewerKey2(), l.n);
        say(l.action === "score" ? `Undid ${l.who}'s score on "${l.title || ""}".` : `Undid "${l.title || ""}" (${ACTIONS[l.action] || l.action} by ${l.who}). It's ${r && r.status === "approved" ? "back in the gallery" : "waiting for review again"}.`);
        if (l.post) delete draft2.gone[l.post];
        gal.at = 0;
        if (l.action === "score") contests.loadJudging(true);
        else {
          refreshReview(true);
          contests.refresh(true);
        }
      } catch (err) {
        say(`Couldn't undo it: ${errText(err)}`);
      }
      loadLog();
    }
    async function loadReviewers() {
      try {
        rev.reviewers = (await reviewersList(reviewerKey2())).reviewers;
        rev.sectionError = "";
      } catch (e) {
        rev.sectionError = errText(e);
      }
      if (open && tab === "review") render();
    }
    const ACTIONS = {
      approve: "approved",
      edit: "changed",
      reject: "rejected",
      remove: "removed",
      add_reviewer: "added reviewer",
      add_judge: "added judge",
      revoke_reviewer: "revoked key of",
      close_room: "closed",
      contest_create: "started contest",
      contest_edit: "edited contest",
      contest_archive: "published the results of",
      contest_delete: "deleted contest",
      undo: "undid",
      undo_score: "undid a score on",
      theme_approve: "approved a theme on",
      theme_reject: "refused a theme on",
      theme_remove: "took down a theme on",
      change_accept: "accepted an edit of",
      play: "set what may be used of",
      change_reject: "didn't accept an edit of",
      score: "scored",
      note_open: "started a note on",
      note_close: "closed the note on",
      pause: "set"
    };
    const statLine = (c) => [c.type, c.cost !== void 0 ? `${c.cost} cost` : "", c.atk !== void 0 ? `${c.atk}/${c.hp}` : "", c.rarity || "", c.soul || ""].filter(Boolean).join(" \xB7 ");
    function wasBox(l) {
      const w = l.was;
      return h(
        "div",
        { class: "wz-gl-was" },
        h("div", { class: "dim", text: `${w.kind === "set" ? `Set "${w.title}", ` : ""}by ${w.author}` }),
        w.parts.map((c) => h("div", {}, h("b", { text: c.name || "(no name)" }), h("span", { class: "dim", text: ` \xB7 ${statLine(c)}` }), c.desc ? h("div", { class: "wz-gl-wastext", text: c.desc }) : null))
      );
    }
    function logLine(l) {
      const canUndo = realRole() === "owner" && !viewAs && l.undo && l.undo.ok;
      const what = l.action === "score" && !l.detail ? "cleared their score on" : ACTIONS[l.action] || l.action;
      return h(
        "div",
        { class: l.undoneAt ? "undone" : "" },
        h("b", { text: l.who }),
        ` ${what} `,
        l.post ? h("span", { text: `"${l.title || ""}" #${l.post}` }) : h("b", { text: l.detail || "" }),
        l.action === "score" && l.detail ? [" ", h("b", { text: l.detail })] : null,
        l.action === "score" && l.prev ? h("span", { class: "dim", text: ` (was ${l.prev})` }) : null,
        l.post && l.detail && l.action !== "score" && !/^note_/.test(l.action) ? h("span", { class: "dim", text: ` (${l.detail})` }) : null,
        /^note_/.test(l.action) && l.detail && staffNotes() ? [" ", h("button", { type: "button", class: "wz-nt-btn", text: "View", title: "Read this note", onclick: () => {
          rev.section = "notes";
          notes.openThread(l.detail, "staff");
        } })] : null,
        l.post && !/^note_/.test(l.action) && staffNotes() ? [" ", h("button", { type: "button", class: "wz-nt-btn", text: "\u2709", title: "Start a note with the post's author", onclick: () => noteOn({ id: l.post, title: l.title }) })] : null,
        h("span", { class: "dim", text: ` \xB7 ${ago2(l.at)}` }),
        l.undoneAt ? h("span", { class: "dim", text: ` \xB7 undone by ${l.undoneBy || "the owner"}` }) : null,
        canUndo ? removeButton({ rerender: render }, l, { label: "Undo", confirm: "Undo it?", title: l.action === "approve" ? "Take it out of the gallery and put it back in Uploads" : l.action === "reject" ? "Put it back in Uploads" : l.action === "remove" ? "Put it back where it was" : "Give back the judge's score before this", run: undoEntry }) : null,
        l.was ? [" ", h("button", { type: "button", class: "wz-nt-btn", text: rev.wasOpen[l.n] ? "\u25BE What it was" : "\u25B8 What it was", title: "Its names, stats and text (pictures aren't kept)", onclick: () => {
          rev.wasOpen[l.n] = !rev.wasOpen[l.n];
          render();
        } })] : null,
        l.was && rev.wasOpen[l.n] ? wasBox(l) : null
      );
    }
    function logView() {
      const owner = realRole() === "owner" && !viewAs;
      const pick = (k) => {
        rev.logOnly = k;
        rev.log = null;
        render();
        loadLog();
      };
      const filters = owner ? h("span", { class: "wz-gl-sizes" }, [["", "All"], ["decisions", "Decisions"], ["scores", "Judge scores"]].map(([k, label]) => button(label, () => pick(k), { cls: (rev.logOnly || "") === k ? "wz-gl-on" : "", title: k === "scores" ? "Every score judges gave (only you see these)" : "" }))) : null;
      const head = h("div", { class: "wz-gl-bar" }, h("b", { text: "Recent review actions" }), filters, h("span", { class: "wz-gl-grow" }), button("\u21BB Refresh", loadLog));
      const note = owner ? h("p", { class: "wz-gl-note", text: "You can undo approvals, rejections, removals and judge scores: only the latest one for each post, and not after its author deleted it." }) : null;
      if (rev.sectionError) return h("div", {}, head, h("div", { class: "wz-gl-issues", text: rev.sectionError }));
      if (!rev.log) return h("div", {}, head, h("p", { class: "wz-gl-note", text: "Loading\u2026" }));
      if (!rev.log.length) return h("div", {}, head, h("p", { class: "wz-gl-note", text: "Nothing yet." }));
      return h("div", {}, head, note, h("div", { class: "wz-gl-revlog wz-gl-loglist" }, rev.log.map(logLine)));
    }
    async function addReviewer() {
      const name = rev.newName.trim();
      if (!name) return say("Type the reviewer's name first.");
      rev.adding = true;
      render();
      try {
        const judge = rev.newRole === "judge" && contests.active();
        const r = judge ? await reviewerAddJudge(reviewerKey2(), name) : await reviewerAdd(reviewerKey2(), name);
        rev.newKey = { name: r.name, key: r.key, role: r.role };
        rev.newName = "";
        await loadReviewers();
      } catch (e) {
        say(`Couldn't add ${name}: ${errText(e)}`);
      }
      rev.adding = false;
      render();
    }
    async function revokeReviewer(r) {
      try {
        await reviewerRevoke(reviewerKey2(), r.id);
        say(`Revoked ${r.name}'s key. It stops working now.`);
        await loadReviewers();
      } catch (e) {
        say(`Couldn't revoke ${r.name}: ${errText(e)}`);
        render();
      }
    }
    function copyText(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text).then(() => true, () => false);
      return Promise.resolve(false);
    }
    function reviewersView() {
      const nameBox = h("input", { type: "text", placeholder: "Their name", maxLength: 30, value: rev.newName, oninput: (e) => {
        rev.newName = e.target.value;
      }, onkeydown: (e) => {
        if (e.key === "Enter") addReviewer();
      } });
      const running = contests.active();
      if (!running) rev.newRole = "reviewer";
      const judge = rev.newRole === "judge";
      const addBtn = button(rev.adding ? "Adding\u2026" : judge ? "Add judge" : "Add reviewer", addReviewer, { primary: true, title: judge ? `Make a judge key for "${running.title}"` : "Make a new review key for them" });
      addBtn.disabled = rev.adding;
      const roleBtns = running ? [
        button("Reviewer", () => {
          rev.newRole = "reviewer";
          render();
        }, { cls: !judge ? "wz-gl-on" : "", title: "Reviews uploads and can remove posts. Can also score contests." }),
        button(`Judge: ${running.title}`, () => {
          rev.newRole = "judge";
          render();
        }, { cls: judge ? "wz-gl-on" : "", title: "Only scores this contest's entries; stops working when its results are published" })
      ] : null;
      const parts = [
        h("p", { class: "wz-gl-note", text: "Each person gets their own key. Reviewers approve, reject and remove posts, and score contests. Judges only score the running contest, and their key stops working when its results are published. Only your key can add or revoke keys." }),
        h("div", { class: "wz-gl-bar" }, roleBtns, nameBox, addBtn)
      ];
      if (rev.newKey) {
        const keyBox2 = h("input", { type: "text", readOnly: true, value: rev.newKey.key, class: "wz-gl-key", onfocus: (e) => e.target.select() });
        parts.push(h(
          "div",
          { class: "wz-gl-rev wz-gl-newkey" },
          h("div", {}, h("b", { text: `${rev.newKey.name}'s ${rev.newKey.role === "judge" ? "judge " : ""}key` }), h("span", { class: "dim", text: " (shown once: it isn't stored anywhere, so copy it now)" })),
          h(
            "div",
            { class: "wz-gl-bar" },
            keyBox2,
            button("Copy", () => copyText(rev.newKey.key).then((ok) => {
              if (ok) say("Copied.");
              else {
                keyBox2.focus();
                say("Press Ctrl+C to copy.");
              }
            })),
            button("Done", () => {
              rev.newKey = null;
              render();
            })
          ),
          h("div", { class: "dim", text: "Send it to them privately (a DM, not a channel). They enter it with the key button (\u26BF) at the top right of the gallery, in the Card Maker or on the gallery website." })
        ));
      }
      if (rev.sectionError) parts.push(h("div", { class: "wz-gl-issues", text: rev.sectionError }));
      else if (!rev.reviewers) parts.push(h("p", { class: "wz-gl-note", text: "Loading\u2026" }));
      else if (!rev.reviewers.length) parts.push(h("p", { class: "wz-gl-note", text: "No reviewers yet." }));
      else parts.push(h("div", { class: "wz-gl-revlog" }, rev.reviewers.map((r) => h(
        "div",
        { class: "wz-gl-bar" },
        h("b", { text: r.name }),
        h("span", { class: "dim", text: `${r.role === "judge" ? `judge${running && running.id === r.contest ? ` (${running.title})` : ""}` : "reviewer"} \xB7 added ${ago2(r.addedAt)} \xB7 last used ${ago2(r.lastUsedAt)}` }),
        h("span", { class: "wz-gl-grow" }),
        removeButton({ rerender: render }, r, { label: "Revoke", confirm: "Revoke?", title: `Stop ${r.name}'s key working`, run: revokeReviewer })
      ))));
      return h("div", {}, ...parts);
    }
    async function loadPause() {
      try {
        rev.pause = await pauseGet(reviewerKey2());
        rev.pauseNote = rev.pause.note || "";
        rev.sectionError = "";
      } catch (e) {
        rev.sectionError = errText(e);
      }
      if (open && tab === "review") render();
    }
    async function setPause(change) {
      if (rev.pausing) return;
      rev.pausing = true;
      render();
      try {
        rev.pause = await pauseSet(reviewerKey2(), { ...change, note: rev.pauseNote.trim() });
        say("Saved. Every player sees it within about 15 seconds.");
        loadDuels();
      } catch (e) {
        say(`Couldn't change it: ${errText(e)}`);
      }
      rev.pausing = false;
      render();
    }
    async function loadDuels() {
      try {
        const d = await duelsGet(reviewerKey2());
        rev.duels = d.games;
        rev.searching = d.searching || 0;
        rev.duelsError = "";
      } catch (e) {
        rev.duelsError = errText(e);
      }
      if (open && tab === "review") render();
    }
    async function closeRoom(g) {
      try {
        rev.duels = (await duelClose(reviewerKey2(), g.id)).games;
        rev.duelsError = "";
        say("Closed. Both players were told.");
      } catch (e) {
        say(`Couldn't close it: ${errText(e)}`);
      }
      render();
    }
    function duelsView() {
      const list2 = rev.duels || [];
      const line = (g) => h(
        "div",
        { class: "wz-gl-bar" },
        h("b", { text: g.title || "Match by link" }),
        h("span", { class: "dim", text: `${g.names.join(" vs ")} \xB7 ${g.live ? "playing" : g.names.length > 1 ? "in the room" : "waiting"} \xB7 ${ago2(g.at)}` }),
        h("span", { class: "wz-gl-grow" }),
        removeButton({ rerender: render }, g, { label: "Close", confirm: "Close it?", title: "Close this for both players", run: closeRoom })
      );
      return h(
        "div",
        { class: "wz-gl-rev", style: { padding: "10px" } },
        h("div", { class: "wz-gl-bar" }, h("b", { text: "Rooms and matches" }), h("span", { class: "wz-gl-grow" }), button("Refresh", loadDuels)),
        rev.duelsError ? h("div", { class: "wz-gl-issues", text: rev.duelsError }) : !rev.duels ? h("p", { class: "wz-gl-note", text: "Loading\u2026" }) : list2.length ? h("div", { class: "wz-gl-revlog" }, list2.map(line)) : h("p", { class: "wz-gl-note", text: "Nobody is playing right now." }),
        rev.duels ? h("p", { class: "wz-gl-note", text: `Searching for an opponent (Deltacards PvP): ${rev.searching || "nobody"}` }) : null
      );
    }
    function switchesView() {
      if (rev.sectionError) return h("div", { class: "wz-gl-issues", text: rev.sectionError });
      if (!rev.pause) return h("p", { class: "wz-gl-note", text: "Loading\u2026" });
      const row = (k, label, what) => {
        const on = !!rev.pause[k];
        const armed = rev.pauseArmed === k;
        const b = button(rev.pausing ? "\u2026" : on ? `Turn ${label} back on` : armed ? `Tap again to pause ${label}` : `Pause ${label}`, () => {
          if (on) return setPause({ [k]: false });
          if (!armed) {
            rev.pauseArmed = k;
            render();
            setTimeout(() => {
              if (rev.pauseArmed === k) {
                rev.pauseArmed = null;
                render();
              }
            }, 3e3);
            return;
          }
          rev.pauseArmed = null;
          setPause({ [k]: true });
        }, { primary: on, title: what });
        if (!on) {
          b.style.background = armed ? "#c0392b" : "#6b1d1d";
          b.style.borderColor = "#e55";
          b.style.color = "#fff";
        }
        b.disabled = rev.pausing;
        Object.assign(b.style, { minHeight: "44px", height: "auto", width: "100%", maxWidth: "360px", fontSize: "15px", whiteSpace: "normal" });
        return h(
          "div",
          { class: "wz-gl-rev", style: { padding: "10px" } },
          h("div", {}, h("b", { text: label }), " ", h("span", { class: on ? "red" : "green", style: { color: on ? "#f77" : "#7f7" }, text: on ? "PAUSED" : "running" })),
          h("div", { class: "dim", text: what }),
          h("div", { style: { marginTop: "6px" } }, b)
        );
      };
      const note = h("input", { type: "text", maxLength: 200, value: rev.pauseNote, placeholder: "Optional message for players (e.g. Back tomorrow.)", style: { width: "100%", maxWidth: "420px" }, oninput: (e) => {
        rev.pauseNote = e.target.value;
      } });
      return h(
        "div",
        {},
        h("p", { class: "wz-gl-note", text: "Stop the server answering players, one area at a time. Your key keeps working, so you can switch it back from here. Browsing approved posts still works (they're on GitHub)." }),
        row("gallery", "Card Gallery", "Uploads, votes, totals, notes, contests, and review for every key but yours."),
        row("stats", "Usage Statistics", "Statistics, sending games, Profile and History extras. Games wait on players' devices; Download / Delete My Data still work."),
        row("watch", "Live matches", "Watching matches (Boss Mode and Deltacards): the home page list and watching. Boss rooms are closed; two-player matches go on."),
        row("duel", "Multiplayer", "Deltacards matches between players: new rooms, joining, the list. Open rooms and running matches are closed."),
        duelsView(),
        h("div", { class: "wz-gl-bar", style: { marginTop: "8px" } }, note),
        h("p", { class: "dim", text: rev.pause.at ? `Last changed ${ago2(rev.pause.at)}${rev.pause.by ? ` by ${rev.pause.by}` : ""}. A flood of traffic needs Cloudflare's own switch (see the handbook).` : "A flood of traffic needs Cloudflare's own switch (see the handbook)." })
      );
    }
    async function deleteMine(e) {
      try {
        const r = await deleteOwnPost(e.id);
        const was = r && r.was || e.status;
        const wasEntry = acct.posts.some((p) => p.id === e.id && p.contest && (p.status === "pending" || p.status === "approved"));
        delete draft2.uploads[e.id];
        if (was === "approved") {
          draft2.gone[e.id] = Date.now();
          gal.approved = gal.approved.filter((p) => p.id !== e.id);
        }
        saveDraft();
        acct.posts = acct.posts.filter((p) => p.id !== e.id);
        say(wasEntry ? `Withdrew "${e.title}". Its slot is free again.` : was === "pending" ? `Cancelled "${e.title}".` : was === "approved" ? `Deleted "${e.title}" from the gallery.` : `Deleted "${e.title}".`);
        if (wasEntry) {
          refreshMe(true);
          contests.refresh(true);
        }
        render();
      } catch (err) {
        say(`Couldn't take it back: ${errText(err)}`);
        render();
      }
    }
    async function removePost(e) {
      try {
        await reviewRemove(reviewerKey2(), e.id);
        say(`Removed ${e.id} from the gallery.`);
        draft2.gone[e.id] = Date.now();
        saveDraft();
        gal.approved = gal.approved.filter((p) => p.id !== e.id);
        render();
        refreshGallery(true);
      } catch (err) {
        say(`Couldn't remove ${e.id}: ${errText(err)}`);
      }
    }
    const currentVotes = () => {
      const cur = { ...acct.votes };
      Object.entries(voteQueue.pending()).forEach(([id, { v }]) => {
        if (v) cur[id] = v;
        else delete cur[id];
      });
      return cur;
    };
    const flairsAfter = (id, x) => !x.v ? [] : x.f || acct.votes[id] === x.v && acct.flairs[id] || [];
    const flairs = createFlairs({
      votes: () => currentVotes(),
      staffKey: () => reviewerKey2() && (role() === "owner" || role() === "reviewer") ? reviewerKey2() : null,
      flairs: () => {
        const cur = { ...acct.flairs };
        Object.entries(voteQueue.pending()).forEach(([id, x]) => {
          cur[id] = flairsAfter(id, x);
        });
        return cur;
      },
      set: (id, v, f) => voteQueue.add(id, v, f),
      render: () => {
        if (open) render();
      },
      hideHover: () => hideHover(),
      errText: (e) => errText(e)
    });
    const errText = (e) => e instanceof ApiError ? e.message : "Something went wrong.";
    onAccountChange((name) => {
      if (name !== acct.account) {
        linking = null;
        refreshMe(true);
      }
    });
    const contests = createContests({
      say: (t) => say(t),
      render: () => render(),
      changed: () => {
        notify();
        if (open && (tab === "contest" || tab === "review" || tab === "submit")) render();
      },
      errText,
      hoverable: (el2, p, e) => hoverable(el2, p, e),
      acct,
      draft: draft2,
      reviewerKey: reviewerKey2,
      who: () => rev.who ? { ...rev.who, role: role() } : null,
      wheelPages: () => !wheelPages || wheelPages(),
      hideHover: () => hideHover(),
      keyRejected: (code) => onKeyRejected(code),
      refreshMe: (f) => refreshMe(f),
      deleteMine: (e) => deleteMine(e),
      startEntry(id) {
        submitTo = id;
        setView("submit");
        say("Add the cards to enter, then Review upload.");
      }
    });
    const notes = createNotes({
      reviewerKey: reviewerKey2,
      isStaff: () => !!reviewerKey2() && (realRole() === "owner" || realRole() === "reviewer"),
      say: (t) => say(t),
      render: () => {
        if (open) render();
      },
      errText,
      changed: () => {
        notify();
        if (open && (tab === "notes" || tab === "review" || tab === "browse")) render();
      }
    });
    const staffNotes = () => !!reviewerKey2() && !isJudge() && role() !== "player" && (realRole() === "owner" || realRole() === "reviewer");
    function noteOn(post) {
      tab = "review";
      rev.section = "notes";
      notes.startNote(post);
      setView("review");
    }
    async function refreshMe(force) {
      if (acct.loading || !force && acct.loaded && Date.now() - acct.at < 3e4) return;
      acct.loading = true;
      try {
        const me = await getMe();
        Object.assign(acct, { loaded: true, account: me.account || null, cooldownUntil: me.cooldownUntil || null, votes: me.votes || {}, flairs: me.flairs || {}, posts: me.posts || [], themes: Array.isArray(me.themes) ? me.themes : null, changes: Array.isArray(me.changes) ? me.changes : null, contest: me.contest || null, error: "", at: Date.now() });
        accountChanged(acct.account, acct.cooldownUntil);
        if (acct.account) notes.refreshMine(force);
        pruneUploads(Object.fromEntries(acct.posts.map((p) => [p.id, p.status])), new Set(gal.approved.map((p) => p.id)));
      } catch (e) {
        acct.error = errText(e);
      } finally {
        acct.loading = false;
        if (open) render();
      }
    }
    async function refreshGallery(force) {
      if (gal.loading || !force && gal.at && Date.now() - gal.at < 6e4) return;
      gal.loading = true;
      if (open && tab === "browse") render();
      try {
        const [approved, totals] = await Promise.all([getIndex(), getTotals()]);
        gal.approved = editPosts.fresh(approved);
        gal.totals = totals && totals.totals || {};
        gal.base = { ...acct.votes };
        gal.error = "";
        gal.at = Date.now();
      } catch (e) {
        gal.error = errText(e);
      } finally {
        gal.loading = false;
        if (open) render();
      }
    }
    let linkWatch = null;
    function stopWatch() {
      clearInterval(linkWatch);
      linkWatch = null;
    }
    async function startLink() {
      say("Getting a link code\u2026");
      try {
        linking = await linkStart();
        say("");
        if (watchLink) {
          stopWatch();
          const until = Math.min(Date.now() + 18e4, linking.expiresAt || Infinity);
          linkWatch = setInterval(() => {
            if (!linking || Date.now() > until) return stopWatch();
            checkLink(true);
          }, 5e3);
        }
      } catch (e) {
        say(errText(e));
      }
      render();
    }
    let checking3 = false;
    async function checkLink(quiet) {
      if (checking3) return;
      checking3 = true;
      if (!quiet) say("Looking for your line in void\u2026");
      try {
        const r = await linkCheck();
        if (r.linked) {
          linking = null;
          stopWatch();
          acct.account = r.account;
          acct.cooldownUntil = r.cooldownUntil || null;
          accountChanged(r.account, r.cooldownUntil, true);
          say(`Linked as ${r.account}.`);
          refreshMe(true);
          refreshGallery(true);
        } else if (!quiet) say(r.message || "Not seen yet. Send the line in void, then check again.");
        else {
          checking3 = false;
          return;
        }
      } catch (e) {
        if (e.code === "cooldown") {
          stopWatch();
          say(`This install switched accounts less than 24 hours ago. You can switch again ${new Date(e.extra.cooldownUntil).toLocaleString()}.`);
        } else if (e.code === "code_expired") {
          linking = null;
          stopWatch();
          say("That code expired. Press Link my account again.");
        } else if (!quiet) say(errText(e));
      }
      checking3 = false;
      render();
    }
    function accountBox() {
      if (acct.error && !acct.loaded) {
        return h("span", { class: "wz-gl-acct" }, h("span", { class: "wz-gl-acct-err", text: "Gallery server unreachable" }), " ", button("Retry", () => {
          acct.error = "";
          refreshMe(true);
        }));
      }
      if (!acct.loaded) return h("span", { class: "wz-gl-acct dim", text: "Checking your account\u2026" });
      if (acct.account) {
        return h(
          "span",
          { class: "wz-gl-acct", title: "Your posts and votes count as this Undercards account" },
          "Linked as ",
          h("b", { text: acct.account }),
          " ",
          linking ? null : button("Switch", () => startLink(), { title: "Link this install to a different Undercards account (once a day at most)", cls: "wz-gl-small" })
        );
      }
      return h("span", { class: "wz-gl-acct" }, linking ? h("span", { class: "dim", text: "Linking\u2026" }) : button("Link my account", () => startLink(), { primary: true, title: "Prove which Undercards account you are, once, to post and vote" }));
    }
    function linkBox() {
      if (!linking) return null;
      const mins = Math.max(0, Math.round((linking.expiresAt - Date.now()) / 6e4));
      const line = h("code", { class: "wz-gl-line", text: linking.line });
      const sendBtn = button("Open void with it typed in", () => {
        if (!openVoid(linking.line)) say("This page has no chat. Copy the line and send it in void from another page.");
      }, { primary: true, title: "Opens chat room 0 with the line filled in. You press Enter." });
      sendBtn.disabled = !canOpenVoid();
      const steps = linkSteps2 ? linkSteps2({ line: linking.line, say }) : [h(
        "li",
        {},
        "Send this line in void (chat room 0) from the account you want to post and vote as: ",
        line,
        " ",
        sendBtn,
        canOpenVoid() ? null : h("span", { class: "dim", text: " (no chat on this page: send it from another page)" })
      )];
      return h(
        "div",
        { class: "wz-gl-link" },
        h("b", { text: "Link your Undercards account" }),
        h(
          "ol",
          {},
          ...steps,
          h("li", {}, linkWatch ? "Then come back here: this page notices by itself, or press " : "Then: ", button("Check link", () => checkLink(), { primary: true }), h("span", { class: "dim", text: ` The code works for ${mins} more minute${mins === 1 ? "" : "s"}.` }))
        ),
        acct.account ? h("div", { class: "dim", text: `Switching from ${acct.account}: an install can switch accounts once a day, and accounts that share an install count as one voter.` }) : null,
        privacyLine("Linking keeps your account name, its Undercards id and this device on the Wizascript server."),
        button("Cancel", () => {
          linking = null;
          stopWatch();
          say("");
          render();
        }, { cls: "wz-gl-small" })
      );
    }
    const status = h("span", { class: "wz-gl-status" });
    const say = (t) => {
      status.textContent = t;
    };
    const tabs = h("div", { class: "wz-gl-bar wz-gl-tabs" });
    const content = h("div", { class: "wz-gl-content" });
    const hover = h("div", { class: "wz-gl-hover" });
    const panel = h("div", { class: "wz-gl-panel" }, tabs, content, hover);
    const fileInput = h("input", { type: "file", accept: ".uceditor,.json,application/json,image/png", multiple: true, style: { display: "none" } });
    panel.appendChild(fileInput);
    const sizeOf = () => SIZES.find((x) => x[0] === draft2.cardSize) || SIZES[1];
    function applyZoom() {
      let z = sizeOf()[2];
      if (!z) {
        const w = content.clientWidth || panel.clientWidth - 20;
        const pad2 = tab === "submit" ? 14 + 4 : 0;
        const cols = Math.max(1, Math.floor((w + GAP) / (176 + pad2 + GAP)));
        z = Math.max(0.5, Math.min(2.5, ((w + GAP) / cols - GAP - pad2) / 176));
      }
      z = Math.round(z * 100) / 100;
      if (panel.style.getPropertyValue("--wz-gl-z") === String(z)) return false;
      panel.style.setProperty("--wz-gl-z", String(z));
      return true;
    }
    let fitTimer = null, lastBox = "";
    new ResizeObserver(() => {
      if (!open) return;
      const box = panel.clientWidth + "x" + panel.clientHeight;
      if (box === lastBox) return;
      lastBox = box;
      const zoomed = !sizeOf()[2] && applyZoom();
      if (!zoomed && tab !== "browse" && tab !== "contest") return;
      clearTimeout(fitTimer);
      fitTimer = setTimeout(() => {
        if (tab === "browse" && browseCtl) browseCtl.layout();
        else if (tab === "contest") contests.layout();
        else refit();
      }, 120);
    }).observe(panel);
    function sizeButtons() {
      return h(
        "span",
        { class: "wz-gl-sizes", title: "Card size" },
        h("small", { text: "Size ", style: { opacity: ".7" } }),
        SIZES.map(([key2, label, , title]) => button(label, () => {
          draft2.cardSize = key2;
          browse.page = 0;
          saveDraft();
          render();
        }, { title, cls: sizeOf()[0] === key2 ? "wz-gl-on" : "" }))
      );
    }
    function refit() {
      content.querySelectorAll(".wz-gl-name, .wz-gl-text > div, .wz-gl-arttext").forEach((el2) => {
        el2.style.fontSize = "";
      });
      fitText(content);
    }
    let hoverFor = null;
    function showHover(anchor, p, e) {
      hoverFor = anchor;
      const info = e ? h(
        "div",
        { class: "wz-gl-hinfo" },
        h("span", { class: "dim", text: "By " }),
        h("b", { text: e.author || "you" }),
        h("br"),
        h("span", { class: "dim", text: (e.status === "pending" ? "Uploaded " : "Posted ") + (e.days ? `${e.days} day${e.days === 1 ? "" : "s"} ago` : "today") }),
        e.status === "pending" ? [h("br"), h("span", { class: "dim", text: "Awaiting approval" })] : null,
        e.status === "rejected" ? [h("br"), h("span", { class: "wz-gl-hreason", text: e.reason ? `Not approved: ${e.reason}` : "Not approved" })] : null
      ) : null;
      const card = h("div", { class: "wz-gl-hcard" }, tile(p, e && e.parts));
      hover.replaceChildren(...[card, info].filter(Boolean));
      hover.classList.add("on");
      requestAnimationFrame(() => {
        if (hoverFor !== anchor) return;
        fitText(hover);
        const r = anchor.getBoundingClientRect(), box = panel.getBoundingClientRect(), hr = hover.getBoundingClientRect();
        let x = r.right + 8;
        if (x + hr.width > box.right - 4) x = r.left - hr.width - 8;
        if (x < box.left + 4) x = Math.max(box.left + 4, Math.min(box.right - hr.width - 4, r.left));
        const y = Math.max(box.top + 4, Math.min(box.bottom - hr.height - 4, r.top + r.height / 2 - hr.height / 2));
        hover.style.left = x + "px";
        hover.style.top = y + "px";
      });
    }
    function hideHover() {
      hoverFor = null;
      hover.classList.remove("on");
    }
    const hoverable = (el2, p, e) => {
      el2.addEventListener("mouseenter", () => showHover(el2, p, e));
      el2.addEventListener("mouseleave", () => {
        if (hoverFor === el2) hideHover();
      });
      return el2;
    };
    panel.addEventListener("scroll", hideHover, { passive: true });
    function setViewAs(v) {
      viewAs = v === "owner" ? "" : v;
      rev.section = "";
      notify();
      render();
    }
    function viewAsControl() {
      if (realRole() !== "owner") return null;
      return h(
        "label",
        { class: "wz-gl-viewas", title: "See the gallery as another role would. Only the screens change: the server still treats your key as the owner's." },
        "View as ",
        h(
          "select",
          { onchange: (e) => setViewAs(e.target.value) },
          [["owner", "Owner"], ["reviewer", "Reviewer"], ["judge", "Judge"], ["player", "Player"]].map(([v, l]) => h("option", { value: v, text: l, selected: (viewAs || "owner") === v }))
        )
      );
    }
    const viewAsBadge = () => viewAs ? h("span", { class: "wz-gl-preview-as" }, `Viewing as ${viewAs} `, button("Stop", () => setViewAs("owner"), { cls: "wz-gl-small", title: "Back to your own view" })) : null;
    const typing = () => {
      const a = document.activeElement;
      return !!a && a.matches(".wz-gl-in, .wz-gl-settitle input") && panel.contains(a);
    };
    let late = null;
    function render() {
      clearTimeout(late);
      late = null;
      if (typing()) {
        const again = () => {
          late = typing() ? setTimeout(again, 400) : setTimeout(render, 400);
        };
        late = setTimeout(again, 400);
        return;
      }
      hideHover();
      browseCtl = null;
      if (!open) return;
      if (tab === "review" && !(reviewerKey2() && role() !== "player")) {
        tab = "browse";
        notify();
      }
      tabs.replaceChildren(...[accountBox(), notesButton(), viewAsBadge(), status, h("span", { class: "wz-gl-grow" }), sizeButtons(), tools.length ? h("span", { class: "wz-gl-tools" }, tools) : null].filter(Boolean));
      panel.classList.toggle("browse", tab === "browse" || tab === "contest");
      applyZoom();
      if (tab === "browse") {
        const ctl = browseCtl = browseTab();
        content.replaceChildren(...[linkBox(), ctl.el].filter(Boolean));
        ctl.layout();
        requestAnimationFrame(() => {
          if (browseCtl === ctl) ctl.layout();
        });
      } else if (tab === "review") {
        content.replaceChildren(reviewView());
        requestAnimationFrame(refit);
      } else if (tab === "notes") {
        content.replaceChildren(...[linkBox(), notes.mineView()].filter(Boolean));
        requestAnimationFrame(refit);
      } else if (tab === "contest") {
        content.replaceChildren(...[linkBox(), contests.view()].filter(Boolean));
        contests.layout();
        requestAnimationFrame(() => {
          if (open && tab === "contest") contests.layout();
        });
      } else {
        content.replaceChildren(...[linkBox(), submitView()].filter(Boolean));
        requestAnimationFrame(refit);
      }
    }
    function notesButton() {
      if (!acct.account || !notes.hasMine()) return null;
      const n = notes.mineUnread();
      return button(n ? `Notes (${n} new)` : "Notes", () => {
        notes.reset();
        setView("notes");
      }, { cls: `${tab === "notes" ? "wz-gl-on" : ""}${n ? " wz-gl-primary" : ""}`, title: "Notes from the gallery staff about your posts" });
    }
    function setView(v) {
      if (tab === "browse" && v !== "browse") {
        voteQueue.flush();
        flairs.closed();
      }
      themes.stop();
      if (v === "editor") {
        open = false;
        panel.classList.remove("on");
        hideHover();
      } else {
        tab = v;
        open = true;
        panel.classList.add("on");
        render();
        refreshMe();
        if (v === "browse") refreshGallery();
        if (v === "review") refreshReview(true);
        if (v === "notes") notes.refreshMine(true);
        if (v === "contest" || v === "submit") contests.refresh();
      }
      notify();
    }
    checkFrameImages().then(() => {
      if (open) render();
    });
    whenFontsReady().then(() => {
      if (open) render();
    });
    let fontTimer = null;
    onFontsChange(() => {
      clearTimeout(fontTimer);
      fontTimer = setTimeout(() => {
        if (open) render();
      }, 50);
    });
    onArtPicsChange(() => {
      if (!open) return;
      if (tab === "browse" && browseCtl) browseCtl.layout();
      else if (tab === "contest") contests.layout();
    });
    const changed4 = () => {
      tidySets();
      saveDraft();
      lastUpload = null;
      render();
    };
    const guide = { text: null, loading: false };
    function loadGuide() {
      if (guide.text || guide.loading) return;
      guide.loading = true;
      getGuidelines().then((t) => {
        guide.text = t;
        guide.loading = false;
        if (open && tab === "submit") render();
      });
    }
    const rich = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
    const setGuide = (show) => {
      draft2.hideGuide = !show;
      saveDraft();
      render();
    };
    function guideBox() {
      loadGuide();
      if (draft2.hideGuide) return null;
      const g = parseGuidelines(guide.text || DEFAULT_GUIDELINES);
      return h(
        "div",
        { class: "wz-gl-guide" },
        h(
          "div",
          { class: "head" },
          h("b", { text: g.title || "Gallery guidelines" }),
          h("span", { class: "wz-gl-grow" }),
          button("Hide", () => setGuide(false), { cls: "wz-gl-small", title: "Hide the guidelines (Guidelines, above, shows them again)" })
        ),
        g.intro.map((t) => h("div", { html: rich(t) })),
        h("ul", {}, g.rules.map((t) => h("li", { html: rich(t) })))
      );
    }
    function submitView() {
      const sel = draft2.parts.filter((p) => p.sel);
      const bar = h(
        "div",
        { class: "wz-gl-bar" },
        button("Read from this editor", () => {
          const problem = requestRead();
          if (problem) return say(problem);
          clearTimeout(readTimer);
          readTimer = setTimeout(() => say("No answer from the editor. Wait for it to finish loading, then try again."), 4e3);
          say(`Reading ${editorLabel()}\u2026`);
        }, { primary: true, title: "List the cards you've made in the editor open here" }),
        button("Add files\u2026", () => fileInput.click(), { title: "UC Editor's group file (.uceditor), feildmaster's editor's Export file (.json), or card PNGs" }),
        button("Link selected", () => {
          makeSet(draft2.parts.filter((p) => p.sel));
          changed4();
        }, { title: "Make the selected parts one set" }),
        button("Unlink selected", () => {
          draft2.parts.filter((p) => p.sel).forEach((p) => {
            p.group = null;
            p.sel = false;
          });
          changed4();
        }),
        draft2.hideGuide ? button("Guidelines", () => setGuide(true), { title: "What gets accepted into the gallery" }) : null,
        h("span", { class: "wz-gl-grow" }),
        removeAllButton()
      );
      bar.children[2].disabled = sel.length < 2 || sel.length > SET_CAP;
      if (sel.length > SET_CAP) bar.children[2].title = `Sets can have up to ${SET_CAP} cards`;
      bar.children[3].disabled = !sel.some((p) => p.group);
      const note = h("p", { class: "wz-gl-note", text: draft2.parts.length ? "Click parts to select them, then Link selected to make a set. Anything not in a set is submitted on its own." : submitNote || "Make cards in the editor, then Read from this editor and tick the ones to add. Files work too." });
      return h("div", {}, guideBox(), bar, note, lastUpload ? uploadedBox() : null, draft2.parts.length ? uploadBox() : null, read && !reviewing ? picker() : null, setsRow(), tray());
    }
    let removeArmed = false;
    function removeAllButton() {
      const b = button(removeArmed ? "Click again to remove all" : "Remove all", () => {
        if (!draft2.parts.length) return;
        if (!removeArmed) {
          removeArmed = true;
          render();
          setTimeout(() => {
            if (removeArmed) {
              removeArmed = false;
              render();
            }
          }, 3e3);
          return;
        }
        removeArmed = false;
        draft2.parts.length = 0;
        draft2.groups.length = 0;
        reviewing = false;
        changed4();
      }, { title: "Empty your gallery draft" });
      b.disabled = !draft2.parts.length;
      return b;
    }
    function picker() {
      const n = read.groups.reduce((s, g) => s + g.parts.length, 0);
      const added = (g, raw) => draft2.parts.some((p) => sameCard(p, read.source, g.name, raw));
      const free = (g) => g.parts.filter((raw) => !added(g, raw));
      const box = h(
        "div",
        { class: "wz-gl-picker" },
        h(
          "div",
          { class: "wz-gl-bar" },
          h("b", { text: `In ${read.label}: ${n} card${n === 1 ? "" : "s"} in ${read.groups.length} group${read.groups.length === 1 ? "" : "s"}` }),
          button("Add ticked", () => addTicked(false), { primary: true }),
          button("Add ticked as one set", () => addTicked(true)),
          h("span", { class: "wz-gl-grow" }),
          button("Close list", () => {
            read = null;
            render();
          })
        )
      );
      if (!n) box.appendChild(h("p", { class: "wz-gl-note", text: "Nothing saved in this editor yet." }));
      read.groups.forEach((g) => {
        const open2 = free(g);
        const all = h("input", {
          type: "checkbox",
          checked: open2.length > 0 && open2.every((r) => r.pick),
          disabled: !open2.length,
          onchange: (e) => {
            open2.forEach((r) => {
              r.pick = e.target.checked;
            });
            render();
          }
        });
        box.appendChild(h(
          "div",
          { class: "wz-gl-pgroup" },
          h("label", {}, all, " ", h("b", { text: g.name }), h("small", { text: ` (${g.parts.length})` })),
          open2.length > 1 ? [" ", ((b) => {
            if (open2.length > SET_CAP) {
              b.disabled = true;
              b.title = `Sets can have up to ${SET_CAP} cards. Tick some and use Add ticked as one set.`;
            }
            return b;
          })(button("Add this group as a set", () => {
            read.groups.forEach((x) => x.parts.forEach((r) => {
              r.pick = x === g && !added(g, r);
            }));
            addTicked(g.name);
          }))] : null,
          h("div", { class: "wz-gl-pparts" }, g.parts.map((raw) => {
            const done = added(g, raw);
            return h(
              "label",
              { class: done ? "done" : "" },
              h("input", { type: "checkbox", checked: !!raw.pick && !done, disabled: done, onchange: (e) => {
                raw.pick = e.target.checked;
                render();
              } }),
              " ",
              h("span", { class: "wz-gl-type", text: raw.type, style: { color: TYPE_COLOR[raw.type] || "#fff" } }),
              " ",
              raw.name || "(no name)",
              done ? h("i", { text: " added" }) : null
            );
          }))
        ));
      });
      return box;
    }
    async function addTicked(asSet) {
      const picked = [];
      read.groups.forEach((g) => g.parts.forEach((raw) => {
        if (raw.pick && !draft2.parts.some((p) => sameCard(p, read.source, g.name, raw))) picked.push({ raw, group: g.name });
      }));
      if (!picked.length) return say("Tick some cards first.");
      if (asSet && picked.length > SET_CAP) return say(`Sets can have up to ${SET_CAP} cards. Untick some, or add them on their own.`);
      say(`Adding ${picked.length}\u2026`);
      const added = [];
      for (const { raw, group } of picked) {
        const part = await partFromRaw(raw, { source: read.source, from: read.label, editorGroup: group });
        part.id = nextId();
        draft2.parts.push(part);
        added.push(part);
      }
      if (asSet && added.length > 1) makeSet(added, typeof asSet === "string" ? asSet : "");
      read.groups.forEach((g) => g.parts.forEach((r) => {
        r.pick = false;
      }));
      say(`Added ${added.length} part${added.length === 1 ? "" : "s"}${asSet && added.length > 1 ? " as a set" : ""}.`);
      changed4();
    }
    function setsRow() {
      if (!draft2.groups.length) return null;
      return h("div", { class: "wz-gl-sets" }, draft2.groups.map((set) => h(
        "span",
        { class: "wz-gl-set", style: { borderColor: setColor(set) } },
        h("b", { text: set.letter }),
        h("input", { type: "text", placeholder: "Set name", maxLength: 40, value: set.name, oninput: (e) => {
          set.name = e.target.value;
          saveDraft();
        } }),
        `${draft2.parts.filter((p) => p.group === set.id).length} parts`
      )));
    }
    function tray() {
      return h("div", { class: "wz-gl-tray" }, draft2.parts.map((p) => {
        const set = draft2.groups.find((g) => g.id === p.group);
        const sameSet = () => draft2.parts.filter((x) => x.group === p.group);
        const zoom = h("div", { class: "wz-gl-zoom", title: "Click to select", onclick: () => {
          p.sel = !p.sel;
          render();
        } }, tile(p, sameSet()));
        const name = h("input", { type: "text", placeholder: "Name", maxLength: 40, value: p.name, oninput: (e) => {
          p.name = e.target.value;
          saveDraft();
          if (!p.picture) {
            zoom.replaceChildren(tile(p, sameSet()));
            requestAnimationFrame(() => fitText(zoom));
          }
        } });
        const type = p.source === "picture" ? h("select", { onchange: (e) => {
          p.type = e.target.value;
          changed4();
        } }, TYPES2.map((t) => h("option", { selected: t === p.type }, t))) : h("div", { style: { fontSize: "11px" }, text: p.type });
        return h(
          "div",
          { class: `wz-gl-part${p.sel ? " sel" : ""}` },
          set ? h("span", { class: "wz-gl-badge", text: set.letter, style: { background: setColor(set) } }) : null,
          button("\xD7", () => {
            draft2.parts.splice(draft2.parts.indexOf(p), 1);
            changed4();
          }, { title: "Remove this part", cls: "wz-gl-x" }),
          zoom,
          type,
          name,
          p.picture ? null : button("Edit card", () => ownEdits.draftCard(p, sameSet(), changed4), { title: "Change its text, stats, rarity or art" }),
          themes.draftRow(p, changed4),
          h("small", { class: "wz-gl-from", text: p.blocks ? "Deltacards Editor \xB7 with its blocks" : `${SOURCE_LABEL[p.source] || p.source} \xB7 ${p.editorGroup}${p.note ? " \xB7 " + p.note : ""}`, title: `${p.from} \xB7 ${p.editorGroup}${p.artFrom ? " \xB7 art from " + p.artFrom : ""}${p.note ? " \xB7 " + p.note : ""}` })
        );
      }));
    }
    function problems() {
      const out = [];
      if (!acct.loaded) out.push(acct.error ? `Unable to Submit: the gallery server can't be reached (${acct.error})` : "Checking your account\u2026");
      else if (!author()) out.push("Unable to Submit: link your Undercards account first (Link my account, at the top).");
      const s = targetSlots();
      if (submitTo && !s) out.push("That contest isn't taking entries any more. Upload to the gallery instead.");
      if (s && entries().length > s.left) out.push(s.left ? `This contest takes ${s.left} more entr${s.left === 1 ? "y" : "ies"} from you (${s.used} of ${s.max} used). A set counts as one.` : `You've used all ${s.max} entries in this contest. Withdraw one in the Contest tab to free a slot.`);
      const unnamed = draft2.parts.filter((p) => !p.name).length;
      const unnamedSets = draft2.groups.filter((g) => !g.name).length;
      if (unnamed) out.push(`${unnamed} card${unnamed === 1 ? " has" : "s have"} no name yet.`);
      if (unnamedSets) out.push(`${unnamedSets} set${unnamedSets === 1 ? " has" : "s have"} no name yet.`);
      return out.concat(uploadProblems(entries()));
    }
    function targetSlots() {
      const s = contests.slots();
      if (!submitTo) return null;
      return s && s.contest.id === submitTo ? s : null;
    }
    function targetPicker() {
      const s = contests.slots();
      if (!s && !submitTo) return null;
      if (!s) {
        submitTo = null;
        return null;
      }
      return h(
        "div",
        { class: "wz-gl-target" },
        h("span", { text: "Upload to:" }),
        button("Gallery", () => {
          submitTo = null;
          render();
        }, { cls: !submitTo ? "wz-gl-on" : "", title: "The main gallery, voted on by everyone" }),
        button(`Contest: ${s.contest.title} (${s.left} of ${s.max} left)`, () => {
          submitTo = s.contest.id;
          render();
        }, { cls: submitTo ? "wz-gl-on" : "", title: `Enter these in the contest. Entries close ${new Date(s.contest.closesAt).toLocaleString()}.` })
      );
    }
    function uploadBox() {
      const list2 = entries();
      const nCards = draft2.parts.length;
      const summary = `${list2.length} entr${list2.length === 1 ? "y" : "ies"} (${nCards} card${nCards === 1 ? "" : "s"})`;
      if (!reviewing) {
        const s = targetSlots();
        return h(
          "div",
          { class: "wz-gl-upload" },
          h("span", { text: `Ready to upload: ${summary}${s ? `, into ${s.contest.title}` : ""}.` }),
          h("span", { class: "wz-gl-grow" }),
          button("Review upload", () => {
            reviewing = true;
            render();
            panel.scrollTop = 0;
          }, { primary: true, title: "See exactly what will be sent before uploading" })
        );
      }
      const issues = problems();
      const rows = list2.map((e) => h(
        "div",
        { class: "wz-gl-rev" },
        h(
          "div",
          { class: "wz-gl-revhead" },
          h("b", { text: e.kind === "set" ? `Set ${e.label}: ${e.title || "(no name)"}` : e.title || "(no name)" }),
          h("small", { text: e.kind === "set" ? ` ${e.parts.length} cards` : ` ${e.parts[0].type}` })
        ),
        h("div", { class: "wz-gl-revcards" }, e.parts.map((p) => h("div", { class: "wz-gl-zoom" }, tile(p, e.parts))))
      ));
      const into = targetSlots();
      const go2 = button(uploading ? "Uploading\u2026" : into ? "Enter in Contest" : "Upload to Gallery", () => doUpload(), { primary: true, title: issues.length ? issues[0] : "Send these for approval" });
      go2.disabled = issues.length > 0 || uploading;
      return h(
        "div",
        { class: "wz-gl-upload open" },
        targetPicker(),
        h(
          "div",
          { class: "wz-gl-bar" },
          h("b", { text: into ? `Enter ${summary} in ${into.contest.title}` : `Upload ${summary}` }),
          h("span", { class: "wz-gl-grow" }),
          h("span", { class: "wz-gl-by", text: author() ? `Posting as ${author()}` : "" })
        ),
        h("div", { class: "wz-gl-revlist" }, rows),
        issues.length ? h("div", { class: "wz-gl-issues" }, issues.map((t) => h("div", { text: t }))) : null,
        privacyLine("Your posts are public, with your account name, until you delete them."),
        h(
          "div",
          { class: "wz-gl-note", style: { margin: "6px 0 0" } },
          "Before uploading, check it follows the guidelines. ",
          draft2.hideGuide ? button("Show guidelines", () => {
            setGuide(true);
            panel.scrollTop = 0;
          }, { cls: "wz-gl-small" }) : h("span", { text: "(They're at the top of this page.)" })
        ),
        h(
          "div",
          { class: "wz-gl-bar wz-gl-revfoot" },
          h("span", { class: "wz-gl-note", style: { margin: 0 }, text: into ? "Each set and single card is one entry, checked against the contest's rules. Approved entries show in the Contest tab, and join the gallery when the results are out." : "Each set and single card is sent as its own entry, for approval. Approved ones show in Browse for everyone." }),
          h("span", { class: "wz-gl-grow" }),
          button("Back", () => {
            reviewing = false;
            render();
          }),
          go2
        )
      );
    }
    async function doUpload() {
      if (problems().length || uploading) return render();
      uploading = true;
      render();
      let sent = [], error = "";
      try {
        sent = await uploadEntries(entries(), (i, n) => {
          if (n > 1 && i < n) say(`Uploading part ${i + 1} of ${n}\u2026`);
        }, targetSlots() ? submitTo : null);
      } catch (e) {
        sent = e.extra && e.extra.sent || [];
        error = errText(e);
      }
      uploading = false;
      if (sent.length) markUploaded(sent);
      reviewing = !!error && !sent.length;
      read = null;
      lastUpload = sent.length || error ? { posts: sent, error, contest: sent.length && sent[0].contest ? contests.active() : null } : null;
      say(error ? sent.length ? `Uploaded ${sent.length}; the rest didn't go: ${error}` : `Upload failed: ${error}` : `Uploaded ${sent.length} entr${sent.length === 1 ? "y" : "ies"}.`);
      if (sent.length) {
        refreshMe(true);
        if (lastUpload.contest) {
          submitTo = null;
          contests.refresh(true);
        }
      }
      render();
    }
    function uploadedBox() {
      const posts = lastUpload.posts;
      if (!posts.length) {
        return h("div", { class: "wz-gl-done failed" }, h("b", { text: "Nothing was uploaded." }), " ", lastUpload.error, " ", button("Dismiss", () => {
          lastUpload = null;
          render();
        }));
      }
      const cards2 = posts.reduce((n, e) => n + e.local.parts.length, 0);
      return h(
        "div",
        { class: `wz-gl-done${lastUpload.error ? " failed" : ""}` },
        h("div", {}, h("b", { text: `\u2713 ${lastUpload.contest ? `Entered in ${lastUpload.contest.title}` : "Sent for approval"}: ${posts.length} entr${posts.length === 1 ? "y" : "ies"} (${cards2} card${cards2 === 1 ? "" : "s"})` })),
        h("ul", {}, posts.map((e) => h("li", { text: e.kind === "set" ? `${e.title} (set of ${e.local.parts.length})` : `${e.title} (${e.local.parts[0].type})` }))),
        lastUpload.error ? h("div", { class: "wz-gl-issues", text: `The rest weren't sent: ${lastUpload.error} They're still in your draft below.` }) : null,
        h("div", { class: "wz-gl-note", style: { margin: "0 0 6px" }, text: lastUpload.contest ? "They're checked against the contest's rules first. See them under Your entries in the Contest tab." : "They show under My posts as awaiting approval, and in Browse for everyone once approved." }),
        lastUpload.contest ? button("See the contest", () => {
          lastUpload = null;
          setView("contest");
        }, { primary: true }) : button("See my posts", () => {
          browse.mineOnly = true;
          browse.likedOnly = browse.playOnly = browse.blackOnly = false;
          browse.find = "";
          browse.list = "new";
          browse.page = 0;
          lastUpload = null;
          setView("browse");
        }, { primary: true }),
        " ",
        button("Dismiss", () => {
          lastUpload = null;
          render();
        })
      );
    }
    fileInput.addEventListener("change", async () => {
      const files = [...fileInput.files];
      fileInput.value = "";
      for (const f of files) {
        try {
          const isJson = /\.json$/i.test(f.name) || f.type === "application/json";
          const text = isJson ? await readFile2(f, "readAsText") : null;
          if (isJson && !isFeildmasterExport(text)) {
            say(`${f.name} isn't an Export file from feildmaster's editor.`);
            continue;
          }
          if (isJson) {
            say(`Reading ${f.name}\u2026`);
            const fx = await readFeildmasterFile(text);
            const groups = fx.groups.map((g) => {
              const fresh = g.parts.filter((r) => !draft2.parts.some((p) => sameCard(p, "feildmaster", g.name, r)));
              return { name: g.name, parts: g.parts.map((r) => ({ ...r, pick: fresh.includes(r) })) };
            });
            const n = groups.reduce((k, g) => k + g.parts.length, 0), nNew = groups.reduce((k, g) => k + g.parts.filter((r) => r.pick).length, 0);
            const noArt = groups.reduce((k, g) => k + g.parts.filter((r) => r.artNote).length, 0);
            read = { source: "feildmaster", label: `${f.name} (feildmaster's editor file)`, groups };
            say(!n ? `${f.name}: no cards or artifacts in it.` : nNew ? `${f.name}: ${nNew} new card(s), ticked.${noArt ? ` ${noArt} use his built-in art, which couldn't be loaded yet: add them as PNG pictures instead.` : ""} Untick any you don't want, then Add ticked.` : `${f.name}: all ${n} card(s) are in your draft already.`);
          } else if (/\.uceditor$/i.test(f.name)) {
            const g = readUcEditorFile(await readFile2(f, "readAsText"));
            const fresh = g.parts.filter((r) => !draft2.parts.some((p) => sameCard(p, "sernon", g.name, r)));
            read = { source: "sernon", label: `${f.name} (UC Editor file)`, groups: [{ name: g.name, parts: g.parts.map((r) => ({ ...r, pick: fresh.includes(r) })) }] };
            say(fresh.length ? `${f.name}: ${fresh.length} new card(s), ticked. Untick any you don't want, then Add ticked.` : `${f.name}: all ${g.parts.length} card(s) are in your draft already.`);
          } else {
            const stem = f.name.replace(/\.[^.]+$/, "").replace(/\s*\(\d+\)$/, "").trim();
            const pics2 = await picturesFromPng(await readFile2(f, "readAsDataURL"), { from: f.name, editorGroup: stem });
            pics2.forEach((p) => {
              p.id = nextId();
              draft2.parts.push(p);
            });
            say(`${f.name}: ${pics2.length} picture part(s) added. Pictures need their names typed.`);
          }
        } catch (e) {
          say(`Couldn't read ${f.name}.`);
        }
      }
      changed4();
    });
    function browseTab() {
      const own = acct.posts.filter((p) => !p.contest && (p.status === "pending" || p.status === "rejected") && draft2.uploads[p.id]).map((p) => ({ id: p.id, status: p.status, reason: p.reason, postedAt: p.postedAt, kind: draft2.uploads[p.id].kind, title: draft2.uploads[p.id].title, parts: draft2.uploads[p.id].parts }));
      acct.posts.filter((p) => !p.contest && p.status === "approved" && draft2.uploads[p.id] && !gal.approved.some((a) => a.id === p.id)).forEach((p) => own.push({ id: p.id, status: "pending", postedAt: p.postedAt, kind: draft2.uploads[p.id].kind, title: draft2.uploads[p.id].title, parts: draft2.uploads[p.id].parts }));
      const list2 = allEntries({ approved: gal.approved.filter((p) => !draft2.gone[p.id]), own, totals: gal.totals, baseVotes: gal.base, current: currentVotes(), account: acct.account });
      return browseView({
        state: browse,
        wheelPages: () => !wheelPages || wheelPages(),
        onPage: hideHover,
        entries: list2,
        note: gal.error ? `Couldn't load the gallery: ${gal.error}` : acct.account ? "" : "Link your account to vote.",
        emptyText: gal.loading && !gal.at ? "* Loading the gallery\u2026" : gal.error && !gal.at ? "* Couldn't load the gallery. Try again in a moment." : "",
        hoverable,
        rerender: render,
        onRefresh: () => {
          voteQueue.flush();
          refreshMe(true);
          refreshGallery(true);
          collect.refresh();
        },
        collect,
        flairs,
        onRemove: reviewerKey2() && (role() === "owner" || role() === "reviewer") ? removePost : null,
        onDelete: deleteMine,
        themeButton: (e) => themes.ownButton(e),
        editButton: (e) => ownEdits.ownButton(e),
        // ✉: staff start a note on a post; authors open the note on theirs.
        onNote: staffNotes() ? (e) => noteOn({ id: e.id, title: e.title }) : null,
        noteFor: (e) => e.mine ? notes.mineFor(e.id) : null,
        openNote: (t) => {
          notes.reset();
          setView("notes");
          notes.openThread(t.id, "author");
        },
        vote(e, dir) {
          if (!acct.account) {
            say("Link your Undercards account to vote: press Link my account at the top.");
            return;
          }
          const cur = currentVotes()[e.id] || 0;
          voteQueue.add(e.id, cur === dir ? 0 : dir, []);
          flairs.voted(e, cur === dir ? 0 : dir);
          render();
        }
      });
    }
    return {
      el: panel,
      isOpen: () => open,
      isReviewer: () => !!reviewerKey2() && role() !== "player",
      pendingCount: () => !reviewerKey2() ? 0 : isJudge() ? contests.unscored() : rev.list.length + (role() === "owner" ? themes.count() + ownEdits.count() : 0) + (staffNotes() ? notes.staffUnread() : 0),
      // A "new message" popup was clicked: open that note.
      openNote(id) {
        notes.reset();
        setView("notes");
        notes.openThread(id, "author");
      },
      // The Card Maker opened: the reviewer's count of uploads waiting.
      opened() {
        if (reviewerKey2()) refreshReview();
      },
      // ___ucReviewList turned review on or off.
      reviewerChanged() {
        rev = blankRev();
        if (reviewerKey2()) refreshReview(true);
        else if (open && tab === "review") {
          setView("browse");
          return;
        }
        notify();
        if (open) render();
      },
      setOpen(on) {
        setView(on ? tab : "editor");
      },
      view: () => open ? tab : "editor",
      setView,
      showBlacklist() {
        browse.mineOnly = browse.likedOnly = browse.playOnly = false;
        browse.blackOnly = true;
        browse.find = "";
        browse.list = "new";
        browse.page = 0;
        setView("browse");
      },
      // Cards sent from the Deltacards Editor (deltacards/submit.js). One that's in the draft already is replaced where it is.
      addOwn({ title, parts }) {
        const added = parts.map((p) => {
          const was = draft2.parts.find((x) => x.blocks && x.blocks.id === p.blocks.id);
          if (was) {
            const { id, group } = was;
            Object.keys(was).forEach((k) => delete was[k]);
            return Object.assign(was, p, { id, group });
          }
          p.id = nextId();
          draft2.parts.push(p);
          return p;
        });
        if (added.length > 1 && added.every((p) => !p.group)) makeSet(added, title);
        read = null;
        reviewing = false;
        lastUpload = null;
        saveDraft();
        setView("submit");
        say(added.length > 1 ? `Added "${title}" and the cards it needs, as a set.` : `Added "${title}" with its blocks.`);
      },
      onChange(f) {
        listeners4.push(f);
      },
      // Send queued votes now (the Card Maker is closing or being minimised).
      flush: () => voteQueue.flush(),
      receiveCards(data) {
        clearTimeout(readTimer);
        read = { source: data.source, label: editorLabel(data.source), groups: (data.groups || []).map((g) => ({ name: g.name, parts: (g.parts || []).map((p) => ({ ...p, pick: false })) })) };
        const n = read.groups.reduce((s, g) => s + g.parts.length, 0);
        say(`Found ${n} card${n === 1 ? "" : "s"}. Tick what to add.`);
        tab = "submit";
        if (open) render();
      }
    };
  }

  // ../../home/claude/wizascript/packages/card-maker/editors.js
  var EDITORS = {
    feildmaster: {
      label: "feildmaster's Template Editor",
      url: "https://undercard.feildmaster.com/",
      origin: "https://undercard.feildmaster.com"
    },
    sernon: {
      label: "UC Editor (sernon158)",
      url: "https://sernon158.github.io/uc-editor/",
      origin: "https://sernon158.github.io"
    }
  };
  var EDITOR_LABELS = Object.values(EDITORS).map((e) => e.label);
  var FRAME_MESSAGE = "wizascript-card-maker";

  // src/link-steps.js
  var UC_URL = "https://undercards.net/";
  var isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent || "");
  var isMobile = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent || "");
  function copy2(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text).then(() => true, () => false);
    return Promise.resolve(false);
  }
  function linkSteps({ line, say }) {
    const lineEl = h("code", { class: "wz-gl-line", text: line });
    const copyBtn = button("Copy", () => copy2(line).then((ok) => say(ok ? "Copied. Paste it in void's chat box." : "Select the line and copy it (Ctrl+C).")), { primary: true, title: "Copy the line" });
    const keys = isMac ? "\u2318 + Option + J" : "F12 (or Ctrl + Shift + J)";
    return [
      h(
        "li",
        {},
        "Open ",
        h("a", { href: UC_URL, target: "_blank", rel: "noopener", text: "undercards.net" }),
        " in another tab, logged in as the account you want to post and vote as.",
        isMobile ? h("div", { class: "dim", text: "Linking needs a computer: phone browsers have no console." }) : null
      ),
      h("li", {}, "There, open the browser console: press ", h("b", { text: keys }), " and pick the ", h("b", { text: "Console" }), " tab."),
      h(
        "li",
        {},
        "Type ",
        h("code", { class: "wz-gl-line", text: "openRoom(0)" }),
        " and press Enter. Void (chat room 0) opens.",
        h("div", { class: "dim", text: "Type it yourself. Never paste code someone sends you into the console." })
      ),
      h("li", {}, "Copy this line and send it in void's chat box (not the console): ", lineEl, " ", copyBtn)
    ];
  }

  // src/style.js
  var SITE_CSS = `
*, *::before, *::after { box-sizing: border-box; }
html, body { height: 100%; }
body { margin: 0; display: flex; flex-direction: column; overflow: hidden; background: #0d0d0d; color: #fff; font: 12px Arial, sans-serif; }
a { color: #8ec5ff; }
.dim { opacity: .7; }

/* buttons, as in the Card Maker */
.wz-cm-btn { flex: none; min-width: 24px; height: 22px; padding: 0 6px; border: 1px solid #777; border-radius: 3px;
  background: #333; color: #fff; font: 13px Arial, sans-serif; line-height: 20px; cursor: pointer; }
.wz-cm-btn:hover { background: #444; border-color: #aaa; }

/* top bar */
.wz-site-top { flex: none; height: 46px; display: flex; align-items: center; gap: 14px; padding: 0 14px; background: #000; border-bottom: 2px solid #fff; }
.wz-site-brand { display: flex; align-items: center; gap: 8px; color: #fff; text-decoration: none; font: 20px $FONT; white-space: nowrap; }
.wz-site-brand img { width: 24px; height: 24px; image-rendering: pixelated; }
.wz-site-nav { display: flex; height: 30px; border: 2px solid #fff; background: #000; }
.wz-site-nav button { display: flex; align-items: center; gap: 6px; background: none; border: 0; color: #ccc; padding: 0 14px; font: 15px $FONT; cursor: pointer; }
.wz-site-nav button + button { border-left: 2px solid #fff; }
.wz-site-nav button:hover { color: #fff; background: #222; }
.wz-site-nav button.on { background: #ffd84a; color: #000; }
.wz-site-nav .ic { font-size: 13px; }
.wz-site-nav .count { background: #e05a5a; color: #fff; border-radius: 8px; padding: 0 5px; font: 10px/14px Arial, sans-serif; }
.wz-site-nav button.on .count { background: #000; color: #ffd84a; }
.wz-site-grow { flex: 1 1 auto; }
.wz-cm-btn.wz-site-help-btn { width: 28px; height: 28px; border-radius: 14px; font: bold 15px Arial, sans-serif; padding: 0; }

/* the gallery and the editors share the space under the top bar */
.wz-site-main { flex: 1 1 auto; min-height: 0; position: relative; }
.wz-gl-panel.wz-site-panel { padding: 12px 18px; }
.wz-site-editors { position: absolute; inset: 0; display: flex; flex-direction: column; }
.wz-site-ebar { flex: none; display: flex; align-items: center; gap: 8px; padding: 6px 12px; background: #1a1a1a; border-bottom: 1px solid #444; }
.wz-site-etabs { display: flex; gap: 4px; }
.wz-site-credit { opacity: .7; }
.wz-site-ehost { flex: 1 1 auto; min-height: 0; position: relative; background: #111; }
.wz-site-ehost iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; background: #111; }
.wz-site-ehost iframe[hidden] { display: none; }
.wz-site-enote { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 8px 12px; background: #3a2a00; border-bottom: 1px solid #e0a800; }
.wz-site-enote[hidden] { display: none; }
.wz-cm-btn.wz-gl-on { background: #4464bd; border-color: #8ea6e8; }

.wz-site-privacy { color: #aaa; font-size: 13px; margin-right: 10px; text-decoration: none; }
.wz-site-privacy:hover { color: #fff; text-decoration: underline; }

/* post notes: "new message" popup, bottom right */
.wz-site-notepop { position: fixed; right: 14px; bottom: 14px; z-index: 45; display: none; align-items: stretch; background: #000; border: 2px solid #ffd84a; border-radius: 4px; box-shadow: 0 4px 18px rgba(0,0,0,.7); max-width: calc(100vw - 100px); }
.wz-site-notepop.on { display: flex; }
.wz-site-notepop-main { display: flex; align-items: center; gap: 8px; background: none; border: 0; color: #fff; padding: 10px 12px; font: 14px Arial, sans-serif; cursor: pointer; text-align: left; }
.wz-site-notepop-main .ic { color: #ffd84a; font-size: 16px; }
.wz-site-notepop-x { background: none; border: 0; border-left: 1px solid #444; color: #aaa; padding: 0 10px; font-size: 18px; cursor: pointer; }
.wz-site-notepop-x:hover, .wz-site-notepop-main:hover { color: #fff; }

/* dialogs */
.wz-site-dback { position: fixed; inset: 0; z-index: 100; background: rgba(0,0,0,.7); display: flex; align-items: center; justify-content: center; padding: 16px; }
.wz-site-dialog { width: min(440px, 100%); background: #0d0d0d; border: 2px solid #fff; border-radius: 4px; box-shadow: 0 6px 24px rgba(0,0,0,.8); font-size: 14px; }
.wz-site-dhead { padding: 10px 14px; border-bottom: 1px solid #444; font: 18px $FONT; }
.wz-site-dialog > div:nth-child(2) { padding: 12px 14px; }
.wz-site-dfoot { display: flex; justify-content: flex-end; padding: 8px 14px; border-top: 1px solid #444; }
.wz-site-dialog p { margin: 0 0 10px; }
.wz-site-help ul { margin: 0 0 10px; padding-left: 20px; }
.wz-site-help li { margin: 4px 0; }
.wz-site-krow { display: flex; gap: 6px; }
.wz-site-krow input { flex: 1; min-width: 0; height: 28px; background: #222; color: #fff; border: 1px solid #666; border-radius: 3px; padding: 0 8px; font: 14px Arial, sans-serif; }
.wz-site-krow input:focus { border-color: #8ea6e8; outline: none; }
.wz-site-key .wz-cm-btn, .wz-site-dfoot .wz-cm-btn { height: 28px; padding: 0 14px; }
.wz-site-kstatus { min-height: 1.2em; margin-top: 8px !important; }
.wz-cm-btn.wz-site-danger { background: #6b2f2f; border-color: #bf6f6f; }

/* a short message (key removed, etc.) */
.wz-site-toast { position: fixed; left: 50%; bottom: 18px; transform: translateX(-50%); z-index: 90; background: #000; border: 2px solid #fff; padding: 8px 14px; font-size: 13px; display: none; }
.wz-site-toast.on { display: block; }

/* the linking steps are longer here than in Wizascript */
.wz-site-panel .wz-gl-link { font-size: 13px; max-width: 900px; }
.wz-site-panel .wz-gl-link li { margin: 6px 0; }

/* narrow screens: icons only */
@media (max-width: 760px) {
  .wz-site-nav button { padding: 0 9px; }
  .wz-site-nav button > span:not(.ic):not(.count) { display: none; }
  .wz-site-brand span { display: none; }
  .wz-site-credit { display: none; }
}

/* A shared card or set (#post=\u2026), over the gallery. */
.wz-site-post { position: fixed; inset: 0; z-index: 5000; background: rgba(0,0,0,.88); display: flex; align-items: center; justify-content: center; overflow: auto; padding: 20px; }
.wz-site-post.shot { background: #000; align-items: flex-start; justify-content: flex-start; padding: 0; }
.wz-site-post .wz-pv-shot { border: 2px solid #fff; }
.wz-site-post.shot .wz-pv-shot { border: 0; }
`;

  // src/main.js
  var VIEWS = [["editor", "Editor", "\u270E"], ["browse", "Browse", "\u25A4"], ["contest", "Contest", "\u2605"], ["submit", "Submit", "\u2B06"], ["review", "Review", "\u2713"]];
  var EDITOR_KEY = "wizascript.site.editor";
  var CREDIT = { feildmaster: "by feildmaster", sernon: "by sernon158" };
  var SHORT = { feildmaster: "feildmaster's Template Editor", sernon: "UC Editor" };
  var style = document.createElement("style");
  style.textContent = SITE_CSS.replace(/\$FONT/g, CARD_FONT);
  document.head.appendChild(style);
  var gallery = null;
  function keyChanged() {
    if (gallery) gallery.reviewerChanged();
    syncNav();
  }
  onKeyChange(keyChanged);
  function forgetKey2(message) {
    if (forgetKey() && message) toast(message);
  }
  var openDialog = null;
  function dialog2(title, body) {
    closeDialog();
    const close = button("Close", () => closeDialog(), { cls: "wz-site-dclose" });
    const box = h(
      "div",
      { class: "wz-site-dialog", role: "dialog", "aria-label": title },
      h("div", { class: "wz-site-dhead" }, h("b", { text: title })),
      body,
      h("div", { class: "wz-site-dfoot" }, close)
    );
    const back = h("div", { class: "wz-site-dback", onclick: (e) => {
      if (e.target === back) closeDialog();
    } }, box);
    document.body.appendChild(back);
    openDialog = back;
    return box;
  }
  function closeDialog() {
    if (openDialog) {
      openDialog.remove();
      openDialog = null;
    }
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && openDialog) closeDialog();
  });
  var toastTimer = null;
  var toastEl = h("div", { class: "wz-site-toast" });
  function toast(text) {
    toastEl.textContent = text;
    toastEl.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("on"), 5e3);
  }
  function openKeyDialog() {
    dialog2("Redeem Key", keyBox({ reviewWhere: "in the top bar" }));
  }
  function openDeviceDialog() {
    dialog2(DEVICE_TITLE, deviceBox({ notLinked: "Link your account first (Link my account in Browse or Submit), or redeem a code from a linked device." }));
  }
  function openHelp() {
    dialog2("Card Gallery", h(
      "div",
      { class: "wz-site-help" },
      h("p", { text: "Custom Undercards cards made by players, the same gallery as Wizascript's Card Maker." }),
      h(
        "ul",
        {},
        h("li", {}, h("b", { text: "Browse" }), ": everyone's approved cards. Vote with \u25B2 \u25BC once your account is linked."),
        h("li", {}, h("b", { text: "Contest" }), ": the running contest and past results. The organizers judge entries."),
        h("li", {}, h("b", { text: "Editor" }), ": make cards in either community editor."),
        h("li", {}, h("b", { text: "Submit" }), ": add your cards (UC Editor's .uceditor download, or a card PNG), then upload them for approval.")
      ),
      h("p", { class: "dim", text: "Posting and voting need your Undercards account linked once (Link my account). Your link, draft and votes are kept in this browser." }),
      h("p", { class: "dim" }, "Card editors by feildmaster and sernon158, shown with their permission. Made by Wiza; not an official Undercards site.")
    ));
  }
  var nav = h("nav", { class: "wz-site-nav" }, VIEWS.map(([v, label, icon2]) => h(
    "button",
    { type: "button", "data-view": v, onclick: () => go(v) },
    h("span", { class: "ic", text: icon2 }),
    h("span", { text: label }),
    v === "review" ? h("span", { class: "count" }) : null
  )));
  var top = h(
    "header",
    { class: "wz-site-top" },
    h(
      "a",
      { class: "wz-site-brand", href: "#browse", onclick: (e) => {
        e.preventDefault();
        go("browse");
      } },
      h("img", { src: "pack.png", alt: "" }),
      h("span", { text: "Card Gallery" })
    ),
    nav,
    h("span", { class: "wz-site-grow" }),
    h("a", { class: "wz-site-privacy", href: PRIVACY_URL, target: "_blank", rel: "noopener", text: "Privacy", title: "What the Card Gallery keeps, and how to see or delete it" }),
    button("?", openHelp, { cls: "wz-site-help-btn", title: "What is this?" })
  );
  var editorPane = h("section", { class: "wz-site-editors" });
  var main = h("main", { class: "wz-site-main" }, editorPane);
  document.body.append(top, main, toastEl);
  var frames = {};
  var editorKey = EDITORS[GM_getValue(EDITOR_KEY, "")] ? GM_getValue(EDITOR_KEY, "") : "sernon";
  var editorTabs = h("div", { class: "wz-site-etabs" });
  var editorNote = h("div", { class: "wz-site-enote", hidden: true });
  var editorHost = h("div", { class: "wz-site-ehost" });
  editorPane.append(h(
    "div",
    { class: "wz-site-ebar" },
    editorTabs,
    h("span", { class: "wz-site-grow" }),
    h("span", { class: "wz-site-credit" }),
    button("Open in its own tab \u2197", () => window.open(EDITORS[editorKey].url, "_blank", "noopener"), { title: "The editor on its own site" })
  ), editorNote, editorHost);
  function drawEditorBar() {
    editorTabs.replaceChildren(...Object.keys(EDITORS).map((k) => button(SHORT[k], () => showEditor(k), { cls: k === editorKey ? "wz-gl-on" : "", title: EDITORS[k].label })));
    editorPane.querySelector(".wz-site-credit").textContent = CREDIT[editorKey] || "";
  }
  function showEditor(key2) {
    editorKey = key2;
    GM_setValue(EDITOR_KEY, key2);
    if (!frames[key2]) {
      const el2 = h("iframe", { src: EDITORS[key2].url, title: EDITORS[key2].label, allow: "clipboard-write" });
      const f = frames[key2] = { el: el2, status: "loading", helper: false };
      el2.addEventListener("load", () => {
        if (f.status === "loading") f.status = "ready";
        updateEditorNote();
      });
      editorHost.appendChild(el2);
    }
    Object.entries(frames).forEach(([k, f]) => {
      f.el.hidden = k !== key2;
    });
    drawEditorBar();
    updateEditorNote();
  }
  function updateEditorNote() {
    const f = frames[editorKey];
    editorNote.replaceChildren();
    editorNote.hidden = true;
    if (!f || editorKey !== "feildmaster") return;
    if (f.status === "broken") {
      editorNote.append(
        h("span", { text: "feildmaster's editor didn't start inside this page." }),
        button("Open its site \u2197", () => window.open(EDITORS.feildmaster.url, "_blank", "noopener"))
      );
      editorNote.hidden = false;
    }
  }
  window.addEventListener("message", (e) => {
    if (!e.data || e.data.tag !== FRAME_MESSAGE) return;
    const key2 = Object.keys(frames).find((k) => frames[k].el.contentWindow === e.source);
    if (!key2 || e.origin !== EDITORS[key2].origin) return;
    const f = frames[key2];
    f.helper = true;
    if (e.data.type === "cards") {
      if (gallery) gallery.receiveCards({ ...e.data, source: key2 });
      return;
    }
    if (e.data.status) {
      f.status = e.data.status;
      updateEditorNote();
    }
  });
  gallery = buildGalleryPanel({
    tools: [keyButton(openKeyDialog), deviceButton(openDeviceDialog)],
    requestRead: () => {
      const f = frames[editorKey];
      if (!f) return "Open an editor first (Editor, in the top bar).";
      if (f.status === "loading") return "The editor is still loading.";
      if (!f.helper) return "Reading straight from an editor needs Wizascript. Without it, use Add files\u2026: UC Editor's group download (.uceditor) or a card PNG.";
      f.el.contentWindow.postMessage({ tag: FRAME_MESSAGE, type: "read" }, EDITORS[editorKey].origin);
      return null;
    },
    editorLabel: (key2) => EDITORS[key2 || editorKey].label,
    wheelPages: () => true,
    reviewerKey,
    onKeyRejected: (code) => forgetKey2(code === "key_expired" ? "Your gallery key has expired, so it was removed." : "Your gallery key was revoked, so it was removed."),
    linkSteps,
    watchLink: true,
    submitNote: "Make cards in an editor (Editor, in the top bar) and save them to a file: UC Editor's group download (.uceditor), or feildmaster's Export \u2192 Download (.json). Then Add files\u2026. With Wizascript installed, Read from this editor works too."
  });
  gallery.el.classList.add("wz-site-panel");
  main.appendChild(gallery.el);
  gallery.onChange(syncNav);
  function syncNav() {
    if (gallery && current && current !== "editor") {
      const v = gallery.view();
      if (v !== current && v !== "editor") {
        current = v;
        document.body.dataset.view = v;
        if (location.hash !== "#" + v) history.replaceState(null, "", "#" + v);
      }
    }
    const view = current;
    nav.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.view === view));
    const review = nav.querySelector('[data-view="review"]');
    review.style.display = gallery && gallery.isReviewer() ? "" : "none";
    const n = gallery ? gallery.pendingCount() : 0;
    const count = review.querySelector(".count");
    count.textContent = n ? String(n) : "";
    count.style.display = n ? "" : "none";
  }
  var current = null;
  function go(view, { replace = false, keepHash = false } = {}) {
    if (!VIEWS.some(([v]) => v === view) && view !== "notes") view = "browse";
    if (view === "review" && !gallery.isReviewer()) view = "browse";
    if (view === current) return;
    current = view;
    const hash2 = "#" + view;
    if (!keepHash && location.hash !== hash2) history[replace ? "replaceState" : "pushState"](null, "", hash2);
    document.body.dataset.view = view;
    if (view === "editor") {
      gallery.setView("editor");
      showEditor(editorKey);
    } else gallery.setView(view);
    syncNav();
  }
  var postLayer = null;
  async function showPost(hash2) {
    const m = /^post=([0-9a-z-]{3,12})(&shot=1)?$/.exec(hash2);
    if (!m) return false;
    if (postLayer) postLayer.remove();
    const shot = !!m[2];
    const close = () => {
      if (postLayer) {
        postLayer.remove();
        postLayer = null;
      }
      history.replaceState(null, "", "#browse");
      go("browse", { replace: true });
    };
    const foot = shot ? null : h("div", { class: "wz-pv-foot" }, button("Browse the Card Gallery", close, { primary: true }));
    postLayer = h("div", { class: `wz-site-post${shot ? " shot" : ""}`, onclick: (e) => {
      if (e.target === postLayer && !shot) close();
    } });
    document.body.appendChild(postLayer);
    const view = await postView(m[1], { foot });
    postLayer.append(view);
    if (view.whenShown) await view.whenShown();
    return true;
  }
  function route(hash2, opts) {
    if (/^post=/.test(hash2)) {
      showPost(hash2);
      if (!current) go("browse", { replace: true, keepHash: true });
      return;
    }
    if (postLayer) {
      postLayer.remove();
      postLayer = null;
    }
    go(hash2, opts);
  }
  window.addEventListener("popstate", () => route(location.hash.slice(1)));
  window.addEventListener("pagehide", () => gallery.flush());
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") gallery.flush();
  });
  checkFrameImages();
  route(location.hash.slice(1) || "browse", { replace: true });
  gallery.opened();
  recheckKey(toast);
  var notePop = h("div", { class: "wz-site-notepop", role: "status" });
  document.body.appendChild(notePop);
  setTimeout(async () => {
    const fresh = await newNoteAlerts({ every: 6e4 }).catch(() => []);
    if (!fresh.length) return;
    const openIt = () => {
      notePop.classList.remove("on");
      go("notes");
      gallery.openNote(fresh[0].id);
    };
    notePop.replaceChildren(
      h("button", { type: "button", class: "wz-site-notepop-main", onclick: openIt }, h("span", { class: "ic", text: "\u2709" }), h("span", { text: alertText(fresh) })),
      h("button", { type: "button", class: "wz-site-notepop-x", title: "Dismiss", text: "\xD7", onclick: () => notePop.classList.remove("on") })
    );
    notePop.classList.add("on");
  }, 1500);
  GM_deleteValue("wizascript.site.samples");
})();
