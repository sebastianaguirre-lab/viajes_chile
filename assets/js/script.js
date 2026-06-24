$(document).ready(function () {
    // Tooltip Bootstrap
    var tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
    for (var i = 0; i < tooltipTriggerList.length; i++) {
        new bootstrap.Tooltip(tooltipTriggerList[i]);
    }

    // Smooth scroll menu
    $(".navbar a[href^='#']").click(function (event) {
        event.preventDefault();

        var destino = $(this).attr("href");
        $("html, body").animate({
            scrollTop: $(destino).offset().top - 70
        }, 600);
    });

    // Cambia navbar al hacer scroll
    $(window).scroll(function () {
        if ($(this).scrollTop() > 80) {
            $("#navbar").addClass("scrolled");
        } else {
            $("#navbar").removeClass("scrolled");
        }
    });

    // Alert formulario
    $("#formularioContacto").submit(function (event) {
        event.preventDefault();
        alert("Mensaje enviado correctamente.");
        this.reset();
    });
});
