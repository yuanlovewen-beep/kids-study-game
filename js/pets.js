/* ==========================================================================
   原創三麗鷗粉彩風動態 SVG 萌寵、可穿戴飾品與溫馨小屋場景系統
   ========================================================================== */
(function (global) {
  const PETS = [
    {
      id: 'cloud_bunny',
      name: '雲寶',
      species: '垂耳雲朵兔',
      emoji: '🐰',
      cost: 0,
      theme: '#d9f0ff',
      bio: '軟綿綿的雲朵垂耳兔，最喜歡陪你一起解開星星謎題！',
      quotes: [
        '早安！今天也要一起收集閃亮星星喔 ✨',
        '你答題的樣子超帥氣，雲寶最喜歡你了 ♡',
        '累了就摸摸我的長耳朵，充飽電再出發！',
        '哇～我們一起去課程冒險拿獎勵吧 🌈'
      ]
    },
    {
      id: 'cream_cat',
      name: '米花',
      species: '奶泡小貓',
      emoji: '🐱',
      cost: 120,
      theme: '#ffe8f2',
      bio: '像草莓鮮奶油一樣甜的小白貓，最愛吃點心和看故事書！',
      quotes: [
        '喵嗚～今天想先複習國語還是數學呢？🎀',
        '答對題目我會跳開心舞給你看喔！',
        '再收集幾顆星星就能幫小屋換新家具了呢 🏡',
        '有米花陪著你，困難的題目都不怕～'
      ]
    },
    {
      id: 'pudding_shiba',
      name: '布丁',
      species: '布丁柴犬',
      emoji: '🐶',
      cost: 180,
      theme: '#fff3cc',
      bio: '圓滾滾的焦糖布丁柴犬，活力滿滿又超有耐心！',
      quotes: [
        '汪！布丁已經準備好陪你挑戰高分了 ⭐',
        '不小心答錯沒關係，我們去錯題特訓營變超強！',
        '摸摸頭最舒服了～布丁最愛你 💛',
        '連續登入可以拿超棒的扭蛋券喔！'
      ]
    },
    {
      id: 'berry_bear',
      name: '莓果',
      species: '草莓小熊',
      emoji: '🧸',
      cost: 240,
      theme: '#ffe0ea',
      bio: '散發淡淡草莓牛奶香氣的溫柔小熊，最愛收集徽章！',
      quotes: [
        '給你一個甜甜的草莓抱抱 🍓',
        '每天複習 5 分鐘，知識就會像小花一樣長大喔 ✿',
        '我最喜歡戴上蝴蝶結跟你一起上課了！',
        '加油加油，你離下一枚星願勳章越來越近了 🏅'
      ]
    },
    {
      id: 'mint_penguin',
      name: '企企',
      species: '薄荷企鵝',
      emoji: '🐧',
      cost: 300,
      theme: '#dff9ef',
      bio: '來自薄荷冰淇淋島的小企鵝，對自然科學充滿好奇心！',
      quotes: [
        '企企覺得自然跟生活知識超級有趣 🌿',
        '搖搖擺擺向前衝！一起拿下三顆星吧 ⭐⭐⭐',
        '記得要聽護眼提醒，讓眼睛休息一下喔 👀',
        '薄荷冰淇淋能量注入，答題一定全對！'
      ]
    },
    {
      id: 'mochi_hamster',
      name: '麻糬',
      species: '蝴蝶結倉鼠',
      emoji: '🐹',
      cost: 360,
      theme: '#f1e8ff',
      bio: '臉頰鼓鼓的小麻糬倉鼠，最擅長幫你把好知識通通記起來！',
      quotes: [
        '啾啾！麻糬的臉頰裡藏滿了幸運星星喔 🌟',
        '今天也要努力餵飽腦袋瓜跟麻糬的肚子！',
        '連連看小遊戲超級好玩，我們來試試看吧 🧩',
        '能當你的學習好夥伴，麻糬覺得好幸福 ♡'
      ]
    }
  ];

  const ACCESSORIES = [
    { id: 'ribbon_pink', name: '草莓緞帶蝴蝶結', slot: 'head', icon: '🎀', cost: 40, desc: '粉嫩大蝴蝶結，甜美度滿分！', rarity: 'common' },
    { id: 'crown_gold', name: '星願小皇冠', slot: 'head', icon: '👑', cost: 90, desc: '閃亮亮的小王子／小公主皇冠', rarity: 'rare' },
    { id: 'beret_sky', name: '雲朵畫家帽', slot: 'head', icon: '🧢', cost: 65, desc: '日系軟萌天空藍貝雷帽', rarity: 'common' },
    { id: 'flower_daisy', name: '春天小雛菊', slot: 'head', icon: '🌼', cost: 45, desc: '戴上就有好心情的小花朵', rarity: 'common' },
    { id: 'glasses_star', name: '星星粉框眼鏡', slot: 'face', icon: '🕶️', cost: 70, desc: '超可愛星星造型派對眼鏡', rarity: 'rare' },
    { id: 'glasses_round', name: '學霸圓圓眼鏡', slot: 'face', icon: '👓', cost: 50, desc: '戴起來瞬間變身聰明博士！', rarity: 'common' },
    { id: 'scarf_mint', name: '薄荷條紋圍巾', slot: 'neck', icon: '🧣', cost: 55, desc: '軟呼呼又保暖的薄荷色圍巾', rarity: 'common' },
    { id: 'bowtie_gold', name: '布丁小領結', slot: 'neck', icon: '🎗️', cost: 45, desc: '優雅可愛的奶油黃蝴蝶領結', rarity: 'common' },
    { id: 'bell_collar', name: '幸運鈴鐺項圈', slot: 'neck', icon: '🔔', cost: 60, desc: '走起路來叮叮噹噹超療癒', rarity: 'common' },
    { id: 'wings_angel', name: '軟綿天使翅膀', slot: 'back', icon: '🪽', cost: 130, desc: '稀有夢幻的雲朵小天使翅膀！', rarity: 'epic' },
    { id: 'cape_hero', name: '星星勇者披風', slot: 'back', icon: '🦸', cost: 110, desc: '披上它就能輕鬆打敗難題！', rarity: 'rare' }
  ];

  const ROOM_ITEMS = [
    { id: 'wall_pink', name: '草莓牛奶壁紙', slot: 'wall', icon: '🌸', cost: 0, desc: '甜美粉嫩的夢想房間牆壁' },
    { id: 'wall_sky', name: '晴空雲朵壁紙', slot: 'wall', icon: '☁️', cost: 60, desc: '像天空一樣清爽的粉藍壁紙' },
    { id: 'wall_mint', name: '薄荷奶霜壁紙', slot: 'wall', icon: '🍃', cost: 60, desc: '護眼又療癒的薄荷綠壁紙' },
    { id: 'wall_starry', name: '夢幻星空壁紙', slot: 'wall', icon: '🌙', cost: 100, desc: '點綴著閃亮星月的薰衣草夜空' },

    { id: 'rug_heart', name: '粉紅愛心地毯', slot: 'rug', icon: '💗', cost: 0, desc: '軟綿綿的愛心造型小地毯' },
    { id: 'rug_cloud', name: '雲朵奶油地毯', slot: 'rug', icon: '🫧', cost: 55, desc: '踩起來像雲一樣舒服的白地毯' },
    { id: 'rug_rainbow', name: '彩虹條紋地毯', slot: 'rug', icon: '🌈', cost: 85, desc: '七彩粉彩條紋，讓房間亮起來！' },

    { id: 'prop_plushie', name: '小熊抱枕娃娃', slot: 'propLeft', icon: '🧸', cost: 50, desc: '放在房間左側的超萌小熊玩偶' },
    { id: 'prop_books', name: '彩虹故事書架', slot: 'propLeft', icon: '📚', cost: 75, desc: '擺滿繪本與知識寶典的小書櫃' },
    { id: 'prop_plant', name: '微笑幸福盆栽', slot: 'propRight', icon: '🪴', cost: 50, desc: '讓眼睛放鬆的可愛微笑盆栽' },
    { id: 'prop_cake', name: '草莓下午茶桌', slot: 'propRight', icon: '🍰', cost: 80, desc: '擺著草莓蛋糕的夢幻小茶几' }
  ];

  function renderFace(mood) {
    if (mood === 'sleepy') {
      return `
        <path d="M74 106 Q82 112 90 106" fill="none" stroke="#5a4254" stroke-width="4" stroke-linecap="round"/>
        <path d="M130 106 Q138 112 146 106" fill="none" stroke="#5a4254" stroke-width="4" stroke-linecap="round"/>
        <ellipse cx="70" cy="118" rx="10" ry="6" fill="#ffacc8" opacity="0.75"/>
        <ellipse cx="150" cy="118" rx="10" ry="6" fill="#ffacc8" opacity="0.75"/>
        <ellipse cx="110" cy="118" rx="4.5" ry="3.5" fill="#ff8fb6"/>
        <text x="155" y="72" font-size="18" font-weight="900" fill="#8fa7d9">Z</text>
        <text x="170" y="56" font-size="14" font-weight="900" fill="#a8bce8">z</text>
      `;
    }
    if (mood === 'excited' || mood === 'love') {
      return `
        <path d="M74 108 Q82 96 90 108" fill="none" stroke="#5a4254" stroke-width="4.2" stroke-linecap="round"/>
        <path d="M130 108 Q138 96 146 108" fill="none" stroke="#5a4254" stroke-width="4.2" stroke-linecap="round"/>
        <ellipse cx="68" cy="118" rx="12" ry="7" fill="#ff9cc2" opacity="0.85"/>
        <ellipse cx="152" cy="118" rx="12" ry="7" fill="#ff9cc2" opacity="0.85"/>
        <path d="M101 116 Q110 130 119 116 Z" fill="#ff7fa9" stroke="#5a4254" stroke-width="3" stroke-linejoin="round"/>
        <text x="34" y="72" font-size="18" fill="#ffb830">✦</text>
        <text x="172" y="78" font-size="18" fill="#ff7eb6">♡</text>
      `;
    }
    if (mood === 'thinking') {
      return `
        <ellipse cx="82" cy="106" rx="6.5" ry="7.5" fill="#5a4254"/>
        <circle cx="80" cy="103" r="2.4" fill="#fff"/>
        <ellipse cx="138" cy="106" rx="6.5" ry="7.5" fill="#5a4254"/>
        <circle cx="136" cy="103" r="2.4" fill="#fff"/>
        <ellipse cx="69" cy="118" rx="10" ry="6" fill="#ffb3ce" opacity="0.75"/>
        <ellipse cx="151" cy="118" rx="10" ry="6" fill="#ffb3ce" opacity="0.75"/>
        <circle cx="110" cy="119" r="4.5" fill="#ff8fb6" stroke="#5a4254" stroke-width="2.5"/>
        <text x="166" y="70" font-size="22" font-weight="900" fill="#7c9df0">?</text>
      `;
    }
    if (mood === 'cheer') {
      return `
        <ellipse cx="82" cy="105" rx="7" ry="8" fill="#5a4254"/>
        <circle cx="80" cy="102" r="2.8" fill="#fff"/>
        <circle cx="85" cy="108" r="1.4" fill="#fff"/>
        <ellipse cx="138" cy="105" rx="7" ry="8" fill="#5a4254"/>
        <circle cx="136" cy="102" r="2.8" fill="#fff"/>
        <circle cx="141" cy="108" r="1.4" fill="#fff"/>
        <ellipse cx="69" cy="118" rx="11" ry="6.5" fill="#ff9fc2" opacity="0.82"/>
        <ellipse cx="151" cy="118" rx="11" ry="6.5" fill="#ff9fc2" opacity="0.82"/>
        <path d="M101 116 Q105.5 123 110 117 Q114.5 123 119 116" fill="none" stroke="#5a4254" stroke-width="3.4" stroke-linecap="round"/>
        <text x="168" y="68" font-size="18" fill="#ff9f43">✨</text>
      `;
    }
    // default: happy
    return `
      <ellipse cx="82" cy="106" rx="6.8" ry="8" fill="#5a4254"/>
      <circle cx="79.5" cy="102.5" r="2.7" fill="#fff"/>
      <circle cx="84.5" cy="109" r="1.3" fill="#fff"/>
      <ellipse cx="138" cy="106" rx="6.8" ry="8" fill="#5a4254"/>
      <circle cx="135.5" cy="102.5" r="2.7" fill="#fff"/>
      <circle cx="140.5" cy="109" r="1.3" fill="#fff"/>
      <ellipse cx="69" cy="118" rx="11" ry="6.2" fill="#ffb0cd" opacity="0.78"/>
      <ellipse cx="151" cy="118" rx="11" ry="6.2" fill="#ffb0cd" opacity="0.78"/>
      <path d="M102 116 Q106 122 110 116.5 Q114 122 118 116" fill="none" stroke="#5a4254" stroke-width="3.2" stroke-linecap="round"/>
    `;
  }

  function renderBackAccessory(id) {
    if (id === 'wings_angel') {
      return `
        <g stroke="#5a4254" stroke-width="3.5" stroke-linejoin="round">
          <path d="M62 142 C24 114, 18 158, 42 168 C26 174, 42 190, 68 176 Z" fill="#ffffff"/>
          <path d="M158 142 C196 114, 202 158, 178 168 C194 174, 178 190, 152 176 Z" fill="#ffffff"/>
          <path d="M58 150 C38 136, 36 154, 52 162" fill="none" stroke="#bce4ff" stroke-width="3"/>
          <path d="M162 150 C182 136, 184 154, 168 162" fill="none" stroke="#bce4ff" stroke-width="3"/>
        </g>
      `;
    }
    if (id === 'cape_hero') {
      return `
        <path d="M68 138 L40 198 Q110 212 180 198 L152 138 Z" fill="#ff85b3" stroke="#5a4254" stroke-width="4" stroke-linejoin="round"/>
        <polygon points="110,164 114,173 124,174 116,180 119,190 110,184 101,190 104,180 96,174 106,173" fill="#ffe266"/>
      `;
    }
    return '';
  }

  function renderHeadAccessory(id) {
    if (id === 'ribbon_pink') {
      return `
        <g transform="translate(110, 56)" stroke="#5a4254" stroke-width="3.5" stroke-linejoin="round">
          <path d="M-4 0 C-26 -18, -34 10, -6 8 Z" fill="#ff7eb6"/>
          <path d="M4 0 C26 -18, 34 10, 6 8 Z" fill="#ff7eb6"/>
          <circle cx="0" cy="3" r="8" fill="#ffb3d7"/>
        </g>
      `;
    }
    if (id === 'crown_gold') {
      return `
        <g transform="translate(110, 48)" stroke="#5a4254" stroke-width="3.5" stroke-linejoin="round">
          <path d="M-24 12 L-28 -10 L-10 2 L0 -16 L10 2 L28 -10 L24 12 Z" fill="#ffd94a"/>
          <circle cx="0" cy="-16" r="4.5" fill="#ff7eb6"/>
          <circle cx="-27" cy="-10" r="3.5" fill="#7bc6ff"/>
          <circle cx="27" cy="-10" r="3.5" fill="#7bc6ff"/>
        </g>
      `;
    }
    if (id === 'beret_sky') {
      return `
        <g transform="translate(110, 56)" stroke="#5a4254" stroke-width="3.5">
          <ellipse cx="0" cy="2" rx="36" ry="16" fill="#8dd0ff"/>
          <path d="M-2 -14 Q4 -22 10 -18" fill="none" stroke-linecap="round"/>
          <circle cx="14" cy="0" r="4.5" fill="#fff7b8" stroke="none"/>
        </g>
      `;
    }
    if (id === 'flower_daisy') {
      return `
        <g transform="translate(142, 62)" stroke="#5a4254" stroke-width="2.5">
          <circle cx="0" cy="-10" r="7" fill="#fff"/>
          <circle cx="10" cy="-3" r="7" fill="#fff"/>
          <circle cx="6" cy="8" r="7" fill="#fff"/>
          <circle cx="-6" cy="8" r="7" fill="#fff"/>
          <circle cx="-10" cy="-3" r="7" fill="#fff"/>
          <circle cx="0" cy="0" r="6.5" fill="#ffd94a"/>
        </g>
      `;
    }
    return '';
  }

  function renderFaceAccessory(id) {
    if (id === 'glasses_round') {
      return `
        <g fill="rgba(255,255,255,0.38)" stroke="#5a4254" stroke-width="3.4">
          <circle cx="82" cy="106" r="16"/>
          <circle cx="138" cy="106" r="16"/>
          <path d="M98 106 Q110 101 122 106" fill="none"/>
        </g>
      `;
    }
    if (id === 'glasses_star') {
      return `
        <g fill="rgba(255,180,220,0.45)" stroke="#f25ca2" stroke-width="3.2" stroke-linejoin="round">
          <polygon points="82,88 87,99 99,100 90,108 93,120 82,113 71,120 74,108 65,100 77,99"/>
          <polygon points="138,88 143,99 155,100 146,108 149,120 138,113 127,120 130,108 121,100 133,99"/>
          <line x1="98" y1="104" x2="122" y2="104"/>
        </g>
      `;
    }
    return '';
  }

  function renderNeckAccessory(id) {
    if (id === 'scarf_mint') {
      return `
        <g stroke="#5a4254" stroke-width="3.2" stroke-linejoin="round">
          <rect x="74" y="134" width="72" height="16" rx="8" fill="#6ee2bc"/>
          <path d="M124 146 L138 176 L118 178 L112 148 Z" fill="#6ee2bc"/>
          <line x1="88" y1="135" x2="88" y2="149" stroke="#fff" stroke-width="3"/>
          <line x1="106" y1="135" x2="106" y2="149" stroke="#fff" stroke-width="3"/>
        </g>
      `;
    }
    if (id === 'bowtie_gold') {
      return `
        <g transform="translate(110, 144)" stroke="#5a4254" stroke-width="3" stroke-linejoin="round">
          <polygon points="-20,-9 0,0 -20,9" fill="#ffd94a"/>
          <polygon points="20,-9 0,0 20,9" fill="#ffd94a"/>
          <circle cx="0" cy="0" r="6" fill="#ff9ac8"/>
        </g>
      `;
    }
    if (id === 'bell_collar') {
      return `
        <g stroke="#5a4254" stroke-width="3">
          <path d="M76 138 Q110 150 144 138" fill="none" stroke="#ff7eb6" stroke-width="8" stroke-linecap="round"/>
          <circle cx="110" cy="149" r="9" fill="#ffe055"/>
          <circle cx="110" cy="151" r="2.2" fill="#5a4254"/>
        </g>
      `;
    }
    return '';
  }

  function renderPetBase(petId) {
    const stroke = '#5a4254';
    switch (petId) {
      case 'cloud_bunny':
        return `
          <!-- 軟綿垂耳 -->
          <ellipse cx="46" cy="118" rx="22" ry="38" transform="rotate(18 46 118)" fill="#ffffff" stroke="${stroke}" stroke-width="4.5"/>
          <ellipse cx="48" cy="122" rx="12" ry="24" transform="rotate(18 48 122)" fill="#d6f0ff"/>
          <ellipse cx="174" cy="118" rx="22" ry="38" transform="rotate(-18 174 118)" fill="#ffffff" stroke="${stroke}" stroke-width="4.5"/>
          <ellipse cx="172" cy="122" rx="12" ry="24" transform="rotate(-18 172 122)" fill="#d6f0ff"/>
          <!-- 圓圓身體與小手腳 -->
          <ellipse cx="110" cy="166" rx="44" ry="34" fill="#ffffff" stroke="${stroke}" stroke-width="4.5"/>
          <ellipse cx="110" cy="170" rx="26" ry="20" fill="#eef9ff"/>
          <ellipse cx="78" cy="192" rx="14" ry="10" fill="#ffffff" stroke="${stroke}" stroke-width="4"/>
          <ellipse cx="142" cy="192" rx="14" ry="10" fill="#ffffff" stroke="${stroke}" stroke-width="4"/>
          <!-- 大頭 -->
          <ellipse cx="110" cy="104" rx="58" ry="48" fill="#ffffff" stroke="${stroke}" stroke-width="4.5"/>
          <ellipse cx="110" cy="60" rx="14" ry="8" fill="#d6f0ff"/>
        `;

      case 'cream_cat':
        return `
          <!-- 貓咪尖耳 -->
          <path d="M62 84 L56 42 L94 64 Z" fill="#fffaf4" stroke="${stroke}" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M67 76 L64 53 L85 66 Z" fill="#ffc4df"/>
          <path d="M158 84 L164 42 L126 64 Z" fill="#fffaf4" stroke="${stroke}" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M153 76 L156 53 L135 66 Z" fill="#ffc4df"/>
          <!-- 捲尾巴 -->
          <path d="M152 178 Q186 168 176 144" fill="none" stroke="${stroke}" stroke-width="11" stroke-linecap="round"/>
          <path d="M152 178 Q186 168 176 144" fill="none" stroke="#fffaf4" stroke-width="5" stroke-linecap="round"/>
          <!-- 身體 -->
          <ellipse cx="110" cy="166" rx="43" ry="33" fill="#fffaf4" stroke="${stroke}" stroke-width="4.5"/>
          <ellipse cx="110" cy="170" rx="24" ry="18" fill="#ffeef6"/>
          <ellipse cx="80" cy="192" rx="13" ry="9" fill="#fffaf4" stroke="${stroke}" stroke-width="4"/>
          <ellipse cx="140" cy="192" rx="13" ry="9" fill="#fffaf4" stroke="${stroke}" stroke-width="4"/>
          <!-- 圓頭＋鬍鬚 -->
          <ellipse cx="110" cy="105" rx="56" ry="47" fill="#fffaf4" stroke="${stroke}" stroke-width="4.5"/>
          <line x1="44" y1="108" x2="60" y2="110" stroke="${stroke}" stroke-width="3" stroke-linecap="round"/>
          <line x1="46" y1="119" x2="62" y2="117" stroke="${stroke}" stroke-width="3" stroke-linecap="round"/>
          <line x1="176" y1="108" x2="160" y2="110" stroke="${stroke}" stroke-width="3" stroke-linecap="round"/>
          <line x1="174" y1="119" x2="158" y2="117" stroke="${stroke}" stroke-width="3" stroke-linecap="round"/>
        `;

      case 'pudding_shiba':
        return `
          <!-- 柴犬垂垂尖耳 -->
          <path d="M58 88 Q42 54 78 58 L88 76 Z" fill="#ffd98a" stroke="${stroke}" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M162 88 Q178 54 142 58 L132 76 Z" fill="#ffd98a" stroke="${stroke}" stroke-width="4.5" stroke-linejoin="round"/>
          <!-- 身體 -->
          <ellipse cx="110" cy="166" rx="44" ry="34" fill="#ffe29e" stroke="${stroke}" stroke-width="4.5"/>
          <ellipse cx="110" cy="170" rx="28" ry="22" fill="#fffaf0"/>
          <ellipse cx="80" cy="192" rx="13" ry="9" fill="#fffaf0" stroke="${stroke}" stroke-width="4"/>
          <ellipse cx="140" cy="192" rx="13" ry="9" fill="#fffaf0" stroke="${stroke}" stroke-width="4"/>
          <!-- 圓臉＋柴犬白臉頰與豆豆眉 -->
          <ellipse cx="110" cy="105" rx="57" ry="47" fill="#ffe29e" stroke="${stroke}" stroke-width="4.5"/>
          <ellipse cx="110" cy="119" rx="44" ry="30" fill="#fffaf0"/>
          <ellipse cx="88" cy="91" rx="6" ry="3.5" fill="#fffaf0"/>
          <ellipse cx="132" cy="91" rx="6" ry="3.5" fill="#fffaf0"/>
        `;

      case 'berry_bear':
        return `
          <!-- 小熊圓耳 -->
          <circle cx="64" cy="68" r="20" fill="#ffc9de" stroke="${stroke}" stroke-width="4.5"/>
          <circle cx="64" cy="68" r="10" fill="#fff5f9"/>
          <circle cx="156" cy="68" r="20" fill="#ffc9de" stroke="${stroke}" stroke-width="4.5"/>
          <circle cx="156" cy="68" r="10" fill="#fff5f9"/>
          <!-- 身體 -->
          <ellipse cx="110" cy="166" rx="45" ry="34" fill="#ffc9de" stroke="${stroke}" stroke-width="4.5"/>
          <ellipse cx="110" cy="168" rx="27" ry="20" fill="#fff5f9"/>
          <path d="M110 162 C104 156, 98 164, 110 174 C122 164, 116 156, 110 162 Z" fill="#ff7eb6"/>
          <ellipse cx="78" cy="192" rx="14" ry="10" fill="#ffc9de" stroke="${stroke}" stroke-width="4"/>
          <ellipse cx="142" cy="192" rx="14" ry="10" fill="#ffc9de" stroke="${stroke}" stroke-width="4"/>
          <!-- 頭 -->
          <ellipse cx="110" cy="105" rx="56" ry="47" fill="#ffc9de" stroke="${stroke}" stroke-width="4.5"/>
          <ellipse cx="110" cy="119" rx="22" ry="16" fill="#fff5f9"/>
        `;

      case 'mint_penguin':
        return `
          <!-- 小翅膀 -->
          <ellipse cx="56" cy="156" rx="16" ry="26" transform="rotate(24 56 156)" fill="#9cebd2" stroke="${stroke}" stroke-width="4.5"/>
          <ellipse cx="164" cy="156" rx="16" ry="26" transform="rotate(-24 164 156)" fill="#9cebd2" stroke="${stroke}" stroke-width="4.5"/>
          <!-- 圓胖企鵝身體 -->
          <ellipse cx="110" cy="134" rx="58" ry="64" fill="#a8f0da" stroke="${stroke}" stroke-width="4.5"/>
          <ellipse cx="110" cy="144" rx="42" ry="48" fill="#ffffff"/>
          <!-- 小腳ㄚ -->
          <ellipse cx="86" cy="194" rx="14" ry="8" fill="#ffd966" stroke="${stroke}" stroke-width="4"/>
          <ellipse cx="134" cy="194" rx="14" ry="8" fill="#ffd966" stroke="${stroke}" stroke-width="4"/>
          <!-- 企鵝小嘴 -->
          <ellipse cx="110" cy="114" rx="10" ry="6.5" fill="#ffd24c" stroke="${stroke}" stroke-width="3"/>
        `;

      case 'mochi_hamster':
      default:
        return `
          <!-- 圓滾滾倉鼠耳朵 -->
          <circle cx="68" cy="68" r="16" fill="#e6d6ff" stroke="${stroke}" stroke-width="4.5"/>
          <circle cx="68" cy="68" r="8" fill="#ffd6e8"/>
          <circle cx="152" cy="68" r="16" fill="#e6d6ff" stroke="${stroke}" stroke-width="4.5"/>
          <circle cx="152" cy="68" r="8" fill="#ffd6e8"/>
          <!-- 麻糬圓身 -->
          <ellipse cx="110" cy="166" rx="46" ry="34" fill="#f3ecff" stroke="${stroke}" stroke-width="4.5"/>
          <ellipse cx="110" cy="170" rx="30" ry="22" fill="#ffffff"/>
          <ellipse cx="82" cy="192" rx="12" ry="8" fill="#ffd6e8" stroke="${stroke}" stroke-width="3.8"/>
          <ellipse cx="138" cy="192" rx="12" ry="8" fill="#ffd6e8" stroke="${stroke}" stroke-width="3.8"/>
          <!-- 鼓鼓大臉頰 -->
          <ellipse cx="110" cy="108" rx="60" ry="47" fill="#f3ecff" stroke="${stroke}" stroke-width="4.5"/>
          <ellipse cx="110" cy="120" rx="45" ry="29" fill="#ffffff"/>
        `;
    }
  }

  function renderPetSVG(petId, options = {}) {
    const mood = options.mood || 'happy';
    const equipped = options.equipped || {};
    const size = options.size || '100%';
    return `
      <svg viewBox="0 0 220 220" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="萌寵角色">
        <!-- 地板小陰影 -->
        <ellipse cx="110" cy="202" rx="52" ry="10" fill="rgba(180,130,165,0.2)"/>
        ${renderBackAccessory(equipped.back)}
        ${renderPetBase(petId)}
        ${renderFace(mood)}
        ${renderFaceAccessory(equipped.face)}
        ${renderNeckAccessory(equipped.neck)}
        ${renderHeadAccessory(equipped.head)}
      </svg>
    `;
  }

  function renderRoomSVG(decor = {}) {
    const wallMap = {
      wall_pink: { top: '#ffe9f4', bot: '#fff5fa', stripe: '#ffd6ea' },
      wall_sky: { top: '#dff3ff', bot: '#f2faff', stripe: '#c7e8ff' },
      wall_mint: { top: '#dff9ef', bot: '#f2fdf8', stripe: '#c2f0df' },
      wall_starry: { top: '#e9dcff', bot: '#f6f0ff', stripe: '#d9c4ff' }
    };
    const w = wallMap[decor.wall] || wallMap.wall_pink;

    const rugSVG = decor.rug === 'rug_rainbow'
      ? `<ellipse cx="300" cy="285" rx="165" ry="38" fill="#ffd6ea" stroke="#fff" stroke-width="4"/>
         <ellipse cx="300" cy="285" rx="135" ry="30" fill="#fff3b8"/>
         <ellipse cx="300" cy="285" rx="105" ry="22" fill="#c9f2e3"/>
         <ellipse cx="300" cy="285" rx="72" ry="14" fill="#d4ebff"/>`
      : decor.rug === 'rug_cloud'
        ? `<g fill="#ffffff" stroke="#d9ecff" stroke-width="4">
             <ellipse cx="300" cy="286" rx="150" ry="34"/>
             <circle cx="195" cy="286" r="24"/>
             <circle cx="405" cy="286" r="24"/>
           </g>`
        : `<ellipse cx="300" cy="286" rx="155" ry="36" fill="#ffd1e6" stroke="#ffffff" stroke-width="5"/>
           <ellipse cx="300" cy="286" rx="125" ry="26" fill="#ffe6f2"/>`;

    const leftProp = decor.propLeft === 'prop_books'
      ? `<g transform="translate(36, 155)" stroke="#5a4254" stroke-width="3">
           <rect x="0" y="0" width="84" height="106" rx="12" fill="#ffe9c7"/>
           <line x1="6" y1="36" x2="78" y2="36"/>
           <line x1="6" y1="72" x2="78" y2="72"/>
           <rect x="12" y="10" width="14" height="24" rx="3" fill="#ff9cc2"/>
           <rect x="28" y="12" width="14" height="22" rx="3" fill="#8fd3ff"/>
           <rect x="44" y="8" width="14" height="26" rx="3" fill="#ffe066"/>
           <rect x="14" y="46" width="16" height="24" rx="3" fill="#7ce3be"/>
           <rect x="34" y="44" width="16" height="26" rx="3" fill="#c9a8ff"/>
         </g>`
      : decor.propLeft === 'prop_plushie'
        ? `<g transform="translate(52, 198)" stroke="#5a4254" stroke-width="3">
             <circle cx="16" cy="14" r="10" fill="#ffd2a6"/>
             <circle cx="52" cy="14" r="10" fill="#ffd2a6"/>
             <circle cx="34" cy="28" r="22" fill="#ffd2a6"/>
             <ellipse cx="34" cy="56" rx="22" ry="18" fill="#ffd2a6"/>
             <circle cx="27" cy="26" r="2.5" fill="#5a4254"/>
             <circle cx="41" cy="26" r="2.5" fill="#5a4254"/>
             <path d="M30 33 Q34 37 38 33" fill="none" stroke-linecap="round"/>
           </g>`
        : '';

    const rightProp = decor.propRight === 'prop_cake'
      ? `<g transform="translate(465, 196)" stroke="#5a4254" stroke-width="3">
           <rect x="8" y="42" width="82" height="12" rx="6" fill="#fff5e6"/>
           <rect x="20" y="54" width="10" height="24" rx="4" fill="#f7d5b2"/>
           <rect x="68" y="54" width="10" height="24" rx="4" fill="#f7d5b2"/>
           <rect x="28" y="20" width="42" height="22" rx="6" fill="#fff"/>
           <path d="M28 24 Q38 30 49 24 Q60 30 70 24 L70 18 Q49 14 28 18 Z" fill="#ff9cc2"/>
           <circle cx="49" cy="13" r="6" fill="#ff4f79"/>
         </g>`
      : decor.propRight === 'prop_plant'
        ? `<g transform="translate(480, 180)" stroke="#5a4254" stroke-width="3">
             <path d="M16 56 L58 56 L52 92 L22 92 Z" fill="#ffb899"/>
             <ellipse cx="37" cy="36" rx="14" ry="22" fill="#79e0b8"/>
             <ellipse cx="22" cy="44" rx="12" ry="18" transform="rotate(-24 22 44)" fill="#5fd1a6"/>
             <ellipse cx="52" cy="44" rx="12" ry="18" transform="rotate(24 52 44)" fill="#5fd1a6"/>
             <circle cx="31" cy="72" r="2.2" fill="#5a4254"/>
             <circle cx="43" cy="72" r="2.2" fill="#5a4254"/>
             <path d="M34 77 Q37 81 40 77" fill="none"/>
           </g>`
        : '';

    return `
      <svg viewBox="0 0 600 330" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${w.top}"/>
            <stop offset="100%" stop-color="${w.bot}"/>
          </linearGradient>
        </defs>
        <!-- 粉彩牆壁與條紋 -->
        <rect width="600" height="245" fill="url(#wallGrad)"/>
        <g opacity="0.35" fill="${w.stripe}">
          <rect x="40" y="0" width="24" height="245"/>
          <rect x="140" y="0" width="24" height="245"/>
          <rect x="240" y="0" width="24" height="245"/>
          <rect x="340" y="0" width="24" height="245"/>
          <rect x="440" y="0" width="24" height="245"/>
          <rect x="540" y="0" width="24" height="245"/>
        </g>
        <!-- 可愛圓拱窗戶 -->
        <g transform="translate(230, 32)">
          <rect x="0" y="0" width="140" height="120" rx="22" fill="#bfe8ff" stroke="#ffffff" stroke-width="8"/>
          <circle cx="38" cy="36" r="14" fill="#ffe675"/>
          <ellipse cx="96" cy="56" rx="26" ry="12" fill="#ffffff"/>
          <ellipse cx="82" cy="48" rx="14" ry="12" fill="#ffffff"/>
          <line x1="70" y1="0" x2="70" y2="120" stroke="#ffffff" stroke-width="6"/>
          <line x1="0" y1="62" x2="140" y2="62" stroke="#ffffff" stroke-width="6"/>
        </g>
        <!-- 溫馨奶油木地板 -->
        <rect y="238" width="600" height="92" fill="#fff2dc"/>
        <line x1="0" y1="238" x2="600" y2="238" stroke="#f0d8b6" stroke-width="4"/>
        ${rugSVG}
        ${leftProp}
        ${rightProp}
      </svg>
    `;
  }

  const MONSTERS = [
    { id: 'sleepy_cloud', name: '瞌睡烏雲怪', color: '#cfd9f7', cheek: '#ffb8d2' },
    { id: 'dizzy_puff', name: '迷糊泡泡怪', color: '#e3d1ff', cheek: '#ffc2dc' },
    { id: 'lazy_jelly', name: '懶洋洋果凍怪', color: '#c8f0e4', cheek: '#ffd0b0' }
  ];

  function renderMonsterSVG(monsterIdx = 0, state = 'idle') {
    const m = MONSTERS[monsterIdx % MONSTERS.length];
    const stroke = '#5a4254';
    const face = state === 'defeated'
      ? `
        <path d="M56 76 Q64 66 72 76" fill="none" stroke="${stroke}" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M108 76 Q116 66 124 76" fill="none" stroke="${stroke}" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M82 86 Q90 95 98 86" fill="none" stroke="${stroke}" stroke-width="3.5" stroke-linecap="round"/>
        <text x="20" y="38" font-size="18" fill="#ffd24c">✨</text>
        <text x="142" y="42" font-size="18" fill="#ff8ec6">🌈</text>
      `
      : state === 'hit'
        ? `
          <text x="54" y="82" font-size="20" font-weight="900" fill="${stroke}">@</text>
          <text x="108" y="82" font-size="20" font-weight="900" fill="${stroke}">@</text>
          <circle cx="90" cy="92" r="6" fill="#ff8fb6" stroke="${stroke}" stroke-width="2.5"/>
          <text x="14" y="42" font-size="22" fill="#ffd24c">💥</text>
          <text x="144" y="44" font-size="20" fill="#ff7eb6">★</text>
        `
        : `
          <path d="M54 74 Q64 80 74 74" fill="none" stroke="${stroke}" stroke-width="3.8" stroke-linecap="round"/>
          <path d="M106 74 Q116 80 126 74" fill="none" stroke="${stroke}" stroke-width="3.8" stroke-linecap="round"/>
          <ellipse cx="90" cy="88" rx="6" ry="4" fill="#ff9cc2" stroke="${stroke}" stroke-width="2.2"/>
          <text x="140" y="42" font-size="15" font-weight="900" fill="#8b9bd6">Zzz</text>
        `;

    return `
      <svg viewBox="0 0 180 130" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${m.name}">
        <ellipse cx="90" cy="118" rx="48" ry="8" fill="rgba(130,120,165,0.18)"/>
        <g fill="${state === 'defeated' ? '#fff7d6' : m.color}" stroke="${stroke}" stroke-width="4" stroke-linejoin="round">
          <circle cx="52" cy="76" r="28"/>
          <circle cx="128" cy="76" r="28"/>
          <circle cx="90" cy="54" r="34"/>
          <ellipse cx="90" cy="84" rx="54" ry="26"/>
        </g>
        <!-- 蓋住內部接線讓雲朵軟綿綿 -->
        <g fill="${state === 'defeated' ? '#fff7d6' : m.color}">
          <circle cx="54" cy="76" r="25"/>
          <circle cx="126" cy="76" r="25"/>
          <circle cx="90" cy="56" r="31"/>
          <ellipse cx="90" cy="83" rx="50" ry="23"/>
        </g>
        <ellipse cx="52" cy="88" rx="9" ry="5" fill="${m.cheek}" opacity="0.75"/>
        <ellipse cx="128" cy="88" rx="9" ry="5" fill="${m.cheek}" opacity="0.75"/>
        ${face}
      </svg>
    `;
  }

  global.PetsCatalog = {
    PETS,
    ACCESSORIES,
    ROOM_ITEMS,
    MONSTERS,
    getPet: (id) => PETS.find((p) => p.id === id) || PETS[0],
    renderPetSVG,
    renderRoomSVG,
    renderMonsterSVG
  };
})(window);
