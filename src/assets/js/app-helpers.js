/**
 * 💎 ELITE THEME - SECURE APP HELPERS
 * --------------------------------------
 * تم تعديل الدوال لتكون "Safe" وتتحقق من وجود العناصر
 * لضمان عدم توقف الجافا سكريبت في حال غياب عنصر معين.
 */

export default class AppHelpers {

  /**
   * @param {string} selector
   * @param {array<string>} classes1
   * @param {array<string>} classes2
   * @param callback
   */
  toggleClassIf(selector, classes1, classes2, callback) {
    document.querySelectorAll(selector).forEach(element => this.toggleElementClassIf(element, classes1, classes2, callback));
    return this;
  }

  toggleElementClassIf(elements, classes1, classes2, callback) {
    if (!elements) return this;
    
    classes1 = Array.isArray(classes1) ? classes1 : classes1.split(' ');
    classes2 = Array.isArray(classes2) ? classes2 : classes2.split(' ');
    const elementsArray = Array.isArray(elements) ? elements : [elements];
  
    elementsArray.forEach(element => {
      if (!element) return;
      const isClasses1 = callback(element);
      element.classList.remove(...(isClasses1 ? classes2 : classes1));
      element.classList.add(...(isClasses1 ? classes1 : classes2));
    });
  
    return this;
  }

  /**
   * @param {string|HTMLElement} selector
   * @return {null|HTMLElement}
   */
  element(selector) {
    if (!selector) return null;
    if (typeof selector == 'object') {
      return selector;
    }
    const multiSelectors = ['.total-price', '.before-price', '.product-weight'];
    if (multiSelectors.includes(selector)) {
      return document.querySelectorAll(selector);
    }
    return document.querySelector(selector);
  }

  /**
   * @param {string} action
   * @param {string|HTMLElement} element
   * @param {function} callback
   * @param {object|undefined} options
   * @return {AppHelpers}
   */
  on(action, element, callback, options = {}) {
    if (!element) return this;
    
    if (typeof element == 'object') {
      const el = this.element(element);
      if (el) el.addEventListener(action, callback, options);
      return this;
    }

    document.querySelectorAll(element).forEach(el => el.addEventListener(action, callback, options));
    return this;
  }

  onClick(element, callback) {
    return this.on('click', element, callback);
  }

  all(element, callback) {
    if (!element) return this;
    document.querySelectorAll(element).forEach(callback);
    return this;
  }

  /**
   * الدوال المعدلة لتكون آمنة (Safe Functions)
   */
  hideElement(element) {
    let el = this.element(element);
    if (el) el.style.display = 'none';
    return this;
  }

  showElement(element, display = 'block') {
    let el = this.element(element);
    if (el) el.style.display = display;
    return this;
  }

  removeClass(element, className) {
    let el = this.element(element);
    // التحقق من وجود العنصر ومن وجود الـ classList
    if (el && el.classList) {
        const classes = Array.from(arguments).slice(1);
        if (classes.length) el.classList.remove(...classes);
    }
    return this;
  }

  addClass(element, className) {
    let el = this.element(element);
    if (el && el.classList) {
        const classes = Array.from(arguments).slice(1);
        if (classes.length) el.classList.add(...classes);
    }
    return this;
  }

  // دالة إضافية مفيدة للتأكد من وجود العنصر قبل تنفيذ أي أمر
  exists(selector) {
    return !!document.querySelector(selector);
  }
}
