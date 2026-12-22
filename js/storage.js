/* ==========================================================================
   本機儲存、多小孩檔案、星願目標、階梯式每日任務、每週寶箱、
   隨機驚喜掉落、7日簽到與防斷簽護盾、商城扭蛋與家長資料管理
   ========================================================================== */
(function (global) {
  const STORAGE_KEY = 'pastel_pet_academy_v1';

  const CHECKIN_REWARDS = [
    { day: 1, icon: '⭐', label: '25 星星幣', coins: 25, food: 0, shields: 0, tickets: 0 },
    { day: 2, icon: '🍓', label: '2 份草莓點心', coins: 10, food: 2, shields: 0, tickets: 0 },
    { day: 3, icon: '🌟', label: '45 星星幣', coins: 45, food: 0, shields: 0, tickets: 0 },
    { day: 4, icon: '🛡️', label: '防斷簽護盾 x1', coins: 15, food: 0, shields: 1, tickets: 0 },
    { day: 5, icon: '💰', label: '65 星星幣', coins: 65, food: 1, shields: 0, tickets: 0 },
    { day: 6, icon: '🍰', label: '點心 x3 + 40幣', coins: 40, food: 3, shields: 0, tickets: 0 },
    { day: 7, icon: '🎟️', label: '夢幻扭蛋券 + 100幣', coins: 100, food: 2, shields: 0, tickets: 1, big: true }
  ];

  // 每週累積答對題數里程碑大寶箱
  const WEEKLY_CHESTS = [
    { id: 'w1', target: 15, icon: '🥉', name: '銅星週寶箱', rewardText: '+50 ⭐ 與草莓點心 x2', coins: 50, food: 2, shields: 0, tickets: 0 },
    { id: 'w2', target: 40, icon: '🥈', name: '銀星週寶箱', rewardText: '+90 ⭐ 與防斷簽護盾 x1', coins: 90, food: 1, shields: 1, tickets: 0 },
    { id: 'w3', target: 75, icon: '👑', name: '夢幻金星大寶箱', rewardText: '+150 ⭐ 與夢幻扭蛋券 x2', coins: 150, food: 2, shields: 0, tickets: 2 }
  ];

  const ACHIEVEMENTS = [
    { id: 'first_quiz', icon: '🌱', name: '初次星願冒險', desc: '完成第 1 次課程複習關卡', check: (p) => p.stats.quizzesCompleted >= 1 },
    { id: 'perfect_star', icon: '🌟', name: '滿分三顆星', desc: '單次關卡全部答對', check: (p) => p.stats.perfectRuns >= 1 },
    { id: 'combo_5', icon: '🔥', name: '五連擊小天才', desc: '單場達成連續答對 5 題', check: (p) => p.stats.bestCombo >= 5 },
    { id: 'streak_3', icon: '📅', name: '三天好習慣', desc: '連續登入簽到達到 3 天', check: (p) => p.checkin.bestStreak >= 3 },
    { id: 'streak_7', icon: '👑', name: '七天全勤王', desc: '連續登入簽到達到 7 天', check: (p) => p.checkin.bestStreak >= 7 },
    { id: 'pet_collector', icon: '🐾', name: '萌寵好朋友', desc: '解鎖 3 隻以上可愛動物夥伴', check: (p) => p.unlockedPets.length >= 3 },
    { id: 'fashion_star', icon: '🎀', name: '粉彩換裝達人', desc: '收集 5 件以上萌寵飾品或小屋佈置', check: (p) => (p.ownedAccessories.length + p.ownedRoomItems.length) >= 5 },
    { id: 'mistake_healer', icon: '🩹', name: '錯題克服王', desc: '在錯題特訓營成功修正 3 題錯題', check: (p) => p.stats.mistakesFixed >= 3 },
    { id: 'gacha_lucky', icon: '🎡', name: '夢幻扭蛋幸運星', desc: '轉動 1 次以上夢幻扭蛋機', check: (p) => p.stats.gachaCount >= 1 },
    { id: 'scholar_50', icon: '🎓', name: '星願小博士', desc: '累積答對 50 題各科題目', check: (p) => p.stats.totalCorrect >= 50 },
    { id: 'exam_ace', icon: '🏆', name: '期中期末小狀元', desc: '在期中或期末進度測驗拿下 90 分以上', check: (p) => Array.isArray(p.examHistory) && p.examHistory.some((e) => e.score >= 90) }
  ];

  const DEFAULT_COUPONS = [
    { id: 'cp_tv', icon: '📺', name: '看喜歡的卡通 20 分鐘', cost: 120, desc: '完成今日功課後可向爸媽兌換' },
    { id: 'cp_snack', icon: '🍨', name: '挑選一個小點心或冰淇淋', cost: 150, desc: '逛超市或週末時兌換一份點心' },
    { id: 'cp_park', icon: '🎡', name: '週末決定一個出遊公園', cost: 260, desc: '小小隊長指定全家散步去處！' },
    { id: 'cp_dinner', icon: '🍕', name: '指定今晚點菜一道最愛料理', cost: 220, desc: '向大廚爸媽點一道最愛的晚餐' }
  ];

  function todayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function currentWeekKey() {
    const d = new Date();
    const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    const dayNum = date.getUTCDay() || 7;
    date.setUTCDate(date.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
    const weekNo = Math.ceil((((date - yearStart) / 86400000) + 1) / 7);
    return `${date.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
  }

  function diffDays(dateStrA, dateStrB) {
    if (!dateStrA || !dateStrB) return 999;
    const a = new Date(dateStrA + 'T00:00:00');
    const b = new Date(dateStrB + 'T00:00:00');
    return Math.round((b - a) / 86400000);
  }

  function createDailyQuestsObj() {
    return {
      date: todayStr(),
      quizzes: 0,
      correct: 0,
      petCare: 0,
      subjectsPlayed: [], // 今日玩過的不同科目代碼
      maxComboToday: 0,
      claimed: { q1: false, q2: false, q3: false, q4: false, q5: false, q6: false, goldChest: false }
    };
  }

  function createWeeklyObj() {
    return {
      weekKey: currentWeekKey(),
      correct: 0,
      claimed: { w1: false, w2: false, w3: false }
    };
  }

  function createProfile(name, grade) {
    const g = Number(grade) || 3;
    return {
      id: 'kid_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      name: name.trim() || '小星',
      grade: g,
      juniorMode: g <= 2,
      coins: 80,
      xp: 0,
      level: 1,
      food: 3,
      shields: 1,
      gachaTickets: 1,
      mood: 92,
      activePetId: 'cloud_bunny',
      unlockedPets: ['cloud_bunny'],
      ownedAccessories: ['ribbon_pink'],
      equippedAccessories: { head: 'ribbon_pink', face: null, neck: null, back: null },
      ownedRoomItems: ['wall_pink', 'rug_heart'],
      roomDecor: { wall: 'wall_pink', rug: 'rug_heart', propLeft: null, propRight: null },
      // 預設首頁星願目標（可直接替換為任何現實兌換券、萌寵、飾品或家具）
      wishGoal: { type: 'coupon', id: 'cp_tv', name: '看喜歡的卡通 20 分鐘', icon: '📺', cost: 120 },
      checkin: {
        lastDate: null,
        streak: 0,
        bestStreak: 0,
        cycleDay: 0,
        shieldUsedNotice: false
      },
      dailyQuests: createDailyQuestsObj(),
      weekly: createWeeklyObj(),
      mistakes: [],
      redeemedCoupons: [],
      examHistory: [], // 期中／期末歷次模擬考成績紀錄
      recentPrompts: [], // 最近出過的題目文字（防重複出題記憶）
      stats: {
        totalAnswered: 0,
        totalCorrect: 0,
        quizzesCompleted: 0,
        perfectRuns: 0,
        bestCombo: 0,
        mistakesFixed: 0,
        gachaCount: 0,
        monstersDefeated: 0,
        bySubject: {},
        recentLogs: []
      }
    };
  }

  function createInitialState() {
    const first = createProfile('小星', 3);
    return {
      version: 2,
      parentPin: '0000',
      eyecareMinutes: 20,
      activeProfileId: first.id,
      profiles: [first],
      coupons: DEFAULT_COUPONS.map((c) => ({ ...c })),
      customQuestions: []
    };
  }

  let state = null;

  // 向下相容舊版存檔，無痛補齊新欄位
  function migrateProfile(p) {
    if (!p.wishGoal) {
      p.wishGoal = { type: 'coupon', id: 'cp_tv', name: '看喜歡的卡通 20 分鐘', icon: '📺', cost: 120 };
    }
    if (!p.weekly || p.weekly.weekKey !== currentWeekKey()) {
      p.weekly = createWeeklyObj();
    }
    if (!p.dailyQuests) {
      p.dailyQuests = createDailyQuestsObj();
    } else {
      if (!Array.isArray(p.dailyQuests.subjectsPlayed)) p.dailyQuests.subjectsPlayed = [];
      if (typeof p.dailyQuests.maxComboToday !== 'number') p.dailyQuests.maxComboToday = 0;
      p.dailyQuests.claimed = {
        q1: false, q2: false, q3: false, q4: false, q5: false, q6: false, goldChest: false,
        ...(p.dailyQuests.claimed || {})
      };
    }
    if (typeof p.stats.monstersDefeated !== 'number') p.stats.monstersDefeated = 0;
    if (!Array.isArray(p.examHistory)) p.examHistory = [];
    if (!Array.isArray(p.recentPrompts)) p.recentPrompts = [];
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.profiles) && parsed.profiles.length > 0) {
          state = parsed;
          if (!state.coupons) state.coupons = DEFAULT_COUPONS.map((c) => ({ ...c }));
          if (!state.customQuestions) state.customQuestions = [];
          if (!state.parentPin) state.parentPin = '0000';
          if (typeof state.eyecareMinutes !== 'number') state.eyecareMinutes = 20;
          state.profiles.forEach(migrateProfile);
          ensureDailyReset();
          return state;
        }
      }
    } catch (e) {
      console.warn('讀取本機資料失敗，使用預設狀態', e);
    }
    state = createInitialState();
    save();
    return state;
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('寫入本機資料失敗', e);
    }
  }

  function getActiveProfile() {
    if (!state) load();
    let prof = state.profiles.find((p) => p.id === state.activeProfileId);
    if (!prof) {
      prof = state.profiles[0];
      state.activeProfileId = prof.id;
    }
    return prof;
  }

  function ensureDailyReset() {
    const today = todayStr();
    const wk = currentWeekKey();
    state.profiles.forEach((p) => {
      migrateProfile(p);
      if (p.dailyQuests.date !== today) {
        p.dailyQuests = createDailyQuestsObj();
      }
      if (p.weekly.weekKey !== wk) {
        p.weekly = createWeeklyObj();
      }
      if (p.checkin && p.checkin.lastDate) {
        const gap = diffDays(p.checkin.lastDate, today);
        if (gap === 2 && p.shields > 0 && p.checkin.streak > 0) {
          p.shields -= 1;
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;
          p.checkin.lastDate = yStr;
          p.checkin.shieldUsedNotice = true;
        } else if (gap >= 2) {
          p.checkin.streak = 0;
          p.checkin.cycleDay = 0;
        }
      }
    });
    save();
  }

  function xpForNextLevel(level) {
    return 100 + (level - 1) * 50;
  }

  function getLevelTitle(level) {
    if (level >= 12) return '夢幻傳說星';
    if (level >= 8) return '彩虹大博士';
    if (level >= 5) return '星願小天使';
    if (level >= 3) return '閃亮探險家';
    return '萌芽小夥伴';
  }

  function addXP(profile, amount) {
    profile.xp += amount;
    let leveledUp = false;
    while (profile.xp >= xpForNextLevel(profile.level)) {
      profile.xp -= xpForNextLevel(profile.level);
      profile.level += 1;
      profile.coins += 30;
      leveledUp = true;
    }
    save();
    return leveledUp;
  }

  function canClaimCheckin(profile) {
    return profile.checkin.lastDate !== todayStr();
  }

  function claimDailyCheckin(profile) {
    if (!canClaimCheckin(profile)) return null;
    const today = todayStr();
    const gap = profile.checkin.lastDate ? diffDays(profile.checkin.lastDate, today) : 0;

    if (gap === 1) {
      profile.checkin.streak += 1;
      profile.checkin.cycleDay = (profile.checkin.cycleDay % 7) + 1;
    } else {
      profile.checkin.streak = 1;
      profile.checkin.cycleDay = 1;
    }
    if (profile.checkin.streak > profile.checkin.bestStreak) {
      profile.checkin.bestStreak = profile.checkin.streak;
    }
    profile.checkin.lastDate = today;
    profile.checkin.shieldUsedNotice = false;

    const reward = CHECKIN_REWARDS[profile.checkin.cycleDay - 1];
    profile.coins += reward.coins;
    profile.food += reward.food;
    profile.shields += reward.shields;
    profile.gachaTickets += reward.tickets;
    addXP(profile, 20);
    save();
    return reward;
  }

  // 階梯式每日任務定義：基礎盤（3 項）+ 進階挑戰（3 項）
  function getDailyQuestDefinitions(profile) {
    const dq = profile.dailyQuests;
    const subCount = Array.isArray(dq.subjectsPlayed) ? dq.subjectsPlayed.length : 0;
    return [
      // 第一階段：基礎每日習慣（5分鐘輕鬆達成）
      { id: 'q1', tier: 1, title: '完成 1 次課程冒險', progress: Math.min(dq.quizzes, 1), target: 1, rewardCoins: 30, claimed: dq.claimed.q1 },
      { id: 'q2', tier: 1, title: '今日累積答對 5 題', progress: Math.min(dq.correct, 5), target: 5, rewardCoins: 30, claimed: dq.claimed.q2 },
      { id: 'q3', tier: 1, title: '摸摸或餵食萌寵 1 次', progress: Math.min(dq.petCare, 1), target: 1, rewardCoins: 20, claimed: dq.claimed.q3 },
      // 第二階段：進階探索挑戰（延伸動力）
      { id: 'q4', tier: 2, title: '跨科探索：挑戰 2 個不同科目', progress: Math.min(subCount, 2), target: 2, rewardCoins: 45, claimed: dq.claimed.q4 },
      { id: 'q5', tier: 2, title: '手感火熱：單場達成 4 連擊', progress: Math.min(dq.maxComboToday || 0, 4), target: 4, rewardCoins: 40, claimed: dq.claimed.q5 },
      { id: 'q6', tier: 2, title: '學霸挑戰：今日累積答對 12 題', progress: Math.min(dq.correct, 12), target: 12, rewardCoins: 55, claimed: dq.claimed.q6 }
    ];
  }

  function claimDailyQuest(profile, qid) {
    const defs = getDailyQuestDefinitions(profile);
    const q = defs.find((x) => x.id === qid);
    if (!q || q.claimed || q.progress < q.target) return false;
    profile.dailyQuests.claimed[qid] = true;
    profile.coins += q.rewardCoins;
    addXP(profile, 25);
    save();
    return q.rewardCoins;
  }

  // 今日黃金大寶箱：完成並領取 4 項以上今日任務即可開啟！
  function getDailyGoldChestStatus(profile) {
    const defs = getDailyQuestDefinitions(profile);
    const claimedCount = defs.filter((q) => q.claimed).length;
    return {
      claimedCount,
      needed: 4,
      ready: claimedCount >= 4 && !profile.dailyQuests.claimed.goldChest,
      opened: !!profile.dailyQuests.claimed.goldChest
    };
  }

  function claimDailyGoldChest(profile) {
    const st = getDailyGoldChestStatus(profile);
    if (!st.ready) return null;
    profile.dailyQuests.claimed.goldChest = true;
    profile.coins += 60;
    profile.food += 2;
    const bonusTicket = Math.random() < 0.7;
    if (bonusTicket) profile.gachaTickets += 1;
    else profile.shields += 1;
    addXP(profile, 40);
    save();
    return bonusTicket
      ? '✨ +60 ⭐、草莓點心 x2、夢幻扭蛋券 x1！'
      : '✨ +60 ⭐、草莓點心 x2、防斷簽護盾 x1！';
  }

  function claimWeeklyChest(profile, chestId) {
    const chest = WEEKLY_CHESTS.find((c) => c.id === chestId);
    if (!chest) return null;
    if (profile.weekly.claimed[chestId] || profile.weekly.correct < chest.target) return null;
    profile.weekly.claimed[chestId] = true;
    profile.coins += chest.coins;
    profile.food += chest.food;
    profile.shields += chest.shields;
    profile.gachaTickets += chest.tickets;
    addXP(profile, 50);
    save();
    return chest;
  }

  // 過關／高分時的隨機驚喜掉落（製造拆盲盒般的期待感）
  function rollSurpriseDrop(profile, isPerfect, bestCombo) {
    const chance = isPerfect ? 0.85 : bestCombo >= 4 ? 0.55 : 0.35;
    if (Math.random() > chance) return null;

    const r = Math.random();
    if (r < 0.28) {
      profile.gachaTickets += 1;
      save();
      return { icon: '🎟️', title: '神秘驚喜掉落：夢幻扭蛋券 x1！', desc: '可以直接去扭蛋機免費轉一次喔！' };
    }
    if (r < 0.56) {
      profile.food += 2;
      save();
      return { icon: '🍓', title: '神秘驚喜掉落：稀有草莓點心 x2！', desc: '快回小屋餵給萌寵升級吧！' };
    }
    if (r < 0.78) {
      profile.coins += 40;
      save();
      return { icon: '💰', title: '神秘驚喜掉落：幸運雙倍星幣 +40 ⭐！', desc: '離你的星願夢想又更近一大步！' };
    }
    profile.shields += 1;
    save();
    return { icon: '🛡️', title: '神秘驚喜掉落：防斷簽魔法護盾 x1！', desc: '守護你的連續登入火焰不斷線！' };
  }

  function setWishGoal(profile, goal) {
    profile.wishGoal = { ...goal };
    save();
  }

  function recordExamResult(profile, examEntry) {
    if (!Array.isArray(profile.examHistory)) profile.examHistory = [];
    profile.examHistory.unshift(examEntry);
    if (profile.examHistory.length > 30) profile.examHistory.pop();
    save();
  }

  // 記錄最近出過的題目（保留最新 80 題），確保連續多輪測驗優先出新題不撞題！
  function markQuestionsSeen(profile, questions) {
    if (!Array.isArray(profile.recentPrompts)) profile.recentPrompts = [];
    const seen = new Set(profile.recentPrompts);
    questions.forEach((q) => {
      if (q && q.prompt) {
        if (seen.has(q.prompt)) {
          profile.recentPrompts = profile.recentPrompts.filter((p) => p !== q.prompt);
        }
        profile.recentPrompts.unshift(q.prompt);
        seen.add(q.prompt);
      }
    });
    if (profile.recentPrompts.length > 80) {
      profile.recentPrompts = profile.recentPrompts.slice(0, 80);
    }
    save();
  }

  function recordAnswer(profile, question, isCorrect, isMistakeMode) {
    profile.stats.totalAnswered += 1;
    const sub = question.subject || 'other';
    if (!profile.stats.bySubject[sub]) {
      profile.stats.bySubject[sub] = { answered: 0, correct: 0 };
    }
    profile.stats.bySubject[sub].answered += 1;

    if (isCorrect) {
      profile.stats.totalCorrect += 1;
      profile.stats.bySubject[sub].correct += 1;
      profile.dailyQuests.correct += 1;
      profile.weekly.correct += 1;
      if (isMistakeMode) {
        const beforeLen = profile.mistakes.length;
        profile.mistakes = profile.mistakes.filter((m) => m.id !== question.id);
        if (profile.mistakes.length < beforeLen) {
          profile.stats.mistakesFixed += 1;
        }
      }
    } else {
      if (!profile.mistakes.some((m) => m.id === question.id || m.prompt === question.prompt)) {
        profile.mistakes.unshift({
          id: question.id,
          grade: question.grade,
          subject: question.subject,
          unit: question.unit || '錯題複習',
          prompt: question.prompt,
          visualSvg: question.visualSvg || null,
          visualHtml: question.visualHtml || null,
          audioPrompt: question.audioPrompt || null,
          inputType: question.inputType || null,
          answerValue: question.answerValue || null,
          unitSuffix: question.unitSuffix || '',
          options: question.options.slice(),
          answerIndex: question.answerIndex,
          explanation: question.explanation || ''
        });
        if (profile.mistakes.length > 40) profile.mistakes.pop();
      }
    }
    save();
  }

  function exportBackupJSON() {
    return JSON.stringify(state, null, 2);
  }

  function importBackupJSON(jsonText) {
    const parsed = JSON.parse(jsonText);
    if (!parsed || !Array.isArray(parsed.profiles) || parsed.profiles.length === 0) {
      throw new Error('備份檔案格式不正確');
    }
    state = parsed;
    ensureDailyReset();
    save();
    return true;
  }

  function importQuestionsCSV(csvText) {
    const lines = csvText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    let added = 0;
    const subjectAlias = {
      '國語': 'chinese', 'chinese': 'chinese',
      '數學': 'math', 'math': 'math',
      '生活': 'life', 'life': 'life',
      '自然': 'science', 'science': 'science',
      '社會': 'social', 'social': 'social',
      '英語': 'english', '英文': 'english', 'english': 'english'
    };

    lines.forEach((line, idx) => {
      if (idx === 0 && (line.includes('年級') || line.toLowerCase().includes('grade'))) return;
      const cols = line.split(',').map((c) => c.trim());
      if (cols.length < 6) return;
      const grade = Math.min(6, Math.max(1, parseInt(cols[0], 10) || 3));
      const subject = subjectAlias[cols[1]] || 'chinese';
      const unit = cols[2] || '家長重點題';
      const prompt = cols[3];
      const opts = [cols[4], cols[5], cols[6], cols[7]].filter(Boolean);
      const explanation = cols[8] || `正確答案是「${cols[4]}」喔！`;
      const rawTag = (cols[9] || '').trim();
      const examTag = rawTag.includes('期中') || rawTag === 'midterm'
        ? 'midterm'
        : rawTag.includes('期末') || rawTag === 'final'
          ? 'final'
          : 'normal';
      if (!prompt || opts.length < 2) return;

      state.customQuestions.unshift({
        id: 'custom_' + Date.now() + '_' + idx + '_' + Math.random().toString(36).slice(2, 5),
        grade,
        subject,
        unit,
        examTag,
        prompt,
        options: opts,
        answerIndex: 0,
        explanation
      });
      added++;
    });

    if (added > 0) save();
    return added;
  }

  global.GameStore = {
    CHECKIN_REWARDS,
    WEEKLY_CHESTS,
    ACHIEVEMENTS,
    load,
    save,
    getState: () => state || load(),
    getActiveProfile,
    createProfile,
    addXP,
    xpForNextLevel,
    getLevelTitle,
    canClaimCheckin,
    claimDailyCheckin,
    getDailyQuestDefinitions,
    claimDailyQuest,
    getDailyGoldChestStatus,
    claimDailyGoldChest,
    claimWeeklyChest,
    rollSurpriseDrop,
    setWishGoal,
    recordExamResult,
    markQuestionsSeen,
    recordAnswer,
    exportBackupJSON,
    importBackupJSON,
    importQuestionsCSV,
    todayStr
  };
})(window);
