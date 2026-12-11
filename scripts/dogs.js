$(document).ready(function () {
    Mousetrap.bind("enter", function () {
        let breed = $("#breed").val();
        if (breed != "random") {
            $.getJSON(`https://dog.ceo/api/breed/${breed}/images/random`, function (json) {
                let img = document.getElementById("dog");
                img.src = json.message;
            });
        } else {
            $.getJSON("https://dog.ceo/api/breeds/image/random", function (json) {
                let img = document.getElementById("dog");
                img.src = json.message;
            });
        }
    });

    $.getJSON("https://dog.ceo/api/breeds/image/random", function (json) {
        let img = document.getElementById("dog");
        img.src = json.message;
    });

    $("#submit").click(function () {
        let breed = $("#breed").val();
        if (breed != "random") {
            $.getJSON(`https://dog.ceo/api/breed/${breed}/images/random`, function (json) {
                let img = document.getElementById("dog");
                img.src = json.message;
            });
        } else {
            $.getJSON("https://dog.ceo/api/breeds/image/random", function (json) {
                let img = document.getElementById("dog");
                img.src = json.message;
            });
        }
    });
});