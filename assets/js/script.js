$(document).ready(function () {
    // Tooltip Bootstrap
    var tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
    for (var i = 0; i < tooltipTriggerList.length; i++) {
        new bootstrap.Tooltip(tooltipTriggerList[i]);
    }


});
