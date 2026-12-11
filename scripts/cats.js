$(document).ready(function () {
    Mousetrap.bind("enter", function () {
        let tag = $("#tag").val();
        let image = document.getElementById("cat");

        fetch(`https://cataas.com/cat/${tag}`)
            .then(response => response.blob())
            .then(blob => {
                image.src = URL.createObjectURL(blob);
            })
            .catch(error => console.error("Error fetching image:", error));
    });

    $("#submit").click(function () {
        let tag = $("#tag").val();
        let image = document.getElementById("cat");

        fetch(`https://cataas.com/cat/${tag}`)
            .then(response => response.blob())
            .then(blob => {
                image.src = URL.createObjectURL(blob);
            })
            .catch(error => console.error("Error fetching image:", error));
    });
});