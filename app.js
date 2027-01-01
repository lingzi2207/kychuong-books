/* =========================================================
   KỲ CHƯƠNG — Interactive Site Script
   Exact authentic publishing calculator formula, bilingual VI/EN switch,
   hero book spotlight, catalog filter, interactive book preview spread,
   policy modal (all 6 real policies), and quick search.
   ========================================================= */

(() => {
  'use strict';

  /* -----------------------------
     1. I18N (Exact VI & EN copy from kychuongbooks)
  ----------------------------- */
  const I18N = {
    vi: {
      brandSub: 'Dịch vụ xuất bản và truyền thông',
      navAbout: 'Về Kỳ Chương',
      navBooks: 'Ấn phẩm',
      navPreview: 'Đọc thử',
      navServices: 'Dịch vụ xuất bản',
      heroCtaBooks: 'Khám phá ấn phẩm',
      heroCtaQuote: 'Ước tính chi phí xuất bản',
      heroFollow: 'Kết nối',
      readPreview: 'Đọc thử',
      orderNow: 'Đặt mua →',
      aboutHeading: 'Về Kỳ Chương',
      aboutNote: 'Đồng hành từ bản thảo sơ khởi đến ấn phẩm trên kệ sách.',
      aboutP1: 'Với chúng tôi, việc xuất bản không chỉ là việc đưa một cuốn sách đến tay người đọc, mà còn là cách những câu chuyện, ý tưởng và tri thức được lưu giữ, chia sẻ và tiếp tục được khám phá theo những cách mới. Một cuốn sách không chỉ là một sản phẩm để đọc. Đó có thể là nơi lưu giữ một câu chuyện, một ý tưởng, một góc nhìn; ghi lại một thực hành; mở ra một cuộc đối thoại; hoặc mang đến cho người đọc một điều đáng để khám phá.',
      aboutP2: 'Kỳ Chương lựa chọn và phát triển những nội dung có giá trị và sức sống riêng, đưa sách đến với độc giả thông qua hoạt động xuất bản và phát hành. Bên cạnh các dự án do Kỳ Chương trực tiếp phát triển, chúng tôi đồng hành cùng tác giả, nghệ sĩ, nhà nghiên cứu, người làm văn hóa và các đơn vị có nhu cầu xuất bản, từ biên tập, thiết kế, sản xuất đến phát hành, với sự chú trọng đến nội dung, hình thức và cách tiếp cận của từng ấn phẩm.',
      aboutP3: 'Nếu bạn có một dự án sách hoặc ý tưởng muốn phát triển thành một ấn phẩm, Kỳ Chương luôn sẵn lòng lắng nghe và cùng trao đổi.',
      craft1Title: 'Tư vấn & Thẩm định',
      craft1Desc: 'Định hướng cấu trúc bản thảo, thể loại ấn phẩm, đối tượng độc giả và kế hoạch xuất bản.',
      craft2Title: 'Biên tập & Xin giấy phép',
      craft2Desc: 'Hiệu đính nội dung, soát bông cẩn trọng và hoàn thiện thủ tục giấy phép xuất bản chính thức.',
      craft3Title: 'Thiết kế & Dàn trang',
      craft3Desc: 'Chế tác bìa, typography song ngữ, nhịp điệu trang ruột và quy cách mỹ thuật phù hợp từng cuốn.',
      craft4Title: 'Soát in & Phát hành',
      craft4Desc: 'Giám sát in ấn, gia công thành phẩm và đưa ấn phẩm đến tay độc giả toàn quốc.',
      booksHeading: 'Ấn phẩm mới phát hành',
      booksSubtitle: 'Những ấn phẩm được Kỳ Chương tuyển chọn, liên kết xuất bản và phát hành.',
      filterAll: 'Tất cả (3)',
      filterArt: 'Sách nghệ thuật',
      filterHard: 'Bìa cứng',
      filterSoft: 'Bìa mềm',
      badgeHard: 'Bìa cứng',
      badgeSoft: 'Bìa mềm',
      badgeFeatured: 'Ấn phẩm chọn lọc',
      catMonograph: 'Sách nghệ thuật song ngữ',
      catArtistBook: 'Ấn phẩm nghệ thuật',
      authorNMQ: 'Tác giả: Nguyễn Minh Quang',
      authorLNMN: 'Tác giả: Lê Nguyễn Minh Như',
      pubKC: 'Phát hành bởi Kỳ Chương Di Nghệ',
      buyBook: 'Đặt mua sách',
      buyFahasa: 'Mua tại Fahasa ↗',
      readPreviewBtn: 'Đọc thử tại đây',
      readPreviewFB: 'Đọc thử tại đây ↗',
      previewHeading: 'Đọc thử: The Blues of Now',
      previewSubtitle: 'Hiện tại màu lam — Tác giả: Nguyễn Minh Quang (Andy Nguyen) · Artist / Tiến sĩ Mỹ thuật',
      orderThisBook: 'Đặt mua ấn phẩm này →',
      spreadTab1: 'I. Mục lục song ngữ',
      spreadTab2: 'II. Phiên bản bìa',
      spreadTab3: 'III. Cấu trúc & Chủ đề',
      spreadTab4: 'IV. Thông tin xuất bản',
      spreadTab5: 'V. Ảnh trang ruột',
      insidePending: 'Ảnh trang ruột đang cập nhật',
      pagePrev: '← Trang trước',
      pageNext: 'Trang sau →',
      servicesHeading: 'Dịch vụ xuất bản & Ước tính chi phí',
      servicesSubtitle: 'Chọn thể loại, số trang dự kiến và các hạng mục bạn cần để xem báo giá cơ sở ngay lập tức.',
      presetStandard: 'Gói cơ bản',
      presetFull: 'Gói trọn gói',
      presetClear: 'Bỏ chọn',
      calcStep1Title: 'Thông tin bản thảo',
      calcStep1Note: 'Ba thông tin bắt buộc để tính chi phí cơ sở.',
      labelCategory: 'Thể loại',
      labelPages: 'Số trang dự kiến',
      labelCopies: 'Số lượng bản in',
      hintPages: 'Trang Word khổ A4, font Times New Roman 12',
      hintCopies: 'Tối thiểu 100 bản',
      calcStep2Title: 'Dịch vụ tùy chọn',
      calcStep2Note: 'Chọn những dịch vụ bạn cần để xác định mức giá cơ sở. Giá thực tế phụ thuộc vào yêu cầu riêng, chất lượng bản thảo và biến động chi phí thị trường.',
      calcDisclaimer: 'Giá trên chỉ mang tính tham khảo, giá cuối cùng sẽ được xác nhận sau khi Kỳ Chương thẩm định bản thảo và trao đổi chi tiết cụ thể. Chi phí chưa bao gồm VAT.',
      receiptTitle: 'Báo giá tạm tính',
      receiptSub: 'Cập nhật theo lựa chọn của bạn',
      receiptTotal: 'TỔNG CỘNG',
      receiptCta: 'Liên hệ qua Email',
      copyQuote: 'Sao chép báo giá',
      footerDesc: 'Tuyển chọn, biên tập, thiết kế, xuất bản và phát hành sách nghệ thuật, sách nghiên cứu và ấn phẩm độc lập.',
      footerNavTitle: 'Điều hướng',
      footerPolicyTitle: 'Chính sách',
      footerPolicies: 'Chính sách & Điều khoản',
      footerContactTitle: 'Liên hệ'
    },
    en: {
      brandSub: 'Publishing & Communications Services',
      navAbout: 'About',
      navBooks: 'Publications',
      navPreview: 'Preview',
      navServices: 'Services',
      heroCtaBooks: 'Explore publications',
      heroCtaQuote: 'Estimate publishing cost',
      heroFollow: 'Connect',
      readPreview: 'Preview',
      orderNow: 'Order now →',
      aboutHeading: 'About Ky Chuong',
      aboutNote: 'Accompanying authors from early manuscript to finished print.',
      aboutP1: 'For us, publishing goes far beyond delivering a book to readers; it is the art of preserving, sharing, and discovering stories, ideas, and knowledge in entirely new ways. A book is never just a reading material. It can be a sanctuary for a story, an idea, or a perspective; a record of a practice; an invitation to a dialogue; or a gateway to meaningful exploration. Ky Chuong meticulously selects and develops content with its own intrinsic value and enduring vitality, bringing books to life through publishing and distribution.',
      aboutP2: 'Alongside our self-developed projects, we accompany authors, artists, researchers, cultural practitioners, and organizations throughout their publishing journey — from editing and design to production and distribution. We pour our dedication into the content, aesthetics, and unique approach of every single publication.',
      aboutP3: 'If you have a book project or an idea waiting to be crafted into print, Ky Chuong is always here to listen and collaborate.',
      craft1Title: 'Consultation & Review',
      craft1Desc: 'Manuscript assessment, publication structuring, audience alignment, and editorial planning.',
      craft2Title: 'Editing & Licensing',
      craft2Desc: 'Thorough copyediting, proofreading, and official publishing license procedures.',
      craft3Title: 'Design & Typesetting',
      craft3Desc: 'Cover art direction, bilingual typography, page rhythm, and tailored production specs.',
      craft4Title: 'Press Check & Release',
      craft4Desc: 'Print supervision, finishing craftsmanship, and distribution to readers.',
      booksHeading: 'New Releases',
      booksSubtitle: 'Curated publications co-published and distributed by Ky Chuong.',
      filterAll: 'All (3)',
      filterArt: 'Art books',
      filterHard: 'Hardcover',
      filterSoft: 'Softcover',
      filterOther: 'Other',
      badgeHard: 'Hardcover',
      badgeSoft: 'Softcover',
      badgeFeatured: 'Featured Edition',
      catMonograph: 'Bilingual Art Monograph',
      catArtistBook: 'Art Publication',
      authorNMQ: 'Author: Nguyễn Minh Quang',
      authorLNMN: 'Author: Lê Nguyễn Minh Như',
      pubKC: 'Distributed by Ky Chuong Di Nghe',
      buyBook: 'Order book',
      buyFahasa: 'Buy at Fahasa ↗',
      readPreviewBtn: 'Read preview',
      readPreviewFB: 'Read preview ↗',
      previewHeading: 'Preview: The Blues of Now',
      previewSubtitle: 'Hiện tại màu lam — Author: Nguyễn Minh Quang (Andy Nguyen) · Artist / PhD',
      orderThisBook: 'Order this edition →',
      spreadTab1: 'I. Bilingual Contents',
      spreadTab2: 'II. Cover Editions',
      spreadTab3: 'III. Structure & Themes',
      spreadTab4: 'IV. Colophon',
      spreadTab5: 'V. Inside Pages',
      insidePending: 'Photos of the inside pages are coming soon',
      pagePrev: '← Previous page',
      pageNext: 'Next page →',
      servicesHeading: 'Publishing Services & Cost Estimator',
      servicesSubtitle: 'Choose a category, estimated page count, and services to see an instant base quote (in VND).',
      presetStandard: 'Standard set',
      presetFull: 'Full package',
      presetClear: 'Clear all',
      calcStep1Title: 'Manuscript details',
      calcStep1Note: 'Three required inputs to calculate base publishing costs.',
      labelCategory: 'Category',
      labelPages: 'Estimated pages',
      labelCopies: 'Print run',
      hintPages: 'A4 Word pages, Times New Roman 12pt',
      hintCopies: 'Minimum 100 copies',
      calcStep2Title: 'Optional services',
      calcStep2Note: 'Select the services you need for an indicative base quote. Final pricing depends on manuscript condition, custom specs, and market rates.',
      calcDisclaimer: 'Prices shown are indicative estimates only; final quotes are confirmed after manuscript review and consultation. Excludes VAT.',
      receiptTitle: 'Estimated Quote',
      receiptSub: 'Updates live with your selections',
      receiptTotal: 'TOTAL',
      receiptCta: 'Inquire via Email',
      copyQuote: 'Copy quote',
      footerDesc: 'Curating, editing, designing, publishing, and distributing art books, research monographs, and independent publications.',
      footerNavTitle: 'Navigation',
      footerPolicyTitle: 'Policies',
      footerPolicies: 'Policies & Terms',
      footerContactTitle: 'Contact'
    }
  };

  let currentLang = 'vi';

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key]) el.innerHTML = dict[key];
    });
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.lang === lang);
    });
    // Links between index.html and bao-gia.html carry the language along
    document.querySelectorAll('a[href^="index.html"], a[href^="bao-gia.html"]').forEach(a => {
      const [path, hash] = a.getAttribute('href').split('#');
      a.setAttribute('href', pageUrl(path.split('?')[0], hash));
    });
  }

  // The language travels in the URL as well as localStorage, because storage
  // can be blocked when the site is embedded in Google Sites.
  function pageUrl(page, hash, params = {}) {
    const query = new URLSearchParams(params);
    if (currentLang !== 'vi') query.set('lang', currentLang);
    const qs = query.toString();
    return page + (qs ? `?${qs}` : '') + (hash ? `#${hash}` : '');
  }

  const urlParams = new URLSearchParams(location.search);

  function savedLanguage() {
    let lang = urlParams.get('lang');
    try { lang = lang || localStorage.getItem('kc-lang'); } catch {}
    return Object.hasOwn(I18N, lang) ? lang : 'vi';
  }

  function chooseLanguage(lang) {
    applyLanguage(lang);
    try { localStorage.setItem('kc-lang', lang); } catch {}
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    if (lang !== 'vi') url.searchParams.set('lang', lang);
    try { history.replaceState(null, '', url); } catch {}
  }

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => chooseLanguage(btn.dataset.lang));
  });

  applyLanguage(savedLanguage());

  /* -----------------------------
     2. Sticky Header & Mobile Drawer
  ----------------------------- */
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
    updateHeaderTone();
  }, { passive: true });

  // On the home page the header wears the book colour until the hero has passed
  const heroSection = document.querySelector('.hero');
  function updateHeaderTone() {
    if (!heroSection) return;
    header.classList.toggle('is-over-hero', heroSection.getBoundingClientRect().bottom > header.offsetHeight + 24);
  }
  window.addEventListener('resize', updateHeaderTone);
  updateHeaderTone();

  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  mobileMenuBtn.addEventListener('click', () => {
    const open = mobileDrawer.hidden;
    mobileDrawer.hidden = !open;
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
  });
  mobileDrawer.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('click', () => {
      mobileDrawer.hidden = true;
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  /* -----------------------------
     3. Active Nav Highlight on Scroll
  ----------------------------- */
  const sections = ['about', 'books', 'preview', 'services']
    .map(id => document.getElementById(id))
    .filter(Boolean);
  const navLinks = Array.from(document.querySelectorAll('.primary-nav .nav-link'));

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(l => {
            l.classList.toggle('is-active', l.getAttribute('href') === `#${entry.target.id}`);
          });
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(s => obs.observe(s));
  }

  /* -----------------------------
     4. Hero Book Spotlight Switcher
  ----------------------------- */
  const HERO_BOOKS = [
    {
      tag: 'Thông báo phát hành · Bìa cứng',
      title: 'The Blues of Now — Hiện tại màu lam',
      author: 'Nguyễn Minh Quang · NXB Mỹ Thuật & Kỳ Chương',
      theme: 'tbon-hc',
      img: 'assets/tbon-hc.png',
      alt: 'The Blues of Now - Hiện tại màu lam (Bìa cứng)',
      preview: '#preview',
      previewExternal: false,
      buy: 'https://forms.gle/Nxq3iygZEsd7jD5t9'
    },
    {
      tag: 'Thông báo phát hành · Bìa mềm',
      title: 'The Blues of Now — Hiện tại màu lam',
      author: 'Nguyễn Minh Quang · NXB Mỹ Thuật & Kỳ Chương',
      theme: 'tbon-sc',
      img: 'assets/tbon-sc.png',
      alt: 'The Blues of Now - Hiện tại màu lam (Bìa mềm)',
      preview: '#preview',
      previewExternal: false,
      buy: 'https://forms.gle/Nxq3iygZEsd7jD5t9',
      fahasa: 'https://www.fahasa.com/hien-tai-mau-lam-the-blues-of-now.html'
    },
    {
      tag: 'Ấn phẩm chọn lọc',
      title: "The other's dream",
      author: 'Lê Nguyễn Minh Như · Kỳ Chương Di Nghệ',
      theme: 'tod',
      img: 'assets/tod.png',
      alt: "The other's dream — Lê Nguyễn Minh Như",
      preview: 'https://www.facebook.com/share/p/1ECTckV56v/',
      previewExternal: true,
      buy: 'https://forms.gle/ZsCJ4uoLhM8c6Dak8'
    }
  ];

  const heroImg = document.getElementById('heroBookImg');
  const heroTag = document.getElementById('heroBookTag');
  const heroTitle = document.getElementById('heroBookTitle');
  const heroAuthor = document.getElementById('heroBookAuthor');
  const heroPreview = document.getElementById('heroBookPreview');
  const heroBuy = document.getElementById('heroBookBuy');
  const heroFahasa = document.getElementById('heroBookFahasa');
  const heroTabs = document.querySelectorAll('.showcase-tab');

  // "Title — Subtitle": same words, the part after the dash is set smaller
  function renderHeroTitle(title) {
    const [main, sub] = title.split(' — ');
    heroTitle.textContent = main;
    if (!sub) return;
    const span = document.createElement('span');
    span.className = 'showcase-title-sub';
    span.textContent = `— ${sub}`;
    heroTitle.append(' ', span);
  }

  function setHeroBook(idx) {
    const book = HERO_BOOKS[idx];
    if (!book || !heroImg) return;
    document.body.dataset.heroTheme = book.theme; // colours live in styles.css
    heroImg.classList.add('is-swapping');
    setTimeout(() => {
      heroImg.src = book.img;
      heroImg.alt = book.alt;
      heroTag.textContent = book.tag;
      renderHeroTitle(book.title);
      heroAuthor.textContent = book.author;
      heroPreview.href = book.preview;
      if (book.previewExternal) {
        heroPreview.target = '_blank';
        heroPreview.rel = 'noopener';
      } else {
        heroPreview.removeAttribute('target');
        heroPreview.removeAttribute('rel');
      }
      heroBuy.href = book.buy;
      heroFahasa.hidden = !book.fahasa;
      if (book.fahasa) heroFahasa.href = book.fahasa;
      heroImg.classList.remove('is-swapping');
    }, 140);

    heroTabs.forEach((tab, i) => {
      const active = i === idx;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
  }

  heroTabs.forEach(tab => {
    tab.addEventListener('click', () => setHeroBook(Number(tab.dataset.heroIndex)));
  });

  /* -----------------------------
     5. Catalog Filter Pills
  ----------------------------- */
  const filterPills = document.querySelectorAll('.filter-pill');
  const bookCards = document.querySelectorAll('.book-card');

  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const filter = pill.dataset.filter;
      filterPills.forEach(p => p.classList.toggle('is-active', p === pill));
      bookCards.forEach(card => {
        const tags = (card.dataset.tags || '').split(/\s+/);
        card.classList.toggle('is-hidden', filter !== 'all' && !tags.includes(filter));
      });
    });
  });

  /* -----------------------------
     6. Interactive Book Preview Spread
  ----------------------------- */
  // Wide screens show a spread (two pages) and turn a leaf on the spine.
  // Small screens show one page at a time. `page` counts single pages.
  const book = document.getElementById('book');
  const spreadTabs = document.querySelectorAll('.spread-tab');
  const spreadPanels = document.querySelectorAll('[data-spread-panel]');
  const bookPages = Array.from(document.querySelectorAll('[data-spread-panel] .spread-page'));
  const totalSpreads = spreadPanels.length;
  const singlePage = window.matchMedia('(max-width: 820px)');
  const lessMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let page = 0;
  let finishTurn = null;

  function renderBook() {
    const spread = page >> 1;
    spreadTabs.forEach((t, i) => {
      const active = i === spread;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    spreadPanels.forEach((p, i) => p.classList.toggle('is-active', i === spread));
    bookPages.forEach((p, i) => p.classList.toggle('is-current', i === page));

    const pos = singlePage.matches ? page : spread;
    const count = singlePage.matches ? bookPages.length : totalSpreads;
    const pad = n => String(n).padStart(2, '0');
    document.getElementById('spreadCounter').textContent = `${pad(pos + 1)} / ${pad(count)}`;
    document.getElementById('spreadPrev').disabled = pos === 0;
    document.getElementById('spreadNext').disabled = pos === count - 1;
    book.style.setProperty('--turned', spread);
    book.style.setProperty('--left', totalSpreads - 1 - spread);

    // Keep the active tab visible in the scrolling strip on phones
    const strip = spreadTabs[spread].parentElement;
    strip.scrollTo({ left: spreadTabs[spread].offsetLeft - strip.offsetLeft - 18, behavior: 'smooth' });
  }

  // A copy of one page that keeps the colours of the spread it belongs to
  function copyPage(el, className) {
    const box = document.createElement('div');
    const colour = [...el.parentElement.classList].filter(c => c.startsWith('book-spread--'));
    box.className = [className, ...colour].join(' ');
    box.append(el.cloneNode(true));
    return box;
  }

  function turnTo(target, animate = true) {
    if (!book) return;
    if (finishTurn) finishTurn();
    const single = singlePage.matches;
    target = Math.max(0, Math.min(bookPages.length - 1, target));
    if (!single) target -= target % 2;
    const from = single ? page : page - (page % 2);
    page = target;
    renderBook();
    if (target === from || !animate || lessMotion.matches || !book.animate) return;

    const forward = target > from;
    const leaf = document.createElement('div');
    const still = document.createElement('div'); // the old page that stays down
    let turn;
    if (single) {
      leaf.className = 'book-leaf book-leaf--single';
      leaf.append(copyPage(bookPages[forward ? from : target], 'book-face'));
      if (!forward) still.append(copyPage(bookPages[from], 'book-face'));
      still.className = 'book-still book-still--single';
      turn = [{ transform: 'rotateY(0deg)', opacity: 1 }, { opacity: 1, offset: 0.6 }, { transform: 'rotateY(-105deg)', opacity: 0 }];
      if (!forward) turn = [{ transform: 'rotateY(-105deg)', opacity: 0 }, { opacity: 1, offset: 0.4 }, { transform: 'rotateY(0deg)', opacity: 1 }];
    } else {
      leaf.className = `book-leaf book-leaf--${forward ? 'right' : 'left'}`;
      leaf.append(
        copyPage(bookPages[forward ? from + 1 : from], 'book-face'),
        copyPage(bookPages[forward ? target : target + 1], 'book-face book-face--back')
      );
      still.className = `book-still book-still--${forward ? 'left' : 'right'}`;
      still.append(copyPage(bookPages[forward ? from : from + 1], 'book-face'));
      turn = [{ transform: 'rotateY(0deg)' }, { transform: `rotateY(${forward ? -180 : 180}deg)` }];
    }
    [still, leaf].forEach(el => { el.setAttribute('aria-hidden', 'true'); el.inert = true; });
    book.append(still, leaf);

    const motion = leaf.animate(turn, { duration: single ? 480 : 820, easing: 'cubic-bezier(0.45, 0.05, 0.3, 1)', fill: 'forwards' });
    finishTurn = () => {
      finishTurn = null;
      motion.cancel();
      leaf.remove();
      still.remove();
    };
    motion.onfinish = () => finishTurn && finishTurn();
  }

  function turnBy(step) {
    turnTo(singlePage.matches ? page + step : page - (page % 2) + step * 2);
  }

  function showSpread(index, animate = true) {
    turnTo(index * 2, animate);
  }

  if (book) {
    spreadTabs.forEach(tab => {
      tab.addEventListener('click', () => showSpread(Number(tab.dataset.spread)));
    });
    document.getElementById('spreadPrev').addEventListener('click', () => turnBy(-1));
    document.getElementById('spreadNext').addEventListener('click', () => turnBy(1));

    // Arrow keys, while the book is on screen and nothing else needs them
    document.addEventListener('keydown', e => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
      if (e.target.closest('input, select, textarea, .modal-backdrop')) return;
      if (document.querySelector('.modal-backdrop:not([hidden])')) return;
      const box = book.getBoundingClientRect();
      if (box.top > window.innerHeight - 160 || box.bottom < 160) return;
      e.preventDefault();
      turnBy(e.key === 'ArrowRight' ? 1 : -1);
    });

    // Swipe
    let start = null;
    book.addEventListener('touchstart', e => {
      start = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
    }, { passive: true });
    book.addEventListener('touchend', e => {
      if (!start) return;
      const dx = e.changedTouches[0].clientX - start.x;
      const dy = e.changedTouches[0].clientY - start.y;
      start = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) turnBy(dx < 0 ? 1 : -1);
    }, { passive: true });

    // Clicking a page turns it, unless the reader is selecting text
    book.addEventListener('click', e => {
      if (singlePage.matches || String(window.getSelection())) return;
      const box = book.getBoundingClientRect();
      turnBy(e.clientX > box.left + box.width / 2 ? 1 : -1);
    });

    singlePage.addEventListener('change', () => turnTo(page, false));
    renderBook();
  }

  /* -----------------------------
     7. Publishing Cost Calculator — bao-gia.html (EXACT formula from kychuongdinghe.github.io/bao-gia-ky-chuong/)
  ----------------------------- */
  function initCalculator() {
    if (!document.getElementById('theloai')) return; // only on bao-gia.html

    const CATEGORY_LABELS = {
      van_hoc: 'Sách văn học',
      tu_truyen: 'Tự truyện',
      ky_nang: 'Sách kỹ năng sống',
      nghien_cuu: 'Sách nghiên cứu',
      chuyen_mon: 'Sách chuyên môn',
      artist_book: 'Sách nghệ thuật (Artist book)',
      luu_hanh_noi_bo: 'Sách lưu hành nội bộ',
      catalogue: 'Catalogue / Publication',
      khac: 'Các thể loại khác'
    };

    const HIGH_EDIT_GROUP = new Set(['van_hoc', 'tu_truyen', 'ky_nang', 'nghien_cuu', 'chuyen_mon']);

    function vnd(n) {
      return Math.round(n).toLocaleString('vi-VN') + ' đ';
    }

    function getInputs() {
      const theloai = document.getElementById('theloai').value;
      let sotrang = parseInt(document.getElementById('sotrang').value, 10);
      let soluong = parseInt(document.getElementById('soluong').value, 10);
      if (isNaN(sotrang) || sotrang < 1) sotrang = 0;
      if (isNaN(soluong) || soluong < 100) soluong = 100;
      return { theloai, sotrang, soluong };
    }

    function computeAll() {
      const { theloai, sotrang, soluong } = getInputs();

      // Giấy phép xuất bản (catalogue = 0)
      const giayphep = (theloai === 'catalogue') ? 0 : 10000000;

      // Biên tập bản thảo
      const bientapRate = HIGH_EDIT_GROUP.has(theloai) ? 25000 : 20000;
      const bientap = bientapRate * sotrang;

      // Dàn trang
      const dantrangRate = (theloai === 'artist_book' || theloai === 'catalogue') ? 50000 : 10000;
      const dantrang = dantrangRate * sotrang;

      // Bìa sách
      const bia = (theloai === 'artist_book' || theloai === 'catalogue') ? 5000000 : 3000000;

      // Soát bông & Soát in
      const soatbong = 6000 * sotrang;
      const soatin = 6000 * sotrang;

      // In ấn (giảm 10% mỗi 1000 bản, tối đa 50%)
      let inanRate;
      if (theloai === 'artist_book') {
        inanRate = 180000;
      } else {
        inanRate = sotrang >= 200 ? 50000 : 30000;
      }
      const steps = Math.floor(soluong / 1000);
      const discountPct = Math.min(steps * 10, 50);
      const inan = inanRate * soluong * (1 - discountPct / 100);

      // Tư vấn bản thảo: 10% tổng các dịch vụ khác được chọn, hoặc 20.000đ × số trang nếu chưa chọn gì
      const baseIds = [
        ['svc_giayphep', giayphep],
        ['svc_bientap', bientap],
        ['svc_dantrang', dantrang],
        ['svc_bia', bia],
        ['svc_soatbong', soatbong],
        ['svc_soatin', soatin],
        ['svc_inan', inan]
      ];
      const checkedServiceTotal = baseIds.reduce((sum, [id, val]) => {
        const cb = document.getElementById(id);
        return cb && cb.checked ? sum + val : sum;
      }, 0);

      const mentor = checkedServiceTotal > 0 ? checkedServiceTotal * 0.10 : 20000 * sotrang;

      return {
        theloai, sotrang, soluong, discountPct,
        giayphep, bientap, dantrang, bia, soatbong, soatin, inan, mentor
      };
    }

    let lastQuoteText = '';

    function renderCalc() {
      const c = computeAll();
      const categoryLabel = CATEGORY_LABELS[c.theloai];

      // Hint for catalogue license
      const hintGp = document.getElementById('hint_giayphep');
      if (hintGp) {
        hintGp.textContent = c.theloai === 'catalogue'
          ? 'Miễn phí hạng mục giấy phép với Catalogue / Publication'
          : 'Thủ tục cấp phép xuất bản chính thức';
      }

      // Volume discount badge
      const discountBadge = document.getElementById('discountBadge');
      if (c.discountPct > 0) {
        discountBadge.hidden = false;
        discountBadge.textContent = `Giảm ${c.discountPct}% phí in ấn`;
      } else {
        discountBadge.hidden = true;
      }

      // Meta summary
      document.getElementById('metaInfo').innerHTML = `
        <div class="meta-row"><span>Thể loại</span><span class="m-val">${categoryLabel}</span></div>
        <div class="meta-row"><span>Số trang</span><span class="m-val">${c.sotrang} trang</span></div>
        <div class="meta-row"><span>Số lượng bản in</span><span class="m-val">${c.soluong.toLocaleString('vi-VN')} bản</span></div>
      `;

      const items = [
        { id: 'svc_mentor', priceId: 'price_mentor', name: 'Tư vấn xuất bản', value: c.mentor },
        { id: 'svc_giayphep', priceId: 'price_giayphep', name: 'Giấy phép xuất bản', value: c.giayphep },
        { id: 'svc_bientap', priceId: 'price_bientap', name: 'Biên tập bản thảo', value: c.bientap },
        { id: 'svc_dantrang', priceId: 'price_dantrang', name: 'Dàn trang', value: c.dantrang },
        { id: 'svc_bia', priceId: 'price_bia', name: 'Bìa', value: c.bia },
        { id: 'svc_soatbong', priceId: 'price_soatbong', name: 'Soát bông', value: c.soatbong },
        { id: 'svc_soatin', priceId: 'price_soatin', name: 'Soát in', value: c.soatin },
        { id: 'svc_inan', priceId: 'price_inan', name: 'In ấn', value: c.inan }
      ];

      const linesEl = document.getElementById('lines');
      linesEl.innerHTML = '';
      let total = 0;
      const selectedLines = [];

      items.forEach(item => {
        const cb = document.getElementById(item.id);
        const priceEl = document.getElementById(item.priceId);
        if (cb.checked) {
          priceEl.textContent = vnd(item.value);
          priceEl.classList.remove('is-unchecked');
          total += item.value;
          selectedLines.push(item);

          const row = document.createElement('div');
          row.className = 'receipt-line';
          row.innerHTML = `<span class="l-name">${item.name}</span><span class="l-val">${vnd(item.value)}</span>`;
          linesEl.appendChild(row);
        } else {
          priceEl.textContent = vnd(item.value);
          priceEl.classList.add('is-unchecked');
        }
      });

      if (selectedLines.length === 0) {
        const empty = document.createElement('p');
        empty.className = 'empty-note';
        empty.textContent = 'Chưa chọn dịch vụ nào.';
        linesEl.appendChild(empty);
      }

      document.getElementById('total').textContent = vnd(total);
      const unitCostEl = document.getElementById('unitCost');
      unitCostEl.textContent = total > 0 ? `≈ ${vnd(total / c.soluong)} / bản` : '';

      // Build exact Gmail compose URL
      let body = `Tôi muốn liên hệ đặt dịch vụ xuất bản với thông tin sau:\n`;
      body += `- Thể loại: ${categoryLabel}\n`;
      body += `- Số trang dự kiến: ${c.sotrang} trang\n`;
      body += `- Số lượng bản in: ${c.soluong} bản\n\n`;
      body += `Dịch vụ tùy chọn đã chọn:\n`;
      if (selectedLines.length > 0) {
        selectedLines.forEach(item => {
          body += `- ${item.name}: ${vnd(item.value)}\n`;
        });
      } else {
        body += `(chưa chọn dịch vụ tùy chọn nào)\n`;
      }
      body += `\nTỔNG CỘNG TẠM TÍNH: ${vnd(total)}\n\n`;
      body += `[Vui lòng đính kèm file bản thảo (dưới 50MB) vào email này trước khi gửi]\n\n`;
      body += `Yêu cầu liên hệ qua số điện thoại hoặc zalo: [điền số điện thoại của bạn vào đây]`;

      lastQuoteText = body;

      const subject = `Yêu cầu báo giá xuất bản — ${categoryLabel} — ${c.sotrang} trang — ${c.soluong} bản`;
      const btn = document.getElementById('contactBtn');
      btn.href = `https://mail.google.com/mail/?view=cm&fs=1&to=kychuongdinghe@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      btn.target = '_blank';
      btn.rel = 'noopener';
    }

    ['theloai', 'sotrang', 'soluong'].forEach(id => {
      const el = document.getElementById(id);
      el.addEventListener('input', renderCalc);
      el.addEventListener('change', renderCalc);
    });

    const ALL_SVC_IDS = [
      'svc_mentor', 'svc_giayphep', 'svc_bientap', 'svc_dantrang',
      'svc_bia', 'svc_soatbong', 'svc_soatin', 'svc_inan'
    ];
    ALL_SVC_IDS.forEach(id => {
      document.getElementById(id).addEventListener('change', renderCalc);
    });

    // Preset buttons
    document.querySelectorAll('.preset-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const preset = btn.dataset.preset;
        const standardSet = new Set(['svc_giayphep', 'svc_bientap', 'svc_dantrang', 'svc_bia', 'svc_inan']);
        ALL_SVC_IDS.forEach(id => {
          const cb = document.getElementById(id);
          if (preset === 'full') cb.checked = true;
          else if (preset === 'clear') cb.checked = false;
          else cb.checked = standardSet.has(id);
        });
        renderCalc();
      });
    });

    // Copy quote button (with iframe-safe fallback for Google Sites embed)
    document.getElementById('copyQuoteBtn').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(lastQuoteText);
        showToast('Đã sao chép nội dung báo giá vào khay nhớ tạm.');
        return;
      } catch {
        // Fallback for restricted iframe contexts (e.g. Google Sites)
        try {
          const ta = document.createElement('textarea');
          ta.value = lastQuoteText;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.left = '-9999px';
          document.body.appendChild(ta);
          ta.select();
          const ok = document.execCommand('copy');
          document.body.removeChild(ta);
          if (ok) {
            showToast('Đã sao chép nội dung báo giá vào khay nhớ tạm.');
            return;
          }
        } catch {}
      }
      showToast('Không thể sao chép tự động. Vui lòng nhấn Liên hệ qua Email.');
    });

    renderCalc();
  }

  initCalculator();

  /* -----------------------------
     8. Policy Modal (All 6 verbatim policy pages discovered from kychuongbooks)
  ----------------------------- */
  const POLICIES = {
    'thanh-toan': {
      title: 'Phương thức thanh toán',
      html: `
        <p>Kỳ Chương hiện hỗ trợ thanh toán bằng:</p>
        <ul>
          <li>Chuyển khoản ngân hàng theo thông tin được cung cấp khi đặt hàng/đăng ký dịch vụ.</li>
          <li>Các phương thức thanh toán khác nếu được Kỳ Chương thông báo tại thời điểm giao dịch.</li>
        </ul>
        <p>Đơn hàng/dịch vụ chỉ được xác nhận sau khi Kỳ Chương nhận được thanh toán hoặc xác nhận thanh toán hợp lệ.</p>
        <p>Thông tin chuyển khoản cần ghi đúng nội dung theo hướng dẫn để thuận tiện đối soát.</p>
      `
    },
    'van-chuyen': {
      title: 'Vận chuyển & Giao nhận',
      html: `
        <p>Kỳ Chương giao hàng thông qua đơn vị vận chuyển phù hợp.</p>
        <p>Phí vận chuyển được miễn phí đối với các đơn hàng pre-order, khách hàng thanh toán trước toàn bộ giá trị sản phẩm hoặc tùy vào chương trình khuyến mãi phát sinh tại thời điểm mua hàng.</p>
        <p>Thời gian giao hàng phụ thuộc địa chỉ và đơn vị vận chuyển. Khách hàng vui lòng kiểm tra tình trạng hàng khi nhận.</p>
        <p>Với dịch vụ, thời gian thực hiện được thống nhất theo từng đơn hàng/hợp đồng.</p>
        <p>Trường hợp phát sinh chậm trễ do đơn vị vận chuyển hoặc sự kiện ngoài kiểm soát, Kỳ Chương sẽ thông báo và phối hợp xử lý.</p>
      `
    },
    'doi-tra': {
      title: 'Đổi trả & Hoàn tiền',
      html: `
        <p>Kỳ Chương hỗ trợ đổi/trả khi:</p>
        <ul>
          <li>Sản phẩm bị lỗi do quá trình sản xuất hoặc giao nhầm.</li>
          <li>Sản phẩm không đúng với thông tin đơn hàng.</li>
        </ul>
        <p>Khách hàng vui lòng liên hệ Kỳ Chương trong thời gian sớm nhất và cung cấp thông tin đơn hàng, hình ảnh/tình trạng sản phẩm.</p>
        <p>Đối với dịch vụ đã bắt đầu thực hiện, việc hoàn tiền hoặc điều chỉnh được xem xét theo nội dung đã thỏa thuận giữa hai bên.</p>
      `
    },
    'bao-hanh': {
      title: 'Bảo hành & Hỗ trợ',
      html: `
        <p>Kỳ Chương hỗ trợ khách hàng đối với các vấn đề phát sinh liên quan đến sản phẩm và dịch vụ đã cung cấp.</p>
        <p>Với sản phẩm có chính sách bảo hành riêng, thời hạn và điều kiện bảo hành được thông báo tại thời điểm mua hàng.</p>
        <p>Với dịch vụ, Kỳ Chương hỗ trợ xử lý các nội dung thuộc phạm vi đã thỏa thuận.</p>
        <p>Khách hàng cần cung cấp mã đơn hàng hoặc thông tin giao dịch khi liên hệ hỗ trợ.</p>
      `
    },
    'bao-mat': {
      title: 'Chính sách bảo mật',
      html: `
        <p>Kỳ Chương thu thập thông tin cần thiết để xử lý đơn hàng, giao hàng, xuất hóa đơn và cung cấp dịch vụ.</p>
        <p>Thông tin khách hàng được sử dụng cho mục đích vận hành, chăm sóc khách hàng và thực hiện giao dịch; không bán hoặc cung cấp cho bên thứ ba, trừ trường hợp cần thiết để thực hiện đơn hàng/dịch vụ hoặc theo yêu cầu của pháp luật.</p>
        <p>Kỳ Chương áp dụng các biện pháp phù hợp để bảo vệ thông tin khách hàng.</p>
      `
    },
    'dieu-khoan': {
      title: 'Điều khoản mua hàng & sử dụng dịch vụ',
      html: `
        <p>Khi đặt hàng hoặc đăng ký dịch vụ tại Kỳ Chương, khách hàng xác nhận đã cung cấp thông tin chính xác và đồng ý với các điều khoản được công bố.</p>
        <p>Kỳ Chương có quyền xác nhận, điều chỉnh hoặc từ chối đơn hàng trong trường hợp thông tin không chính xác, sản phẩm/dịch vụ không còn khả dụng hoặc phát sinh vấn đề ngoài khả năng cung cấp.</p>
        <p>Nội dung, phạm vi, chi phí và thời gian thực hiện dịch vụ được thống nhất trước khi triển khai.</p>
      `
    }
  };

  const policyModal = document.getElementById('policyModal');
  const policyContent = document.getElementById('policyContent');
  const policyTabs = document.querySelectorAll('.policy-tab');

  function openPolicy(key) {
    const p = POLICIES[key] || POLICIES['thanh-toan'];
    policyContent.innerHTML = `<h3>${p.title}</h3>${p.html}`;
    policyTabs.forEach(t => t.classList.toggle('is-active', t.dataset.policyTab === key));
    policyModal.hidden = false;
  }

  document.querySelectorAll('[data-open-policy]').forEach(el => {
    el.addEventListener('click', () => openPolicy(el.dataset.openPolicy));
  });
  policyTabs.forEach(tab => {
    tab.addEventListener('click', () => openPolicy(tab.dataset.policyTab));
  });

  /* -----------------------------
     9. Quick Search Modal (Ctrl/Cmd + K)
  ----------------------------- */
  // Jump to a section here, or open the home page when it is not on this page
  function goTo(id, params = {}) {
    if (document.getElementById(id)) {
      if (params.book) setHeroBook(Number(params.book));
      if (params.spread) showSpread(Number(params.spread));
      location.hash = `#${id}`;
    } else {
      location.href = pageUrl('index.html', id, params);
    }
  }

  const SEARCH_INDEX = [
    { title: 'The Blues of Now — Bìa cứng', sub: 'Nguyễn Minh Quang · Sách nghệ thuật song ngữ', kind: 'Ấn phẩm', action: () => goTo('books', { book: '0' }) },
    { title: 'The Blues of Now — Bìa mềm', sub: 'Nguyễn Minh Quang · Sách nghệ thuật song ngữ', kind: 'Ấn phẩm', action: () => goTo('books', { book: '1' }) },
    { title: "The other's dream", sub: 'Lê Nguyễn Minh Như · Ấn phẩm nghệ thuật', kind: 'Ấn phẩm', action: () => goTo('books', { book: '2' }) },
    { title: 'Đọc thử: Mục lục song ngữ', sub: 'Table of Contents — The Blues of Now', kind: 'Đọc thử', action: () => goTo('preview', { spread: '0' }) },
    { title: 'Thông tin xuất bản (Colophon)', sub: 'NXB Mỹ Thuật & Công ty TNHH Kỳ Chương Di Nghệ', kind: 'Đọc thử', action: () => goTo('preview', { spread: '3' }) },
    { title: 'Ước tính chi phí xuất bản', sub: 'Tính báo giá sách văn học, artist book, catalogue...', kind: 'Dịch vụ', action: () => { location.href = pageUrl('bao-gia.html'); } },
    { title: 'Về Kỳ Chương', sub: 'Tuyên ngôn và quy trình xuất bản', kind: 'Giới thiệu', action: () => goTo('about') },
    { title: 'Phương thức thanh toán', sub: 'Chuyển khoản ngân hàng & xác nhận đơn hàng', kind: 'Chính sách', action: () => openPolicy('thanh-toan') },
    { title: 'Vận chuyển & Giao nhận', sub: 'Miễn phí vận chuyển cho đơn pre-order', kind: 'Chính sách', action: () => openPolicy('van-chuyen') },
    { title: 'Đổi trả & Hoàn tiền', sub: 'Hỗ trợ khi lỗi sản xuất hoặc giao nhầm', kind: 'Chính sách', action: () => openPolicy('doi-tra') },
    { title: 'Bảo hành & Hỗ trợ', sub: 'Liên hệ kèm mã đơn hàng', kind: 'Chính sách', action: () => openPolicy('bao-hanh') },
    { title: 'Chính sách bảo mật', sub: 'Bảo vệ thông tin khách hàng', kind: 'Chính sách', action: () => openPolicy('bao-mat') },
    { title: 'Điều khoản mua hàng & sử dụng dịch vụ', sub: 'Quy định giao dịch tại Kỳ Chương', kind: 'Chính sách', action: () => openPolicy('dieu-khoan') }
  ];

  const searchModal = document.getElementById('searchModal');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');

  function renderSearch(query = '') {
    const q = query.trim().toLowerCase();
    const matches = q
      ? SEARCH_INDEX.filter(item =>
          item.title.toLowerCase().includes(q) ||
          item.sub.toLowerCase().includes(q) ||
          item.kind.toLowerCase().includes(q)
        )
      : SEARCH_INDEX;

    searchResults.innerHTML = '';
    if (matches.length === 0) {
      searchResults.innerHTML = '<p style="padding:18px;color:#847B6D;font-size:14px;margin:0;">Không tìm thấy nội dung phù hợp.</p>';
      return;
    }

    matches.forEach(item => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'search-item';
      btn.innerHTML = `
        <div>
          <div class="search-item-title">${item.title}</div>
          <div class="search-item-sub">${item.sub}</div>
        </div>
        <span class="search-item-kind">${item.kind}</span>
      `;
      btn.addEventListener('click', () => {
        searchModal.hidden = true;
        item.action();
      });
      searchResults.appendChild(btn);
    });
  }

  function openSearch() {
    searchModal.hidden = false;
    searchInput.value = '';
    renderSearch('');
    setTimeout(() => searchInput.focus(), 40);
  }

  document.getElementById('openSearchBtn').addEventListener('click', openSearch);
  searchInput.addEventListener('input', () => renderSearch(searchInput.value));

  // Close modals
  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById(btn.dataset.closeModal).hidden = true;
    });
  });

  [policyModal, searchModal].forEach(modal => {
    modal.addEventListener('click', e => {
      if (e.target === modal) modal.hidden = true;
    });
  });

  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearch();
    } else if (e.key === 'Escape') {
      policyModal.hidden = true;
      searchModal.hidden = true;
    }
  });

  // Arriving from a search on the other page
  if (urlParams.has('book')) setHeroBook(Number(urlParams.get('book')));
  if (urlParams.has('spread')) {
    const n = Number(urlParams.get('spread'));
    if (Number.isInteger(n) && n >= 0 && n < totalSpreads) showSpread(n, false);
  }

  /* -----------------------------
     10. Toast Helper
  ----------------------------- */
  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2800);
  }
})();
