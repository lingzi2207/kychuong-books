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
      footerContactTitle: 'Liên hệ',
      titleHome: 'Kỳ Chương — Dịch vụ xuất bản và truyền thông',
      titleQuote: 'Dịch vụ xuất bản & Ước tính chi phí — Kỳ Chương',
      skipLink: 'Bỏ qua đến nội dung chính',
      tabHard: 'The Blues of Now · Bìa cứng',
      tabSoft: 'The Blues of Now · Bìa mềm',
      bookHard: 'The Blues of Now — Bìa cứng',
      bookSoft: 'The Blues of Now — Bìa mềm',
      bookPublisher: 'NXB Mỹ Thuật & Kỳ Chương Di Nghệ',
      editionHardDesc: 'Thiết kế bìa với tác phẩm điêu khắc đơn sắc lam, định hình diện mạo lưu trữ bền lâu cho bộ sưu tập sách nghệ thuật.',
      editionSoftDesc: 'Phiên bản bìa mềm với minh họa hoa hồng xanh lam đậm chất hội họa — gọn nhẹ, dễ mang theo khi đọc và nghiên cứu.',
      essay1Kicker: 'Phần I–II · Thực hành đơn sắc',
      essay1Title: 'Ánh sáng đơn sắc & Hành trình màu lam',
      essay2Kicker: 'Phần III–IV · Đối thoại đương đại',
      essay2Title: 'Nghệ thuật phi trung tâm & Tín hiệu “Hậu Đổi Mới”',
      chipBilingual: 'Song ngữ Anh – Việt',
      colophonKicker: 'Colophon · Thông tin xuất bản',
      colResponsible: 'Chịu trách nhiệm xuất bản',
      colResponsibleName: 'Phó giám đốc — Nguyễn Trí Dũng',
      colEditor: 'Biên tập',
      colTranslator: 'Biên dịch',
      colLayout: 'Trình bày',
      colProof: 'Sửa bản in',
      colPublisher: 'Nhà xuất bản',
      colPublisherName: 'NHÀ XUẤT BẢN MỸ THUẬT',
      colPartner: 'Liên kết xuất bản & phát hành',
      colPartnerName: 'CÔNG TY TNHH KỲ CHƯƠNG DI NGHỆ',
      svcMentor: 'Dịch vụ tư vấn bản thảo',
      svcMentorHint: 'Bao gồm thẩm định và hỗ trợ định hướng bản thảo chưa hoàn thiện',
      svcLicense: 'Giấy phép xuất bản',
      svcEdit: 'Biên tập bản thảo',
      svcLayout: 'Dàn trang',
      svcCover: 'Bìa sách',
      svcCoverHint: 'Tùy vào yêu cầu vẽ hoặc thiết kế',
      svcProof: 'Soát bông',
      svcPress: 'Soát in',
      svcPrint: 'In ấn',
      svcPrintHint: 'Tùy vào quy cách (khổ, ruột, bìa, gia công thành phẩm) và số lượng bản in',
      cat_van_hoc: 'Sách văn học',
      cat_tu_truyen: 'Tự truyện',
      cat_ky_nang: 'Sách kỹ năng sống',
      cat_nghien_cuu: 'Sách nghiên cứu',
      cat_chuyen_mon: 'Sách chuyên môn',
      cat_artist_book: 'Sách nghệ thuật (Artist book)',
      cat_luu_hanh_noi_bo: 'Sách lưu hành nội bộ',
      cat_catalogue: 'Catalogue / Publication',
      cat_khac: 'Các thể loại khác',
      messageZalo: 'Nhắn Zalo',
      companyName: 'Công ty TNHH Kỳ Chương Di Nghệ',
      companyShort: 'Kỳ Chương Di Nghệ',
      polPay: 'Phương thức thanh toán',
      polShip: 'Vận chuyển & giao nhận',
      polReturn: 'Đổi trả & hoàn tiền',
      polWarranty: 'Bảo hành & hỗ trợ',
      polPrivacy: 'Chính sách bảo mật',
      polTerms: 'Điều khoản mua hàng & dịch vụ',
      ptabPay: 'Thanh toán',
      ptabShip: 'Vận chuyển',
      ptabPrivacy: 'Bảo mật',
      ptabTerms: 'Điều khoản',
      copyright: 'Bản quyền nội dung thuộc Công ty TNHH Kỳ Chương Di Nghệ.',
      footerNote: 'Thiết kế tối giản · Chú trọng nội dung & hình thức',
      searchFoot: 'Nhấn Esc để đóng · Ctrl+K để mở nhanh',
      aboutEntity: 'Công ty TNHH<br>Kỳ Chương Di Nghệ',
      essay1Body: 'Ấn phẩm mở đầu bằng bối cảnh một thế hệ nghệ sĩ Việt Nam thời kỳ giao thời (từ Đại học Mỹ thuật Hà Nội thập niên 1990), kết hợp đối thoại giữa tư liệu lưu trữ, bài viết phê bình của các tác giả như <strong>Veronika Radulovic</strong>, <strong>Lê Nguyễn Minh Như</strong>, <strong>Phạm Toàn</strong> và <strong>Phạm Đình Tiến</strong>.',
      essay2Body: 'Phần sau của sách mở rộng sang những câu hỏi về khung giới nghệ thuật đương đại: từ <em>Decentralized Art / Nghệ thuật phi trung tâm</em>, tác phẩm <em>The Metamorphosis | Biến Hình</em> (2025, chất liệu tổng hợp, 80×80 cm), đến tranh luận quanh giá trị và tính phiếm định trong nghệ thuật hôm nay.',
      colPublisherInfo: '44B Hàm Long, Hoàn Kiếm, Hà Nội<br>Điện thoại: 024.39449078<br>Fax: 024.39438133',
      attachNote: 'Nhấn nút trên sẽ mở email tới <b>kychuongdinghe@gmail.com</b> kèm sẵn nội dung báo giá bạn vừa chọn. Sau khi cửa sổ soạn thư mở ra, vui lòng <b>đính kèm file bản thảo (dưới 50MB)</b> trước khi gửi.',
      aHome: 'Kỳ Chương — Trang chủ',
      aNav: 'Điều hướng chính',
      aNavMobile: 'Điều hướng di động',
      aSearch: 'Tìm kiếm',
      aSearchKey: 'Tìm kiếm (Ctrl+K)',
      aLang: 'Chọn ngôn ngữ',
      aMenu: 'Mở menu',
      aFeatured: 'Ấn phẩm nổi bật',
      aPickBook: 'Chọn ấn phẩm hiển thị',
      aProcess: 'Quy trình xuất bản',
      aFilter: 'Lọc ấn phẩm',
      aBuyHard: 'Đặt mua The Blues of Now - Bìa cứng',
      aBuySoft: 'Đặt mua The Blues of Now - Bìa mềm',
      aBuyTod: "Đặt mua The other's dream",
      aImgHard: 'The Blues of Now - Bìa cứng',
      aImgSoft: 'The Blues of Now - Bìa mềm',
      aPickPage: 'Chọn trang đọc thử',
      aBook: 'Sách đọc thử: dùng phím mũi tên trái, phải để lật trang',
      aPresets: 'Chọn nhanh gói dịch vụ',
      aPolicies: 'Danh mục chính sách',
      aClose: 'Đóng',
      aSearchBox: 'Tìm kiếm nội dung',
      searchHint: 'Tìm ấn phẩm, dịch vụ xuất bản, chính sách...',
      hintLicense: 'Thủ tục cấp phép xuất bản chính thức',
      hintLicenseFree: 'Miễn phí hạng mục giấy phép với Catalogue / Publication',
      discount: 'Giảm {n}% phí in ấn',
      recPages: 'Số trang',
      recMentor: 'Tư vấn xuất bản',
      recCover: 'Bìa',
      unitPages: 'trang',
      unitCopies: 'bản',
      unitCopy: 'bản',
      recEmpty: 'Chưa chọn dịch vụ nào.',
      mailIntro: 'Tôi muốn liên hệ đặt dịch vụ xuất bản với thông tin sau:',
      mailServices: 'Dịch vụ tùy chọn đã chọn:',
      mailNone: '(chưa chọn dịch vụ tùy chọn nào)',
      mailTotal: 'TỔNG CỘNG TẠM TÍNH',
      mailAttach: '[Vui lòng đính kèm file bản thảo (dưới 50MB) vào email này trước khi gửi]',
      mailPhone: 'Yêu cầu liên hệ qua số điện thoại hoặc zalo: [điền số điện thoại của bạn vào đây]',
      mailSubject: 'Yêu cầu báo giá xuất bản',
      copied: 'Đã sao chép nội dung báo giá vào khay nhớ tạm.',
      copyFailed: 'Không thể sao chép tự động. Vui lòng nhấn Liên hệ qua Email.',
      searchNone: 'Không tìm thấy nội dung phù hợp.'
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
      footerContactTitle: 'Contact',
      titleHome: 'Ky Chuong — Publishing & Communications Services',
      titleQuote: 'Publishing Services & Cost Estimator — Ky Chuong',
      skipLink: 'Skip to main content',
      tabHard: 'The Blues of Now · Hardcover',
      tabSoft: 'The Blues of Now · Softcover',
      bookHard: 'The Blues of Now — Hardcover',
      bookSoft: 'The Blues of Now — Softcover',
      bookPublisher: 'Fine Arts Publishing House & Ky Chuong Di Nghe',
      editionHardDesc: 'The cover features a monochrome blue sculpture, giving the book a lasting, archival presence in any art book collection.',
      editionSoftDesc: 'The softcover edition carries a painterly illustration of a blue rose — light and easy to take along for reading and research.',
      essay1Kicker: 'Parts I–II · Monochrome practice',
      essay1Title: 'Monochrome Light & the Journey of Blue',
      essay2Kicker: 'Parts III–IV · Contemporary dialogue',
      essay2Title: 'Decentralized Art & “Post-Doi Moi” Signals',
      chipBilingual: 'Bilingual English – Vietnamese',
      colophonKicker: 'Colophon · Publication details',
      colResponsible: 'Responsible for publication',
      colResponsibleName: 'Deputy Director — Nguyễn Trí Dũng',
      colEditor: 'Editor',
      colTranslator: 'Translators',
      colLayout: 'Layout',
      colProof: 'Proofreader',
      colPublisher: 'Publisher',
      colPublisherName: 'FINE ARTS PUBLISHING HOUSE',
      colPartner: 'Co-publisher & distributor',
      colPartnerName: 'KY CHUONG DI NGHE CO., LTD.',
      svcMentor: 'Manuscript consultation',
      svcMentorHint: 'Includes assessment and guidance for unfinished manuscripts',
      svcLicense: 'Publishing license',
      svcEdit: 'Manuscript editing',
      svcLayout: 'Typesetting',
      svcCover: 'Book cover',
      svcCoverHint: 'Depends on illustration or design requirements',
      svcProof: 'Proofreading',
      svcPress: 'Press check',
      svcPrint: 'Printing',
      svcPrintHint: 'Depends on specifications (trim size, paper, cover, finishing) and print run',
      cat_van_hoc: 'Literature',
      cat_tu_truyen: 'Autobiography',
      cat_ky_nang: 'Self-help & life skills',
      cat_nghien_cuu: 'Research',
      cat_chuyen_mon: 'Professional & specialist',
      cat_artist_book: 'Artist book',
      cat_luu_hanh_noi_bo: 'Internal circulation',
      cat_catalogue: 'Catalogue / Publication',
      cat_khac: 'Other categories',
      messageZalo: 'Message on Zalo',
      companyName: 'Ky Chuong Di Nghe Co., Ltd.',
      companyShort: 'Ky Chuong Di Nghe',
      polPay: 'Payment methods',
      polShip: 'Shipping & delivery',
      polReturn: 'Returns & refunds',
      polWarranty: 'Warranty & support',
      polPrivacy: 'Privacy policy',
      polTerms: 'Terms of purchase & service',
      ptabPay: 'Payment',
      ptabShip: 'Shipping',
      ptabPrivacy: 'Privacy',
      ptabTerms: 'Terms',
      copyright: 'All content © Ky Chuong Di Nghe Co., Ltd.',
      footerNote: 'Minimal design · Attentive to content & form',
      searchFoot: 'Press Esc to close · Ctrl+K to open',
      aboutEntity: 'Ky Chuong Di Nghe<br>Co., Ltd.',
      essay1Body: 'The book opens with a generation of Vietnamese artists in transition (from the Hanoi University of Fine Arts in the 1990s), setting archival material in dialogue with critical writing by authors including <strong>Veronika Radulovic</strong>, <strong>Lê Nguyễn Minh Như</strong>, <strong>Phạm Toàn</strong> and <strong>Phạm Đình Tiến</strong>.',
      essay2Body: 'The later part of the book opens onto questions about the boundaries of contemporary art: from <em>Decentralized Art</em> and the work <em>The Metamorphosis | Biến Hình</em> (2025, mixed media, 80×80 cm) to debates around value and indeterminacy in art today.',
      colPublisherInfo: '44B Hàm Long, Hoàn Kiếm, Hanoi<br>Phone: 024.39449078<br>Fax: 024.39438133',
      attachNote: 'The button above opens an email to <b>kychuongdinghe@gmail.com</b> with the quote you have just selected. Once the compose window opens, please <b>attach your manuscript (under 50MB)</b> before sending.',
      aHome: 'Ky Chuong — Home',
      aNav: 'Main navigation',
      aNavMobile: 'Mobile navigation',
      aSearch: 'Search',
      aSearchKey: 'Search (Ctrl+K)',
      aLang: 'Choose language',
      aMenu: 'Open menu',
      aFeatured: 'Featured publications',
      aPickBook: 'Choose a publication',
      aProcess: 'Publishing process',
      aFilter: 'Filter publications',
      aBuyHard: 'Order The Blues of Now - Hardcover',
      aBuySoft: 'Order The Blues of Now - Softcover',
      aBuyTod: "Order The other's dream",
      aImgHard: 'The Blues of Now - Hardcover',
      aImgSoft: 'The Blues of Now - Softcover',
      aPickPage: 'Choose a preview page',
      aBook: 'Preview book: use the left and right arrow keys to turn pages',
      aPresets: 'Quick service packages',
      aPolicies: 'Policy list',
      aClose: 'Close',
      aSearchBox: 'Search this site',
      searchHint: 'Search publications, services, policies...',
      hintLicense: 'Official publishing license procedures',
      hintLicenseFree: 'No license fee for Catalogue / Publication',
      discount: '{n}% off printing',
      recPages: 'Pages',
      recMentor: 'Publishing consultation',
      recCover: 'Cover',
      unitPages: 'pages',
      unitCopies: 'copies',
      unitCopy: 'copy',
      recEmpty: 'No services selected yet.',
      mailIntro: 'I would like to enquire about publishing services with the following details:',
      mailServices: 'Selected services:',
      mailNone: '(no services selected)',
      mailTotal: 'ESTIMATED TOTAL',
      mailAttach: '[Please attach your manuscript (under 50MB) to this email before sending]',
      mailPhone: 'Please contact me by phone or Zalo: [enter your phone number here]',
      mailSubject: 'Publishing quote request',
      copied: 'The quote has been copied to your clipboard.',
      copyFailed: 'Could not copy automatically. Please use Inquire via Email.',
      searchNone: 'No matching results.'
    }
  };

  let currentLang = 'vi';
  const onLanguageChange = []; // parts that write their own text (hero, calculator)

  const tr = key => I18N[currentLang][key];
  // Picks the current language from { vi, en }; plain strings are the same in both
  const pick = value => (typeof value === 'string' ? value : value[currentLang]);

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
    // data-i18n-attr="aria-label:key title:key"
    document.querySelectorAll('[data-i18n-attr]').forEach(el => {
      el.dataset.i18nAttr.split(' ').forEach(pair => {
        const [attr, key] = pair.split(':');
        if (dict[key]) el.setAttribute(attr, dict[key]);
      });
    });
    onLanguageChange.forEach(update => update());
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
      tag: { vi: 'Thông báo phát hành · Bìa cứng', en: 'New release · Hardcover' },
      title: 'The Blues of Now — Hiện tại màu lam',
      author: { vi: 'Nguyễn Minh Quang · NXB Mỹ Thuật & Kỳ Chương', en: 'Nguyễn Minh Quang · Fine Arts Publishing House & Ky Chuong' },
      theme: 'tbon-hc',
      img: 'assets/tbon-hc.png',
      alt: { vi: 'The Blues of Now - Hiện tại màu lam (Bìa cứng)', en: 'The Blues of Now - Hiện tại màu lam (Hardcover)' },
      preview: '#preview',
      previewExternal: false,
      buy: 'https://forms.gle/Nxq3iygZEsd7jD5t9'
    },
    {
      tag: { vi: 'Thông báo phát hành · Bìa mềm', en: 'New release · Softcover' },
      title: 'The Blues of Now — Hiện tại màu lam',
      author: { vi: 'Nguyễn Minh Quang · NXB Mỹ Thuật & Kỳ Chương', en: 'Nguyễn Minh Quang · Fine Arts Publishing House & Ky Chuong' },
      theme: 'tbon-sc',
      img: 'assets/tbon-sc.png',
      alt: { vi: 'The Blues of Now - Hiện tại màu lam (Bìa mềm)', en: 'The Blues of Now - Hiện tại màu lam (Softcover)' },
      preview: '#preview',
      previewExternal: false,
      buy: 'https://forms.gle/Nxq3iygZEsd7jD5t9',
      fahasa: 'https://www.fahasa.com/hien-tai-mau-lam-the-blues-of-now.html'
    },
    {
      tag: { vi: 'Ấn phẩm chọn lọc', en: 'Featured edition' },
      title: "The other's dream",
      author: { vi: 'Lê Nguyễn Minh Như · Kỳ Chương Di Nghệ', en: 'Lê Nguyễn Minh Như · Ky Chuong Di Nghe' },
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

  let heroIndex = 0;

  function renderHeroText() {
    const shown = HERO_BOOKS[heroIndex];
    heroImg.alt = pick(shown.alt);
    heroTag.textContent = pick(shown.tag);
    heroAuthor.textContent = pick(shown.author);
  }

  if (heroImg) {
    renderHeroText();
    onLanguageChange.push(renderHeroText);
  }

  function setHeroBook(idx) {
    const book = HERO_BOOKS[idx];
    if (!book || !heroImg) return;
    heroIndex = idx;
    document.body.dataset.heroTheme = book.theme; // colours live in styles.css
    heroImg.classList.add('is-swapping');
    setTimeout(() => {
      heroImg.src = book.img;
      renderHeroText();
      renderHeroTitle(book.title);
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

    const HIGH_EDIT_GROUP = new Set(['van_hoc', 'tu_truyen', 'ky_nang', 'nghien_cuu', 'chuyen_mon']);

    function vnd(n) {
      return currentLang === 'vi' ? Math.round(n).toLocaleString('vi-VN') + ' đ' : Math.round(n).toLocaleString('en-US') + ' VND';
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
      const categoryLabel = tr(`cat_${c.theloai}`);

      // Hint for catalogue license
      const hintGp = document.getElementById('hint_giayphep');
      if (hintGp) {
        hintGp.textContent = c.theloai === 'catalogue'
          ? tr('hintLicenseFree')
          : tr('hintLicense');
      }

      // Volume discount badge
      const discountBadge = document.getElementById('discountBadge');
      if (c.discountPct > 0) {
        discountBadge.hidden = false;
        discountBadge.textContent = tr('discount').replace('{n}', c.discountPct);
      } else {
        discountBadge.hidden = true;
      }

      // Meta summary
      document.getElementById('metaInfo').innerHTML = `
        <div class="meta-row"><span>${tr('labelCategory')}</span><span class="m-val">${categoryLabel}</span></div>
        <div class="meta-row"><span>${tr('recPages')}</span><span class="m-val">${c.sotrang} ${tr('unitPages')}</span></div>
        <div class="meta-row"><span>${tr('labelCopies')}</span><span class="m-val">${c.soluong.toLocaleString(currentLang === 'vi' ? 'vi-VN' : 'en-US')} ${tr('unitCopies')}</span></div>
      `;

      const items = [
        { id: 'svc_mentor', priceId: 'price_mentor', name: tr('recMentor'), value: c.mentor },
        { id: 'svc_giayphep', priceId: 'price_giayphep', name: tr('svcLicense'), value: c.giayphep },
        { id: 'svc_bientap', priceId: 'price_bientap', name: tr('svcEdit'), value: c.bientap },
        { id: 'svc_dantrang', priceId: 'price_dantrang', name: tr('svcLayout'), value: c.dantrang },
        { id: 'svc_bia', priceId: 'price_bia', name: tr('recCover'), value: c.bia },
        { id: 'svc_soatbong', priceId: 'price_soatbong', name: tr('svcProof'), value: c.soatbong },
        { id: 'svc_soatin', priceId: 'price_soatin', name: tr('svcPress'), value: c.soatin },
        { id: 'svc_inan', priceId: 'price_inan', name: tr('svcPrint'), value: c.inan }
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
        empty.textContent = tr('recEmpty');
        linesEl.appendChild(empty);
      }

      document.getElementById('total').textContent = vnd(total);
      const unitCostEl = document.getElementById('unitCost');
      unitCostEl.textContent = total > 0 ? `≈ ${vnd(total / c.soluong)} / ${tr('unitCopy')}` : '';

      // Build exact Gmail compose URL
      let body = `${tr('mailIntro')}\n`;
      body += `- ${tr('labelCategory')}: ${categoryLabel}\n`;
      body += `- ${tr('labelPages')}: ${c.sotrang} ${tr('unitPages')}\n`;
      body += `- ${tr('labelCopies')}: ${c.soluong} ${tr('unitCopies')}\n\n`;
      body += `${tr('mailServices')}\n`;
      if (selectedLines.length > 0) {
        selectedLines.forEach(item => {
          body += `- ${item.name}: ${vnd(item.value)}\n`;
        });
      } else {
        body += `${tr('mailNone')}\n`;
      }
      body += `\n${tr('mailTotal')}: ${vnd(total)}\n\n`;
      body += `${tr('mailAttach')}\n\n`;
      body += tr('mailPhone');

      lastQuoteText = body;

      const subject = `${tr('mailSubject')} — ${categoryLabel} — ${c.sotrang} ${tr('unitPages')} — ${c.soluong} ${tr('unitCopies')}`;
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
        showToast(tr('copied'));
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
            showToast(tr('copied'));
            return;
          }
        } catch {}
      }
      showToast(tr('copyFailed'));
    });

    renderCalc();
    onLanguageChange.push(renderCalc);
  }

  initCalculator();

  /* -----------------------------
     8. Policy Modal (All 6 verbatim policy pages discovered from kychuongbooks)
  ----------------------------- */
  const POLICIES = {
    'thanh-toan': {
      title: { vi: 'Phương thức thanh toán', en: 'Payment methods' },
      html: { vi: `
        <p>Kỳ Chương hiện hỗ trợ thanh toán bằng:</p>
        <ul>
          <li>Chuyển khoản ngân hàng theo thông tin được cung cấp khi đặt hàng/đăng ký dịch vụ.</li>
          <li>Các phương thức thanh toán khác nếu được Kỳ Chương thông báo tại thời điểm giao dịch.</li>
        </ul>
        <p>Đơn hàng/dịch vụ chỉ được xác nhận sau khi Kỳ Chương nhận được thanh toán hoặc xác nhận thanh toán hợp lệ.</p>
        <p>Thông tin chuyển khoản cần ghi đúng nội dung theo hướng dẫn để thuận tiện đối soát.</p>
      `, en: `
        <p>Ky Chuong currently accepts payment by:</p>
        <ul>
          <li>Bank transfer, using the details provided when you place an order or register for a service.</li>
          <li>Other payment methods, where announced by Ky Chuong at the time of the transaction.</li>
        </ul>
        <p>An order or service is confirmed only after Ky Chuong has received payment or valid proof of payment.</p>
        <p>Please enter the transfer reference exactly as instructed so that your payment can be matched.</p>
      ` }
    },
    'van-chuyen': {
      title: { vi: 'Vận chuyển & Giao nhận', en: 'Shipping & Delivery' },
      html: { vi: `
        <p>Kỳ Chương giao hàng thông qua đơn vị vận chuyển phù hợp.</p>
        <p>Phí vận chuyển được miễn phí đối với các đơn hàng pre-order, khách hàng thanh toán trước toàn bộ giá trị sản phẩm hoặc tùy vào chương trình khuyến mãi phát sinh tại thời điểm mua hàng.</p>
        <p>Thời gian giao hàng phụ thuộc địa chỉ và đơn vị vận chuyển. Khách hàng vui lòng kiểm tra tình trạng hàng khi nhận.</p>
        <p>Với dịch vụ, thời gian thực hiện được thống nhất theo từng đơn hàng/hợp đồng.</p>
        <p>Trường hợp phát sinh chậm trễ do đơn vị vận chuyển hoặc sự kiện ngoài kiểm soát, Kỳ Chương sẽ thông báo và phối hợp xử lý.</p>
      `, en: `
        <p>Ky Chuong delivers through a suitable shipping carrier.</p>
        <p>Shipping is free for pre-orders, for customers who pay the full product price in advance, or under any promotion running at the time of purchase.</p>
        <p>Delivery time depends on the address and the carrier. Please check the condition of your goods on receipt.</p>
        <p>For services, the timeline is agreed for each order or contract.</p>
        <p>If a delay is caused by the carrier or by events beyond our control, Ky Chuong will notify you and work with you to resolve it.</p>
      ` }
    },
    'doi-tra': {
      title: { vi: 'Đổi trả & Hoàn tiền', en: 'Returns & Refunds' },
      html: { vi: `
        <p>Kỳ Chương hỗ trợ đổi/trả khi:</p>
        <ul>
          <li>Sản phẩm bị lỗi do quá trình sản xuất hoặc giao nhầm.</li>
          <li>Sản phẩm không đúng với thông tin đơn hàng.</li>
        </ul>
        <p>Khách hàng vui lòng liên hệ Kỳ Chương trong thời gian sớm nhất và cung cấp thông tin đơn hàng, hình ảnh/tình trạng sản phẩm.</p>
        <p>Đối với dịch vụ đã bắt đầu thực hiện, việc hoàn tiền hoặc điều chỉnh được xem xét theo nội dung đã thỏa thuận giữa hai bên.</p>
      `, en: `
        <p>Ky Chuong accepts exchanges and returns when:</p>
        <ul>
          <li>The product has a manufacturing defect or the wrong item was delivered.</li>
          <li>The product does not match the order details.</li>
        </ul>
        <p>Please contact Ky Chuong as soon as possible with your order details and photos or a description of the product’s condition.</p>
        <p>For services already under way, refunds or adjustments are considered according to what both parties have agreed.</p>
      ` }
    },
    'bao-hanh': {
      title: { vi: 'Bảo hành & Hỗ trợ', en: 'Warranty & Support' },
      html: { vi: `
        <p>Kỳ Chương hỗ trợ khách hàng đối với các vấn đề phát sinh liên quan đến sản phẩm và dịch vụ đã cung cấp.</p>
        <p>Với sản phẩm có chính sách bảo hành riêng, thời hạn và điều kiện bảo hành được thông báo tại thời điểm mua hàng.</p>
        <p>Với dịch vụ, Kỳ Chương hỗ trợ xử lý các nội dung thuộc phạm vi đã thỏa thuận.</p>
        <p>Khách hàng cần cung cấp mã đơn hàng hoặc thông tin giao dịch khi liên hệ hỗ trợ.</p>
      `, en: `
        <p>Ky Chuong supports customers with issues relating to the products and services we have provided.</p>
        <p>For products with their own warranty policy, the warranty period and conditions are announced at the time of purchase.</p>
        <p>For services, Ky Chuong helps resolve matters within the agreed scope.</p>
        <p>Please provide your order number or transaction details when contacting support.</p>
      ` }
    },
    'bao-mat': {
      title: { vi: 'Chính sách bảo mật', en: 'Privacy Policy' },
      html: { vi: `
        <p>Kỳ Chương thu thập thông tin cần thiết để xử lý đơn hàng, giao hàng, xuất hóa đơn và cung cấp dịch vụ.</p>
        <p>Thông tin khách hàng được sử dụng cho mục đích vận hành, chăm sóc khách hàng và thực hiện giao dịch; không bán hoặc cung cấp cho bên thứ ba, trừ trường hợp cần thiết để thực hiện đơn hàng/dịch vụ hoặc theo yêu cầu của pháp luật.</p>
        <p>Kỳ Chương áp dụng các biện pháp phù hợp để bảo vệ thông tin khách hàng.</p>
      `, en: `
        <p>Ky Chuong collects the information needed to process orders, deliver goods, issue invoices and provide services.</p>
        <p>Customer information is used for operations, customer care and completing transactions; it is not sold or provided to third parties, except where necessary to fulfil an order or service or where required by law.</p>
        <p>Ky Chuong takes appropriate measures to protect customer information.</p>
      ` }
    },
    'dieu-khoan': {
      title: { vi: 'Điều khoản mua hàng & sử dụng dịch vụ', en: 'Terms of Purchase & Service' },
      html: { vi: `
        <p>Khi đặt hàng hoặc đăng ký dịch vụ tại Kỳ Chương, khách hàng xác nhận đã cung cấp thông tin chính xác và đồng ý với các điều khoản được công bố.</p>
        <p>Kỳ Chương có quyền xác nhận, điều chỉnh hoặc từ chối đơn hàng trong trường hợp thông tin không chính xác, sản phẩm/dịch vụ không còn khả dụng hoặc phát sinh vấn đề ngoài khả năng cung cấp.</p>
        <p>Nội dung, phạm vi, chi phí và thời gian thực hiện dịch vụ được thống nhất trước khi triển khai.</p>
      `, en: `
        <p>By placing an order or registering for a service with Ky Chuong, customers confirm that the information they have provided is accurate and agree to the published terms.</p>
        <p>Ky Chuong may confirm, adjust or decline an order if the information is inaccurate, if the product or service is no longer available, or if issues arise beyond our ability to supply.</p>
        <p>The content, scope, cost and timeline of a service are agreed before work begins.</p>
      ` }
    }
  };

  const policyModal = document.getElementById('policyModal');
  const policyContent = document.getElementById('policyContent');
  const policyTabs = document.querySelectorAll('.policy-tab');

  function openPolicy(key) {
    const p = POLICIES[key] || POLICIES['thanh-toan'];
    policyContent.innerHTML = `<h3>${pick(p.title)}</h3>${pick(p.html)}`;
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
    { title: { vi: 'The Blues of Now — Bìa cứng', en: 'The Blues of Now — Hardcover' }, sub: { vi: 'Nguyễn Minh Quang · Sách nghệ thuật song ngữ', en: 'Nguyễn Minh Quang · Bilingual art monograph' }, kind: { vi: 'Ấn phẩm', en: 'Publication' }, action: () => goTo('books', { book: '0' }) },
    { title: { vi: 'The Blues of Now — Bìa mềm', en: 'The Blues of Now — Softcover' }, sub: { vi: 'Nguyễn Minh Quang · Sách nghệ thuật song ngữ', en: 'Nguyễn Minh Quang · Bilingual art monograph' }, kind: { vi: 'Ấn phẩm', en: 'Publication' }, action: () => goTo('books', { book: '1' }) },
    { title: "The other's dream", sub: { vi: 'Lê Nguyễn Minh Như · Ấn phẩm nghệ thuật', en: 'Lê Nguyễn Minh Như · Art publication' }, kind: { vi: 'Ấn phẩm', en: 'Publication' }, action: () => goTo('books', { book: '2' }) },
    { title: { vi: 'Đọc thử: Mục lục song ngữ', en: 'Preview: Bilingual contents' }, sub: 'Table of Contents — The Blues of Now', kind: { vi: 'Đọc thử', en: 'Preview' }, action: () => goTo('preview', { spread: '0' }) },
    { title: { vi: 'Thông tin xuất bản (Colophon)', en: 'Publication details (Colophon)' }, sub: { vi: 'NXB Mỹ Thuật & Công ty TNHH Kỳ Chương Di Nghệ', en: 'Fine Arts Publishing House & Ky Chuong Di Nghe Co., Ltd.' }, kind: { vi: 'Đọc thử', en: 'Preview' }, action: () => goTo('preview', { spread: '3' }) },
    { title: { vi: 'Ước tính chi phí xuất bản', en: 'Estimate publishing cost' }, sub: { vi: 'Tính báo giá sách văn học, artist book, catalogue...', en: 'Quotes for literature, artist books, catalogues...' }, kind: { vi: 'Dịch vụ', en: 'Service' }, action: () => { location.href = pageUrl('bao-gia.html'); } },
    { title: { vi: 'Về Kỳ Chương', en: 'About Ky Chuong' }, sub: { vi: 'Tuyên ngôn và quy trình xuất bản', en: 'Our statement and publishing process' }, kind: { vi: 'Giới thiệu', en: 'About' }, action: () => goTo('about') },
    { title: { vi: 'Phương thức thanh toán', en: 'Payment methods' }, sub: { vi: 'Chuyển khoản ngân hàng & xác nhận đơn hàng', en: 'Bank transfer & order confirmation' }, kind: { vi: 'Chính sách', en: 'Policy' }, action: () => openPolicy('thanh-toan') },
    { title: { vi: 'Vận chuyển & Giao nhận', en: 'Shipping & Delivery' }, sub: { vi: 'Miễn phí vận chuyển cho đơn pre-order', en: 'Free shipping on pre-orders' }, kind: { vi: 'Chính sách', en: 'Policy' }, action: () => openPolicy('van-chuyen') },
    { title: { vi: 'Đổi trả & Hoàn tiền', en: 'Returns & Refunds' }, sub: { vi: 'Hỗ trợ khi lỗi sản xuất hoặc giao nhầm', en: 'For manufacturing defects or wrong deliveries' }, kind: { vi: 'Chính sách', en: 'Policy' }, action: () => openPolicy('doi-tra') },
    { title: { vi: 'Bảo hành & Hỗ trợ', en: 'Warranty & Support' }, sub: { vi: 'Liên hệ kèm mã đơn hàng', en: 'Contact us with your order number' }, kind: { vi: 'Chính sách', en: 'Policy' }, action: () => openPolicy('bao-hanh') },
    { title: { vi: 'Chính sách bảo mật', en: 'Privacy Policy' }, sub: { vi: 'Bảo vệ thông tin khách hàng', en: 'Protecting customer information' }, kind: { vi: 'Chính sách', en: 'Policy' }, action: () => openPolicy('bao-mat') },
    { title: { vi: 'Điều khoản mua hàng & sử dụng dịch vụ', en: 'Terms of Purchase & Service' }, sub: { vi: 'Quy định giao dịch tại Kỳ Chương', en: 'How transactions work at Ky Chuong' }, kind: { vi: 'Chính sách', en: 'Policy' }, action: () => openPolicy('dieu-khoan') }
  ];

  const searchModal = document.getElementById('searchModal');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');

  function renderSearch(query = '') {
    const q = query.trim().toLowerCase();
    const matches = q
      ? SEARCH_INDEX.filter(item =>
          [item.title, item.sub, item.kind].some(v => pick(v).toLowerCase().includes(q))
        )
      : SEARCH_INDEX;

    searchResults.innerHTML = '';
    if (matches.length === 0) {
      searchResults.innerHTML = '<p style="padding:18px;color:#847B6D;font-size:14px;margin:0;">' + tr('searchNone') + '</p>';
      return;
    }

    matches.forEach(item => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'search-item';
      btn.innerHTML = `
        <div>
          <div class="search-item-title">${pick(item.title)}</div>
          <div class="search-item-sub">${pick(item.sub)}</div>
        </div>
        <span class="search-item-kind">${pick(item.kind)}</span>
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
