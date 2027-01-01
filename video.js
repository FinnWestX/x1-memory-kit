(function () {
    'use strict';

    function laden(link) {
        var rahmen = document.createElement('iframe');
        rahmen.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(link.getAttribute('data-yt')) + '?autoplay=1';
        rahmen.title = link.getAttribute('data-title');
        rahmen.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        rahmen.referrerPolicy = 'strict-origin-when-cross-origin';
        rahmen.allowFullscreen = true;
        link.parentNode.replaceChild(rahmen, link);
        rahmen.focus();
    }

    document.querySelectorAll('a.yt-load').forEach(function (link) {
        link.setAttribute('role', 'button');
        link.addEventListener('click', function (e) {
            if (e.ctrlKey || e.metaKey || e.shiftKey) { return; }
            e.preventDefault();
            laden(link);
        });
        link.addEventListener('keydown', function (e) {
            if (e.key === ' ' || e.key === 'Spacebar') {
                e.preventDefault();
                laden(link);
            }
        });
    });
})();
