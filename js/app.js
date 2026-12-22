/* ==========================================================================
   萌寵星願學園 — 主應用程式互動控制中心（全套動力系統升級版）
   ========================================================================== */
(function () {
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  let activeTab = 'home';
  let activeShopTab = 'accessories';
  let activeParentTab = 'stats';
  let selectedGrade = 3;

  // 答題與打怪狀態
  let quizState = null;
  let matchingState = null;
  let lastQuizLauncher = null;

  // 護眼倒數計時器
  let eyecareSecondsLeft = 20 * 60;
  let eyecareInterval = null;
  let eyecareRestTimer = null;

  // 家長 PIN 暫存
  let pinBuffer = '';
  let deferredInstallPrompt = null;

  // ========================================================================
  // 撒花特效 & Toast
  // ========================================================================
  function showToast(msg) {
    const box = $('#toast-container');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.3s';
      setTimeout(() => el.remove(), 300);
    }, 2500);
  }

  function launchConfetti(count = 65) {
    const canvas = $('#confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#ff8ec6', '#7bc6ff', '#ffd24c', '#67e0b8', '#c7a6ff', '#ffa66b'];
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      r: 5 + Math.random() * 6,
      vx: (Math.random() - 0.5) * 4,
      vy: 3 + Math.random() * 4.5,
      rot: Math.random() * 360,
      vrot: (Math.random() - 0.5) * 10,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        if (p.y < canvas.height + 30) alive = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.r, -p.r * 0.6, p.r * 2, p.r * 1.2);
        ctx.restore();
      });
      frame++;
      if (alive && frame < 130) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(tick);
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function prepareQuestion(rawQ) {
    if (rawQ.options.length === 2 && (rawQ.options[0].includes('正確') || rawQ.options[0].includes('⭕') || rawQ.options[0].includes('❌'))) {
      return { ...rawQ, options: rawQ.options.slice() };
    }
    const indexed = rawQ.options.map((text, idx) => ({ text, isCorrect: idx === rawQ.answerIndex }));
    const shuffled = shuffleArray(indexed);
    return {
      ...rawQ,
      options: shuffled.map((x) => x.text),
      answerIndex: shuffled.findIndex((x) => x.isCorrect)
    };
  }

  // ========================================================================
  // 全域狀態列與低年級模式更新
  // ========================================================================
  function renderTopBar() {
    const p = GameStore.getActiveProfile();
    const pet = PetsCatalog.getPet(p.activePetId);

    $('#header-pet-mini').textContent = pet.emoji;
    $('#header-child-name').textContent = p.name;
    $('#header-child-grade').textContent = `${p.grade}年級 · Lv.${p.level}`;
    $('#stat-coins').textContent = p.coins;
    $('#stat-streak').textContent = p.checkin.streak;
    $('#stat-shields').textContent = p.shields;

    const unclaimed = GameStore.canClaimCheckin(p);
    $('#checkin-dot').classList.toggle('hidden', !unclaimed);

    const mCount = p.mistakes.length;
    const navBadge = $('#nav-mistakes-badge');
    navBadge.textContent = mCount;
    navBadge.classList.toggle('hidden', mCount === 0);

    document.body.classList.toggle('junior-mode', !!p.juniorMode);
    $('#chk-junior-mode').checked = !!p.juniorMode;

    if (p.checkin.shieldUsedNotice) {
      showToast('🛡️ 防斷簽魔法護盾幫你保住了連續登入紀錄！');
      p.checkin.shieldUsedNotice = false;
      GameStore.save();
    }
  }

  function switchTab(tabName) {
    activeTab = tabName;
    $$('.nav-tab').forEach((btn) => btn.classList.toggle('active', btn.dataset.tab === tabName));
    $$('.tab-panel').forEach((panel) => panel.classList.toggle('active', panel.id === `panel-${tabName}`));
    AudioEngine.click();

    if (tabName === 'home') renderHome();
    if (tabName === 'learn') renderLearn();
    if (tabName === 'shop') renderShop();
    if (tabName === 'album') renderAlbum();
  }

  // ========================================================================
  // 頁面 1：萌寵小屋（星願目標 + 每週寶箱 + 階梯式每日任務鏈）
  // ========================================================================
  function renderWishGoalCard(p) {
    const card = $('#home-wish-card');
    const body = $('#home-wish-body');
    const goal = p.wishGoal;

    if (!goal || !goal.cost) {
      card.classList.remove('reached');
      body.innerHTML = `<p class="muted-text">還沒有設定星願目標，去商城或圖鑑挑一個最想要的夢想吧！</p>`;
      return;
    }

    const pct = Math.min(100, Math.round((p.coins / goal.cost) * 100));
    const remain = Math.max(0, goal.cost - p.coins);
    const reached = remain === 0;
    const roundsEst = Math.max(1, Math.ceil(remain / 75));

    card.classList.toggle('reached', reached);
    body.innerHTML = `
      <div class="wish-row">
        <div class="wish-ico">${goal.icon || '🎁'}</div>
        <div class="wish-meta">
          <strong>${goal.name}</strong>
          <small>${reached ? '🎉 星星幣已經存夠了！快去實現夢想吧！' : `目前 ⭐ ${p.coins} / ${goal.cost}（還差 ${remain} ⭐，約再闖 ${roundsEst} 關就達成！）`}</small>
        </div>
        ${reached ? `<button class="jelly-btn yellow sm" id="btn-go-claim-wish">去兌換 ✨</button>` : `<span class="pill-soft">${pct}%</span>`}
      </div>
      <div class="progress-track">
        <div class="progress-fill pink-grad" style="width:${pct}%"></div>
      </div>
    `;
  }

  function renderWeeklyChests(p) {
    const wkCorrect = p.weekly ? p.weekly.correct : 0;
    $('#weekly-correct-count').textContent = `本週已答對 ${wkCorrect} 題`;
    $('#weekly-progress-fill').style.width = `${Math.min(100, Math.round((wkCorrect / 75) * 100))}%`;

    $('#home-weekly-chests').innerHTML = GameStore.WEEKLY_CHESTS.map((ch) => {
      const opened = p.weekly.claimed[ch.id];
      const ready = !opened && wkCorrect >= ch.target;
      return `
        <button class="weekly-chest-btn ${opened ? 'opened' : ready ? 'ready' : ''}" data-claim-weekly="${ch.id}" title="${ch.rewardText}">
          <span class="wc-ico">${opened ? '✅' : ch.icon}</span>
          <strong>${ch.target} 題寶箱</strong>
          <small>${opened ? '已領取' : ready ? '點我開啟!' : ch.name}</small>
        </button>
      `;
    }).join('');
  }

  function renderHome(petMood = 'happy', customSpeech = null) {
    const p = GameStore.getActiveProfile();
    const pet = PetsCatalog.getPet(p.activePetId);

    $('#home-pet-name').textContent = `${pet.name}（${pet.species}）`;
    $('#home-pet-level').textContent = `Lv.${p.level} ${GameStore.getLevelTitle(p.level)}`;
    $('#home-pet-mood').textContent = `💖 好開心 ${p.mood}%`;
    $('#home-food-count').textContent = `庫存 ${p.food}`;

    $('#room-bg-layer').innerHTML = PetsCatalog.renderRoomSVG(p.roomDecor);
    $('#home-pet-svg').innerHTML = PetsCatalog.renderPetSVG(p.activePetId, {
      mood: petMood,
      equipped: p.equippedAccessories
    });

    if (customSpeech) {
      $('#pet-speech-bubble').textContent = customSpeech;
    } else {
      const q = pet.quotes[Math.floor(Math.random() * pet.quotes.length)];
      $('#pet-speech-bubble').textContent = q;
    }

    const nextXp = GameStore.xpForNextLevel(p.level);
    $('#home-xp-text').textContent = `${p.xp} / ${nextXp} XP`;
    $('#home-xp-fill').style.width = `${Math.min(100, Math.round((p.xp / nextXp) * 100))}%`;

    // 星願夢想進度條 & 每週大寶箱
    renderWishGoalCard(p);
    renderWeeklyChests(p);

    // 簽到橫幅
    const unclaimed = GameStore.canClaimCheckin(p);
    const btnBanner = $('#btn-banner-checkin');
    if (unclaimed) {
      $('#home-checkin-desc').textContent = `今日禮物尚未領取！已連續登入 ${p.checkin.streak} 天 🔥`;
      btnBanner.textContent = '✨ 立即領獎';
      btnBanner.className = 'jelly-btn pink sm';
    } else {
      $('#home-checkin-desc').textContent = `今日已簽到完成！連續 ${p.checkin.streak} 天，明天繼續加油 🌈`;
      btnBanner.textContent = '查看簽到表';
      btnBanner.className = 'jelly-btn soft sm';
    }

    // 今日黃金大寶箱 + 階梯式任務鏈
    const goldSt = GameStore.getDailyGoldChestStatus(p);
    const goldEl = $('#home-gold-chest');
    goldEl.classList.toggle('opened', goldSt.opened);
    goldEl.innerHTML = `
      <div>
        <strong>${goldSt.opened ? '✅ 今日黃金星願寶箱已開啟！' : '👑 今日黃金星願寶箱'}</strong>
        <small style="display:block;color:var(--ink-soft)">完成並領取 ${goldSt.needed} 項今日任務即可開箱（目前 ${goldSt.claimedCount}/${goldSt.needed}）· 含扭蛋券或護盾！</small>
      </div>
      ${
        goldSt.opened
          ? '<span class="pill-soft">已完成</span>'
          : goldSt.ready
            ? '<button class="jelly-btn yellow sm" id="btn-claim-gold-chest">✨ 立即開箱</button>'
            : `<span class="pill-soft">${goldSt.claimedCount}/${goldSt.needed}</span>`
      }
    `;

    const quests = GameStore.getDailyQuestDefinitions(p);
    const doneCount = quests.filter((q) => q.claimed).length;
    $('#quests-done-count').textContent = `${doneCount} / ${quests.length}`;

    const renderQuestRow = (q) => {
      const ready = q.progress >= q.target && !q.claimed;
      return `
        <div class="quest-item ${q.claimed ? 'done' : ''}">
          <div class="quest-info">
            <strong>${q.claimed ? '✅ ' : ''}${q.title}</strong>
            <small>進度：${q.progress} / ${q.target} · 獎勵 +${q.rewardCoins} ⭐</small>
          </div>
          ${
            q.claimed
              ? '<span class="pill-soft">已領取</span>'
              : ready
                ? `<button class="jelly-btn yellow sm" data-claim-quest="${q.id}">領取 +${q.rewardCoins}⭐</button>`
                : `<span class="pill-soft">進行中</span>`
          }
        </div>
      `;
    };

    const tier1 = quests.filter((q) => q.tier === 1);
    const tier2 = quests.filter((q) => q.tier === 2);
    $('#home-quests-list').innerHTML = `
      <div class="quest-tier-label">🌱 第一階段：每日輕鬆習慣（5 分鐘達標）</div>
      ${tier1.map(renderQuestRow).join('')}
      <div class="quest-tier-label">🌟 第二階段：多元探索進階挑戰（拿更多星星開黃金箱！）</div>
      ${tier2.map(renderQuestRow).join('')}
    `;

    // 夥伴切換列
    $('#pets-unlocked-count').textContent = `${p.unlockedPets.length} / ${PetsCatalog.PETS.length}`;
    $('#home-companions-grid').innerHTML = PetsCatalog.PETS.map((item) => {
      const unlocked = p.unlockedPets.includes(item.id);
      const isActive = p.activePetId === item.id;
      return `
        <button class="companion-mini-btn ${isActive ? 'active' : ''} ${unlocked ? '' : 'locked'}" data-switch-pet="${item.id}">
          <div class="mini-svg">${PetsCatalog.renderPetSVG(item.id, { mood: 'happy' })}</div>
          <span>${unlocked ? item.name : `🔒 ${item.cost}⭐`}</span>
        </button>
      `;
    }).join('');
  }

  function spawnHeartEffects(emoji = '💖') {
    const container = $('#floating-hearts');
    for (let i = 0; i < 4; i++) {
      const span = document.createElement('span');
      span.className = 'float-heart';
      span.textContent = i % 2 === 0 ? emoji : '✨';
      span.style.left = `${35 + Math.random() * 30}%`;
      span.style.bottom = `${90 + Math.random() * 40}px`;
      container.appendChild(span);
      setTimeout(() => span.remove(), 1100);
    }
    const wrap = $('#btn-pet-interact');
    wrap.classList.remove('bounce');
    void wrap.offsetWidth;
    wrap.classList.add('bounce');
  }

  function handleStrokePet() {
    const p = GameStore.getActiveProfile();
    p.mood = Math.min(100, p.mood + 4);
    p.dailyQuests.petCare += 1;
    GameStore.save();
    AudioEngine.pet();
    spawnHeartEffects('💖');
    renderTopBar();
    renderHome('love', '哇～摸摸頭好舒服喔！最喜歡你了 ♡');
  }

  function handleFeedPet() {
    const p = GameStore.getActiveProfile();
    if (p.food <= 0) {
      AudioEngine.wrong();
      showToast('草莓點心吃光囉！可以去商城買點心或簽到領取 🍓');
      return;
    }
    p.food -= 1;
    p.mood = 100;
    p.dailyQuests.petCare += 1;
    const leveledUp = GameStore.addXP(p, 25);
    AudioEngine.coin();
    spawnHeartEffects('🍓');
    renderTopBar();
    if (leveledUp) {
      AudioEngine.levelUp();
      launchConfetti(80);
      showToast(`🎉 萌寵升到 Lv.${p.level} 了！額外送你 +30 星星幣！`);
    }
    renderHome('excited', '好好吃喔！謝謝你的草莓點心，經驗值 +25 XP 🍓✨');
  }

  // ========================================================================
  // 頁面 2：課程冒險（含每日 1.5x 星星幸運科）
  // ========================================================================
  function renderLearn() {
    const p = GameStore.getActiveProfile();
    if (!selectedGrade) selectedGrade = p.grade;

    $$('.grade-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.grade) === selectedGrade);
    });

    const luckySubId = QuestionBank.getDailyLuckySubject(selectedGrade, GameStore.todayStr());
    const luckyMeta = QuestionBank.SUBJECTS_META[luckySubId];

    const hint = selectedGrade <= 2
      ? `目前為國小 ${selectedGrade} 年級（108 課綱低年級）｜✨ 今日星星 1.5 倍幸運科是「${luckyMeta.name}」喔！`
      : `目前為國小 ${selectedGrade} 年級（108 課綱中高年級）｜✨ 今日星星 1.5 倍幸運科是「${luckyMeta.name}」，快來挑戰拿加倍獎勵！`;
    $('#learn-curriculum-hint').textContent = hint;

    $('#learn-mistakes-count').textContent = `${p.mistakes.length} 題`;

    const mathTopics = QuestionBank.SUBJECTS_META.math.topics[selectedGrade] || [];
    $('#math-gen-desc').textContent = `${selectedGrade} 年級無限動態題庫：${mathTopics.join('、')}（附可愛圖形輔助）`;

    const subjects = QuestionBank.getSubjectsForGrade(selectedGrade);
    const state = GameStore.getState();

    $('#subjects-grid').innerHTML = subjects.map((sub) => {
      const topics = sub.topics[selectedGrade] || [];
      const isLucky = sub.id === luckySubId;
      const customCount = state.customQuestions.filter((q) => q.grade === selectedGrade && q.subject === sub.id).length;
      const stat = p.stats.bySubject[sub.id];
      const accStr = stat && stat.answered > 0
        ? `正確率 ${Math.round((stat.correct / stat.answered) * 100)}%（已練 ${stat.answered} 題）`
        : '還沒挑戰過，快來打敗烏雲怪拿首勝！';

      return `
        <div class="subject-card ${isLucky ? 'lucky-subject-card' : ''}" style="border-color: ${isLucky ? '#f5b922' : sub.border}">
          ${isLucky ? '<span class="lucky-badge">✨ 今日 1.5x 星星幸運科!</span>' : ''}
          <div class="subject-top">
            <div class="subject-icon-box" style="background: ${sub.color}">${sub.icon}</div>
            <div>
              <h3>${selectedGrade}年級 ${sub.name}</h3>
              <div class="sub-meta">${accStr}</div>
            </div>
          </div>
          <div class="subject-topics">
            ${topics.map((t) => `<span class="topic-chip"># ${t}</span>`).join('')}
            ${customCount > 0 ? `<span class="topic-chip" style="background:#ffe4f0;color:#c93d82">✨ 家長自訂 ${customCount} 題</span>` : ''}
          </div>
          <button class="jelly-btn ${isLucky ? 'yellow' : 'pink'} full-w" data-start-subject="${sub.id}">
            🚀 開始 ${sub.name} 冒險${isLucky ? '（1.5x 加倍⭐）' : '（5 題）'}
          </button>
        </div>
      `;
    }).join('');
  }

  // ========================================================================
  // 答題冒險引擎（萌寵打敗瞌睡烏雲怪 + 1.5x 幸運科 + 驚喜掉落）
  // ========================================================================
  function startSubjectQuiz(grade, subjectId) {
    const state = GameStore.getState();
    const customPool = state.customQuestions.filter((q) => q.grade === grade && q.subject === subjectId);
    let pool = [];

    if (subjectId === 'math') {
      const needGen = Math.max(2, 5 - customPool.length);
      const generated = MathGenerator.generateBatch(grade, needGen);
      pool = shuffleArray([...customPool, ...generated]).slice(0, 5);
    } else {
      const builtin = QuestionBank.BUILTIN_QUESTIONS.filter((q) => q.grade === grade && q.subject === subjectId);
      pool = shuffleArray([...customPool, ...builtin]);
      if (pool.length < 5) {
        const nearby = QuestionBank.BUILTIN_QUESTIONS.filter((q) => q.subject === subjectId && Math.abs(q.grade - grade) === 1);
        pool = [...pool, ...shuffleArray(nearby)].slice(0, 5);
      } else {
        pool = pool.slice(0, 5);
      }
    }

    if (pool.length === 0) {
      showToast('這個科目目前還沒有題目喔！');
      return;
    }

    const isLucky = QuestionBank.getDailyLuckySubject(grade, GameStore.todayStr()) === subjectId;
    lastQuizLauncher = () => startSubjectQuiz(grade, subjectId);
    openQuizSession(pool, {
      mode: 'subject',
      subjectId,
      isLucky,
      title: `${grade}年級 ${QuestionBank.SUBJECTS_META[subjectId]?.name || subjectId}${isLucky ? '（1.5x幸運科）' : ''}`
    });
  }

  function startMathEndlessQuiz(grade) {
    const questions = MathGenerator.generateBatch(grade, 6);
    const isLucky = QuestionBank.getDailyLuckySubject(grade, GameStore.todayStr()) === 'math';
    lastQuizLauncher = () => startMathEndlessQuiz(grade);
    openQuizSession(questions, {
      mode: 'math_gen',
      subjectId: 'math',
      isLucky,
      title: `${grade}年級 數學動態圖形挑戰`
    });
  }

  function startMistakeQuiz() {
    const p = GameStore.getActiveProfile();
    if (p.mistakes.length === 0) {
      AudioEngine.coin();
      showToast('🎉 太棒了！你目前沒有任何錯題，去挑戰新課程吧！');
      return;
    }
    const questions = shuffleArray(p.mistakes).slice(0, 5);
    lastQuizLauncher = () => startMistakeQuiz();
    openQuizSession(questions, { mode: 'mistakes', subjectId: 'mistakes', isLucky: false, title: '錯題特訓營（修復愛心加倍獎勵！）' });
  }

  function openQuizSession(rawQuestions, meta) {
    AudioEngine.click();
    const monsterIdx = Math.floor(Math.random() * PetsCatalog.MONSTERS.length);
    quizState = {
      meta,
      questions: rawQuestions.map(prepareQuestion),
      index: 0,
      results: [],
      combo: 0,
      bestCombo: 0,
      earnedCoins: 0,
      earnedXp: 0,
      answered: false,
      monsterIdx,
      monsterMaxHp: rawQuestions.length,
      monsterHp: rawQuestions.length
    };

    $('#quiz-overlay').classList.remove('hidden');
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    $('#quiz-question-body').classList.remove('hidden');
    $('#quiz-matching-body').classList.add('hidden');
    $('#quiz-result').classList.add('hidden');
    $('#btn-quiz-speak').classList.remove('hidden');

    renderBattleStrip('idle');
    renderCurrentQuestion();
  }

  function renderBattleStrip(monsterState = 'idle', customTip = null) {
    if (!quizState) return;
    const m = PetsCatalog.MONSTERS[quizState.monsterIdx];
    const pct = Math.max(0, Math.round((quizState.monsterHp / quizState.monsterMaxHp) * 100));

    $('#monster-name').textContent = `☁️ ${m.name}`;
    $('#monster-hp-text').textContent = `體力 ${quizState.monsterHp} / ${quizState.monsterMaxHp}`;
    $('#monster-hp-fill').style.width = `${pct}%`;

    const svgBox = $('#monster-svg');
    svgBox.innerHTML = PetsCatalog.renderMonsterSVG(quizState.monsterIdx, monsterState);
    if (monsterState === 'hit') {
      svgBox.classList.remove('monster-hit');
      void svgBox.offsetWidth;
      svgBox.classList.add('monster-hit');
    }

    $('#battle-tip').textContent = customTip || (
      quizState.meta.isLucky
        ? '✨ 今日 1.5 倍幸運科加持！答對施放星星魔法，獲得 1.5 倍星星幣！'
        : '每答對 1 題，萌寵就會施放星星魔法打退烏雲怪！✨'
    );
  }

  function renderCurrentQuestion() {
    const p = GameStore.getActiveProfile();
    const q = quizState.questions[quizState.index];
    quizState.answered = false;

    $('#quiz-progress-dots').innerHTML = quizState.questions.map((_, i) => {
      let cls = 'q-dot';
      if (i < quizState.results.length) cls += ' ' + quizState.results[i];
      else if (i === quizState.index) cls += ' current';
      return `<span class="${cls}"></span>`;
    }).join('');

    $('#quiz-progress-label').textContent = `第 ${quizState.index + 1} / ${quizState.questions.length} 題`;
    $('#quiz-earned-coins').textContent = quizState.earnedCoins;

    const comboBadge = $('#quiz-combo-badge');
    if (quizState.combo >= 2) {
      comboBadge.textContent = `🔥 ${quizState.combo} 連擊!`;
      comboBadge.classList.remove('hidden');
    } else {
      comboBadge.classList.add('hidden');
    }

    $('#quiz-pet-svg').innerHTML = PetsCatalog.renderPetSVG(p.activePetId, {
      mood: quizState.combo >= 2 ? 'cheer' : 'thinking',
      equipped: p.equippedAccessories
    });
    $('#quiz-pet-speech').textContent = quizState.meta.mode === 'mistakes'
      ? '這是之前的錯題，仔細想想一定會答對！💪'
      : '慢慢讀題目，也可以點右上角「唸題目」喔 🌟';

    const subMeta = QuestionBank.SUBJECTS_META[q.subject] || { name: q.subject };
    $('#quiz-subject-tag').textContent = subMeta.name;
    $('#quiz-grade-tag').textContent = `${q.grade}年級`;
    $('#quiz-unit-tag').textContent = q.unit || '精選複習';
    $('#quiz-prompt').textContent = q.prompt;

    const visBox = $('#quiz-visual');
    if (q.visualSvg) {
      visBox.innerHTML = q.visualSvg;
      visBox.classList.remove('hidden');
    } else {
      visBox.innerHTML = '';
      visBox.classList.add('hidden');
    }

    const keys = ['A', 'B', 'C', 'D'];
    $('#quiz-options').innerHTML = q.options.map((opt, idx) => `
      <button class="option-btn" data-opt-idx="${idx}">
        <span class="opt-key">${keys[idx] || idx + 1}</span>
        <span>${opt}</span>
      </button>
    `).join('');

    $('#quiz-feedback').classList.add('hidden');
    if (quizState.monsterHp > 0) renderBattleStrip('idle');
  }

  function handleAnswerOption(chosenIdx) {
    if (!quizState || quizState.answered) return;
    quizState.answered = true;

    const p = GameStore.getActiveProfile();
    const q = quizState.questions[quizState.index];
    const isCorrect = chosenIdx === q.answerIndex;
    const isMistakeMode = quizState.meta.mode === 'mistakes';

    $$('#quiz-options .option-btn').forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.answerIndex) btn.classList.add('correct');
      else if (idx === chosenIdx && !isCorrect) btn.classList.add('wrong');
    });

    GameStore.recordAnswer(p, q, isCorrect, isMistakeMode);

    if (isCorrect) {
      quizState.results.push('correct');
      quizState.combo += 1;
      if (quizState.combo > quizState.bestCombo) quizState.bestCombo = quizState.combo;
      if (quizState.bestCombo > p.stats.bestCombo) p.stats.bestCombo = quizState.bestCombo;
      if (quizState.combo > (p.dailyQuests.maxComboToday || 0)) {
        p.dailyQuests.maxComboToday = quizState.combo;
      }

      // 扣減烏雲怪血量！
      quizState.monsterHp = Math.max(0, quizState.monsterHp - 1);
      renderBattleStrip(
        quizState.monsterHp === 0 ? 'defeated' : 'hit',
        quizState.monsterHp === 0 ? '🌈 哇！星星魔法把瞌睡烏雲怪淨化成彩虹雲囉！' : '💥 星星魔法命中！烏雲怪頭暈暈扣血了！'
      );

      const bonus = (quizState.combo >= 3 ? 5 : 0) + (isMistakeMode ? 8 : 0);
      const baseCoins = 15 + bonus;
      const coinsGain = quizState.meta.isLucky ? Math.round(baseCoins * 1.5) : baseCoins;
      const xpGain = 14 + (quizState.combo >= 3 ? 4 : 0);
      quizState.earnedCoins += coinsGain;
      quizState.earnedXp += xpGain;

      AudioEngine.correct(quizState.combo);
      $('#quiz-pet-svg').innerHTML = PetsCatalog.renderPetSVG(p.activePetId, { mood: 'excited', equipped: p.equippedAccessories });
      $('#quiz-pet-speech').textContent = quizState.combo >= 3
        ? `哇！！已經 ${quizState.combo} 連擊了，星星魔法威力加倍！🎉`
        : '答對了！星星魔法命中烏雲怪 ✨';
      $('#feedback-badge').textContent = isMistakeMode
        ? `💖 錯題修復成功！獲得 +${coinsGain} 星星幣`
        : `🎉 答對了！獲得 +${coinsGain} 星星幣${quizState.meta.isLucky ? '（含 1.5x 幸運加成!）' : ''}`;
      $('#feedback-badge').style.color = '#1a8a66';
    } else {
      quizState.results.push('wrong');
      quizState.combo = 0;
      quizState.earnedCoins += 3;
      quizState.earnedXp += 6;

      AudioEngine.wrong();
      $('#quiz-pet-svg').innerHTML = PetsCatalog.renderPetSVG(p.activePetId, { mood: 'cheer', equipped: p.equippedAccessories });
      $('#quiz-pet-speech').textContent = '沒關係喔！看懂解析就變強了，我幫你收進錯題本！💪';
      $('#feedback-badge').textContent = `💡 差一點點！正確答案是「${q.options[q.answerIndex]}」（參與鼓勵 +3 ⭐）`;
      $('#feedback-badge').style.color = '#c94362';
    }

    $('#quiz-earned-coins').textContent = quizState.earnedCoins;
    $('#feedback-explain').textContent = q.explanation || '記起來這個知識點，下次一定秒答對！';
    $('#btn-quiz-next').textContent = quizState.index + 1 >= quizState.questions.length ? '🎊 查看冒險獎勵！' : '下一題 ➜';
    $('#quiz-feedback').classList.remove('hidden');
    GameStore.save();
  }

  function finishQuizSession() {
    const p = GameStore.getActiveProfile();
    const total = quizState.questions.length;
    const correctCount = quizState.results.filter((r) => r === 'correct').length;
    const ratio = correctCount / total;
    const isPerfect = correctCount === total;

    const perfectBonus = isPerfect ? 25 : 0;
    const totalCoins = quizState.earnedCoins + perfectBonus;
    const totalXp = quizState.earnedXp + (isPerfect ? 20 : 10);

    p.coins += totalCoins;
    p.dailyQuests.quizzes += 1;
    p.stats.quizzesCompleted += 1;
    if (isPerfect) p.stats.perfectRuns += 1;
    if (ratio >= 0.6) p.stats.monstersDefeated = (p.stats.monstersDefeated || 0) + 1;

    // 記錄今日挑戰過的不同科目（給階梯任務「跨科探索」）
    const subKey = quizState.meta.subjectId;
    if (subKey && subKey !== 'mistakes' && !p.dailyQuests.subjectsPlayed.includes(subKey)) {
      p.dailyQuests.subjectsPlayed.push(subKey);
    }

    p.stats.recentLogs.unshift({
      date: GameStore.todayStr(),
      subject: quizState.meta.title,
      grade: selectedGrade,
      score: correctCount,
      total
    });
    if (p.stats.recentLogs.length > 20) p.stats.recentLogs.pop();

    const leveledUp = GameStore.addXP(p, totalXp);
    // 隨機驚喜掉落（過關率 >= 60% 才有機會觸發）
    const drop = ratio >= 0.6 ? GameStore.rollSurpriseDrop(p, isPerfect, quizState.bestCombo) : null;
    GameStore.save();

    $('#quiz-question-body').classList.add('hidden');
    $('#quiz-matching-body').classList.add('hidden');
    $('#quiz-result').classList.remove('hidden');
    $('#btn-quiz-speak').classList.add('hidden');

    const stars = ratio === 1 ? '⭐⭐⭐' : ratio >= 0.6 ? '⭐⭐☆' : '⭐☆☆';
    $('#result-stars').textContent = stars;
    $('#result-pet-svg').innerHTML = PetsCatalog.renderPetSVG(p.activePetId, {
      mood: ratio >= 0.6 ? 'excited' : 'cheer',
      equipped: p.equippedAccessories
    });
    $('#result-title').textContent = isPerfect
      ? '🌈 完美擊敗瞌睡烏雲怪！你是滿分小博士！'
      : ratio >= 0.6
        ? '✨ 成功打退烏雲怪！冒險大成功！'
        : '💪 烏雲怪差點就被打跑了！去錯題特訓營再戰一次！';
    $('#result-subtitle').textContent = `本次答對 ${correctCount} / ${total} 題${perfectBonus ? '（全對加碼 +25 ⭐！）' : ''}${leveledUp ? ` 🎊 萌寵升級到 Lv.${p.level}！` : ''}`;
    $('#result-coins').textContent = `+${totalCoins} ⭐`;
    $('#result-xp').textContent = `+${totalXp} XP`;
    $('#result-combo').textContent = `${quizState.bestCombo} 🔥`;

    const dropBox = $('#result-surprise-box');
    if (drop) {
      dropBox.innerHTML = `
        <div class="surprise-drop-ico">${drop.icon}</div>
        <div>
          <strong>${drop.title}</strong>
          <small>${drop.desc}</small>
        </div>
      `;
      dropBox.classList.remove('hidden');
    } else {
      dropBox.classList.add('hidden');
    }

    AudioEngine.levelUp();
    if (ratio >= 0.6) launchConfetti(drop ? 110 : 85);
    renderTopBar();
  }

  // ========================================================================
  // 萌寵知識連連看小遊戲
  // ========================================================================
  function startMatchingGame(grade) {
    const sets = QuestionBank.MATCHING_SETS[grade] || QuestionBank.MATCHING_SETS[3];
    const picked = sets[Math.floor(Math.random() * sets.length)];
    lastQuizLauncher = () => startMatchingGame(grade);

    matchingState = {
      title: picked.title,
      pairs: picked.pairs.map((item, idx) => ({ id: idx, left: item.left, right: item.right })),
      leftSelected: null,
      rightSelected: null,
      matchedIds: new Set(),
      mistakes: 0
    };

    AudioEngine.click();
    $('#quiz-overlay').classList.remove('hidden');
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    $('#quiz-question-body').classList.add('hidden');
    $('#quiz-result').classList.add('hidden');
    $('#quiz-matching-body').classList.remove('hidden');
    $('#btn-quiz-speak').classList.add('hidden');
    $('#quiz-combo-badge').classList.add('hidden');
    $('#quiz-earned-coins').textContent = '0';

    $('#matching-title').textContent = picked.title;
    $('#quiz-progress-label').textContent = `配對進度：0 / ${picked.pairs.length}`;
    $('#quiz-progress-dots').innerHTML = picked.pairs.map(() => '<span class="q-dot"></span>').join('');

    const leftItems = shuffleArray(matchingState.pairs);
    const rightItems = shuffleArray(matchingState.pairs);

    $('#matching-left-col').innerHTML = leftItems.map((it) => `
      <button class="match-tile" data-side="left" data-pair-id="${it.id}">${it.left}</button>
    `).join('');
    $('#matching-right-col').innerHTML = rightItems.map((it) => `
      <button class="match-tile" data-side="right" data-pair-id="${it.id}">${it.right}</button>
    `).join('');
  }

  function handleMatchClick(btn) {
    if (!matchingState || btn.classList.contains('matched')) return;
    const side = btn.dataset.side;
    const id = Number(btn.dataset.pairId);
    AudioEngine.click();

    if (side === 'left') {
      $$('#matching-left-col .match-tile').forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      matchingState.leftSelected = { id, btn };
    } else {
      $$('#matching-right-col .match-tile').forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      matchingState.rightSelected = { id, btn };
    }

    if (matchingState.leftSelected && matchingState.rightSelected) {
      const L = matchingState.leftSelected;
      const R = matchingState.rightSelected;
      matchingState.leftSelected = null;
      matchingState.rightSelected = null;

      if (L.id === R.id) {
        AudioEngine.correct(matchingState.matchedIds.size + 1);
        L.btn.classList.remove('selected');
        R.btn.classList.remove('selected');
        L.btn.classList.add('matched');
        R.btn.classList.add('matched');
        matchingState.matchedIds.add(L.id);

        const done = matchingState.matchedIds.size;
        const total = matchingState.pairs.length;
        $('#quiz-progress-label').textContent = `配對進度：${done} / ${total}`;
        $('#quiz-earned-coins').textContent = done * 15;
        $('#quiz-progress-dots').innerHTML = matchingState.pairs.map((_, i) => `<span class="q-dot ${i < done ? 'correct' : ''}"></span>`).join('');

        if (done === total) {
          setTimeout(() => {
            const p = GameStore.getActiveProfile();
            const isPerfect = matchingState.mistakes === 0;
            const coins = 60 + (isPerfect ? 20 : 0);
            const xp = 45;
            p.coins += coins;
            p.dailyQuests.quizzes += 1;
            p.dailyQuests.correct += total;
            p.weekly.correct += total;
            p.stats.quizzesCompleted += 1;
            if (!p.dailyQuests.subjectsPlayed.includes('matching')) p.dailyQuests.subjectsPlayed.push('matching');
            if (isPerfect) p.stats.perfectRuns += 1;
            GameStore.addXP(p, xp);
            const drop = GameStore.rollSurpriseDrop(p, isPerfect, total);
            GameStore.save();

            $('#quiz-matching-body').classList.add('hidden');
            $('#quiz-result').classList.remove('hidden');
            $('#result-stars').textContent = isPerfect ? '⭐⭐⭐' : '⭐⭐☆';
            $('#result-pet-svg').innerHTML = PetsCatalog.renderPetSVG(p.activePetId, { mood: 'excited', equipped: p.equippedAccessories });
            $('#result-title').textContent = '🧩 連連看全部配對成功！';
            $('#result-subtitle').textContent = isPerfect ? '零失誤完美配對，額外獲得 +20 ⭐！' : `順利配對完成（嘗試失誤 ${matchingState.mistakes} 次）`;
            $('#result-coins').textContent = `+${coins} ⭐`;
            $('#result-xp').textContent = `+${xp} XP`;
            $('#result-combo').textContent = `${total} 🧩`;

            const dropBox = $('#result-surprise-box');
            if (drop) {
              dropBox.innerHTML = `<div class="surprise-drop-ico">${drop.icon}</div><div><strong>${drop.title}</strong><small>${drop.desc}</small></div>`;
              dropBox.classList.remove('hidden');
            } else {
              dropBox.classList.add('hidden');
            }

            AudioEngine.levelUp();
            launchConfetti(85);
            renderTopBar();
          }, 420);
        }
      } else {
        matchingState.mistakes += 1;
        AudioEngine.wrong();
        L.btn.classList.remove('selected');
        R.btn.classList.remove('selected');
        L.btn.classList.add('shake');
        R.btn.classList.add('shake');
        setTimeout(() => {
          L.btn.classList.remove('shake');
          R.btn.classList.remove('shake');
        }, 380);
      }
    }
  }

  // ========================================================================
  // 頁面 3：換裝、小屋佈置、扭蛋與現實兌換券商城（支援釘選為星願目標）
  // ========================================================================
  function renderShop() {
    const p = GameStore.getActiveProfile();
    const state = GameStore.getState();

    $('#shop-room-preview').innerHTML = PetsCatalog.renderRoomSVG(p.roomDecor);
    $('#shop-pet-preview').innerHTML = PetsCatalog.renderPetSVG(p.activePetId, {
      mood: 'happy',
      equipped: p.equippedAccessories
    });
    $('#shop-coins-display').textContent = p.coins;
    $('#shop-tickets-display').textContent = p.gachaTickets;

    $$('#shop-sub-tabs .sub-tab').forEach((b) => b.classList.toggle('active', b.dataset.shop === activeShopTab));

    const container = $('#shop-content');

    if (activeShopTab === 'accessories') {
      container.innerHTML = `<div class="shop-grid">${PetsCatalog.ACCESSORIES.map((item) => {
        const owned = p.ownedAccessories.includes(item.id);
        const equipped = p.equippedAccessories[item.slot] === item.id;
        return `
          <div class="shop-item-card ${equipped ? 'equipped' : ''}">
            <div class="shop-item-ico">${item.icon}</div>
            <div class="shop-item-name">${item.name}</div>
            <div class="shop-item-desc">${item.desc}</div>
            ${
              owned
                ? `<button class="jelly-btn ${equipped ? 'soft' : 'mint'} sm full-w" data-equip-acc="${item.id}">${equipped ? '已穿戴（點此卸下）' : '✨ 幫萌寵戴上'}</button>`
                : `<button class="jelly-btn pink sm full-w" data-buy-acc="${item.id}">⭐ ${item.cost} 購買</button>
                   <button class="wish-pin-btn" data-pin-wish='{"type":"acc","id":"${item.id}","name":"${item.name}","icon":"${item.icon}","cost":${item.cost}}'>🌟 設為星願</button>`
            }
          </div>
        `;
      }).join('')}</div>`;
      return;
    }

    if (activeShopTab === 'room') {
      container.innerHTML = `<div class="shop-grid">${PetsCatalog.ROOM_ITEMS.map((item) => {
        const owned = p.ownedRoomItems.includes(item.id);
        const equipped = p.roomDecor[item.slot] === item.id;
        return `
          <div class="shop-item-card ${equipped ? 'equipped' : ''}">
            <div class="shop-item-ico">${item.icon}</div>
            <div class="shop-item-name">${item.name}</div>
            <div class="shop-item-desc">${item.desc}</div>
            ${
              owned
                ? `<button class="jelly-btn ${equipped ? 'soft' : 'mint'} sm full-w" data-equip-room="${item.id}">${equipped ? '使用中' : '🏡 佈置到小屋'}</button>`
                : `<button class="jelly-btn sky sm full-w" data-buy-room="${item.id}">⭐ ${item.cost} 購買</button>
                   <button class="wish-pin-btn" data-pin-wish='{"type":"room","id":"${item.id}","name":"${item.name}","icon":"${item.icon}","cost":${item.cost}}'>🌟 設為星願</button>`
            }
          </div>
        `;
      }).join('')}</div>`;
      return;
    }

    if (activeShopTab === 'consumables') {
      container.innerHTML = `
        <div class="shop-grid">
          <div class="shop-item-card">
            <div class="shop-item-ico">🍓</div>
            <div class="shop-item-name">草莓鮮奶油點心</div>
            <div class="shop-item-desc">餵給萌寵可補滿心情並獲得 +25 XP！（目前擁有 ${p.food} 份）</div>
            <button class="jelly-btn peach sm full-w" data-buy-consumable="food">⭐ 25 購買 1 份</button>
          </div>
          <div class="shop-item-card">
            <div class="shop-item-ico">🛡️</div>
            <div class="shop-item-name">防斷簽魔法護盾</div>
            <div class="shop-item-desc">不小心漏簽 1 天時自動守護連續登入火焰！（目前擁有 ${p.shields} 個）</div>
            <button class="jelly-btn sky sm full-w" data-buy-consumable="shield">⭐ 60 購買 1 個</button>
          </div>
          <div class="shop-item-card">
            <div class="shop-item-ico">🎟️</div>
            <div class="shop-item-name">夢幻扭蛋券</div>
            <div class="shop-item-desc">可在扭蛋機抽取稀有飾品、家具或大包星星幣！（目前擁有 ${p.gachaTickets} 張）</div>
            <button class="jelly-btn lavender sm full-w" data-buy-consumable="ticket">⭐ 70 購買 1 張</button>
          </div>
        </div>
      `;
      return;
    }

    if (activeShopTab === 'gacha') {
      container.innerHTML = `
        <div class="gacha-machine-box">
          <div class="gacha-machine-ico">🎡</div>
          <h3>夢幻三麗鷗風星願扭蛋機</h3>
          <p class="muted-text">有機會直接抽中<strong>尚未擁有的可愛飾品、小屋家具、超值星星大獎</strong>或草莓點心大禮包！</p>
          <div class="gacha-btns">
            <button class="jelly-btn lavender lg" id="btn-spin-gacha-ticket" ${p.gachaTickets <= 0 ? 'disabled' : ''}>
              🎟️ 用扭蛋券抽 1 次（剩 ${p.gachaTickets} 張）
            </button>
            <button class="jelly-btn pink lg" id="btn-spin-gacha-coin">
              ⭐ 花 70 星星幣抽 1 次
            </button>
          </div>
        </div>
      `;
      return;
    }

    // 現實生活兌換券商店
    const pendingList = p.redeemedCoupons.filter((c) => !c.used);
    container.innerHTML = `
      <p class="muted-text" style="margin-bottom:12px">用努力複習賺來的星星幣，向爸爸媽媽兌換現實生活小獎勵吧！點「🌟 設為星願」就能釘選在首頁看進度喔！</p>
      ${state.coupons.map((cp) => {
        const isPinned = p.wishGoal && p.wishGoal.id === cp.id;
        return `
          <div class="coupon-card">
            <div class="coupon-left">
              <div class="coupon-ico">${cp.icon}</div>
              <div>
                <strong>${cp.name}</strong>
                <p class="muted-text" style="margin:2px 0 4px">${cp.desc || '親子約定獎勵'}</p>
                <button class="wish-pin-btn" data-pin-wish='${JSON.stringify({ type: 'coupon', id: cp.id, name: cp.name, icon: cp.icon, cost: cp.cost })}'>
                  ${isPinned ? '💖 已釘選為星願目標' : '🌟 設為首頁星願目標'}
                </button>
              </div>
            </div>
            <button class="jelly-btn yellow sm" data-redeem-coupon="${cp.id}">⭐ ${cp.cost} 兌換</button>
          </div>
        `;
      }).join('')}
      ${pendingList.length > 0 ? `
        <hr class="soft-hr"/>
        <h4>🎟️ 我已兌換、等待爸媽核銷的獎勵券（${pendingList.length} 張）</h4>
        ${pendingList.map((r) => `
          <div class="parent-list-item">
            <span>${r.icon} <strong>${r.name}</strong> <small class="muted-text">(${r.date} 兌換)</small></span>
            <span class="pill-soft">待家長核銷</span>
          </div>
        `).join('')}
      ` : ''}
    `;
  }

  function spinGacha(useTicket) {
    const p = GameStore.getActiveProfile();
    if (useTicket) {
      if (p.gachaTickets <= 0) return;
      p.gachaTickets -= 1;
    } else {
      if (p.coins < 70) {
        AudioEngine.wrong();
        showToast('星星幣還差一點點喔！快去複習課程賺星星幣 ⭐');
        return;
      }
      p.coins -= 70;
    }

    p.stats.gachaCount += 1;

    const unownedAcc = PetsCatalog.ACCESSORIES.filter((a) => !p.ownedAccessories.includes(a.id));
    const unownedRoom = PetsCatalog.ROOM_ITEMS.filter((r) => !p.ownedRoomItems.includes(r.id));

    let prizeIcon = '🌟';
    let prizeTitle = '';
    let prizeDesc = '';

    const roll = Math.random();
    if (unownedAcc.length > 0 && roll < 0.55) {
      const picked = unownedAcc[Math.floor(Math.random() * unownedAcc.length)];
      p.ownedAccessories.push(picked.id);
      prizeIcon = picked.icon;
      prizeTitle = `🎉 抽中飾品：${picked.name}！`;
      prizeDesc = picked.desc;
    } else if (unownedRoom.length > 0 && roll < 0.85) {
      const picked = unownedRoom[Math.floor(Math.random() * unownedRoom.length)];
      p.ownedRoomItems.push(picked.id);
      prizeIcon = picked.icon;
      prizeTitle = `🏡 抽中小屋家具：${picked.name}！`;
      prizeDesc = picked.desc;
    } else if (roll < 0.94) {
      p.coins += 110;
      prizeIcon = '💰';
      prizeTitle = '✨ 幸運大獎：110 星星幣！';
      prizeDesc = '閃亮亮的星星金幣大豐收！';
    } else {
      p.food += 3;
      p.shields += 1;
      prizeIcon = '🎁';
      prizeTitle = '🍓 萌寵豪華大禮包！';
      prizeDesc = '獲得草莓點心 x3 ＋ 防斷簽護盾 x1！';
    }

    GameStore.save();
    AudioEngine.gacha();
    launchConfetti(85);

    $('#gacha-capsule-anim').textContent = prizeIcon;
    $('#gacha-result-title').textContent = prizeTitle;
    $('#gacha-result-desc').textContent = prizeDesc;
    $('#modal-gacha').classList.remove('hidden');

    renderTopBar();
    renderShop();
  }

  // ========================================================================
  // 頁面 4：萌寵圖鑑與成就勳章
  // ========================================================================
  function renderAlbum() {
    const p = GameStore.getActiveProfile();

    $('#album-pets-grid').innerHTML = PetsCatalog.PETS.map((pet) => {
      const unlocked = p.unlockedPets.includes(pet.id);
      const active = p.activePetId === pet.id;
      return `
        <div class="album-pet-card ${unlocked ? '' : 'locked'}">
          <div class="album-pet-svg">${PetsCatalog.renderPetSVG(pet.id, { mood: unlocked ? 'happy' : 'thinking' })}</div>
          <strong>${pet.name} · ${pet.species}</strong>
          <p class="muted-text" style="font-size:0.82rem;margin:0">${pet.bio}</p>
          ${
            unlocked
              ? `<button class="jelly-btn ${active ? 'soft' : 'mint'} sm full-w" data-album-use-pet="${pet.id}">${active ? '目前陪伴中 💖' : '邀請牠陪伴我'}</button>`
              : `<button class="jelly-btn pink sm full-w" data-unlock-pet="${pet.id}">⭐ ${pet.cost} 解鎖夥伴</button>
                 <button class="wish-pin-btn" data-pin-wish='{"type":"pet","id":"${pet.id}","name":"解鎖萌寵：${pet.name}","icon":"${pet.emoji}","cost":${pet.cost}}'>🌟 設為星願目標</button>`
          }
        </div>
      `;
    }).join('');

    let unlockedCount = 0;
    $('#album-badges-grid').innerHTML = GameStore.ACHIEVEMENTS.map((ach) => {
      const ok = ach.check(p);
      if (ok) unlockedCount++;
      return `
        <div class="badge-card ${ok ? 'unlocked' : 'locked'}">
          <div class="badge-ico">${ach.icon}</div>
          <div class="badge-name">${ok ? '✨ ' : '🔒 '}${ach.name}</div>
          <div class="badge-desc">${ach.desc}</div>
        </div>
      `;
    }).join('');
    $('#album-badges-count').textContent = `${unlockedCount} / ${GameStore.ACHIEVEMENTS.length}`;
  }

  // ========================================================================
  // 7 日簽到彈窗 & 小朋友檔案切換彈窗
  // ========================================================================
  function openCheckinModal() {
    const p = GameStore.getActiveProfile();
    const canClaim = GameStore.canClaimCheckin(p);
    const currentDay = p.checkin.cycleDay;
    const nextDay = canClaim ? (currentDay % 7) + 1 : currentDay;

    $('#checkin-streak-num').textContent = p.checkin.streak;
    $('#checkin-shield-num').textContent = p.shields;

    $('#checkin-days-grid').innerHTML = GameStore.CHECKIN_REWARDS.map((r) => {
      let cls = 'checkin-day';
      if (r.big) cls += ' big-day';
      const isClaimed = canClaim ? r.day < nextDay : r.day <= currentDay;
      const isToday = canClaim && r.day === nextDay;
      if (isClaimed) cls += ' claimed';
      if (isToday) cls += ' today';
      return `
        <div class="${cls}">
          <small>第 ${r.day} 天</small>
          <div class="day-ico">${isClaimed ? '✅' : r.icon}</div>
          <small>${r.label}</small>
        </div>
      `;
    }).join('');

    const btn = $('#btn-claim-checkin');
    if (canClaim) {
      btn.disabled = false;
      btn.textContent = `✨ 領取第 ${nextDay} 天登入禮物！`;
    } else {
      btn.disabled = true;
      btn.textContent = '✅ 今日登入獎勵已領取，明天再來喔！';
    }

    $('#modal-checkin').classList.remove('hidden');
  }

  function openProfileModal() {
    const state = GameStore.getState();
    const activeId = state.activeProfileId;

    $('#profiles-list').innerHTML = state.profiles.map((prof) => {
      const pet = PetsCatalog.getPet(prof.activePetId);
      const isAct = prof.id === activeId;
      return `
        <div class="profile-row ${isAct ? 'active' : ''}">
          <div>
            <strong>${pet.emoji} ${prof.name}</strong>
            <span class="pill-soft">${prof.grade}年級 · Lv.${prof.level} · ⭐${prof.coins}</span>
          </div>
          <div style="display:flex;gap:6px">
            ${isAct ? '<span class="pill-soft">使用中</span>' : `<button class="jelly-btn sky sm" data-select-profile="${prof.id}">切換</button>`}
            ${state.profiles.length > 1 ? `<button class="jelly-btn soft sm" data-del-profile="${prof.id}" title="刪除檔案">🗑️</button>` : ''}
          </div>
        </div>
      `;
    }).join('');

    $('#modal-profile').classList.remove('hidden');
  }

  // ========================================================================
  // 護眼休息提醒計時器
  // ========================================================================
  function resetEyecareTimer() {
    const state = GameStore.getState();
    const mins = state.eyecareMinutes;
    if (eyecareInterval) clearInterval(eyecareInterval);

    if (!mins || mins <= 0) {
      $('#eyecare-timer-text').textContent = '已關閉';
      return;
    }

    eyecareSecondsLeft = mins * 60;
    updateEyecareText();
    eyecareInterval = setInterval(() => {
      if (!$('#modal-eyecare').classList.contains('hidden')) return;
      eyecareSecondsLeft -= 1;
      if (eyecareSecondsLeft <= 0) {
        triggerEyecareModal();
      } else {
        updateEyecareText();
      }
    }, 1000);
  }

  function updateEyecareText() {
    const m = String(Math.floor(eyecareSecondsLeft / 60)).padStart(2, '0');
    const s = String(eyecareSecondsLeft % 60).padStart(2, '0');
    $('#eyecare-timer-text').textContent = `${m}:${s}`;
  }

  function triggerEyecareModal() {
    const p = GameStore.getActiveProfile();
    $('#eyecare-pet-svg').innerHTML = PetsCatalog.renderPetSVG(p.activePetId, {
      mood: 'sleepy',
      equipped: p.equippedAccessories
    });
    $('#modal-eyecare').classList.remove('hidden');
    AudioEngine.pet();

    let sec = 15;
    const btn = $('#btn-eyecare-done');
    btn.disabled = true;
    $('#eyecare-rest-countdown').textContent = `伸懶腰看遠方倒數：${sec} 秒`;

    if (eyecareRestTimer) clearInterval(eyecareRestTimer);
    eyecareRestTimer = setInterval(() => {
      sec -= 1;
      if (sec <= 0) {
        clearInterval(eyecareRestTimer);
        $('#eyecare-rest-countdown').textContent = '✨ 眼睛充飽電囉！';
        btn.disabled = false;
      } else {
        $('#eyecare-rest-countdown').textContent = `伸懶腰看遠方倒數：${sec} 秒`;
      }
    }, 1000);
  }

  // ========================================================================
  // 家長 4 碼密碼鎖與管理後台
  // ========================================================================
  function openPinModal() {
    pinBuffer = '';
    updatePinDots();
    $('#pin-error').classList.add('hidden');
    $('#modal-pin').classList.remove('hidden');
  }

  function updatePinDots() {
    $$('#pin-dots span').forEach((sp, i) => sp.classList.toggle('filled', i < pinBuffer.length));
  }

  function handlePinInput(num) {
    if (pinBuffer.length >= 4) return;
    AudioEngine.click();
    pinBuffer += num;
    updatePinDots();

    if (pinBuffer.length === 4) {
      const state = GameStore.getState();
      if (pinBuffer === state.parentPin) {
        $('#modal-pin').classList.add('hidden');
        openParentDashboard();
      } else {
        AudioEngine.wrong();
        $('#pin-error').classList.remove('hidden');
        setTimeout(() => {
          pinBuffer = '';
          updatePinDots();
        }, 420);
      }
    }
  }

  function openParentDashboard() {
    const p = GameStore.getActiveProfile();
    $('#parent-active-child-label').textContent = `目前檢視：${p.name}（${p.grade}年級）`;
    $('#modal-parent').classList.remove('hidden');
    renderParentTab();
  }

  function renderParentTab() {
    const p = GameStore.getActiveProfile();
    const state = GameStore.getState();

    $$('#parent-sub-tabs .sub-tab').forEach((b) => b.classList.toggle('active', b.dataset.ptab === activeParentTab));
    const body = $('#parent-tab-body');

    if (activeParentTab === 'stats') {
      const acc = p.stats.totalAnswered > 0 ? Math.round((p.stats.totalCorrect / p.stats.totalAnswered) * 100) : 0;
      const allSubjects = Object.values(QuestionBank.SUBJECTS_META);
      body.innerHTML = `
        <div class="parent-stat-cards">
          <div class="p-stat"><small>累積答題數</small><strong>${p.stats.totalAnswered} 題</strong></div>
          <div class="p-stat"><small>總平均正確率</small><strong>${acc}%</strong></div>
          <div class="p-stat"><small>本週答對題數</small><strong>${p.weekly ? p.weekly.correct : 0} 題</strong></div>
          <div class="p-stat"><small>打敗烏雲怪數</small><strong>${p.stats.monstersDefeated || 0} 隻</strong></div>
        </div>
        <h4>📊 各科學習正確率</h4>
        ${allSubjects.map((sub) => {
          const st = p.stats.bySubject[sub.id] || { answered: 0, correct: 0 };
          const pct = st.answered > 0 ? Math.round((st.correct / st.answered) * 100) : 0;
          return `
            <div class="bar-chart-row">
              <span>${sub.icon} ${sub.name}</span>
              <div class="progress-track"><div class="progress-fill mint-grad" style="width:${pct}%"></div></div>
              <span>${st.answered > 0 ? `${pct}%` : '未練習'}</span>
            </div>
          `;
        }).join('')}
        <hr class="soft-hr"/>
        <h4>🕒 近期冒險紀錄</h4>
        ${p.stats.recentLogs.length === 0 ? '<p class="muted-text">尚無答題紀錄，快讓孩子完成第一次複習吧！</p>' : p.stats.recentLogs.slice(0, 8).map((log) => `
          <div class="parent-list-item">
            <span><strong>${log.subject}</strong> <small class="muted-text">(${log.date})</small></span>
            <span class="pill-soft">答對 ${log.score} / ${log.total} 題</span>
          </div>
        `).join('')}
      `;
      return;
    }

    if (activeParentTab === 'coupons') {
      const pending = p.redeemedCoupons.filter((c) => !c.used);
      body.innerHTML = `
        <h4>🔔 待核銷的孩子兌換券（${pending.length} 張）</h4>
        ${pending.length === 0 ? '<p class="muted-text">目前沒有待核銷的獎勵券。</p>' : pending.map((r) => `
          <div class="parent-list-item" style="background:#fff9e8">
            <span>${r.icon} <strong>${r.name}</strong> <small class="muted-text">（${p.name} 於 ${r.date} 兌換）</small></span>
            <button class="jelly-btn mint sm" data-verify-coupon="${r.uid}">✅ 核銷完成</button>
          </div>
        `).join('')}

        <hr class="soft-hr"/>
        <h4>➕ 新增現實生活獎勵券</h4>
        <form id="form-add-coupon" class="parent-form-grid">
          <input type="text" id="cp-name" placeholder="獎勵名稱（例：週末買一本繪本）" required />
          <input type="number" id="cp-cost" placeholder="所需星星幣（例：200）" min="10" value="150" required />
          <input type="text" id="cp-icon" placeholder="圖示 Emoji（例：📚）" value="🎁" maxlength="4" />
          <input type="text" id="cp-desc" placeholder="備註說明（選填）" />
          <button type="submit" class="jelly-btn pink sm full">新增到獎勵商店</button>
        </form>

        <h4>📋 目前商店內的現實兌換券</h4>
        ${state.coupons.map((cp) => `
          <div class="parent-list-item">
            <span>${cp.icon} <strong>${cp.name}</strong> · ⭐ ${cp.cost}</span>
            <button class="jelly-btn soft sm" data-del-coupon="${cp.id}">刪除</button>
          </div>
        `).join('')}
      `;
      return;
    }

    if (activeParentTab === 'questions') {
      body.innerHTML = `
        <h4>➕ 手動新增考前重點題</h4>
        <form id="form-add-question" class="parent-form-grid">
          <select id="cq-grade">
            <option value="1">一年級</option><option value="2">二年級</option>
            <option value="3" selected>三年級</option><option value="4">四年級</option>
            <option value="5">五年級</option><option value="6">六年級</option>
          </select>
          <select id="cq-subject">
            <option value="chinese">國語</option><option value="math">數學</option>
            <option value="life">生活（1-2年級）</option><option value="science">自然（3-6年級）</option>
            <option value="social">社會（3-6年級）</option><option value="english">英語</option>
          </select>
          <input type="text" id="cq-unit" placeholder="單元名稱（例：期中考複習）" value="考前重點" />
          <input type="text" id="cq-explain" placeholder="解答小提示（選填）" />
          <input type="text" id="cq-prompt" class="full" placeholder="輸入題目內容..." required />
          <input type="text" id="cq-opt0" placeholder="✅ 正確答案" required />
          <input type="text" id="cq-opt1" placeholder="錯誤選項 2" required />
          <input type="text" id="cq-opt2" placeholder="錯誤選項 3（選填）" />
          <input type="text" id="cq-opt3" placeholder="錯誤選項 4（選填）" />
          <button type="submit" class="jelly-btn pink sm full">儲存這道題目</button>
        </form>

        <hr class="soft-hr"/>
        <h4>📥 批次匯入 CSV 題庫</h4>
        <p class="muted-text" style="margin-bottom:8px">每行格式：<code>年級,科目,單元,題目,正確答案,錯項2,錯項3,錯項4,解析</code><br/>範例：<code>3,國語,成語,比喻畫畫逼真？,栩栩如生,畫蛇添足,井底之蛙,守株待兔,栩栩如生代表非常生動！</code></p>
        <textarea id="csv-import-box" rows="3" style="width:100%" placeholder="直接貼上多行 CSV 題目內容..."></textarea>
        <div style="margin-top:8px"><button class="jelly-btn sky sm" id="btn-run-csv-import">📥 立即匯入 CSV 題目</button></div>

        <hr class="soft-hr"/>
        <h4>📚 已建立的家長自訂題目（${state.customQuestions.length} 題）</h4>
        ${state.customQuestions.length === 0 ? '<p class="muted-text">尚未建立自訂題目。</p>' : state.customQuestions.map((q) => `
          <div class="parent-list-item">
            <div>
              <span class="pill-soft">${q.grade}年級 ${QuestionBank.SUBJECTS_META[q.subject]?.name || q.subject}</span>
              <strong>${q.prompt}</strong>
              <small class="muted-text">（正解：${q.options[0]}）</small>
            </div>
            <button class="jelly-btn soft sm" data-del-cq="${q.id}">刪除</button>
          </div>
        `).join('')}
      `;
      return;
    }

    body.innerHTML = `
      <h4>👀 護眼休息提醒設定</h4>
      <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:14px">
        <select id="sel-eyecare-mins">
          <option value="15" ${state.eyecareMinutes === 15 ? 'selected' : ''}>每 15 分鐘提醒休息</option>
          <option value="20" ${state.eyecareMinutes === 20 ? 'selected' : ''}>每 20 分鐘提醒休息（推薦）</option>
          <option value="30" ${state.eyecareMinutes === 30 ? 'selected' : ''}>每 30 分鐘提醒休息</option>
          <option value="0" ${state.eyecareMinutes === 0 ? 'selected' : ''}>關閉護眼倒數提醒</option>
        </select>
        <button class="jelly-btn mint sm" id="btn-save-eyecare">套用設定</button>
        <button class="jelly-btn soft sm" id="btn-test-eyecare">預覽護眼畫面</button>
      </div>

      <hr class="soft-hr"/>
      <h4>🔑 修改 4 碼家長密碼</h4>
      <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:14px">
        <input type="password" id="input-new-pin" maxlength="4" placeholder="輸入新 4 位數字密碼" />
        <button class="jelly-btn lavender sm" id="btn-save-pin">更新密碼</button>
      </div>

      <hr class="soft-hr"/>
      <h4>💾 家庭進度備份與還原（換平板／電腦不遺失）</h4>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px">
        <button class="jelly-btn sky sm" id="btn-export-json">⬇️ 下載完整備份檔 (.json)</button>
        <label class="jelly-btn peach sm" style="cursor:pointer">
          ⬆️ 匯入備份檔還原
          <input type="file" id="input-import-json" accept=".json" style="display:none" />
        </label>
      </div>
    `;
  }

  // ========================================================================
  // 事件綁定與初始化
  // ========================================================================
  function bindEvents() {
    $('#btn-logo-home').addEventListener('click', () => switchTab('home'));
    $$('.nav-tab').forEach((btn) => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));

    $('#btn-switch-profile').addEventListener('click', () => { AudioEngine.click(); openProfileModal(); });
    $('#btn-open-checkin').addEventListener('click', () => { AudioEngine.click(); openCheckinModal(); });
    $('#btn-banner-checkin').addEventListener('click', () => { AudioEngine.click(); openCheckinModal(); });
    $('#btn-open-parent').addEventListener('click', () => { AudioEngine.click(); openPinModal(); });
    $('#btn-install-app').addEventListener('click', () => {
      AudioEngine.click();
      $('#install-prompt-action').classList.toggle('hidden', !deferredInstallPrompt);
      $('#modal-install').classList.remove('hidden');
    });
    $('#btn-trigger-pwa-install').addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      const { outcome } = await deferredInstallPrompt.userChoice;
      if (outcome === 'accepted') {
        showToast('🎉 太棒了！正在把萌寵學園加到你的桌面！');
        $('#modal-install').classList.add('hidden');
      }
      deferredInstallPrompt = null;
      $('#install-prompt-action').classList.add('hidden');
    });
    $('#btn-eyecare-status').addEventListener('click', () => showToast('👀 萌寵正在幫你計時，時間到會提醒眼睛休息喔！'));

    $('#btn-toggle-sfx').addEventListener('click', (e) => {
      const on = AudioEngine.toggleSfx();
      e.currentTarget.textContent = on ? '🔊' : '🔇';
      e.currentTarget.classList.toggle('muted', !on);
      showToast(on ? '🔊 已開啟可愛音效' : '🔇 已靜音音效');
    });

    $('#btn-toggle-bgm').addEventListener('click', (e) => {
      const on = AudioEngine.toggleBgm();
      e.currentTarget.classList.toggle('muted', !on);
      showToast(on ? '🎵 已開啟輕柔八音盒背景音樂' : '🎵 已關閉背景音樂');
    });

    // 小屋互動
    $('#btn-pet-interact').addEventListener('click', handleStrokePet);
    $('#btn-pet-stroke').addEventListener('click', handleStrokePet);
    $('#btn-pet-feed').addEventListener('click', handleFeedPet);
    $('#btn-quick-dress').addEventListener('click', () => { activeShopTab = 'accessories'; switchTab('shop'); });
    $('#btn-quick-adventure').addEventListener('click', () => switchTab('learn'));

    // 星願目標卡片互動
    $('#btn-change-wish').addEventListener('click', () => {
      activeShopTab = 'coupons';
      switchTab('shop');
      showToast('🌟 點選任何現實兌換券、飾品或萌寵上的「設為星願」就能釘選到首頁喔！');
    });

    $('#home-wish-body').addEventListener('click', (e) => {
      if (!e.target.closest('#btn-go-claim-wish')) return;
      const g = GameStore.getActiveProfile().wishGoal;
      if (g && g.type === 'pet') {
        switchTab('album');
      } else {
        activeShopTab = g && g.type === 'acc' ? 'accessories' : g && g.type === 'room' ? 'room' : 'coupons';
        switchTab('shop');
      }
    });

    // 每週星願大寶箱領獎
    $('#home-weekly-chests').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-claim-weekly]');
      if (!btn) return;
      const p = GameStore.getActiveProfile();
      const ch = GameStore.claimWeeklyChest(p, btn.dataset.claimWeekly);
      if (ch) {
        AudioEngine.levelUp();
        launchConfetti(95);
        showToast(`📦 開啟【${ch.name}】！獲得 ${ch.rewardText}！`);
        renderTopBar();
        renderHome('excited', `太神啦！開啟每週大寶箱拿到 ${ch.rewardText} ✨`);
      } else {
        const target = GameStore.WEEKLY_CHESTS.find((x) => x.id === btn.dataset.claimWeekly);
        if (target && !p.weekly.claimed[target.id]) {
          showToast(`本週再答對 ${Math.max(0, target.target - p.weekly.correct)} 題就能開啟【${target.name}】（${target.rewardText}）喔！`);
        }
      }
    });

    // 今日黃金大寶箱開箱
    $('#home-gold-chest').addEventListener('click', (e) => {
      if (!e.target.closest('#btn-claim-gold-chest')) return;
      const p = GameStore.getActiveProfile();
      const msg = GameStore.claimDailyGoldChest(p);
      if (msg) {
        AudioEngine.levelUp();
        launchConfetti(105);
        showToast(`👑 開啟今日黃金星願寶箱！獲得 ${msg}`);
        renderTopBar();
        renderHome('excited', `哇塞！今日黃金寶箱大豐收：${msg}`);
      }
    });

    // 今日階梯任務領獎
    $('#home-quests-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-claim-quest]');
      if (!btn) return;
      const p = GameStore.getActiveProfile();
      const gained = GameStore.claimDailyQuest(p, btn.dataset.claimQuest);
      if (gained) {
        AudioEngine.coin();
        launchConfetti(45);
        showToast(`🎉 任務完成！領取 +${gained} 星星幣與 +25 XP！`);
        renderTopBar();
        renderHome('excited', '太棒了！完成今日任務拿到滿滿星星幣 ✨');
      }
    });

    $('#home-companions-grid').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-switch-pet]');
      if (!btn) return;
      const petId = btn.dataset.switchPet;
      const p = GameStore.getActiveProfile();
      if (p.unlockedPets.includes(petId)) {
        p.activePetId = petId;
        GameStore.save();
        AudioEngine.pet();
        renderTopBar();
        renderHome('excited', `嗨！現在換 ${PetsCatalog.getPet(petId).name} 陪你一起學習囉 🐾`);
      } else {
        switchTab('album');
        showToast('在萌寵圖鑑可以使用星星幣解鎖這隻可愛夥伴喔！');
      }
    });

    // 課程冒險
    $$('.grade-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedGrade = Number(btn.dataset.grade);
        AudioEngine.click();
        renderLearn();
      });
    });

    $('#chk-junior-mode').addEventListener('change', (e) => {
      const p = GameStore.getActiveProfile();
      p.juniorMode = e.target.checked;
      GameStore.save();
      renderTopBar();
    });

    $('#subjects-grid').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-start-subject]');
      if (!btn) return;
      startSubjectQuiz(selectedGrade, btn.dataset.startSubject);
    });

    $('#btn-start-mistakes').addEventListener('click', startMistakeQuiz);
    $('#btn-start-math-gen').addEventListener('click', () => startMathEndlessQuiz(selectedGrade));
    $('#btn-start-matching').addEventListener('click', () => startMatchingGame(selectedGrade));

    // 答題舞台互動
    $('#btn-quiz-exit').addEventListener('click', () => {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      $('#quiz-overlay').classList.add('hidden');
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      renderTopBar();
      if (activeTab === 'home') renderHome();
      if (activeTab === 'learn') renderLearn();
    });

    $('#btn-quiz-speak').addEventListener('click', () => {
      if (!quizState) return;
      const q = quizState.questions[quizState.index];
      const text = `${q.prompt}。選項有：${q.options.join('、')}`;
      const ok = AudioEngine.speak(text, 'zh-TW');
      if (!ok) showToast('目前瀏覽器不支援語音朗讀功能');
    });

    $('#quiz-options').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-opt-idx]');
      if (!btn) return;
      handleAnswerOption(Number(btn.dataset.optIdx));
    });

    $('#btn-quiz-next').addEventListener('click', () => {
      AudioEngine.click();
      if (quizState.index + 1 >= quizState.questions.length) {
        finishQuizSession();
      } else {
        quizState.index += 1;
        renderCurrentQuestion();
      }
    });

    $('#quiz-matching-body').addEventListener('click', (e) => {
      const tile = e.target.closest('.match-tile');
      if (tile) handleMatchClick(tile);
    });

    $('#btn-result-again').addEventListener('click', () => {
      if (lastQuizLauncher) lastQuizLauncher();
    });

    $('#btn-result-home').addEventListener('click', () => {
      $('#quiz-overlay').classList.add('hidden');
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      switchTab('home');
    });

    // 全域「🌟 設為星願目標」按鈕委派（商城 + 圖鑑共用）
    document.body.addEventListener('click', (e) => {
      const pinBtn = e.target.closest('[data-pin-wish]');
      if (!pinBtn) return;
      try {
        const goal = JSON.parse(pinBtn.dataset.pinWish);
        const p = GameStore.getActiveProfile();
        GameStore.setWishGoal(p, goal);
        AudioEngine.coin();
        showToast(`🌟 已將「${goal.name}」設為首頁星願夢想目標！`);
        if (activeTab === 'shop') renderShop();
        if (activeTab === 'album') renderAlbum();
      } catch (err) {}
    });

    // 商城互動
    $$('#shop-sub-tabs .sub-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeShopTab = btn.dataset.shop;
        AudioEngine.click();
        renderShop();
      });
    });

    $('#btn-strip-accessories').addEventListener('click', () => {
      const p = GameStore.getActiveProfile();
      p.equippedAccessories = { head: null, face: null, neck: null, back: null };
      GameStore.save();
      AudioEngine.click();
      renderShop();
      showToast('已卸下萌寵的所有飾品！');
    });

    $('#shop-content').addEventListener('click', (e) => {
      const p = GameStore.getActiveProfile();
      const state = GameStore.getState();

      const buyAcc = e.target.closest('[data-buy-acc]');
      if (buyAcc) {
        const item = PetsCatalog.ACCESSORIES.find((a) => a.id === buyAcc.dataset.buyAcc);
        if (!item) return;
        if (p.coins < item.cost) { AudioEngine.wrong(); return showToast('星星幣還不夠喔，再去複習賺星星吧 ⭐'); }
        p.coins -= item.cost;
        p.ownedAccessories.push(item.id);
        p.equippedAccessories[item.slot] = item.id;
        GameStore.save();
        AudioEngine.coin();
        showToast(`🎀 買到「${item.name}」並幫萌寵戴上囉！`);
        renderTopBar();
        renderShop();
        return;
      }

      const eqAcc = e.target.closest('[data-equip-acc]');
      if (eqAcc) {
        const item = PetsCatalog.ACCESSORIES.find((a) => a.id === eqAcc.dataset.equipAcc);
        if (!item) return;
        p.equippedAccessories[item.slot] = p.equippedAccessories[item.slot] === item.id ? null : item.id;
        GameStore.save();
        AudioEngine.pet();
        renderShop();
        return;
      }

      const buyRoom = e.target.closest('[data-buy-room]');
      if (buyRoom) {
        const item = PetsCatalog.ROOM_ITEMS.find((r) => r.id === buyRoom.dataset.buyRoom);
        if (!item) return;
        if (p.coins < item.cost) { AudioEngine.wrong(); return showToast('星星幣還不夠喔 ⭐'); }
        p.coins -= item.cost;
        p.ownedRoomItems.push(item.id);
        p.roomDecor[item.slot] = item.id;
        GameStore.save();
        AudioEngine.coin();
        showToast(`🏡 已購買並佈置「${item.name}」！`);
        renderTopBar();
        renderShop();
        return;
      }

      const eqRoom = e.target.closest('[data-equip-room]');
      if (eqRoom) {
        const item = PetsCatalog.ROOM_ITEMS.find((r) => r.id === eqRoom.dataset.equipRoom);
        if (!item) return;
        p.roomDecor[item.slot] = item.id;
        GameStore.save();
        AudioEngine.click();
        renderShop();
        return;
      }

      const buyCon = e.target.closest('[data-buy-consumable]');
      if (buyCon) {
        const kind = buyCon.dataset.buyConsumable;
        const priceMap = { food: 25, shield: 60, ticket: 70 };
        const price = priceMap[kind];
        if (p.coins < price) { AudioEngine.wrong(); return showToast('星星幣還不夠喔 ⭐'); }
        p.coins -= price;
        if (kind === 'food') p.food += 1;
        if (kind === 'shield') p.shields += 1;
        if (kind === 'ticket') p.gachaTickets += 1;
        GameStore.save();
        AudioEngine.coin();
        showToast('購買成功，已經放進背包囉！✨');
        renderTopBar();
        renderShop();
        return;
      }

      if (e.target.closest('#btn-spin-gacha-ticket')) return spinGacha(true);
      if (e.target.closest('#btn-spin-gacha-coin')) return spinGacha(false);

      const redCp = e.target.closest('[data-redeem-coupon]');
      if (redCp) {
        const cp = state.coupons.find((c) => c.id === redCp.dataset.redeemCoupon);
        if (!cp) return;
        if (p.coins < cp.cost) { AudioEngine.wrong(); return showToast('再加油累積一點星星幣就能兌換囉 ⭐'); }
        p.coins -= cp.cost;
        p.redeemedCoupons.unshift({
          uid: 'red_' + Date.now(),
          couponId: cp.id,
          name: cp.name,
          icon: cp.icon,
          date: GameStore.todayStr(),
          used: false
        });
        GameStore.save();
        AudioEngine.levelUp();
        launchConfetti(60);
        showToast(`🎫 兌換成功！「${cp.name}」已送至爸媽待核銷清單！`);
        renderTopBar();
        renderShop();
      }
    });

    // 圖鑑解鎖與切換夥伴
    $('#album-pets-grid').addEventListener('click', (e) => {
      const p = GameStore.getActiveProfile();
      const unlockBtn = e.target.closest('[data-unlock-pet]');
      if (unlockBtn) {
        const pet = PetsCatalog.getPet(unlockBtn.dataset.unlockPet);
        if (p.coins < pet.cost) { AudioEngine.wrong(); return showToast(`還需要 ${pet.cost - p.coins} 顆星星幣才能邀請 ${pet.name} 喔 ⭐`); }
        p.coins -= pet.cost;
        p.unlockedPets.push(pet.id);
        p.activePetId = pet.id;
        GameStore.save();
        AudioEngine.levelUp();
        launchConfetti(85);
        showToast(`🐾 歡迎新夥伴「${pet.name}」加入萌寵小屋！`);
        renderTopBar();
        renderAlbum();
        return;
      }
      const useBtn = e.target.closest('[data-album-use-pet]');
      if (useBtn) {
        p.activePetId = useBtn.dataset.albumUsePet;
        GameStore.save();
        AudioEngine.pet();
        renderTopBar();
        renderAlbum();
        showToast(`已切換陪伴夥伴為 ${PetsCatalog.getPet(p.activePetId).name} 💖`);
      }
    });

    // 簽到領獎
    $('#btn-claim-checkin').addEventListener('click', () => {
      const p = GameStore.getActiveProfile();
      const reward = GameStore.claimDailyCheckin(p);
      if (reward) {
        AudioEngine.levelUp();
        launchConfetti(75);
        showToast(`🎁 簽到成功！獲得「${reward.label}」＋ 20 XP！`);
        renderTopBar();
        openCheckinModal();
        if (activeTab === 'home') renderHome('excited', `太棒了！拿到第 ${reward.day} 天的星願登入禮 ✨`);
      }
    });

    // 小朋友檔案切換與新增
    $('#profiles-list').addEventListener('click', (e) => {
      const state = GameStore.getState();
      const sel = e.target.closest('[data-select-profile]');
      if (sel) {
        state.activeProfileId = sel.dataset.selectProfile;
        GameStore.save();
        selectedGrade = GameStore.getActiveProfile().grade;
        AudioEngine.coin();
        $('#modal-profile').classList.add('hidden');
        renderTopBar();
        switchTab(activeTab);
        showToast(`已切換為「${GameStore.getActiveProfile().name}」的萌寵學園！`);
        return;
      }
      const del = e.target.closest('[data-del-profile]');
      if (del && state.profiles.length > 1) {
        if (!confirm('確定要刪除這個小朋友檔案嗎？')) return;
        state.profiles = state.profiles.filter((x) => x.id !== del.dataset.delProfile);
        if (state.activeProfileId === del.dataset.delProfile) {
          state.activeProfileId = state.profiles[0].id;
        }
        GameStore.save();
        openProfileModal();
        renderTopBar();
      }
    });

    $('#form-add-profile').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#new-profile-name').value.trim();
      const grade = Number($('#new-profile-grade').value);
      if (!name) return;
      const state = GameStore.getState();
      const created = GameStore.createProfile(name, grade);
      state.profiles.push(created);
      state.activeProfileId = created.id;
      GameStore.save();
      selectedGrade = grade;
      $('#new-profile-name').value = '';
      $('#modal-profile').classList.add('hidden');
      AudioEngine.levelUp();
      renderTopBar();
      switchTab('home');
      showToast(`🎉 已建立「${name}（${grade}年級）」專屬萌寵檔案！`);
    });

    // 護眼休息完成
    $('#btn-eyecare-done').addEventListener('click', () => {
      $('#modal-eyecare').classList.add('hidden');
      resetEyecareTimer();
      AudioEngine.coin();
      showToast('👀 護眼小達人！眼睛休息好了再出發 ✨');
    });

    // 家長密碼鍵盤
    $('#pin-keypad').addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      if (btn.dataset.num !== undefined) handlePinInput(btn.dataset.num);
      if (btn.dataset.act === 'clear') { pinBuffer = ''; updatePinDots(); }
      if (btn.dataset.act === 'back') { pinBuffer = pinBuffer.slice(0, -1); updatePinDots(); }
    });

    $('#btn-pin-reset-hint').addEventListener('click', () => {
      const ans = prompt('【家長驗證題】請問 17 × 4 等於多少？（答對將重設密碼為 0000）');
      if (ans && ans.trim() === '68') {
        const state = GameStore.getState();
        state.parentPin = '0000';
        GameStore.save();
        showToast('🔑 密碼已重設為預設值 0000！');
        pinBuffer = '';
        updatePinDots();
      } else if (ans !== null) {
        showToast('答案不正確喔，請再算一次！');
      }
    });

    // 家長後台分頁與內部操作
    $$('#parent-sub-tabs .sub-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeParentTab = btn.dataset.ptab;
        AudioEngine.click();
        renderParentTab();
      });
    });

    $('#parent-tab-body').addEventListener('click', (e) => {
      const p = GameStore.getActiveProfile();
      const state = GameStore.getState();

      const ver = e.target.closest('[data-verify-coupon]');
      if (ver) {
        const target = p.redeemedCoupons.find((r) => r.uid === ver.dataset.verifyCoupon);
        if (target) {
          target.used = true;
          GameStore.save();
          AudioEngine.coin();
          showToast(`✅ 已核銷「${target.name}」！`);
          renderParentTab();
          if (activeTab === 'shop') renderShop();
        }
        return;
      }

      const delCp = e.target.closest('[data-del-coupon]');
      if (delCp) {
        state.coupons = state.coupons.filter((c) => c.id !== delCp.dataset.delCoupon);
        GameStore.save();
        renderParentTab();
        if (activeTab === 'shop') renderShop();
        return;
      }

      if (e.target.closest('#btn-run-csv-import')) {
        const txt = $('#csv-import-box').value;
        const added = GameStore.importQuestionsCSV(txt);
        if (added > 0) {
          AudioEngine.coin();
          showToast(`📥 成功匯入 ${added} 道自訂題目！`);
          renderParentTab();
          if (activeTab === 'learn') renderLearn();
        } else {
          showToast('沒有解析到有效題目，請確認每行至少有 6 個逗號分隔欄位');
        }
        return;
      }

      const delCq = e.target.closest('[data-del-cq]');
      if (delCq) {
        state.customQuestions = state.customQuestions.filter((q) => q.id !== delCq.dataset.delCq);
        GameStore.save();
        renderParentTab();
        return;
      }

      if (e.target.closest('#btn-save-eyecare')) {
        state.eyecareMinutes = Number($('#sel-eyecare-mins').value);
        GameStore.save();
        resetEyecareTimer();
        showToast('✅ 已更新護眼休息提醒設定！');
        return;
      }
      if (e.target.closest('#btn-test-eyecare')) {
        $('#modal-parent').classList.add('hidden');
        triggerEyecareModal();
        return;
      }

      if (e.target.closest('#btn-save-pin')) {
        const np = $('#input-new-pin').value.trim();
        if (!/^\d{4}$/.test(np)) return showToast('請輸入剛好 4 位數字密碼！');
        state.parentPin = np;
        GameStore.save();
        $('#input-new-pin').value = '';
        showToast('🔑 家長密碼更新成功！');
        return;
      }

      if (e.target.closest('#btn-export-json')) {
        const blob = new Blob([GameStore.exportBackupJSON()], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `萌寵星願學園備份_${GameStore.todayStr()}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showToast('⬇️ 已下載家庭備份檔！');
      }
    });

    $('#parent-tab-body').addEventListener('submit', (e) => {
      const state = GameStore.getState();
      if (e.target.id === 'form-add-coupon') {
        e.preventDefault();
        const name = $('#cp-name').value.trim();
        const cost = Number($('#cp-cost').value) || 100;
        const icon = $('#cp-icon').value.trim() || '🎁';
        const desc = $('#cp-desc').value.trim();
        if (!name) return;
        state.coupons.unshift({ id: 'cp_' + Date.now(), name, cost, icon, desc });
        GameStore.save();
        AudioEngine.coin();
        showToast(`🎫 已新增現實獎勵「${name}」！`);
        renderParentTab();
        if (activeTab === 'shop') renderShop();
      }

      if (e.target.id === 'form-add-question') {
        e.preventDefault();
        const grade = Number($('#cq-grade').value);
        const subject = $('#cq-subject').value;
        const unit = $('#cq-unit').value.trim() || '家長重點題';
        const prompt = $('#cq-prompt').value.trim();
        const opts = [$('#cq-opt0').value.trim(), $('#cq-opt1').value.trim(), $('#cq-opt2').value.trim(), $('#cq-opt3').value.trim()].filter(Boolean);
        const explanation = $('#cq-explain').value.trim() || `正確答案是「${opts[0]}」！`;
        if (!prompt || opts.length < 2) return;
        state.customQuestions.unshift({
          id: 'custom_' + Date.now(),
          grade, subject, unit, prompt, options: opts, answerIndex: 0, explanation
        });
        GameStore.save();
        AudioEngine.coin();
        showToast('📝 已新增自訂題目！');
        renderParentTab();
        if (activeTab === 'learn') renderLearn();
      }
    });

    $('#parent-tab-body').addEventListener('change', (e) => {
      if (e.target.id === 'input-import-json') {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            GameStore.importBackupJSON(reader.result);
            selectedGrade = GameStore.getActiveProfile().grade;
            renderTopBar();
            renderParentTab();
            renderHome();
            showToast('✅ 備份檔還原成功！');
          } catch (err) {
            showToast('❌ 備份檔格式無效，還原失敗');
          }
        };
        reader.readAsText(file);
      }
    });

    $$('[data-close]').forEach((btn) => {
      btn.addEventListener('click', () => {
        $(`#${btn.dataset.close}`).classList.add('hidden');
      });
    });
    $$('.modal-backdrop').forEach((bd) => {
      bd.addEventListener('click', (e) => {
        if (e.target === bd && bd.id !== 'modal-eyecare') {
          bd.classList.add('hidden');
        }
      });
    });
  }

  function initPWA() {
    // 若已經從手機桌面 App 圖示全螢幕開啟，就自動隱藏安裝按鈕
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    if (isStandalone && $('#btn-install-app')) {
      $('#btn-install-app').classList.add('hidden');
    }
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
    });
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  function init() {
    GameStore.load();
    const p = GameStore.getActiveProfile();
    selectedGrade = p.grade;
    bindEvents();
    initPWA();
    renderTopBar();
    renderHome();
    resetEyecareTimer();

    if (GameStore.canClaimCheckin(p)) {
      setTimeout(() => {
        if ($('#quiz-overlay').classList.contains('hidden')) {
          openCheckinModal();
        }
      }, 650);
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
