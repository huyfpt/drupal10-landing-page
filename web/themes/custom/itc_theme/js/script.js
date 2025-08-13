(function ($, Drupal, once) {
  'use strict';
  
  Drupal.behaviors.itcTheme = {
    attach: function (context, settings) {
      // Pillars link data-title attribute
      once('pillarsLink', '.field--name-field-pillars-link .link-url', context).forEach(function (element) {
        const title = $(element).closest('.field--name-field-pillars-link').find('.link-title').text();
        const link = $(element).find('a');
        link.attr('data-title', title.trim());
        link.attr('aria-label', title.trim()); // Add for accessibility
      });
      
      // Sticky header scroll effects
      $(once('sticky-header', 'body', context)).each(function() {
        var $header = $('.header');
        
        if ($header.length) {
          $(window).on('scroll.stickyHeader', function() {
            if ($(this).scrollTop() > 50) {
              $header.addClass('scrolled');
            } else {
              $header.removeClass('scrolled');
            }
          });
        }
      });
      
      // Hamburger menu toggle functionality
      $(once('hamburger-toggle', '.navbar-toggler', context)).each(function() {
        var $toggler = $(this);
        var $collapse = $('.navbar-collapse');
        
        $toggler.on('click.hamburgerMenu', function(e) {
          e.preventDefault();
          
          var isExpanded = $toggler.attr('aria-expanded') === 'true';
          
          if (isExpanded) {
            // Close menu
            $collapse.removeClass('show');
            $toggler.attr('aria-expanded', 'false');
          } else {
            // Open menu
            $collapse.addClass('show');
            $toggler.attr('aria-expanded', 'true');
          }
        });
      });
      
      // Auto-close mobile menu when clicking nav links
      $(once('nav-link-close', '.navbar-nav .nav-link', context)).each(function() {
        var $link = $(this);
        
        $link.on('click.navLinkClose', function() {
          if ($(window).width() <= 991.98) {
            var $collapse = $('.navbar-collapse');
            var $toggler = $('.navbar-toggler');
            
            // Close menu with delay for better UX
            setTimeout(function() {
              $collapse.removeClass('show');
              $toggler.attr('aria-expanded', 'false');
            }, 150);
          }
        });
      });
      
      // Close mobile menu when clicking outside
      $(once('outside-click', 'body', context)).each(function() {
        $(document).on('click.outsideMenu', function(e) {
          if ($(window).width() <= 991.98) {
            var $target = $(e.target);
            var $navbar = $('.navbar');
            var $collapse = $('.navbar-collapse');
            var $toggler = $('.navbar-toggler');
            
            // Check if click is outside navbar and menu is open
            if (!$target.closest($navbar).length && $collapse.hasClass('show')) {
              $collapse.removeClass('show');
              $toggler.attr('aria-expanded', 'false');
            }
          }
        });
      });
      
      // Handle window resize - close mobile menu if switching to desktop
      $(once('window-resize', 'body', context)).each(function() {
        $(window).on('resize.mobileMenu', function() {
          if ($(window).width() > 991.98) {
            var $collapse = $('.navbar-collapse');
            var $toggler = $('.navbar-toggler');
            
            $collapse.removeClass('show');
            $toggler.attr('aria-expanded', 'false');
          }
        });
      });
      
      // Language dropdown enhancement
      $(once('lang-dropdown', '.lang-dropdown-select-element', context)).each(function() {
        var $select = $(this);
        
        $select.on('change.langDropdown', function() {
          // Add any custom language switching logic here
          // The form will submit automatically via Drupal's lang_dropdown module
        });
      });
      
      // Smooth scroll for anchor links
      $(once('smooth-scroll', 'a[href^="#"]', context)).each(function() {
        var $link = $(this);
        
        $link.on('click.smoothScroll', function(e) {
          var href = $link.attr('href');
          var $target = $(href);
          
          if ($target.length) {
            e.preventDefault();
            
            $('html, body').animate({
              scrollTop: $target.offset().top - 100 // Account for fixed header
            }, 500);
          }
        });
      });
    },
    
    detach: function(context, settings, trigger) {
      // Clean up event listeners when behavior is detached
      if (trigger === 'unload') {
        $(window).off('scroll.stickyHeader resize.mobileMenu');
        $(document).off('click.outsideMenu');
        $('.navbar-toggler').off('click.hamburgerMenu');
        $('.navbar-nav .nav-link').off('click.navLinkClose');
        $('.lang-dropdown-select-element').off('change.langDropdown');
        $('a[href^="#"]').off('click.smoothScroll');
      }
    }
  };

    // Leadership Slider - Separate behavior
   Drupal.behaviors.leadershipSlider = {
    attach: function(context, settings) {
      $(once('leadership-slider', '.leadership-abu .slick__slider', context)).each(function() {
        var $slider = $(this);
        var $container = $slider.closest('.leadership-abu');
        var currentSlide = 0;
        var totalSlides = 0;
        var isAnimating = false;
        
        // Destroy existing
        if ($slider.hasClass('slick-initialized')) {
          $slider.slick('unslick');
        }
        $container.find('.custom-arrow-prev, .custom-arrow-next').remove();
        
        setTimeout(function() {
          // Initialize slick with minimal settings
          $slider.slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            infinite: true,
            arrows: false,
            dots: false,
            autoplay: false,
            fade: false,
            speed: 600, // Match CSS transition duration
            cssEase: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)', // Match CSS easing
            adaptiveHeight: false,
            centerMode: false,
            variableWidth: false,
            focusOnSelect: false,
            waitForAnimate: true,
            swipe: true,
            touchMove: true
          });
          
          // Get total slides after initialization
          totalSlides = $slider.slick('getSlick').slideCount;
          
          // Custom slide transition function
          function customSlideTransition(direction) {
            if (isAnimating) return;
            isAnimating = true;
            
            var $currentSlide = $slider.find('.slick-slide.slick-current');
            var nextSlideIndex;
            
            if (direction === 'next') {
              nextSlideIndex = (currentSlide + 1) % totalSlides;
              // Add exit animation to current slide
              $currentSlide.removeClass('slide-enter-left slide-enter-right').addClass('slide-exit-left');
            } else {
              nextSlideIndex = (currentSlide - 1 + totalSlides) % totalSlides;
              // Add exit animation to current slide
              $currentSlide.removeClass('slide-enter-left slide-enter-right').addClass('slide-exit-right');
            }
            
            // Wait for exit animation, then change slide
            setTimeout(function() {
              // Use slick's native method to change slide
              if (direction === 'next') {
                $slider.slick('slickNext');
              } else {
                $slider.slick('slickPrev');
              }
              
              currentSlide = nextSlideIndex;
              
              // Add enter animation to new current slide
              setTimeout(function() {
                var $newCurrentSlide = $slider.find('.slick-slide.slick-current');
                if (direction === 'next') {
                  $newCurrentSlide.removeClass('slide-exit-left slide-exit-right').addClass('slide-enter-right');
                } else {
                  $newCurrentSlide.removeClass('slide-exit-left slide-exit-right').addClass('slide-enter-left');
                }
                
                // Clean up animation classes after animation completes
                setTimeout(function() {
                  $slider.find('.slick-slide').removeClass('slide-enter-left slide-enter-right slide-exit-left slide-exit-right');
                  isAnimating = false;
                }, 600); // Match animation duration
                
              }, 50);
            }, 300); // Half of the transition duration
          }
          
          // Create custom arrows
          setTimeout(function() {
            if (!$container.find('.custom-arrow-prev').length) {
              var $prevArrow = $('<button class="custom-arrow-prev" aria-label="Previous" type="button"><span>‹</span></button>');
              var $nextArrow = $('<button class="custom-arrow-next" aria-label="Next" type="button"><span>›</span></button>');
              
              $container.append($prevArrow).append($nextArrow);
              
              // Custom arrow click handlers
              $prevArrow.off('click.customPrev').on('click.customPrev', function(e) {
                e.preventDefault();
                e.stopPropagation();
                if (!isAnimating) {
                  customSlideTransition('prev');
                }
              });
              
              $nextArrow.off('click.customNext').on('click.customNext', function(e) {
                e.preventDefault();
                e.stopPropagation();
                if (!isAnimating) {
                  customSlideTransition('next');
                }
              });
            }
          }, 200);
          
          // Handle slick's built-in events
          $slider.on('beforeChange', function(event, slick, currentSlideIndex, nextSlideIndex) {
            // Prevent multiple rapid clicks
            if (isAnimating) {
              return false;
            }
          });
          
          $slider.on('afterChange', function(event, slick, currentSlideIndex) {
            currentSlide = currentSlideIndex;
            // Ensure proper cleanup
            setTimeout(function() {
              $slider.find('.slick-slide').removeClass('slide-enter-left slide-enter-right slide-exit-left slide-exit-right');
            }, 100);
          });
          
          // Touch/swipe handling with custom animations
          $slider.on('swipe', function(event, slick, direction) {
            if (!isAnimating) {
              if (direction === 'left') {
                customSlideTransition('next');
              } else if (direction === 'right') {
                customSlideTransition('prev');
              }
            }
          });
          
          // Initial setup
          setTimeout(function() {
            currentSlide = $slider.slick('slickCurrentSlide');
            // Ensure first slide is properly positioned
            $slider.find('.slick-slide').removeClass('slide-enter-left slide-enter-right slide-exit-left slide-exit-right');
          }, 100);
          
        }, 100);
      });
    },
    
    detach: function(context, settings, trigger) {
      if (trigger === 'unload') {
        $('.leadership-abu .slick__slider').each(function() {
          if ($(this).hasClass('slick-initialized')) {
            $(this).slick('unslick');
          }
        });
        $('.custom-arrow-prev, .custom-arrow-next').remove();
      }
    }
  };


})(jQuery, Drupal, once);