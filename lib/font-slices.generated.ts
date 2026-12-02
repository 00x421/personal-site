// 由 split-fonts.py 生成，请勿手工编辑。
// 首屏关键片：每个字重第 0 片，覆盖首页可见的衬线文字。
// layout.tsx 用它们输出 <link rel="preload">，让字体与 CSS 并行下载。
// 700 不在其中：它只服务 .brand 这一个字标，而字标已改用 500（见 split-fonts.py
// 的 CRITICAL_SKIP 与 globals.css 里 .brand 的注释）。
export const criticalFontSlices = [
  { weight: 400, href: '/fonts/slices/noto-serif-sc-400-s0.fe06248a.woff2' },
  { weight: 500, href: '/fonts/slices/noto-serif-sc-500-s0.11eea0f2.woff2' },
] as const;
