'use client';

import { lazy, Suspense, useEffect, useState } from 'react';

/*
 * 首屏用不到、但每页都要有的两件「后台工具」：
 *
 * - SiteSearch：一个 <dialog>，靠 ⌘K / `/` 或点击打开。服务端渲染出来的是空壳
 *   （没有查询就没有结果），无 JS 时本来也打不开，所以推迟它不损失任何内容，
 *   只省下它的 chunk 与首屏那几个 DOM 节点。
 * - PrintTheme：纯事件监听（beforeprint/afterprint），渲染 null。
 *
 * 早先两者都直接挂在 layout 里，于是每个页面的首屏 modulepreload 都带着它们。
 * 现在改成首屏绘制完之后、主线程空闲时再 import。
 *
 * 代价：⌘K 在页面加载后头一两秒内还不起作用；打印主题在同样窗口内的 Ctrl+P
 * 可能拿到暗色。这两个都只在「刚打开页面、立刻用快捷键」时才会撞上。
 *
 * 注意 BackToTop 不在这里：它除了按钮还负责维护 <html data-scrolled>，
 * 那是全站布局依赖的状态，必须随首屏一起挂上。
 */
const SiteSearch = lazy(() =>
  import('./site-search').then((mod) => ({ default: mod.SiteSearch })),
);
const PrintTheme = lazy(() =>
  import('./print-theme').then((mod) => ({ default: mod.PrintTheme })),
);

type IdleWindow = Window & {
  requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

export function DeferredChrome() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const win = window as IdleWindow;
    if (win.requestIdleCallback) {
      const id = win.requestIdleCallback(() => setReady(true), { timeout: 2500 });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => setReady(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  // 没到点就什么都不渲染：服务端也因此不会输出这两个组件的 HTML。
  if (!ready) return null;

  return (
    <Suspense fallback={null}>
      <SiteSearch />
      <PrintTheme />
    </Suspense>
  );
}
