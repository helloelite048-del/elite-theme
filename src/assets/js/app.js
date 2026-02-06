9import MobileMenu from 'mmenu-light';
import Swal from 'sweetalert2';
import Anime from './partials/anime';
import initTootTip from './partials/tooltip';
import AppHelpers from "./app-helpers";
import anime from 'animejs'; 

/**
 * 💎 ELITE THEME - THE MASTER SCRIPT
 * --------------------------------------
 * Developed by : Marwan | Elite Theme
 * Features: Animations, Parallax, Protection, & Luxury UI
 */

class App extends AppHelpers {
  constructor() {
    super();
    window.app = this;
  }

  loadTheApp() {
    this.commonThings();
    this.initiateNotifier();
    this.initiateMobileMenu();
    
    if (header_is_sticky) {
      this.initiateStickyMenu();
    }
    
    this.initAddToCart();
    this.initiateDropdowns();
    this.initiateModals();
    this.initiateCollapse();
    this.initAttachWishlistListeners();
    
    // 💎 [Elite Edition] تشغيل المحرك البصري ونظام الحماية
    this.initEliteAnimations();
    this.initEliteParallax();
    this.initEliteProtection();

    // التأكد من جاهزية القوائم الإضافية
    const menuDirInterval = setInterval(() => {
      if (document.querySelector('#more-menu-dropdown')) {
        this.changeMenuDirection();
        clearInterval(menuDirInterval);
      }
    }, 100);

    initTootTip();
    this.loadModalImgOnclick();

    salla.comment.event.onAdded(() => window.location.reload());

    this.status = 'ready';
    document.dispatchEvent(new CustomEvent('theme::ready'));
    this.log('Elite Theme Fully Loaded & Protected 🛡️');
  }

  /**
   * 💎 حركات الظهور الملكية (Anime.js)
   */
  initEliteAnimations() {
    // 1. ظهور بطاقات المنتجات بتتابع انسيابي
    if (document.querySelector('.s-product-card-entry')) {
      anime({
        targets: '.s-product-card-entry',
        translateY: [40, 0],
        opacity: [0, 1],
        delay: anime.stagger(120), 
        easing: 'easeOutExpo',
        duration: 1500
      });
    }

    // 2. حركة النص الذهبي الفخم
    if (document.querySelector('.elite-gold-text')) {
      anime({
        targets: '.elite-gold-text',
        scale: [0.9, 1],
        opacity: [0, 1],
        easing: 'easeOutElastic(1, .8)',
        duration: 2000
      });
    }

    // 3. تحريك شريط الإعلانات العلوي عند التحميل
    if (document.querySelector('.elite-announcement-bar')) {
      anime({
        targets: '.elite-announcement-bar',
        translateY: [-35, 0],
        opacity: [0, 1],
        duration: 1000,
        easing: 'easeOutQuad'
      });
    }
  }

  /**
   * 💎 تأثير العمق البصري (Parallax)
   */
  initEliteParallax() {
    const banners = document.querySelectorAll('.s-block-hero-slider img');
    if (!banners.length) return;

    window.addEventListener('mousemove', (e) => {
      let x = (window.innerWidth / 2 - e.pageX) / 35;
      let y = (window.innerHeight / 2 - e.pageY) / 35;

      banners.forEach(img => {
        img.style.transform = `scale(1.1) translate(${x}px, ${y}px)`;
        img.style.transition = 'transform 0.2s ease-out'; 
      });
    });
  }

  /**
   * 🛡️ نظام حماية المحتوى والصور (Elite Protection)
   */
  initEliteProtection() {
    // منع النقر بالزر الأيمن
    document.addEventListener('contextmenu', event => event.preventDefault());

    // منع سحب الصور
    document.addEventListener('dragstart', event => {
        if (event.target.tagName === 'IMG') event.preventDefault();
    });

    // منع اختصارات المطورين (F12, Ctrl+U, etc.)
    document.addEventListener('keydown', (e) => {
      if (
        e.key === 'F12' || 
        (e.ctrlKey && e.shiftKey && e.key === 'I') || 
        (e.ctrlKey && e.key === 'u')
      ) {
        e.preventDefault();
        salla.notify.info('عذراً، محتوى هذا المتجر محمي حقوقياً');
      }
    });
  }

  log(message) {
    salla.log(`EliteTheme(Marwan)::${message}`);
    return this;
  }

  // --- المنطق الأساسي للمتجر (لا تقم بتعديله) ---

  changeMenuDirection() {
    setTimeout(() => {
      app.all('.root-level.has-children', item => {
        if (item.classList.contains('change-menu-dir')) return;
        app.on('mouseover', item, () => {
          let allSubMenus = item.querySelectorAll('.sub-menu');
          allSubMenus.forEach((submenu, idx) => {
            if (idx === 0) return;
            let rect = submenu.getBoundingClientRect();
            if (rect.left < 10 || rect.right > window.innerWidth - 10) {
              app.addClass(item, 'change-menu-dir');
            }
          });
        });
      });
    }, 1000);
  }

  loadModalImgOnclick(){
    document.querySelectorAll('.load-img-onclick').forEach(link => {
      link.addEventListener('click', (event) => {
        event.preventDefault();
        let modal = document.querySelector('#' + link.dataset.modalId),
          img = modal.querySelector('img'),
          imgSrc = img.dataset.src;
        modal.open();
        if (img.classList.contains('loaded')) return;
        img.src = imgSrc;
        img.classList.add('loaded');
      })
    })
  }

  commonThings() {
    this.cleanContentArticles('.content-entry');
  }

  cleanContentArticles(elementsSelector) {
    let articleElements = document.querySelectorAll(elementsSelector);
    if (articleElements.length) {
      articleElements.forEach(article => {
        article.innerHTML = article.innerHTML.replace(/\&nbsp;/g, ' ')
      })
    }
  }

  isElementLoaded(selector){
    return new Promise((resolve=>{
      const interval=setInterval(()=>{
      if(document.querySelector(selector)){
        clearInterval(interval)
        return resolve(document.querySelector(selector))
      }
     },160)
    }))
  }

  initiateNotifier() {
    salla.notify.setNotifier(function (message, type, data) {
      if (window.enable_add_product_toast && data?.data?.googleTags?.event === "addToCart") {
        return;
      }
      if (typeof message == 'object') {
        return Swal.fire(message).then(type);
      }

      return Swal.mixin({
        toast: true,
        position: salla.config.get('theme.is_rtl') ? 'top-start' : 'top-end',
        showConfirmButton: false,
        timer: 2000
      }).fire({
        icon: type,
        title: message,
        showCloseButton: true,
        timerProgressBar: true
      })
    });
  }

  initiateMobileMenu() {
    this.isElementLoaded('#mobile-menu').then((menu) => {
      const mobileMenu = new MobileMenu(menu, "(max-width: 1024px)", "( slidingSubmenus: false)");
      salla.lang.onLoaded(() => {
        mobileMenu.navigation({ title: salla.lang.get('blocks.header.main_menu') });
      });
      const drawer = mobileMenu.offcanvas({ position: salla.config.get('theme.is_rtl') ? "right" : 'left' });

      this.onClick("a[href='#mobile-menu']", event => {
        document.body.classList.add('menu-opened');
        event.preventDefault() || drawer.close() || drawer.open()
      });
      this.onClick(".close-mobile-menu", event => {
        document.body.classList.remove('menu-opened');
        event.preventDefault() || drawer.close()
      });
    });
  }

  initAttachWishlistListeners() {
    let isListenerAttached = false;
    function toggleFavoriteIcon(id, isAdded = true) {
      document.querySelectorAll('.s-product-card-wishlist-btn[data-id="' + id + '"]').forEach(btn => {
        app.toggleElementClassIf(btn, 's-product-card-wishlist-added', 'not-added', () => isAdded);
      });
    }
    if (!isListenerAttached) {
      salla.wishlist.event.onAdded((event, id) => toggleFavoriteIcon(id));
      salla.wishlist.event.onRemoved((event, id) => toggleFavoriteIcon(id, false));
      isListenerAttached = true;
    }
  }

  initiateStickyMenu() {
    let header = this.element('#mainnav');
    if (!header) return;
    window.addEventListener('scroll', () => {
      window.scrollY >= 200 ? header.classList.add('fixed-header') : header.classList.remove('fixed-header');
    }, { passive: true });
  }

  initiateDropdowns() {
    this.onClick('.dropdown__trigger', ({ target: btn }) => {
      btn.parentElement.classList.toggle('is-opened');
    });
  }

  initiateModals() {
    this.onClick('[data-modal-trigger]', e => {
      let id = '#' + e.target.dataset.modalTrigger;
      this.removeClass(id, 'hidden');
      setTimeout(() => this.toggleModal(id, true));
    });
    salla.event.document.onClick("[data-close-modal]", e => this.toggleModal('#' + e.target.dataset.closeModal, false));
  }

  toggleModal(id, isOpen) {
    this.toggleClassIf(`${id} .s-salla-modal-overlay`, 'opacity-100', 'opacity-0', () => isOpen)
      .toggleElementClassIf(document.body, 'modal-is-open', 'modal-is-closed', () => isOpen);
    if (!isOpen) setTimeout(() => this.addClass(id, 'hidden'), 350);
  }

  initiateCollapse() {
    document.querySelectorAll('.btn--collapse').forEach((trigger) => {
      const content = document.querySelector('#' + trigger.dataset.show);
      if (!content) return;
      trigger.addEventListener('click', () => {
        this.toggleElementClassIf([content, trigger], 'is-closed', 'is-opened', () => content.classList.contains('is-closed'));
      });
    });
  }

  initAddToCart() {
    salla.cart.event.onUpdated(summary => {
      document.querySelectorAll('[data-cart-total]').forEach(el => el.innerHTML = salla.money(summary.total));
      document.querySelectorAll('[data-cart-count]').forEach(el => el.innerText = salla.helpers.number(summary.count));
    });
  }
}

salla.onReady(() => (new App).loadTheApp());
window.addEventListener('scroll', function() {
    const header = document.getElementById('site-header');
    if (window.scrollY > 50) {
        header.style.background = 'rgba(0, 0, 0, 0.8)';
        header.style.backdropFilter = 'blur(20px)';
        header.style.borderBottom = '1px solid rgba(212, 175, 55, 0.1)';
    } else {
        header.style.background = 'transparent';
        header.style.backdropFilter = 'none';
        header.style.borderBottom = 'none';
    }
});

