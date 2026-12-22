/* ==========================================================================
   國小 1~6 年級數學動態無限出題器（含可愛 SVG 圖形輔助：計數、時鐘、分數、幾何）
   ========================================================================== */
(function (global) {
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function buildOptions(correctVal, wrongCandidates, suffix = '') {
    const set = new Set([String(correctVal) + suffix]);
    for (const w of wrongCandidates) {
      if (set.size >= 4) break;
      const str = String(w) + suffix;
      if (str !== String(correctVal) + suffix) set.add(str);
    }
    let fallback = 1;
    while (set.size < 4) {
      const num = Number(correctVal);
      const val = isNaN(num) ? `${correctVal}_${fallback}` : String(Math.max(0, num + fallback * 2)) + suffix;
      set.add(val);
      fallback++;
    }
    const opts = shuffle(Array.from(set));
    return {
      options: opts,
      answerIndex: opts.indexOf(String(correctVal) + suffix)
    };
  }

  // 可愛水果／星星計數圖（1年級加減法）
  function makeCountingSVG(a, b, op = '+') {
    const drawGroup = (count, emoji, startX, color) => {
      let items = '';
      for (let i = 0; i < count; i++) {
        const col = i % 5;
        const row = Math.floor(i / 5);
        items += `<text x="${startX + col * 28}" y="${42 + row * 32}" font-size="22">${emoji}</text>`;
      }
      return `<rect x="${startX - 10}" y="12" width="152" height="78" rx="16" fill="${color}" stroke="#f2d5e6" stroke-width="2"/>${items}`;
    };
    return `
      <svg viewBox="0 0 380 102" width="360" height="96" xmlns="http://www.w3.org/2000/svg">
        ${drawGroup(a, '🍓', 16, '#fff0f6')}
        <text x="190" y="60" text-anchor="middle" font-size="30" font-weight="900" fill="#d94c93">${op}</text>
        ${drawGroup(b, op === '+' ? '🍓' : '😋', 216, '#eef8ff')}
      </svg>
    `;
  }

  // 可愛粉彩時鐘 SVG（1~2年級認識時間）
  function makeClockSVG(hour, minute) {
    const minAngle = minute * 6 - 90;
    const hrAngle = ((hour % 12) + minute / 60) * 30 - 90;
    const hrX = 80 + Math.cos((hrAngle * Math.PI) / 180) * 32;
    const hrY = 80 + Math.sin((hrAngle * Math.PI) / 180) * 32;
    const minX = 80 + Math.cos((minAngle * Math.PI) / 180) * 48;
    const minY = 80 + Math.sin((minAngle * Math.PI) / 180) * 48;

    let nums = '';
    for (let i = 1; i <= 12; i++) {
      const ang = (i * 30 - 90) * (Math.PI / 180);
      const nx = 80 + Math.cos(ang) * 57;
      const ny = 85 + Math.sin(ang) * 57;
      nums += `<text x="${nx}" y="${ny}" text-anchor="middle" font-size="13" font-weight="900" fill="#5a4254">${i}</text>`;
    }
    return `
      <svg viewBox="0 0 160 160" width="155" height="155" xmlns="http://www.w3.org/2000/svg">
        <circle cx="80" cy="80" r="72" fill="#fff7fb" stroke="#ff9cc8" stroke-width="7"/>
        <circle cx="80" cy="80" r="64" fill="#ffffff"/>
        ${nums}
        <line x1="80" y1="80" x2="${minX.toFixed(1)}" y2="${minY.toFixed(1)}" stroke="#58b4ff" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="80" y1="80" x2="${hrX.toFixed(1)}" y2="${hrY.toFixed(1)}" stroke="#f25ca2" stroke-width="6.5" stroke-linecap="round"/>
        <circle cx="80" cy="80" r="6" fill="#ffd24c" stroke="#5a4254" stroke-width="2"/>
      </svg>
    `;
  }

  // 可愛分數圓餅圖 SVG（3~4年級認識分數）
  function makeFractionPieSVG(numerator, denominator) {
    const cx = 80, cy = 80, r = 62;
    let slices = '';
    for (let i = 0; i < denominator; i++) {
      const startDeg = (i * 360) / denominator - 90;
      const endDeg = ((i + 1) * 360) / denominator - 90;
      const x1 = cx + r * Math.cos((startDeg * Math.PI) / 180);
      const y1 = cy + r * Math.sin((startDeg * Math.PI) / 180);
      const x2 = cx + r * Math.cos((endDeg * Math.PI) / 180);
      const y2 = cy + r * Math.sin((endDeg * Math.PI) / 180);
      const largeArc = 360 / denominator > 180 ? 1 : 0;
      const fill = i < numerator ? '#ff9cc8' : '#fff7e6';
      slices += `<path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${fill}" stroke="#5a4254" stroke-width="3"/>`;
    }
    return `
      <svg viewBox="0 0 160 160" width="150" height="150" xmlns="http://www.w3.org/2000/svg">
        ${slices}
      </svg>
    `;
  }

  // 幾何圖形 SVG（4~6年級面積與圓周）
  function makeShapeSVG(type, dim1, dim2) {
    if (type === 'rect') {
      return `
        <svg viewBox="0 0 260 130" width="240" height="120" xmlns="http://www.w3.org/2000/svg">
          <rect x="45" y="25" width="150" height="76" rx="6" fill="#d9f2ff" stroke="#429ef5" stroke-width="4"/>
          <text x="120" y="18" text-anchor="middle" font-size="16" font-weight="900" fill="#2674c2">長 ${dim1} 公分</text>
          <text x="228" y="68" text-anchor="middle" font-size="15" font-weight="900" fill="#d94c93">寬 ${dim2}</text>
        </svg>
      `;
    }
    if (type === 'triangle') {
      return `
        <svg viewBox="0 0 240 135" width="220" height="124" xmlns="http://www.w3.org/2000/svg">
          <polygon points="35,105 205,105 125,22" fill="#dff9ef" stroke="#2fc093" stroke-width="4" stroke-linejoin="round"/>
          <line x1="125" y1="22" x2="125" y2="105" stroke="#ff7eb6" stroke-width="3" stroke-dasharray="5,4"/>
          <text x="120" y="126" text-anchor="middle" font-size="15" font-weight="900" fill="#1d8a68">底 ${dim1} 公分</text>
          <text x="160" y="70" font-size="15" font-weight="900" fill="#d94c93">高 ${dim2}</text>
        </svg>
      `;
    }
    return `
      <svg viewBox="0 0 180 150" width="165" height="138" xmlns="http://www.w3.org/2000/svg">
        <circle cx="90" cy="75" r="56" fill="#fff2d6" stroke="#f5a623" stroke-width="4"/>
        <line x1="90" y1="75" x2="146" y2="75" stroke="#d94c93" stroke-width="3.5"/>
        <circle cx="90" cy="75" r="4" fill="#5a4254"/>
        <text x="118" y="66" text-anchor="middle" font-size="14" font-weight="900" fill="#d94c93">半徑 ${dim1}</text>
      </svg>
    `;
  }

  // 可愛文具／票價表 SVG（1~4 年級素養圖表應用題）
  function makePriceBoardSVG(title, items) {
    const rows = items.map((it, idx) => {
      const y = 44 + idx * 24;
      return `
        <text x="24" y="${y}" font-size="14" font-weight="900" fill="#5a4254">${it.icon} ${it.name}</text>
        <text x="256" y="${y}" text-anchor="end" font-size="14" font-weight="900" fill="#d94c93">${it.price} 元</text>
        <line x1="20" y1="${y + 7}" x2="260" y2="${y + 7}" stroke="#f5dceb" stroke-width="1.5" stroke-dasharray="3,3"/>
      `;
    }).join('');
    const h = 44 + items.length * 24 + 8;
    return `
      <svg viewBox="0 0 280 ${h}" width="275" height="${h}" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="272" height="${h - 8}" rx="16" fill="#fffaf5" stroke="#ffb3d7" stroke-width="3"/>
        <rect x="4" y="4" width="272" height="28" rx="14" fill="#ffe4f0"/>
        <text x="140" y="23" text-anchor="middle" font-size="13" font-weight="900" fill="#c93d82">${title}</text>
        ${rows}
      </svg>
    `;
  }

  // 可愛班級統計長條圖 SVG（3~5 年級素養圖表題）
  function makeBarChartSVG(title, bars) {
    const maxVal = Math.max(...bars.map((b) => b.val), 10);
    const colors = ['#ff9cc8', '#7bc6ff', '#ffd24c', '#67e0b8'];
    const rects = bars.map((b, i) => {
      const x = 42 + i * 62;
      const barH = Math.round((b.val / maxVal) * 68);
      const y = 124 - barH;
      return `
        <rect x="${x}" y="${y}" width="34" height="${barH}" rx="6" fill="${colors[i % colors.length]}" stroke="#5a4254" stroke-width="2"/>
        <text x="${x + 17}" y="${y - 6}" text-anchor="middle" font-size="12" font-weight="900" fill="#5a4254">${b.val}</text>
        <text x="${x + 17}" y="142" text-anchor="middle" font-size="12" font-weight="900" fill="#5a4254">${b.label}</text>
      `;
    }).join('');
    return `
      <svg viewBox="0 0 300 156" width="290" height="150" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="292" height="148" rx="16" fill="#fdfaff" stroke="#d9c8f7" stroke-width="2.5"/>
        <text x="150" y="24" text-anchor="middle" font-size="13" font-weight="900" fill="#6c46c1">${title}</text>
        <line x1="26" y1="124" x2="278" y2="124" stroke="#5a4254" stroke-width="2"/>
        ${rects}
      </svg>
    `;
  }

  function generateOne(grade) {
    const g = Number(grade) || 3;
    const uid = `mathgen_${g}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

    // 一年級：10~20 以內圖形加減、看整點/半點時鐘、文具買賣素養題、親手填數字算術
    if (g === 1) {
      const kind = randInt(0, 4);
      if (kind === 3) {
        const p1 = randInt(4, 9);
        const p2 = randInt(3, 8);
        const ans = p1 + p2;
        return {
          id: uid, grade: 1, subject: 'math', unit: '價目表生活應用',
          prompt: `看可愛文具價目表：買一枝鉛筆和一個橡皮擦，一共要付幾元？`,
          visualSvg: makePriceBoardSVG('✏️ 萌寵文具店價目表', [
            { icon: '✏️', name: '彩色鉛筆', price: p1 },
            { icon: '🧽', name: '雲朵橡皮擦', price: p2 },
            { icon: '📏', name: '星星小尺', price: randInt(10, 15) }
          ]),
          inputType: 'keypad',
          answerValue: String(ans),
          unitSuffix: '元',
          options: [String(ans)],
          answerIndex: 0,
          explanation: `鉛筆 ${p1} 元加上橡皮擦 ${p2} 元：${p1} + ${p2} = ${ans} 元！`
        };
      }
      if (kind === 4) {
        const a = randInt(5, 12);
        const b = randInt(3, 7);
        const ans = a + b;
        return {
          id: uid, grade: 1, subject: 'math', unit: '親手算填充題',
          prompt: `請用數字鍵盤填入答案：${a} + ${b} =（　）`,
          inputType: 'keypad',
          answerValue: String(ans),
          unitSuffix: '',
          options: [String(ans)],
          answerIndex: 0,
          explanation: `把 ${a} 和 ${b} 合起來就是 ${ans} 喔！`
        };
      }
      if (kind === 0) {
        const a = randInt(2, 9);
        const b = randInt(2, 9);
        const ans = a + b;
        const { options, answerIndex } = buildOptions(ans, [ans - 1, ans + 1, ans + 2, Math.max(1, ans - 2)], ' 顆');
        return {
          id: uid, grade: 1, subject: 'math', unit: '20以內加法',
          prompt: `雲寶採了 ${a} 顆草莓，又採了 ${b} 顆草莓，一共有幾顆草莓？`,
          visualSvg: makeCountingSVG(a, b, '+'),
          options, answerIndex,
          explanation: `把 ${a} 顆和 ${b} 顆合起來：${a} + ${b} = ${ans} 顆草莓喔！`
        };
      }
      if (kind === 1) {
        const a = randInt(6, 10);
        const b = randInt(1, a - 1);
        const ans = a - b;
        const { options, answerIndex } = buildOptions(ans, [ans + 1, ans + 2, Math.max(0, ans - 1), a + b], ' 顆');
        return {
          id: uid, grade: 1, subject: 'math', unit: '10以內減法',
          prompt: `盤子裡原本有 ${a} 顆草莓，米花吃掉了 ${b} 顆，還剩下幾顆？`,
          visualSvg: makeCountingSVG(a, b, '−'),
          options, answerIndex,
          explanation: `原本有 ${a} 顆，吃掉 ${b} 顆要用減法：${a} − ${b} = ${ans} 顆！`
        };
      }
      const hr = randInt(1, 12);
      const isHalf = randInt(0, 1) === 1;
      const ans = isHalf ? `${hr}點半` : `${hr}點整`;
      const otherHr = (hr % 12) + 1;
      const { options, answerIndex } = buildOptions(ans, [
        isHalf ? `${hr}點整` : `${hr}點半`,
        isHalf ? `${otherHr}點半` : `${otherHr}點整`,
        `${((hr + 1) % 12) + 1}點整`
      ]);
      return {
        id: uid, grade: 1, subject: 'math', unit: '認識時鐘',
        prompt: '看看可愛的粉彩時鐘，現在是幾點呢？',
        visualSvg: makeClockSVG(hr, isHalf ? 30 : 0),
        options, answerIndex,
        explanation: `短針（粉紅色）指向 ${hr}${isHalf ? '和下一格中間，長針（藍色）指著 6，所以是 ' + hr + '點半！' : '，長針（藍色）指著 12，所以是 ' + hr + '點整！'}`
      };
    }

    // 二年級：九九乘法、二位數加減、幾點幾分、買東西找零價目表、乘法填充
    if (g === 2) {
      const kind = randInt(0, 4);
      if (kind === 3) {
        const p1 = randInt(15, 35);
        const p2 = randInt(12, 28);
        const pay = 100;
        const ans = pay - (p1 + p2);
        const { options, answerIndex } = buildOptions(ans, [p1 + p2, ans + 10, Math.max(1, ans - 10), ans + 5], ' 元');
        return {
          id: uid, grade: 2, subject: 'math', unit: '買東西找零素養題',
          prompt: `看點心店價目表：小星買了一塊草莓蛋糕和一杯牛奶，拿一張 100 元鈔票付款，應該找回幾元？`,
          visualSvg: makePriceBoardSVG('🍰 萌寵點心屋價目表', [
            { icon: '🍰', name: '草莓蛋糕', price: p1 },
            { icon: '🥛', name: '鮮奶一杯', price: p2 },
            { icon: '🍮', name: '焦糖布丁', price: randInt(20, 30) }
          ]),
          options, answerIndex,
          explanation: `先算一共花了 ${p1} + ${p2} = ${p1 + p2} 元，再算找零：100 − ${p1 + p2} = ${ans} 元！`
        };
      }
      if (kind === 4) {
        const a = randInt(3, 9);
        const b = randInt(3, 9);
        const ans = a * b;
        return {
          id: uid, grade: 2, subject: 'math', unit: '九九乘法填充題',
          prompt: `請親手算出答案並輸入：${a} × ${b} =（　）`,
          inputType: 'keypad',
          answerValue: String(ans),
          unitSuffix: '',
          options: [String(ans)],
          answerIndex: 0,
          explanation: `背熟九九乘法：${a} × ${b} = ${ans}！`
        };
      }
      if (kind === 0) {
        const a = randInt(2, 9);
        const b = randInt(2, 9);
        const ans = a * b;
        const { options, answerIndex } = buildOptions(ans, [ans + a, Math.max(2, ans - b), a + b, ans + 2]);
        return {
          id: uid, grade: 2, subject: 'math', unit: '九九乘法',
          prompt: `布丁準備了 ${a} 盤餅乾，每盤有 ${b} 片，一共有幾片餅乾？（${a} × ${b} = ?）`,
          options, answerIndex,
          explanation: `背一下九九乘法表：${a} × ${b} = ${ans} 片餅乾！`
        };
      }
      if (kind === 1) {
        const a = randInt(25, 68);
        const b = randInt(14, 31);
        const isAdd = randInt(0, 1) === 1;
        const ans = isAdd ? a + b : a - b;
        const { options, answerIndex } = buildOptions(ans, [ans + 10, Math.max(1, ans - 10), ans + 1, Math.max(1, ans - 2)]);
        return {
          id: uid, grade: 2, subject: 'math', unit: '二位數加減',
          prompt: `算算看：${a} ${isAdd ? '+' : '−'} ${b} 等於多少？`,
          options, answerIndex,
          explanation: `先把個位數算好，再算十位數：${a} ${isAdd ? '+' : '−'} ${b} = ${ans}！`
        };
      }
      const hr = randInt(1, 12);
      const min = randInt(1, 11) * 5;
      const ans = `${hr}點${min}分`;
      const { options, answerIndex } = buildOptions(ans, [
        `${hr}點${(min + 10) % 60 || 5}分`,
        `${(hr % 12) + 1}點${min}分`,
        `${hr}點${min / 5}分`
      ]);
      return {
        id: uid, grade: 2, subject: 'math', unit: '認識幾點幾分',
        prompt: '請讀出時鐘上現在的時間是幾點幾分？',
        visualSvg: makeClockSVG(hr, min),
        options, answerIndex,
        explanation: `長針走一大格是 5 分鐘，指著 ${min / 5} 代表 ${min} 分，所以是 ${ans}！`
      };
    }

    // 三年級：分數圓餅圖、除法、單位換算、餘數陷阱題、統計長條圖素養題
    if (g === 3) {
      const kind = randInt(0, 4);
      if (kind === 3) {
        const cap = randInt(4, 6);
        const fullBoats = randInt(4, 7);
        const rem = randInt(1, cap - 1);
        const kids = cap * fullBoats + rem;
        const ans = fullBoats + 1;
        const { options, answerIndex } = buildOptions(ans, [fullBoats, fullBoats + 2, rem], ' 艘');
        return {
          id: uid, grade: 3, subject: 'math', unit: '餘數應用陷阱題',
          prompt: `校外教學有 ${kids} 位小朋友要搭天鵝船，每艘船最多坐 ${cap} 人，全部小朋友都要搭船，最少需要租幾艘船？`,
          options, answerIndex,
          explanation: `${kids} ÷ ${cap} = ${fullBoats} 艘⋯餘 ${rem} 人！剩下的 ${rem} 位同學也要搭船，所以要再加 1 艘：${fullBoats} + 1 = ${ans} 艘！`
        };
      }
      if (kind === 4) {
        const vals = [randInt(5, 11), randInt(8, 15), randInt(4, 10), randInt(6, 13)];
        const bars = [
          { label: '草莓', val: vals[0] },
          { label: '蘋果', val: vals[1] },
          { label: '葡萄', val: vals[2] },
          { label: '西瓜', val: vals[3] }
        ];
        const maxV = Math.max(...vals);
        const minV = Math.min(...vals);
        const ans = maxV - minV;
        return {
          id: uid, grade: 3, subject: 'math', unit: '統計長條圖素養題',
          prompt: '看班級最愛水果長條圖：請問「最受歡迎」和「最少人選」的水果相差幾人？（請用數字鍵盤作答）',
          visualSvg: makeBarChartSVG('📊 三年級班級最愛水果統計圖（單位：人）', bars),
          inputType: 'keypad',
          answerValue: String(ans),
          unitSuffix: '人',
          options: [String(ans)],
          answerIndex: 0,
          explanation: `最多的是 ${maxV} 人，最少的是 ${minV} 人，相差 ${maxV} − ${minV} = ${ans} 人！`
        };
      }
      if (kind === 0) {
        const den = [3, 4, 5, 6, 8][randInt(0, 4)];
        const num = randInt(1, den - 1);
        const ans = `${den} 分之 ${num}`;
        const { options, answerIndex } = buildOptions(ans, [
          `${den} 分之 ${Math.min(den, num + 1)}`,
          `${num} 分之 ${den}`,
          `${den + 1} 分之 ${num}`
        ]);
        return {
          id: uid, grade: 3, subject: 'math', unit: '認識分數',
          prompt: '這塊草莓蛋糕平分成幾等分？粉紅色塗色部分是全部的幾分之幾？',
          visualSvg: makeFractionPieSVG(num, den),
          options, answerIndex,
          explanation: `蛋糕平分成 ${den} 份（分母），粉紅色佔了 ${num} 份（分子），所以是 ${ans}！`
        };
      }
      if (kind === 1) {
        const divisor = randInt(3, 9);
        const quotient = randInt(4, 12);
        const total = divisor * quotient;
        const { options, answerIndex } = buildOptions(quotient, [quotient + 1, quotient - 1, quotient + 2, divisor], ' 顆');
        return {
          id: uid, grade: 3, subject: 'math', unit: '基礎除法',
          prompt: `把 ${total} 顆星星糖平分給 ${divisor} 隻萌寵，每隻萌寵可以分到幾顆？`,
          options, answerIndex,
          explanation: `平分要用除法：${total} ÷ ${divisor} = ${quotient} 顆！`
        };
      }
      const meters = randInt(2, 9);
      const extraCm = randInt(1, 9) * 10;
      const ans = meters * 100 + extraCm;
      const { options, answerIndex } = buildOptions(ans, [meters * 10 + extraCm, ans + 100, ans - 10], ' 公分');
      return {
        id: uid, grade: 3, subject: 'math', unit: '長度單位換算',
        prompt: `${meters} 公尺 ${extraCm} 公分，合起來一共是多少公分？`,
        options, answerIndex,
        explanation: `1 公尺 = 100 公分，所以 ${meters} 公尺是 ${meters * 100} 公分，加上 ${extraCm} 公分等於 ${ans} 公分！`
      };
    }

    // 四年級：長方形面積周長、四則運算、小數加減、門票價目表兩步驟應用題、四則填充
    if (g === 4) {
      const kind = randInt(0, 4);
      if (kind === 3) {
        const adultP = randInt(12, 20) * 10;
        const childP = randInt(5, 9) * 10;
        const adults = 2;
        const kids = randInt(2, 3);
        const ans = adultP * adults + childP * kids;
        const { options, answerIndex } = buildOptions(ans, [adultP + childP, ans + childP, ans - 50], ' 元');
        return {
          id: uid, grade: 4, subject: 'math', unit: '票價表兩步驟素養題',
          prompt: `看遊樂園票價表：爸爸、媽媽（2 位大人）帶著 ${kids} 位國小生一起入園，買門票一共要花多少元？`,
          visualSvg: makePriceBoardSVG('🎡 星願動物園門票價目表', [
            { icon: '🧑', name: '全票（大人）', price: adultP },
            { icon: '👧', name: '優待票（國小生）', price: childP },
            { icon: '🚂', name: '遊園小火車', price: 50 }
          ]),
          options, answerIndex,
          explanation: `大人 ${adultP} × 2 = ${adultP * 2} 元，小孩 ${childP} × ${kids} = ${childP * kids} 元，合計 ${ans} 元！`
        };
      }
      if (kind === 4) {
        const a = randInt(10, 25);
        const b = randInt(4, 9);
        const c = randInt(2, 6);
        const ans = (a + b) * c;
        return {
          id: uid, grade: 4, subject: 'math', unit: '括號四則填充題',
          prompt: `月考計算填充（括號內先算）：(${a} + ${b}) × ${c} =（　）`,
          inputType: 'keypad',
          answerValue: String(ans),
          unitSuffix: '',
          options: [String(ans)],
          answerIndex: 0,
          explanation: `有括號要先算括號裡面：${a} + ${b} = ${a + b}，再乘以 ${c} 得到 ${ans}！`
        };
      }
      if (kind === 0) {
        const w = randInt(6, 15);
        const h = randInt(3, 9);
        const isArea = randInt(0, 1) === 1;
        const ans = isArea ? w * h : (w + h) * 2;
        const unitStr = isArea ? ' 平方公分' : ' 公分';
        const { options, answerIndex } = buildOptions(ans, [w + h, w * h + (isArea ? 6 : -w * h + 10), (w + h) * 2 + 4], unitStr);
        return {
          id: uid, grade: 4, subject: 'math', unit: '周長與面積',
          prompt: `如圖所示，這個長方形卡片的「${isArea ? '面積' : '周長'}」是多少？`,
          visualSvg: makeShapeSVG('rect', w, h),
          options, answerIndex,
          explanation: isArea
            ? `長方形面積 = 長 × 寬 = ${w} × ${h} = ${ans} 平方公分！`
            : `長方形周長 = (長 + 寬) × 2 = (${w} + ${h}) × 2 = ${ans} 公分！`
        };
      }
      if (kind === 1) {
        const a = randInt(12, 30);
        const b = randInt(3, 8);
        const c = randInt(2, 6);
        const ans = a + b * c;
        const { options, answerIndex } = buildOptions(ans, [(a + b) * c, ans + 4, Math.max(1, ans - 5)]);
        return {
          id: uid, grade: 4, subject: 'math', unit: '四則運算',
          prompt: `計算這題四則運算：${a} + ${b} × ${c} = ?`,
          options, answerIndex,
          explanation: `記得「先乘除、後加減」！先算 ${b} × ${c} = ${b * c}，再算 ${a} + ${b * c} = ${ans}。`
        };
      }
      const d1 = randInt(12, 48);
      const d2 = randInt(11, 35);
      const ans = ((d1 + d2) / 10).toFixed(1);
      const { options, answerIndex } = buildOptions(ans, [
        ((d1 + d2 + 10) / 10).toFixed(1),
        ((d1 + d2 - 5) / 10).toFixed(1),
        ((d1 + d2 + 2) / 10).toFixed(1)
      ]);
      return {
        id: uid, grade: 4, subject: 'math', unit: '小數加法',
        prompt: `算算看小數加法：${(d1 / 10).toFixed(1)} + ${(d2 / 10).toFixed(1)} = ?`,
        options, answerIndex,
        explanation: `小數點對齊相加：${(d1 / 10).toFixed(1)} + ${(d2 / 10).toFixed(1)} = ${ans}！`
      };
    }

    // 五年級：三角形面積、公因數/公倍數、小數乘法、時間經過計算、面積填充
    if (g === 5) {
      const kind = randInt(0, 4);
      if (kind === 3) {
        const startHr = randInt(8, 11);
        const durHr = randInt(2, 3);
        const durMin = [15, 25, 35, 45][randInt(0, 3)];
        const ans = durHr * 60 + durMin;
        const endHr = startHr + durHr;
        return {
          id: uid, grade: 5, subject: 'math', unit: '時間計算填充題',
          prompt: `校外教學從上午 ${startHr} 時 00 分出發，到 ${endHr} 時 ${durMin} 分結束，一共經過了「幾分鐘」？`,
          inputType: 'keypad',
          answerValue: String(ans),
          unitSuffix: '分鐘',
          options: [String(ans)],
          answerIndex: 0,
          explanation: `經過了 ${durHr} 小時 ${durMin} 分鐘，1 小時 = 60 分，所以 ${durHr} × 60 + ${durMin} = ${ans} 分鐘！`
        };
      }
      if (kind === 4) {
        const vals = [randInt(12, 24), randInt(15, 28), randInt(10, 20), randInt(14, 26)];
        const sum = vals.reduce((a, b) => a + b, 0);
        const bars = [
          { label: '週一', val: vals[0] },
          { label: '週二', val: vals[1] },
          { label: '週三', val: vals[2] },
          { label: '週四', val: vals[3] }
        ];
        const { options, answerIndex } = buildOptions(sum, [sum + 4, sum - 4, Math.round(sum / 4)], ' 本');
        return {
          id: uid, grade: 5, subject: 'math', unit: '圖表合計素養題',
          prompt: '圖書館統計週一到週四的借書量長條圖如下，請問這四天一共借出了幾本書？',
          visualSvg: makeBarChartSVG('📚 圖書館四日借書量統計（單位：本）', bars),
          options, answerIndex,
          explanation: `把四天借書量全部加起來：${vals.join(' + ')} = ${sum} 本！`
        };
      }
      if (kind === 0) {
        const base = randInt(4, 14) * 2;
        const height = randInt(4, 11);
        const ans = (base * height) / 2;
        const { options, answerIndex } = buildOptions(ans, [base * height, ans + base, Math.max(2, ans - height)], ' 平方公分');
        return {
          id: uid, grade: 5, subject: 'math', unit: '三角形面積',
          prompt: '算出這個薄荷色三角形旗子的面積是多少？',
          visualSvg: makeShapeSVG('triangle', base, height),
          options, answerIndex,
          explanation: `三角形面積 = 底 × 高 ÷ 2 = ${base} × ${height} ÷ 2 = ${ans} 平方公分！`
        };
      }
      if (kind === 1) {
        const pairs = [
          { a: 12, b: 18, gcd: 6, lcm: 36 },
          { a: 16, b: 24, gcd: 8, lcm: 48 },
          { a: 15, b: 20, gcd: 5, lcm: 60 },
          { a: 14, b: 21, gcd: 7, lcm: 42 },
          { a: 18, b: 27, gcd: 9, lcm: 54 }
        ];
        const p = pairs[randInt(0, pairs.length - 1)];
        const askGcd = randInt(0, 1) === 1;
        const ans = askGcd ? p.gcd : p.lcm;
        const { options, answerIndex } = buildOptions(ans, askGcd ? [p.gcd * 2, 2, 3, p.a] : [p.lcm * 2, p.a + p.b, p.gcd, p.b * 2]);
        return {
          id: uid, grade: 5, subject: 'math', unit: '因數與倍數',
          prompt: `${p.a} 和 ${p.b} 的「${askGcd ? '最大公因數' : '最小公倍數'}」是多少？`,
          options, answerIndex,
          explanation: askGcd
            ? `同時能整除 ${p.a} 和 ${p.b} 的最大整數是 ${p.gcd}！`
            : `${p.a} 和 ${p.b} 共同倍數中最小的是 ${p.lcm}！`
        };
      }
      const a = randInt(12, 35);
      const b = randInt(2, 6);
      const ans = ((a * b) / 10).toFixed(1);
      const { options, answerIndex } = buildOptions(ans, [
        ((a * b) / 100).toFixed(2),
        ((a * b + 10) / 10).toFixed(1),
        ((a * b - 5) / 10).toFixed(1)
      ]);
      return {
        id: uid, grade: 5, subject: 'math', unit: '小數乘法',
        prompt: `一瓶草莓牛奶有 ${(a / 10).toFixed(1)} 公升，買 ${b} 瓶一共有幾公升？`,
        options, answerIndex,
        explanation: `${(a / 10).toFixed(1)} × ${b} = ${ans} 公升！`
      };
    }

    // 六年級：圓周長/面積、速率、比與比值、打折百分率素養題、速率填充
    const kind = randInt(0, 4);
    if (kind === 3) {
      const orig = randInt(4, 12) * 100;
      const discList = [
        { label: '打 8 折', rate: 0.8 },
        { label: '打 75 折', rate: 0.75 },
        { label: '打 9 折', rate: 0.9 },
        { label: '打 85 折', rate: 0.85 }
      ];
      const d = discList[randInt(0, discList.length - 1)];
      const ans = Math.round(orig * d.rate);
      return {
        id: uid, grade: 6, subject: 'math', unit: '百分率打折素養題',
        prompt: `週年慶特賣！一個定價 ${orig} 元的可愛後背包「${d.label}」出售，特價只要多少元？（請用數字鍵盤輸入）`,
        inputType: 'keypad',
        answerValue: String(ans),
        unitSuffix: '元',
        options: [String(ans)],
        answerIndex: 0,
        explanation: `${d.label}就是原價乘以 ${d.rate}：${orig} × ${d.rate} = ${ans} 元！`
      };
    }
    if (kind === 4) {
      const dist = randInt(3, 8) * 60;
      const hrs = [2, 3, 4, 5][randInt(0, 3)];
      const realDist = Math.round(dist / hrs) * hrs;
      const ans = realDist / hrs;
      return {
        id: uid, grade: 6, subject: 'math', unit: '速率計算填充題',
        prompt: `高鐵行駛 ${realDist} 公里一共花了 ${hrs} 小時，請問平均時速是多少公里？`,
        inputType: 'keypad',
        answerValue: String(ans),
        unitSuffix: '公里/時',
        options: [String(ans)],
        answerIndex: 0,
        explanation: `速率 = 距離 ÷ 時間 = ${realDist} ÷ ${hrs} = ${ans} 公里/時！`
      };
    }
    if (kind === 0) {
      const r = [3, 4, 5, 6, 10][randInt(0, 4)];
      const isArea = randInt(0, 1) === 1;
      const ans = isArea ? Number((r * r * 3.14).toFixed(2)) : Number((r * 2 * 3.14).toFixed(2));
      const unitStr = isArea ? ' 平方公分' : ' 公分';
      const { options, answerIndex } = buildOptions(ans, [
        Number((r * 3.14).toFixed(2)),
        Number((r * r * 2 * 3.14).toFixed(2)),
        Number((ans + 6.28).toFixed(2))
      ], unitStr);
      return {
        id: uid, grade: 6, subject: 'math', unit: '圓周長與圓面積',
        prompt: `這個圓的半徑是 ${r} 公分（圓周率取 3.14），它的「${isArea ? '圓面積' : '圓周長'}」大約是多少？`,
        visualSvg: makeShapeSVG('circle', r),
        options, answerIndex,
        explanation: isArea
          ? `圓面積 = 半徑 × 半徑 × 3.14 = ${r} × ${r} × 3.14 = ${ans} 平方公分！`
          : `圓周長 = 直徑 × 3.14 = (${r} × 2) × 3.14 = ${ans} 公分！`
      };
    }
    if (kind === 1) {
      const speed = randInt(4, 12) * 10;
      const hours = randInt(2, 5);
      const dist = speed * hours;
      const { options, answerIndex } = buildOptions(dist, [speed + hours, dist + speed, dist - 20], ' 公里');
      return {
        id: uid, grade: 6, subject: 'math', unit: '速率應用',
        prompt: `萌寵特快車的時速是 ${speed} 公里，連續行駛 ${hours} 小時，一共走了多少公里？`,
        options, answerIndex,
        explanation: `距離 = 速率 × 時間 = ${speed} × ${hours} = ${dist} 公里！`
      };
    }
    const baseA = randInt(2, 5);
    const baseB = randInt(3, 7);
    const mult = randInt(3, 6);
    const ans = baseB * mult;
    const { options, answerIndex } = buildOptions(ans, [ans + baseB, baseA * mult, ans - 2], ' 顆');
    return {
      id: uid, grade: 6, subject: 'math', unit: '比與正比',
      prompt: `調配草莓牛奶時，草莓和牛奶的比例是 ${baseA} : ${baseB}。如果有 ${baseA * mult} 顆草莓，需要幾份牛奶？`,
      options, answerIndex,
      explanation: `前項放大了 ${mult} 倍（${baseA} × ${mult} = ${baseA * mult}），後項也要放大 ${mult} 倍：${baseB} × ${mult} = ${ans}！`
    };
  }

  function generateBatch(grade, count = 5) {
    const list = [];
    for (let i = 0; i < count; i++) {
      list.push(generateOne(grade));
    }
    return list;
  }

  global.MathGenerator = {
    generateOne,
    generateBatch
  };
})(window);
