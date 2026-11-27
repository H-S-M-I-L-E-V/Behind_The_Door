/* main.js — միացնում է ամեն ինչ */
(function () {
  const G = window.G;
  function boot() {
    G.initLang();
    G.applySize();
    G.Scene.init();
    G.Screens.initTitle();
    G.onLang = () => { G.Screens.renderMenu(); G.Screens.renderLangRow(); G.UI.setHud(); };
    document.body.addEventListener('pointerdown', () => G.Audio.init(), { once: true });
    G.$('#btnJournal').addEventListener('click', () => G.UI.journal());
    G.$('#signs').addEventListener('click', () => G.UI.journal());
    G.$('#btnSettings').addEventListener('click', () => G.UI.settings());
    G.$('#btnMute').addEventListener('click', () => { G.Audio.setMuted(!G.Audio.isMuted()); G.UI.setHud(); });
    G.$('#btnMenu').addEventListener('click', async () => {
      const c = await G.UI.modal(G.t('menu.title'), G.t('menu.body'), [
        { id: 'back', label: G.t('menu.back'), cls: 'primary' }, { id: 'how', label: G.t('m.how') }, { id: 'home', label: G.t('menu.home') }]);
      if (c === 'how') G.UI.howto(); else if (c === 'home') location.reload();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
