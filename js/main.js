console.log("Сайт кафедри завантажено успішно!");
$(function () {
    // 2. Бургер-меню: перший клік відкриває, повторний закриває
    $('.menu-toggle').on('click', function () {
        $('.main-menu').toggleClass('show');
        $(this).attr('aria-expanded', $('.main-menu').hasClass('show'));
    });

    // 3. Перемикач мови UA / EN
    $('.lang-wrapper a').on('click', function (event) {
        event.preventDefault();
        $('.lang-wrapper a').removeClass('is-active');
        $(this).addClass('is-active');
    });

    // 4. Slick slider
    const $slickElement = $('#news .carousel');

    $slickElement.not('.slick-initialized').slick({
        slidesToShow: 4,
        slidesToScroll: 1,
        infinite: true,
        speed: 300,
        dots: false,
        arrows: true,
        autoplay: false,
        autoplaySpeed: 3000,
        centerMode: true,
        centerPadding: '0',
        variableWidth: false,
        fade: false,
        cssEase: 'ease-in-out',
        prevArrow: "<button type='button' class='slick-prev pull-left' aria-label='Previous arrow'><i class='fa fa-angle-left'></i></button>",
        nextArrow: "<button type='button' class='slick-next pull-right' aria-label='Next arrow'><i class='fa fa-angle-right'></i></button>",
        responsive: [
            { breakpoint: 1200, settings: { slidesToShow: 4 } },
            { breakpoint: 992, settings: { slidesToShow: 2 } },
            { breakpoint: 576, settings: { slidesToShow: 1 } }
        ]
    });
});
