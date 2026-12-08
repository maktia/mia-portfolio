/**
 * Mia（羅美棠）作品集網站資料檔
 * 未來要新增或修改作品，只需編輯此檔案即可（免建置，直接推上 GitHub Pages 生效）。
 */
window.PORTFOLIO_DATA = {
  profile: {
    nameZh: "羅美棠",
    nameEn: "Mia",
    brand: "Mia Portfolio",
    role: "3D / 2D 美術 & 遊戲開發設計師",
    tagline: "橫跨 3D 建模場景、遊戲特效 Shader、Live2D / Spine2D 動態與 Unity 互動開發的雙棲視覺創作者。",
    bio: [
      "具備豐富的 3D 美術與遊戲開發實務經驗，專長於風格化 3D 建模、遊戲場景與燈光渲染、Unity 粒子特效（VFX）與 Shader Graph、Spine2D／Live2D 角色動態，以及 Unity WebGL 與 AR 互動專案製作。",
      "熟悉 Maya、3ds Max、Blender、Unity、Substance Painter / Designer、Omniverse 與 Adobe 創作流程；同時擁有線上與線下教學經驗（赫綵設計學院及校外講師），擅長將複雜技術拆解為清晰易懂的視覺語言，並經營 YouTube 頻道分享繪圖與遊戲開發實作。"
    ],
    avatar3d: "assets/images/avatar-mia-3d.webp",
    avatar2d: "assets/images/avatar-mia-2d.webp",
    hero3dImage: "assets/images/scene-palace-vr.webp",
    hero3dLabel: "3D 場景與即時渲染",
    hero2dImage: "assets/images/illus-meco-mv.webp",
    hero2dLabel: "2D 角色立繪與視覺",
    heroVfxLoop: "assets/loops/vfx-skill-019.mp4",
    location: "Taiwan · 可配合全職面試與專案合作"
  },

  stats: [
    { value: "8+", label: "年 3D／2D 創作與實務經驗" },
    { value: "14+", label: "商業、展覽與公部門專案" },
    { value: "40+", label: "實作展示影片與互動專案" }
  ],

  featured: [
    {
      id: "feat-scene",
      targetItemId: "scene-palace-vr",
      categoryLabel: "3D 場景 & VR",
      tone: "cool",
      title: "故宮 VR 博物館與 3D 遊戲場景設計",
      role: "場景美術、低模建置、Unity 燈光與渲染",
      tools: ["Maya", "3ds Max", "Unity", "Omniverse"],
      summary: "負責 VR 虛擬展廳與手遊主城場景建置，兼顧即時運行效能、空間層次與光影氛圍。",
      image: "assets/images/scene-palace-vr.webp"
    },
    {
      id: "feat-char",
      targetItemId: "char-astrologer-1",
      categoryLabel: "3D 人物建模",
      tone: "cool",
      title: "風格化 3D 角色與互動模型",
      role: "角色建模、手繪／PBR 貼圖、角色設定",
      tools: ["Maya", "Blender", "Substance Painter", "Sketchfab"],
      summary: "涵蓋風格化角色、Vtuber 3D 形象與手繪低模道具，並提供 Sketchfab 即時 3D 預覽。",
      image: "assets/images/char-astrologer-1.webp"
    },
    {
      id: "feat-vfx",
      targetItemId: "vfx-skill-019",
      categoryLabel: "VFX & Shader",
      tone: "cool",
      title: "Unity 粒子技能特效與 Shader Graph",
      role: "特效演出設計、Shader Graph 材質開發",
      tools: ["Unity", "Particle System", "Shader Graph"],
      summary: "為魔法師、聖騎士與擊劍士打造具打擊感與節奏層次的技能特效，以及場景動態水體／草地 Shader。",
      loop: "assets/loops/vfx-skill-019.mp4"
    },
    {
      id: "feat-unity",
      targetItemId: "yt-ctbc-bento",
      categoryLabel: "Unity WebGL & AR",
      tone: "cool",
      title: "商業互動網頁遊戲與企業 AR APP",
      role: "Unity C# 程式、遊戲 UI、AR 互動整合",
      tools: ["Unity C#", "WebGL", "AR Foundation", "Figma"],
      summary: "獨立與團隊協作完成中國信託點燃生命之火、新北兒藝節網頁小遊戲，以及全有織造／河見泵浦 AR 應用。",
      image: "assets/images/unity-ctbc-bento.webp"
    },
    {
      id: "feat-live2d",
      targetItemId: "yt-live2d-2025",
      categoryLabel: "Live2D & Spine2D",
      tone: "warm",
      title: "Vtuber Live2D 建模與 Spine2D 骨骼動畫",
      role: "角色設計、立繪拆分、Live2D／Spine 動態綁定",
      tools: ["Live2D Cubism", "Spine2D", "Clip Studio Paint"],
      summary: "從角色繪製、精細拆件到自然流暢的物理動態與手部捕捉，涵蓋 Vtuber 形象與遊戲待機／扭蛋演出。",
      loop: "assets/loops/spine-idle-senpai.mp4"
    },
    {
      id: "feat-2d",
      targetItemId: "illus-meco-mv",
      categoryLabel: "2D 商業插畫",
      tone: "warm",
      title: "商業插畫、小說封面與音樂 PV 曲繪",
      role: "角色立繪、場景插畫、氛圍完稿",
      tools: ["Photoshop", "Clip Studio Paint", "After Effects"],
      summary: "長期承接出版社小說封面、Vtuber 曲繪與形象周邊，擅長戲劇光影與細膩角色神韻。",
      image: "assets/images/illus-meco-mv.webp"
    }
  ],

  categories: [
    { id: "all", label: "全部精選", desc: "橫跨 3D 建模、場景渲染、VFX/Shader、Unity 互動、Spine2D/Live2D、2D 插畫與展場 UI/UX" },
    { id: "3d-character", label: "3D 人物與道具", desc: "使用工具：Maya、Blender、3ds Max、Unity、Photoshop、Substance Painter、Clip Studio Paint" },
    { id: "3d-scene", label: "3D 場景與渲染", desc: "專案類型：VR、手機遊戲、建築與空間即時渲染（Omniverse、V-Ray、Unity HDRP、UE4）" },
    { id: "vfx-shader", label: "特效與 Shader", desc: "Unity 粒子技能特效（魔法師／聖騎士／擊劍士）與場景 Shader Graph 即時材質" },
    { id: "unity-ar", label: "Unity 專案與 AR", desc: "專案類型：WebGL 網頁小遊戲、VR、AR APP、PC 個人獨立開發與 itch.io 試玩作品" },
    { id: "spine-live2d", label: "Spine2D & Live2D", desc: "2D 骨骼動畫演出、遊戲介面動態，以及 Live2D 角色設計、拆圖與建模" },
    { id: "2d-illustration", label: "2D 插畫與動畫", desc: "商業／非商業角色立繪與曲繪、縮時繪圖過程，以及 2D／3D 宣傳動畫影片" },
    { id: "exhibition-uiux", label: "展場設計 & UI/UX", desc: "2024–2025 商業展場與歷史展廳互動規劃、APP 與數位系統 UI/UX 介面設計" }
  ],

  items: [
    // ========================
    // 1. 3D 人物與道具
    // ========================
    {
      id: "char-astrologer-1",
      category: "3d-character",
      type: "image",
      title: "風格化 3D 人物 — 占星師（正面）",
      subtitle: "風格化角色建模與材質表現",
      tools: ["Maya", "Substance Painter"],
      src: "assets/images/char-astrologer-1.webp",
      featured: true
    },
    {
      id: "char-astrologer-2",
      category: "3d-character",
      type: "image",
      title: "風格化 3D 人物 — 占星師（細節視角）",
      subtitle: "服裝層次與飾品細節雕刻",
      tools: ["Maya", "Substance Painter"],
      src: "assets/images/char-astrologer-2.webp"
    },
    {
      id: "yt-3d-stylized",
      category: "3d-character",
      type: "youtube",
      youtubeId: "ozh0RQwml64",
      title: "正常比例 — 風格化 3D 人物展示",
      subtitle: "360 度角色模型與材質動態展示",
      tools: ["Maya", "Substance Painter"],
      featured: true
    },
    {
      id: "yt-3d-vtuber",
      category: "3d-character",
      type: "youtube",
      youtubeId: "9sK8ttqrYUU",
      title: "3D Vtuber 角色建模展示",
      subtitle: "卡通渲染與即時表情結構",
      tools: ["Blender", "Unity"]
    },
    {
      id: "yt-3d-handpaint",
      category: "3d-character",
      type: "youtube",
      youtubeId: "Vbgu3-yEen0",
      title: "手繪貼圖 — 五頭身女孩",
      subtitle: "低多邊形角色建模與純手繪貼圖",
      tools: ["Maya", "Photoshop", "Clip Studio Paint"]
    },
    {
      id: "sketchfab-tinhouse",
      category: "3d-character",
      type: "sketchfab",
      title: "Tin House 01 — 互動 3D 模型預覽",
      subtitle: "可直接在視窗內拖曳旋轉、縮放檢視拓樸與貼圖細節",
      tools: ["Maya", "Substance Painter", "Sketchfab"],
      embedUrl: "https://sketchfab.com/models/ff88e394bc874d0b82bf48b2e182b2f7/embed?autostart=1&ui_theme=light",
      externalUrl: "https://sketchfab.com/3d-models/tin-house01-ff88e394bc874d0b82bf48b2e182b2f7",
      poster: "assets/images/prop-tinhouse-1.webp",
      featured: true
    },
    {
      id: "char-vtuber",
      category: "3d-character",
      type: "image",
      title: "Vtuber 3D 人物模型完稿",
      subtitle: "從原畫設定到 3D 角色製作",
      tools: ["Maya", "Blender", "Unity"],
      src: "assets/images/char-vtuber.webp"
    },
    {
      id: "char-vtuber-sheet",
      category: "3d-character",
      type: "image",
      title: "Vtuber 角色三視圖設定稿",
      subtitle: "建模用角色三視與服裝結構設計",
      tools: ["Clip Studio Paint"],
      src: "assets/images/char-vtuber-sheet.webp"
    },
    {
      id: "char-handpaint-girl",
      category: "3d-character",
      type: "image",
      title: "手繪貼圖五頭身女孩 — 建模截圖",
      subtitle: "Q 版比例與手繪色彩質感",
      tools: ["Maya", "Photoshop"],
      src: "assets/images/char-handpaint-girl.webp"
    },
    {
      id: "char-witch",
      category: "3d-character",
      type: "image",
      title: "3D 風格化小魔女",
      subtitle: "角色造型與材質表現",
      tools: ["Maya", "Substance Painter"],
      src: "assets/images/char-witch.webp"
    },
    {
      id: "char-zb-sculpt",
      category: "3d-character",
      type: "image",
      title: "ZBrush 高模雕塑練習",
      subtitle: "人體比例與細節雕刻",
      tools: ["ZBrush"],
      src: "assets/images/char-zb-sculpt.webp"
    },
    {
      id: "char-mage",
      category: "3d-character",
      type: "image",
      title: "3D 魔法師角色模型",
      subtitle: "遊戲角色與裝備建置",
      tools: ["Maya", "Substance Painter"],
      src: "assets/images/char-mage.webp"
    },
    {
      id: "prop-tinhouse-2",
      category: "3d-character",
      type: "image",
      title: "台灣味鐵皮屋 — 物件渲染",
      subtitle: "寫實舊化材質與環境物件細節",
      tools: ["Maya", "Substance Painter"],
      src: "assets/images/prop-tinhouse-2.webp"
    },
    {
      id: "prop-pbr-shihu",
      category: "3d-character",
      type: "image",
      title: "Unity PBR 物件材質展示",
      subtitle: "即時引擎 PBR 材質與光影表現",
      tools: ["Unity", "Substance Painter"],
      src: "assets/images/prop-pbr-shihu.webp"
    },
    {
      id: "prop-shop-house",
      category: "3d-character",
      type: "image",
      title: "風格化商店小屋建築道具",
      subtitle: "手遊低模建築與手繪貼圖",
      tools: ["3ds Max", "Photoshop"],
      src: "assets/images/prop-shop-house.webp"
    },
    {
      id: "prop-furball",
      category: "3d-character",
      type: "image",
      title: "手繪可愛生物 — 毛球",
      subtitle: "低模生物與手繪毛髮貼圖",
      tools: ["Maya", "Photoshop"],
      src: "assets/images/prop-furball.webp"
    },
    {
      id: "prop-bookworm",
      category: "3d-character",
      type: "image",
      title: "奇幻怪物道具 — 書蟲",
      subtitle: "生物造型與材質細節",
      tools: ["Maya", "Substance Painter"],
      src: "assets/images/prop-bookworm.webp"
    },
    {
      id: "prop-deer",
      category: "3d-character",
      type: "image",
      title: "風格化動物模型 — 鹿",
      subtitle: "低模動物與手繪質感",
      tools: ["Maya", "Photoshop"],
      src: "assets/images/prop-deer.webp"
    },
    {
      id: "prop-mantis",
      category: "3d-character",
      type: "image",
      title: "寫實昆蟲建模 — 螳螂",
      subtitle: "精密節肢結構建模與材質",
      tools: ["Maya", "Substance Painter"],
      src: "assets/images/prop-mantis.webp"
    },

    // ========================
    // 2. 3D 場景與渲染
    // ========================
    {
      id: "scene-palace-vr",
      category: "3d-scene",
      type: "image",
      title: "故宮 VR 虛擬博物館展廳 — 場景美術",
      subtitle: "VR 虛擬展廳 3D 場景建置與光影氛圍",
      tools: ["3ds Max", "Unity", "VR"],
      src: "assets/images/scene-palace-vr.webp",
      featured: true
    },
    {
      id: "scene-crusader-03",
      category: "3d-scene",
      type: "image",
      title: "手遊 3D 場景 — 聖教軍主城（視角一）",
      subtitle: "樹芽遊戲專案：主城建築配置與即時燈光烘焙",
      tools: ["Maya", "Unity"],
      src: "assets/images/scene-crusader-03.webp",
      featured: true
    },
    {
      id: "scene-crusader-05",
      category: "3d-scene",
      type: "image",
      title: "手遊 3D 場景 — 聖教軍主城（視角二）",
      subtitle: "中景建築群與動線視覺引導",
      tools: ["Maya", "Unity"],
      src: "assets/images/scene-crusader-05.webp"
    },
    {
      id: "scene-concept-01",
      category: "3d-scene",
      type: "image",
      title: "奇幻風格概念場景設計",
      subtitle: "地形地貌、色彩氛圍與地標構成",
      tools: ["Unity", "Photoshop"],
      src: "assets/images/scene-concept-01.webp"
    },
    {
      id: "scene-sprout-3d",
      category: "3d-scene",
      type: "image",
      title: "手遊低模奇幻關卡場景",
      subtitle: "輕量化低模物件與模組化場景拼裝",
      tools: ["Maya", "Unity"],
      src: "assets/images/scene-sprout-3d.webp"
    },
    {
      id: "scene-jhall-01",
      category: "3d-scene",
      type: "image",
      title: "Unity 室內空間展廳（J 廳）",
      subtitle: "即時引擎建築空間與展覽照明",
      tools: ["3ds Max", "Unity"],
      src: "assets/images/scene-jhall-01.webp"
    },
    {
      id: "scene-jhall-03",
      category: "3d-scene",
      type: "image",
      title: "Unity 室內展廳空間細節",
      subtitle: "展品陳設與 PBR 反射材質",
      tools: ["3ds Max", "Unity"],
      src: "assets/images/scene-jhall-03.webp"
    },
    {
      id: "scene-props-pack",
      category: "3d-scene",
      type: "image",
      title: "遊戲場景模組化物件組",
      subtitle: "共用貼圖與高複用性場景物件規範",
      tools: ["Maya", "Photoshop"],
      src: "assets/images/scene-props-pack.webp"
    },
    {
      id: "render-omniverse-main",
      category: "3d-scene",
      type: "image",
      title: "NVIDIA Omniverse 即時光追渲染",
      subtitle: "空間材質表現與真實光影計算",
      tools: ["Omniverse", "3ds Max"],
      src: "assets/images/render-omniverse-main.webp",
      featured: true
    },
    {
      id: "render-omniverse-arch",
      category: "3d-scene",
      type: "image",
      title: "Omniverse 建築空間視覺 — 和發大境",
      subtitle: "建築外觀與日照環境即時渲染",
      tools: ["Omniverse"],
      src: "assets/images/render-omniverse-arch.webp"
    },
    {
      id: "render-unity-01",
      category: "3d-scene",
      type: "image",
      title: "Unity HDRP 空間燈光渲染 01",
      subtitle: "高畫質渲染管線（HDRP）室內質感",
      tools: ["Unity HDRP"],
      src: "assets/images/render-unity-01.webp"
    },
    {
      id: "render-unity-02",
      category: "3d-scene",
      type: "image",
      title: "Unity HDRP 空間燈光渲染 02",
      subtitle: "體積光與材質反射設定",
      tools: ["Unity HDRP"],
      src: "assets/images/render-unity-02.webp"
    },
    {
      id: "render-vray-01",
      category: "3d-scene",
      type: "image",
      title: "V-Ray 室內空間渲染 01",
      subtitle: "寫實室內設計材質與柔和自然光",
      tools: ["3ds Max", "V-Ray"],
      src: "assets/images/render-vray-01.webp"
    },
    {
      id: "render-vray-02",
      category: "3d-scene",
      type: "image",
      title: "V-Ray 室內空間渲染 02",
      subtitle: "商業空間氛圍與燈光佈局",
      tools: ["3ds Max", "V-Ray"],
      src: "assets/images/render-vray-02.webp"
    },
    {
      id: "render-ue4-01",
      category: "3d-scene",
      type: "image",
      title: "Unreal Engine 場景氛圍渲染 01",
      subtitle: "即時引擎光影與材質表現",
      tools: ["Unreal Engine"],
      src: "assets/images/render-ue4-01.webp"
    },
    {
      id: "render-ue4-03",
      category: "3d-scene",
      type: "image",
      title: "Unreal Engine 場景氛圍渲染 02",
      subtitle: "環境細節與鏡頭構圖",
      tools: ["Unreal Engine"],
      src: "assets/images/render-ue4-03.webp"
    },

    // ========================
    // 3. 特效與 Shader（修復舊站漏連！）
    // ========================
    {
      id: "vfx-skill-019",
      category: "vfx-shader",
      type: "loop",
      title: "聖騎士技能特效 — 聖光爆發",
      subtitle: "Unity Particle System 粒子與貼圖序列演出",
      tools: ["Unity", "VFX", "Shader Graph"],
      src: "assets/loops/vfx-skill-019.mp4",
      featured: true
    },
    {
      id: "vfx-skill-010",
      category: "vfx-shader",
      type: "loop",
      title: "魔法師技能特效 — 奧術法陣",
      subtitle: "多層法陣旋轉、能量聚集與爆裂節奏",
      tools: ["Unity", "VFX"],
      src: "assets/loops/vfx-skill-010.mp4",
      featured: true
    },
    {
      id: "vfx-skill-039",
      category: "vfx-shader",
      type: "loop",
      title: "擊劍士技能特效 — 連段斬擊",
      subtitle: "高速刀光軌跡與受擊火花回饋",
      tools: ["Unity", "VFX"],
      src: "assets/loops/vfx-skill-039.mp4"
    },
    {
      id: "vfx-skill-024",
      category: "vfx-shader",
      type: "loop",
      title: "聖騎士技能特效 — 領域護盾",
      subtitle: "立體光環與柔和能量粒子層次",
      tools: ["Unity", "VFX"],
      src: "assets/loops/vfx-skill-024.mp4"
    },
    {
      id: "vfx-skill-005",
      category: "vfx-shader",
      type: "loop",
      title: "魔法師技能特效 — 元素衝擊",
      subtitle: "輕量化手遊即時特效演出",
      tools: ["Unity", "VFX"],
      src: "assets/loops/vfx-skill-005.mp4"
    },
    {
      id: "vfx-skill-031",
      category: "vfx-shader",
      type: "loop",
      title: "擊劍士技能特效 — 突刺光束",
      subtitle: "銳利速度線與方向性粒子",
      tools: ["Unity", "VFX"],
      src: "assets/loops/vfx-skill-031.mp4"
    },
    {
      id: "vfx-skill-041",
      category: "vfx-shader",
      type: "loop",
      title: "擊劍士技能特效 — 終結斬演出",
      subtitle: "大範圍爆發與畫面視覺張力",
      tools: ["Unity", "VFX"],
      src: "assets/loops/vfx-skill-041.mp4"
    },
    {
      id: "shader-water-1",
      category: "vfx-shader",
      type: "loop",
      title: "場景 Shader Graph — 動態水體與波紋",
      subtitle: "自製風格化水面折射與岸邊泡沫 Shader",
      tools: ["Unity", "Shader Graph"],
      src: "assets/loops/shader-water-1.mp4",
      featured: true
    },
    {
      id: "shader-water-2",
      category: "vfx-shader",
      type: "loop",
      title: "場景 Shader Graph — 能量流動材質",
      subtitle: "UV 擾動與自發光遮罩 Shader",
      tools: ["Unity", "Shader Graph"],
      src: "assets/loops/shader-water-2.mp4"
    },
    {
      id: "shader-stone",
      category: "vfx-shader",
      type: "loop",
      title: "程序化石頭貼圖 Shader 測試",
      subtitle: "即時材質融合與表面細節變化",
      tools: ["Unity", "Shader Graph", "Substance Designer"],
      src: "assets/loops/shader-stone.mp4"
    },
    {
      id: "shader-grass",
      category: "vfx-shader",
      type: "image",
      title: "風格化草地風吹 Shader Graph",
      subtitle: "頂點位移風動與場景色調融合",
      tools: ["Unity", "Shader Graph"],
      src: "assets/images/shader-grass.webp"
    },

    // ========================
    // 4. Unity 專案與 AR
    // ========================
    {
      id: "yt-ctbc-bento",
      category: "unity-ar",
      type: "youtube",
      youtubeId: "TuKSj51Kg5k",
      title: "中國信託點燃生命之火 — 冬冬的愛心餐盒",
      subtitle: "負責：Unity C# 程式、遊戲介面設計、網頁後台串接",
      tools: ["Unity C#", "WebGL", "UI 設計"],
      poster: "assets/images/unity-ctbc-bento.webp",
      featured: true
    },
    {
      id: "yt-ctbc-brick",
      category: "unity-ar",
      type: "youtube",
      youtubeId: "wnUY-tWSdjU",
      title: "中國信託點燃生命之火 — 大力士阿宏敲敲磚",
      subtitle: "負責：Unity C# 程式、遊戲介面設計、網頁後台串接",
      tools: ["Unity C#", "WebGL"]
    },
    {
      id: "yt-ctbc-baseball",
      category: "unity-ar",
      type: "youtube",
      youtubeId: "m4KnaT-ly20",
      title: "中國信託點燃生命之火 — 強棒小不點",
      subtitle: "負責：Unity C# 程式、遊戲介面設計、網頁後台串接",
      tools: ["Unity C#", "WebGL"],
      poster: "assets/images/unity-ctbc-baseball.webp"
    },
    {
      id: "yt-ctbc-eye",
      category: "unity-ar",
      type: "youtube",
      youtubeId: "5m5rm2QZ-gg",
      title: "中國信託點燃生命之火 — 阿彥的眼力大考驗",
      subtitle: "負責：Unity C# 程式、遊戲介面設計、網頁後台串接",
      tools: ["Unity C#", "WebGL"]
    },
    {
      id: "yt-ntpc-shooter",
      category: "unity-ar",
      type: "youtube",
      youtubeId: "mNxN3B5fUNg",
      title: "新北兒藝節 — 怪獸特攻隊射擊遊戲",
      subtitle: "負責：Unity C# 程式、遊戲介面設計",
      tools: ["Unity C#", "WebGL", "UI 設計"],
      poster: "assets/images/unity-ntpc-shooter.webp",
      featured: true
    },
    {
      id: "yt-ntpc-puzzle",
      category: "unity-ar",
      type: "youtube",
      youtubeId: "Qy17uKemmQQ",
      title: "新北兒藝節 — 互動拼圖小遊戲",
      subtitle: "負責：Unity C# 程式、遊戲介面設計",
      tools: ["Unity C#", "WebGL"],
      poster: "assets/images/unity-ntpc-puzzle.webp"
    },
    {
      id: "yt-ar-hcp",
      category: "unity-ar",
      type: "youtube",
      youtubeId: "tQPdlAfL45M",
      title: "HCP 河見 — 泵浦檢修回報 AR 小幫手",
      subtitle: "工業設備 AR 拆解導引與檢修回報 APP",
      tools: ["Unity", "AR", "UI/UX"],
      featured: true
    },
    {
      id: "yt-ar-chr",
      category: "unity-ar",
      type: "youtube",
      youtubeId: "848eL7cGxDQ",
      title: "CHR 全有織造 — AR 織帶型錄 APP",
      subtitle: "實體織帶掃描與 3D 互動型錄展示",
      tools: ["Unity", "AR", "UI/UX"],
      poster: "assets/images/ar-chr-app.webp"
    },
    {
      id: "yt-ar-interact",
      category: "unity-ar",
      type: "youtube",
      youtubeId: "qS1ih1vpOL8",
      title: "AR 互動功能實機展示",
      subtitle: "空間定位與即時 3D 觸控互動",
      tools: ["Unity", "AR"]
    },
    {
      id: "yt-ar-dragon",
      category: "unity-ar",
      type: "youtube",
      youtubeId: "r1Act8_zUOs",
      title: "龍 — AR 擴增實境互動展示",
      subtitle: "3D 生物動畫結合 AR 實景演出",
      tools: ["Unity", "AR", "3D 動畫"],
      poster: "assets/images/ar-demo-cover.webp"
    },
    {
      id: "yt-roguelike",
      category: "unity-ar",
      type: "youtube",
      youtubeId: "DgD-jvoFeFM",
      title: "肉鴿卡牌遊戲系統示範檔",
      subtitle: "卡牌機制、回合流程與 UI 互動原型",
      tools: ["Unity C#", "遊戲開發"]
    },
    {
      id: "itch-cat",
      category: "unity-ar",
      type: "link",
      title: "個人獨立遊戲 — Cat Can Go Home（itch.io 線上試玩）",
      subtitle: "負責：Unity C# 程式、美術、企劃（點擊前往 itch.io 頁面遊玩）",
      tools: ["Unity C#", "獨立遊戲", "itch.io"],
      externalUrl: "https://maktia8688.itch.io/catcangohome",
      poster: "assets/images/unity-ntpc-puzzle.webp"
    },
    {
      id: "yt-dev-typing",
      category: "unity-ar",
      type: "youtube",
      youtubeId: "_WWppyRZV98",
      title: "個人練習 — 打字遊戲開發日誌",
      subtitle: "負責：Unity C# 程式、美術、企劃",
      tools: ["Unity C#", "個人專案"]
    },
    {
      id: "yt-dev-escape",
      category: "unity-ar",
      type: "youtube",
      youtubeId: "PHTKBOkpqDI",
      title: "202504 密室逃脫機關設計",
      subtitle: "負責：Unity C# 程式、機關互動與場景美術",
      tools: ["Unity C#", "機關設計"]
    },
    {
      id: "yt-dev-rpg",
      category: "unity-ar",
      type: "youtube",
      youtubeId: "9KFKAU9M1g4",
      title: "RPG 解謎小遊戲原型",
      subtitle: "負責：Unity C# 程式、美術、企劃",
      tools: ["Unity C#", "RPG"]
    },
    {
      id: "yt-dev-2dpuzzle",
      category: "unity-ar",
      type: "youtube",
      youtubeId: "sM63sBluHu0",
      title: "2D 解謎遊戲美術與場景演出",
      subtitle: "負責：2D 場景美術、互動氛圍製作",
      tools: ["Unity", "2D 美術"]
    },

    // ========================
    // 5. Spine2D & Live2D
    // ========================
    {
      id: "yt-live2d-2025",
      category: "spine-live2d",
      type: "youtube",
      youtubeId: "koIqYNwOG4k",
      title: "Live2D 直播形象展示 — 2025",
      subtitle: "角色設計、立繪拆圖與 Live2D 物理建模",
      tools: ["Live2D", "Clip Studio Paint"],
      featured: true
    },
    {
      id: "yt-live2d-q22",
      category: "spine-live2d",
      type: "youtube",
      youtubeId: "EgnxTEKmLkE",
      title: "Live2D — 2025 Q 版貳貳",
      subtitle: "可愛 Q 版角色拆圖與活潑動態綁定",
      tools: ["Live2D"]
    },
    {
      id: "yt-live2d-guitar",
      category: "spine-live2d",
      type: "youtube",
      youtubeId: "Ga1FR2zDFW4",
      title: "Live2D — 梅可吉他手部捕捉",
      subtitle: "進階手部追蹤與樂器互動演出",
      tools: ["Live2D", "手部捕捉"],
      featured: true
    },
    {
      id: "yt-live2d-redpanda",
      category: "spine-live2d",
      type: "youtube",
      youtubeId: "L2f3_8Fccuk",
      title: "Live2D — 小貓熊 Vtuber 形象",
      subtitle: "獸耳物理擺動與生動表情切換",
      tools: ["Live2D"]
    },
    {
      id: "yt-live2d-fox",
      category: "spine-live2d",
      type: "youtube",
      youtubeId: "xFflOTSxLUQ",
      title: "Live2D — 客製化狐狸 Vtuber 形象",
      subtitle: "角色設計、拆圖與完整建模",
      tools: ["Live2D"]
    },
    {
      id: "spine-idle-senpai",
      category: "spine-live2d",
      type: "loop",
      title: "Spine2D — 角色待機呼吸動畫",
      subtitle: "柔順網格變形與自然服裝飄動",
      tools: ["Spine2D"],
      src: "assets/loops/spine-idle-senpai.mp4",
      featured: true
    },
    {
      id: "spine-gacha-01",
      category: "spine-live2d",
      type: "loop",
      title: "Spine2D — 遊戲扭蛋抽卡演出",
      subtitle: "結合節奏感與視覺回饋的 UI 動態",
      tools: ["Spine2D"],
      src: "assets/loops/spine-gacha-01.mp4"
    },
    {
      id: "spine-character-01",
      category: "spine-live2d",
      type: "loop",
      title: "Spine2D — 角色動態展示 01",
      subtitle: "骨骼權重綁定與動作循環",
      tools: ["Spine2D"],
      src: "assets/loops/spine-character-01.mp4"
    },
    {
      id: "spine-goose-pot",
      category: "spine-live2d",
      type: "loop",
      title: "Spine2D — 趣味物件動態（鵝肉鍋）",
      subtitle: "物件彈性、蒸氣與趣味表演動畫",
      tools: ["Spine2D"],
      src: "assets/loops/spine-goose-pot.mp4"
    },
    {
      id: "spine-box",
      category: "spine-live2d",
      type: "loop",
      title: "Spine2D — 寶箱開啟 UI 演出",
      subtitle: "遊戲獎勵回饋動態製作",
      tools: ["Spine2D"],
      src: "assets/loops/spine-box.mp4"
    },
    {
      id: "yt-spine-bg1",
      category: "spine-live2d",
      type: "youtube",
      youtubeId: "9Q5RUFxpXKc",
      title: "Spine2D 動態待機桌布 01",
      subtitle: "2D 插畫拆件與循環氛圍動態",
      tools: ["Spine2D"]
    },
    {
      id: "yt-spine-bg2",
      category: "spine-live2d",
      type: "youtube",
      youtubeId: "JZcMR-lwp2w",
      title: "Spine2D 動態待機桌布 02",
      subtitle: "場景光影與角色循環動畫",
      tools: ["Spine2D"]
    },
    {
      id: "yt-spine-bg3",
      category: "spine-live2d",
      type: "youtube",
      youtubeId: "1e4PKowBLFY",
      title: "Spine2D 動態待機桌布 03",
      subtitle: "直播間動態背景製作",
      tools: ["Spine2D"]
    },
    {
      id: "yt-spine-bg4",
      category: "spine-live2d",
      type: "youtube",
      youtubeId: "eZcnrBFIuGw",
      title: "Spine2D 動態待機桌布 04",
      subtitle: "立繪動態化與景深層次",
      tools: ["Spine2D"]
    },

    // ========================
    // 6. 2D 插畫與動畫
    // ========================
    {
      id: "illus-meco-mv",
      category: "2d-illustration",
      type: "image",
      title: "Vtuber 音樂 PV 主視覺曲繪",
      subtitle: "1920×1080 寬銀幕氛圍與光影構圖",
      tools: ["Clip Studio Paint", "Photoshop"],
      src: "assets/images/illus-meco-mv.webp",
      featured: true
    },
    {
      id: "illus-meco-scene1",
      category: "2d-illustration",
      type: "image",
      title: "音樂 PV 分鏡插畫 — 第一幕",
      subtitle: "敘事型角色與場景光影表現",
      tools: ["Clip Studio Paint"],
      src: "assets/images/illus-meco-scene1.webp"
    },
    {
      id: "illus-bamboo",
      category: "2d-illustration",
      type: "image",
      title: "古風插畫 — 竹林下",
      subtitle: "清透日光與自然景深氛圍",
      tools: ["Clip Studio Paint", "Photoshop"],
      src: "assets/images/illus-bamboo.webp",
      featured: true
    },
    {
      id: "illus-wedding-ancient",
      category: "2d-illustration",
      type: "image",
      title: "雙人主題插畫 — 古風婚禮",
      subtitle: "繁複服飾紋樣與華麗色彩構成",
      tools: ["Clip Studio Paint"],
      src: "assets/images/illus-wedding-ancient.webp"
    },
    {
      id: "illus-wedding-modern",
      category: "2d-illustration",
      type: "image",
      title: "雙人主題插畫 — 現代婚禮",
      subtitle: "明亮通透光感與人物互動神韻",
      tools: ["Clip Studio Paint"],
      src: "assets/images/illus-wedding-modern.webp"
    },
    {
      id: "illus-wm-haimiu",
      category: "2d-illustration",
      type: "image",
      title: "角色立繪 — 海謬",
      subtitle: "委託角色設計與細緻服裝描繪",
      tools: ["Clip Studio Paint"],
      src: "assets/images/illus-wm-haimiu.webp"
    },
    {
      id: "illus-fang",
      category: "2d-illustration",
      type: "image",
      title: "角色立繪 — 方執燃",
      subtitle: "角色氣質塑造與色彩層次",
      tools: ["Clip Studio Paint"],
      src: "assets/images/illus-fang.webp"
    },
    {
      id: "illus-evelyn",
      category: "2d-illustration",
      type: "image",
      title: "角色立繪 — 伊芙琳（Evelyn）",
      subtitle: "優雅角色造型與光影表現",
      tools: ["Clip Studio Paint"],
      src: "assets/images/illus-evelyn.webp"
    },
    {
      id: "illus-ayato",
      category: "2d-illustration",
      type: "image",
      title: "角色立繪 — 神無月 綾人",
      subtitle: "日系精細角色設計",
      tools: ["Clip Studio Paint"],
      src: "assets/images/illus-ayato.webp"
    },
    {
      id: "illus-wuyang",
      category: "2d-illustration",
      type: "image",
      title: "角色立繪 — 烏陽",
      subtitle: "角色視覺與服裝配件刻畫",
      tools: ["Clip Studio Paint"],
      src: "assets/images/illus-wuyang.webp"
    },
    {
      id: "illus-hisae",
      category: "2d-illustration",
      type: "image",
      title: "人物立繪 — 周雨清",
      subtitle: "商業人物立繪完稿",
      tools: ["Clip Studio Paint"],
      src: "assets/images/illus-hisae.webp"
    },
    {
      id: "illus-hualuo",
      category: "2d-illustration",
      type: "image",
      title: "角色插畫 — 花蘿",
      subtitle: "華麗古風服飾與色彩表現",
      tools: ["Clip Studio Paint"],
      src: "assets/images/illus-hualuo.webp"
    },
    {
      id: "illus-newyear",
      category: "2d-illustration",
      type: "image",
      title: "賀年主題插畫卡片",
      subtitle: "節慶視覺與周邊印刷設計",
      tools: ["Clip Studio Paint"],
      src: "assets/images/illus-newyear.webp"
    },
    {
      id: "illus-lanterns",
      category: "2d-illustration",
      type: "image",
      title: "氛圍插畫 — 千岸燈火",
      subtitle: "暖色夜燈與空間景深練習",
      tools: ["Photoshop"],
      src: "assets/images/illus-lanterns.webp"
    },
    {
      id: "yt-pv-fuka",
      category: "2d-illustration",
      type: "youtube",
      youtubeId: "FKPAGvEY_M0",
      title: "音樂翻唱 PV 製作 — 貴方の恋人になりたい",
      subtitle: "曲繪插畫與音樂動態 PV 整合",
      tools: ["Clip Studio Paint", "After Effects"]
    },
    {
      id: "yt-anim-kypost",
      category: "2d-illustration",
      type: "youtube",
      youtubeId: "tyQHBzudhCM",
      title: "倫敦觀光節台灣館宣傳影片 — 光陽玻斯特",
      subtitle: "商業宣傳動畫製作（2022）",
      tools: ["After Effects", "3D 動畫"],
      featured: true
    },
    {
      id: "yt-anim-heirloom",
      category: "2d-illustration",
      type: "youtube",
      youtubeId: "hlLCb_uZAmU",
      title: "新勢國小《斑的傳家之寶》動畫影片",
      subtitle: "完整故事動畫製作與字幕完稿",
      tools: ["動畫製作"]
    },
    {
      id: "yt-anim-unity-ae",
      category: "2d-illustration",
      type: "youtube",
      youtubeId: "1vIS4KFlNU8",
      title: "Unity 小動畫 01（含 After Effects 合成）",
      subtitle: "即時引擎鏡頭結合後期合成",
      tools: ["Unity", "After Effects"]
    },
    {
      id: "yt-anim-short2",
      category: "2d-illustration",
      type: "youtube",
      youtubeId: "YJ5cVWj7vI0",
      title: "動態短片作品 02",
      subtitle: "節奏與鏡頭轉場動畫",
      tools: ["After Effects"]
    },
    {
      id: "yt-anim-bgm",
      category: "2d-illustration",
      type: "youtube",
      youtubeId: "BqQXuCL9CeY",
      title: "直播待機動畫（含 BGM）",
      subtitle: "循環片頭待機動畫製作",
      tools: ["After Effects"]
    },
    {
      id: "yt-anim-ending",
      category: "2d-illustration",
      type: "youtube",
      youtubeId: "IQbqQU6pKq8",
      title: "直播片尾動畫",
      subtitle: "視覺動態收尾演出",
      tools: ["After Effects"]
    },
    {
      id: "yt-anim-dong",
      category: "2d-illustration",
      type: "youtube",
      youtubeId: "_Q7ZNT2YEtY",
      title: "咚咚鏘 動畫最終完成版",
      subtitle: "節慶主題動態影像製作",
      tools: ["After Effects"]
    },
    {
      id: "yt-speedpaint-1",
      category: "2d-illustration",
      type: "youtube",
      youtubeId: "64VtN8tyUtE",
      title: "【繪圖過程 SpeedPaint】20250907",
      subtitle: "從草稿、線稿到光影完稿完整縮時",
      tools: ["Clip Studio Paint"]
    },
    {
      id: "yt-speedpaint-2",
      category: "2d-illustration",
      type: "youtube",
      youtubeId: "5MpLJNYdgig",
      title: "【繪圖過程縮時】20250830",
      subtitle: "角色上色與氛圍細化過程",
      tools: ["Clip Studio Paint"]
    },
    {
      id: "yt-speedpaint-3",
      category: "2d-illustration",
      type: "youtube",
      youtubeId: "TDqv3BSCgG8",
      title: "【繪圖過程縮時】20250602",
      subtitle: "角色插畫完稿記錄",
      tools: ["Clip Studio Paint"]
    },
    {
      id: "yt-speedpaint-4",
      category: "2d-illustration",
      type: "youtube",
      youtubeId: "O05vIU7LnPc",
      title: "【繪圖過程縮時】20241229",
      subtitle: "插畫構圖與光影繪製",
      tools: ["Clip Studio Paint"]
    },
    {
      id: "yt-speedpaint-5",
      category: "2d-illustration",
      type: "youtube",
      youtubeId: "HlPE6AH5fgs",
      title: "【繪圖過程縮時】直播間待機室靜態桌布",
      subtitle: "空間透視與溫馨室內場景繪製",
      tools: ["Clip Studio Paint"]
    },
    {
      id: "yt-speedpaint-6",
      category: "2d-illustration",
      type: "youtube",
      youtubeId: "V0aN9GX-M2o",
      title: "【繪圖過程縮時】20250811",
      subtitle: "角色與細節完稿縮時",
      tools: ["Clip Studio Paint"]
    },

    // ========================
    // 7. 展場設計 & UI/UX
    // ========================
    {
      id: "exhibit-zhongshan-1",
      category: "exhibition-uiux",
      type: "image",
      title: "中山樓四季展廳 — 互動媒體展覽規劃 01",
      subtitle: "空間視覺整合與多媒體互動裝置現場",
      tools: ["展場規劃", "互動媒體"],
      src: "assets/images/exhibit-zhongshan-1.webp"
    },
    {
      id: "exhibit-zhongshan-2",
      category: "exhibition-uiux",
      type: "image",
      title: "中山樓史展覽 — 現場展區實景 02",
      subtitle: "展覽動線、投影與實體視覺配置",
      tools: ["展場規劃", "視覺設計"],
      src: "assets/images/exhibit-zhongshan-2.webp"
    },
    {
      id: "exhibit-zhongshan-3",
      category: "exhibition-uiux",
      type: "image",
      title: "中山樓展覽 — 展牆與裝置細節 03",
      subtitle: "文化歷史展廳沉浸式體驗設計",
      tools: ["展場設計"],
      src: "assets/images/exhibit-zhongshan-3.webp"
    },
    {
      id: "exhibit-hcu-future",
      category: "exhibition-uiux",
      type: "image",
      title: "科技未來服裝展演視覺設計",
      subtitle: "跨媒材展覽主視覺與舞台規劃",
      tools: ["展場視覺"],
      src: "assets/images/exhibit-hcu-future.webp"
    },
    {
      id: "uiux-metro-01",
      category: "exhibition-uiux",
      type: "image",
      title: "2023 捷運 GO — APP 介面與流程設計 01",
      subtitle: "行動端 UI 元件系統與清晰資訊層級",
      tools: ["Figma", "UI/UX"],
      src: "assets/images/uiux-metro-01.webp"
    },
    {
      id: "uiux-metro-02",
      category: "exhibition-uiux",
      type: "image",
      title: "2023 捷運 GO — 功能頁面設計 02",
      subtitle: "使用者旅程與互動體驗優化",
      tools: ["Figma", "UI/UX"],
      src: "assets/images/uiux-metro-02.webp"
    },
    {
      id: "uiux-chr-ar",
      category: "exhibition-uiux",
      type: "image",
      title: "CHR 全有織造 AR 織帶型錄 — UI 設計",
      subtitle: "結合 AR 掃描與產品型錄的直覺介面",
      tools: ["Figma", "AR UI"],
      src: "assets/images/uiux-chr-ar.webp"
    },
    {
      id: "uiux-hcp",
      category: "exhibition-uiux",
      type: "image",
      title: "HCP 河見泵浦檢修 APP — UI/UX 設計",
      subtitle: "現場工程人員易讀、低誤觸檢修介面",
      tools: ["Figma", "UI/UX"],
      src: "assets/images/uiux-hcp.webp"
    },
    {
      id: "uiux-hiend3d",
      category: "exhibition-uiux",
      type: "image",
      title: "3D 專案管理平台 — 介面設計",
      subtitle: "3D 素材庫篩選與專案卡片工作流",
      tools: ["Figma", "Web UI"],
      src: "assets/images/uiux-hiend3d.webp"
    },
    {
      id: "uiux-sysmh-ar",
      category: "exhibition-uiux",
      type: "image",
      title: "國父紀念館 AR 導覽 APP — 介面規劃",
      subtitle: "文化場館互動大地圖與導覽介面",
      tools: ["Figma", "AR UI"],
      src: "assets/images/uiux-sysmh-ar.webp"
    }
  ],

  skills: [
    {
      group: "3D 美術與即時引擎",
      tone: "cool",
      items: ["Maya", "3ds Max", "Blender", "Unity", "Substance Painter", "Substance Designer", "NVIDIA Omniverse", "V-Ray", "Unity HDRP", "Shader Graph", "Particle VFX"]
    },
    {
      group: "2D 創作與動態演出",
      tone: "warm",
      items: ["Clip Studio Paint", "Photoshop", "Illustrator", "Spine2D", "Live2D Cubism", "After Effects", "角色設計與拆圖"]
    },
    {
      group: "互動開發與介面設計",
      tone: "cool",
      items: ["Unity C# 腳本", "Unity WebGL 小遊戲", "AR / VR 互動應用", "Figma UI/UX", "前後台資料串接"]
    },
    {
      group: "跨領域與教學協作",
      tone: "warm",
      items: ["商業展場空間設計", "線下與線上技術教學", "視覺化教材編製", "跨部門美術技術溝通"]
    }
  ],

  experience: [
    {
      period: "2022 – 至今",
      role: "3D 遊戲美術講師",
      org: "赫綵設計學院、校外專任／特約講師",
      desc: "講授 3D 建模、Unity 遊戲美術與開發流程，擅長將複雜管線轉化為系統化實作步驟。"
    },
    {
      period: "2018 – 至今",
      role: "商業插畫繪師",
      org: "自由接案（出版社小說封面、Vtuber 產業）",
      desc: "承接商業小說封面、Vtuber 角色設計、Live2D 拆圖建模與音樂 PV 曲繪周邊。"
    },
    {
      period: "2024 – 2025",
      role: "展場設計",
      org: "沐熙創意",
      desc: "負責重機展、半導體展、美容展與建材展等大型商業展會空間規劃與攤位視覺設計。"
    },
    {
      period: "2022 – 2023",
      role: "場景美術、特效演出",
      org: "樹芽遊戲",
      desc: "負責 3D 手遊場景建置、燈光氛圍與角色技能粒子特效（VFX）及 Shader Graph 演出。"
    },
    {
      period: "2020 – 2022",
      role: "技術美術（Technical Artist）",
      org: "台灣盈米科技股份有限公司",
      desc: "跨足 Unity WebGL 小遊戲、企業 AR APP、VR 展廳與 UI/UX 整合，銜接美術與程式開發。"
    }
  ],

  education: {
    period: "2016 – 2020",
    school: "玄奘大學",
    department: "視覺傳達設計學系 — 數位多媒體組",
    degree: "學士"
  },

  milestones: [
    { year: "2025", title: "企業／個人勢 Vtuber 虛擬形象與周邊繪製、製作" },
    { year: "2025", title: "建材展 — 翰可國際股份有限公司展場設計" },
    { year: "2025", title: "美容展 — 何麗美加展場設計" },
    { year: "2024", title: "半導體展 — 吉利康股份有限公司展場設計" },
    { year: "2024", title: "Top2 重機展 — 展場規劃與攤位設計" },
    { year: "2022", title: "HCP 河見 — 泵浦檢修回報 APP" },
    { year: "2022", title: "CHR 全有織造 — AR 織帶型錄 APP" },
    { year: "2022", title: "光陽玻斯特 — 倫敦觀光節台灣館宣傳影片動畫製作" },
    { year: "2022", title: "新北兒藝節怪獸特攻隊 — 網頁小遊戲製作" },
    { year: "2021", title: "中國信託點燃生命之火募款網站 — 網頁小遊戲製作" },
    { year: "2021", title: "中山樓四季展廳中山樓史展覽規劃 — 互動媒體與動畫製作" },
    { year: "2020", title: "台塑集團南亞塑膠 — 車用皮革展示系統製作" },
    { year: "2018", title: "故宮 VR 虛擬博物館展廳 — 3D 場景製作" },
    { year: "2017", title: "新勢國小《斑的傳家之寶》— 動畫製作" }
  ],

  collaborations: [
    "獨立遊戲團隊", "教育產業", "文化局", "國防部", "科技部",
    "博物館", "南亞塑膠", "織品與工業廠商", "觀光景點", "出版社與 Vtuber 產業"
  ],

  contact: {
    email: "may8312001@gmail.com",
    lineId: "@maktia",
    youtubeName: "郇淵*mia",
    youtubeUrl: "https://www.youtube.com/@Maktia",
    sketchfabUrl: "https://sketchfab.com/maktia86",
    itchUrl: "https://maktia8688.itch.io/catcangohome"
  }
};
