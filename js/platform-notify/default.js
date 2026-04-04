globalThis.__PLATFORM__ = { id: 'cloudflare', name: 'CF Pages' };

(function () {
    if (typeof document === 'undefined') return;
    const init = () => {
        const el = document.createElement('div');
        el.innerHTML = '已连接至 CF Pages';
        el.style.cssText = 'position:fixed;bottom:8px;left:14px;font-size:11px;color:#999;opacity:0.5;z-index:9999;user-select:none;transition:all 0.3s;cursor:default';
        el.addEventListener('mouseenter', () => {
            el.style.opacity = '1';
            el.style.color = '#fff';
        });
        el.addEventListener('mouseleave', () => {
            el.style.opacity = '0.5';
            el.style.color = '#999';
        });
        document.body.appendChild(el);
    };
    document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();