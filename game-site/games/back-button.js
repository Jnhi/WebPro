/*
 * 游戏页通用「返回作品集」按钮
 * 由站点根目录的 play.html 自动注入到游戏页面，无需手动在游戏页加代码。
 * 想改文字 / 位置 / 颜色，改下面 CONFIG 里的值即可。
 */
(function () {
  var CONFIG = {
    label: '← 返回作品集',      // 按钮文字
    backUrl: '../../index.html', // 返回地址（游戏页在 games/gameX/ 下，回到站点首页）
    position: 'top-left'         // 可选：top-left / top-right / bottom-left / bottom-right
  };

  var pos = {
    'top-left':     'top:16px;left:16px;',
    'top-right':    'top:16px;right:16px;',
    'bottom-left':  'bottom:16px;left:16px;',
    'bottom-right': 'bottom:16px;right:16px;'
  }[CONFIG.position] || 'top:16px;left:16px;';

  var style = document.createElement('style');
  style.textContent =
    '.back-home-btn{' +
      'position:fixed;' + pos +
      'z-index:2147483647;' +
      'display:inline-block;padding:11px 18px;' +
      'background:rgba(15,17,23,.82);color:#f2f3f7;' +
      'border:1px solid rgba(255,255,255,.22);border-radius:999px;' +
      'font:14px/1 -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;' +
      'text-decoration:none;letter-spacing:.3px;' +
      'backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);' +
      'box-shadow:0 4px 18px rgba(0,0,0,.35);' +
      'transition:background .2s,transform .2s;' +
    '}' +
    '.back-home-btn:hover{background:rgba(124,140,255,.92);transform:translateY(-1px);}' +
    '.back-home-btn:active{transform:translateY(0);}' +
    '@media(max-width:600px){' +
      '.back-home-btn{padding:9px 14px;font-size:13px;}' +
    '}';

  var btn = document.createElement('a');
  btn.className = 'back-home-btn';
  // 按钮在 iframe 里运行，target=_top 保证点击后整个页面跳回首页，
  // 而不是只在游戏框架内部跳转
  btn.target = '_top';
  btn.href = CONFIG.backUrl;
  btn.textContent = CONFIG.label;

  // 进入全屏时把按钮挪进全屏元素，保证全屏下也能看到返回入口
  function place() {
    var fs = document.fullscreenElement || document.webkitFullscreenElement ||
             document.mozFullScreenElement || document.msFullscreenElement;
    var host = fs && fs.nodeType === 1 ? fs : document.body;
    if (btn.parentNode !== host) host.appendChild(btn);
  }

  document.head.appendChild(style);
  place();
  document.addEventListener('fullscreenchange', place);
  document.addEventListener('webkitfullscreenchange', place);
})();
