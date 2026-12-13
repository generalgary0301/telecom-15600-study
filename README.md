# 通信技術（電信線路）甲級 讀書網站

15600 通信技術（電信線路）甲級技術士 個人讀書網站：術科白板講解（110 題）、公式總整理（101 條）、CASIO fx-82SOLARⅡ 線上計算機、類題橋接、陪考計畫、隨機抽題，以及學科題庫（1,557 題）、100 分鐘擬真模擬考與法規／計算異常總覽。

網站：https://generalgary0301.github.io/telecom-15600-study/

- 題目文字逐字取自原檔，請勿手改。
- 進度（會／不會、公式背誦、讀完的課、考試日期、學科模擬考紀錄）自動存在瀏覽器 localStorage；「我的紀錄 → 進度碼」可備份到別台裝置。

## 開發

```bash
npm install
npm run dev      # 本機預覽
npm run build    # 產生 dist/
npm run deploy   # 建置並推到 gh-pages 分支（GitHub Pages）
```

`src/grok-canvas.tsx` 是原本 Grok Bot 頁面元件（grok/canvas）的獨立實作，透過 vite.config.ts 與 tsconfig 的別名對應。
