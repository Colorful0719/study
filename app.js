const questions = [
  {
    category: "福祿貝爾與恩物",
    type: "concept",
    question: "福祿貝爾教育思想中，最能表現其「幼兒由內在力量主動發展」觀點的是哪一項？",
    options: ["以遊戲作為幼兒最高發展階段", "以效標參照測驗檢核學習", "以教師統一講解取代探索", "以固定教材進度控制全班"],
    answer: "以遊戲作為幼兒最高發展階段",
    hint: "留意文件中對「遊戲」的說明，遊戲被視為生活與內在原則的自由呈現。",
    explain: "福祿貝爾把遊戲視為兒童發展的重要形式，強調自由、內在原則與生活反映。"
  },
  {
    category: "福祿貝爾與恩物",
    type: "concept",
    question: "福祿貝爾第一恩物「六色球」主要可引導幼兒經驗下列哪些概念？",
    options: ["運動、色彩、方向與節奏", "語音覺識與書寫規則", "效標參照與常模參照", "心理年齡與智力商數"],
    answer: "運動、色彩、方向與節奏",
    hint: "第一恩物的材料是六個彩色毛線球。",
    explain: "第一恩物以球的移動、顏色與方向變化，引導幼兒感知運動、色彩、方向、節奏。"
  },
  {
    category: "福祿貝爾與恩物",
    type: "compare",
    question: "若題目問「生活形式、知識形式、美的形式」，最可能是在考哪一課程模式的教具運用？",
    options: ["福祿貝爾恩物", "直接教學模式", "啟蒙計畫", "河濱街模式"],
    answer: "福祿貝爾恩物",
    hint: "這組語詞常與恩物的排列、建構與美感形式連在一起。",
    explain: "福祿貝爾恩物可展示生活形式、知識形式與美的形式，是教甄常見的辨識點。"
  },
  {
    category: "蒙特梭利與單元教學",
    type: "concept",
    question: "蒙特梭利所稱 0 至 6 歲幼兒特殊的認知方式，最常以哪個概念說明？",
    options: ["吸收性心智", "心理防衛機轉", "計畫工作回顧", "一百種語言"],
    answer: "吸收性心智",
    hint: "0-3 歲偏無意識吸收，3-6 歲偏有意識吸收。",
    explain: "吸收性心智強調幼兒透過環境、感知與實踐高效率地內化經驗。"
  },
  {
    category: "蒙特梭利與單元教學",
    type: "concept",
    question: "蒙特梭利教具製作原則中，哪一項最符合「幼兒可自行發現並修正錯誤」？",
    options: ["可自我校正", "以教師口頭評分為主", "概念抽象化", "教材不可移動"],
    answer: "可自我校正",
    hint: "關鍵在錯誤控制，不是等待教師宣布答案。",
    explain: "蒙氏教具強調錯誤控制與自我校正，使幼兒能在操作中調整。"
  },
  {
    category: "蒙特梭利與單元教學",
    type: "scenario",
    question: "教師示範粉紅塔後退到一旁觀察，只有在幼兒需要時才給予簡潔協助。這最符合蒙氏教師的哪種角色？",
    options: ["準備環境與觀察的輔導者", "全程口述答案的講授者", "以競賽排名為主的評量者", "固定指令控制活動的督導者"],
    answer: "準備環境與觀察的輔導者",
    hint: "文件列出教師角色：準備環境、觀察、監督、示範提示、服務者。",
    explain: "蒙氏教師以環境準備與觀察為核心，在幼兒能自己做的範圍內提供有限協助。"
  },
  {
    category: "蒙特梭利與單元教學",
    type: "concept",
    question: "下列何者不是蒙特梭利教材製作常見原則？",
    options: ["以全班同時競速作答為主要設計", "將概念具體化", "性質易於辨認", "符合兒童身心發展"],
    answer: "以全班同時競速作答為主要設計",
    hint: "蒙氏教具重點是幼兒操作、感官辨識、簡化步驟與自我校正。",
    explain: "競速作答不是蒙氏教具核心。蒙氏重視個別化、操作性、具體化與自我修正。"
  },
  {
    category: "蒙特梭利與單元教學",
    type: "compare",
    question: "單元活動設計中，「孩子數量、年齡分布、性別比例、就學經驗、動作技能」主要屬於哪一階段？",
    options: ["了解幼兒", "選擇參考文獻", "製作測驗常模", "公布活動成果"],
    answer: "了解幼兒",
    hint: "這些資料是設計前先掌握班級狀況。",
    explain: "單元設計先了解幼兒，再選擇主題、設定目標、構思活動與安排日曆。"
  },
  {
    category: "行為後效與班級經營",
    type: "concept",
    question: "在三期後效關聯中，行為之後加入愉快刺激並使行為頻率增加，稱為什麼？",
    options: ["正增強", "負增強", "正懲罰", "負懲罰"],
    answer: "正增強",
    hint: "正代表增加刺激，增強代表行為未來頻率上升。",
    explain: "正增強是在行為後給予愉快刺激，使該行為未來更可能出現。"
  },
  {
    category: "行為後效與班級經營",
    type: "concept",
    question: "行為之後移除或終止嫌惡刺激，使行為頻率增加，稱為什麼？",
    options: ["負增強", "正懲罰", "消弱", "負懲罰"],
    answer: "負增強",
    hint: "負代表移除刺激，增強代表行為增加。",
    explain: "負增強不是處罰，而是透過移除嫌惡刺激來提高行為出現率。"
  },
  {
    category: "行為後效與班級經營",
    type: "scenario",
    question: "學生上課吵鬧後被扣三分鐘下課時間，之後吵鬧頻率降低。這屬於哪一類後效？",
    options: ["負懲罰", "正增強", "負增強", "消弱"],
    answer: "負懲罰",
    hint: "下課時間是愉快刺激，被移除後行為降低。",
    explain: "負懲罰是在問題行為後移除增強物，使該行為未來頻率降低。"
  },
  {
    category: "行為後效與班級經營",
    type: "scenario",
    question: "學生碰到插座被電到，之後不敢再碰。若該行為未來頻率降低，最符合哪個概念？",
    options: ["非制約懲罰物造成的正懲罰", "制約增強物造成的正增強", "反應代價", "自由操作避免"],
    answer: "非制約懲罰物造成的正懲罰",
    hint: "疼痛本身自然引起嫌惡感受。",
    explain: "疼痛屬非制約懲罰物；行為後出現嫌惡刺激並降低行為，是正懲罰。"
  },
  {
    category: "行為後效與班級經營",
    type: "concept",
    question: "過度矯正中，要求學生將被弄亂的環境恢復得比原先更好，屬於哪一型？",
    options: ["復原的過度矯正", "正向練習過度矯正", "後效觀察", "配對刺激評量"],
    answer: "復原的過度矯正",
    hint: "重點在修復損害並讓環境更好。",
    explain: "復原的過度矯正要求當事人修復行為造成的損害，甚至恢復得更完整。"
  },
  {
    category: "河濱街模式",
    type: "concept",
    question: "河濱街課程模式在 1971 年後正式重新命名為哪一取向？",
    options: ["發展互動模式", "直接教學模式", "恩物作業模式", "公共托育模式"],
    answer: "發展互動模式",
    hint: "重點是同時看見兒童發展與人際、環境互動。",
    explain: "河濱街課程模式後來以「發展互動模式」說明其理論與實務取向。"
  },
  {
    category: "河濱街模式",
    type: "concept",
    question: "河濱街模式的理論基礎主要包含心理動力學與下列哪一項？",
    options: ["發展心理學", "純行為主義", "種族優生學", "效率管理學"],
    answer: "發展心理學",
    hint: "文件在理論基礎頁面直接列出兩項。",
    explain: "河濱街模式結合心理動力學與發展心理學，關注情緒、人格、經驗與認知發展。"
  },
  {
    category: "河濱街模式",
    type: "scenario",
    question: "教師蒐集幼兒作品、觀察紀錄，建立個人學習檔案以了解成長、興趣與需要。這最符合河濱街的哪種評量？",
    options: ["檔案式評量", "兩週一次效標參照測驗", "智力年齡換算", "單一刺激偏好評量"],
    answer: "檔案式評量",
    hint: "關鍵字是作品、觀察紀錄、成長與需要。",
    explain: "河濱街評量重視質性資料與個人檔案，用於理解幼兒學習與發展。"
  },
  {
    category: "河濱街模式",
    type: "concept",
    question: "比伯課程與教學原則中，哪一項最能表現河濱街對學習歷程的看法？",
    options: ["思考與感受、想像、行動並行發展", "幼兒應先背誦固定答案再操作", "所有活動須用同一教材同步進行", "評量只採一次性紙筆測驗"],
    answer: "思考與感受、想像、行動並行發展",
    hint: "河濱街重視經驗統整與多元表達。",
    explain: "比伯強調思考是連續歷程，與感受、想像、行動共同發展。"
  },
  {
    category: "皮亞傑與認知發展",
    type: "concept",
    question: "皮亞傑所謂保留概念，最接近下列哪一描述？",
    options: ["在感知變化中掌握不變的規則", "因增強物增加而行為上升", "由教師控制每個教學細節", "以家庭感氛圍促進安全感"],
    answer: "在感知變化中掌握不變的規則",
    hint: "例如水倒入不同杯子，仍掌握水量不變。",
    explain: "保留概念是幼兒能理解外觀改變不必然代表數量、質量或體積改變。"
  },
  {
    category: "皮亞傑與認知發展",
    type: "concept",
    question: "幼兒能依長短、大小或數量做遞增、遞減排列，這是何種運思關鍵行為？",
    options: ["序列", "投射", "反應代價", "昇華"],
    answer: "序列",
    hint: "重點是依照某個標準做邏輯排序。",
    explain: "序列指掌握事物間關係，依特定標準進行邏輯排序。"
  },
  {
    category: "皮亞傑與認知發展",
    type: "concept",
    question: "「重複出現、有規則性的圖案、動作、聲音或事件」在文件中稱為什麼？",
    options: ["型式", "心理防衛", "敏感期", "正懲罰"],
    answer: "型式",
    hint: "可能出現在五官五感或律動活動中。",
    explain: "型式是有規則的反覆刺激，可用於數學、感官與動作學習。"
  },
  {
    category: "華德福教育",
    type: "concept",
    question: "華德福幼教原則中，下列哪一組最符合教學特色？",
    options: ["節奏與重複、榜樣與模仿、做中學", "效標測驗、每日腳本、分科教學", "自我校正、單一目標、粉紅塔", "計畫、工作、回顧"],
    answer: "節奏與重複、榜樣與模仿、做中學",
    hint: "華德福幼兒園重視生活節奏與模仿。",
    explain: "文件列出華德福教學原則：節奏與重複、榜樣與模仿、做中學。"
  },
  {
    category: "華德福教育",
    type: "concept",
    question: "下列哪一項最符合華德福幼兒園環境規劃？",
    options: ["家庭感、美感、混齡班、規律作息", "高密度測驗、分級教材、督學巡課", "只使用標準化塑膠教具", "以電腦互動教材為核心"],
    answer: "家庭感、美感、混齡班、規律作息",
    hint: "文件提到像家的氛圍、溫暖明亮、季節性裝飾。",
    explain: "華德福重視安全歸屬、自然材料、節奏、混齡與美感環境。"
  },
  {
    category: "華德福教育",
    type: "concept",
    question: "格雷諾、萊利與蓋爾曼的計數原則中，「最後一個數詞代表總數」是哪一項？",
    options: ["基數原則", "固定順序原則", "抽象原則", "次序無關原則"],
    answer: "基數原則",
    hint: "重點是最後說出的數詞代表整體數量。",
    explain: "基數原則指計數最後一個標記代表集合項目總數。"
  },
  {
    category: "華德福教育",
    type: "scenario",
    question: "幼兒一邊摸頭、肩、膝，一邊按固定順序數 1 到 10。若每個身體部位只配一個數詞，主要練習哪一原則？",
    options: ["一對一原則", "心理年齡原則", "反應代價原則", "常模參照原則"],
    answer: "一對一原則",
    hint: "每一項目只能被一個數目標記。",
    explain: "一對一原則是計數時每個物件或動作對應一個數詞。"
  },
  {
    category: "高瞻與直接教學",
    type: "concept",
    question: "高瞻課程的每日例行活動核心常被概括為哪一流程？",
    options: ["計畫、工作、回顧", "講解、背誦、測驗", "懲罰、隔離、反應代價", "輸入、常模、排名"],
    answer: "計畫、工作、回顧",
    hint: "流程是先說出活動意圖，再操作，最後描述與反思經驗。",
    explain: "高瞻課程重視幼兒表達意圖、進行活動並回顧反思經驗。"
  },
  {
    category: "高瞻與直接教學",
    type: "concept",
    question: "高瞻課程的「關鍵發展指標」主要特色為何？",
    options: ["可觀察、可評量的關鍵發展指標", "教師每日照本宣科的腳本", "智力測驗的心理年齡", "華德福的節奏活動"],
    answer: "可觀察、可評量的關鍵發展指標",
    hint: "它可轉化為幼兒觀察紀錄。",
    explain: "關鍵發展指標是兒童發展階段中思考、學習與推理的基本要件，可轉化為觀察紀錄。"
  },
  {
    category: "高瞻與直接教學",
    type: "compare",
    question: "高瞻學習角落與蒙特梭利教具環境的差異，下列何者最貼近文件整理？",
    options: ["高瞻偏開放多用途材料，蒙氏偏結構化且單一學習目標", "高瞻只做紙筆測驗，蒙氏只做大團體講述", "兩者都以教師分科腳本為核心", "兩者皆排除幼兒自由選擇"],
    answer: "高瞻偏開放多用途材料，蒙氏偏結構化且單一學習目標",
    hint: "文件直接比較學習角落與準備好的教具環境。",
    explain: "高瞻強調兒童主導、開放探索與材料多用途；蒙氏強調準備環境、結構化材料與明確學習目標。"
  },
  {
    category: "高瞻與直接教學",
    type: "concept",
    question: "直接教學模式的兩個主要規則之一是「在較短時間內教更多」，另一項是什麼？",
    options: ["控制教學中發生的細節", "讓幼兒決定每一個課程目標", "只使用自然材料", "避免所有效標參照測驗"],
    answer: "控制教學中發生的細節",
    hint: "直接教學重視細節控制、課程說明、共同教材與頻繁測驗。",
    explain: "直接教學追蹤模式強調在較短時間教更多，並控制教學細節。"
  },
  {
    category: "高瞻與直接教學",
    type: "concept",
    question: "效標參照測驗與常模參照測驗的主要差異為何？",
    options: ["前者與明確標準比較，後者與群體表現比較", "前者比較同儕，後者比較固定標準", "兩者都只看幼兒作品檔案", "兩者都不能用於教育評量"],
    answer: "前者與明確標準比較，後者與群體表現比較",
    hint: "效標是絕對比較，常模是相對比較。",
    explain: "效標參照是與事先界定的標準比較；常模參照是與整體群體分數比較。"
  },
  {
    category: "高瞻與直接教學",
    type: "scenario",
    question: "偏遠低社經幼兒園要選擇課程模式，若考量長期社會情緒結果與實證研究，文件中的討論較支持哪一方向？",
    options: ["審慎偏向高瞻課程", "只採直接教學且排除家庭參與", "完全取消課程規劃", "只用常模智力測驗分班"],
    answer: "審慎偏向高瞻課程",
    hint: "比較研究提到直接教學在長期犯罪率與情緒障礙比例的風險。",
    explain: "文件討論高瞻、直接教學與一般托育的長期比較，提醒不能只看短期學業表現，也要看長期發展。"
  },
  {
    category: "高瞻與直接教學",
    type: "concept",
    question: "啟蒙計畫的服務重點較接近下列哪一組？",
    options: ["教育、健康、營養與家庭支持", "只重視字母解碼與算術", "只提供藝術工作室", "只進行心理年齡測驗"],
    answer: "教育、健康、營養與家庭支持",
    hint: "對象是 0-5 歲低收入或弱勢家庭。",
    explain: "啟蒙計畫旨在打破貧窮循環，重視教育、健康、營養與家庭支持。"
  },
  {
    category: "瑞吉歐與方案課程",
    type: "concept",
    question: "瑞吉歐取向中，「一百種語言」最接近哪一意涵？",
    options: ["幼兒可用繪畫、雕塑、戲劇等多種符號語言表達", "幼兒必須學會一百種外語", "教師用一百份測驗評估幼兒", "家長每天填寫一百項紀錄"],
    answer: "幼兒可用繪畫、雕塑、戲劇等多種符號語言表達",
    hint: "文件提到符號語言與表徵能力。",
    explain: "瑞吉歐重視幼兒的表徵能力，鼓勵以多種媒材與符號語言表達理解。"
  },
  {
    category: "瑞吉歐與方案課程",
    type: "concept",
    question: "瑞吉歐學校環境設計中，「空間不是背景，而是教學工具」最強調哪一觀點？",
    options: ["環境會傳遞訊息並影響互動與探究", "環境只要便宜即可", "教室越空越能提升標準化表現", "空間安排與學習完全無關"],
    answer: "環境會傳遞訊息並影響互動與探究",
    hint: "文件提到光線、材質、透明度、可移動性。",
    explain: "瑞吉歐把環境視為第三位教師，空間設計會邀請行動、互動與探究。"
  },
  {
    category: "瑞吉歐與方案課程",
    type: "scenario",
    question: "教師讓幼兒研究影子，透過提問、預測、實驗、繪畫與討論呈現發現。這較符合方案課程中的哪一類教學活動？",
    options: ["探查性活動", "反應代價", "效標參照測驗", "固定腳本演練"],
    answer: "探查性活動",
    hint: "關鍵字是提問、預測、假設、探索、實驗、操作。",
    explain: "方案課程的探查性活動強調幼兒主動探索問題，並以多種方式呈現理解。"
  },
  {
    category: "瑞吉歐與方案課程",
    type: "concept",
    question: "方案課程中，成果階段較符合哪一做法？",
    options: ["與兒童、家長與公眾分享，並將答案視為可再探究的主題", "只公布分數排名", "結束後丟棄所有作品", "禁止幼兒比較與討論作品"],
    answer: "與兒童、家長與公眾分享，並將答案視為可再探究的主題",
    hint: "文件提到成果可公開分享，且作品蘊含意義可被研究。",
    explain: "方案課程重視公開分享、多元表現與持續探究，而非一次性標準答案。"
  },
  {
    category: "瑞吉歐與方案課程",
    type: "compare",
    question: "瑞吉歐與蒙特梭利相比，最常被拿來區分的瑞吉歐特徵是哪一項？",
    options: ["以方案、關係、環境與多元表徵建構學習", "以單一教具錯誤控制為核心", "以三小時課業學習為核心", "以六色球和恩物序列為核心"],
    answer: "以方案、關係、環境與多元表徵建構學習",
    hint: "瑞吉歐常見關鍵字：方案課程、關係、環境、一百種語言。",
    explain: "瑞吉歐強調兒童、教師、家長、社區與環境的互動，以及多元符號表徵。"
  },
  {
    category: "語言與社會發展",
    type: "concept",
    question: "嬰兒對同一刺激反覆暴露後注視時間下降，遇到新奇刺激又增加，這稱為什麼？",
    options: ["注視時間的習慣化", "負懲罰", "基數原則", "效標參照"],
    answer: "注視時間的習慣化",
    hint: "常用來觀察尚未有語言的嬰兒如何處理訊息。",
    explain: "習慣化表示對重複刺激反應降低；新奇刺激使注視時間回升，可推測嬰兒辨識差異。"
  },
  {
    category: "語言與社會發展",
    type: "concept",
    question: "依文件整理，約 24 個月幼兒的語言表現較可能是哪一項？",
    options: ["有 200 至 300 詞彙量，能使用簡單或不完整句子", "只能用一個或多個字詞", "有 2100 至 2200 詞彙量", "能重述故事但難回答如何或為何"],
    answer: "有 200 至 300 詞彙量，能使用簡單或不完整句子",
    hint: "12、15、18、21、24、36、48、60 個月各有里程碑。",
    explain: "文件列出 24 個月約有 200-300 詞彙量，能使用簡單或不完整句子。"
  },
  {
    category: "語言與社會發展",
    type: "concept",
    question: "依文件整理，約 60 個月幼兒較可能具備哪項能力？",
    options: ["能遵從三個步驟的指令", "只有 4 至 6 個詞彙", "剛開始用名字指稱自己", "只會以點頭搖頭表達需求"],
    answer: "能遵從三個步驟的指令",
    hint: "60 個月也提到約 2100-2200 詞彙量。",
    explain: "60 個月幼兒語言能力更成熟，可遵從三步驟指令並討論較廣泛內容。"
  },
  {
    category: "語言與社會發展",
    type: "scenario",
    question: "幼兒知道書要從固定方向翻、能辨認書名作者繪圖者，較屬於哪一類能力？",
    options: ["讀寫萌發", "逃脫學習", "心理防衛", "正向練習過度矯正"],
    answer: "讀寫萌發",
    hint: "讀寫萌發包含書本概念、文字方向、符號辨識與初始讀寫經驗。",
    explain: "翻書方向、書本知識與符號辨識都屬讀寫萌發相關表現。"
  },
  {
    category: "綜合比較",
    type: "compare",
    question: "下列哪一組模式與關鍵詞配對最正確？",
    options: ["福祿貝爾：恩物；蒙特梭利：吸收性心智；高瞻：計畫工作回顧", "華德福：關鍵發展指標；瑞吉歐：效標參照；直接教學：一百種語言", "河濱街：六色球；蒙特梭利：追蹤模式；高瞻：粉紅塔", "直接教學：節奏與模仿；華德福：三期後效；瑞吉歐：反應代價"],
    answer: "福祿貝爾：恩物；蒙特梭利：吸收性心智；高瞻：計畫工作回顧",
    hint: "這題考教甄常見的模式關鍵字快速辨識。",
    explain: "恩物、吸收性心智、計畫工作回顧分別是福祿貝爾、蒙氏與高瞻的代表關鍵字。"
  },
  {
    category: "綜合比較",
    type: "compare",
    question: "若考題描述「教師提供每日課程說明、相同教材、兩週一次效標參照測驗」，最可能是哪個模式？",
    options: ["直接教學模式", "瑞吉歐取向", "華德福幼教", "福祿貝爾恩物"],
    answer: "直接教學模式",
    hint: "關鍵是控制細節與效標參照測驗。",
    explain: "直接教學模式重視明確腳本、共同教材、分科教學與頻繁效標參照測驗。"
  },
  {
    category: "綜合比較",
    type: "compare",
    question: "哪一個模式最重視幼兒與家庭、學校、社區、公民共同參與所形成的教育系統？",
    options: ["瑞吉歐取向", "直接教學模式", "蒙特梭利單一教具操作", "行為後效分析"],
    answer: "瑞吉歐取向",
    hint: "文件提到家長、學校、社區、鎮委員會與行政組織。",
    explain: "瑞吉歐強調關係網絡與公共性，家長、教師、社區與行政系統皆參與學前教育。"
  },
  {
    category: "綜合比較",
    type: "scenario",
    question: "考題問某教師在幼兒問題行為後立即要求其反覆練習正確排隊動作，以降低未來插隊。最適合的概念是？",
    options: ["正向練習過度矯正", "吸收性心智", "美的形式", "檔案式評量"],
    answer: "正向練習過度矯正",
    hint: "不是修復環境，而是重複練習正向替代動作。",
    explain: "正向練習過度矯正要求當事人在一定時間內重複練習與問題行為相關的正向行為。"
  },
  {
    category: "綜合比較",
    type: "scenario",
    question: "教師先讓幼兒在水、沙、積木等材料中自由探索，再引導觀察比較並連結概念。這較接近河濱街哪種課程精神？",
    options: ["由開放探索逐步過渡至結構化活動", "以固定腳本直接講授", "以自然疼痛作懲罰物", "以智力年齡決定課程"],
    answer: "由開放探索逐步過渡至結構化活動",
    hint: "比伯原則提到主動參與、生活經驗與開放探索。",
    explain: "河濱街重視幼兒多元經驗、主動參與與教師協助概念統整。"
  },
  {
    category: "綜合比較",
    type: "concept",
    question: "下列何者最符合「避免後效」中的可區辨避免？",
    options: ["學生聽到期限警告後在期限內完成作業，以避免留下補做", "學生已被留下補做後才完成作業離開", "學生得到貼紙後更常舉手", "學生失去點數後減少吵鬧"],
    answer: "學生聽到期限警告後在期限內完成作業，以避免留下補做",
    hint: "可區辨避免有明確警告或區辨刺激。",
    explain: "可區辨避免是個體在警告或期限內表現預期行為，以避免嫌惡刺激出現。"
  },
  {
    category: "綜合比較",
    type: "concept",
    question: "下列何者最符合「自由操作避免」？",
    options: ["學生平時一被交代作業就立刻完成，因此從未收到期限警告", "學生被留下後才補完作業離開", "教師給予糖果後學生更常回答", "幼兒看到新奇圖案注視時間增加"],
    answer: "學生平時一被交代作業就立刻完成，因此從未收到期限警告",
    hint: "自由操作避免沒有明確警告，個體隨時表現預期行為而避免嫌惡刺激。",
    explain: "自由操作避免指當事人不需等警告，持續或隨時做出行為，使嫌惡刺激不發生。"
  },
  {
    category: "綜合比較",
    type: "compare",
    question: "如果題目要求分辨「小團體 6-8 人、操作材料、探索式」與「全班、活動性內容、同步式」，最可能在考哪個模式？",
    options: ["高瞻的小團體與大團體時間", "福祿貝爾第一與第二恩物", "蒙氏敏感期與正常化", "華德福氣質分類"],
    answer: "高瞻的小團體與大團體時間",
    hint: "文件中直接比較小團體與大團體。",
    explain: "高瞻日常例行包含小團體時間與大團體時間，兩者在人數、材料、互動和學習型態上不同。"
  },
  {
    category: "福祿貝爾與恩物",
    type: "matching",
    question: "請將福祿貝爾恩物或作業與其核心概念配對。",
    pairs: [
      { left: "第一恩物：六色球", right: "運動、色彩、方向、節奏" },
      { left: "第二恩物：三體", right: "球體、立方體、圓柱體比較" },
      { left: "第三恩物：分割立方體", right: "整體與部分" },
      { left: "縫紉", right: "點到線的延伸" }
    ],
    hint: "先辨識材料形式，再連結它能呈現的概念。",
    explain: "福祿貝爾恩物常從具體材料出發，引導幼兒認識形體、運動、關係、整體與部分。"
  },
  {
    category: "蒙特梭利與單元教學",
    type: "matching",
    question: "請將蒙特梭利概念與最適切的說明配對。",
    pairs: [
      { left: "吸收性心智", right: "幼兒透過環境與感官經驗高效率內化學習" },
      { left: "敏感期", right: "幼兒對特定能力發展呈現高度重複與投入" },
      { left: "正常化", right: "專心、工作、紀律與社交性逐漸展現" },
      { left: "可自我校正教具", right: "幼兒能在操作中自行發現並修正錯誤" }
    ],
    hint: "蒙氏題常考兒童發展觀、教具原則與教師角色。",
    explain: "蒙特梭利強調兒童內在發展、準備好的環境、具體操作與個別化觀察。"
  },
  {
    category: "行為後效與班級經營",
    type: "matching",
    question: "請將行為後效類型與例子配對。",
    pairs: [
      { left: "正增強", right: "答對後得到稱讚，之後更常舉手" },
      { left: "負增強", right: "完成作業後免於留下補做，之後更快完成" },
      { left: "正懲罰", right: "碰到插座被電到，之後減少觸碰" },
      { left: "負懲罰", right: "吵鬧後被扣下課時間，之後吵鬧減少" }
    ],
    hint: "先判斷刺激是增加或移除，再判斷行為頻率是增加或降低。",
    explain: "增強使行為增加，懲罰使行為降低；正是增加刺激，負是移除刺激。"
  },
  {
    category: "綜合比較",
    type: "matching",
    question: "請將幼教課程模式與代表關鍵詞配對。",
    pairs: [
      { left: "華德福", right: "節奏與重複、榜樣與模仿" },
      { left: "瑞吉歐", right: "一百種語言、環境作為教師" },
      { left: "高瞻", right: "計畫、工作、回顧" },
      { left: "直接教學", right: "控制教學細節、效標參照測驗" }
    ],
    hint: "這類配合題很像教檢教甄的快速辨識題。",
    explain: "不同課程模式各有高頻關鍵詞，考前可先建立對照表，再練情境判斷。"
  },
  {
    category: "綜合比較",
    type: "essay",
    question: "請比較蒙特梭利、高瞻與瑞吉歐三種模式在「環境設計」與「幼兒主動性」上的差異。",
    hint: "可用兩段式回答：第一段比較環境，第二段比較幼兒主動性與教師角色。",
    answer: "參考答題架構：一、蒙特梭利重視準備好的環境與結構化教具，幼兒在自我校正材料中獨立操作，教師主要觀察、示範與提供必要協助。二、高瞻重視學習角落與多用途材料，透過計畫、工作、回顧促進幼兒選擇、操作與反思。三、瑞吉歐將環境視為教學工具或第三位教師，重視光線、材質、互動關係與多元表徵，幼兒透過方案探究與一百種語言展現主動學習。",
    explain: "申論題評分重點：是否能指出三者環境設計的差異、幼兒主動性的來源，以及教師角色的不同。"
  },
  {
    category: "高瞻與直接教學",
    type: "essay",
    question: "若偏遠地區幼兒園需在高瞻與直接教學之間選擇課程模式，請從弱勢幼兒、長期發展、家庭參與與公共成本四面向提出你的建議。",
    hint: "可以先表明立場，再逐點說明選擇理由，也可補充限制與配套。",
    answer: "參考答題架構：建議審慎偏向高瞻，但需搭配教師支持與家長參與。理由包括：一、高瞻源於弱勢幼兒早期介入，重視主動學習與長期發展。二、文件中的長期比較提醒，不能只看短期學業技能，還要考量社會情緒、犯罪率與成人功能。三、偏遠地區需提高家庭與社區參與，高瞻較能納入家長支持與日常觀察。四、公共成本不只看立即教學效率，也要看未來特殊教育、社會福利與犯罪成本可能降低。",
    explain: "申論題評分重點：是否能引用實證決策觀點，並避免只用短期學業表現判斷課程優劣。"
  },
  {
    category: "瑞吉歐與方案課程",
    type: "essay",
    question: "請以「影子探究」為例，設計一段符合瑞吉歐與方案課程精神的幼兒活動，並說明教師如何觀察與記錄。",
    hint: "答案可包含：問題開端、探究活動、多元表徵、分享成果、教師紀錄。",
    answer: "參考答題架構：活動可從「能不能讓影子消失？」開始，引導幼兒提出猜測，接著操作手電筒、自然光、透明或不透明材料，觀察影子大小、方向與消失條件。幼兒可用繪畫、積木、戲劇或口語說明表達發現。教師不急著給標準答案，而是記錄幼兒語言、作品、照片與互動歷程，整理成學習檔案，最後邀請同儕與家長共同觀看成果，延伸新的問題。",
    explain: "申論題評分重點：是否呈現探查性活動、兒童主動提問、多元表徵、公開分享與歷程紀錄。"
  },
  {
    category: "行為後效與班級經營",
    type: "essay",
    question: "請以幼兒園班級情境說明正增強、負增強、正懲罰與負懲罰的差異，並指出運用懲罰時應注意的限制。",
    hint: "建議先定義四個概念，再各舉一例，最後寫倫理與教育限制。",
    answer: "參考答題架構：正增強是在行為後增加愉快刺激，使行為增加，例如整理玩具後獲得稱讚。負增強是在行為後移除嫌惡刺激，使行為增加，例如完成任務後不必補做。正懲罰是在行為後增加嫌惡刺激，使行為降低，例如危險行為後立即制止並承擔後果。負懲罰是在行為後移除增強物，使行為降低，例如吵鬧後暫停部分遊戲權益。使用懲罰時須確認行為未來頻率真的降低，並避免傷害、羞辱與過度控制，宜搭配正向行為教導與增強。",
    explain: "申論題評分重點：是否區分增加或移除刺激、行為增加或降低，並能談到懲罰的倫理與教育限制。"
  },
  {
    category: "卡蜜迪汎思模式",
    type: "concept",
    question: "卡蜜迪汎思模式主要奠基於皮亞傑建構主義，並加入下列哪些理論重點？",
    options: ["柯爾柏格道德發展與塞爾曼角色取替發展", "標準化智力測驗與常模分班", "完全教師主導與直接示範", "華德福氣質分類與優律思美"],
    answer: "柯爾柏格道德發展與塞爾曼角色取替發展",
    hint: "此模式重視兒童如何建構規則、公平與他人觀點。",
    explain: "卡蜜與迪汎思受到皮亞傑影響，也結合道德發展與角色取替，形成以兒童主動建構、同儕互動與規則理解為核心的取向。"
  },
  {
    category: "卡蜜迪汎思模式",
    type: "concept",
    question: "卡蜜迪汎思所稱團體遊戲，必須具備下列哪一組條件？",
    options: ["規則、明確目標、角色關係", "固定教材、教師示範、紙筆測驗", "自由扮演、無規則、無目標", "每日腳本、分科教學、效標測驗"],
    answer: "規則、明確目標、角色關係",
    hint: "團體遊戲不是單純唱跳，也不是教師把測驗包裝成遊戲。",
    explain: "團體遊戲需有規則、明確可見的目標，以及互依、對立或合作等角色關係，才能引發思考、協商與規則建構。"
  },
  {
    category: "卡蜜迪汎思模式",
    type: "concept",
    question: "評估一個團體遊戲好不好，最符合卡蜜迪汎思觀點的是哪一項？",
    options: ["是否有值得思考的挑戰，且幼兒能自己判斷成功", "教師能否快速宣布正確答案", "遊戲是否能最快淘汰輸家", "是否所有幼兒照同一標準玩法完成"],
    answer: "是否有值得思考的挑戰，且幼兒能自己判斷成功",
    hint: "重點不是熱鬧或競賽，而是幼兒是否需要思考、嘗試與判斷。",
    explain: "好的團體遊戲應讓幼兒調整策略、看到行動結果、持續參與，並在同儕互動中發展規則與公平概念。"
  },
  {
    category: "卡蜜迪汎思模式",
    type: "scenario",
    question: "教師設計丟圈遊戲，只問幼兒「你覺得怎樣比較容易套中？」而不直接示範標準動作。這最符合哪一教學原則？",
    options: ["鼓勵主動思考並避免立即提供答案", "用教師權威取代幼兒嘗試", "以排名決定幼兒能力", "將遊戲改成紙筆測驗"],
    answer: "鼓勵主動思考並避免立即提供答案",
    hint: "卡蜜迪汎思教師常是觀察者、調節者，而非裁判或評分者。",
    explain: "此模式重視行動、衝突與重建，教師透過提問與環境安排支持幼兒自行建構策略。"
  },
  {
    category: "卡蜜迪汎思模式",
    type: "concept",
    question: "皮亞傑遊戲發展中，約 0 至 2 歲幼兒反覆搖鈴、敲打、丟球，較屬於哪一類？",
    options: ["練習性遊戲", "象徵性遊戲", "規則性遊戲", "方案課程"],
    answer: "練習性遊戲",
    hint: "此階段重點是感覺動作期的重複動作與技能練習。",
    explain: "練習性遊戲以重複動作與感官動作練習為主，常出現在感覺動作期。"
  },
  {
    category: "卡蜜迪汎思模式",
    type: "concept",
    question: "幼兒扮家家酒、用積木當電話，較屬於皮亞傑哪一類遊戲？",
    options: ["象徵性遊戲", "練習性遊戲", "規則性遊戲", "序列實驗"],
    answer: "象徵性遊戲",
    hint: "重點是用一物代表另一物，並進行想像或角色扮演。",
    explain: "象徵性遊戲常見於前運思期，幼兒會以象徵物模擬現實情境。"
  },
  {
    category: "卡蜜迪汎思模式",
    type: "concept",
    question: "皮亞傑分類概念發展中，幼兒能掌握相同屬性並分上下層級，但尚未理解層級包含，較屬於哪一階段？",
    options: ["非圖形聚集階段", "圖形聚集階段", "理解分類意涵階段", "形式運思階段"],
    answer: "非圖形聚集階段",
    hint: "此階段約 5 至 7 歲，能分類但還不容易做可逆回推。",
    explain: "非圖形聚集階段幼兒已能依相同屬性分類，甚至形成上下層級，但尚未完整理解層級包含。"
  },
  {
    category: "卡蜜迪汎思模式",
    type: "scenario",
    question: "研究者讓兒童比較不同長度木棒，4 至 5 歲幼兒常無法依序排列，5 至 6 歲透過嘗試錯誤，7 歲後才較能整體比較。這最主要在測哪一概念？",
    options: ["序列", "依附", "心理距離", "反應代價"],
    answer: "序列",
    hint: "序列是依特定標準做遞增或遞減排序。",
    explain: "皮亞傑序列實驗用來觀察兒童是否能掌握事物間關係，依邏輯標準排列。"
  },
  {
    category: "卡蜜迪汎思模式",
    type: "scenario",
    question: "在三房間模型中，兒童需要判斷自己與他人因位置不同而看到不同資訊。這主要評量哪種能力？",
    options: ["知覺觀點取替", "唱數能力", "正增強", "基數原則"],
    answer: "知覺觀點取替",
    hint: "關鍵在不同位置看到不同資訊。",
    explain: "知覺觀點取替要求兒童理解他人的視覺經驗可能與自己不同。"
  },
  {
    category: "卡蜜迪汎思模式",
    type: "scenario",
    question: "孩子知道自己看得到被藏起來的物品，但要預測另一位看不到該物品的孩子會怎麼想。這較接近哪一類評量？",
    options: ["概念角色取替", "練習性遊戲", "陌生情境實驗", "效標參照測驗"],
    answer: "概念角色取替",
    hint: "重點是區分自我與他人的知識狀態，並推論他人想法。",
    explain: "概念角色取替評量兒童是否能理解他人可能基於不同資訊、情境或心理因素做出不同判斷。"
  },
  {
    category: "卡蜜迪汎思模式",
    type: "concept",
    question: "關於幼兒說謊與圓謊研究，下列何者較符合文件整理？",
    options: ["8 歲以下兒童通常尚未完全掌握語意與非語言洩漏控制", "3 歲兒童完全不會說謊", "幼兒說謊只與記憶力有關，與心智理論無關", "成人無法從語言陳述辨識幼兒說謊"],
    answer: "8 歲以下兒童通常尚未完全掌握語意與非語言洩漏控制",
    hint: "文件提到語意洩漏控制與年齡差異。",
    explain: "幼兒可能會說謊，但圓謊與控制語言、非語言線索仍不成熟，成人常可從陳述中辨識。"
  },
  {
    category: "卡蜜迪汎思模式",
    type: "compare",
    question: "有建設性的競爭與破壞性的競爭差異，下列何者正確？",
    options: ["有建設性的競爭重視規則理解與持續參與，破壞性的競爭偏向排名與淘汰", "有建設性的競爭只重視贏，破壞性的競爭重視合作", "兩者都應由教師裁判並立即評分", "兩者都不適合幼兒遊戲"],
    answer: "有建設性的競爭重視規則理解與持續參與，破壞性的競爭偏向排名與淘汰",
    hint: "卡蜜迪汎思並非反對所有競爭，而是重視競爭是否促進規則與道德建構。",
    explain: "有建設性的競爭可促進策略調整、同儕協商與公平理解；破壞性的競爭容易變成結果導向與外在評價。"
  },
  {
    category: "卡蜜迪汎思模式",
    type: "matching",
    question: "請將皮亞傑遊戲類型與代表特徵配對。",
    pairs: [
      { left: "練習性遊戲", right: "重複動作與感官動作技能練習" },
      { left: "象徵性遊戲", right: "用象徵物模擬現實並角色扮演" },
      { left: "規則性遊戲", right: "理解規則、遵守規則並重視公平合作" },
      { left: "團體遊戲", right: "具有規則、明確目標與角色關係" }
    ],
    hint: "先抓年齡與遊戲結構，再看是否有規則與角色關係。",
    explain: "卡蜜迪汎思將皮亞傑遊戲觀點轉化為團體遊戲教學，重點在思考挑戰、同儕互動與規則建構。"
  },
  {
    category: "卡蜜迪汎思模式",
    type: "matching",
    question: "請將卡蜜迪汎思團體遊戲類型與主要學習重點配對。",
    pairs: [
      { left: "瞄準遊戲", right: "物理因果、空間與策略調整" },
      { left: "卡牌遊戲", right: "分類、推理與預測他人行動" },
      { left: "追逐遊戲", right: "規則、公平、輪替與社會互動" },
      { left: "背對背合作畫", right: "語言溝通、理解他人訊息與合作" }
    ],
    hint: "不同遊戲類型對應不同發展領域，不只是玩得熱鬧。",
    explain: "團體遊戲能同時觀察幼兒的物理知識、邏輯數學、社會道德與語言合作能力。"
  },
  {
    category: "卡蜜迪汎思模式",
    type: "essay",
    question: "請說明卡蜜迪汎思模式如何透過團體遊戲促進幼兒的認知、社會道德與角色取替能力。",
    hint: "可從遊戲條件、教師角色、同儕衝突與規則協商四點作答。",
    answer: "參考答題架構：卡蜜迪汎思模式以皮亞傑建構主義為基礎，認為幼兒在行動、衝突與重建中發展。團體遊戲需具備規則、明確目標與角色關係，讓幼兒面對值得思考的挑戰，例如調整策略、理解規則、公平輪替與判斷成功。教師不急著示範或裁判，而是觀察、提問、調節，讓幼兒在同儕衝突與協商中理解他人觀點。透過這些歷程，幼兒可發展分類、序列、因果推理、道德規則與角色取替能力。",
    explain: "申論題評分重點：是否連結建構主義、團體遊戲條件、教師角色與同儕互動。"
  },
  {
    category: "金字塔與國際預科證書課程",
    type: "concept",
    question: "金字塔課程模式最初興起於 1990 年代的哪一國家脈絡？",
    options: ["荷蘭移民潮下，促進弱勢與移民幼兒語言和認知發展", "美國直接教學追蹤計畫下，強化分科測驗", "義大利市立幼兒園改革下，強調一百種語言", "德國華德福學校下，強調節奏與模仿"],
    answer: "荷蘭移民潮下，促進弱勢與移民幼兒語言和認知發展",
    hint: "金字塔課程結合遊戲與有系統教學，並重視幼小銜接。",
    explain: "金字塔課程模式源於荷蘭，目標是支持弱勢與移民幼兒的語言、認知發展及入學準備。"
  },
  {
    category: "金字塔與國際預科證書課程",
    type: "concept",
    question: "金字塔課程模式的核心特色，較接近下列哪一項？",
    options: ["結合遊戲活動與有系統教學", "完全排除教師引導", "只重視紙筆測驗", "只採單一智能觀點"],
    answer: "結合遊戲活動與有系統教學",
    hint: "它不是純自由遊戲，也不是純直接講授。",
    explain: "金字塔課程以遊戲、主動學習、方案與連續性活動組織幼兒學習。"
  },
  {
    category: "金字塔與國際預科證書課程",
    type: "concept",
    question: "金字塔課程模式將能力表現概括為哪三類智能？",
    options: ["認知智能、情緒智能、身體智能", "語文智能、音樂智能、自然智能", "流體智能、晶體智能、創造智能", "本我、自我、超我"],
    answer: "認知智能、情緒智能、身體智能",
    hint: "課程圖像以金字塔呈現三類能力，並連結創造力與後設認知。",
    explain: "金字塔課程以認知、情緒與身體智能構成能力表現基礎，並重視創造力與後設認知。"
  },
  {
    category: "金字塔與國際預科證書課程",
    type: "concept",
    question: "心理距離化行動的重點是什麼？",
    options: ["從當下事物延伸思考其代表意義、原因與可能變化", "讓幼兒遠離照顧者以增強獨立", "要求幼兒背誦抽象名詞", "用競賽排名拉開幼兒差距"],
    answer: "從當下事物延伸思考其代表意義、原因與可能變化",
    hint: "可用「見微知著、見樹也見林」理解。",
    explain: "心理距離強調幼兒不只看眼前物件本身，也能思考其代表什麼、為什麼、如果改變會如何。"
  },
  {
    category: "金字塔與國際預科證書課程",
    type: "concept",
    question: "金字塔課程中的幼兒學習歷程由低到高可概括為哪三層？",
    options: ["基礎層級、創造力層級、後設認知層級", "感覺層級、懲罰層級、排名層級", "依附層級、分離層級、淘汰層級", "教師層級、教材層級、測驗層級"],
    answer: "基礎層級、創造力層級、後設認知層級",
    hint: "基礎層級偏理解、模仿與複製；高層級重視策略掌握。",
    explain: "金字塔課程把學習歷程看成從理解模仿，到應用轉化，再到策略掌握與後設認知。"
  },
  {
    category: "金字塔與國際預科證書課程",
    type: "concept",
    question: "依附理論中的「安全堡壘」最能說明哪一現象？",
    options: ["照顧者在場時兒童較能探索，分離時會尋求靠近", "幼兒必須完全避免探索", "教師用測驗控制幼兒行為", "兒童只依同儕建立安全感"],
    answer: "照顧者在場時兒童較能探索，分離時會尋求靠近",
    hint: "安全依附是兒童安全感與人際關係的基礎。",
    explain: "安全依附使兒童能以照顧者作為安全基地，安心探索環境；分離或威脅時則啟動靠近照顧者的系統。"
  },
  {
    category: "金字塔與國際預科證書課程",
    type: "concept",
    question: "鮑比的內在運作模式主要由什麼形成？",
    options: ["日常照顧互動長期內化而形成的自我與他人模式", "幼兒一次智力測驗結果", "教師單次口頭獎懲", "同儕競賽排名"],
    answer: "日常照顧互動長期內化而形成的自我與他人模式",
    hint: "它會影響人格、人際關係與情緒調節。",
    explain: "內在運作模式來自照顧者是否敏感、可靠、可預測，並影響兒童是否覺得自己值得被愛、他人值得信賴。"
  },
  {
    category: "金字塔與國際預科證書課程",
    type: "concept",
    question: "維高斯基近側發展區在學習歷程檔案中的應用，最適合記錄哪一件事？",
    options: ["幼兒透過誰的提示、合作或示範完成了原本無法獨立完成的任務", "幼兒在常模測驗中的排名", "幼兒犯錯後被扣除多少遊戲時間", "幼兒是否完全不需要成人互動"],
    answer: "幼兒透過誰的提示、合作或示範完成了原本無法獨立完成的任務",
    hint: "近側發展區介於實際發展狀況與超出潛力區之間。",
    explain: "近側發展區重視幼兒在他人協助下可達成的能力，也可追蹤之後是否內化為獨立能力。"
  },
  {
    category: "金字塔與國際預科證書課程",
    type: "compare",
    question: "單元教學與方案教學相比，下列何者正確？",
    options: ["單元教學多由教師預先計畫，方案教學較透過形成性評估與共同商議發展", "單元教學一定較長，方案教學一定較短", "單元教學只做學習檔案，方案教學只看課程進度", "兩者完全沒有差異"],
    answer: "單元教學多由教師預先計畫，方案教學較透過形成性評估與共同商議發展",
    hint: "文件以活動內容、目標、任務、時間與評量比較兩者。",
    explain: "單元教學偏教師預先計畫、對應活動與能力表現；方案教學偏歷程發展、學生分工或自由選擇、學習歷程檔案。"
  },
  {
    category: "金字塔與國際預科證書課程",
    type: "concept",
    question: "國際預科證書課程模式的教育理念較強調下列哪一組？",
    options: ["國際觀、博愛精神、批判思考、創意思考與文化包容", "單一國族文化、服從、背誦與淘汰", "只追求幼兒短期學科分數", "只訓練單一語言能力"],
    answer: "國際觀、博愛精神、批判思考、創意思考與文化包容",
    hint: "此課程希望培養共創更美好與和平世界的人。",
    explain: "國際預科證書課程重視國際理解、知識、好奇心、批判與創造思考、多語能力、文化包容與同情心。"
  },
  {
    category: "金字塔與國際預科證書課程",
    type: "concept",
    question: "布魯納螺旋形課程中的三種認知活動表徵，依序為何？",
    options: ["動作表徵、圖像表徵、符號表徵", "懲罰表徵、增強表徵、消弱表徵", "依附表徵、分離表徵、抗拒表徵", "分類表徵、序列表徵、保留表徵"],
    answer: "動作表徵、圖像表徵、符號表徵",
    hint: "可想成先操作實物，再操作圖像，最後操作符號或表徵。",
    explain: "螺旋形課程重視繼續性與順序性，認知活動可由動作表徵進到圖像表徵，再進到符號表徵。"
  },
  {
    category: "金字塔與國際預科證書課程",
    type: "matching",
    question: "請將金字塔課程概念與說明配對。",
    pairs: [
      { left: "遊戲活動", right: "以遊戲引發參與與經驗" },
      { left: "主動學習", right: "讓幼兒探索、選擇與發現" },
      { left: "方案", right: "圍繞主題進行較完整的探究" },
      { left: "連續性活動", right: "依順序安排逐步累積的學習任務" }
    ],
    hint: "金字塔課程不是單一活動，而是由不同活動型態組織學習。",
    explain: "金字塔課程透過遊戲、主動學習、方案與連續性活動，兼顧探索與系統化教學。"
  },
  {
    category: "金字塔與國際預科證書課程",
    type: "matching",
    question: "請將理論概念與其核心意義配對。",
    pairs: [
      { left: "安全堡壘", right: "安全依附支持兒童探索與回到照顧者身邊" },
      { left: "內在運作模式", right: "兒童內化自己是否值得被愛與他人是否可靠" },
      { left: "心理距離", right: "從眼前事物延伸思考代表意義與可能變化" },
      { left: "近側發展區", right: "在他人協助下可達成但尚未獨立完成的能力範圍" }
    ],
    hint: "四個概念都能用來解釋幼兒如何從互動中發展。",
    explain: "金字塔與相關課程理論整合依附、心理距離、多元智能、認知發展與社會文化建構觀點。"
  },
  {
    category: "金字塔與國際預科證書課程",
    type: "essay",
    question: "請說明金字塔課程模式如何回應弱勢與移民幼兒的語言、認知與入學準備需求。",
    hint: "可從起源、理論背景、活動型態、學習層級與教師支持作答。",
    answer: "參考答題架構：金字塔課程源於荷蘭移民潮脈絡，目的在促進弱勢與移民幼兒的語言、認知與幼小銜接。它結合遊戲與有系統教學，透過遊戲活動、主動學習、方案與連續性活動安排學習。理論上整合依附、心理距離、多元智能、皮亞傑認知發展與維高斯基社會文化建構。教師可在低層次創造環境，中層次參與，高層次提供指導，使幼兒從理解模仿進到應用轉化，再發展策略掌握與後設認知。",
    explain: "申論題評分重點：是否能連結弱勢脈絡、系統教學與遊戲、三類智能、心理距離與教師支持。"
  },
  {
    category: "金字塔與國際預科證書課程",
    type: "essay",
    question: "請比較國際預科證書課程與金字塔課程模式在教育目標與課程組織上的差異。",
    hint: "可先寫兩者共同重視整全發展，再分別說明國際觀與入學準備的差異。",
    answer: "參考答題架構：兩者都重視幼兒整全發展，但教育目標與課程組織重點不同。國際預科證書課程強調國際觀、博愛精神、文化包容、批判思考、創意思考、多語能力與和平世界的公民素養，課程常以探究與跨文化理解為核心。金字塔課程則源於荷蘭弱勢與移民幼兒教育需求，重視語言、認知、情緒與身體智能，透過遊戲、主動學習、方案與連續性活動支持入學準備。若用於幼兒園現場，前者適合討論全球素養與文化界線，後者適合設計系統化支持弱勢幼兒的學習路徑。",
    explain: "申論題評分重點：是否能分辨國際素養取向與弱勢幼小銜接取向，並說明課程組織方式。"
  },
  {
    category: "卡蜜迪汎思模式",
    type: "compare",
    question: "【歷屆題型改寫】下列何者最不適合視為卡蜜迪汎思模式的理論背景？",
    options: ["兒童順應自然且成人盡量不介入的浪漫主義觀點", "皮亞傑建構主義", "柯爾柏格道德發展論", "塞爾曼角色取替發展論"],
    answer: "兒童順應自然且成人盡量不介入的浪漫主義觀點",
    hint: "此模式的關鍵是建構主義、道德發展與角色取替，不是單純放任自然發展。",
    explain: "卡蜜迪汎思模式強調兒童在行動、衝突、同儕互動與規則協商中建構知識與道德。來源題型：參考 106 年中區策略聯盟幼兒園教師甄試，卡蜜迪汎思模式理論背景題。"
  },
  {
    category: "華德福教育",
    type: "compare",
    question: "【歷屆題型改寫】下列哪一組最符合華德福幼兒教育階段的課程重點？",
    options: ["鼓勵探索、模仿與創造性遊戲；重視規律作息與節奏", "大量紙筆練習；以智能測驗作為主要評量", "每日分科教學；兩週一次效標參照測驗", "以教具自我校正；強調單一學習目標"],
    answer: "鼓勵探索、模仿與創造性遊戲；重視規律作息與節奏",
    hint: "華德福幼教常考關鍵詞：節奏、重複、榜樣、模仿、自然材料與家庭感。",
    explain: "華德福幼兒教育重視節奏與重複、榜樣與模仿、做中學，並透過環境與生活秩序支持幼兒。來源題型：參考 106 年中區策略聯盟幼兒園教師甄試，華德福幼教特色題。"
  },
  {
    category: "蒙特梭利與單元教學",
    type: "scenario",
    question: "【歷屆題型改寫】教師尊重幼兒自由選擇工作，同時也重視結構、秩序、自律與服從。這最符合哪一課程模式？",
    options: ["蒙特梭利課程模式", "直接教學模式", "瑞吉歐取向", "華德福教育"],
    answer: "蒙特梭利課程模式",
    hint: "蒙氏不是完全放任自由，而是在準備好的環境中培養自主與自律。",
    explain: "蒙特梭利重視準備好的環境、教具操作、自由與秩序，教師以觀察、示範與必要協助支持幼兒。來源題型：參考 105 年臺北市公幼教師甄試，蒙特梭利課程模式敘述題。"
  },
  {
    category: "皮亞傑與認知發展",
    type: "scenario",
    question: "【歷屆題型改寫】甲幼兒反覆用玩具槌敲打，乙幼兒拿筆假裝針筒替娃娃打針。依遊戲的認知觀點，兩者分別屬於哪一類遊戲？",
    options: ["甲：練習性遊戲；乙：象徵性遊戲", "甲：象徵性遊戲；乙：規則性遊戲", "甲：規則性遊戲；乙：練習性遊戲", "甲：方案遊戲；乙：團體遊戲"],
    answer: "甲：練習性遊戲；乙：象徵性遊戲",
    hint: "反覆動作偏練習性；以一物代表另一物偏象徵性。",
    explain: "練習性遊戲著重感官動作的反覆練習；象徵性遊戲則用物件或角色模擬現實。來源題型：參考 105 年臺北市公幼教師甄試，遊戲認知分類題。"
  },
  {
    category: "瑞吉歐與方案課程",
    type: "scenario",
    question: "【歷屆題型改寫】班級菜園出現菜蟲，若要促進幼兒探究，哪一種提問最適合？",
    options: ["幼兒提出：可以怎麼預防菜蟲？", "老師問：菜園種了哪幾種菜？", "老師說：請大家照著學習單圈答案", "老師問：今天誰最快找到答案？"],
    answer: "幼兒提出：可以怎麼預防菜蟲？",
    hint: "探究性問題通常能引發預測、假設、蒐集資料、嘗試與驗證。",
    explain: "方案課程與探究活動重視幼兒主動提問、預測、探索與操作，而非只回憶事實。來源題型：參考 105 年臺北市公幼教師甄試，探究性問題題型。"
  },
  {
    category: "河濱街模式",
    type: "concept",
    question: "【歷屆題型改寫】關於幼兒學習評量，下列何者最符合課程本位與形成性評量精神？",
    options: ["評量是課程規劃的一環，可用觀察、作品與歷程資料改善教學", "形成性評量只能在主題課程結束後進行", "評量結果不應提供家長，以免家長理解幼兒學習", "總結性評量應以單次紙筆測驗為主"],
    answer: "評量是課程規劃的一環，可用觀察、作品與歷程資料改善教學",
    hint: "河濱街、瑞吉歐與方案課程都很重視歷程資料與檔案式評量。",
    explain: "幼兒評量宜採課程本位觀點，透過觀察紀錄、作品與學習歷程理解幼兒並調整教學。來源題型：參考 105 年臺北市公幼教師甄試，幼兒學習評量題。"
  },
  {
    category: "蒙特梭利與單元教學",
    type: "concept",
    question: "【歷屆題型改寫】教師在郵差主題中，依序介紹古代馬匹傳信、飛鴿傳書、現代車輛與電子郵件，主要運用哪一種課程內容組織原則？",
    options: ["程序性", "統整性", "銜接性", "隨機性"],
    answer: "程序性",
    hint: "題幹重點是依時間或程序安排內容。",
    explain: "程序性組織強調依事件、步驟、歷程或時間順序安排課程內容。來源題型：參考 105 年臺北市公幼教師甄試，課程內容組織原則題。"
  },
  {
    category: "瑞吉歐與方案課程",
    type: "concept",
    question: "【歷屆題型改寫】若教師隨著主題發展，讓幼兒自行討論、規劃並調整學習情境布置，較屬於學習情境規劃的哪一種表現？",
    options: ["較高層次的共同建構", "最低層次的單向布置", "與課程無關的裝飾", "只為教師評鑑而設計"],
    answer: "較高層次的共同建構",
    hint: "幼兒參與規劃與調整，比教師單向張貼素材更能反映主動學習。",
    explain: "讓幼兒參與學習情境的討論、規劃與調整，能反映課程發展與幼兒主動建構。來源題型：參考 105 年臺北市公幼教師甄試，合宜學習情境規劃題。"
  },
  {
    category: "金字塔與國際預科證書課程",
    type: "scenario",
    question: "【歷屆題型改寫】教師記錄幼兒「自己能完成什麼」、「在同儕提示下完成什麼」、「即使協助仍暫時無法完成什麼」。這最能對應哪一理論概念？",
    options: ["近側發展區", "負增強", "象徵性遊戲", "基數原則"],
    answer: "近側發展區",
    hint: "重點是區分獨立完成、協助後完成，以及超出目前能力的任務。",
    explain: "近側發展區可用於學習歷程檔案，記錄幼兒在成人或同儕協助下可達成的能力。來源題型：參考教師資格考素養導向題型中重視情境判讀與教學應用的方向。"
  },
  {
    category: "綜合比較",
    type: "matching",
    question: "【歷屆題型改寫】請將歷屆題常見關鍵詞與對應簡報章節配對。",
    pairs: [
      { left: "卡蜜迪汎思模式理論背景", right: "建構主義、道德發展、角色取替" },
      { left: "華德福幼教特色", right: "節奏規律、模仿、創造性遊戲" },
      { left: "蒙特梭利課程模式", right: "自由、秩序、自律與準備好的環境" },
      { left: "方案課程探究問題", right: "幼兒主動提問、預測與驗證" }
    ],
    hint: "這題把歷屆題常見問法整理成考前快速對照。",
    explain: "歷屆題常用關鍵詞辨識課程模式，考前可把題幹語彙對應到簡報章節。來源題型：整理自 105 臺北市公幼與 106 中區策略聯盟幼教甄試相關題型。"
  }
];

const categorySelect = document.querySelector("#categorySelect");
const typeSelect = document.querySelector("#typeSelect");
const countSelect = document.querySelector("#countSelect");
const hintSelect = document.querySelector("#hintSelect");
const shuffleOptionsInput = document.querySelector("#shuffleOptions");
const startBtn = document.querySelector("#startBtn");
const resetBtn = document.querySelector("#resetBtn");
const emptyState = document.querySelector("#emptyState");
const questionView = document.querySelector("#questionView");
const resultView = document.querySelector("#resultView");
const categoryTag = document.querySelector("#categoryTag");
const typeTag = document.querySelector("#typeTag");
const questionIndex = document.querySelector("#questionIndex");
const questionText = document.querySelector("#questionText");
const optionList = document.querySelector("#optionList");
const hintBox = document.querySelector("#hintBox");
const explainBox = document.querySelector("#explainBox");
const hintBtn = document.querySelector("#hintBtn");
const answerBtn = document.querySelector("#answerBtn");
const nextBtn = document.querySelector("#nextBtn");
const scoreText = document.querySelector("#scoreText");
const progressBar = document.querySelector("#progressBar");
const progressText = document.querySelector("#progressText");
const resultSummary = document.querySelector("#resultSummary");
const reviewList = document.querySelector("#reviewList");
const againBtn = document.querySelector("#againBtn");

const typeLabels = {
  concept: "概念辨識",
  scenario: "情境應用",
  compare: "比較分析",
  matching: "配合題",
  essay: "申論題"
};

let session = {
  items: [],
  index: 0,
  correct: 0,
  answered: false,
  currentOptions: [],
  selected: "",
  history: []
};

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function setupCategories() {
  const categories = ["全部章節", ...new Set(questions.map((item) => item.category))];
  categorySelect.innerHTML = categories.map((category) => `<option value="${category}">${category}</option>`).join("");
}

function getFilteredQuestions() {
  const category = categorySelect.value;
  const type = typeSelect.value;
  return questions.filter((item) => {
    const categoryMatched = category === "全部章節" || item.category === category;
    const typeMatched = type === "all" || item.type === type;
    return categoryMatched && typeMatched;
  });
}

function startSession() {
  const filtered = getFilteredQuestions();
  const count = Number(countSelect.value);
  const picked = shuffle(filtered).slice(0, Math.min(count, filtered.length));
  session = {
    items: picked,
    index: 0,
    correct: 0,
    answered: false,
    currentOptions: [],
    selected: "",
    history: []
  };
  localStorage.setItem("preschoolQuizSettings", JSON.stringify({
    category: categorySelect.value,
    type: typeSelect.value,
    count: countSelect.value,
    hint: hintSelect.value,
    shuffleOptions: shuffleOptionsInput.checked
  }));
  emptyState.classList.add("hidden");
  resultView.classList.add("hidden");
  questionView.classList.remove("hidden");
  renderQuestion();
}

function renderQuestion() {
  if (session.index >= session.items.length) {
    renderResult();
    return;
  }

  const item = session.items[session.index];
  session.answered = false;
  session.selected = "";
  session.currentOptions = item.options
    ? (shuffleOptionsInput.checked ? shuffle(item.options) : [...item.options])
    : [];

  categoryTag.textContent = item.category;
  typeTag.textContent = typeLabels[item.type];
  questionIndex.textContent = `第 ${session.index + 1} / ${session.items.length} 題`;
  questionText.textContent = item.question;
  hintBox.textContent = item.hint;
  explainBox.textContent = item.type === "essay" ? item.answer : item.explain;
  hintBox.classList.add("hidden");
  explainBox.classList.add("hidden");
  hintBtn.disabled = hintSelect.value === "off";
  answerBtn.disabled = false;
  nextBtn.textContent = session.index === session.items.length - 1 ? "完成" : "下一題";

  optionList.innerHTML = "";
  if (item.type === "matching") {
    renderMatchingQuestion(item);
    answerBtn.textContent = "核對答案";
  } else if (item.type === "essay") {
    renderEssayQuestion(item);
    answerBtn.textContent = "看參考答案";
  } else {
    renderChoiceQuestion(item);
    answerBtn.textContent = "看解析";
  }
  updateStats();
}

function renderChoiceQuestion(item) {
  session.currentOptions.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.type = "button";
    btn.innerHTML = `<span class="option-key">${String.fromCharCode(65 + index)}</span><span>${option}</span>`;
    btn.addEventListener("click", () => selectOption(option));
    optionList.appendChild(btn);
  });
}

function renderMatchingQuestion(item) {
  const list = document.createElement("div");
  list.className = "matching-list";
  const rightOptions = shuffleOptionsInput.checked ? shuffle(item.pairs.map((pair) => pair.right)) : item.pairs.map((pair) => pair.right);
  item.pairs.forEach((pair, index) => {
    const row = document.createElement("div");
    row.className = "matching-row";
    row.dataset.answer = pair.right;
    row.innerHTML = `
      <div class="matching-left">${index + 1}. ${pair.left}</div>
      <label>
        配對答案
        <select data-match-index="${index}">
          <option value="">請選擇</option>
          ${rightOptions.map((right) => `<option value="${right}">${right}</option>`).join("")}
        </select>
      </label>
    `;
    list.appendChild(row);
  });
  optionList.appendChild(list);
}

function renderEssayQuestion() {
  const box = document.createElement("div");
  box.className = "essay-box";
  box.innerHTML = `
    <label>
      你的申論草稿
      <textarea id="essayInput" placeholder="請用繁體中文作答。建議先列出關鍵概念，再寫成完整段落。"></textarea>
    </label>
  `;
  optionList.appendChild(box);
}

function selectOption(option) {
  if (session.answered) return;
  const item = session.items[session.index];
  session.answered = true;
  session.selected = option;
  const isCorrect = option === item.answer;
  if (isCorrect) session.correct += 1;
  session.history.push({
    question: item.question,
    category: item.category,
    selected: option,
    answer: item.answer,
    correct: isCorrect,
    explain: item.explain
  });
  markOptions();
  explainBox.classList.remove("hidden");
  updateStats();
}

function markOptions() {
  const item = session.items[session.index];
  if (item.type === "matching") {
    markMatching();
    return;
  }
  [...optionList.children].forEach((btn) => {
    const text = btn.querySelector("span:last-child").textContent;
    btn.classList.toggle("selected", text === session.selected);
    btn.classList.toggle("correct", text === item.answer);
    btn.classList.toggle("wrong", text === session.selected && text !== item.answer);
  });
}

function markMatching() {
  optionList.querySelectorAll(".matching-row").forEach((row) => {
    const select = row.querySelector("select");
    const matched = select.value === row.dataset.answer;
    row.classList.toggle("correct", matched);
    row.classList.toggle("wrong", Boolean(select.value) && !matched);
    select.disabled = true;
  });
}

function showHint() {
  if (hintSelect.value === "afterAttempt" && !session.answered) {
    hintBox.textContent = "請先選一個答案，再查看提示。";
  } else {
    hintBox.textContent = session.items[session.index].hint;
  }
  hintBox.classList.remove("hidden");
}

function revealAnswer() {
  if (!session.answered) {
    const item = session.items[session.index];
    session.answered = true;
    if (item.type === "matching") {
      handleMatchingAnswer(item);
      return;
    }
    if (item.type === "essay") {
      handleEssayAnswer(item);
      return;
    }
    session.selected = "";
    session.history.push({
      question: item.question,
      category: item.category,
      type: item.type,
      selected: "未作答",
      answer: item.answer,
      correct: false,
      explain: item.explain
    });
  }
  markOptions();
  explainBox.classList.remove("hidden");
  updateStats();
}

function handleMatchingAnswer(item) {
  const rows = [...optionList.querySelectorAll(".matching-row")];
  const selectedPairs = rows.map((row, index) => {
    const select = row.querySelector("select");
    const selected = select.value || "未選擇";
    return {
      label: item.pairs[index].left,
      selected,
      answer: row.dataset.answer,
      correct: selected === row.dataset.answer
    };
  });
  const correctCount = selectedPairs.filter((pair) => pair.correct).length;
  const isCorrect = correctCount === item.pairs.length;
  if (isCorrect) session.correct += 1;
  session.selected = selectedPairs.map((pair) => `${pair.label} → ${pair.selected}`).join("；");
  session.history.push({
    question: item.question,
    category: item.category,
    type: item.type,
    selected: session.selected,
    answer: item.pairs.map((pair) => `${pair.left} → ${pair.right}`).join("；"),
    correct: isCorrect,
    explain: `${item.explain} 本題配對答對 ${correctCount} / ${item.pairs.length} 組。`
  });
  markMatching();
  explainBox.textContent = `${item.explain} 本題配對答對 ${correctCount} / ${item.pairs.length} 組。`;
  explainBox.classList.remove("hidden");
  updateStats();
}

function handleEssayAnswer(item) {
  const essayInput = document.querySelector("#essayInput");
  const content = essayInput?.value.trim() || "未作答";
  session.selected = content;
  session.history.push({
    question: item.question,
    category: item.category,
    type: item.type,
    selected: content,
    answer: item.answer,
    correct: true,
    explain: item.explain
  });
  session.correct += 1;
  if (essayInput) essayInput.disabled = true;
  explainBox.textContent = `${item.answer}\n\n${item.explain}`;
  explainBox.classList.remove("hidden");
  updateStats();
}

function nextQuestion() {
  if (!session.answered) {
    revealAnswer();
    return;
  }
  session.index += 1;
  renderQuestion();
}

function renderResult() {
  questionView.classList.add("hidden");
  resultView.classList.remove("hidden");
  const total = session.items.length;
  const rate = total ? Math.round((session.correct / total) * 100) : 0;
  resultSummary.textContent = `本次答對 ${session.correct} 題，共 ${total} 題，正答率 ${rate}%。`;
  reviewList.innerHTML = session.history.map((item, index) => {
    const state = item.type === "essay" ? "已完成" : item.correct ? "答對" : "需複習";
    const answerLabel = item.type === "essay" ? "參考答案" : "正確答案";
    return `
      <div class="review-item">
        <p><strong>${index + 1}. ${state}</strong>｜${item.category}</p>
        <p>${item.question}</p>
        <p>你的答案：${item.selected}</p>
        <p>${answerLabel}：${item.answer}</p>
        <p>${item.explain}</p>
      </div>
    `;
  }).join("");
  updateStats(true);
}

function updateStats(done = false) {
  const total = session.items.length;
  const answered = session.history.length;
  scoreText.textContent = `${session.correct} / ${answered}`;
  const percent = total ? Math.round((answered / total) * 100) : 0;
  progressBar.style.width = `${percent}%`;
  progressText.textContent = done
    ? `完成 ${total} 題`
    : total
      ? `已作答 ${answered} 題，尚餘 ${Math.max(total - answered, 0)} 題`
      : "尚未開始";
}

function resetAll() {
  localStorage.removeItem("preschoolQuizSettings");
  categorySelect.value = "全部章節";
  typeSelect.value = "all";
  countSelect.value = "20";
  hintSelect.value = "free";
  shuffleOptionsInput.checked = true;
  session = { items: [], index: 0, correct: 0, answered: false, currentOptions: [], selected: "", history: [] };
  questionView.classList.add("hidden");
  resultView.classList.add("hidden");
  emptyState.classList.remove("hidden");
  updateStats();
}

function restoreSettings() {
  const raw = localStorage.getItem("preschoolQuizSettings");
  if (!raw) return;
  try {
    const settings = JSON.parse(raw);
    categorySelect.value = settings.category || "全部章節";
    typeSelect.value = settings.type || "all";
    countSelect.value = settings.count || "20";
    hintSelect.value = settings.hint || "free";
    shuffleOptionsInput.checked = settings.shuffleOptions !== false;
  } catch {
    localStorage.removeItem("preschoolQuizSettings");
  }
}

startBtn.addEventListener("click", startSession);
resetBtn.addEventListener("click", resetAll);
hintBtn.addEventListener("click", showHint);
answerBtn.addEventListener("click", revealAnswer);
nextBtn.addEventListener("click", nextQuestion);
againBtn.addEventListener("click", startSession);

document.addEventListener("keydown", (event) => {
  const key = event.key.toUpperCase();
  const optionIndex = key.charCodeAt(0) - 65;
  if (optionIndex >= 0 && optionIndex < session.currentOptions.length && !session.answered) {
    selectOption(session.currentOptions[optionIndex]);
  }
  if (event.key === "Enter" && session.items.length) {
    nextQuestion();
  }
});

setupCategories();
restoreSettings();
updateStats();
