$('document').ready(function(){
    
    $('.hamburger').click(function() {
      $('.sidebar-menu, .bg-overlay').addClass('active');
    });

    $('.bg-overlay, .closebtn').click(function() {
      $('.sidebar-menu, .bg-overlay').removeClass('active');
    });



    $('.partners').owlCarousel({
        loop: true,
        margin:60,
        nav: false,
        dots: false,
        autoplay: true,
        navText: [
            '<i class="fa fa-angle-left" aria-hidden="true"></i>',
            '<i class="fa fa-angle-right" aria-hidden="true"></i>'
        ],
        responsive: {
            0: { items: 2 },
            576: { items: 2 },
            768: { items: 3 },
            992: { items: 5 },
            1200: { items: 5 }
        }
    });
    $('.weoffers').owlCarousel({
        loop: true,
        margin:30,
        nav: true,
        dots: false,
        autoplay: true,
        navText: [
            '<i class="fa-solid fa-arrow-left" aria-hidden="true"></i>',
            '<i class="fa-solid fa-arrow-right" aria-hidden="true"></i>'
        ],
        responsive: {
            0: { items: 1 },
            576: { items: 2 },
            768: { items: 2 },
            992: { items: 3 },
            1200: { items: 3 },
            1300: { items: 3 }
        }
    });
    $('.ourpricing').owlCarousel({
        loop: true,
        margin:30,
        nav: false,
        dots: false,
        autoplay: true,
        navText: [
            '<i class="fa-solid fa-arrow-left" aria-hidden="true"></i>',
            '<i class="fa-solid fa-arrow-right" aria-hidden="true"></i>'
        ],
        responsive: {
            0: { items: 1 },
            576: { items: 1 },
            768: { items: 2 },
            992: { items: 2 },
            1200: { items: 3 }
        }
    });
    $('.reviews').owlCarousel({
        loop: true,
        margin:0,
        nav: false,
        dots: true,
        autoplay: true,
        navText: [
            '<i class="fa-solid fa-arrow-left" aria-hidden="true"></i>',
            '<i class="fa-solid fa-arrow-right" aria-hidden="true"></i>'
        ],
        responsive: {
            0: { items: 1 },
            576: { items: 1 },
            768: { items: 1 },
            992: { items: 1 },
            1200: { items: 1 }
        }
    });
    $('.recentblog').owlCarousel({
        loop: true,
        margin:30,
        nav: false,
        dots: true,
        autoplay: true,
        navText: [
            '<i class="fa-solid fa-arrow-left" aria-hidden="true"></i>',
            '<i class="fa-solid fa-arrow-right" aria-hidden="true"></i>'
        ],
        responsive: {
            0: { items: 1 },
            576: { items: 2 },
            768: { items: 2 },
            992: { items: 3 },
            1200: { items: 3 }
        }
    });
    $('.showcase').owlCarousel({
        loop: true,
        margin:30,
        nav: false,
        dots: true,
        autoplay: true,
        navText: [
            '<i class="fa-solid fa-arrow-left" aria-hidden="true"></i>',
            '<i class="fa-solid fa-arrow-right" aria-hidden="true"></i>'
        ],
        responsive: {
            0: { items: 1 },
            576: { items: 1 },
            768: { items: 2 },
            992: { items: 2 },
            1200: { items: 4 }
        }
    });
    $('.csbdyslider').owlCarousel({
        loop: true,
        margin:30,
        nav: false,
        dots: true,
        autoplay: true,
        navText: [
            '<i class="fa-solid fa-arrow-left" aria-hidden="true"></i>',
            '<i class="fa-solid fa-arrow-right" aria-hidden="true"></i>'
        ],
        responsive: {
            0: { items: 1 },
            576: { items: 1 },
            768: { items: 2 },
            992: { items: 3 },
            1200: { items: 3 }
        }
    });
    $('.teambuddies').owlCarousel({
        loop: true,
        margin:30,
        nav: false,
        dots: true,
        autoplay: true,
        navText: [
            '<i class="fa-solid fa-arrow-left" aria-hidden="true"></i>',
            '<i class="fa-solid fa-arrow-right" aria-hidden="true"></i>'
        ],
        responsive: {
            0: { items: 1 },
            576: { items: 2 },
            768: { items: 2 },
            992: { items: 3 },
            1200: { items: 4 }
        }
    });
    $(window).on("scroll", function () {
        if ($(this).scrollTop() > 100) {
            $(".header.stick").addClass("active");
        } else {
            $(".header.stick").removeClass("active");
        }
    });
    $('.toggleServ ul').hide();
    $('.toggleServ').click(function() {
        $(this).find('ul').slideToggle('slow');
        $(this).find('.arw').toggleClass('active');
    });

    
});