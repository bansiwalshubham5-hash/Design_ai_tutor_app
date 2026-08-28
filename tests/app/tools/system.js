/* app/tools/system.js — actions that touch the device rather than the lesson. */
(function (root) {
  const NS = root.Chalk = root.Chalk || {};
  const FRAMES = {
    ios: { component: 'IOSDevice', width: 402, height: 874, padTop: '58px', padBottom: '40px' },
    android: { component: 'AndroidDevice', width: 412, height: 892, padTop: '18px', padBottom: '22px' },
  };
  NS.System = {
    frames: FRAMES,
    frame(device) { return FRAMES[device] || FRAMES.ios; },
    applySafeArea(device) {
      const f = NS.System.frame(device);
      const root = document.documentElement.style;
      root.setProperty('--pt', f.padTop);
      root.setProperty('--pb', f.padBottom);
    },
    openInTab() { try { window.open(window.location.href, '_blank'); } catch (e) {} },
  };
})(window);
