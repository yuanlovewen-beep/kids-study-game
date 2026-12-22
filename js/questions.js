/* ==========================================================================
   台灣 108 課綱 國小 1~6 年級分齡科目、擴充版精選題庫（150+ 題）、
   18 組連連看配對題組與每日 1.5 倍星星幸運科
   ========================================================================== */
(function (global) {
  const SUBJECTS_META = {
    chinese: { id: 'chinese', name: '國語', icon: '📖', color: '#ffe4f0', border: '#ffb3d7', topics: { 1: ['注音拼音', '量詞', '相反詞', '禮貌詞'], 2: ['部首認字', '疊字詞', '標點符號', '詞語'], 3: ['成語認識', '修辭技巧', '近義詞', '字音字形'], 4: ['成語活用', '句型修辭', '關聯詞', '字詞辨析'], 5: ['進階成語', '古典詩詞', '修辭排比', '閱讀理解'], 6: ['修辭辨析', '文言常識', '題辭典故', '字詞精熟'] } },
    math: { id: 'math', name: '數學', icon: '🔢', color: '#e2f4ff', border: '#9fd4ff', topics: { 1: ['20以內加減', '認識時鐘', '形狀圖形'], 2: ['九九乘法', '二位數加減', '幾點幾分'], 3: ['基礎分數', '乘除應用', '長度重量'], 4: ['四則運算', '面積周長', '小數加減'], 5: ['三角形面積', '因數倍數', '小數乘法'], 6: ['圓周與面積', '速率問題', '比與比值'] } },
    life: { id: 'life', name: '生活', icon: '🌻', color: '#fff5d1', border: '#ffd573', topics: { 1: ['認識植物', '安全禮貌', '四季變化', '健康衛生'], 2: ['磁鐵遊戲', '社區探索', '環保分類', '光與影子'] } },
    science: { id: 'science', name: '自然', icon: '🔬', color: '#dff9ef', border: '#8ce6c6', topics: { 3: ['植物構造', '磁鐵磁力', '水的三態', '溶解空氣'], 4: ['月亮變化', '電路燈泡', '光與彩虹', '毛細現象'], 5: ['太陽四季', '力與運動', '聲音傳播', '酸鹼分類'], 6: ['天氣颱風', '電磁鐵', '簡單機械', '食物保存'] } },
    social: { id: 'social', name: '社會', icon: '🗺️', color: '#ffeedf', border: '#ffc499', topics: { 3: ['家鄉環境', '社區生活', '傳統節慶', '地圖方位'], 4: ['家鄉產業', '交通演變', '地形文化', '古蹟保存'], 5: ['台灣地理', '台灣歷史', '海洋文化', '原住民族'], 6: ['公民法治', '經濟理財', '國際組織', '媒體識讀'] } },
    english: { id: 'english', name: '英語', icon: '🔤', color: '#f1e8ff', border: '#cfb8ff', topics: { 1: ['可愛動物', '彩虹顏色', '打招呼', '水果'], 2: ['水果單字', '數字1-20', '文具', '身體部位'], 3: ['家人稱謂', '天氣心情', '常見動詞', '教室用語'], 4: ['食物飲料', '星期季節', '日常句型', '衣著'], 5: ['職業場所', '疑問詞', '現在進行式', '時間'], 6: ['旅遊國家', '過去式', '比較級', '情境對話'] } }
  };

  function getSubjectsForGrade(grade) {
    const g = Number(grade) || 3;
    if (g <= 2) {
      return [SUBJECTS_META.chinese, SUBJECTS_META.math, SUBJECTS_META.life, SUBJECTS_META.english];
    }
    return [SUBJECTS_META.chinese, SUBJECTS_META.math, SUBJECTS_META.science, SUBJECTS_META.social, SUBJECTS_META.english];
  }

  // 依據今天日期決定「今日 1.5 倍星星幸運科」，每天輪換避免孩子偏科
  function getDailyLuckySubject(grade, dateStr) {
    const subs = getSubjectsForGrade(grade);
    const seedStr = dateStr || new Date().toISOString().slice(0, 10);
    let hash = 0;
    for (let i = 0; i < seedStr.length; i++) {
      hash = (hash * 31 + seedStr.charCodeAt(i)) % 997;
    }
    return subs[hash % subs.length].id;
  }

  // 內建 1~6 年級擴充精選題庫（150+ 題，涵蓋選擇題與是非題）
  const BUILTIN_QUESTIONS = [
    // ==================== 一年級 ====================
    { id: 'c1_1', grade: 1, subject: 'chinese', unit: '量詞練習', prompt: '「一（　）可愛的小兔子」，括號裡應該填哪個字？', options: ['隻', '本', '張', '台'], answerIndex: 0, explanation: '形容小動物通常使用量詞「隻」，例如一隻兔子、一隻小貓！' },
    { id: 'c1_2', grade: 1, subject: 'chinese', unit: '相反詞', prompt: '「大」的相反詞是什麼？', options: ['小', '高', '長', '多'], answerIndex: 0, explanation: '大和「小」是一對相反詞喔！' },
    { id: 'c1_3', grade: 1, subject: 'chinese', unit: '部首認字', prompt: '「河、海、洗」這三個字都有哪一個部首？', options: ['水部（氵）', '木部', '火部', '口部'], answerIndex: 0, explanation: '三點水「氵」代表跟水有關，河、海、洗都和水有關喔！' },
    { id: 'c1_4', grade: 1, subject: 'chinese', unit: '標點符號', prompt: '問問題的時候，句子的最後要加上哪個標點符號？', options: ['問號（？）', '句號（。）', '頓號（、）', '逗號（，）'], answerIndex: 0, explanation: '有疑問的時候，句尾要加上問號「？」，例如「你今天開心嗎？」。' },
    { id: 'c1_5', grade: 1, subject: 'chinese', unit: '是非挑戰', prompt: '是非題：「早安」是早上遇見老師和同學時有禮貌的問候語。', options: ['⭕ 正確', '❌ 錯誤'], answerIndex: 0, explanation: '答對了！早上見面說「早安」是最有禮貌的招呼喔！' },
    { id: 'c1_6', grade: 1, subject: 'chinese', unit: '量詞練習', prompt: '「一（　）故事書」，括號裡最適合填入哪個量詞？', options: ['本', '條', '隻', '朵'], answerIndex: 0, explanation: '書本、繪本和筆記本都使用量詞「本」喔！' },
    { id: 'c1_7', grade: 1, subject: 'chinese', unit: '相反詞', prompt: '「高」的相反詞是哪一個字？', options: ['矮', '胖', '快', '新'], answerIndex: 0, explanation: '高與「矮」相反，快與慢相反，新與舊相反！' },
    { id: 'c1_8', grade: 1, subject: 'chinese', unit: '部首認字', prompt: '「樹、林、森」這三個字都和樹木有關，它們的部首是？', options: ['木部', '草部', '山部', '石部'], answerIndex: 0, explanation: '「木」代表樹，兩棵木變成林，三棵木就變成森林的森！' },
    { id: 'c1_9', grade: 1, subject: 'chinese', unit: '量詞練習', prompt: '「天空飄著一（　）白雲」，括號裡填什麼最好？', options: ['朵', '枝', '把', '粒'], answerIndex: 0, explanation: '花和雲朵都常用「一朵」來形容，非常優美！' },

    { id: 'l1_1', grade: 1, subject: 'life', unit: '交通安全', prompt: '過馬路的時候，行人號誌亮什麼顏色才可以走斑馬線？', options: ['小綠人（綠燈）', '小紅人（紅燈）', '黃燈閃爍', '沒亮燈'], answerIndex: 0, explanation: '要等小綠人亮起，並且左右看沒有來車再過馬路喔！' },
    { id: 'l1_2', grade: 1, subject: 'life', unit: '認識植物', prompt: '植物生長最需要陽光、空氣，還有什麼？', options: ['水', '汽水', '糖果', '冰塊'], answerIndex: 0, explanation: '陽光、空氣和水是植物長大的三大好朋友！' },
    { id: 'l1_3', grade: 1, subject: 'life', unit: '健康習慣', prompt: '吃完飯和上完廁所後，應該要怎麼做才能保護健康？', options: ['用肥皂洗手', '直接摸臉', '擦在衣服上', '不用洗'], answerIndex: 0, explanation: '「濕、搓、沖、捧、擦」用肥皂正確洗手，細菌才不會跑進肚子！' },
    { id: 'l1_4', grade: 1, subject: 'life', unit: '四季觀察', prompt: '天氣最熱、容易吃到西瓜和冰棒的季節是哪一個？', options: ['夏天', '冬天', '春天', '秋天'], answerIndex: 0, explanation: '夏天太陽最大最炎熱，也是西瓜盛產的季節！' },
    { id: 'l1_5', grade: 1, subject: 'life', unit: '是非挑戰', prompt: '是非題：在圖書館裡看書要輕聲細語，不可以大聲奔跑。', options: ['⭕ 正確', '❌ 錯誤'], answerIndex: 0, explanation: '圖書館是大家安靜閱讀的地方，保持安靜是最棒的小紳士小淑女！' },
    { id: 'l1_6', grade: 1, subject: 'life', unit: '牙齒保健', prompt: '想要擁有一口健康潔白的牙齒，每天吃完飯和睡前應該？', options: ['仔細刷牙', '多吃黏牙糖果', '只喝果汁', '咬硬石頭'], answerIndex: 0, explanation: '飯後與睡前用貝氏刷牙法把牙齒刷乾淨，蛀牙蟲才不敢靠近！' },
    { id: 'l1_7', grade: 1, subject: 'life', unit: '愛護眼睛', prompt: '看書或使用平板的時候，眼睛和書本或螢幕應該保持多少距離比較好？', options: ['大約 30～40 公分並定時休息', '越近越好貼在臉上', '關燈躲在被窩裡看', '邊跑步邊看'], answerIndex: 0, explanation: '保持適當距離、光線充足，並且每 20～30 分鐘休息看遠方最護眼！' },
    { id: 'l1_8', grade: 1, subject: 'life', unit: '校園安全', prompt: '上下樓梯的時候，下列哪一種行為最安全？', options: ['靠右邊慢慢走、不推擠', '一次跳三格樓梯', '滑扶手溜下來', '邊跑邊回頭聊天'], answerIndex: 0, explanation: '在樓梯間奔跑或推擠非常容易跌倒受傷，慢慢走最安全！' },

    { id: 'e1_1', grade: 1, subject: 'english', unit: '可愛動物', prompt: '英文單字「Rabbit」是哪一種可愛動物？', options: ['兔子 🐰', '小狗 🐶', '小貓 🐱', '小熊 🐻'], answerIndex: 0, explanation: 'Rabbit 就是可愛的兔子！像我們的雲寶一樣喔！' },
    { id: 'e1_2', grade: 1, subject: 'english', unit: '彩虹顏色', prompt: '「Pink」代表哪一種顏色？', options: ['粉紅色', '藍色', '黃色', '綠色'], answerIndex: 0, explanation: 'Pink 是粉紅色，Blue 是藍色，Yellow 是黃色，Green 是綠色！' },
    { id: 'e1_3', grade: 1, subject: 'english', unit: '打招呼', prompt: '早上遇見朋友想說「早安」，英文要說什麼？', options: ['Good morning!', 'Good night!', 'Goodbye!', 'Sorry!'], answerIndex: 0, explanation: 'Good morning 是早安，Good night 是晚安喔！' },
    { id: 'e1_4', grade: 1, subject: 'english', unit: '水果單字', prompt: '紅紅脆脆的「Apple」是什麼水果？', options: ['蘋果 🍎', '香蕉 🍌', '葡萄 🍇', '橘子 🍊'], answerIndex: 0, explanation: 'Apple 就是蘋果！A is for Apple！' },
    { id: 'e1_5', grade: 1, subject: 'english', unit: '可愛動物', prompt: '喵喵叫的「小貓」，英文單字是哪一個？', options: ['cat', 'dog', 'bird', 'fish'], answerIndex: 0, explanation: 'cat 是小貓，dog 是小狗，bird 是小鳥，fish 是魚！' },
    { id: 'e1_6', grade: 1, subject: 'english', unit: '彩虹顏色', prompt: '晴朗天空的顏色「Blue」是哪一種顏色？', options: ['藍色', '紅色', '黑色', '橘色'], answerIndex: 0, explanation: 'Blue 是藍色，就像晴空雲朵壁紙一樣清爽！' },
    { id: 'e1_7', grade: 1, subject: 'english', unit: '數字認識', prompt: '英文「Five」代表數字幾？', options: ['5', '4', '6', '10'], answerIndex: 0, explanation: 'One(1), Two(2), Three(3), Four(4), Five(5)！' },
    { id: 'e1_8', grade: 1, subject: 'english', unit: '水果單字', prompt: '黃色彎彎的「Banana」是什麼水果？', options: ['香蕉 🍌', '草莓 🍓', '檸檬 🍋', '西瓜 🍉'], answerIndex: 0, explanation: 'Banana 就是香甜的香蕉喔！' },

    // ==================== 二年級 ====================
    { id: 'c2_1', grade: 2, subject: 'chinese', unit: '部首辨識', prompt: '「晴、晚、明」這些字大多和時間或太陽有關，它們的部首都是？', options: ['日部', '月部', '目部', '木部'], answerIndex: 0, explanation: '「日」代表太陽，晴、晚、明都是日部喔！' },
    { id: 'c2_2', grade: 2, subject: 'chinese', unit: '詞語搭配', prompt: '「天空飄著一朵朵（　）的白雲」，最適合填入哪個疊字詞？', options: ['軟綿綿', '硬邦邦', '黑漆漆', '酸溜溜'], answerIndex: 0, explanation: '白雲看起來鬆軟輕飄飄，最適合用「軟綿綿」來形容！' },
    { id: 'c2_3', grade: 2, subject: 'chinese', unit: '相反詞', prompt: '「整齊」的相反詞是哪一個？', options: ['凌亂', '乾淨', '美麗', '安靜'], answerIndex: 0, explanation: '東西放得井然有序叫整齊，東倒西歪則是「凌亂」。' },
    { id: 'c2_4', grade: 2, subject: 'chinese', unit: '字音字形', prompt: '「一（　）不染」形容非常乾淨，括號裡應該填哪個字？', options: ['塵', '沉', '晨', '成'], answerIndex: 0, explanation: '「一塵不染」的「塵」是灰塵的意思喔！' },
    { id: 'c2_5', grade: 2, subject: 'chinese', unit: '是非挑戰', prompt: '是非題：「春天百花齊放」是在描寫春天花朵盛開的美麗景象。', options: ['⭕ 正確', '❌ 錯誤'], answerIndex: 0, explanation: '沒錯！春天溫暖適合植物生長，許多花朵都會一起盛開。' },
    { id: 'c2_6', grade: 2, subject: 'chinese', unit: '標點符號', prompt: '當句子裡要列出好幾樣同類東西，例如「蘋果、香蕉、草莓」，中間要用什麼符號隔開？', options: ['頓號（、）', '問號（？）', '驚嘆號（！）', '冒號（：）'], answerIndex: 0, explanation: '並列詞語之間要使用「頓號（、）」隔開！' },
    { id: 'c2_7', grade: 2, subject: 'chinese', unit: '詞語運用', prompt: '「小貓咪（　）的毛摸起來好舒服」，適合填入哪個詞？', options: ['毛茸茸', '冷冰冰', '綠油油', '紅通通'], answerIndex: 0, explanation: '形容動物蓬鬆柔軟的細毛，最適合用「毛茸茸」！' },
    { id: 'c2_8', grade: 2, subject: 'chinese', unit: '部首辨識', prompt: '「吃、喝、吹、唱」都需要用到嘴巴，它們的部首都是？', options: ['口部', '手部', '足部', '心部'], answerIndex: 0, explanation: '跟嘴巴動作有關的字大多是「口部」喔！' },

    { id: 'l2_1', grade: 2, subject: 'life', unit: '磁鐵遊戲', prompt: '下列哪一種物品可以被磁鐵吸起來？', options: ['鐵製迴紋針', '塑膠尺', '木頭鉛筆', '橡皮擦'], answerIndex: 0, explanation: '磁鐵最喜歡吸含有「鐵」的物品，塑膠、木頭和橡皮擦吸不起來喔！' },
    { id: 'l2_2', grade: 2, subject: 'life', unit: '環保分類', prompt: '喝完的乾淨寶特瓶應該丟進哪裡？', options: ['資源回收桶', '一般垃圾桶', '廚餘桶', '隨手丟路邊'], answerIndex: 0, explanation: '寶特瓶清洗壓扁後要放進「資源回收桶」，才能循環再利用愛地球！' },
    { id: 'l2_3', grade: 2, subject: 'life', unit: '昆蟲觀察', prompt: '毛毛蟲長大結蛹之後，會蛻變成什麼美麗的昆蟲？', options: ['蝴蝶', '青蛙', '蝸牛', '小鳥'], answerIndex: 0, explanation: '蝴蝶會經歷「卵 → 幼蟲（毛毛蟲） → 蛹 → 成蟲（蝴蝶）」的奇妙變態喔！' },
    { id: 'l2_4', grade: 2, subject: 'life', unit: '光與影子', prompt: '當太陽在你的左邊時，你的影子會出現在哪一邊？', options: ['右邊', '左邊', '頭頂上', '不會有影子'], answerIndex: 0, explanation: '影子一定會出現在光源（太陽）的「相反方向」喔！' },
    { id: 'l2_5', grade: 2, subject: 'life', unit: '聲音觀察', prompt: '敲打大鼓的時候，為什麼會有聲音傳出來？', options: ['因為鼓面產生振動', '因為鼓面變冷了', '因為顏色變深了', '因為風吹過去'], answerIndex: 0, explanation: '物體「振動」就會發出聲音喔！用手輕摸響著的鼓面就能感覺到振動！' },
    { id: 'l2_6', grade: 2, subject: 'life', unit: '節能愛地球', prompt: '離開房間時隨手把電燈和電風扇關掉，可以幫助？', options: ['節約用電、減少碳排放', '讓燈泡變亮', '讓房間變熱', '讓電費變貴'], answerIndex: 0, explanation: '隨手關燈拔插頭是愛護地球最棒的環保小行動！' },
    { id: 'l2_7', grade: 2, subject: 'life', unit: '社區場所', prompt: '想要寄信或寄包裹給遠方的爺爺奶奶，應該去社區裡的哪裡？', options: ['郵局', '消防局', '游泳池', '動物園'], answerIndex: 0, explanation: '郵局負責寄送信件和包裹，郵差叔叔會幫忙送達喔！' },
    { id: 'l2_8', grade: 2, subject: 'life', unit: '是非挑戰', prompt: '是非題：種子只要放在完全沒有水的乾燥密封袋裡，也能立刻發芽長大。', options: ['❌ 錯誤', '⭕ 正確'], answerIndex: 0, explanation: '種子發芽需要適當的「水分」與溫度，完全沒水是無法發芽的喔！' },

    { id: 'e2_1', grade: 2, subject: 'english', unit: '數字認識', prompt: '英文「Twelve」代表數字多少？', options: ['12', '2', '20', '11'], answerIndex: 0, explanation: 'Eleven 是 11，Twelve 是 12，Twenty 是 20！' },
    { id: 'e2_2', grade: 2, subject: 'english', unit: '文具單字', prompt: '寫字必備的「鉛筆」，英文怎麼說？', options: ['pencil', 'ruler', 'eraser', 'book'], answerIndex: 0, explanation: 'pencil 是鉛筆，ruler 是尺，eraser 是橡皮擦！' },
    { id: 'e2_3', grade: 2, subject: 'english', unit: '水果單字', prompt: '「Strawberry」是哪一種香甜的水果？', options: ['草莓 🍓', '鳳梨 🍍', '西瓜 🍉', '櫻桃 🍒'], answerIndex: 0, explanation: 'Strawberry 就是可愛的草莓喔！' },
    { id: 'e2_4', grade: 2, subject: 'english', unit: '日常問候', prompt: '當別人跟你說「Thank you!」，禮貌的回答是？', options: ["You're welcome!", 'See you!', 'Excuse me!', 'Hello!'], answerIndex: 0, explanation: "You're welcome! 就是「不客氣！」的意思。" },
    { id: 'e2_5', grade: 2, subject: 'english', unit: '身體部位', prompt: '我們用來聽美妙音樂的「耳朵」，英文是？', options: ['ears', 'eyes', 'nose', 'mouth'], answerIndex: 0, explanation: 'ears 是耳朵，eyes 是眼睛，nose 是鼻子，mouth 是嘴巴！' },
    { id: 'e2_6', grade: 2, subject: 'english', unit: '文具單字', prompt: '寫錯字時用來擦掉的「橡皮擦」，英文是？', options: ['eraser', 'marker', 'bag', 'desk'], answerIndex: 0, explanation: 'eraser 就是橡皮擦！' },
    { id: 'e2_7', grade: 2, subject: 'english', unit: '數字認識', prompt: '英文「Fifteen」代表數字多少？', options: ['15', '50', '5', '14'], answerIndex: 0, explanation: 'Fifteen 是 15，Fifty 才是 50 喔！' },
    { id: 'e2_8', grade: 2, subject: 'english', unit: '句型問答', prompt: '當別人問「How old are you?」，是在問你什麼？', options: ['你今年幾歲？', '你叫什麼名字？', '你今天好嗎？', '你住在哪裡？'], answerIndex: 0, explanation: 'How old are you? 是問年齡，可以回答 I am eight years old!' },

    // ==================== 三年級 ====================
    { id: 'c3_1', grade: 3, subject: 'chinese', unit: '成語認識', prompt: '形容畫畫非常逼真，好像活起來一樣，可以用哪個成語？', options: ['栩栩如生', '畫蛇添足', '井底之蛙', '守株待兔'], answerIndex: 0, explanation: '「栩栩如生」形容藝術作品生動逼真，彷彿有生命一樣！' },
    { id: 'c3_2', grade: 3, subject: 'chinese', unit: '修辭技巧', prompt: '「微風輕輕撫摸著小草的臉龐」，這句話使用了哪一種修辭？', options: ['擬人法', '設問法', '誇飾法', '排比法'], answerIndex: 0, explanation: '把微風和小草當作人一樣會「撫摸」和有「臉龐」，就是「擬人法」！' },
    { id: 'c3_3', grade: 3, subject: 'chinese', unit: '成語應用', prompt: '比喻眼光狹小、見識短淺的人，稱為什麼？', options: ['井底之蛙', '一鳴驚人', '雪中送炭', '錦上添花'], answerIndex: 0, explanation: '住在井底的青蛙只看得到井口那麼大的天空，用來比喻見識狹隘。' },
    { id: 'c3_4', grade: 3, subject: 'chinese', unit: '是非挑戰', prompt: '是非題：「譬喻法」常會出現「好像、彷彿、如同」等喻詞。', options: ['⭕ 正確', '❌ 錯誤'], answerIndex: 0, explanation: '正確！用「好像、彷彿、宛如」把兩件不同事物拿來比擬，就是譬喻法。' },
    { id: 'c3_5', grade: 3, subject: 'chinese', unit: '成語認識', prompt: '做事多此一舉，反而把原本做好的事情弄壞了，可以用哪個成語形容？', options: ['畫蛇添足', '如魚得水', '對牛彈琴', '掩耳盜鈴'], answerIndex: 0, explanation: '畫完蛇還多畫了腳結果輸掉比賽，「畫蛇添足」比喻多此一舉！' },
    { id: 'c3_6', grade: 3, subject: 'chinese', unit: '近義詞', prompt: '下列哪一個詞語與「專心致志」的意思最接近？', options: ['聚精會神', '三心二意', '漫不經心', '東張西望'], answerIndex: 0, explanation: '「聚精會神」和「專心致志」都是形容非常專注投入！' },
    { id: 'c3_7', grade: 3, subject: 'chinese', unit: '字音字形', prompt: '「（　）而不捨」形容非常有毅力不放棄，括號應填哪個字？', options: ['鍥', '契', '切', '怯'], answerIndex: 0, explanation: '「鍥而不捨」的「鍥」是雕刻的意思，比喻堅持不懈！' },
    { id: 'c3_8', grade: 3, subject: 'chinese', unit: '成語故事', prompt: '比喻不努力耕種，只想靠運氣等待好運再次降臨的是哪個成語？', options: ['守株待兔', '愚公移山', '聞雞起舞', '破釜沉舟'], answerIndex: 0, explanation: '農夫撿到撞死在樹樁的兔子就天天守在樹旁不工作，就是「守株待兔」！' },

    { id: 's3_1', grade: 3, subject: 'science', unit: '植物構造', prompt: '植物用來吸收土壤中水分和養分的主要部位是？', options: ['根', '花', '果實', '種子'], answerIndex: 0, explanation: '植物的「根」像吸管一樣，負責抓緊土壤並吸收水分與養分！' },
    { id: 's3_2', grade: 3, subject: 'science', unit: '磁鐵特性', prompt: '把兩塊磁鐵的「N 極和 N 極」靠在一起，會發生什麼現象？', options: ['互相排斥推開', '緊緊吸在一起', '變成沒有磁力', '發光發熱'], answerIndex: 0, explanation: '磁鐵口訣：「同極相斥、異極相吸」！N 與 N 會互相推開喔！' },
    { id: 's3_3', grade: 3, subject: 'science', unit: '水的三態', prompt: '水在 0℃ 以下結成的「冰塊」，屬於水的哪一種形態？', options: ['固態', '液態', '氣態', '電漿態'], answerIndex: 0, explanation: '冰塊有固定形狀，是「固態」；水是液態；水蒸氣是氣態！' },
    { id: 's3_4', grade: 3, subject: 'science', unit: '溶解現象', prompt: '下列哪一種物質放進水中攪拌後，「最不容易」溶解？', options: ['細沙子', '食鹽', '白砂糖', '果糖'], answerIndex: 0, explanation: '食鹽和糖能均勻溶解在水裡，但沙子會沉在杯底不會溶解。' },
    { id: 's3_5', grade: 3, subject: 'science', unit: '空氣特性', prompt: '把空塑膠袋口張開揮一揮再抓緊，袋子會鼓起來，這證明了空氣具有什麼特性？', options: ['空氣佔有空間', '空氣是紫色的', '空氣比石頭重', '空氣有固定正方形'], answerIndex: 0, explanation: '雖然空氣看不見摸不著，但它確實存在並且「佔有空間」！' },
    { id: 's3_6', grade: 3, subject: 'science', unit: '天氣觀測', prompt: '氣象報告裡用來測量「氣溫」高低的儀器是？', options: ['溫度計', '雨量筒', '風向風速計', '指南針'], answerIndex: 0, explanation: '溫度計量氣溫（℃），雨量筒量雨量（毫米）！' },
    { id: 's3_7', grade: 3, subject: 'science', unit: '動物觀察', prompt: '下列哪一種動物是標準的「昆蟲」（有頭胸腹三部分與六隻腳）？', options: ['獨角仙', '蜘蛛', '蚯蚓', '蝸牛'], answerIndex: 0, explanation: '昆蟲有 6 隻腳！蜘蛛有 8 隻腳不是昆蟲喔！' },
    { id: 's3_8', grade: 3, subject: 'science', unit: '植物構造', prompt: '植物中通常負責進行光合作用、製造養分的綠色主要部位是？', options: ['葉子', '果皮', '樹皮', '種子'], answerIndex: 0, explanation: '葉子含有葉綠體，能利用陽光、水和二氧化碳幫植物製造養分！' },

    { id: 'so3_1', grade: 3, subject: 'social', unit: '傳統節慶', prompt: '農曆五月五日「端午節」的傳統習俗不包括哪一項？', options: ['吃湯圓賞花燈', '划龍舟', '吃粽子', '掛艾草與香包'], answerIndex: 0, explanation: '吃湯圓和賞花燈是「元宵節」的習俗喔！端午節是划龍舟和吃粽子。' },
    { id: 'so3_2', grade: 3, subject: 'social', unit: '社區合作', prompt: '看到社區公園有垃圾時，身為好公民應該怎麼做？', options: ['主動撿起丟進垃圾桶或分類回收', '假裝沒看到', '踢到草叢裡藏起來', '多丟一張紙'], answerIndex: 0, explanation: '維護公共環境整潔是每位社區小公民的責任喔！' },
    { id: 'so3_3', grade: 3, subject: 'social', unit: '家鄉方位', prompt: '地圖上如果沒有特別標示方向，通常「上方」代表哪個方位？', options: ['北方', '南方', '東方', '西方'], answerIndex: 0, explanation: '看地圖基本規則：上北、下南、左西、右東！' },
    { id: 'so3_4', grade: 3, subject: 'social', unit: '家庭倫理', prompt: '媽媽的弟弟，我們應該稱呼他什麼？', options: ['舅舅', '叔叔', '伯伯', '姑丈'], answerIndex: 0, explanation: '媽媽的兄弟都稱為「舅舅」，爸爸的弟弟才稱為「叔叔」喔！' },
    { id: 'so3_5', grade: 3, subject: 'social', unit: '傳統節慶', prompt: '農曆八月十五日賞月、吃月餅與柚子是哪一個傳統節日？', options: ['中秋節', '清明節', '重陽節', '除夕'], answerIndex: 0, explanation: '中秋節象徵全家團圓，大家會一起賞月、吃月餅與柚子！' },
    { id: 'so3_6', grade: 3, subject: 'social', unit: '緊急求助', prompt: '如果家裡附近發生火災或有人突然昏倒需要救護車，應該撥打哪一支緊急電話？', options: ['119', '110', '165', '113'], answerIndex: 0, explanation: '119 是火警與救護專線，110 是報案警察局，165 是反詐騙專線！' },
    { id: 'so3_7', grade: 3, subject: 'social', unit: '班級自治', prompt: '開班會決定校外教學地點時，最公平民主的方法是？', options: ['充分討論後舉手投票，少數服從多數', '聲音最大的人決定', '剪刀石頭布給一個人決定', '吵架決定'], answerIndex: 0, explanation: '民主會議精神是「理性討論、少數服從多數、多數尊重少數」！' },
    { id: 'so3_8', grade: 3, subject: 'social', unit: '消費理財', prompt: '買東西時分辨「需要（生活必需）」和「想要（額外慾望）」，下列哪項屬於「需要」？', options: ['冬天保暖的外套', '已經有十個卻又想買的重複玩具', '過量含糖飲料', '閃亮貼紙十包'], answerIndex: 0, explanation: '先滿足生活「需要」，再規劃「想要」並養成儲蓄好習慣！' },

    { id: 'e3_1', grade: 3, subject: 'english', unit: '天氣單字', prompt: '出太陽的大晴天，英文怎麼說？', options: ['sunny', 'rainy', 'windy', 'snowy'], answerIndex: 0, explanation: 'Sun 是太陽，sunny 就是晴朗的！rainy 是下雨的。' },
    { id: 'e3_2', grade: 3, subject: 'english', unit: '心情形容詞', prompt: '「I am happy!」這句話的意思是什麼？', options: ['我很開心！', '我好餓！', '我好累！', '我很生氣！'], answerIndex: 0, explanation: 'Happy 是開心，hungry 是餓，tired 是累！' },
    { id: 'e3_3', grade: 3, subject: 'english', unit: '家人稱謂', prompt: '英文「Grandmother」是指家裡的哪一位成員？', options: ['奶奶／外婆', '爺爺／外公', '姊姊', '阿姨'], answerIndex: 0, explanation: 'Grandmother 是祖母／外祖母，Grandfather 是祖父／外祖父。' },
    { id: 'e3_4', grade: 3, subject: 'english', unit: '常見動詞', prompt: '在泳池裡「游泳」，英文動詞是哪一個？', options: ['swim', 'run', 'jump', 'sleep'], answerIndex: 0, explanation: 'swim 是游泳，run 是跑，jump 是跳，sleep 是睡覺！' },
    { id: 'e3_5', grade: 3, subject: 'english', unit: '教室用語', prompt: '老師說「Open your book.」，請同學做什麼動作？', options: ['打開課本', '關上門', '起立', '坐下'], answerIndex: 0, explanation: 'Open 是打開，Close 是關上，book 是書本！' },
    { id: 'e3_6', grade: 3, subject: 'english', unit: '天氣單字', prompt: '外面下著雨，應該說「It is ______ today.」？', options: ['rainy', 'sunny', 'hot', 'dry'], answerIndex: 0, explanation: 'Rain 是雨，rainy 就是下雨的！' },
    { id: 'e3_7', grade: 3, subject: 'english', unit: '疑問句', prompt: '想問別人「這是什麼？」，英文應該怎麼說？', options: ['What is this?', 'Who is he?', 'Where are you?', 'How are you?'], answerIndex: 0, explanation: 'What is this? 就是「這是什麼？」。' },

    // ==================== 四年級 ====================
    { id: 'c4_1', grade: 4, subject: 'chinese', unit: '成語活用', prompt: '在別人最困難的時候給予幫助，可以用哪個成語形容？', options: ['雪中送炭', '落井下石', '半途而廢', '對牛彈琴'], answerIndex: 0, explanation: '下雪天送木炭取暖，「雪中送炭」比喻在他人急難時伸出援手！' },
    { id: 'c4_2', grade: 4, subject: 'chinese', unit: '修辭練習', prompt: '「飛流直下三千尺」把瀑布寫得非常高聳壯觀，這是哪種修辭？', options: ['誇飾法', '頂真法', '借代法', '倒反法'], answerIndex: 0, explanation: '故意誇大形容以加強語氣與畫面感，就是「誇飾法」！' },
    { id: 'c4_3', grade: 4, subject: 'chinese', unit: '字詞辨析', prompt: '「（　）然大悟」形容一下子完全明白了，括號裡應填？', options: ['恍', '晃', '慌', '荒'], answerIndex: 0, explanation: '「恍然大悟」的「恍」是心部，形容忽然領悟。' },
    { id: 'c4_4', grade: 4, subject: 'chinese', unit: '句型關聯', prompt: '「（　）今天下大雨，我們（　）照常去圖書館看書。」最適合的關聯詞是？', options: ['雖然…但是…', '因為…所以…', '不但…而且…', '只要…就…'], answerIndex: 0, explanation: '前後兩句語氣有轉折，使用「雖然…但是…」最通順！' },
    { id: 'c4_5', grade: 4, subject: 'chinese', unit: '成語活用', prompt: '形容說話或寫文章非常有條理、清楚明白，可用哪個成語？', options: ['井井有條', '胡言亂語', '語無倫次', '張冠李戴'], answerIndex: 0, explanation: '「井井有條」形容整齊有序、條理分明！' },
    { id: 'c4_6', grade: 4, subject: 'chinese', unit: '修辭練習', prompt: '「山上有樹，樹上有鳥，鳥兒在唱歌」，前一句尾接後一句頭，這是哪種修辭？', options: ['頂真法', '誇飾法', '設問法', '倒反法'], answerIndex: 0, explanation: '用前一句的結尾詞當作下一句的開頭，像接龍一樣，稱為「頂真法」！' },
    { id: 'c4_7', grade: 4, subject: 'chinese', unit: '字音字形', prompt: '「再接再（　）」勉勵人繼續努力不要鬆懈，括號裡正確的字是？', options: ['厲', '勵', '歷', '力'], answerIndex: 0, explanation: '「再接再厲」的「厲」原本是磨石磨利的意思，很容易寫錯成勵，要特別記起來喔！' },
    { id: 'c4_8', grade: 4, subject: 'chinese', unit: '是非挑戰', prompt: '是非題：「錦上添花」比喻好上加好，讓原本美好的事物更完美。', options: ['⭕ 正確', '❌ 錯誤'], answerIndex: 0, explanation: '答對了！在美麗的織錦上再繡上花朵，代表好上加好！' },

    { id: 's4_1', grade: 4, subject: 'science', unit: '月亮觀察', prompt: '農曆每個月的哪一天前後，最容易看到又圓又亮的滿月？', options: ['農曆十五日', '農曆初一日', '農曆初七日', '農曆廿三日'], answerIndex: 0, explanation: '農曆十五（望）是滿月，農曆初一（朔）則是看不見月亮喔！' },
    { id: 's4_2', grade: 4, subject: 'science', unit: '電路與燈泡', prompt: '在簡易電路中，下列哪一種物體是容易導電的「電的導體」？', options: ['銅線與迴紋針', '塑膠吸管', '乾木頭筷子', '橡皮筋'], answerIndex: 0, explanation: '金屬（銅、鐵、鋁等）通常是電的良導體，能讓電流通過點亮燈泡！' },
    { id: 's4_3', grade: 4, subject: 'science', unit: '光與彩虹', prompt: '陽光穿過空氣中的小水滴發生折射與反射，會色散出幾種主要顏色的彩虹？', options: ['紅橙黃綠藍靛紫（七色）', '只有紅黃藍三色', '只有黑白兩色', '綠藍紫三色'], answerIndex: 0, explanation: '白光由多種色光組成，形成美麗的紅橙黃綠藍靛紫七色彩虹！' },
    { id: 's4_4', grade: 4, subject: 'science', unit: '毛細現象', prompt: '把衛生紙的一端浸在水裡，水會自己往上爬，這稱為什麼現象？', options: ['毛細現象', '熱脹冷縮', '虹吸現象', '磁力現象'], answerIndex: 0, explanation: '水沿著物體微小的細縫往上升或移動，就是「毛細現象」！' },
    { id: 's4_5', grade: 4, subject: 'science', unit: '水生植物', prompt: '「布袋蓮」和「浮萍」整株漂浮在水面上，屬於哪一類水生植物？', options: ['漂浮性水生植物', '挺水性水生植物', '沉水性水生植物', '沙漠植物'], answerIndex: 0, explanation: '布袋蓮葉柄膨大充滿空氣，可以像救生圈一樣漂在水面上！' },
    { id: 's4_6', grade: 4, subject: 'science', unit: '電池串聯', prompt: '把兩顆電池以「正極接負極」的方式串聯起來接一顆小燈泡，燈泡會怎麼樣？', options: ['變得更亮', '完全不會亮', '變成綠色', '馬上爆炸'], answerIndex: 0, explanation: '電池串聯會增加電壓，讓小燈泡比單顆電池時更明亮！' },
    { id: 's4_7', grade: 4, subject: 'science', unit: '連通管原理', prompt: '裝滿水的透明軟管兩端舉起來，不管怎麼彎曲，兩邊水面高度永遠會？', options: ['保持一樣高（水平）', '左邊比較高', '右邊比較高', '水會停在中間'], answerIndex: 0, explanation: '這就是著名的「連通管原理」，熱水瓶水位計和洗手台彎管都用到它！' },
    { id: 's4_8', grade: 4, subject: 'science', unit: '昆蟲成長', prompt: '下列哪一種昆蟲的成長過程屬於「完全變態」（有蛹期）？', options: ['獨角仙與蝴蝶', '蝗蟲與蟋蟀', '蟑螂與椿象', '竹節蟲'], answerIndex: 0, explanation: '完全變態經歷「卵→幼蟲→蛹→成蟲」，蝴蝶、甲蟲、蜜蜂、蚊子都是！' },

    { id: 'so4_1', grade: 4, subject: 'social', unit: '台灣產業', prompt: '台灣哪一個縣市因為溫泉、冷泉與稻米聞名，並以雪山隧道與台北相連？', options: ['宜蘭縣', '彰化縣', '嘉義縣', '澎湖縣'], answerIndex: 0, explanation: '雪山隧道連接新北市坪林與宜蘭縣頭城，大幅縮短往返宜蘭的車程！' },
    { id: 'so4_2', grade: 4, subject: 'social', unit: '交通演變', prompt: '台灣西部走廊速度最快、讓北高一日生活圈成真的陸上大眾運輸是？', options: ['台灣高鐵', '台鐵區間車', '公車', '輕軌'], answerIndex: 0, explanation: '台灣高速鐵路最高時速可達 300 公里，台北到高雄最快只要約 1.5 小時！' },
    { id: 'so4_3', grade: 4, subject: 'social', unit: '地形認識', prompt: '四周地勢較高、中間地勢較低平，像一個大碗一樣的地形稱為什麼？', options: ['盆地', '平原', '高原', '丘陵'], answerIndex: 0, explanation: '台北盆地和台中盆地都是台灣著名的盆地地形喔！' },
    { id: 'so4_4', grade: 4, subject: 'social', unit: '文化資產', prompt: '台南的「赤崁樓」與「安平古堡」見證了哪一段台灣早期歷史？', options: ['荷蘭與明鄭時期', '日治時期', '民國時期', '史前時代'], answerIndex: 0, explanation: '赤崁樓（普羅民遮城）與安平古堡（熱蘭遮城）都是荷蘭時期興建的重要古蹟！' },
    { id: 'so4_5', grade: 4, subject: 'social', unit: '家鄉水利', prompt: '早期先民為了引進溪水灌溉農田，會在河川旁開鑿什麼設施？', options: ['水圳（如瑠公圳、八堡圳）', '燈塔', '機場跑道', '地鐵站'], answerIndex: 0, explanation: '水圳是台灣早期農業發展的命脈，讓農田獲得穩定水源！' },
    { id: 'so4_6', grade: 4, subject: 'social', unit: '傳統建築', prompt: '台灣傳統的「三合院」建築，中間最重要、用來祭拜祖先與接待客人的房間稱為？', options: ['正廳（公媽廳）', '護龍', '稻埕', '廚房'], answerIndex: 0, explanation: '正廳位於三合院正中央，左右兩側伸出的廂房稱為「護龍」，前面空地則是「稻埕」！' },
    { id: 'so4_7', grade: 4, subject: 'social', unit: '地方特產', prompt: '新竹因為秋冬強勁的「九降風」，發展出哪一項聞名全台的傳統美食？', options: ['新竹米粉與柿餅', '花蓮麻糬', '金門貢糖', '屏東黑鮪魚'], answerIndex: 0, explanation: '乾燥強勁的東北季風（九降風）剛好非常適合風乾米粉和曬柿餅！' },

    { id: 'e4_1', grade: 4, subject: 'english', unit: '星期單字', prompt: '「星期三」的英文是哪一個？', options: ['Wednesday', 'Tuesday', 'Thursday', 'Monday'], answerIndex: 0, explanation: 'Monday(一)、Tuesday(二)、Wednesday(三)、Thursday(四)、Friday(五)！' },
    { id: 'e4_2', grade: 4, subject: 'english', unit: '食物飲料', prompt: '「I want some noodles.」請問說話的人想吃什麼？', options: ['麵條 🍜', '披薩 🍕', '三明治 🥪', '沙拉 🥗'], answerIndex: 0, explanation: 'Noodles 是麵條，pizza 是披薩，sandwich 是三明治！' },
    { id: 'e4_3', grade: 4, subject: 'english', unit: '季節認識', prompt: '百花盛開的「春天」，英文怎麼拼？', options: ['spring', 'summer', 'fall', 'winter'], answerIndex: 0, explanation: '四季：spring(春)、summer(夏)、fall/autumn(秋)、winter(冬)！' },
    { id: 'e4_4', grade: 4, subject: 'english', unit: '星期單字', prompt: '放假開心的「星期日」，英文怎麼說？', options: ['Sunday', 'Saturday', 'Friday', 'Monday'], answerIndex: 0, explanation: 'Saturday 是星期六，Sunday 是星期日！' },
    { id: 'e4_5', grade: 4, subject: 'english', unit: '時間問答', prompt: '「What time is it? — It is seven thirty.」現在是幾點幾分？', options: ['7 點 30 分', '7 點 13 分', '11 點 30 分', '3 點 7 分'], answerIndex: 0, explanation: 'seven 是 7，thirty 是 30，所以是 7:30！' },
    { id: 'e4_6', grade: 4, subject: 'english', unit: '衣著單字', prompt: '冬天冷的時候要穿保暖的「外套」，英文是？', options: ['jacket / coat', 'shoes', 'hat', 'socks'], answerIndex: 0, explanation: 'jacket 或 coat 是外套，shoes 是鞋子，socks 是襪子！' },
    { id: 'e4_7', grade: 4, subject: 'english', unit: '句型文法', prompt: '「Do you like ice cream?」肯定簡答應該怎麼說？', options: ['Yes, I do.', 'Yes, I am.', 'Yes, it is.', 'Yes, I can.'], answerIndex: 0, explanation: '用 Do 開頭問，回答也要用 do 回應：Yes, I do. / No, I don\'t.' },

    // ==================== 五年級 ====================
    { id: 'c5_1', grade: 5, subject: 'chinese', unit: '古典詩詞', prompt: '「欲窮千里目，更上一層樓」出自唐代詩人王之渙的哪一首絕句？', options: ['登鸛雀樓', '靜夜思', '春曉', '江雪'], answerIndex: 0, explanation: '《登鸛雀樓》：「白日依山盡，黃河入海流。欲窮千里目，更上一層樓。」' },
    { id: 'c5_2', grade: 5, subject: 'chinese', unit: '成語精熟', prompt: '比喻事情已經過去、無法挽回，與「未雨綢繆」意思相反的是？', options: ['覆水難收', '亡羊補牢', '防微杜漸', '曲突徙薪'], answerIndex: 0, explanation: '「覆水難收」比喻事情已成定局無法挽回；未雨綢繆則是事先做好準備。' },
    { id: 'c5_3', grade: 5, subject: 'chinese', unit: '修辭辨析', prompt: '「讀書使人充實，討論使人機智，筆記使人準確。」運用了哪種修辭？', options: ['排比法', '映襯法', '雙關法', '頂真法'], answerIndex: 0, explanation: '連續使用三個結構相似、語氣一致的句子來增強氣勢，就是「排比法」！' },
    { id: 'c5_4', grade: 5, subject: 'chinese', unit: '字音辨別', prompt: '「稱職」的「稱」字，正確的讀音是什麼？', options: ['ㄔㄥˋ（襯）', 'ㄔㄥ（撐）', 'ㄔㄥˊ（成）', 'ㄔㄣˊ（陳）'], answerIndex: 0, explanation: '當「符合、相當」解釋時讀作「ㄔㄥˋ」，如稱職、稱心如意！' },
    { id: 'c5_5', grade: 5, subject: 'chinese', unit: '古典詩詞', prompt: '「床前明月光，疑是地上霜」是唐代哪一位被尊稱為「詩仙」的詩人作品？', options: ['李白', '杜甫', '白居易', '王維'], answerIndex: 0, explanation: '《靜夜思》是李白的千古名作，李白被稱為「詩仙」，杜甫則被稱為「詩聖」！' },
    { id: 'c5_6', grade: 5, subject: 'chinese', unit: '成語活用', prompt: '形容人非常有誠意、多次親自登門拜訪賢才，源自劉備拜訪諸葛亮的成語是？', options: ['三顧茅廬', '草船借箭', '空城計', '完璧歸趙'], answerIndex: 0, explanation: '劉備三次親自前往臥龍崗拜訪諸葛亮，留下「三顧茅廬」的佳話！' },
    { id: 'c5_7', grade: 5, subject: 'chinese', unit: '修辭辨析', prompt: '「你以為這樣就能成功嗎？當然不行！」這種自己提問又自己回答的寫法是？', options: ['設問法（提問）', '譬喻法', '類疊法', '借代法'], answerIndex: 0, explanation: '故意提出問題引起讀者注意與思考，就是「設問法」！' },
    { id: 'c5_8', grade: 5, subject: 'chinese', unit: '字音辨別', prompt: '「勉『強』」答應別人的請求，這裡的「強」應該讀作？', options: ['ㄑㄧㄤˇ（搶）', 'ㄑㄧㄤˊ（牆）', 'ㄐㄧㄤˋ（匠）', 'ㄑㄧㄤ（槍）'], answerIndex: 0, explanation: '「勉強」讀作 ㄇㄧㄢˇ ㄑㄧㄤˇ；「強壯」讀 ㄑㄧㄤˊ；「倔強」讀 ㄐㄧㄤˋ！' },

    { id: 's5_1', grade: 5, subject: 'science', unit: '太陽與四季', prompt: '在北半球的台灣，一年當中哪一天太陽在天空的仰角最高、白天最長？', options: ['夏至', '冬至', '春分', '秋分'], answerIndex: 0, explanation: '夏至時太陽直射北回歸線（經過台灣嘉義、花蓮），所以白天最長、中午影子最短！' },
    { id: 's5_2', grade: 5, subject: 'science', unit: '聲音傳播', prompt: '聲音需要介質才能傳播，請問在下列哪種環境中「無法」傳遞聲音？', options: ['外太空（真空）', '空氣中', '水中', '木頭桌面'], answerIndex: 0, explanation: '聲音靠介質振動傳播，外太空是真空沒有空氣分子，所以無法傳聲！' },
    { id: 's5_3', grade: 5, subject: 'science', unit: '動物分類', prompt: '鯨魚和海豚雖然住在海裡，但牠們用肺呼吸且會哺乳，屬於哪一類動物？', options: ['哺乳類', '魚類', '兩生類', '爬蟲類'], answerIndex: 0, explanation: '鯨魚和海豚都是溫血、胎生、用肺呼吸的海洋「哺乳類」喔！' },
    { id: 's5_4', grade: 5, subject: 'science', unit: '酸鹼性質', prompt: '把藍色石蕊試紙放進「檸檬汁」裡，試紙會變成什麼顏色？', options: ['紅色（酸性）', '維持藍色', '綠色', '黑色'], answerIndex: 0, explanation: '口訣「酸紅鹼藍」！檸檬汁是酸性，會讓藍色石蕊試紙變紅色。' },
    { id: 's5_5', grade: 5, subject: 'science', unit: '燃燒與氧氣', prompt: '燃燒需要三個必要條件（燃燒三要素）：可燃物、達到燃點，還有哪一種氣體？', options: ['氧氣（助燃物）', '二氧化碳', '氮氣', '氦氣'], answerIndex: 0, explanation: '氧氣能幫助燃燒，用濕毛巾蓋熄酒精燈就是隔絕氧氣的原理！' },
    { id: 's5_6', grade: 5, subject: 'science', unit: '生鏽防治', prompt: '鐵釘在下列哪一種環境中最容易生鏽？', options: ['同時接觸水分和空氣（尤其是酸雨）', '完全泡在沙拉油裡', '塗滿油漆隔絕空氣', '放在乾燥真空盒中'], answerIndex: 0, explanation: '鐵生鏽需要「水」和「空氣（氧氣）」，塗油漆或抹油能隔絕空氣防止生鏽！' },
    { id: 's5_7', grade: 5, subject: 'science', unit: '力與摩擦力', prompt: '球鞋鞋底設計出凹凸不平的紋路，主要目的是什麼？', options: ['增加摩擦力防止滑倒', '減少摩擦力滑得更遠', '讓鞋子變輕', '用來裝水'], answerIndex: 0, explanation: '凹凸紋路讓接觸面變粗糙，能增加摩擦力，跑步轉彎才不容易滑倒！' },
    { id: 's5_8', grade: 5, subject: 'science', unit: '星空辨位', prompt: '在北半球夜晚迷路時，可以尋找幾乎不動、永遠指著正北方的哪一顆星星？', options: ['北極星', '天狼星', '織女星', '牛郎星'], answerIndex: 0, explanation: '可以透過「北斗七星」或「仙后座」來找到指著正北方的北極星喔！' },

    { id: 'so5_1', grade: 5, subject: 'social', unit: '台灣地理', prompt: '台灣本島最高峰，海拔 3,952 公尺的山峰是哪一座？', options: ['玉山', '雪山', '阿里山', '陽明山'], answerIndex: 0, explanation: '玉山主峰海拔 3,952 公尺，不僅是台灣第一高峰，也是東北亞最高峰！' },
    { id: 'so5_2', grade: 5, subject: 'social', unit: '台灣地理', prompt: '台灣長度最長的河流是哪一條？', options: ['濁水溪', '淡水河', '高屏溪', '秀姑巒溪'], answerIndex: 0, explanation: '濁水溪全長約 186 公里是台灣最長的河流；流域面積最大則是高屏溪！' },
    { id: 'so5_3', grade: 5, subject: 'social', unit: '台灣歷史', prompt: '1662 年擊敗荷蘭人、在台灣建立第一個漢人政權的歷史人物是？', options: ['鄭成功', '劉銘傳', '沈葆楨', '施琅'], answerIndex: 0, explanation: '鄭成功驅逐荷蘭東印度公司後，在台南開啟了明鄭時期。' },
    { id: 'so5_4', grade: 5, subject: 'social', unit: '清領建設', prompt: '清領時期擔任台灣第一任巡撫，興建基隆到台北鐵路並架設電報的是？', options: ['劉銘傳', '鄭經', '後藤新平', '八田與一'], answerIndex: 0, explanation: '台灣建省後，第一任巡撫劉銘傳積極推動鐵路、郵政、電報等現代化建設！' },
    { id: 'so5_5', grade: 5, subject: 'social', unit: '日治水利', prompt: '日治時期規劃興建「嘉南大圳」與「烏山頭水庫」，讓嘉南平原變為大糧倉的工程師是？', options: ['八田與一', '劉銘傳', '蔣渭水', '馬偕'], answerIndex: 0, explanation: '八田與一花費十年建造烏山頭水庫與嘉南大圳，大大改善了嘉南平原的灌溉！' },
    { id: 'so5_6', grade: 5, subject: 'social', unit: '原住民族文化', prompt: '居住在蘭嶼、以精湛的拼板舟工藝與飛魚祭聞名的台灣原住民族是？', options: ['達悟族（雅美族）', '賽夏族', '泰雅族', '魯凱族'], answerIndex: 0, explanation: '蘭嶼的達悟族是典型的海洋民族，遵循自然永續捕撈飛魚！' },
    { id: 'so5_7', grade: 5, subject: 'social', unit: '台灣氣候', prompt: '經過台灣嘉義與花蓮，將台灣劃分為熱帶與副熱帶氣候的特殊緯線是？', options: ['北回歸線（北緯 23.5 度）', '赤道', '南回歸線', '本初經線'], answerIndex: 0, explanation: '北回歸線橫越台灣中南部，讓台灣南北擁有豐富多樣的農產與生態！' },

    { id: 'e5_1', grade: 5, subject: 'english', unit: '現在進行式', prompt: '「She is ______ a book now.」（她現在正在看書），空格應填入？', options: ['reading', 'read', 'reads', 'to read'], answerIndex: 0, explanation: '現在進行式結構是「be動詞 + V-ing」，所以要填 reading！' },
    { id: 'e5_2', grade: 5, subject: 'english', unit: '場所單字', prompt: '生病看醫生要去「醫院」，英文單字是？', options: ['hospital', 'library', 'supermarket', 'post office'], answerIndex: 0, explanation: 'hospital 是醫院，library 是圖書館，supermarket 是超市。' },
    { id: 'e5_3', grade: 5, subject: 'english', unit: '疑問詞', prompt: '「______ is the library? — It is next to the park.」問地點要用哪個疑問詞？', options: ['Where', 'When', 'Who', 'What'], answerIndex: 0, explanation: '詢問地點（在哪裡）要用 Where！' },
    { id: 'e5_4', grade: 5, subject: 'english', unit: '職業單字', prompt: '負責教導學生的「老師」是 teacher，那幫動物看病的「獸醫」英文是？', options: ['vet', 'pilot', 'chef', 'singer'], answerIndex: 0, explanation: 'vet (veterinarian) 是獸醫，pilot 是機師，chef 是主廚！' },
    { id: 'e5_5', grade: 5, subject: 'english', unit: '日常作息', prompt: '每天早上「刷牙」，英文片語是？', options: ['brush my teeth', 'go to bed', 'watch TV', 'take a walk'], answerIndex: 0, explanation: 'brush my teeth 是刷牙，tooth 的複數是 teeth！' },
    { id: 'e5_6', grade: 5, subject: 'english', unit: '頻率副詞', prompt: '「He ______ gets up at 7:00.」（他總是七點起床），表示「總是」的英文是？', options: ['always', 'never', 'seldom', 'sometimes'], answerIndex: 0, explanation: 'always 是總是（100%），sometimes 是有時，never 是從不（0%）！' },
    { id: 'e5_7', grade: 5, subject: 'english', unit: '三單動詞', prompt: '「My dog ______ playing ball every day.」，主詞是第三人稱單數應填？', options: ['likes', 'like', 'liking', 'to like'], answerIndex: 0, explanation: '現在簡單式遇到第三人稱單數主詞（he/she/it/my dog），動詞要加 s 變 likes！' },

    // ==================== 六年級 ====================
    { id: 'c6_1', grade: 6, subject: 'chinese', unit: '修辭進階', prompt: '「失敗為成功之母」把失敗與成功做對照，同時強調兩者關聯，主要包含哪種修辭？', options: ['映襯與譬喻', '摹寫法', '類疊法', '設問法'], answerIndex: 0, explanation: '「失敗」與「成功」相反對照為映襯，將失敗比喻成母親則是譬喻！' },
    { id: 'c6_2', grade: 6, subject: 'chinese', unit: '成語典故', prompt: '形容音樂非常優美動聽，讓人沉醉到連肉的味道都忘了，是指哪個成語？', options: ['三月不知肉味', '餘音繞樑', '高山流水', '對牛彈琴'], answerIndex: 0, explanation: '孔子在齊國聽到《韶》樂後，感動到「三月不知肉味」，形容沉醉於極致樂音！' },
    { id: 'c6_3', grade: 6, subject: 'chinese', unit: '文言常識', prompt: '文言文中常見的「吾、余、予」通常是指稱誰？', options: ['我（第一人稱）', '你（第二人稱）', '他（第三人稱）', '大家'], answerIndex: 0, explanation: '在文言文中，吾、余、予大多是「我」的意思，而「汝、爾」是指「你」。' },
    { id: 'c6_4', grade: 6, subject: 'chinese', unit: '題辭應用', prompt: '祝賀朋友新店開張生意興隆，最適合送哪一句題辭？', options: ['駿業宏開', '弄璋之喜', '松柏長青', '杏林春暖'], answerIndex: 0, explanation: '「駿業宏開」用於開業祝賀；「杏林春暖」用於醫界；「松柏長青」用於祝壽。' },
    { id: 'c6_5', grade: 6, subject: 'chinese', unit: '成語典故', prompt: '「伯牙絕弦」的故事用來形容什麼珍貴的情感？', options: ['知音難覓的深厚友誼', '對敵人的憤怒', '對金錢的渴望', '愛慕虛榮'], answerIndex: 0, explanation: '鍾子期去世後，俞伯牙因痛失知音而摔琴絕弦，演變成「高山流水／知音」典故！' },
    { id: 'c6_6', grade: 6, subject: 'chinese', unit: '借代修辭', prompt: '「紅顏薄命」用紅顏指美女、「巾幗不讓鬚眉」中的「巾幗」借代指什麼？', options: ['女性', '將軍', '士兵', '老人'], answerIndex: 0, explanation: '古代婦女的頭巾與髮飾稱為「巾幗」，後來就用來借代女性，「鬚眉」則借代男性！' },
    { id: 'c6_7', grade: 6, subject: 'chinese', unit: '應用文常識', prompt: '寫信給長輩或老師時，信末祝福語最適合使用哪一組？', options: ['敬請 鈞安／教安', '順頌 商祺', '即問 近好', '敬請 籌安'], answerIndex: 0, explanation: '寫給老師用「敬請 教安／道安」，商界用「商祺」，平輩朋友用「即問 近好」！' },
    { id: 'c6_8', grade: 6, subject: 'chinese', unit: '是非挑戰', prompt: '是非題：成語「破釜沉舟」是形容下定最大決心、不留退路全力以赴。', options: ['⭕ 正確', '❌ 錯誤'], answerIndex: 0, explanation: '沒錯！項羽渡河救趙國時砸破鍋子、鑿沉船隻，展現誓死必勝的決心！' },

    { id: 's6_1', grade: 6, subject: 'science', unit: '簡單機械', prompt: '使用「槓桿」搬動重物時，要怎麼調整才能最「省力」？', options: ['讓施力臂大於抗力臂', '讓抗力臂大於施力臂', '把支點放在最遠端', '施力點越靠近支點越好'], answerIndex: 0, explanation: '當「施力臂 > 抗力臂」時就是省力槓桿（例如開瓶器、剪鐵絲剪刀）！' },
    { id: 's6_2', grade: 6, subject: 'science', unit: '電磁鐵', prompt: '下列哪一種方法「無法」增強電磁鐵的磁力？', options: ['改用塑膠棒取代鐵棒當鐵芯', '增加串聯電池的數量', '增加線圈纏繞的圈數', '放入較粗的軟鐵棒'], answerIndex: 0, explanation: '塑膠不會被磁化，放入線圈無法增強磁力；增加電池數與線圈數才能增強！' },
    { id: 's6_3', grade: 6, subject: 'science', unit: '天氣變化', prompt: '台灣夏季常受到「颱風」影響，在北半球颱風中心附近的氣流旋轉方向是？', options: ['逆時針向內旋轉', '順時針向內旋轉', '垂直往下吹', '完全靜止不動'], answerIndex: 0, explanation: '北半球的低氣壓（包含颱風）受科氏力影響，都是「逆時針」方向向中心旋入！' },
    { id: 's6_4', grade: 6, subject: 'science', unit: '食品保存', prompt: '微生物（如黴菌）最容易在什麼環境下快速繁殖導致食物發霉？', options: ['溫暖又潮濕的環境', '冷凍庫低溫環境', '完全乾燥真空環境', '高溫煮沸狀態'], answerIndex: 0, explanation: '溫暖、潮濕且有養分是黴菌的最愛，因此食物要低溫冷藏或保持乾燥！' },
    { id: 's6_5', grade: 6, subject: 'science', unit: '滑輪與輪軸', prompt: '升旗桿頂端使用的「定滑輪」，主要的作用是什麼？', options: ['改變施力方向（方便往下拉把旗升上去），但不省力', '可以省一半的力氣', '讓繩子變短', '增加摩擦力'], answerIndex: 0, explanation: '定滑輪「改變施力方向不省力」，動滑輪才是「省力一半但費時」喔！' },
    { id: 's6_6', grade: 6, subject: 'science', unit: '熱的傳播', prompt: '太陽距離地球非常遙遠且中間是真空，太陽的熱主要是靠哪一種方式傳到地球？', options: ['熱輻射', '熱傳導', '熱對流', '水流動'], answerIndex: 0, explanation: '熱傳導需要固體接觸，熱對流需要液體或氣體，只有「熱輻射」不需介質可穿透真空！' },
    { id: 's6_7', grade: 6, subject: 'science', unit: '生態保育', prompt: '外來入侵種（例如福壽螺、小花蔓澤蘭）對台灣本土生態最大的威脅是？', options: ['繁殖力強且缺乏天敵，排擠本土物種生存空間', '長得太小看不見', '會讓天氣變冷', '能幫助農作物豐收'], answerIndex: 0, explanation: '不隨意棄養外來寵物或種植外來強勢植物，才能守護台灣珍貴的原生生態！' },

    { id: 'so6_1', grade: 6, subject: 'social', unit: '公民法治', prompt: '在台灣，享有「憲法」最高法律效力，負責審理法律是否違憲的是哪個機關？', options: ['司法院（憲法法庭）', '立法院', '行政院', '考試院'], answerIndex: 0, explanation: '立法院負責制定法律，行政院負責執行，司法院（大法官／憲法法庭）負責解釋憲法！' },
    { id: 'so6_2', grade: 6, subject: 'social', unit: '經濟理財', prompt: '選擇買一本漫畫書而放棄買同一價錢的拼圖，被放棄的那個拼圖的價值稱為？', options: ['機會成本', '生產利潤', '通貨膨脹', '利息收入'], answerIndex: 0, explanation: '「機會成本」就是做選擇時，所放棄的其他選項中價值最高的那一個！' },
    { id: 'so6_3', grade: 6, subject: 'social', unit: '國際組織', prompt: '當世界各地發生天災人禍時，致力於人道救援與醫療協助的國際組織代表是？', options: ['國際紅十字會／無國界醫生', '世界貿易組織(WTO)', '國際奧委會(IOC)', '國際足總(FIFA)'], answerIndex: 0, explanation: '國際紅十字會與無國界醫生都是著名的國際人道救援組織！' },
    { id: 'so6_4', grade: 6, subject: 'social', unit: '網路素養', prompt: '在網路上看到未經查證的驚人謠言訊息時，正確的媒體識讀態度是？', options: ['先查證官方或可信媒體來源，不隨意轉傳', '立刻轉傳給所有親友', '留言罵人', '直接相信並購買商品'], answerIndex: 0, explanation: '「停、看、聽、查證」是防範假訊息最重要的公民素養！' },
    { id: 'so6_5', grade: 6, subject: 'social', unit: '智慧財產權', prompt: '寫報告時引用網路上別人的文章或可愛插畫，怎樣做才符合著作權尊重精神？', options: ['取得授權或選用創用 CC 合法素材並標明出處', '直接複製貼上當作自己寫的', '把作者名字擦掉再上傳', '付錢買別人作業抄'], answerIndex: 0, explanation: '尊重創作者心血，使用合法授權素材並註明出處，是最棒的數位小公民！' },
    { id: 'so6_6', grade: 6, subject: 'social', unit: '全球氣候', prompt: '為了減緩全球暖化與極端氣候，各國積極推動「淨零碳排」與哪種能源轉型？', options: ['發展太陽能、風力等再生能源', '多燒煤炭發電', '大量砍伐熱帶雨林', '多使用一次性塑膠袋'], answerIndex: 0, explanation: '減少化石燃料、發展再生能源並落實節能減碳，是守護地球的共同責任！' },
    { id: 'so6_7', grade: 6, subject: 'social', unit: '公民義務', prompt: '依中華民國憲法規定，人民享有的基本義務包括納稅、服兵役，以及接受什麼？', options: ['國民教育', '出國旅遊', '考駕照', '買股票'], answerIndex: 0, explanation: '受國民教育既是憲法賦予孩子的「權利」，也是「義務」喔！' },

    { id: 'e6_1', grade: 6, subject: 'english', unit: '過去式文法', prompt: '「I ______ to the zoo yesterday.」（我昨天去了動物園），空格應填入？', options: ['went', 'go', 'goes', 'going'], answerIndex: 0, explanation: '看到 yesterday（昨天）要用過去式，go 的不規則過去式是 went！' },
    { id: 'e6_2', grade: 6, subject: 'english', unit: '比較級', prompt: '「An elephant is ______ than a rabbit.」（大象比兔子大），空格應填入？', options: ['bigger', 'big', 'biggest', 'more big'], answerIndex: 0, explanation: '兩者比較加上 than，big 是短母音＋子音，要重複字尾加 er 變成 bigger！' },
    { id: 'e6_3', grade: 6, subject: 'english', unit: '旅遊單字', prompt: '出國旅遊時，在機場用來證明身分的「護照」，英文是？', options: ['passport', 'ticket', 'hotel', 'museum'], answerIndex: 0, explanation: 'passport 是護照，ticket 是票，museum 是博物館！' },
    { id: 'e6_4', grade: 6, subject: 'english', unit: '未來式', prompt: '「We ______ visit Japan next summer.」（我們明年夏天將去日本），應填入？', options: ['will', 'did', 'were', 'was'], answerIndex: 0, explanation: '看到 next summer（明年夏天）表示未來計畫，使用助動詞 will + 原形動詞！' },
    { id: 'e6_5', grade: 6, subject: 'english', unit: '過去式文法', prompt: '「She ______ a delicious cake last night.」（她昨晚吃了一塊美味蛋糕），eat 的過去式是？', options: ['ate', 'eated', 'eats', 'eating'], answerIndex: 0, explanation: 'eat 的不規則過去式是 ate！' },
    { id: 'e6_6', grade: 6, subject: 'english', unit: '最高級', prompt: '「Yushan is the ______ mountain in Taiwan.」（玉山是台灣最高的山），應填入？', options: ['highest', 'higher', 'high', 'most high'], answerIndex: 0, explanation: '三者以上比較且前面有 the，要用最高級 highest！' },
    { id: 'e6_7', grade: 6, subject: 'english', unit: '情境對話', prompt: '想禮貌請問路人去捷運站怎麼走，最適合用哪句開頭？', options: ['Excuse me, how can I get to the MRT station?', 'Give me the map now!', 'Who are you?', 'See you later!'], answerIndex: 0, explanation: '向陌生人問路先說 Excuse me（不好意思請問一下），禮貌又道地！' }
  ];

  // 各年級「萌寵知識連連看」配對題組（每級 3 組，共 18 組）
  const MATCHING_SETS = {
    1: [
      { title: '🐰 一年級超萌單字與相反詞連連看', pairs: [{ left: 'Rabbit', right: '兔子 🐰' }, { left: 'Apple', right: '蘋果 🍎' }, { left: '「大」的相反詞', right: '小' }, { left: '5 + 4', right: '9' }] },
      { title: '🌈 一年級顏色與生活常識連連看', pairs: [{ left: 'Pink', right: '粉紅色' }, { left: '過馬路要看', right: '小綠人' }, { left: '一「？」小貓', right: '隻' }, { left: '10 − 3', right: '7' }] },
      { title: '🍌 一年級量詞與水果連連看', pairs: [{ left: 'Banana', right: '香蕉 🍌' }, { left: 'Blue', right: '藍色 💙' }, { left: '一「？」故事書', right: '本' }, { left: '「高」的相反詞', right: '矮' }] }
    ],
    2: [
      { title: '🐶 二年級九九乘法與英語連連看', pairs: [{ left: '6 × 7', right: '42' }, { left: '8 × 4', right: '32' }, { left: 'Strawberry', right: '草莓 🍓' }, { left: 'Pencil', right: '鉛筆 ✏️' }] },
      { title: '🦋 二年級生活與國語連連看', pairs: [{ left: '毛毛蟲變身', right: '蝴蝶 🦋' }, { left: '磁鐵最愛吸', right: '鐵製品' }, { left: '「整齊」相反詞', right: '凌亂' }, { left: 'Twelve', right: '12' }] },
      { title: '✉️ 二年級社區與身體英語連連看', pairs: [{ left: '寄信要去', right: '郵局 📮' }, { left: 'Eraser', right: '橡皮擦' }, { left: 'Ears', right: '耳朵 👂' }, { left: '9 × 5', right: '45' }] }
    ],
    3: [
      { title: '🔬 三年級自然與成語連連看', pairs: [{ left: '同極磁鐵靠近', right: '互相排斥' }, { left: '冰塊的形態', right: '固態' }, { left: '畫得很逼真', right: '栩栩如生' }, { left: 'Sunny', right: '晴朗的 ☀️' }] },
      { title: '🗺️ 三年級社會與數學連連看', pairs: [{ left: '划龍舟吃粽子', right: '端午節' }, { left: '1 公尺', right: '100 公分' }, { left: '36 ÷ 4', right: '9' }, { left: 'Grandmother', right: '奶奶／外婆' }] },
      { title: '🚒 三年級緊急電話與自然連連看', pairs: [{ left: '火警與救護車', right: '119 🚒' }, { left: '量氣溫的儀器', right: '溫度計 🌡️' }, { left: '多此一舉弄巧成拙', right: '畫蛇添足' }, { left: 'Swim', right: '游泳 🏊' }] }
    ],
    4: [
      { title: '🌙 四年級自然與成語連連看', pairs: [{ left: '農曆十五日', right: '滿月 🌕' }, { left: '水沿細縫上升', right: '毛細現象' }, { left: '急難時幫助人', right: '雪中送炭' }, { left: 'Wednesday', right: '星期三' }] },
      { title: '📐 四年級數學與台灣常識連連看', pairs: [{ left: '長方形面積', right: '長 × 寬' }, { left: '四周高、中間低', right: '盆地地形' }, { left: '熱蘭遮城現名', right: '安平古堡' }, { left: 'Spring', right: '春天 🌸' }] },
      { title: '🎐 四年級地方特產與科學連連看', pairs: [{ left: '新竹九降風特產', right: '米粉與柿餅' }, { left: '容易導電的物體', right: '金屬銅線 ⚡' }, { left: '條理清楚整齊', right: '井井有條' }, { left: 'Sunday', right: '星期日' }] }
    ],
    5: [
      { title: '⛰️ 五年級台灣地理與自然連連看', pairs: [{ left: '台灣最高峰', right: '玉山 ⛰️' }, { left: '台灣最長河流', right: '濁水溪' }, { left: '藍色石蕊變紅', right: '酸性溶液' }, { left: '三角形面積', right: '底 × 高 ÷ 2' }] },
      { title: '📖 五年級古詩與英語連連看', pairs: [{ left: '更上一層樓', right: '登鸛雀樓' }, { left: '台灣第一任巡撫', right: '劉銘傳' }, { left: 'Hospital', right: '醫院 🏥' }, { left: '12與18最大公因數', right: '6' }] },
      { title: '🌊 五年級歷史文化與科學連連看', pairs: [{ left: '興建嘉南大圳', right: '八田與一' }, { left: '蘭嶼拼板舟與飛魚', right: '達悟族' }, { left: '夜晚指示正北方', right: '北極星 ⭐' }, { left: 'Vet', right: '獸醫 🐾' }] }
    ],
    6: [
      { title: '⚡ 六年級自然與社會連連看', pairs: [{ left: '省力槓桿條件', right: '施力臂 > 抗力臂' }, { left: '北半球颱風旋轉', right: '逆時針方向' }, { left: '放棄的最高價值', right: '機會成本' }, { left: 'go 的過去式', right: 'went' }] },
      { title: '🎓 六年級數學與成語連連看', pairs: [{ left: '圓面積公式', right: '半徑 × 半徑 × 3.14' }, { left: '距離公式', right: '速率 × 時間' }, { left: '祝賀新店開張', right: '駿業宏開' }, { left: 'Passport', right: '護照 🛂' }] },
      { title: '☀️ 六年級科學原理與典故連連看', pairs: [{ left: '太陽熱傳到地球', right: '熱輻射 ☀️' }, { left: '解釋憲法機關', right: '司法院' }, { left: '知音難覓友誼', right: '伯牙絕弦' }, { left: 'eat 的過去式', right: 'ate' }] }
    ]
  };

  global.QuestionBank = {
    SUBJECTS_META,
    BUILTIN_QUESTIONS,
    MATCHING_SETS,
    getSubjectsForGrade,
    getDailyLuckySubject
  };
})(window);
