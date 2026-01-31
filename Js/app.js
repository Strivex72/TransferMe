 $(document).ready(function(){
            AOS.init({ duration: 1000, once: true });
            $(window).scroll(function() {
                if ($(this).scrollTop() > 80) $('.navbar').addClass('scrolled');
                else $('.navbar').removeClass('scrolled');
            });
        });