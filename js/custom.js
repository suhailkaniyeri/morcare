
$(document).on('ready', function() {

  $(".customer").slick({
	dots: true,
	infinite: true,
	slidesToShow: 1,
	slidesToScroll: 1
  });

  $(".business").slick({
	
	dots: true,
	infinite: true,
	slidesToShow: 3,
	slidesToScroll: 3,
	responsive: [
{
breakpoint: 1200,
settings: {
slidesToShow: 2,
slidesToScroll: 1,
},
},
{
breakpoint: 1008,
settings: {
slidesToShow: 1,
slidesToScroll: 1,
}
}


]

  });
 
});


