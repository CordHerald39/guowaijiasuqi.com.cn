/**
 * 国外加速器官网全局交互脚本
 * 具备弹窗广告控制（每次打开或刷新页面均触发弹窗）
 */
(function() {
  function initAdPopup() {
    var overlay = document.getElementById('ad-popup-overlay');
    if (!overlay) return;

    // 每次打开或刷新页面均弹出
    setTimeout(function() {
      overlay.classList.add('is-active');
    }, 400);

    var closeBtn = overlay.querySelector('.popup-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', function(e) {
        e.preventDefault();
        overlay.classList.remove('is-active');
      });
    }

    // 点击遮罩空白区域也可便捷关闭，兼顾可用性
    overlay.addEventListener('click', function(e) {
      if (e.target === overlay) {
        overlay.classList.remove('is-active');
      }
    });

    // 支持 ESC 快捷关闭
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && overlay.classList.contains('is-active')) {
        overlay.classList.remove('is-active');
      }
    });
  }

  // DOM 就绪后立即执行
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAdPopup);
  } else {
    initAdPopup();
  }
})();
