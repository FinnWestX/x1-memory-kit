document.querySelectorAll('.faq-question').forEach(function(button) {
    button.addEventListener('click', function() {
        var item = this.parentElement;
        var isActive = item.classList.contains('active');

        document.querySelectorAll('.faq-item').forEach(function(i) {
            i.classList.remove('active');
        });

        if (!isActive) {
            item.classList.add('active');
        }
    });
});

document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

var nav = document.querySelector('.nav');
window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
        nav.style.background = 'rgba(10, 10, 15, 0.22)';
        nav.style.borderBottomColor = 'rgba(14, 165, 233, 0.2)';
    } else {
        nav.style.background = 'rgba(10, 10, 15, 0.85)';
        nav.style.borderBottomColor = '';
    }
});

function setLang(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll('.lang-toggle button').forEach(function(b) {
        b.classList.remove('active');
    });
    if (lang === 'de') {
        document.querySelectorAll('.lang-toggle button')[1].classList.add('active');
    } else {
        document.querySelectorAll('.lang-toggle button')[0].classList.add('active');
    }
    localStorage.setItem('fwx-lang', lang);
}

(function() {
    var urlLang = new URLSearchParams(location.search).get('lang');
    var savedLang = localStorage.getItem('fwx-lang');
    var browserLang = (navigator.language || navigator.userLanguage || '').toLowerCase();
    var useGerman = false;

    if (urlLang === 'de') {
        useGerman = true;
    } else if (urlLang === 'en') {
        useGerman = false;
    } else if (savedLang === 'de') {
        useGerman = true;
    } else if (!savedLang && browserLang.indexOf('de') === 0) {

        useGerman = true;
    }

    if (useGerman) {
        document.documentElement.lang = 'de';
        var btns = document.querySelectorAll('.lang-toggle button');
        if (btns.length >= 2) {
            btns[0].classList.remove('active');
            btns[1].classList.add('active');
        }
    }
})();
