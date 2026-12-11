$(document).ready(function () {
    $.getJSON("https://dog.ceo/api/breeds/image/random", function (json) {
        let img = document.getElementById("dog");
        img.src = json.message;
    });

    Mousetrap.bind('c', function () {
        window.location.href = "cats.html";
    });
    Mousetrap.bind('d', function () {
        window.location.href = "dogs.html";
    });
});