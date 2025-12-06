$(document).ready(function () {

    // ==================== Navbar Scroll Effect ====================
    $(window).scroll(function () {
        if ($(this).scrollTop() > 50) {
            $('.navbar').addClass('scrolled');
        } else {
            $('.navbar').removeClass('scrolled');
        }
    });

    // ==================== Smooth Scroll for Anchor Links ====================
    $('a[href^="#"]').on('click', function (event) {
        var target = $(this.getAttribute('href'));
        if (target.length) {
            event.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 80
            }, 1000);
        }
    });

    // ==================== Active Nav Link on Scroll ====================
    $(window).on('scroll', function () {
        var scrollPos = $(document).scrollTop();
        $('.nav-link').each(function () {
            var currLink = $(this);
            var refElement = $(currLink.attr('href'));
            if (refElement.length && refElement.position().top <= scrollPos && refElement.position().top + refElement.height() > scrollPos) {
                $('.nav-link').removeClass('active');
                currLink.addClass('active');
            }
        });
    });

    // ==================== Scroll Indicator Click ====================
    $('.scroll-indicator').on('click', function () {
        $('html, body').animate({
            scrollTop: $(window).height()
        }, 500);
    });

    // ==================== Mobile Menu Close on Link Click ====================
    $('.navbar-nav .nav-link, .dropdown-item').on('click', function () {
        if ($(window).width() < 992) {
            $('.navbar-collapse').collapse('hide');
        }
    });

    // ==================== Video Background Optimization ====================
    var video = $('#heroVideo')[0];

    // Pause video on mobile to save bandwidth
    if ($(window).width() < 768) {
        video.pause();
    }

    // Play/Pause video based on visibility
    $(window).on('scroll', function () {
        var heroSection = $('.hero-section');
        var scrollPos = $(window).scrollTop();
        var windowHeight = $(window).height();

        if (scrollPos > windowHeight) {
            video.pause();
        } else {
            if ($(window).width() >= 768) {
                video.play();
            }
        }
    });

    // ==================== Dropdown Hover Effect (Desktop Only) ====================
    // ==================== Dropdown Hover Effect (Desktop Only) ====================
    function handleDropdownHover() {
        if ($(window).width() > 991) {
            $('.dropdown').off('mouseenter mouseleave').hover(
                function () {
                    $(this).find('.dropdown-menu').stop(true, true).fadeIn(200);
                    $(this).addClass('show');
                    $(this).find('.dropdown-toggle').attr('aria-expanded', 'true');
                },
                function () {
                    $(this).find('.dropdown-menu').stop(true, true).fadeOut(200);
                    $(this).removeClass('show');
                    $(this).find('.dropdown-toggle').attr('aria-expanded', 'false');
                }
            );
        } else {
            // On mobile, remove hover events so it works on click only
            $('.dropdown').off('mouseenter mouseleave');
        }
    }

    // Initialize and handle resize
    handleDropdownHover();
    $(window).resize(handleDropdownHover);

    // ==================== Logo Click Animation ====================
    $('#logo').on('click', function () {
        $('html, body').animate({
            scrollTop: 0
        }, 800);
    });

    // ==================== Preloader (Optional) ====================
    $(window).on('load', function () {
        $('.preloader').fadeOut('slow');
    });

    // ==================== Initialize Tooltips ====================
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // ==================== Console Welcome Message ====================
    console.log('%c Welcome to Reverie! ', 'background: linear-gradient(135deg, #4a1942 0%, #6b2463 100%); color: white; font-size: 20px; padding: 10px;');
    console.log('%c You Just Imagine, We Do It For You ', 'color: #6b2463; font-size: 16px; font-weight: bold;');

});

// ==================== Window Resize Handler ====================
$(window).on('resize', function () {
    var video = $('#heroVideo')[0];

    // Pause video on mobile devices
    if ($(window).width() < 768) {
        video.pause();
    } else {
        video.play();
    }
});



  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);
