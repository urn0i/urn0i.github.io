/* =========================================================
   Uruoi's Portfolio - script.js
   1. セクションのフェードイン
   2. Works画像のライトボックス
   3. トップへ戻るボタン
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. フェードイン ---------- */
  const blocks = document.querySelectorAll('.block');

  if ('IntersectionObserver' in window && !reduceMotion) {
    const fadeObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target); // 一度表示したら監視を止める
        }
      });
    }, { threshold: 0.12 });

    blocks.forEach(block => {
      block.classList.add('fade-in-ready'); // JSが動く場合のみ非表示状態にする
      fadeObserver.observe(block);
    });
  }

  /* ---------- 2. ライトボックス ---------- */
  const images = document.querySelectorAll('#works img');

  if (images.length > 0) {
    // オーバーレイを生成
    const overlay = document.createElement('div');
    overlay.className = 'lightbox';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', '拡大表示');
    overlay.innerHTML =
      '<button type="button" class="lightbox-close" aria-label="閉じる">&times;</button>' +
      '<img class="lightbox-img" alt="">';
    document.body.appendChild(overlay);

    const lightboxImg = overlay.querySelector('.lightbox-img');
    const closeBtn = overlay.querySelector('.lightbox-close');
    let lastFocused = null;

    const openLightbox = (img) => {
      lastFocused = document.activeElement;
      lightboxImg.src = img.currentSrc || img.src;
      lightboxImg.alt = img.alt;
      overlay.classList.add('is-open');
      document.body.classList.add('no-scroll');
      closeBtn.focus();
    };

    const closeLightbox = () => {
      overlay.classList.remove('is-open');
      document.body.classList.remove('no-scroll');
      if (lastFocused) lastFocused.focus();
    };

    images.forEach(img => {
      img.classList.add('zoomable');
      img.tabIndex = 0; // キーボード操作にも対応
      img.addEventListener('click', () => openLightbox(img));
      img.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(img);
        }
      });
    });

    // 背景クリックで閉じる(画像自体のクリックでは閉じない)
    overlay.addEventListener('click', (e) => {
      if (e.target !== lightboxImg) closeLightbox();
    });
    closeBtn.addEventListener('click', closeLightbox);

    // ESCキーで閉じる
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
        closeLightbox();
      }
    });
  }

  /* ---------- 3. トップへ戻るボタン ---------- */
  const topBtn = document.createElement('button');
  topBtn.type = 'button';
  topBtn.className = 'back-to-top';
  topBtn.setAttribute('aria-label', 'ページの先頭へ戻る');
  topBtn.innerHTML = '&uarr;';
  document.body.appendChild(topBtn);

  const toggleTopBtn = () => {
    topBtn.classList.toggle('is-show', window.scrollY > 400);
  };
  window.addEventListener('scroll', toggleTopBtn, { passive: true });
  toggleTopBtn();

  topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });
});
