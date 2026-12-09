(() => {
  // S19 19.1. Arrays hold the first and subsequent activation breakpoints.
  const traitRows = [
    ['心之钢', '1 3 5 7', 1], ['R&B', '1 2'], ['爵士乐', '2 3 4', 1],
    ['K/DA', '3 5 7 10 13 15 21', 1], ['海之歌', '3 5 7', 1],
    ['古典乐', '2 4 6', 1], ['大触打击乐', '2 3 4', 1], ['高能流行', '2 3 4 5', 1],
    ['离子火花', '3 5 7 10', 1], ['五杀乐队', '3 5 7', 1],
    ['摇滚恶魔', '3 4 5 7', 1], ['真实伤害', '3 5', 1], ['电子舞曲', '2'], ['国风', '2 3 4'],
    ['护卫', '2 4 6', 1], ['主宰', '2 4 6', 1], ['主唱', '2 4 6', 1], ['法师', '2 4 6', 1],
    ['编舞师', '2 3 4 5', 1], ['舞者', '2 4 6', 1], ['经纪人', '2 3 4', 1],
    ['安可', '2 4'], ['音乐制作人', '2 4', 1], ['迅击鼓手', '2 3 4 5', 1],
    ['天才', '2 3 4 5', 1], ['非主流', '2 3 4 5', 1], ['花式射手', '2 3 4'],
    ['合奏', '3 5']
  ];

  const traits = traitRows.map(([name, tiers, emblem], index) => ({
    index, name, tiers: tiers.split(' ').map(Number), emblem: Boolean(emblem)
  }));
  const traitByName = Object.fromEntries(traits.map(trait => [trait.name, trait.index]));

  // name | natural traits | common aliases. A leading + indicates an unlock card.
  const roster = [
    [1, `
伊莉丝|离子火花 主唱|蜘蛛 yls
纳尔|五杀乐队 花式射手|ne
卡特琳娜|古典乐 舞者|卡特 kt
凯隐|心之钢 舞者|ky
凯南|真实伤害 护卫|电耗子 kn
+可酷伯|高能流行 主唱|kkb
莉莉娅|K/DA 护卫|小鹿 lly
妮蔻|K/DA 安可 天才|nk
奥拉夫|五杀乐队 摇滚恶魔 主宰|狂战 olf
瑟提|心之钢 主唱|腕豪 st
塔里克|海之歌 主宰|宝石 tlk
韦鲁斯|摇滚恶魔 安可|维鲁斯 wls
芸阿娜|离子火花 迅击鼓手|云阿娜 yan
吉格斯|高能流行 法师 迅击鼓手|炸弹人 jgs
佐伊|海之歌 法师|zy`],
    [2, `
安妮|离子火花 法师 主宰|an
+艾希|海之歌 迅击鼓手|寒冰 ax
卡蜜尔|摇滚恶魔 舞者|青钢影 卡密尔 kme
伊泽瑞尔|心之钢 安可|EZ yzre
古拉加斯|K/DA 主宰|酒桶 gljs
俄洛伊|大触打击乐 主唱|ely
贾克斯|电子舞曲 护卫 迅击鼓手|武器 jks
卡尔萨斯|五杀乐队 法师|死歌 kess
卢锡安|爵士乐 音乐制作人 安可|奥巴马 lxa
+璐璐|高能流行 编舞师|露露 ll
拉克丝|离子火花 天才|光辉 拉克斯 lks
内瑟斯|古典乐 护卫|狗头 nss
奇亚娜|真实伤害 非主流|qyn
烈娜塔·戈拉斯克|古典乐 编舞师|烈娜塔 炼金男爵 lnt
雷克顿|海之歌 主唱|鳄鱼 lkd
+莎弥拉|古典乐 非主流 花式射手|沙弥拉 莎米拉 sml
+萨勒芬妮|独立音乐人|萨勒芬尼 slfn
+崔丝塔娜|高能流行 音乐制作人|小炮 cstn`],
    [3, `
阿木木|EMO|木木 amm
巴德|爵士乐 迅击鼓手|bd
布隆|大触打击乐 主宰|bl
贝蕾亚|离子火花 舞者|贝雷亚 bly
德莱文|大触打击乐 花式射手|斧头 dlw
艾克|真实伤害 主宰 天才|ak
+伊芙琳|K/DA 非主流|寡妇 yfl
加里奥|爵士乐 主唱|石像鬼 jla
奎桑提|心之钢 护卫|k奎 kst
卡莎|K/DA 花式射手|卡萨 ks
玛尔扎哈|作曲家 天才|蚂蚱 mezh
赛娜|真实伤害 音乐制作人|塞纳 sn
斯维因|摇滚恶魔 法师 主唱|乌鸦 swy
辛德拉|海之歌 编舞师|球女 xdl
+提伯斯|离子火花 护卫|熊 tbs
佛耶戈|五杀乐队 编舞师 舞者|佛爷 戈 破败王 fyg`],
    [4, `
阿狸|K/DA 编舞师|狐狸 al
+阿利斯塔|乡村音乐|牛头 alst
+拉露恩|心之钢 经纪人 天才|lle
阿萝拉|离子火花 非主流|兔子 阿罗拉 all
盖伦|合成器浪潮 编舞师|德玛 gl
格雷福斯|海之歌 非主流|男枪 glfs
烬|古典乐 安可|戏命师 jhin
+金克丝|离子火花 音乐制作人|金克斯 爆爆 jks
+凯尔|五杀乐队 迅击鼓手|天使 ke
蕾欧娜|K/DA 护卫 经纪人|日女 曙光 len
洛克|摇滚恶魔 迅击鼓手|lk
梅尔|R&B 法师|me
希瓦娜|离子火花 主唱|龙女 xwn
+锤石|古典乐 主唱|cs
+薇恩|摇滚恶魔 花式射手|VN we
+孙悟空|国风|猴子 swk
霞|国风 音乐制作人|xayah
+亚索|真实伤害 舞者|亚索 yasuo ys
永恩|心之钢 舞者|ye
约里克|五杀乐队 主宰|掘墓 牧魂人 ylk
悠米|大触打击乐 安可|猫咪 猫 ym
+扎克|海之歌 主宰|zk`],
    [5, `
+阿卡丽（K/DA）|K/DA|akl
+阿卡丽（真实伤害）|真实伤害 说唱女王|akl 真伤
+厄斐琉斯|心之钢|厄菲琉斯 月男 亚飞 efls
蒙多医生|唱片大亨 经纪人|蒙多 md
+格温|离子火花 灵罗吉他|剪刀妹 gw
+迦娜|国风 乐风仙子 天才|风女 jn
+李青|国风 天界|盲僧 ln lq
厄运小姐|8比特音乐 音乐制作人|女枪 好运姐 eyxj
+莫德凯撒|五杀乐队 末日之手|铁男 mdk
奈德丽|马里亚奇 编舞师|豹女 ndl
努努和威朗普|迪斯科 主唱|努努 雪人 nn
+派克|摇滚恶魔 非主流|pk
芮尔|R&B 节奏大师|锐尔 re
+塔莉垭|海之歌 安可|岩雀 tly
+提莫|高能流行 气氛大王|tm
崔斯特|探戈 花式射手|卡牌 cst
蔚|电子舞曲 主宰|拳姐 wei
+弗拉基米尔|古典乐 法师|吸血鬼 fljme
泽丽|哥特 迅击鼓手|zl`],
    [7, `
+娑娜|音乐总监 合奏|琴女 索娜 sona
+洛|幻翎BOYS 编舞师|luo
+纳什男爵|一只怪乐团|大龙 男爵 nsnj
+史密奇|爵士乐 舞者|smq`]
  ];

  const units = roster.flatMap(([cost, rows]) => rows.trim().split('\n').map(row => {
    const [tag, names, aliases] = row.split('|');
    const locked = tag.startsWith('+');
    const name = locked ? tag.slice(1) : tag;
    return { name, cost, locked, aliases, names: names.split(' '), slots: name === '纳什男爵' ? 2 : 1 };
  })).map((unit, index) => ({
    ...unit, index, traits: unit.names.map(name => traitByName[name]).filter(id => id !== undefined)
  }));
  const unitByName = Object.fromEntries(units.map(unit => [unit.name, unit.index]));

  // S19 19.1 合奏分组. 娑娜 is fixed and is handled separately.
  // https://www.littlebuddybot.com/zh/19.1/collab-groups/
  const medleyGroups = [
    '塔里克 卡蜜尔 伊泽瑞尔 赛娜 提伯斯 蒙多医生',
    '凯隐 芸阿娜 内瑟斯 伊芙琳 赛娜 努努和威朗普',
    '莉莉娅 瑟提 烈娜塔·戈拉斯克 德莱文 金克丝 蔚',
    '塔里克 韦鲁斯 奇亚娜 贝蕾亚 薇恩 厄运小姐',
    '凯隐 韦鲁斯 俄洛伊 卡尔萨斯 提伯斯 格雷福斯',
    '伊莉丝 纳尔 伊泽瑞尔 古拉加斯 奇亚娜 金克丝',
    '瑟提 佐伊 烈娜塔·戈拉斯克 赛娜 提伯斯 芮尔',
    '卡特琳娜 莉莉娅 卡尔萨斯 辛德拉 金克丝 努努和威朗普',
    '凯南 瑟提 卡尔萨斯 巴德 伊芙琳 崔斯特',
    '纳尔 芸阿娜 古拉加斯 奇亚娜 辛德拉 弗拉基米尔',
    '莉莉娅 伊泽瑞尔 雷克顿 玛尔扎哈 金克丝 泽丽',
    '凯南 佐伊 拉克丝 伊芙琳 加里奥 蒙多医生',
    '纳尔 凯南 伊泽瑞尔 烈娜塔·戈拉斯克 伊芙琳 洛克',
    '卡特琳娜 拉克丝 雷克顿 伊芙琳 奎桑提 芮尔',
    '卡特琳娜 韦鲁斯 俄洛伊 赛娜 提伯斯 崔斯特',
    '凯隐 烈娜塔·戈拉斯克 雷克顿 布隆 伊芙琳 蒙多医生',
    '纳尔 卡蜜尔 内瑟斯 希瓦娜 悠米',
    '伊莉丝 凯隐 卡尔萨斯 玛尔扎哈 烬',
    '卡特琳娜 佐伊 古拉加斯 玛尔扎哈 盖伦',
    '凯隐 塔里克 烈娜塔·戈拉斯克 巴德 希瓦娜',
    '韦鲁斯 佐伊 内瑟斯 巴德 德莱文',
    '卡特琳娜 塔里克 卡尔萨斯 加里奥 霞',
    '莉莉娅 卡蜜尔 卡尔萨斯 布隆 阿萝拉',
    '瑟提 芸阿娜 奇亚娜 布隆 霞',
    '卡特琳娜 芸阿娜 雷克顿 德莱文 阿狸',
    '纳尔 凯南 古拉加斯 阿木木 阿萝拉',
    '莉莉娅 俄洛伊 烈娜塔·戈拉斯克 贝蕾亚 梅尔',
    '芸阿娜 佐伊 俄洛伊 奎桑提 烬',
    '韦鲁斯 拉克丝 雷克顿 布隆 盖伦',
    '纳尔 塔里克 俄洛伊 玛尔扎哈 阿狸',
    '凯南 卡尔萨斯 雷克顿 德莱文 永恩',
    '莉莉娅 拉克丝 奇亚娜 巴德 约里克',
    '莉莉娅 芸阿娜 伊泽瑞尔 加里奥 盖伦',
    '佐伊 卡蜜尔 俄洛伊 巴德 霞',
    '瑟提 古拉加斯 卡尔萨斯 贝蕾亚 悠米',
    '伊莉丝 佐伊 内瑟斯 布隆 永恩',
    '瑟提 韦鲁斯 内瑟斯 玛尔扎哈 阿萝拉',
    '伊莉丝 古拉加斯 烈娜塔·戈拉斯克 德莱文 格雷福斯',
    '纳尔 古拉加斯 雷克顿 奎桑提 梅尔',
    '伊莉丝 卡尔萨斯 奇亚娜 奎桑提 阿狸',
  ].map(group => group.split(' ').map(name => unitByName[name]));
  const medleyPool = new Set(medleyGroups.flat());
  const matchingMedleyGroups = selected => medleyGroups.filter(group => selected.every(id => group.includes(id)));

  globalThis.S19 = {
    traits, traitByName, units, unitByName, medleyPool, matchingMedleyGroups,
    aliases: { '酷炫节拍': '大触打击乐', '制作人': '音乐制作人', '打击乐': '大触打击乐',
      'kda': 'K/DA', '护卫转': '护卫', 'rb': 'R&B', '真伤': '真实伤害' },
    example: ['伊莉丝', '凯隐', '卡尔萨斯', '玛尔扎哈', '烬']
  };
})();

(() => {
  const { units, traits, unitByName, traitByName, medleyPool } = globalThis.S19;
  const medley = traitByName['合奏'];
  const kda = traitByName['K/DA'];
  const akali = [unitByName['阿卡丽（K/DA）'], unitByName['阿卡丽（真实伤害）']];
  const goal = 9;
  const back4 = new Set('阿狸 拉露恩 阿萝拉 烬 金克丝 凯尔 梅尔 薇恩 霞 悠米'.split(' ').map(name => unitByName[name]));
  const front4 = new Set('阿利斯塔 盖伦 蕾欧娜 希瓦娜 锤石 孙悟空 约里克 扎克'.split(' ').map(name => unitByName[name]));
  const isBack = id => back4.has(id);
  const isFront = id => front4.has(id);
  const thresh = unitByName['锤石'];
  const accessibleFiveCosts = new Set(['弗拉基米尔', '塔莉垭', '派克'].map(name => unitByName[name]));
  const special = unit => akali.includes(unit.index) || unit.name === '提莫' || unit.names.includes('国风');

  function rulesFor(options) {
    const selected = new Set(options.medley.filter(id => medleyPool.has(id)));
    const required = new Set(options.keep);
    const unlocked = new Set(options.unlocked);
    const stars = units.map(unit => options.stars[unit.index] || 1);
    const badges = traits.map(trait => {
      const value = Number(options.emblems[trait.index]) || 0;
      return trait.emblem ? Math.max(0, Math.min(3, Math.floor(value))) : 0;
    });
    const choices = units.filter(unit => unit.name !== '史密奇' &&
      (required.has(unit.index) || ((!options.allowUnlocks || !special(unit)) && unit.cost <= options.cost &&
        (!unit.locked || options.allowUnlocks || unlocked.has(unit.index)))));
    const byUnit = units.map(unit => {
      const ids = unit.traits.filter(id => id !== medley);
      if (selected.has(unit.index) || unit.name === '娑娜') ids.push(medley);
      return ids.map(id => [id, id === kda ? stars[unit.index] : 1]);
    });
    const counted = traits.map(trait => trait.index !== medley || options.countMedley);
    return { selected, required, stars, badges, choices, byUnit, counted, options };
  }

  function addCounts(counts, unit, model) {
    for (const [id, count] of model.byUnit[unit.index]) counts[id] += count;
  }

  function applyEmblems(board, natural, model, order) {
    const counts = Array.from(natural);
    const worn = [];
    const load = new Map(board.map(id => [id, 0]));
    const need = traits.flatMap(trait => {
      const id = trait.index;
      const missing = trait.tiers[0] - counts[id];
      if (!model.counted[id] || missing <= 0 || model.badges[id] === 0) return [];
      const eligible = board.filter(unitId => !model.byUnit[unitId].some(([tid]) => tid === id));
      return [{ id, missing, eligible }];
    });
    need.sort((a, b) => {
      if (order === 1) return a.eligible.length - b.eligible.length || a.missing - b.missing;
      if (order === 2) return b.missing - a.missing || a.eligible.length - b.eligible.length;
      return a.missing - b.missing || a.eligible.length - b.eligible.length;
    });
    for (const { id, missing, eligible } of need) {
      const candidates = eligible.filter(unitId => load.get(unitId) < 3);
      candidates.sort((a, b) => (id === kda ? model.stars[b] - model.stars[a] : 0) ||
        load.get(a) - load.get(b) || Number(model.selected.has(a)) - Number(model.selected.has(b)) ||
        units[a].cost - units[b].cost || a - b);
      const picked = [];
      let gained = 0;
      for (const unitId of candidates) {
        if (picked.length === model.badges[id] || gained >= missing) break;
        picked.push(unitId);
        gained += id === kda ? model.stars[unitId] : 1;
      }
      if (gained < missing) continue;
      counts[id] += gained;
      for (const unitId of picked) {
        load.set(unitId, load.get(unitId) + 1);
        worn.push({ trait: id, unit: unitId });
      }
    }
    return { counts, worn };
  }

  function evaluate(board, model, natural) {
    let counts = natural;
    let worn = [];
    if (model.badges.some(Boolean)) {
      const versions = [0, 1, 2].map(order => applyEmblems(board, natural, model, order));
      const size = version => traits.filter(trait => model.counted[trait.index] &&
        version.counts[trait.index] >= trait.tiers[0]).length;
      versions.sort((a, b) => size(b) - size(a) || a.worn.length - b.worn.length);
      ({ counts, worn } = versions[0]);
    }
    const active = traits.flatMap(trait => {
      const count = counts[trait.index];
      if (count < trait.tiers[0]) return [];
      const tier = trait.tiers.reduce((level, value) => value <= count ? value : level, trait.tiers[0]);
      return [{ id: trait.index, name: trait.name, count, tier, counted: model.counted[trait.index] }];
    });
    const population = board.reduce((sum, id) => sum + units[id].slots, 0);
    const points = active.filter(trait => trait.counted).length;
    const retained = board.filter(id => model.selected.has(id)).length;
    const price = board.reduce((sum, id) => sum + units[id].cost, 0);
    const highCosts = board.filter(id => units[id].cost >= 4).length;
    const fiveCosts = board.filter(id => units[id].cost >= 5).length;
    const sevenCosts = board.filter(id => units[id].cost === 7).length;
    const medleyCount = counts[medley];
    const eight = model.options.population === 8;
    const front = eight && board.some(isFront);
    const threes = eight ? board.filter(id => units[id].cost === 3).length : 0;
    const easyFiveCosts = eight && model.options.allowUnlocks
      ? board.filter(id => accessibleFiveCosts.has(id)).length : 0;
    const hasEasyFiveCost = easyFiveCosts > 0;
    const core = Math.min(4, highCosts - fiveCosts + easyFiveCosts);
    const harderFiveCosts = fiveCosts - easyFiveCosts;
    const usesThresh = eight && board.includes(thresh);
    return { eight, front, threes, core, hasEasyFiveCost, harderFiveCosts, usesThresh, board, population,
      active, points, retained, medleyCount, price, highCosts, fiveCosts, sevenCosts, worn };
  }

  function compare(a, b, mode) {
    const gap = Math.max(0, goal - a.points) - Math.max(0, goal - b.points);
    if (gap) return gap;
    if (a.usesThresh !== b.usesThresh) return Number(a.usesThresh) - Number(b.usesThresh);
    if (a.eight && mode === 'high') return b.front - a.front || b.core - a.core ||
      Number(b.hasEasyFiveCost) - Number(a.hasEasyFiveCost) ||
      a.harderFiveCosts - b.harderFiveCosts || b.retained - a.retained ||
      b.points - a.points || a.worn.length - b.worn.length || a.price - b.price;
    if (mode === 'high') return b.highCosts - a.highCosts ||
      Math.min(b.retained, 3) - Math.min(a.retained, 3) || b.fiveCosts - a.fiveCosts ||
      b.sevenCosts - a.sevenCosts || b.retained - a.retained || b.points - a.points ||
      a.worn.length - b.worn.length || a.price - b.price;
    if (mode === 'traits') return b.points - a.points || b.retained - a.retained ||
      a.fiveCosts - b.fiveCosts || a.price - b.price || a.worn.length - b.worn.length;
    if (mode === 'cheap') return a.fiveCosts - b.fiveCosts || a.price - b.price ||
      b.retained - a.retained || a.worn.length - b.worn.length || b.points - a.points;
    return b.retained - a.retained || a.fiveCosts - b.fiveCosts ||
      a.price - b.price || a.worn.length - b.worn.length || b.points - a.points;
  }

  function scan(model, variant, output) {
    const { choices, options, required, selected, counted, stars, badges } = model;
    const eightCostWeight = units.map(unit => {
      if (unit.cost === 4) return 2;
      if (unit.cost < 5) return 0;
      return options.allowUnlocks && accessibleFiveCosts.has(unit.index) ? 2.8 : -0.8;
    });
    const highPriority = variant === 'high' || variant === 'highMedley' || variant === 'balanced';
    const width = highPriority ? 220 : variant === 'traits' ? 112 : 136;
    const bins = Array.from({ length: options.population + 1 }, () => new Map());
    const startBoard = [...required].sort((a, b) => a - b);
    const startCounts = new Uint8Array(traits.length);
    let startSlots = 0;
    for (const id of startBoard) {
      addCounts(startCounts, units[id], model);
      startSlots += units[id].slots;
    }
    if (startSlots > options.population || akali.every(id => required.has(id))) return;
    const start = {
      board: startBoard, counts: startCounts, price: 0, high: 0, rare: 0,
      retained: startBoard.filter(id => selected.has(id)).length, score: 0
    };
    bins[startSlots].set(startBoard.join(','), start);
    const targets = traits.map(trait => trait.tiers[0]);
    const maxStar = Math.max(1, ...stars);
    const badgeWeight = badges.map((count, id) => id === kda ? count * maxStar : count);
    const open = choices.filter(unit => !required.has(unit.index));

    for (let slots = startSlots; slots <= options.population; slots += 1) {
      const pending = [...bins[slots].entries()].sort((a, b) => b[1].score - a[1].score);
      bins[slots].clear();
      for (const [signature, state] of pending.slice(0, width)) {
        const { board, counts, price, high, rare, retained } = state;
        if (slots >= 4 && (options.population !== 8 || board.some(isBack)) && counts[medley] >= options.minimumMedley && output.get(signature) === undefined) {
          output.set(signature, evaluate(board, model, counts));
        }
        if (slots === options.population || counts[medley] + options.population - slots < options.minimumMedley) continue;
        for (const unit of open) {
          const id = unit.index;
          const nextSlots = slots + unit.slots;
          if (nextSlots > options.population || board.includes(id) ||
            (id === akali[0] && board.includes(akali[1])) || (id === akali[1] && board.includes(akali[0]))) continue;
          if (options.population === 8 && nextSlots === 8 && !isBack(id) && !board.some(isBack)) continue;
          const nextBoard = [...board];
          const after = nextBoard.findIndex(member => member > id);
          if (after < 0) nextBoard.push(id);
          else nextBoard.splice(after, 0, id);
          const key = nextBoard.join(',');
          if (bins[nextSlots].has(key)) continue;
          const nextCounts = counts.slice();
          addCounts(nextCounts, unit, model);
          const nextPrice = price + unit.cost;
          const nextHigh = high + Number(unit.cost >= 4);
          const nextRare = rare + Number(unit.cost >= 5);
          const kept = retained + Number(selected.has(id));
          let strength = 0;
          let live = 0;
          let near = 0;
          for (let tid = 0; tid < targets.length; tid += 1) {
            if (!counted[tid]) continue;
            const count = nextCounts[tid];
            const needed = targets[tid];
            if (count >= needed) {
              live += 1;
              strength += Math.min(2, count - needed) * 0.14;
            } else if (count > 0 || badgeWeight[tid] > 0) {
              const badgePotential = Math.min(board.length + 1, badgeWeight[tid]);
              const fill = Math.min(needed, count + badgePotential);
              if (fill === needed) live += 0.94;
              else near += (fill / needed) ** 1.35;
            }
          }
          const gain = nextSlots === options.population ? 0 : 1;
          const selectionFactor = variant === 'highMedley' ? 2.8 : variant === 'recommended' ? 2.6 : 0.48;
          const expenseFactor = variant === 'cheap' ? 0.7 : 0.12;
          const costPriority = highPriority && options.population === 8
            ? Number(nextBoard.some(isBack)) * 4 + Number(nextBoard.some(isFront)) * (variant === 'balanced' ? 15 : 3) +
              nextBoard.reduce((sum, i) => sum + eightCostWeight[i], 0)
            : highPriority ? nextHigh * 4.2 + nextRare * 1.65
            : -nextPrice * expenseFactor - nextRare * (variant === 'cheap' ? 2 : 0.5);
          const unlockPenalty = options.population === 8 && nextBoard.includes(thresh) ? 5 : 0;
          const score = live * 5 + near * (1.85 * gain + 0.15) + strength +
            kept * selectionFactor + Math.min(options.minimumMedley, nextCounts[medley]) * 3.0 + costPriority - unlockPenalty;
          const bin = bins[nextSlots];
          bin.set(key, { board: nextBoard, counts: nextCounts, price: nextPrice, high: nextHigh, rare: nextRare, retained: kept, score });
          if (bin.size > width * 14) {
            const best = [...bin.entries()].sort((a, b) => b[1].score - a[1].score).slice(0, width * 4);
            bins[nextSlots] = new Map(best);
          }
        }
      }
    }
  }

  function refineHigh(model, output) {
    const visited = new Set(output.keys());
    let seeds = [...output.values()].filter(plan => plan.points >= goal)
      .sort((a, b) => compare(a, b, 'high')).slice(0, 8);
    for (let pass = 0; pass < 2 && seeds.length; pass += 1) {
      const improved = [];
      for (const seed of seeds) {
        for (const remove of [...seed.board, null]) {
          if (model.required.has(remove)) continue;
          const remaining = seed.board.filter(id => id !== remove);
          const available = model.options.population - seed.population + (units[remove]?.slots || 0);
          for (const unit of model.choices) {
            if (unit.cost < (model.options.population === 8 ? 3 : 4) || unit.slots > available || seed.board.includes(unit.index)) continue;
            const board = [...remaining, unit.index].sort((a, b) => a - b);
            if ((model.options.population === 8 && !board.some(isBack)) || akali.every(id => board.includes(id))) continue;
            const signature = board.join(',');
            if (visited.has(signature)) continue;
            visited.add(signature);
            const natural = new Uint8Array(traits.length);
            for (const id of board) addCounts(natural, units[id], model);
            if (natural[medley] < model.options.minimumMedley) continue;
            const result = evaluate(board, model, natural);
            if (result.points >= goal && compare(result, seed, 'high') < 0) {
              output.set(signature, result);
              improved.push(result);
            }
          }
        }
      }
      seeds = improved.sort((a, b) => compare(a, b, 'high')).slice(0, 8);
    }
  }

  function featuredPlan(options) {
    if (options.population !== 8 || !options.allowUnlocks) return null;
    const board = '金克丝 加里奥 希瓦娜 悠米 布隆 梅尔 卢锡安 安妮'.split(' ').map(name => unitByName[name]).sort((a, b) => a - b);
    const model = rulesFor({ ...options, emblems: {} });
    const counts = new Uint8Array(traits.length);
    for (const id of board) addCounts(counts, units[id], model);
    const plan = evaluate(board, model, counts);
    const reasons = [];
    if (board.some(id => !model.choices.includes(units[id]))) reasons.push('最高费用低于 4 费');
    const missing = options.keep.filter(id => !board.includes(id)).map(id => units[id].name);
    if (missing.length) reasons.push('未包含必留棋子' + missing.join('、'));
    if (plan.medleyCount < options.minimumMedley) reasons.push('未达到 ' + options.minimumMedley + ' 合奏');
    if (plan.points < goal) reasons.push('未满足九羁绊');
    return { ...plan, featured: true, conflict: reasons.join('，') };
  }

  function solve(options) {
    const model = rulesFor(options);
    const output = new Map();
    const modes = ['high', 'recommended', 'cheap', 'traits'];
    for (const variant of modes) scan(model, variant, output);
    if (options.cost >= 4) {
      if (model.selected.size) scan(model, 'highMedley', output);
      if (options.population === 8 && ![...output.values()].some(p => p.points >= goal && p.front)) {
        scan(model, 'balanced', output);
      }
      refineHigh(model, output);
    }
    const pin = featuredPlan(options);
    if (pin && !pin.conflict) output.set(pin.board.join(','), pin);
    const boards = [...output.values()];
    const eligible = boards.some(board => board.points >= goal)
      ? boards.filter(board => board.points >= goal) : boards;
    const sections = {};
    for (const mode of modes) {
      const sorted = [...eligible].sort((a, b) =>
        (Number(!!b.featured) - Number(!!a.featured)) || compare(a, b, mode));
      const shortlist = [];
      for (const result of sorted) {
        if (shortlist.some(other => result.board.filter(id => !other.board.includes(id)).length < 2 &&
          other.board.filter(id => !result.board.includes(id)).length < 2)) continue;
        shortlist.push(result);
        if (shortlist.length === 5) break;
      }
      sections[mode] = shortlist;
    }
    return sections;
  }

  globalThis.S19Solver = { solve, evaluate, rulesFor, addCounts, isBack, isFront, featuredPlan };
  if (typeof WorkerGlobalScope !== 'undefined' && globalThis instanceof WorkerGlobalScope) {
    globalThis.onmessage = ({ data }) => {
      try {
        globalThis.postMessage({ key: data.key, results: solve(data.options) });
      } catch (error) {
        globalThis.postMessage({ key: data.key, error: String(error) });
      }
    };
  }
})();

