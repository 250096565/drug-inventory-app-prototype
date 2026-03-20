document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;
  document.querySelectorAll('[data-nav]').forEach(el => {
    if (el.dataset.nav === page) el.classList.add('active');
  });

  const saveBtn = document.getElementById('save-demo');
  if (saveBtn) {
    saveBtn.addEventListener('click', () => {
      const toast = document.createElement('div');
      toast.textContent = '已保存原型示意（演示数据未真正入库）';
      toast.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:88px;background:#172033;color:#fff;padding:12px 16px;border-radius:12px;font-size:13px;box-shadow:0 10px 30px rgba(0,0,0,.18);z-index:30;';
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 1800);
    });
  }
});
