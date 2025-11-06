
# 研究生菜谱 Agent · 深度链接版（Next.js + Tailwind）

一个**好看**、可直接部署到 Vercel 的最小网站：支持把研究生友好的菜谱卡片一键**深度链接**到美团/美团外卖（示例链接格式，需你按最新官方文档替换）。

---

## 一步一步部署（适合完全新手）

### 0. 先安装 Node.js
- Windows/Mac: 到 https://nodejs.org/ 下载 **LTS** 版本并安装。
- 安装完成后，打开终端（Mac: 终端；Windows: PowerShell），输入：
  ```bash
  node -v
  npm -v
  ```
  能显示版本号即可。

### 1. 在本地运行
1) 解压本项目压缩包，终端 `cd` 进入项目目录：
```bash
cd grad-recipe-agent-deeplink
```

2) 安装依赖：
```bash
npm install
```

3) 启动开发服务器：
```bash
npm run dev
```
4) 浏览器打开 http://localhost:3000 就能看到页面。

> 修改 `lib/deeplink.ts` 里的链接构造函数，替换为你验证可用的 **scheme / https** 格式。

### 2. 一键部署到 Vercel
1) 打开 https://vercel.com ，用 GitHub 登录（会提示授权）。
2) 在 Vercel 仪表盘点 **Add New → Project**，选择 **Import** 本项目：
   - 方案A（推荐）：先把此项目上传到你的 **GitHub 新仓库**，再在 Vercel 选择该仓库导入；
   - 方案B：在 Vercel 里选择 **Add New… → Project** → **Create**，上传本地代码（需 Vercel CLI 或 Zip）。
3) 一路下一步，框架会自动识别 **Next.js**，构建命令默认即可（`npm run build`）。
4) 构建完成后会显示一个域名，如 `https://your-name.vercel.app`，点开即是上线网站。

### 3. 美化与定制
- 配色在 `tailwind.config.ts` → `theme.extend.colors.brand`；
- 卡片 UI 在 `components/RecipeCard.tsx`；
- 页面内容在 `app/page.tsx`；
- 全局样式在 `app/globals.css`。

### 4. 深度链接占位说明（重要）
- 当前 `lib/deeplink.ts` 的 scheme/https 均为**占位示例**；请用你验证的**官方支持**链接替换；
- 打开策略采用 **Scheme → Web/H5 → 应用商店** 的三段式兜底，前端可用、体验平滑；
- iOS/Android 的商店地址也可替换为更精确的应用 ID 页面。

### 5. 常见问题
- 终端报权限：Mac 可能需要在“系统设置→隐私与安全性”允许终端/浏览器。  
- 端口被占用：改用 `npm run dev -- -p 5173`（或关掉占用 3000 的程序）。  
- 样式不生效：确认 `app/globals.css` 被引入（已在 `app/layout.tsx` 默认引入）。

---

## 项目结构
```
grad-recipe-agent-deeplink/
├─ app/
│  ├─ layout.tsx        # 根布局（含字体）
│  ├─ page.tsx          # 首页（搜索、卡片列表）
│  └─ globals.css       # Tailwind 全局样式
├─ components/
│  └─ RecipeCard.tsx    # 菜卡片组件（按钮在此）
├─ lib/
│  └─ deeplink.ts       # 深链构造与三段式唤起策略
├─ public/
│  └─ favicon.svg
├─ tailwind.config.ts
├─ postcss.config.mjs
├─ next.config.mjs
├─ package.json
└─ README.md
```

祝你部署顺利 🎉
