
//スティッキーヘッダー
$(function(){
  var $win = $(window),
      $hero = $('.hero'),
      $header = $('.header'),
      fvHeight = $hero.outerHeight();
      fixedClass = 'fixed';

    $win.on('load scroll',function(){
      var value = $(this).scrollTop();
      if($win.width() > 768){
        if( value > fvHeight) {
          $header.addClass(fixedClass);
        }else{
          $header.removeClass(fixedClass);
        }
      }
    });
});

//スライダー
$(".hero").slick({
  autoplay: true,
  autoplaySpeed: 2000,
  speed: 1000,
  fade: true,
  cssEase: 'linear',
  arrows:false
});

// ハンバーガーメニュー
$('.hamburger').on('click',function(){
  $('.header-nav').fadeToggle(300);
  $(this).toggleClass('cross');
  $('body').toggleClass('noscroll');
});