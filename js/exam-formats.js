/* ==========================================================================
   台灣 108 課綱 國小 1~6 年級「擬真月考素養題庫」
   包含：
   - 國語：改錯字、多音／形近字、關聯詞、短文／校園海報閱讀測驗
   - 自然／生活：實驗數據表格判讀、變因判斷、實驗器材安全找碴
   - 社會：SVG 社區方位地圖動態題、生活公民與歷史情境思辨
   - 英語：真實英語聽力測驗（聽單字／聽問句選答）、文法句型與短對話閱讀
   ========================================================================== */
(function (global) {
  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // ========================================================================
  // 1. 國語擬真月考題：改錯字、多音／形近字、關聯詞、短文與海報閱讀測驗
  // ========================================================================
  const CHINESE_REALISTIC = [
    // --- 改錯字（1~6 年級經典易錯字） ---
    {
      id: 'ex_zh_typo_1', grade: 1, subject: 'chinese', unit: '改錯字',
      prompt: '找找看，下面這句話哪一個字寫錯了？「星期天我和媽媽去公『員』看花。」',
      options: ['「員」錯了，應改為「園」', '「花」錯了，應改為「華」', '「媽」錯了，應改為「馬」', '「看」錯了，應改為「着」'],
      answerIndex: 0,
      explanation: '「公園」是有大口部圍起來的地方，所以是「園」，不是人員的「員」喔！'
    },
    {
      id: 'ex_zh_typo_2', grade: 2, subject: 'chinese', unit: '改錯字',
      prompt: '請當小老師改錯字：「老師說下課後，要『在』練習一次九九乘法。」',
      options: ['「在」錯了，應改為「再」', '「課」錯了，應改為「科」', '「次」錯了，應改為「刺」', '「說」錯了，應改為「脫」'],
      answerIndex: 0,
      explanation: '表示「又一次、重複做」要用「再」（再一次）；表示位置或正在做才用「在」喔！'
    },
    {
      id: 'ex_zh_typo_3', grade: 2, subject: 'chinese', unit: '形近字辨識',
      prompt: '「今天天氣很『ㄑㄧㄥˊ』朗，我們把眼『ㄐㄧㄥ』睜大看白雲。」依序應填入哪組字？',
      options: ['晴、睛', '睛、晴', '清、請', '情、晴'],
      answerIndex: 0,
      explanation: '太陽出來天氣好是日部的「晴」；看東西的是目部的「睛」！'
    },
    {
      id: 'ex_zh_typo_4', grade: 3, subject: 'chinese', unit: '改錯字',
      prompt: '月考改錯字：「這場『藍』球比賽非常精彩，大家拍手叫好！」錯字改正應為？',
      options: ['「藍」應改為「籃」', '「比」應改為「筆」', '「彩」應改為「採」', '「叫」應改為「教」'],
      answerIndex: 0,
      explanation: '打「籃」球要投進竹編籃框，所以是竹部的「籃」，不是顏色的「藍」喔！'
    },
    {
      id: 'ex_zh_typo_5', grade: 3, subject: 'chinese', unit: '改錯字',
      prompt: '月考改錯字：「弟弟已經學會自『已』整理書包了。」請找出錯別字！',
      options: ['第二個「已」錯了，應改為「己」', '第一個「已」錯了，應改為「己」', '「理」錯了，應改為「裡」', '「包」錯了，應改為「抱」'],
      answerIndex: 0,
      explanation: '口訣：「全開是己（自己），半開是已（已經）」！第二個「自己」開口要全開喔！'
    },
    {
      id: 'ex_zh_typo_6', grade: 4, subject: 'chinese', unit: '改錯字',
      prompt: '月考改錯字：「雖然比賽輸了，但只要再接再『勵』，下次一定會成功。」哪個字寫錯了？',
      options: ['「勵」錯了，應改為「厲」', '「輸」錯了，應改為「書」', '「接」錯了，應改為「節」', '「功」錯了，應改為「工」'],
      answerIndex: 0,
      explanation: '「再接再厲」的「厲」意思是磨刀石磨利，不是鼓勵的「勵」，是月考超高頻陷阱題！'
    },
    {
      id: 'ex_zh_typo_7', grade: 4, subject: 'chinese', unit: '多音字辨析',
      prompt: '下列哪一個詞語中的「行」字，讀音與「銀『行』」相同？',
      options: ['各『行』各業', '『行』人穿越道', '舉『行』典禮', '旅『行』箱'],
      answerIndex: 0,
      explanation: '「銀行」與「各行各業」的「行」都讀 ㄏㄤˊ；行人、舉行、旅行則讀 ㄒㄧㄥˊ！'
    },
    {
      id: 'ex_zh_typo_8', grade: 5, subject: 'chinese', unit: '改錯字',
      prompt: '月考改錯字：「遇到困難時，我們要勇敢『刻』服，絕不輕言放棄。」哪裡有錯字？',
      options: ['「刻」錯了，應改為「克」', '「困」錯了，應改為「因」', '「敢」錯了，應改為「感」', '「棄」錯了，應改為「氣」'],
      answerIndex: 0,
      explanation: '「克服」困難（戰勝難關）是用「克」；「刻苦」耐勞、雕刻才是用「刻」喔！'
    },
    {
      id: 'ex_zh_typo_9', grade: 5, subject: 'chinese', unit: '多音字辨析',
      prompt: '下列哪一句中的「重」字，讀音是「ㄔㄨㄥˊ（蟲）」？',
      options: ['這首好聽的歌我『重』複聽了三次。', '這本百科全書非常『重』。', '這件事非常『重』要，不能忘記。', '我們要尊『重』每個人的想法。'],
      answerIndex: 0,
      explanation: '表示「再一次、層疊」時讀 ㄔㄨㄥˊ（重複、重新）；表示重量或看重時讀 ㄓㄨㄥˋ！'
    },
    {
      id: 'ex_zh_typo_10', grade: 6, subject: 'chinese', unit: '改錯字',
      prompt: '月考改錯字：「『即』然已經答應同學了，就應該守信用準時赴約。」錯字應改正為？',
      options: ['「即」應改為「既」', '「應」應改為「因」', '「準」應改為「准」', '「赴」應改為「付」'],
      answerIndex: 0,
      explanation: '「既然…就…」表示已經成為事實的前提；「即使…也…」才表示假設情況喔！'
    },
    {
      id: 'ex_zh_typo_11', grade: 6, subject: 'chinese', unit: '多音字辨析',
      prompt: '「這家店的水果不僅方『便』購買，而且價錢非常『便』宜。」兩個「便」的讀音依序是？',
      options: ['ㄅㄧㄢˋ、ㄆㄧㄢˊ', 'ㄆㄧㄢˊ、ㄅㄧㄢˋ', 'ㄅㄧㄢˋ、ㄅㄧㄢˋ', 'ㄆㄧㄢˊ、ㄆㄧㄢˊ'],
      answerIndex: 0,
      explanation: '「方便、便利」讀 ㄅㄧㄢˋ；「便宜」讀 ㄆㄧㄢˊ！'
    },
    {
      id: 'ex_zh_typo_12', grade: 3, subject: 'chinese', unit: '的／得辨析',
      prompt: '「小兔子跑（　）非常快，牠（　）耳朵隨風飄揚。」括號依序應填入？',
      options: ['得、的', '的、得', '的、的', '得、得'],
      answerIndex: 0,
      explanation: '動詞後面補充動作程度用「得」（跑得快）；名詞前面形容特徵用「的」（牠的耳朵）！'
    },

    // --- 108 課綱必考：短文與校園海報閱讀測驗（素養題） ---
    {
      id: 'ex_zh_read_1', grade: 1, subject: 'chinese', unit: '短文閱讀測驗',
      visualHtml: `<div class="reading-card"><div class="reading-badge">📖 短文閱讀</div><p>今天早上，小熊揹著藍色書包去上學。走到校門口，他看見花圃裡的向日葵開得又大又黃，還有一隻小蜜蜂在花朵旁邊嗡嗡嗡的採花蜜，小熊開心的笑了。</p></div>`,
      prompt: '請問小熊在校門口的花圃裡，看到了哪兩種東西？',
      options: ['向日葵和小蜜蜂', '小金魚和小烏龜', '大西瓜和蝴蝶', '彩虹和白雲'],
      answerIndex: 0,
      explanation: '從短文第二句可以清楚找到答案：花圃裡有「向日葵」和採花蜜的「小蜜蜂」！'
    },
    {
      id: 'ex_zh_read_2', grade: 2, subject: 'chinese', unit: '海報閱讀素養',
      visualHtml: `<div class="reading-card poster"><div class="reading-badge">📢 校園圖書館借書公告</div><p><strong>📅 開放時間：</strong>星期一至星期五 08:00～16:00<br/><strong>📚 借書規定：</strong>每人每次最多可借 <b>3 本書</b>，借期 <b>7 天</b>。<br/><strong>💡 貼心提醒：</strong>請愛護書本，不可在書上畫畫或折頁角喔！</p></div>`,
      prompt: '根據這張圖書館公告，星期六下午兩點可以去學校圖書館借書嗎？',
      options: ['不可以，只有星期一至星期五開放', '可以，每天都有開', '可以，一次可以借 10 本', '公告裡沒有寫開放時間'],
      answerIndex: 0,
      explanation: '仔細看海報第一行：開放時間是「星期一至星期五」，所以星期六沒有開放喔！'
    },
    {
      id: 'ex_zh_read_3', grade: 3, subject: 'chinese', unit: '短文閱讀測驗',
      visualHtml: `<div class="reading-card"><div class="reading-badge">📖 閱讀短文</div><p>小樺原本很害怕上台演講，每次輪到他練習時，雙手總是直發抖。後來他每天對著鏡子練習五分鐘，並請家人當觀眾給建議。比賽當天，小樺竟然穩健流利的說完故事，贏得全場熱烈掌聲！</p></div>`,
      prompt: '這篇短文最主要想告訴我們什麼道理？',
      options: ['只要持續練習並克服恐懼，就能突破自己獲得好表現', '上台演講只能靠天生運氣', '害怕的事情最好永遠逃避', '對著鏡子講話沒有任何幫助'],
      answerIndex: 0,
      explanation: '小樺透過「每天練習五分鐘」與「請家人給建議」克服緊張，證明努力練習能戰勝恐懼！'
    },
    {
      id: 'ex_zh_read_4', grade: 4, subject: 'chinese', unit: '海報閱讀素養',
      visualHtml: `<div class="reading-card poster"><div class="reading-badge">🌿 校外教學行前通知單</div><p><strong>📍 地點：</strong>台北市立動物園<br/><strong>⏰ 集合：</strong>10/18（五）上午 07:50 於操場集合，08:10 準時發車。<br/><strong>🎒 必帶物品：</strong>水壺、遮陽帽、輕便雨衣、健保卡、環保餐具。<br/><strong>⚠️ 注意：</strong>園區內禁止餵食動物，也請勿拍打展示窗玻璃。</p></div>`,
      prompt: '看完行前通知單，下列哪位同學的準備或觀念「最正確」？',
      options: ['小美在 07:45 帶水壺與雨衣抵達操場，並遵守不餵食規定', '阿明 08:15 才慢慢走到操場集合', '小傑帶了一大包餅乾準備餵動物園的猴子', '小宇覺得晴天就不需要帶輕便雨衣'],
      answerIndex: 0,
      explanation: '08:10 就準時發車，07:50 前抵達且帶齊必帶物品、遵守不餵食動物規定才正確喔！'
    },
    {
      id: 'ex_zh_read_5', grade: 5, subject: 'chinese', unit: '短文閱讀素養',
      visualHtml: `<div class="reading-card"><div class="reading-badge">📖 科普短文</div><p>台灣黑熊胸前有一塊明顯的白色 V 字形斑紋，因此又被稱為「月熊」。牠們是雜食性動物，雖然體型高大，但平常以植物嫩葉、果實和昆蟲為主食，生性害羞，通常會主動避開人類。然而因棲地破碎與誤觸陷阱，台灣黑熊目前正面臨瀕臨絕種的危機。</p></div>`,
      prompt: '根據這段文字，關於台灣黑熊的敘述哪一項是「正確」的？',
      options: ['屬於雜食性動物，平常多吃植物、果實與昆蟲且會避開人類', '只吃大型肉類且非常喜歡主動攻擊登山客', '胸前的斑紋是金黃色的圓形', '目前在台灣野生數量非常多、完全沒有生存危機'],
      answerIndex: 0,
      explanation: '文中明確提到台灣黑熊是「雜食性、以植物果實昆蟲為主、生性害羞會避開人類」且面臨瀕危！'
    },
    {
      id: 'ex_zh_read_6', grade: 6, subject: 'chinese', unit: '文言短文閱讀',
      visualHtml: `<div class="reading-card"><div class="reading-badge">📜 迷你文言文</div><p>「學而不思則罔，思而不學則殆。」——《論語》<br/><small style="color:#7b6b85">（註釋：罔＝迷惑無所得；殆＝危殆不安、陷入困境）</small></p></div>`,
      prompt: '孔子這句名言強調最理想的學習態度應該是什麼？',
      options: ['「學習知識」與「獨立思考」兩者並重、缺一不可', '只要死背課本就好，不需要花時間思考', '只要每天空想就好，完全不用讀書學習', '思考會讓人感到危險，所以不要想太多'],
      answerIndex: 0,
      explanation: '只讀不思考會迷惘，只空想不學習會陷入困境，所以「學思並重」最重要！'
    }
  ];

  // ========================================================================
  // 2. 自然／生活擬真月考題：實驗數據表判讀、變因判斷、器材安全操作
  // ========================================================================
  const SCIENCE_REALISTIC = [
    {
      id: 'ex_sci_exp_1', grade: 3, subject: 'science', unit: '實驗表格判讀',
      visualHtml: `<div class="reading-card"><div class="reading-badge">🧪 砂糖溶解速度實驗紀錄表（水量皆 100 毫升、糖皆 10 克）</div><table class="mini-table"><thead><tr><th>組別</th><th>水溫</th><th>是否攪拌</th><th>完全溶解時間</th></tr></thead><tbody><tr><td>甲組</td><td>20℃ 冷水</td><td>不攪拌</td><td>120 秒</td></tr><tr><td>乙組</td><td>20℃ 冷水</td><td>持續攪拌</td><td>45 秒</td></tr><tr><td>丙組</td><td>60℃ 溫熱水</td><td>持續攪拌</td><td>18 秒</td></tr></tbody></table></div>`,
      prompt: '如果想研究「水溫高低是否影響溶解速度」，應該比較哪兩組實驗數據？',
      options: ['乙組和丙組（只有水溫不同，其他條件相同）', '甲組和丙組（水溫與攪拌都不同）', '甲組和乙組（水溫完全一樣）', '三組都無法比較'],
      answerIndex: 0,
      explanation: '公平實驗一次只能改變「一個條件（操縱變因）」！乙組和丙組都有攪拌，只有水溫不同，最公平！'
    },
    {
      id: 'ex_sci_exp_2', grade: 4, subject: 'science', unit: '實驗安全操作',
      visualHtml: `<div class="reading-card"><div class="reading-badge">🔬 實驗室安全大考驗</div><p>自然課做加熱實驗時，老師示範了四種「熄滅酒精燈」的方法，只有一種是安全正確的！</p></div>`,
      prompt: '使用完酒精燈後，下列哪一種熄滅方法才是正確且安全的？',
      options: ['用酒精燈專用的「燈罩」從側面斜蓋熄滅', '用嘴巴用力把火焰吹熄', '拿另一盞酒精燈互碰熄滅', '直接倒冷水進去澆熄'],
      answerIndex: 0,
      explanation: '絕對不能用嘴吹（容易回火引爆瓶內酒精）或澆水，必須用「燈罩蓋熄」隔絕氧氣！'
    },
    {
      id: 'ex_sci_exp_3', grade: 4, subject: 'science', unit: '電路圖判讀',
      visualHtml: `<svg viewBox="0 0 280 115" width="265" height="108" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="8" width="260" height="98" rx="14" fill="#fffaf2" stroke="#ffd8a8" stroke-width="2"/><rect x="36" y="42" width="44" height="24" rx="4" fill="#ffd24c" stroke="#5a4254" stroke-width="2.5"/><rect x="80" y="48" width="6" height="12" fill="#5a4254"/><text x="58" y="59" text-anchor="middle" font-size="11" font-weight="900" fill="#5a4254">- 電池 +</text><circle cx="195" cy="40" r="14" fill="#fff3b0" stroke="#5a4254" stroke-width="2.5"/><text x="195" y="44" text-anchor="middle" font-size="11" font-weight="900">燈1</text><circle cx="195" cy="80" r="14" fill="#fff3b0" stroke="#5a4254" stroke-width="2.5"/><text x="195" y="84" text-anchor="middle" font-size="11" font-weight="900">燈2</text><path d="M86 54 H135 V40 H181 M135 54 V80 H181 M209 40 H240 V96 H22 V54 H36 M209 80 H240" fill="none" stroke="#429ef5" stroke-width="3"/></svg>`,
      prompt: '觀察下方的電路連接方式（燈1與燈2各自有獨立分支），這屬於「燈泡並聯」。如果燈1突然燒壞了，燈2會怎樣？',
      options: ['燈2依然會繼續發亮', '燈2也會馬上熄滅', '電池會瞬間消失', '燈2會變成紫色'],
      answerIndex: 0,
      explanation: '「燈泡並聯」各有各的電流通路，其中一顆壞掉不影響另一顆，家裡的電燈就是採用並聯喔！'
    },
    {
      id: 'ex_sci_exp_4', grade: 5, subject: 'science', unit: '實驗數據與變因',
      visualHtml: `<div class="reading-card"><div class="reading-badge">🧪 植物生長與陽光實驗紀錄（同種綠豆、同水量、同土壤）</div><table class="mini-table"><thead><tr><th>花盆</th><th>擺放位置</th><th>7 天後葉片顏色</th><th>莖的高度</th></tr></thead><tbody><tr><td>A 盆</td><td>陽台陽光充足處</td><td>翠綠色、粗壯</td><td>12 公分</td></tr><tr><td>B 盆</td><td>全黑紙箱內</td><td>淡黃色、細長柔弱</td><td>18 公分</td></tr></tbody></table></div>`,
      prompt: '在這個實驗中，唯一刻意改變的條件「是否照到陽光」，在科學探究中稱為什麼變因？',
      options: ['操縱變因', '控制變因', '應變變因', '無關變因'],
      answerIndex: 0,
      explanation: '口訣：「刻意改變的＝操縱變因；保持不變的＝控制變因；觀察量測結果＝應變變因」！'
    },
    {
      id: 'ex_sci_exp_5', grade: 5, subject: 'science', unit: '量筒判讀操作',
      visualHtml: `<div class="reading-card"><div class="reading-badge">📏 測量液體體積操作題</div><p>小宇用量筒測量 50 毫升的水時，眼睛從「高處往下斜看」水面刻度，結果實際倒出來的水量會不準確。</p></div>`,
      prompt: '讀取量筒內液體體積刻度時，正確的觀察方式應該是什麼？',
      options: ['將量筒放在水平桌面，眼睛視線與水面「凹液面最低處」保持水平', '把量筒舉高過頭由下往上斜看', '一邊搖晃量筒一邊看', '從正上方垂直往下看'],
      answerIndex: 0,
      explanation: '量筒放在平桌上，視線平視「凹液面最低點」讀出來的刻度才是最精準的！'
    },
    {
      id: 'ex_sci_exp_6', grade: 6, subject: 'science', unit: '電磁鐵數據判讀',
      visualHtml: `<div class="reading-card"><div class="reading-badge">⚡ 電磁鐵磁力實驗數據表（同樣使用 1 顆新電池與同一根鐵棒）</div><table class="mini-table"><thead><tr><th>線圈纏繞圈數</th><th>第 1 次吸起迴紋針</th><th>第 2 次吸起迴紋針</th><th>平均值</th></tr></thead><tbody><tr><td>30 圈</td><td>4 根</td><td>6 根</td><td>5 根</td></tr><tr><td>60 圈</td><td>11 根</td><td>13 根</td><td>12 根</td></tr><tr><td>90 圈</td><td>18 根</td><td>20 根</td><td>19 根</td></tr></tbody></table></div>`,
      prompt: '分析這份實驗數據表，最能得出哪一項正確的科學結論？',
      options: ['在電池數相同時，線圈纏繞圈數越多，電磁鐵磁力越強', '線圈圈數越多，磁力反而越弱', '電磁鐵的磁力跟線圈圈數毫無關係', '只要繞到 30 圈就不會有磁力'],
      answerIndex: 0,
      explanation: '從表格明顯看出 30圈(5根) → 60圈(12根) → 90圈(19根)，圈數增加讓磁力顯著增強！'
    },
    {
      id: 'ex_sci_exp_7', grade: 6, subject: 'science', unit: '斜面省力數據表',
      visualHtml: `<div class="reading-card"><div class="reading-badge">📐 斜面實驗紀錄（拉起同一個 600 公克重物到高度 20 公分）</div><table class="mini-table"><thead><tr><th>斜面木板長度</th><th>坡度</th><th>彈簧秤讀數（施力）</th></tr></thead><tbody><tr><td>40 公分</td><td>較陡</td><td>320 克重</td></tr><tr><td>80 公分</td><td>較緩</td><td>170 克重</td></tr><tr><td>直接垂直拉起</td><td>90 度</td><td>600 克重</td></tr></tbody></table></div>`,
      prompt: '根據表格數據，如果想最「省力」把重物搬上同高度的平台，應該選擇哪一種方式？',
      options: ['使用 80 公分較平緩的長斜面（只需 170 克重）', '直接垂直拉起最省力', '使用 40 公分較陡的斜面最省力', '三種方式花費的力氣完全一樣'],
      answerIndex: 0,
      explanation: '斜面越長、坡度越平緩，拉動物體所需的力氣就越小（最省力），像無障礙坡道就是這個原理！'
    }
  ];

  // ========================================================================
  // 3. 社會擬真月考題：動態社區地圖方位判讀 + 公民生活情境思辨
  // ========================================================================
  const MAP_SVG = `
    <svg viewBox="0 0 320 190" width="300" height="178" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="4" width="312" height="182" rx="16" fill="#f4fbf7" stroke="#b2efd8" stroke-width="3"/>
      <!-- 十字道路 -->
      <rect x="132" y="14" width="24" height="162" fill="#e8e2ec"/>
      <rect x="18" y="83" width="250" height="24" fill="#e8e2ec"/>
      <!-- 方位指北針 -->
      <g transform="translate(286, 42)">
        <circle cx="0" cy="0" r="20" fill="#fff" stroke="#ff9cc8" stroke-width="2.5"/>
        <polygon points="0,-14 5,2 0,-2 -5,2" fill="#ff4f79"/>
        <text x="0" y="-16" text-anchor="middle" font-size="10" font-weight="900" fill="#d93b5c">北</text>
        <text x="0" y="16" text-anchor="middle" font-size="9" font-weight="700" fill="#5a4254">南</text>
        <text x="-14" y="3" text-anchor="middle" font-size="9" font-weight="700" fill="#5a4254">西</text>
        <text x="14" y="3" text-anchor="middle" font-size="9" font-weight="700" fill="#5a4254">東</text>
      </g>
      <!-- 地標 5 格 -->
      <rect x="26" y="18" width="96" height="54" rx="10" fill="#ffe6f2" stroke="#ff9cc8" stroke-width="2"/>
      <text x="74" y="42" text-anchor="middle" font-size="18">📚</text>
      <text x="74" y="61" text-anchor="middle" font-size="12" font-weight="900" fill="#5a4254">圖書館</text>

      <rect x="166" y="18" width="92" height="54" rx="10" fill="#dff9ef" stroke="#5fd1a6" stroke-width="2"/>
      <text x="212" y="42" text-anchor="middle" font-size="18">🌳</text>
      <text x="212" y="61" text-anchor="middle" font-size="12" font-weight="900" fill="#5a4254">幸福公園</text>

      <rect x="108" y="72" width="72" height="46" rx="10" fill="#fff3c4" stroke="#f5b922" stroke-width="2.5"/>
      <text x="144" y="93" text-anchor="middle" font-size="16">🏫</text>
      <text x="144" y="110" text-anchor="middle" font-size="11" font-weight="900" fill="#5a4254">星願國小</text>

      <rect x="26" y="122" width="96" height="52" rx="10" fill="#e2f4ff" stroke="#7bc6ff" stroke-width="2"/>
      <text x="74" y="145" text-anchor="middle" font-size="18">📮</text>
      <text x="74" y="164" text-anchor="middle" font-size="12" font-weight="900" fill="#5a4254">社區郵局</text>

      <rect x="166" y="122" width="92" height="52" rx="10" fill="#ffeedf" stroke="#ffa66b" stroke-width="2"/>
      <text x="212" y="145" text-anchor="middle" font-size="18">🏪</text>
      <text x="212" y="164" text-anchor="middle" font-size="12" font-weight="900" fill="#5a4254">便利商店</text>
    </svg>
  `;

  const SOCIAL_REALISTIC = [
    {
      id: 'ex_soc_map_1', grade: 3, subject: 'social', unit: '地圖方位判讀',
      visualSvg: MAP_SVG,
      prompt: '看著這張社區地圖（含指北針），如果從中央的「星願國小」出發，往「東北方」走會到達哪裡？',
      options: ['幸福公園', '圖書館', '社區郵局', '便利商店'],
      answerIndex: 0,
      explanation: '上方是北、右方是東，所以右上方就是「東北方」，對應的是「幸福公園」喔！'
    },
    {
      id: 'ex_soc_map_2', grade: 3, subject: 'social', unit: '地圖方位判讀',
      visualSvg: MAP_SVG,
      prompt: '根據社區地圖，請問「社區郵局」位在「圖書館」的哪一個方向？',
      options: ['正南方', '正北方', '正東方', '正西方'],
      answerIndex: 0,
      explanation: '社區郵局在圖書館的正下方，依指北針「上北下南」，所以是正南方！'
    },
    {
      id: 'ex_soc_map_3', grade: 4, subject: 'social', unit: '地圖方位判讀',
      visualSvg: MAP_SVG,
      prompt: '放學後小星想從「星願國小」走到「圖書館」借書，她應該往哪個方位前進？',
      options: ['西北方', '東南方', '東北方', '西南方'],
      answerIndex: 0,
      explanation: '圖書館在星願國小的左上方（西＋北），所以要往「西北方」走！'
    },
    {
      id: 'ex_soc_case_1', grade: 4, subject: 'social', unit: '社區公民情境',
      visualHtml: `<div class="reading-card"><div class="reading-badge">🏘️ 社區生活情境題</div><p>陽光社區的王伯伯常在半夜 12 點大聲唱卡拉 OK，吵得樓上小朋友無法睡覺；住戶們開會討論該怎麼和平解決。</p></div>`,
      prompt: '面對這起社區生活困擾，下列哪一種解決方式最符合「現代公民素養」？',
      options: ['透過社區管委會溝通並制定晚上 10 點後降低音量的社區公約', '半夜也開更大聲的喇叭互相干擾報復', '在電梯裡貼匿名紙條謾罵王伯伯', '把王伯伯家的門鎖塗上膠水'],
      answerIndex: 0,
      explanation: '理性溝通、透過社區組織協調並建立大家共同遵守的「社區公約」，才是最文明的做法！'
    },
    {
      id: 'ex_soc_case_2', grade: 5, subject: 'social', unit: '台灣歷史情境',
      visualHtml: `<div class="reading-card"><div class="reading-badge">📜 歷史時空探索</div><p>老師帶同學參觀台南的安平古堡、嘉義的烏山頭水庫與台北的北門鐵道部，認識不同時期留在台灣的建設足跡。</p></div>`,
      prompt: '請依歷史發生時間「由早到晚」排列這三個時期的台灣建設：',
      options: ['荷蘭安平古堡 → 清領劉銘傳鐵路 → 日治烏山頭水庫', '日治烏山頭水庫 → 荷蘭安平古堡 → 清領鐵路', '清領鐵路 → 荷蘭安平古堡 → 日治水庫', '三個都是在民國時期同時興建的'],
      answerIndex: 0,
      explanation: '台灣歷史先後順序：17世紀荷蘭時期 → 19世紀末清領時期 → 20世紀前半日治時期！'
    },
    {
      id: 'ex_soc_case_3', grade: 6, subject: 'social', unit: '消費者保護情境',
      visualHtml: `<div class="reading-card"><div class="reading-badge">🛒 消費權益素養題</div><p>小琳在網路購物平台買了一組全新樂高積木，收到貨當天打開檢查，發現零件缺了兩大包，賣家卻推託說「特價品概不退換」。</p></div>`,
      prompt: '依據台灣《消費者保護法》，小琳的網路購物權益與正確申訴做法是？',
      options: ['網購原則上享有「七日猶豫期（鑑賞期）」與瑕疵退換權，可保留證據並撥打 1950 消保專線求助', '特價品完全沒有任何退換權利，只能自認倒楣', '上網散布賣家的家庭住址公審報復', '把東西丟掉再多買一盒'],
      answerIndex: 0,
      explanation: '商品有瑕疵或網購七日猶豫期內，消費者依法享有退換權益，遇到消費糾紛可打「1950」全國消費者服務專線！'
    },
    {
      id: 'ex_soc_case_4', grade: 6, subject: 'social', unit: '經濟選擇素養',
      visualHtml: `<div class="reading-card"><div class="reading-badge">💰 小小理財家情境</div><p>阿寶存了 300 元零用錢，他最想要的清單順序是：① 買科學漫畫書（300元）② 買羽球拍（300元）③ 買貼紙包（300元）。最後阿寶決定買「科學漫畫書」。</p></div>`,
      prompt: '請問阿寶買下科學漫畫書的「機會成本」是哪一項？',
      options: ['放棄的「羽球拍」（次高價值的選項）', '同時放棄的羽球拍和貼紙包兩者相加', '已經買到手的科學漫畫書', '完全沒有任何機會成本'],
      answerIndex: 0,
      explanation: '「機會成本」只計算被放棄選項中「價值最高的那一個（次佳選擇）」，也就是羽球拍喔！'
    }
  ];

  // ========================================================================
  // 4. 英語擬真月考題：🎧 真實英語聽力測驗 + 文法句型填空 + 短對話閱讀
  // ========================================================================
  const EN_LISTENING_WORDS = {
    1: [
      { word: 'apple', zh: '蘋果 🍎' }, { word: 'rabbit', zh: '兔子 🐰' }, { word: 'blue', zh: '藍色 💙' },
      { word: 'banana', zh: '香蕉 🍌' }, { word: 'pink', zh: '粉紅色 🩷' }, { word: 'cat', zh: '小貓 🐱' }
    ],
    2: [
      { word: 'pencil', zh: '鉛筆 ✏️' }, { word: 'strawberry', zh: '草莓 🍓' }, { word: 'eraser', zh: '橡皮擦' },
      { word: 'twelve', zh: '數字 12' }, { word: 'panda', zh: '熊貓 🐼' }, { word: 'watermelon', zh: '西瓜 🍉' }
    ],
    3: [
      { word: 'sunny', zh: '晴朗的 ☀️' }, { word: 'grandmother', zh: '奶奶／外婆' }, { word: 'hungry', zh: '肚子餓的 😋' },
      { word: 'swim', zh: '游泳 🏊' }, { word: 'rainy', zh: '下雨的 🌧️' }, { word: 'happy', zh: '開心的 😊' }
    ],
    4: [
      { word: 'Wednesday', zh: '星期三' }, { word: 'spring', zh: '春天 🌸' }, { word: 'noodles', zh: '麵條 🍜' },
      { word: 'ice cream', zh: '冰淇淋 🍨' }, { word: 'jacket', zh: '外套 🧥' }, { word: 'Sunday', zh: '星期日' }
    ],
    5: [
      { word: 'hospital', zh: '醫院 🏥' }, { word: 'library', zh: '圖書館 📚' }, { word: 'supermarket', zh: '超級市場 🛒' },
      { word: 'always', zh: '總是 (100%)' }, { word: 'breakfast', zh: '早餐' }, { word: 'firefighter', zh: '消防員 🚒' }
    ],
    6: [
      { word: 'passport', zh: '護照 🛂' }, { word: 'airport', zh: '機場 ✈️' }, { word: 'suitcase', zh: '行李箱 🧳' },
      { word: 'museum', zh: '博物館 🏛️' }, { word: 'island', zh: '島嶼 🏝️' }, { word: 'camera', zh: '相機 📷' }
    ]
  };

  // 聽問句選答句（國小英語月考最經典聽力大題！）
  const EN_LISTENING_QA = [
    { g: 2, speak: 'Good morning! How are you?', ans: "I'm fine, thank you!", wrongs: ['It is a pencil.', 'I am nine.', 'Good night!'], exp: '聽到 How are you?（你好嗎？），標準回答是 I\'m fine, thank you!' },
    { g: 2, speak: 'How old are you?', ans: 'I am eight years old.', wrongs: ['My name is Amy.', 'It is pink.', 'Yes, I do.'], exp: '聽到 How old are you?（你幾歲？），要回答年齡 I am eight years old.' },
    { g: 3, speak: 'How is the weather today?', ans: 'It is sunny and warm.', wrongs: ['It is seven o\'clock.', 'I like apples.', 'She is my sister.'], exp: '聽到 weather（天氣），要回答天氣狀況 It is sunny and warm.' },
    { g: 3, speak: 'Can you swim?', ans: 'Yes, I can.', wrongs: ['Yes, I am.', 'No, it isn\'t.', 'It is a cat.'], exp: '用 Can 開頭問，回答也要用 can 回應：Yes, I can. / No, I can\'t.' },
    { g: 4, speak: 'What day is today?', ans: 'It is Wednesday.', wrongs: ['It is three thirty.', 'It is rainy.', 'I want noodles.'], exp: 'What day is today? 是問「今天星期幾？」，回答 It is Wednesday.' },
    { g: 4, speak: 'What time is it?', ans: 'It is seven thirty.', wrongs: ['It is Sunday.', 'It is spring.', 'I like pizza.'], exp: 'What time is it? 是問「現在幾點？」，回答 It is seven thirty.' },
    { g: 5, speak: 'Where is the library?', ans: 'It is next to the park.', wrongs: ['He is a doctor.', 'At seven o\'clock.', 'She is reading.'], exp: '聽到 Where（在哪裡），要回答地點 It is next to the park.' },
    { g: 5, speak: 'What are you doing now?', ans: 'I am doing my homework.', wrongs: ['I went to the zoo.', 'It is Monday.', 'Yes, I do.'], exp: '問 What are you doing?（正在做什麼？），用現在進行式回答 I am doing my homework.' },
    { g: 6, speak: 'Where did you go yesterday?', ans: 'I went to the museum.', wrongs: ['I will go tomorrow.', 'I am eating cake.', 'It is bigger than a cat.'], exp: '聽到 did 與 yesterday（昨天），要用過去式回答 I went to the museum.' },
    { g: 6, speak: 'How did you go to Taipei?', ans: 'I went there by HSR.', wrongs: ['I ate noodles.', 'Because it is fun.', 'Next summer.'], exp: '聽到 How did you go（怎麼去的？），要回答交通方式 by HSR（搭高鐵）！' }
  ];

  // 英語文法填空與短對話閱讀（108 課綱月考必考）
  const EN_GRAMMAR_DIALOG = [
    { id: 'ex_en_g1', grade: 1, subject: 'english', unit: 'a / an 冠詞', prompt: '「It is ______ apple.」（這是一顆蘋果），母音開頭的 apple 前面要填？', options: ['an', 'a', 'is', 'am'], answerIndex: 0, explanation: '單字開頭發音是母音（a, e, i, o, u）時，前面要用「an」（an apple）！' },
    { id: 'ex_en_g2', grade: 2, subject: 'english', unit: 'be動詞填空', prompt: '「I ______ a student. You ______ my friend.」空格依序應填入？', options: ['am、are', 'is、am', 'are、is', 'is、are'], answerIndex: 0, explanation: '口訣：「I 配 am，You 配 are，He/She/It 配 is」！' },
    { id: 'ex_en_g3', grade: 3, subject: 'english', unit: '短對話閱讀', visualHtml: `<div class="reading-card"><div class="reading-badge">💬 English Dialogue</div><p><b>Amy:</b> Look! Is that your pet?<br/><b>Ben:</b> Yes! It has two long ears and it loves carrots.</p></div>`, prompt: '根據這段英文對話，請問 Ben 養的寵物是什麼？', options: ['一隻兔子 (A rabbit)', '一隻小魚 (A fish)', '一隻烏龜 (A turtle)', '一隻小鳥 (A bird)'], answerIndex: 0, explanation: '對話線索：two long ears（兩隻長耳朵）＋ loves carrots（愛吃紅蘿蔔）＝ 兔子！' },
    { id: 'ex_en_g4', grade: 4, subject: 'english', unit: '句型文法', prompt: '「______ you like ice cream? — Yes, I do.」空格應填入哪個助動詞？', options: ['Do', 'Are', 'Is', 'Does'], answerIndex: 0, explanation: '主詞是 you 且後面有一般動詞 like，疑問句開頭要用 Do！' },
    { id: 'ex_en_g5', grade: 4, subject: 'english', unit: '短對話閱讀', visualHtml: `<div class="reading-card"><div class="reading-badge">💬 English Dialogue</div><p><b>Mom:</b> Put on your jacket, Tom. It's cold and windy today.<br/><b>Tom:</b> OK, Mom! Where is my blue jacket?</p></div>`, prompt: '根據對話，請問今天的天氣怎麼樣？', options: ['又冷又刮風 (cold and windy)', '炎熱出太陽 (hot and sunny)', '溫暖晴朗 (warm and sunny)', '下大雷雨 (rainy)'], answerIndex: 0, explanation: '媽媽說了 "It\'s cold and windy today."（今天又冷又有風），所以提醒穿外套！' },
    { id: 'ex_en_g6', grade: 5, subject: 'english', unit: '句型文法', prompt: '「What ______ he doing in the park? — He is running.」空格應填？', options: ['is', 'are', 'am', 'do'], answerIndex: 0, explanation: '現在進行式主詞是 he（第三人稱單數），be 動詞要用 is！' },
    { id: 'ex_en_g7', grade: 5, subject: 'english', unit: '短對話閱讀', visualHtml: `<div class="reading-card"><div class="reading-badge">💬 English Note</div><p>Dear Leo,<br/>I go to the library every Saturday morning. I love reading science books there. Do you want to come with me this weekend?<br/>— Mia</p></div>`, prompt: '請問 Mia 每個星期六早上都會去哪裡？', options: ['圖書館 (library)', '超級市場 (supermarket)', '醫院 (hospital)', '郵局 (post office)'], answerIndex: 0, explanation: '信中寫著 "I go to the library every Saturday morning."（每週六早上都去圖書館）！' },
    { id: 'ex_en_g8', grade: 6, subject: 'english', unit: '過去式疑問句', prompt: '「Did you ______ your homework last night?」助動詞 Did 後面的動詞要恢復什麼形態？', options: ['finish（原形動詞）', 'finished', 'finishing', 'finishes'], answerIndex: 0, explanation: '看到助動詞 did（像照妖鏡一樣！），後面的主要動詞一定要變回「原形動詞 finish」！' },
    { id: 'ex_en_g9', grade: 6, subject: 'english', unit: '短文閱讀理解', visualHtml: `<div class="reading-card"><div class="reading-badge">💬 Travel Diary</div><p>Last Sunday, my family took the HSR to Tainan. We visited Anping Fort and ate delicious beef soup. We had a wonderful trip!</p></div>`, prompt: '根據這篇英文旅遊日記，作者一家人是搭什麼交通工具去台南的？', options: ['台灣高鐵 (HSR)', '飛機 (airplane)', '腳踏車 (bike)', '郵輪 (ship)'], answerIndex: 0, explanation: '第一句寫著 "took the HSR to Tainan"（搭高鐵去台南）！' }
  ];

  function buildEnglishListeningPool(grade) {
    const g = Number(grade) || 3;
    const out = [];
    const wordList = EN_LISTENING_WORDS[g] || EN_LISTENING_WORDS[3];
    const allZh = wordList.map((w) => w.zh);

    // 聽英語單字選中文
    wordList.forEach((item) => {
      const wrongs = shuffle(allZh.filter((z) => z !== item.zh)).slice(0, 3);
      out.push({
        id: `ex_en_lisw_${g}_${item.word}`,
        grade: g,
        subject: 'english',
        unit: '🎧 英語聽力測驗',
        audioPrompt: { text: item.word, lang: 'en-US' },
        prompt: '🎧 聽力測驗：請仔細聽英文發音，選出你聽到的單字意思！',
        options: [item.zh, ...wrongs],
        answerIndex: 0,
        explanation: `剛才唸的英文單字是「${item.word}」，中文意思是「${item.zh}」！`
      });
    });

    // 聽英文問句選回應（2~6 年級）
    EN_LISTENING_QA.filter((q) => Math.abs(q.g - g) <= 1).forEach((q, idx) => {
      out.push({
        id: `ex_en_lisqa_${g}_${idx}`,
        grade: g,
        subject: 'english',
        unit: '🎧 聽問句選答句',
        audioPrompt: { text: q.speak, lang: 'en-US' },
        prompt: '🎧 聽力測驗：聽完這句英文問句後，哪一個回應最正確？',
        options: [q.ans, ...q.wrongs],
        answerIndex: 0,
        explanation: `問句是：「${q.speak}」→ ${q.exp}`
      });
    });

    return out;
  }

  function getRealisticPool(grade, subject) {
    const g = Number(grade) || 3;
    if (subject === 'chinese') {
      return shuffle(CHINESE_REALISTIC.filter((q) => q.grade === g || Math.abs(q.grade - g) <= 1));
    }
    if (subject === 'science') {
      return shuffle(SCIENCE_REALISTIC.filter((q) => q.grade === g || Math.abs(q.grade - g) <= 1));
    }
    if (subject === 'social') {
      return shuffle(SOCIAL_REALISTIC.filter((q) => q.grade === g || Math.abs(q.grade - g) <= 1));
    }
    if (subject === 'english') {
      const listening = buildEnglishListeningPool(g);
      const grammar = EN_GRAMMAR_DIALOG.filter((q) => q.grade === g || Math.abs(q.grade - g) <= 1);
      return shuffle([...listening, ...grammar]);
    }
    return [];
  }

  global.RealisticExamBank = {
    getRealisticPool
  };
})(window);
