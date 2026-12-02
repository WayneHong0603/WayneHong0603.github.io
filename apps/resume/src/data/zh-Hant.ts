import type { Content } from "./content";

export const zhHant: Content = {
  meta: {
    title: "Wayne Hong — 主任 · AI 應用工程",
    description:
      "架構、開發、交付。Wayne 將複雜的 AI 能力轉化為好用的桌面與網頁應用程式，結合端到端架構、動手實作與技術領導。",
  },
  header: {
    skipLink: "跳到主要內容",
    navLabel: "主選單",
    links: [
      { id: "expertise", title: "關於我" },
      { id: "work", title: "參與過的專案" },
      { id: "journey", title: "我的職涯成長史" },
      { id: "credentials", title: "公司內部專利" },
    ],
    menuOpen: "選單",
    menuClose: "關閉",
    language: "語言",
  },
  hero: {
    eyebrow: "主任．AI 應用工程",
    degree: ["自動化及控制研究所"],
    school: ["國立臺灣科技大學"],
    emailLabel: "信箱",
    locationLabel: "地點",
    portraitAlt: "Wayne Hong",
    tagline: ["架構", "開發", "交付"],
    scrollCue: "向下探索",
  },
  expertise: {
    eyebrow: "關於我",
    about: [
      "獨立完成專案的端到端交付，從 UI/UX 設計、前後端開發與 API 整合，到 CI/CD、封裝與部署；善用 AI 程式輔助工具並建置內部工具，提升團隊效率。",
      "富有創意、個性積極、平易近人的團隊夥伴，擅長清楚溝通；與設計師、PM 及工程師緊密合作，並曾以 Tech Lead 身分帶領 4–6 位工程師的團隊。",
      "曾代表部門參加 Intel DevCup 2022，並榮獲佳作。",
    ],
    evidence: [
      { title: "專業經驗", text: "7年開發AI應用軟體的經驗" },
      { title: "小組 Team Lead", text: "曾作為組長帶領4~6人小組進行開發" },
      { title: "卓越績效", text: "2023&2024年皆獲得Excellent績效" },
    ],
    toolkit: "我的專業技能",
    skillGroups: [
      { title: "跨全端開發", description: "從介面到資料層。" },
      { title: "交付桌面體驗", description: "把產品帶上桌面。" },
      {
        title: "將 AI 接入工作流程",
        description: "把模型能力轉化為實用的互動。",
      },
      { title: "設計與原型", description: "從介面設計到快速成形。" },
      { title: "協作與交付", description: "讓開發流程運作得更好。" },
      { title: "AI 輔助開發", description: "用 AI 開發工具加速交付。" },
    ],
  },
  work: {
    eyebrow: "參與過的專案",
    labels: {
      challenge: "挑戰",
      role: "我的角色與做法",
      outcome: "成果",
    },
    tagsLabel: "專案職責",
    carousel: { slide: "圖片" },
    projects: [
      {
        number: "01",
        name: "AISDetector",
        period: "2022 – 至今",
        headline: "AI 驅動的訊號處理軟體",
        challenge:
          "將大規模訊號處理、AI 推論與結果檢視，整合為好用的桌面應用程式。",
        approach:
          "從零開始規劃應用程式架構，獨立負責資料庫結構、後端服務、前端與桌面封裝。在 Figma 完成整體 UI/UX 設計，並整合由 LLM 驅動的應用程式控制、引導式流程與自動化結果解讀。",
        outcome:
          "減少操作步驟與人工檢視時間。建置訊號視覺化與推論結果檢視流程，整合 AI 服務並最佳化大規模資料處理。",
        responsibilities: [
          "系統架構",
          "LLM 整合",
          "訊號視覺化",
          "UI/UX 設計",
        ],
        shots: [
          {
            alt: "AISDetector 啟動畫面",
          },
          {
            alt: "AISDetector 工作流程編輯畫面，顯示相連的處理與 AI 模型節點",
          },
          {
            alt: "AISDetector 驗證畫面，包含門檻設定、模型指標、結果列表與頻譜圖",
          },
        ],
      },
      {
        number: "03",
        name: "AISVision",
        period: "2020 – 至今",
        headline: "AI 驅動的影像辨識軟體",
        challenge: "讓 AI 影像辨識結果能在互動式應用程式中被實際運用。",
        approach:
          "與設計師、PM 及工程師從零開發此應用程式，並獨立建置其複雜的影像標註功能與工作流程。",
        outcome: "將 AI 服務與推論結果視覺化，整合進標註工作流程。",
        responsibilities: ["影像標註", "AI 服務整合", "結果視覺化"],
        shots: [
          {
            alt: "AISVision 專案頁面，包含專案清單與專案類型選擇",
          },
          {
            alt: "AISVision 驗證畫面，並排比較標準答案與預測影像",
          },
        ],
      },
      {
        number: "02",
        name: "AISVision 365",
        period: "2024 – 至今",
        headline: "AISVision 的雲端網頁版",
        challenge:
          "將 AISVision 帶上網頁，並提供影像辨識工作流程所需的精密標註互動。",
        approach:
          "以 Tech Lead 身分帶領 4–6 位工程師，與設計師及 PM 協作。親自實作核心標註功能：座標轉換、多邊形編輯、批次操作、復原／重做、AI 產生標註的修正，以及工具狀態管理。",
        outcome:
          "為 AISVision 雲端網頁版交付核心標註能力與複雜編輯互動，同時親自參與技術領導。",
        responsibilities: [
          "Tech Lead · 4–6 位工程師",
          "標註工作流程",
          "複雜互動",
          "跨部門交付",
        ],
        shots: [
          {
            alt: "AISVision 365 專案列表頁面",
          },
          {
            alt: "AISVision 365 影像標註畫面，包含類別清單、標註工具列與影像清單",
          },
        ],
      },
      {
        number: "04",
        name: "Dongle Burner",
        period: "2022 – 至今",
        headline: "更新 Dongle 裝置的內部工具",
        challenge: "以重新設計的應用程式，取代舊版 Dongle 裝置更新工具。",
        approach: "獨立負責重建：UI/UX 設計、開發、CI/CD 與發佈。",
        outcome: "供 R&D、QA、客服與維修團隊使用。",
        responsibilities: ["UI/UX 設計", "開發", "CI/CD 與發佈"],
        shots: [
          {
            alt: "Dongle Burner 主畫面，包含燒入產品清單、燒入序號輸入與燒入訊息區",
          },
          {
            alt: "Dongle Burner 燒入進行中的對話框",
          },
        ],
      },
    ],
  },
  journey: {
    eyebrow: "我的職涯成長史",
    tenure: "2019 年 11 月 — 至今",
    currentLabel: "目前階段",
    career: [
      { iso: "2019-11", date: "2019 年 11 月", title: "工程師" },
      { iso: "2022-05", date: "2022 年 5 月", title: "資深工程師" },
      { iso: "2023-07", date: "2023 年 7 月", title: "專員" },
      { iso: "2026-08", date: "2026 年 8 月", title: "主任" },
    ],
  },
  credentials: {
    eyebrow: "公司內部專利",
    leadEyebrow: "專利申請 / 主要發明人",
    contributorEyebrow: "專利申請 / 共同貢獻者",
    leadPatent: "用遞迴擷取與統一介面記錄AI軟體之操作行為",
    patents: [
      "中小型零售商店智能結帳輔助系統",
      "AI協作軟體log分析工具",
      "基於Transformer架構的三維表面重建方法",
      "智慧倉儲空間最佳化輔助系統",
    ],
    patentNote: "此為專利申請案的貢獻；不主張已獲證。",
  },
  contact: {
    heading: { lines: ["有複雜的挑戰嗎？"], accent: "讓我們一起來打造吧！" },
    text: "我非常期待加入貴團隊，也有信心能以自己的專業經歷，為內部帶來實際的改變與成果。",
    tagline: "架構 · 開發 · 交付",
    backToTop: "回到頂端 ↑",
  },
};
