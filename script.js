$(document).ready(function() {
    
    $("h1").css("color", "red");
    
    $("#btn1").click(function() {
        $("h1").css("color", "blue");
        alert("готово!");
    });
    
    $("p").click(function() {
        $(this).hide();
    });
    
    $("#btn2").click(function() {
        var text = $("#input1").val();
        $("#div1").html(text);
    });
    
    $("#btn3").click(function() {
        for (var i = 0; i < 5; i++) {
            $("body").append("<div>элемент " + i + "</div>");
        }
    });
    
    $("#btn4").click(function() {
        $("body").css("background", "lightblue");
    });
    
    setInterval(function() {
        $("#time").html(new Date().toLocaleTimeString());
    }, 1000);
    
    $("#btn5").click(function() {
        var colors = ["red", "green", "blue"];
        var random = Math.floor(Math.random() * 3);
        $("body").css("background", colors[random]);
    });
    
    $("#form1").submit(function(e) {
        e.preventDefault();
        var name = $("#name").val();
        if (name == "") {
            alert("введите имя");
        } else {
            alert("ассаламу алейкум  " + name);
        }
    });
    
    var count = 0;
    $("#counter").click(function() {
        count++;
        $(this).html("кликов: " + count);
    });
});