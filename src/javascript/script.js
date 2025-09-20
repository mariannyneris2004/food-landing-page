$(document).ready(function(){
    $('#mobile_btn').on('click', function() {
        
        let icon = $(this).find("i");

        if (icon.hasClass("fa-bars")) {
            icon.removeClass("fa-bars").addClass("fa-xmark");
        } else {
            icon.removeClass("fa-xmark").addClass("fa-bars");
        }

        $("#mobile_menu").toggleClass("active");
    });
});