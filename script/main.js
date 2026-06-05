$(function(){
  //nav
  $('nav>ul>li').mouseenter(function(){
    $(this).children('.sub').stop().fadeIn();
  }).mouseleave(function(){
    $('.sub').stop().fadeOut();
  })

  //slide
  let num = 0;
  $('.slide ul li').eq(num).fadeIn();
  function slide (){
    if(num < 2){
      num = num + 1 ;
    }else{
      num = 0;
    }

    $('.slide ul li').fadeOut();
    $('.slide ul li').eq(num).fadeIn();
  }
  setInterval(slide,3000)

  //popup
  $('.pop').click(function(e){
    e.preventDefault()
    $('#popup').show();
  })
  $('.btn').click(function(){
    $('#popup').hide();
  })
})