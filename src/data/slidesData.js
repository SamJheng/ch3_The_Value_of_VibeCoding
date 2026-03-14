const slidesData = [
  {
    id: 'cover',
    type: 'cover',
    title: 'Vibe Coding 的價值',
    subtitle: '第三章 讀書心得',
    bookTitle: 'The Vibe Coding Handbook',
    description: 'Vibe Coding 不只是讓寫程式變快，它帶來五大價值面向——FAAFO',
    faafo: [
      { letter: 'F', word: 'Fast', zh: '更加快速' },
      { letter: 'A', word: 'Ambitious', zh: '更有野心' },
      { letter: 'A', word: 'Autonomous', zh: '更為自主' },
      { letter: 'F', word: 'Fun', zh: '更有樂趣' },
      { letter: 'O', word: 'Optionality', zh: '探索更多選擇' },
    ],
  },
  {
    id: 'fast',
    type: 'content',
    section: '3-1',
    title: '更加快速',
    subtitle: 'Fast',
    icon: '⚡',
    color: '#FF6B6B',
    keyPoints: [
      'Gene 幫 Steve 開發影片剪取工具，只花了 47 分鐘完成，而 Gene 評估自己手寫需要 2 到 3 天',
      '開發中學到的秘訣：少打字、多依賴 AI',
      'AI 有時效率差得令人發瘋——Gene 花好幾個小時和 AI 鬼打牆，只為了用 FFmpeg 把字幕和圖片放到影片的正確位置',
    ],
    insight:
      '速度是 vibe coding 最明顯的價值，但速度的真正價值在於放大 FAAFO 其他面向的價值。要保持良好的警覺心和判斷力，學會觀察 AI 是不是走錯了路。',
    quote:
      '誰還會想要像個 2010 年的老古董一樣親手寫程式？總之不會是我們。',
  },
  {
    id: 'ambitious',
    type: 'content',
    section: '3-2',
    title: '更有野心',
    subtitle: 'Ambitious',
    icon: '🚀',
    color: '#4ECDC4',
    keyPoints: [
      'Gene 的影片剪取工具本來認為第一個版本就需要好幾天，因此一直放著沒做——這在團隊裡也常發生',
      '本來認為「不可行」的專案，現進到了「可行」的範圍內',
      '原本耗時 5 個月的專案只需要 5 週，甚至是 5 天就能完成',
      '小規模、低回報的工作可以隨手解決——寫文件、寫測試、細微 UI 調整，幾秒鐘或幾分鐘就能處理',
    ],
    insight:
      'Vibe coding 重塑我們能力可及的範圍，讓我們能懷抱更大的野心。Anthropic 的 Claude Code 團隊觀察到：有時候工程師回報 bug，10 分鐘後就說「修好了」——如果沒有 AI，大概只會積在長長的清單裡。',
    quote: null,
  },
  {
    id: 'autonomous',
    type: 'content',
    section: '3-3',
    title: '更為自主',
    subtitle: 'Autonomous',
    icon: '🏃',
    color: '#45B7D1',
    keyPoints: [
      'Rishabh Mehrotra（Sourcegraph AI 部門主管）用 vibe coding 在半天內完成了原本實習工程師需要 6 週的多類別分類模型——起因是預算吃緊、聘不起實習生，結果連 AI 專家都大吃一驚',
      'Steve 在 Amazon 最早的「兩份披薩小組」擔任領導人，小型跨職務小組對問題有完整掌控權，不需層層批准就可直接部署解決方案（Brooks 法則：加入更多人力反而讓延誤更嚴重）',
      '【醫生案例】Matt Beane 博士研究發現：手術機器人讓主治醫師可以獨自手術，不是因為不在乎教學，而是協力工作的成本往往高於我們的認知——傳統手術至少需要 3 隻手，住院醫師必須參與，但機器人改變了這一切',
      '【The Drift】Daniel Rock 博士將人與 AI 的協作稱為 the Drift（來自《環太平洋》心智連結的比喻），Vibe coding 讓你和 AI 建立心智連結，減少團隊溝通成本。他的 3 人小組在 48 小時內建立了一個 GitHub app',
      '【堆疊收斂】Adobe 產品長 Scott Belsky 稱之為 collapsing the stack——由同一個人控制流程中更多部分，產出更好，過程也更有趣',
    ],
    insight:
      'AI 除了消除組織內的摩擦，還能解決「讀心稅」——無論隊友多優秀，傳遞腦中想法時一定會有失真。用 vibe coding 自主工作，想法和執行之間不再有隔閡。從醫療手術到軟體開發，當協力工作的隱藏成本被移除，人們就能省去不斷說明需求、解釋誤會、整合不同思考模式的麻煩。',
    quote: null,
  },
  {
    id: 'fun',
    type: 'content',
    section: '3-4',
    title: '更有樂趣',
    subtitle: 'Fun',
    icon: '🎉',
    color: '#96CEB4',
    keyPoints: [
      '傳統程式設計包含很多沒什麼人喜歡的瑣碎工作——修正語法、檢查型別錯誤、寫樣板程式碼（boilerplate code）',
      'Vibe coding 排除這些痛苦，讓注意力從實作細節回到發揮創意上',
      '84% 的開發者認為使用 AI 後日常工作發生了正面改變——更有熱情、壓力減少',
      'Adidas 有 700 個開發者每天使用 GitHub Copilot，其中 91% 表示不願意再回到過去，增加了 50% 的「快樂時光」',
    ],
    insight:
      '創作出酷東西是非常令人上癮的。Vibe coding 搭配代理的 vibe coding，可以把你的鍵盤變成一台拉霸機。每次「拉下握把」就會出現一段可執行的程式碼——每個小獎品都會創造一次多巴胺的刺激。',
    quote: null,
  },
  {
    id: 'optionality',
    type: 'content',
    section: '3-5',
    title: '探索更多選擇',
    subtitle: 'Optionality',
    icon: '🔮',
    color: '#DDA0DD',
    keyPoints: [
      '在傳統開發過程裡，選擇一種技術堆疊（technology stack）通常是一個不可逆的決定——Amazon 說的「單向門（one-way door）」',
      'Vibe coding 降低了平行探索各種路徑的成本，可以同時嘗試 5 到 10 種做法——例如在一個下午用 RESTful、GraphQL 和 gRPC 三種架構分別實作原型，過去可能需要數週才能完成的比較評估',
      '「選擇權（optionality）」源自金融期權理論（1970 年代，Black-Scholes 模型獲諾貝爾獎）——核心概念是「付出小成本，保留未來做決定的權利，但不包含執行的義務」。借用到軟體開發：不必一開始就 all-in 在一個方案上，而是用低成本同時探索多條路徑',
      '不確定性越高、風險／報酬的比例越高，選擇權的價值就越大。在 AI 這種高度不確定的領域，保有選擇權尤其珍貴——應避免過早做出長期決策，因為那會剝奪你的選擇權',
      'TOYOTA 數十年前就用模組化生產線、頻繁的實驗和快速的回饋循環（含每天 4000 次安燈停止生產系統）建構了充滿選擇權的系統，創造了長久的競爭優勢。Carliss Baldwin 博士（哈佛商學院）的著作也廣泛討論了模組化如何讓實驗得以平行進行，創造巨大的剩餘價值',
    ],
    insight:
      'Vibe coding 改變了軟體設計的經濟學：就像買期權一樣，不再需要把所有籌碼都押在第一個猜測，而是可以在各種可能性都投入一點點籌碼，確認哪些有用之後再加碼。這是程式設計師以前從未擁有的奢侈能力——同時嘗試多種做法，而且幾乎零成本。',
    quote: null,
  },
  {
    id: 'ai-butler',
    type: 'content',
    section: '3-6',
    title: 'AI：你的終極侍者',
    subtitle: 'Your Ultimate Butler',
    icon: '🤖',
    color: '#FFD93D',
    keyPoints: [
      '把 AI 當成一個 24 小時服務的侍者——隨傳隨到，回答你的任何問題或實現你的想法',
      'AI 不只是程式碼的生產器，它還能當你的私家偵探——搜索 Git 歷史紀錄的迷宮',
      '曾經把龐大的銀狀結構丟給 AI，指示「找出某個埋在 10 層深處的值」，幾秒內就回傳了結果',
      'Gene 用 OpenAI Deep Research 收集了所有 Google Apps Script 可用的 Google Docs API 文件',
      'AI 就像額外的一雙手，可以驗證你的想法，或是抓出影響效能的 bug',
    ],
    insight:
      '在後續章節中，會提到一些 AI 能會製造出來的麻煩——更精確的說，是人類用 AI 製造出來的麻煩。但事實是只要採取嚴謹的做法、不要一口氣處理太大的任務、仔細追蹤進度，那麼 AI 侍者就能助你遠離這些麻煩。',
    quote: null,
  },
  {
    id: 'summary',
    type: 'summary',
    section: '3-7',
    title: '小結與心得',
    points: [
      {
        icon: '⚡',
        label: '速度提升的回饋迴路',
        text: 'AI 的速度是 FAAFO 其他面向的前提，讓更多專案得以快速執行',
      },
      {
        icon: '🚀',
        label: '野心會重塑專案的規畫願景',
        text: '原本「不值得花時間」的工作可以快速解決，本來的白日夢則可以列入代辦清單',
      },
      {
        icon: '🏃',
        label: '自主性會消除團隊裡的摩擦',
        text: '用自己的步調工作，不需要常態的協調、交接、忍受傳統龜速團隊的溝通成本',
      },
      {
        icon: '🎉',
        label: '樂趣是工作動力的燃料',
        text: '程式設計會有趣得令人上癮，因為可以專心創作，而不需要忙著除錯、檢查語法',
      },
      {
        icon: '🔮',
        label: '選擇權能創造競爭優勢',
        text: '同時探索各種作法，將單向門轉變為可以反覆重來的實驗',
      },
    ],
    reflection:
      '這一章讓我最有感觸的是 FAAFO 框架把 vibe coding 的價值拆解得非常清楚。速度只是冰山一角，真正改變遊戲規則的是它如何讓我們敢於挑戰更大的目標、更獨立地工作、更享受創作過程，以及用更低的成本去探索各種可能性。正如書中所說，這不僅僅是「寫程式變快了」，而是整個軟體開發的經濟學被重新定義了。',
  },
];

export default slidesData;
