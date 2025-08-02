$(document).ready(function () {
  $(".caftrusted").owlCarousel({
    items: 4,
    loop: true,
    margin: 30,
    autoplay: true,
    autoplayTimeout: 3000,
    dots: true,
    nav: false,
    responsive: {
      0: {
        items: 1
      },
      576: {
        items: 2
      },
      768: {
        items: 3
      },
      1024: {
        items: 4
      }
    }
  });




  //  Initialize Testimonial Carousel
  function initTestimonialCarousel() {
    $(".testimonial-carousel").addClass("owl-carousel owl-theme").owlCarousel({
      items: 3,
      loop: true,
      margin: 30,
      nav: true,
      dots: false,
      autoplay: false,
      responsive: {
        0: {
          items: 1
        },
        768: {
          items: 2
        },
        1024: {
          items: 3
        }
      }
    });
  }

  //  Destroy Testimonial Carousel
  function destroyTestimonialCarousel() {
    const $carousel = $(".testimonial-carousel");
    if ($carousel.hasClass("owl-loaded")) {
      $carousel.trigger('destroy.owl.carousel').removeClass("owl-carousel owl-theme owl-loaded");
      $carousel.find('.owl-stage-outer, .owl-stage, .owl-item, .owl-nav, .owl-dots').remove();
    }
  }

  // Smart Carousel Switcher
  function handleTestimonialCarousel() {
    if ($(window).width() < 768) {
      destroyTestimonialCarousel(); // disable on mobile
    } else {
      if (!$(".testimonial-carousel").hasClass("owl-loaded")) {
        initTestimonialCarousel(); // enable on desktop
      }
    }
  }

  // Initial and Resize Setup
  handleTestimonialCarousel();
  $(window).on("resize", function () {
    handleTestimonialCarousel();
  });
});
