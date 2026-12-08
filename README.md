# 羅美棠 Mia｜3D / 2D 美術與遊戲開發作品集網站

本資料夾為純靜態個人求職作品集網站（HTML + CSS + Vanilla JS），所有圖片已壓縮為 WebP、特效與 Spine 動圖已最佳化為輕量 MP4 循環（全站僅約 16 MB），可直接部署至 **GitHub Pages**，不需任何建置工具。

---

## 如何上傳到 GitHub Pages（3 步驟）

1. 在 GitHub 建立一個新的公開儲存庫（Repository），例如：`mia-portfolio`（或若想用主網域 `https://<你的帳號>.github.io`，則命名為 `<你的帳號>.github.io`）。
2. 在本資料夾（`d:\文件\作品集\portfolio-site`）開啟終端機，執行以下指令推送：
   ```bash
   git init
   git add .
   git commit -m "feat: launch Mia 3D & 2D portfolio website"
   git branch -M main
   git remote add origin https://github.com/<你的帳號>/<你的Repository名稱>.git
   git push -u origin main
   ```
3. 回到 GitHub 儲存庫頁面 → **Settings** → **Pages** → **Build and deployment**：
   - Source 選擇 `Deploy from a branch`
   - Branch 選擇 `main`、資料夾選擇 `/ (root)` → 按下 **Save**
   - 等待約 1–2 分鐘，頁面頂端即會出現您的正式網址！

> **提示**：請只推送 `portfolio-site` 這個資料夾，不要把外層 6 GB 的原始素材資料夾一起加入 Git。

---

## 日後如何新增或修改作品？

所有作品清單、經歷與聯絡資訊都集中在 `scripts/data.js`：
- **新增圖片**：將圖片（建議轉為 `.webp` 或 `.jpg`、英文小寫檔名）放進 `assets/images/`，再到 `scripts/data.js` 的 `items` 陣列中新增一筆 `type: "image"` 的物件。
- **新增 YouTube 影片**：只需在 `scripts/data.js` 的 `items` 新增一筆 `type: "youtube"` 並填入 11 碼 `youtubeId` 即可（網站會自動載入縮圖與延遲播放器）。
- **修改經歷或聯絡方式**：直接編輯 `scripts/data.js` 內的 `experience`、`milestones` 或 `contact` 區塊，儲存並 `git push` 就會自動更新。
