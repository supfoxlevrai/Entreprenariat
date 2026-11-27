    let logo = document.querySelector("#logo");
    function decalage(URL) {
        logo.style.transform = "translateX(-250px)";

        setTimeout(function() {
            window.location = URL;
        }, 1000);
    }

    const quill = new Quill('#editor', {
      theme: 'snow'
    });
