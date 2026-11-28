$(document).ready(function() {
    $("#compte_info").click(function() {
        $(".click").css("opacity", "0");
        setTimeout(function() {
            $(".click").css("display", "none");
        }, 400);

        $(".overlay").css("display", "block");
        $("#details-compte").css("display", "block");

        setTimeout(function() {
            $(".overlay").css("opacity", "1");
            $("#details-compte").css("opacity", "1");
        }, 50);
    });

    $("#fonctionnalite_info").click(function() {
        $(".click").css("opacity", "0");
        setTimeout(function() {
            $(".click").css("display", "none");
        }, 400);

        $(".overlay").css("display", "block");
        $("#details-fonctionnalite").css("display", "block");

        setTimeout(function() {
            $(".overlay").css("opacity", "1");
            $("#details-fonctionnalite").css("opacity", "1");
        }, 50);
    });

    $("#securite_info").click(function() {
        $(".click").css("opacity", "0");
        setTimeout(function() {
            $(".click").css("display", "none");
        }, 400);

        $(".overlay").css("display", "block");
        $("#details-securite").css("display", "block");

        setTimeout(function() {
            $(".overlay").css("opacity", "1");
            $("#details-securite").css("opacity", "1");
        }, 50);
    });

    $("#premium_info").click(function() {
        $(".click").css("opacity", "0");
        setTimeout(function() {
            $(".click").css("display", "none");
        }, 400);

        $(".overlay").css("display", "block");
        $("#details-premium").css("display", "block");

        setTimeout(function() {
            $(".overlay").css("opacity", "1");
            $("#details-premium").css("opacity", "1");
        }, 50);
    });

    $("#synchro_info").click(function() {
        $(".click").css("opacity", "0");
        setTimeout(function() {
            $(".click").css("display", "none");
        }, 400);

        $(".overlay").css("display", "block");
        $("#details-synchro").css("display", "block");

        setTimeout(function() {
            $(".overlay").css("opacity", "1");
            $("#details-synchro").css("opacity", "1");
        }, 50);
    });

    $("#assistance_info").click(function() {
        $(".click").css("opacity", "0");
        setTimeout(function() {
            $(".click").css("display", "none");
        }, 400);

        $(".overlay").css("display", "block");
        $("#details-assistance").css("display", "block");

        setTimeout(function() {
            $(".overlay").css("opacity", "1");
            $("#details-assistance").css("opacity", "1");
        }, 50);
    });

    $(".boutonfermer").click(function() {
        $(".details").css("opacity", "0");
        $(".overlay").css("opacity", "0");
        setTimeout(function() {
            $(".details").css("display", "none");
            $(".overlay").css("display", "none");
            $(".click").css("display", "");

            setTimeout(function() {
                $(".click").css("opacity", "1");
            }, 10);
        }, 250);
    });

});