document.addEventListener("DOMContentLoaded", () => {
  // 1. التحكم في زرار الهامبرجر والقائمة
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");
  const navbar = document.getElementById("navbar");

  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      hamburgerBtn.classList.toggle("open", isOpen);
      hamburgerBtn.setAttribute("aria-expanded", isOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        hamburgerBtn.classList.remove("open");
        hamburgerBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ظل الناف بار عند التمرير
  window.addEventListener("scroll", () => {
    if (window.scrollY > 30) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // 2. أزرار السلايدر الأفقي القديمة (إن وجدت) + السحب بالماوس
  const sliderBtns = document.querySelectorAll(".slider-btn");
  sliderBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");
      const dir = btn.getAttribute("data-dir");
      const slider = document.getElementById(targetId);
      if (!slider) return;

      const scrollAmount = 320;
      slider.scrollBy({
        left: dir === "next" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    });
  });

  // السحب بالماوس للسلايدر
  document.querySelectorAll(".horizontal-slider").forEach((slider) => {
    let isDown = false;
    let startX;
    let scrollLeft;

    slider.addEventListener("mousedown", (e) => {
      isDown = true;
      startX = e.pageX - slider.offsetLeft;
      scrollLeft = slider.scrollLeft;
    });
    slider.addEventListener("mouseleave", () => {
      isDown = false;
    });
    slider.addEventListener("mouseup", () => {
      isDown = false;
    });
    slider.addEventListener("mousemove", (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = (x - startX) * 1.5;
      slider.scrollLeft = scrollLeft - walk;
    });
  });

  // 3. التشغيل التلقائي للسلايدرات لتتحرك جهة الشمال (اليسار)
  document.querySelectorAll(".auto-scroll-slider").forEach((slider) => {
    setInterval(() => {
      const maxScrollLeft = slider.scrollWidth - slider.clientWidth;

      if (Math.abs(slider.scrollLeft) >= maxScrollLeft - 10) {
        slider.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        slider.scrollBy({ left: -300, behavior: "smooth" });
      }
    }, 3000); // يتحرك كل 3 ثواني
  });

  // 4. تعبئة نموذج الحجز تلقائياً عند اختيار خدمة أو محافظة
  const serviceSelect = document.getElementById("serviceType");
  const govSelect = document.getElementById("clientGov");
  const contactSection = document.getElementById("contact");

  document.querySelectorAll(".select-service-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const serviceName = btn.getAttribute("data-service");
      if (serviceSelect) serviceSelect.value = serviceName;
      if (contactSection) contactSection.scrollIntoView({ behavior: "smooth" });
    });
  });

  document.querySelectorAll(".select-gov-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const govName = btn.getAttribute("data-gov");
      if (govSelect) govSelect.value = govName;
      if (contactSection) contactSection.scrollIntoView({ behavior: "smooth" });
    });
  });

  // توجيه أزرار الماركات للواتساب مباشرة مع اسم الماركة
  document.querySelectorAll(".select-brand-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const brandName = btn.getAttribute("data-brand");
      const whatsappUrl = `https://wa.me/201289966660?text=أرغب%20في%20طلب%20صيانة%20ديب%20فريزر%20ماركة%20${encodeURIComponent(brandName)}`;
      window.open(whatsappUrl, "_blank");
    });
  });

  // 5. موسوعة الأعطال (الأكورديون + البحث الفوري)
  const faultItems = document.querySelectorAll(".fault-item");
  faultItems.forEach((item) => {
    const questionBtn = item.querySelector(".fault-question");
    if (questionBtn) {
      questionBtn.addEventListener("click", () => {
        const isActive = item.classList.contains("active");
        faultItems.forEach((el) => el.classList.remove("active"));
        if (!isActive) item.classList.add("active");
      });
    }
  });

  const faultSearchInput = document.getElementById("faultSearchInput");
  if (faultSearchInput) {
    faultSearchInput.addEventListener("input", (e) => {
      const term = e.target.value.trim().toLowerCase();
      faultItems.forEach((item) => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(term) ? "block" : "none";
      });
    });
  }

  // 6. نوافذ المدونات وسياسة الخصوصية وإخلاء المسؤولية
  const blogArticles = [
    {
      title: "أفضل درجة حرارة لضبط الديب فريزر في الصيف والشتاء",
      content: `
        <p>الدرجة القياسية المثالية لمعظم أجهزة الديب فريزر هي <strong>-18 درجة مئوية</strong>. هذه الدرجة تضمن تجميد اللحوم والخضروات لفترات طويلة دون نمو البكتيريا.</p>
        <ul>
          <li><strong>في فصل الصيف:</strong> يفضل ضبط الجهاز بين -18 و -20 درجة مئوية لتعويض ارتفاع حرارة الجو المحيط.</li>
          <li><strong>في فصل الشتاء:</strong> يكفي الضبط على -16 أو -18 درجة مئوية لتوفير استهلاك الكهرباء وإراحة الكباس.</li>
          <li>تجنب استخدام وضع التجميد السريع (Super Freeze) بشكل مستمر، واستخدمه فقط لمدة 3 ساعات عند وضع كميات طعام طازجة كبيرة.</li>
        </ul>
      `,
    },
    {
      title: "خطوات تنظيف الديب فريزر النوفروست والديفروست بأمان",
      content: `
        <p>التنظيف الدوري كل 3 أشهر يطيل عمر الديب فريزر ويمنع الروائح غير المستحبة:</p>
        <ul>
          <li>افصل التيار الكهربائي تماماً قبل البدء في التنظيف.</li>
          <li>في أجهزة الديفروست، اترك الثلج يذوب طبيعياً ولا تستخدم السكاكين أو الآلات الحادة أبداً حتى لا تثقب مواسير الفريون.</li>
          <li>استخدم ماءً دافئاً مع بيكربونات الصوديوم لمسح الأدراج، ثم جففها جيداً قبل إعادة التشغيل.</li>
        </ul>
      `,
    },
    {
      title: "كيف تحمي الديب فريزر من تذبذب وانقطاع التيار الكهربائي؟",
      content: `
        <p>تذبذب الجهد الكهربائي هو السبب الأول لتلف الكارتة الإلكترونية والموتور:</p>
        <ul>
          <li>ركب منظم جهد (Stabilizer) أو جهاز حماية مخصص للثلاجات والديب فريزر بقدرة مناسبة.</li>
          <li>عند انقطاع الكهرباء، لا تفتح باب الديب فريزر للحفاظ على البرودة بالداخل (يحفظ التجميد حتى 24 ساعة).</li>
          <li>بعد عودة التيار، انتظر 10 دقائق على الأقل قبل توصيل الجهاز لضمان استقرار الفولت.</li>
        </ul>
      `,
    },
  ];

  document.querySelectorAll(".read-more-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.getAttribute("data-blog"), 10);
      const article = blogArticles[idx];
      if (!article) return;

      document.getElementById("modalBlogTitle").textContent = article.title;
      document.getElementById("modalBlogContent").innerHTML = article.content;
      document.getElementById("blogModal").classList.add("open");
    });
  });

  document.querySelectorAll(".legal-link-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const modalId = btn.getAttribute("data-modal");
      const modal = document.getElementById(modalId);
      if (modal) modal.classList.add("open");
    });
  });

  document.querySelectorAll(".modal-close").forEach((btn) => {
    btn.addEventListener("click", () => {
      const modalId = btn.getAttribute("data-close");
      const modal = document.getElementById(modalId);
      if (modal) modal.classList.remove("open");
    });
  });

  document.querySelectorAll(".modal-overlay").forEach((overlay) => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) overlay.classList.remove("open");
    });
  });

  // 7. إرسال نموذج الحجز
  const bookingForm = document.getElementById("bookingForm");
  const formFeedback = document.getElementById("formFeedback");

  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("clientName").value.trim();
      const gov = document.getElementById("clientGov").value;
      if (formFeedback) {
        formFeedback.textContent = `تم استلام طلبك بنجاح يا أستاذ ${name}! سيتواصل معك فرع ${gov} خلال دقائق.`;
      }
      bookingForm.reset();
    });
  }
});
