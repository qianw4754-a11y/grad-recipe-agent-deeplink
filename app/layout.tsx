
export const metadata = {
  title: "研究生菜谱 Agent · 深链版 MVP",
  description: "快速链接美团/外卖，一键买齐或点同款 — 研究生生活友好",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen bg-gradient-to-b from-brand-50 to-white text-gray-900 antialiased" style={{fontFamily: "Inter, ui-sans-serif, system-ui"}}>
        {children}
      </body>
    </html>
  );
}
