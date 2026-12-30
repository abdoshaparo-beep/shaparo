// Translation dictionary for bilingual support (AR / EN)
const translations = {
    en: {
        'nav-home': 'Home',
        'nav-about': 'About',
        'nav-services': 'Services',
        'nav-work': 'Work',
        'nav-contact': 'Contact',
        'hero-subtitle': 'Graphic Designer',
        'hero-title': 'Designing Experiences,<br> Not Just Visuals.',
        'hero-desc': 'Creative graphic designer crafting visually compelling narratives with precision and passion. I transform concepts into impactful realities.',
        'hero-btn-work': 'View My Work',
        'hero-btn-contact': "Let's Talk",
        'character-speech': 'Hey there! Welcome! 👋',
        'about-huge-firstname': 'Abdel<br>rahman',
        'about-huge-lastname': 'Ahmed',
        'about-subtitle': 'Who I Am',
        'about-title': 'Driven by Precision & Passion',
        'about-desc-1': "I am a visual storyteller with a relentless drive for creative excellence. With over a year of hands-on experience, I don't just design; I solve problems visually. My approach fuses artistic intuition with technical mastery, ensuring every pixel serves a purpose.",
        'about-desc-2': 'From strong conceptual foundations to the final polished export, I prioritize client goals and aesthetic harmony above all. I work across multiple disciplines, believing that versatility is key to modern design.',
        'about-skills-title': 'Technical Arsenal',
        'skill-ps': '<i class="fa-solid fa-paintbrush"></i> Photoshop',
        'skill-ai': '<i class="fa-solid fa-vector-square"></i> Illustrator',
        'skill-id': '<i class="fa-solid fa-book-open"></i> InDesign',
        'skill-pr': '<i class="fa-solid fa-video"></i> Premiere Pro',
        'skill-ae': '<i class="fa-solid fa-film"></i> After Effects',
        'skill-ch': '<i class="fa-solid fa-mask"></i> Character Animator',
        'services-subtitle': 'What I Do',
        'services-title': 'Design Solutions',
        'service-1-title': 'Social Media Design',
        'service-1-desc': 'Engaging visuals designed to capture attention and drive audience interaction across all platforms.',
        'service-2-title': 'Visual Identity',
        'service-2-desc': "Cohesive visual systems and post designs that define and elevate your brand's unique voice.",
        'service-3-title': 'Photo Manipulation',
        'service-3-desc': 'High-end retouching, color correction, and surreal composition for professional-grade imagery.',
        'service-4-title': 'Motion Graphics',
        'service-4-desc': 'Bringing static ideas to life with dynamic motion, video editing, and visual storytelling.',
        'cap-subtitle': 'What I Can Do',
        'cap-title': 'Crafted For Your Brand',
        'cap-intro': 'Pick any style you need — every piece is tailored from scratch to make your brand impossible to ignore.',
        'cap-filter-all': 'All',
        'cap-filter-branding': 'Branding & Social',
        'cap-filter-photo': 'Photo & Print',
        'cap-filter-motion': 'Motion & 2D',
        'cap-1-tag': 'High Engagement',
        'cap-1-title': 'Scroll-Stopping Social Campaigns',
        'cap-1-desc': 'Complete Instagram, Facebook & TikTok visual suites — launch posts, carousels, stories, and ad creatives built to convert.',
        'cap-1-c1': 'Ad Creatives',
        'cap-1-c2': 'Carousels',
        'cap-1-c3': 'Story Kits',
        'cap-2-tag': 'Identity',
        'cap-2-title': 'Brand & Visual Identity',
        'cap-2-desc': 'Logos, color palettes, typography rules, and clean brand guidelines that give your business an unforgettable look.',
        'cap-2-c1': 'Logos',
        'cap-2-c2': 'Color Systems',
        'cap-2-c3': 'Guidelines',
        'cap-3-tag': 'Compositing',
        'cap-3-title': 'Photo Manipulation & Retouch',
        'cap-3-desc': 'Cinematic lighting, surreal composites, product staging, and crisp color grading ready for ads and thumbnails.',
        'cap-3-c1': 'Product Ads',
        'cap-3-c2': 'Thumbnails',
        'cap-3-c3': 'Color Grade',
        'cap-4-tag': 'Motion',
        'cap-4-title': 'Motion Graphics & Reels',
        'cap-4-desc': 'Dynamic logo reveals, kinetic typography, smooth transitions, and snappy editing built to keep viewers watching.',
        'cap-4-c1': 'Reels & Shorts',
        'cap-4-c2': 'Logo Intros',
        'cap-4-c3': 'Video Editing',
        'cap-5-tag': 'Character',
        'cap-5-title': '2D Character Animation',
        'cap-5-desc': 'Custom rigged 2D mascots and talking characters with expressive lip-sync for explainer videos and social content.',
        'cap-5-c1': 'Rigging',
        'cap-5-c2': 'Lip-Sync',
        'cap-5-c3': 'Mascots',
        'cap-6-tag': 'Print & Type',
        'cap-6-title': 'Posters, Print & Layouts',
        'cap-6-desc': 'Sharp event posters, menus, flyers, and editorial layouts crafted with bold typography and print-ready precision.',
        'cap-6-c1': 'Posters',
        'cap-6-c2': 'Menus & Flyers',
        'cap-6-c3': 'Typography',
        'cap-cta-title': 'Have an idea in mind?',
        'cap-cta-desc': "Tell me what you're imagining — I'll turn it into a sharp, scroll-stopping visual.",
        'cap-cta-btn': 'Start a Project',
        'experience-subtitle': 'Career Path',
        'experience-title': 'Experience',
        'exp-1-date': '2023 - Present',
        'exp-1-title': 'Freelance Graphic Designer',
        'exp-1-desc': 'Delivering tailored design solutions for diverse local clients. I balance precision and efficiency to meet strict deadlines while maintaining high client satisfaction.',
        'exp-2-date': '2022 - 2023',
        'exp-2-title': 'Skill Development',
        'exp-2-desc': 'Intensive self-directed learning and practical application of Adobe Creative Suite, focusing on mastering visual communication principles.',
        'contact-title': "Let's Create Together",
        'contact-desc': 'Ready to elevate your visual identity? I’m currently available for freelance projects.',
        'contact-btn-email': 'Email Me',
        'footer-rights': '© 2026 Abdelrahman Ahmed. All Rights Reserved.',
        'footer-built': 'Designed & Built with',
        'logo-sub': 'Design'
    },
    ar: {
        'nav-home': 'الرئيسية',
        'nav-about': 'من أنا',
        'nav-services': 'خدماتي',
        'nav-work': 'أعمالي',
        'nav-contact': 'تواصل معي',
        'hero-subtitle': 'مصمم جرافيك',
        'hero-title': 'تصميم تجارب متكاملة،<br>وليس مجرد رسومات بصرية.',
        'hero-desc': 'مصمم جرافيك مبتكر يصيغ قصصًا بصرية مقنعة بدقة وشغف. أحول المفاهيم الإبداعية إلى واقع ملموس ومؤثر.',
        'hero-btn-work': 'عرض أعمالي',
        'hero-btn-contact': 'لنبدأ التحدث',
        'character-speech': 'أهلاً بيك! نورت موقعي 👋',
        'about-huge-firstname': 'عبدالرحمن',
        'about-huge-lastname': 'أحمد',
        'about-subtitle': 'من أكون',
        'about-title': 'الريادة بالدقة والشغف',
        'about-desc-1': 'أنا راوي قصص بصرية أمتلك رغبة مستمرة في التميز الإبداعي. مع أكثر من عام من الخبرة العملية، أنا لا أصمم فقط، بل أحل المشكلات بصرياً. يدمج أسلوبي الفني الإحساس الفني مع التمكن التقني لضمان أن كل بكسل يؤدي دوره بكفاءة.',
        'about-desc-2': 'من الأسس المفاهيمية القوية إلى التصدير النهائي المصقول، أضع أهداف العميل والتناغم الجمالي فوق كل اعتبار. أعمل في تخصصات متعددة، إيماناً مني بأن التنوع هو مفتاح التصميم الحديث.',
        'about-skills-title': 'الترسانة التقنية',
        'skill-ps': '<i class="fa-solid fa-paintbrush"></i> فوتوشوب',
        'skill-ai': '<i class="fa-solid fa-vector-square"></i> إليستريتور',
        'skill-id': '<i class="fa-solid fa-book-open"></i> إن ديزاين',
        'skill-pr': '<i class="fa-solid fa-video"></i> بريمير برو',
        'skill-ae': '<i class="fa-solid fa-film"></i> أفتر إفكتس',
        'skill-ch': '<i class="fa-solid fa-mask"></i> كاركتر أنيميتور',
        'services-subtitle': 'ماذا أقدم',
        'services-title': 'حلول التصميم',
        'service-1-title': 'تصميمات السوشيال ميديا',
        'service-1-desc': 'تصميمات مرئية جذابة تلفت الانتباه وتزيد من تفاعل الجمهور عبر جميع منصات التواصل الاجتماعي.',
        'service-2-title': 'الهوية البصرية',
        'service-2-desc': 'تطوير أنظمة هوية مرئية متكاملة وتصميمات منشورات تعبر عن شخصية علامتك التجارية المميزة وترفع قيمتها.',
        'service-3-title': 'معالجة الصور والتركيب',
        'service-3-desc': 'تعديل احترافي عالي المستوى، تصحيح الألوان، وتركيب الصور السريالية للوصول إلى جودة صور سينمائية ودعائية.',
        'service-4-title': 'الرسوم المتحركة (موشن)',
        'service-4-desc': 'إحياء الأفكار الثابتة بموشن ديناميكي، تعديل الفيديو والمونتاج، وسرد القصص المرئية المبتكرة.',
        'cap-subtitle': 'الشغل اللي أقدر أعمله',
        'cap-title': 'تصميمات تليق ببراندك',
        'cap-intro': 'اختار الستايل اللي محتاجه — كل تصميم بيتبني من الصفر مخصوص عشان يخلي براندك ملفت ولا يمكن يتجاهلوه.',
        'cap-filter-all': 'الكل',
        'cap-filter-branding': 'سوشيال وهوية',
        'cap-filter-photo': 'صور ومطبوعات',
        'cap-filter-motion': 'موشن و2D',
        'cap-1-tag': 'تفاعل عالي',
        'cap-1-title': 'حملات سوشيال ميديا تخطف العين',
        'cap-1-desc': 'باكجات متكاملة لإنستجرام وفيسبوك وتيك توك — بوستات، كاروسيل، ستوريز، وإعلانات معمولة عشان تجيب نتيجة.',
        'cap-1-c1': 'إعلانات ممولة',
        'cap-1-c2': 'كاروسيل',
        'cap-1-c3': 'ستوري كيت',
        'cap-2-tag': 'هوية بصرية',
        'cap-2-title': 'بناء البراند والهوية الكاملة',
        'cap-2-desc': 'شعارات، باليتات ألوان، قواعد خطوط، ودليل هوية نظيف يدي مشروعك شكل ثابت ومحترف ومميز.',
        'cap-2-c1': 'لوجوهات',
        'cap-2-c2': 'ألوان وهوية',
        'cap-2-c3': 'دليل براند',
        'cap-3-tag': 'معالجة ودمج',
        'cap-3-title': 'دمج وتعديل الصور السينمائي',
        'cap-3-desc': 'إضاءة واقعية، تركيب سريالي، عرض منتجات بشكل احترافي، وتصحيح ألوان جاهز للإعلانات والثمبنيلز.',
        'cap-3-c1': 'صور منتجات',
        'cap-3-c2': 'ثمبنيلز',
        'cap-3-c3': 'تصحيح ألوان',
        'cap-4-tag': 'موشن',
        'cap-4-title': 'موشن جرافيك وريلز سريعة',
        'cap-4-desc': 'تحريك شعارات، نصوص حركية، انتقالات ناعمة، ومونتاج إيقاعي يخلي المشاهد يكمل الفيديو للآخر.',
        'cap-4-c1': 'ريلز وشورتس',
        'cap-4-c2': 'إنترو لوجو',
        'cap-4-c3': 'مونتاج فيديو',
        'cap-5-tag': 'شخصيات',
        'cap-5-title': 'تحريك شخصيات 2D',
        'cap-5-desc': 'تصميم وريجينج شخصيات كرتونية متكلمة مع تزامن حركة الشفايف لفيديوهات الشرح ومحتوى السوشيال.',
        'cap-5-c1': 'ريجينج',
        'cap-5-c2': 'ليب سينك',
        'cap-5-c3': 'ماسكت براند',
        'cap-6-tag': 'مطبوعات وخطوط',
        'cap-6-title': 'بوسترات ومطبوعات وتايبوجرافي',
        'cap-6-desc': 'بوسترات إيفنتات، منيوهات، فلايرات، وتنسيق مجلات بخطوط جريئة ودقة جاهزة للطباعة.',
        'cap-6-c1': 'بوسترات',
        'cap-6-c2': 'منيو وفلاير',
        'cap-6-c3': 'تايبوجرافي',
        'cap-cta-title': 'عندك فكرة في دماغك؟',
        'cap-cta-desc': 'احكيلي الفكرة — وأنا هحولها لتصميم قوي يلفت الانتباه فوراً.',
        'cap-cta-btn': 'ابدأ مشروعك',
        'experience-subtitle': 'المسيرة المهنية',
        'experience-title': 'الخبرة العملية',
        'exp-1-date': '٢٠٢٣ - الآن',
        'exp-1-title': 'مصمم جرافيك مستقل',
        'exp-1-desc': 'تقديم حلول تصميم مخصصة لعملاء محليين متنوعين. أوازن بين الدقة والسرعة لتسليم المشاريع في مواعيدها مع نيل رضا العميل التام.',
        'exp-2-date': '٢٠٢٢ - ٢٠٢٣',
        'exp-2-title': 'تطوير المهارات والتعلّم',
        'exp-2-desc': 'دراسة وتطبيق مكثف لمجموعة Adobe الإبداعية بشكل ذاتي، مع التركيز على إتقان مبادئ الاتصال المرئي السليمة.',
        'contact-title': 'لنصنع شيئاً رائعاً معاً',
        'contact-desc': 'هل أنت جاهز للارتقاء بهويتك البصرية؟ أنا متاح حالياً للمشاريع المستقلة.',
        'contact-btn-email': 'راسلني بريدياً',
        'footer-rights': 'جميع الحقوق محفوظة © ٢٠٢٦ عبدالرحمن أحمد.',
        'footer-built': 'تم التصميم والبرمجة بكل حب',
        'logo-sub': 'تصميم'
    }
};

// Mobile Menu Toggle
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

mobileMenu.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Sticky Navbar Background
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Scroll Animation Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

const elementsToAnimate = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
elementsToAnimate.forEach(el => observer.observe(el));

// Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    });
});

// Theme Toggle Logic (Defaults to Cosmic Space Dark Theme)
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const icon = themeToggle.querySelector('i');

const savedTheme = localStorage.getItem('theme');
const systemLightQuery = window.matchMedia
    ? window.matchMedia('(prefers-color-scheme: light)')
    : null;

function applyTheme(isDark) {
    if (isDark) {
        body.classList.add('dark-mode');
        icon.classList.replace('fa-moon', 'fa-sun');
    } else {
        body.classList.remove('dark-mode');
        icon.classList.replace('fa-sun', 'fa-moon');
    }
}

// Respect phone Light/Dark mode on first visit; honor manual toggle afterwards
const initialDark = savedTheme
    ? savedTheme === 'dark'
    : !(systemLightQuery && systemLightQuery.matches);
applyTheme(initialDark);

if (systemLightQuery && systemLightQuery.addEventListener) {
    systemLightQuery.addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            applyTheme(!e.matches);
        }
    });
}

themeToggle.addEventListener('click', () => {
    const nextIsDark = !body.classList.contains('dark-mode');
    applyTheme(nextIsDark);
    localStorage.setItem('theme', nextIsDark ? 'dark' : 'light');
});

// Language Switcher Toggle Logic
const langToggle = document.getElementById('lang-toggle');

function getCurrentLang() {
    return localStorage.getItem('lang') || 'en';
}

function applyTranslations(lang) {
    const dict = translations[lang];
    const elements = document.querySelectorAll('[data-i18n]');
    
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (dict[key]) {
            if (dict[key].includes('<') && dict[key].includes('>')) {
                element.innerHTML = dict[key];
            } else {
                element.textContent = dict[key];
            }
        }
    });

    document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    langToggle.textContent = (lang === 'ar') ? 'EN' : 'AR';
}

langToggle.addEventListener('click', () => {
    const currentLang = getCurrentLang();
    const newLang = (currentLang === 'en') ? 'ar' : 'en';
    localStorage.setItem('lang', newLang);
    applyTranslations(newLang);
});

// Load saved language on startup
const savedLang = getCurrentLang();
applyTranslations(savedLang);


/* ----------------------------------------------------
   DRAGGABLE ADOBE BADGES LOGIC
   ---------------------------------------------------- */
const badges = document.querySelectorAll('.adobe-badge');
badges.forEach(badge => {
    let isDragging = false;
    let startX, startY;

    badge.addEventListener('mousedown', dragStart);
    badge.addEventListener('touchstart', dragStart, { passive: false });

    function dragStart(e) {
        isDragging = true;
        badge.classList.add('dragging');
        badge.style.animationPlayState = 'paused';

        const clientX = e.type === 'touchstart' ? e.touches[0].clientX : e.clientX;
        const clientY = e.type === 'touchstart' ? e.touches[0].clientY : e.clientY;

        const rect = badge.getBoundingClientRect();
        startX = clientX - rect.left;
        startY = clientY - rect.top;

        document.addEventListener('mousemove', dragMove);
        document.addEventListener('mouseup', dragEnd);
        document.addEventListener('touchmove', dragMove, { passive: false });
        document.addEventListener('touchend', dragEnd);
    }

    function dragMove(e) {
        if (!isDragging) return;
        if (e.type === 'touchmove') e.preventDefault();

        const clientX = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX;
        const clientY = e.type === 'touchmove' ? e.touches[0].clientY : e.clientY;

        const parent = badge.parentElement;
        const parentRect = parent.getBoundingClientRect();

        let x = clientX - parentRect.left - startX;
        let y = clientY - parentRect.top - startY;

        badge.style.left = `${x}px`;
        badge.style.top = `${y}px`;
        badge.style.bottom = 'auto';
        badge.style.right = 'auto';
    }

    function dragEnd() {
        if (!isDragging) return;
        isDragging = false;
        badge.classList.remove('dragging');

        document.removeEventListener('mousemove', dragMove);
        document.removeEventListener('mouseup', dragEnd);
        document.removeEventListener('touchmove', dragMove);
        document.removeEventListener('touchend', dragEnd);
    }
});

/* ----------------------------------------------------
   INTERACTIVE AVATAR: 3D PARALLAX & SPEECH BUBBLE
   ---------------------------------------------------- */
const characterCard = document.getElementById('character-card');
const heroVisual = document.getElementById('hero-character-stage');
const characterBubble = document.getElementById('character-bubble');
const characterSpeechText = document.getElementById('character-speech-text');

const characterWaveHand = document.getElementById('character-wave-hand');

// Public greeting trigger: avatar waves "Hi" with its hand & pops speech bubble
window.triggerAvatarGreeting = function () {
    const currentLang = document.documentElement.getAttribute('lang') || 'en';
    const greetText = currentLang === 'ar'
        ? 'أهلاً بيك! نورت موقعي 👋'
        : 'Hey there! Welcome! 👋';

    if (characterSpeechText) {
        characterSpeechText.textContent = greetText;
    }

    if (characterCard) {
        characterCard.classList.remove('is-greeting');
        void characterCard.offsetWidth;
        characterCard.classList.add('is-greeting');
    }

    if (characterWaveHand) {
        characterWaveHand.classList.remove('is-waving');
        void characterWaveHand.offsetWidth;
        characterWaveHand.classList.add('is-waving');
    }

    if (characterBubble) {
        characterBubble.classList.add('active');
        setTimeout(() => {
            characterBubble.classList.remove('active');
        }, 4200);
    }
};

if (characterCard && heroVisual) {
    // 3D Parallax Tilt Effect
    let bounds;
    function rotateToMouse(e) {
        bounds = heroVisual.getBoundingClientRect();
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        const leftX = mouseX - bounds.x;
        const topY = mouseY - bounds.y;
        const center = {
            x: leftX - bounds.width / 2,
            y: topY - bounds.height / 2
        };

        const distance = Math.sqrt(center.x ** 2 + center.y ** 2);
        const maxDist = Math.max(bounds.width, bounds.height);
        
        // Tilt limits
        const tiltX = (center.y / (bounds.height / 2)) * -14;
        const tiltY = (center.x / (bounds.width / 2)) * 14;

        characterCard.style.transform = `
            perspective(1000px)
            rotateX(${tiltX}deg)
            rotateY(${tiltY}deg)
            scale3d(1.02, 1.02, 1.02)
        `;
    }

    heroVisual.addEventListener('mousemove', rotateToMouse);
    heroVisual.addEventListener('mouseleave', () => {
        characterCard.style.transform = `
            perspective(1000px)
            rotateX(0deg)
            rotateY(0deg)
            scale3d(1, 1, 1)
        `;
    });

    // Character Speech Dialogues
    const dialoguePool = {
        ar: [
            "أهلاً بك في معرض أعمالي! 👋",
            "جاهز نحول أفكارك لتصميمات إبداعية؟ 🚀",
            "جرب تسحب أيقونات أدوبي اللي بتطير حولي! ✨",
            "Photoshop & Illustrator هما ملعبي المفضل! 🎨",
            "كل بيكسل هنا معمول بشغف ودقة! 💡"
        ],
        en: [
            "Welcome to my creative portfolio! 👋",
            "Ready to bring your ideas to life? 🚀",
            "Try dragging the Adobe badges floating around! ✨",
            "Photoshop & Illustrator are my creative playground! 🎨",
            "Every pixel is crafted with precision & passion! 💡"
        ]
    };

    let dialogueIndex = 0;
    let bubbleTimeout = null;

    characterCard.addEventListener('click', (e) => {
        // Prevent speech bubble trigger if user was dragging a badge
        if (e.target.classList.contains('adobe-badge')) return;

        const currentLang = document.documentElement.getAttribute('lang') || 'en';
        const list = dialoguePool[currentLang] || dialoguePool.en;

        dialogueIndex = (dialogueIndex + 1) % list.length;
        if (characterSpeechText) {
            characterSpeechText.textContent = list[dialogueIndex];
        }

        if (characterBubble) {
            characterBubble.classList.add('active');
            clearTimeout(bubbleTimeout);
            bubbleTimeout = setTimeout(() => {
                characterBubble.classList.remove('active');
            }, 3500);
        }

        if (characterWaveHand) {
            characterWaveHand.classList.remove('is-waving');
            void characterWaveHand.offsetWidth;
            characterWaveHand.classList.add('is-waving');
        }
    });
}

/* ----------------------------------------------------
   ADAPTIVE 3D SPACE & CONSTELLATION ENGINE
   - Calm, comfortable, eye-friendly motion (no dizzying streaks)
   - 95%+ pure soft white stars in Dark Mode
   - Distinct, creative constellation & floating particles in Light Mode
   ---------------------------------------------------- */
(function initSpaceCanvas() {
    const canvas = document.getElementById('space-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // 3D Perspective & Motion Settings (Calm & soothing)
    const FOV = 260;
    const MAX_DEPTH = 1600;
    const STAR_COUNT = 200;
    const baseSpeed = 0.42; // Calm, gentle drifting (was 2.4!)
    let currentSpeed = baseSpeed;
    let targetSpeed = baseSpeed;

    // Smooth, gentle camera parallax
    let cx = width / 2;
    let cy = height / 2;
    let targetCX = width / 2;
    let targetCY = height / 2;

    // Mostly Pure White Star Palette (Eye-Friendly)
    const starColorsDark = [
        { r: 255, g: 255, b: 255 }, // Pure soft white
        { r: 255, g: 255, b: 255 },
        { r: 255, g: 255, b: 255 },
        { r: 255, g: 255, b: 255 },
        { r: 245, g: 248, b: 255 }  // Subtle cool crystal white
    ];

    class Star {
        constructor() {
            this.reset(true);
        }

        reset(initial = false) {
            this.x = (Math.random() - 0.5) * width * 3.2;
            this.y = (Math.random() - 0.5) * height * 3.2;
            this.z = initial ? Math.random() * MAX_DEPTH + 10 : MAX_DEPTH;
            this.baseSize = Math.random() * 1.2 + 0.8;
            this.color = starColorsDark[Math.floor(Math.random() * starColorsDark.length)];
            this.twinkleSpeed = Math.random() * 0.02 + 0.008; // Slower, softer twinkling
            this.twinklePhase = Math.random() * Math.PI * 2;
            
            // Light Mode floating velocities
            this.lx = (Math.random() - 0.5) * 0.5;
            this.ly = (Math.random() - 0.5) * 0.5;
            this.posX = Math.random() * width;
            this.posY = Math.random() * height;
        }

        updateDark(speed) {
            this.z -= speed;
            this.twinklePhase += this.twinkleSpeed;

            if (this.z <= 1) {
                this.reset(false);
            }
        }

        drawDark() {
            if (this.z <= 1) return;

            // 3D Perspective Projection
            const k = FOV / this.z;
            const sx = this.x * k + cx;
            const sy = this.y * k + cy;

            if (sx < -30 || sx > width + 30 || sy < -30 || sy > height + 30) {
                return;
            }

            const depthRatio = 1 - this.z / MAX_DEPTH;
            const twinkle = 0.85 + 0.15 * Math.sin(this.twinklePhase);
            // Eye-friendly, soft opacity (no harsh glares)
            const alpha = Math.min(0.85, Math.max(0.2, depthRatio * 1.1 * twinkle));
            const size = Math.max(0.7, depthRatio * this.baseSize * 2.2);

            // Clean, soft circular star (No harsh radial streaks!)
            ctx.beginPath();
            ctx.arc(sx, sy, size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${alpha})`;
            ctx.fill();

            // Very subtle, gentle soft aura for close stars
            if (depthRatio > 0.65) {
                ctx.beginPath();
                ctx.arc(sx, sy, size * 2.2, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.12})`;
                ctx.fill();
            }
        }

        // Light Mode: Creative Constellation / Floating Designer Particles
        updateLight() {
            this.posX += this.lx;
            this.posY += this.ly;

            if (this.posX < 0) this.posX = width;
            if (this.posX > width) this.posX = 0;
            if (this.posY < 0) this.posY = height;
            if (this.posY > height) this.posY = 0;
        }

        drawLight() {
            ctx.beginPath();
            ctx.arc(this.posX, this.posY, this.baseSize * 1.1, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(99, 102, 241, 0.35)'; // Soft creative indigo
            ctx.fill();
        }
    }

    // Gentle, Elegant Shooting Star (Dark Mode only)
    class Meteor {
        constructor() {
            this.reset();
        }

        reset() {
            this.active = false;
            this.x = 0;
            this.y = 0;
            this.length = 0;
            this.speed = 0;
            this.angle = 0;
            this.opacity = 0;
            this.decay = 0;
        }

        spawn() {
            this.active = true;
            this.x = Math.random() * width * 0.7;
            this.y = Math.random() * height * 0.3;
            this.length = Math.random() * 80 + 60; // Shorter, softer trail
            this.speed = Math.random() * 8 + 9;    // Gentle, smooth speed
            this.angle = (Math.PI / 4) + (Math.random() - 0.5) * 0.2;
            this.opacity = 0.8;
            this.decay = Math.random() * 0.008 + 0.008; // Fades out gently
            this.width = 1.2;
        }

        update() {
            if (!this.active) return;
            this.x += Math.cos(this.angle) * this.speed;
            this.y += Math.sin(this.angle) * this.speed;
            this.opacity -= this.decay;

            if (this.opacity <= 0 || this.x > width + 50 || this.y > height + 50) {
                this.active = false;
            }
        }

        draw() {
            if (!this.active || this.opacity <= 0) return;
            const tailX = this.x - Math.cos(this.angle) * this.length;
            const tailY = this.y - Math.sin(this.angle) * this.length;

            const grad = ctx.createLinearGradient(tailX, tailY, this.x, this.y);
            grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
            grad.addColorStop(1, `rgba(255, 255, 255, ${this.opacity * 0.7})`);

            ctx.save();
            ctx.beginPath();
            ctx.moveTo(tailX, tailY);
            ctx.lineTo(this.x, this.y);
            ctx.strokeStyle = grad;
            ctx.lineWidth = this.width;
            ctx.lineCap = 'round';
            ctx.stroke();
            ctx.restore();
        }
    }

    const stars = Array.from({ length: STAR_COUNT }, () => new Star());
    const meteors = [new Meteor()];
    let lastMeteorTime = Date.now();

    // Very subtle, peaceful cosmic nebulae in Dark Mode
    function drawNebulaeDark() {
        const time = Date.now() * 0.0002;
        const neb1X = width * 0.3 + Math.sin(time) * 40;
        const neb1Y = height * 0.35 + Math.cos(time * 0.7) * 30;
        const grad1 = ctx.createRadialGradient(neb1X, neb1Y, 10, neb1X, neb1Y, width * 0.55);
        grad1.addColorStop(0, 'rgba(124, 58, 237, 0.045)');
        grad1.addColorStop(0.6, 'rgba(79, 70, 229, 0.02)');
        grad1.addColorStop(1, 'rgba(4, 5, 10, 0)');

        ctx.fillStyle = grad1;
        ctx.fillRect(0, 0, width, height);
    }

    // Connect close constellation particles in Light Mode
    function drawConstellationLines() {
        const maxDist = 85;
        ctx.lineWidth = 0.6;
        for (let i = 0; i < stars.length; i += 2) {
            for (let j = i + 1; j < stars.length; j += 2) {
                const dx = stars[i].posX - stars[j].posX;
                const dy = stars[i].posY - stars[j].posY;
                const dist = Math.hypot(dx, dy);
                if (dist < maxDist) {
                    const alpha = (1 - dist / maxDist) * 0.12;
                    ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`;
                    ctx.beginPath();
                    ctx.moveTo(stars[i].posX, stars[i].posY);
                    ctx.lineTo(stars[j].posX, stars[j].posY);
                    ctx.stroke();
                }
            }
        }
    }

    // Subtle 3D Mouse Parallax (Reduced to be calm and gentle)
    window.addEventListener('mousemove', (e) => {
        const offsetX = (e.clientX - width / 2) / (width / 2);
        const offsetY = (e.clientY - height / 2) / (height / 2);
        targetCX = width / 2 + offsetX * 35; // Gentle 35px offset
        targetCY = height / 2 + offsetY * 25;
    });

    window.addEventListener('touchmove', (e) => {
        if (e.touches.length > 0) {
            const touch = e.touches[0];
            const offsetX = (touch.clientX - width / 2) / (width / 2);
            const offsetY = (touch.clientY - height / 2) / (height / 2);
            targetCX = width / 2 + offsetX * 20;
            targetCY = height / 2 + offsetY * 15;
        }
    }, { passive: true });

    // Calm Scroll Effect (Very subtle boost, no dizzying jump)
    let lastScrollY = window.scrollY;
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        const delta = Math.abs(window.scrollY - lastScrollY);
        lastScrollY = window.scrollY;
        targetSpeed = baseSpeed + Math.min(delta * 0.03, 0.45);

        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            targetSpeed = baseSpeed;
        }, 150);
    }, { passive: true });

    // Responsive Canvas Resize
    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        cx = width / 2;
        cy = height / 2;
        targetCX = cx;
        targetCY = cy;
    });

    // Main Animation Loop
    function animate() {
        const isDark = document.body.classList.contains('dark-mode');

        if (isDark) {
            // === DARK MODE: Serene, Deep Cosmos with Gentle Pure White Stars ===
            ctx.fillStyle = '#04050a';
            ctx.fillRect(0, 0, width, height);

            // Subtle background nebula
            drawNebulaeDark();

            // Smooth camera easing
            cx += (targetCX - cx) * 0.04;
            cy += (targetCY - cy) * 0.04;
            currentSpeed += (targetSpeed - currentSpeed) * 0.05;

            // Render calm white 3D stars
            for (let i = 0; i < stars.length; i++) {
                stars[i].updateDark(currentSpeed);
                stars[i].drawDark();
            }

            // Rare, graceful shooting star
            const now = Date.now();
            if (now - lastMeteorTime > 12000 + Math.random() * 8000) {
                const idleMeteor = meteors.find(m => !m.active);
                if (idleMeteor) {
                    idleMeteor.spawn();
                    lastMeteorTime = now;
                }
            }

            for (let i = 0; i < meteors.length; i++) {
                meteors[i].update();
                meteors[i].draw();
            }
        } else {
            // === LIGHT MODE: Clean, Creative Floating Constellation & Stardust ===
            ctx.fillStyle = '#f8fafc';
            ctx.fillRect(0, 0, width, height);

            // Connect nearby nodes with delicate lines
            drawConstellationLines();

            // Draw floating creative particles
            for (let i = 0; i < stars.length; i++) {
                stars[i].updateLight();
                stars[i].drawLight();
            }
        }

        requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
})();

/* ====================================================
   MANDATORY SALAWAT GATE & ANIMATED PERSUADING AVATAR
   ==================================================== */
(function initSalawatGate() {
    const gate = document.getElementById('salawat-gate');
    const canvas = document.getElementById('salawat-particles');
    const card = document.getElementById('salawat-card');
    const avatarStage = document.getElementById('salawat-avatar-stage');
    const avatarFrame = document.getElementById('salawat-avatar-frame');
    const bubble = document.getElementById('salawat-bubble');
    const bubbleText = document.getElementById('salawat-bubble-text');
    const btn = document.getElementById('salawat-btn');
    const rippleHost = document.getElementById('salawat-ripple-host');
    const enterBox = document.getElementById('salawat-enter-box');
    const enterFill = document.getElementById('salawat-enter-fill');
    const enterNowBtn = document.getElementById('salawat-enter-now');
    const navbarInfinityBadge = document.getElementById('navbar-infinity-badge');

    if (!gate || !btn) return;

    const PERSUADE_LINES = [
        'يلا يا صاحبي صلي على النبي وهتكسب حسنات ببلاش! ✨',
        'ثانية واحدة بس.. دوس على الزرار واكسب أجر كبير 🤍',
        'متبخلش بالصلاة على النبي، هتاخد دعوة حلوة كمان! 😄',
        'يلا بقى مستني إيه؟ الموقع مش هيفتح غير لما تصلي عليه 😉',
        'صلي على النبي وافتح الموقع ببركة ورضا ✨'
    ];

    const NUDGE_LINES = [
        'لأ مش هسيبك تعدي غير لما تدوس! 😅',
        'يعم دوس على الزرار، هتكسب حسنات والله! 🙏',
        'الموقع قافل لحد ما تصلي على النبي يا باشا 😉'
    ];

    const REPLIES = [
        'تسلم يا باشا',
        'حبيبي يا معلم',
        'يا اخي بحبك والله يا اخويا واقسم بالله'
    ];

    const PERSUADE_INTERVAL_MS = 3200;
    const AUTO_ENTER_MS = 2400;

    let hasClicked = false;
    let isClosing = false;
    let persuadeIndex = 0;
    let nudgeIndex = 0;
    let lastReplyIndex = -1;
    let autoEnterTimer = null;
    let persuadeTimer = null;
    let animId = null;

    // Detect phone/system light mode for canvas particle palette
    const lightModeQuery = window.matchMedia
        ? window.matchMedia('(prefers-color-scheme: light)')
        : null;

    function getPalette() {
        if (lightModeQuery && lightModeQuery.matches) {
            // Light Mode: White, Blue & Purple
            return {
                ambient: ['#2563eb', '#38bdf8', '#7c3aed', '#a855f7'],
                burst: ['#2563eb', '#3b82f6', '#38bdf8', '#7c3aed', '#a855f7', '#ffffff']
            };
        }
        // Dark Mode: Black & Purple
        return {
            ambient: ['#9333ea', '#a855f7', '#c084fc', '#e9d5ff'],
            burst: ['#7e22ce', '#9333ea', '#a855f7', '#c084fc', '#e9d5ff', '#ffffff']
        };
    }

    // Lock page scroll and interaction behind the mandatory gate
    const siblings = Array.from(document.body.children).filter(
        el => el !== gate && el.tagName !== 'SCRIPT'
    );
    document.body.style.overflow = 'hidden';
    siblings.forEach(el => {
        el.setAttribute('inert', '');
    });

    // Subtle canvas: calm ambient sparkles + click celebration bursts
    const ctx = canvas ? canvas.getContext('2d') : null;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    const ambient = [];
    const bursts = [];

    function resizeCanvas() {
        if (!canvas || !ctx) return;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function initAmbient() {
        ambient.length = 0;
        const colors = getPalette().ambient;
        const count = 44;
        for (let i = 0; i < count; i++) {
            ambient.push({
                x: Math.random() * width,
                y: Math.random() * height,
                r: Math.random() * 2.2 + 0.9,
                vx: (Math.random() - 0.5) * 0.25,
                vy: -Math.random() * 0.35 - 0.1,
                alpha: Math.random() * 0.52 + 0.22,
                phase: Math.random() * Math.PI * 2,
                color: colors[i % colors.length]
            });
        }
    }

    function recolorAmbient() {
        const colors = getPalette().ambient;
        ambient.forEach((p, i) => {
            p.color = colors[i % colors.length];
        });
    }

    function spawnBurst(originX, originY) {
        const colors = getPalette().burst;
        const count = 36;
        for (let i = 0; i < count; i++) {
            const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.28;
            const speed = Math.random() * 5.2 + 2.4;
            bursts.push({
                x: originX,
                y: originY,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 1.2,
                size: Math.random() * 4.2 + 2.2,
                life: 1,
                decay: Math.random() * 0.018 + 0.014,
                color: colors[Math.floor(Math.random() * colors.length)],
                shape: Math.random() > 0.45 ? 'star' : 'circle',
                rot: Math.random() * Math.PI * 2,
                vRot: (Math.random() - 0.5) * 0.16
            });
        }
    }

    function drawFourPointStar(x, y, radius, rot) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rot);
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const r = i % 2 === 0 ? radius : radius * 0.36;
            const a = (i * Math.PI) / 4;
            if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
            else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    function renderParticles() {
        if (!ctx) return;
        ctx.clearRect(0, 0, width, height);

        // Ambient floating sparks
        for (let i = 0; i < ambient.length; i++) {
            const p = ambient[i];
            p.x += p.vx;
            p.y += p.vy;
            p.phase += 0.025;
            if (p.y < -10) {
                p.y = height + 10;
                p.x = Math.random() * width;
            }
            if (p.x < -10) p.x = width + 10;
            if (p.x > width + 10) p.x = -10;

            const a = p.alpha * (0.55 + 0.45 * Math.sin(p.phase));
            ctx.globalAlpha = a;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
        }

        // Click burst particles
        for (let i = bursts.length - 1; i >= 0; i--) {
            const b = bursts[i];
            b.x += b.vx;
            b.y += b.vy;
            b.vy += 0.09;
            b.vx *= 0.985;
            b.rot += b.vRot;
            b.life -= b.decay;

            if (b.life <= 0) {
                bursts.splice(i, 1);
                continue;
            }

            ctx.globalAlpha = Math.max(0, b.life);
            ctx.fillStyle = b.color;
            ctx.shadowColor = b.color;
            ctx.shadowBlur = 10;
            if (b.shape === 'star') {
                drawFourPointStar(b.x, b.y, b.size * 1.35, b.rot);
            } else {
                ctx.beginPath();
                ctx.arc(b.x, b.y, b.size * 0.7, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;

        animId = requestAnimationFrame(renderParticles);
    }

    function handleResize() {
        resizeCanvas();
    }

    if (lightModeQuery && lightModeQuery.addEventListener) {
        lightModeQuery.addEventListener('change', recolorAmbient);
    }

    if (canvas && ctx) {
        resizeCanvas();
        initAmbient();
        window.addEventListener('resize', handleResize);
        animId = requestAnimationFrame(renderParticles);
    }

    // Update avatar speech bubble with pop animation
    function showBubbleMessage(text) {
        if (!bubble || !bubbleText) return;
        bubbleText.textContent = text;
        bubble.classList.remove('is-popping');
        void bubble.offsetWidth;
        bubble.classList.add('is-popping');
    }

    function triggerAvatarAnim(className) {
        if (!avatarFrame) return;
        avatarFrame.classList.remove('is-persuading', 'is-happy');
        void avatarFrame.offsetWidth;
        avatarFrame.classList.add(className);
    }

    // Avatar automatically cycles through persuasive lines until user clicks
    function startPersuading() {
        clearInterval(persuadeTimer);
        persuadeTimer = setInterval(() => {
            if (hasClicked || isClosing) {
                clearInterval(persuadeTimer);
                return;
            }
            persuadeIndex = (persuadeIndex + 1) % PERSUADE_LINES.length;
            showBubbleMessage(PERSUADE_LINES[persuadeIndex]);
            triggerAvatarAnim('is-persuading');
        }, PERSUADE_INTERVAL_MS);
    }

    startPersuading();

    // Subtle 3D tilt on avatar stage following pointer
    if (avatarStage) {
        gate.addEventListener('mousemove', (e) => {
            if (isClosing) return;
            const rect = avatarStage.getBoundingClientRect();
            const relX = (e.clientX - (rect.left + rect.width / 2)) / (window.innerWidth / 2);
            const relY = (e.clientY - (rect.top + rect.height / 2)) / (window.innerHeight / 2);
            avatarStage.style.setProperty('--ax', `${relX * 14}deg`);
            avatarStage.style.setProperty('--ay', `${-relY * 10}deg`);
        });
    }

    // Clicking the avatar itself makes it eagerly persuade you
    if (avatarFrame) {
        avatarFrame.addEventListener('click', (e) => {
            e.stopPropagation();
            if (isClosing) return;
            if (!hasClicked) {
                persuadeIndex = (persuadeIndex + 1) % PERSUADE_LINES.length;
                showBubbleMessage(PERSUADE_LINES[persuadeIndex]);
                triggerAvatarAnim('is-persuading');
                startPersuading();
            } else {
                triggerAvatarAnim('is-happy');
            }
        });
    }

    // Playful nudge reminding the user the click is mandatory
    function nudgeButton() {
        if (hasClicked || isClosing) return;
        btn.classList.remove('is-nudging');
        void btn.offsetWidth;
        btn.classList.add('is-nudging');

        const line = NUDGE_LINES[nudgeIndex % NUDGE_LINES.length];
        nudgeIndex += 1;
        showBubbleMessage(line);
        triggerAvatarAnim('is-persuading');
        startPersuading();
        btn.focus();
    }

    // Subtle magnetic hover effect on the button
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
        const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
        btn.style.setProperty('--mx', `${relX * 7}px`);
        btn.style.setProperty('--my', `${relY * 5}px`);
    });

    btn.addEventListener('mouseleave', () => {
        btn.style.setProperty('--mx', '0px');
        btn.style.setProperty('--my', '0px');
    });

    function createRipple(clientX, clientY) {
        if (!rippleHost) return;
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const ripple = document.createElement('span');
        ripple.className = 'salawat-ripple';
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${(clientX || rect.left + rect.width / 2) - rect.left}px`;
        ripple.style.top = `${(clientY || rect.top + rect.height / 2) - rect.top}px`;
        rippleHost.appendChild(ripple);
        ripple.addEventListener('animationend', () => ripple.remove());
    }

    function pickReply() {
        let idx = Math.floor(Math.random() * REPLIES.length);
        if (REPLIES.length > 1 && idx === lastReplyIndex) {
            idx = (idx + 1) % REPLIES.length;
        }
        lastReplyIndex = idx;
        return REPLIES[idx];
    }

    function resetEnterProgress() {
        if (!enterFill) return;
        enterFill.style.transition = 'none';
        enterFill.style.width = '0%';
        void enterFill.offsetWidth;
        enterFill.style.transition = `width ${AUTO_ENTER_MS}ms linear`;
        enterFill.style.width = '100%';
    }

    function closeGate() {
        if (!hasClicked || isClosing) return;
        isClosing = true;
        clearTimeout(autoEnterTimer);
        clearInterval(persuadeTimer);

        gate.classList.add('salawat-closing');
        siblings.forEach(el => {
            el.removeAttribute('inert');
        });

        if (navbarInfinityBadge) {
            navbarInfinityBadge.classList.remove('logo-ignited');
            void navbarInfinityBadge.offsetWidth;
            navbarInfinityBadge.classList.add('logo-ignited');
        }

        setTimeout(() => {
            if (animId) cancelAnimationFrame(animId);
            window.removeEventListener('resize', handleResize);
            if (lightModeQuery && lightModeQuery.removeEventListener) {
                lightModeQuery.removeEventListener('change', recolorAmbient);
            }
            gate.style.display = 'none';
            document.body.style.overflow = '';
            // Trigger Hero Avatar "Hi" wave greeting right when entering the site!
            if (typeof window.triggerAvatarGreeting === 'function') {
                window.triggerAvatarGreeting();
            }
        }, 660);
    }

    // Handle mandatory Salawat button click
    btn.addEventListener('click', (e) => {
        if (isClosing) return;
        hasClicked = true;
        clearInterval(persuadeTimer);

        const rect = btn.getBoundingClientRect();
        const originX = e.clientX || rect.left + rect.width / 2;
        const originY = e.clientY || rect.top + rect.height / 2;

        createRipple(originX, originY);
        spawnBurst(originX, originY);

        // Also pop a smaller celebration burst from the avatar!
        if (avatarFrame) {
            const aRect = avatarFrame.getBoundingClientRect();
            spawnBurst(aRect.left + aRect.width / 2, aRect.top + aRect.height / 2);
        }

        btn.classList.remove('is-nudging', 'is-pulsing');
        void btn.offsetWidth;
        btn.classList.add('is-pulsing');

        if (card) card.classList.add('is-answered');
        if (bubble) bubble.classList.add('is-answered');
        if (avatarFrame) avatarFrame.classList.add('is-answered');

        triggerAvatarAnim('is-happy');
        showBubbleMessage(pickReply());

        if (enterBox) enterBox.hidden = false;
        resetEnterProgress();
        clearTimeout(autoEnterTimer);
        autoEnterTimer = setTimeout(closeGate, AUTO_ENTER_MS);
    });

    // Optional instant enter button shown only AFTER clicking Salawat
    if (enterNowBtn) {
        enterNowBtn.addEventListener('click', () => {
            closeGate();
        });
    }

    // Clicking outside the button before clicking it cannot dismiss the gate
    gate.addEventListener('click', (e) => {
        if (hasClicked || isClosing) return;
        if (!btn.contains(e.target) && (!avatarFrame || !avatarFrame.contains(e.target))) {
            nudgeButton();
        }
    });

    // Block Escape/Space bypass before clicking the button
    window.addEventListener('keydown', (e) => {
        if (isClosing || gate.style.display === 'none') return;
        if (!hasClicked && (e.key === 'Escape' || (e.key === ' ' && e.target !== btn))) {
            e.preventDefault();
            nudgeButton();
        }
    });

    // Focus the button for immediate accessibility
    btn.focus();
})();

/* ====================================================
   FLOATING ADOBE CREATIVE CLOUD BACKGROUND ICONS
   ==================================================== */
(function initFloatingAdobeIcons() {
    const layer = document.getElementById('adobe-bg-layer');
    if (!layer) return;

    const apps = [
        { code: 'Ps', color: '#0284c7', bgLight: 'rgba(224, 242, 254, 0.72)', bgDark: 'rgba(0, 30, 54, 0.58)', shadow: 'rgba(2, 132, 199, 0.35)' },
        { code: 'Ai', color: '#ea580c', bgLight: 'rgba(255, 237, 213, 0.72)', bgDark: 'rgba(51, 20, 0, 0.58)', shadow: 'rgba(234, 88, 12, 0.35)' },
        { code: 'Ae', color: '#7c3aed', bgLight: 'rgba(237, 233, 254, 0.74)', bgDark: 'rgba(28, 10, 56, 0.6)', shadow: 'rgba(124, 58, 237, 0.38)' },
        { code: 'Pr', color: '#9333ea', bgLight: 'rgba(243, 232, 255, 0.72)', bgDark: 'rgba(32, 0, 51, 0.58)', shadow: 'rgba(147, 51, 234, 0.36)' },
        { code: 'Id', color: '#db2777', bgLight: 'rgba(252, 231, 243, 0.7)', bgDark: 'rgba(56, 8, 30, 0.56)', shadow: 'rgba(219, 39, 119, 0.34)' },
        { code: 'Ch', color: '#2563eb', bgLight: 'rgba(219, 234, 254, 0.72)', bgDark: 'rgba(10, 24, 58, 0.58)', shadow: 'rgba(37, 99, 235, 0.35)' },
        { code: 'Lr', color: '#0ea5e9', bgLight: 'rgba(224, 242, 254, 0.68)', bgDark: 'rgba(4, 30, 48, 0.56)', shadow: 'rgba(14, 165, 233, 0.34)' },
        { code: 'Xd', color: '#c026d3', bgLight: 'rgba(250, 232, 255, 0.7)', bgDark: 'rgba(48, 8, 52, 0.56)', shadow: 'rgba(192, 38, 211, 0.34)' }
    ];

    // Even horizontal spread across desktop & mobile screens
    const count = window.innerWidth < 640 ? 10 : 16;

    for (let i = 0; i < count; i++) {
        const app = apps[i % apps.length];
        const el = document.createElement('span');
        el.className = 'bg-adobe-icon';
        el.textContent = app.code;

        const size = Math.round(42 + Math.random() * 26); // 42px - 68px
        const leftPct = (i / count) * 92 + Math.random() * 6;
        const duration = (22 + Math.random() * 18).toFixed(1);
        const delay = -(Math.random() * parseFloat(duration)).toFixed(1);
        const sway = Math.round(18 + Math.random() * 34) * (Math.random() > 0.5 ? 1 : -1);
        const rot = Math.round(-22 + Math.random() * 44);
        const opacity = (0.16 + Math.random() * 0.14).toFixed(2);
        const staticTop = Math.round(8 + Math.random() * 82);

        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        el.style.fontSize = `${Math.round(size * 0.39)}px`;
        el.style.left = `${leftPct.toFixed(2)}%`;
        el.style.setProperty('--ab-color', app.color);
        el.style.setProperty('--ab-bg-light', app.bgLight);
        el.style.setProperty('--ab-bg-dark', app.bgDark);
        el.style.setProperty('--ab-shadow', app.shadow);
        el.style.setProperty('--ab-dur', `${duration}s`);
        el.style.setProperty('--ab-delay', `${delay}s`);
        el.style.setProperty('--ab-sway', `${sway}px`);
        el.style.setProperty('--ab-rot', `${rot}deg`);
        el.style.setProperty('--ab-opacity', opacity);
        el.style.setProperty('--ab-static-top', `${staticTop}%`);

        layer.appendChild(el);
    }
})();

/* ====================================================
   CREATIVE CAPABILITIES: FILTER PILLS & SPOTLIGHT
   ==================================================== */
(function initCapabilitiesShowcase() {
    const filterBtns = document.querySelectorAll('.cap-filter-btn');
    const cards = document.querySelectorAll('.cap-card');
    if (!cards.length) return;

    filterBtns.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.getAttribute('data-filter');
            filterBtns.forEach(b => b.classList.remove('active'));
            button.classList.add('active');

            cards.forEach(card => {
                const cat = card.getAttribute('data-category');
                const match = filter === 'all' || cat === filter;
                card.classList.toggle('is-hidden', !match);
                if (match) {
                    card.classList.add('active');
                }
            });
        });
    });

    // Radial cursor spotlight tracking on each card
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            card.style.setProperty('--spot-x', `${x}%`);
            card.style.setProperty('--spot-y', `${y}%`);
        });
    });
})();

