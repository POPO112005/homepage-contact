document.addEventListener('DOMContentLoaded', function () {
    var toggle = document.querySelector('.menu-toggle');
    var menu = document.getElementById('nav-menu');
    if (!toggle || !menu) return;

    function setOpen(open) {
        if (open) {
            menu.classList.add('open');
            toggle.setAttribute('aria-expanded', 'true');
        } else {
            menu.classList.remove('open');
            toggle.setAttribute('aria-expanded', 'false');
        }
    }

    toggle.addEventListener('click', function (e) {
        e.stopPropagation();
        var isOpen = menu.classList.contains('open');
        setOpen(!isOpen);
    });

    // Close when clicking a menu link
    menu.addEventListener('click', function (e) {
        var target = e.target;
        if (target && target.tagName === 'A') {
            setOpen(false);
        }
    });

    // Close when clicking outside
    document.addEventListener('click', function (e) {
        var isClickInside = menu.contains(e.target) || toggle.contains(e.target);
        if (!isClickInside) setOpen(false);
    });

    // Close with Escape key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') setOpen(false);
    });
});


