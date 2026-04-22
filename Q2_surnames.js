// current position mode
var currentPosition = "seq";

// Run  fully loaded
window.onload = function () 
{
    //buttons
    document.getElementById("blend-btn").addEventListener("click", blendNow);
    document.getElementById("apply-btn").addEventListener("click", applyStyle);

    //Spacing
    document.getElementById("spacing-slider").addEventListener("input", function () 
    {
        var spacing = parseInt(this.value);
        document.getElementById("spacing-value").textContent = spacing + "px";
        var output = document.getElementById("output");
        var spans = output.querySelectorAll("span");

        //sequential,reverse,random positions
        if (currentPosition === "seq" || currentPosition === "rev") 
        {
            for (var i = 0; i < spans.length; i++) 
                {
                    //position
                    var newLeft = (i + 1) * (15 + spacing);
                    spans[i].style.left = newLeft + "px";
                }
        }
    });

    // Letter size
    document.getElementById("size-slider").addEventListener("input", function () 
    {
        var size = parseInt(this.value);
        document.getElementById("size-value").textContent = size + "px";

        var output = document.getElementById("output");
        var spans = output.querySelectorAll("span");
        for (var i = 0; i < spans.length; i++) 
        {
            spans[i].style.fontSize = size + "px";
        }
    });
};

// BLEND btn
function blendNow() 
{
    var surname = document.getElementById("surname").value;
    var font = document.getElementById("font").value;
    var output = document.getElementById("output");
    var colorSelect = document.getElementById("color-select").value;
    var colorPicker = document.getElementById("color-picker").value;
    var fontSize = document.getElementById("font-size-input").value;
    var spacing = parseInt(document.getElementById("spacing-slider").value);

    //size
    if (fontSize === "" || isNaN(fontSize)) 
    {
        fontSize = 16;
    }

    // Clear  content 
    output.innerHTML = "";

    // if surname empty
    if (surname === "") 
    {
        return;
    }

    // Color picker overrides dropdown if it has been changed from black
    var chosenColor = (colorPicker !== "#000000") ? colorPicker : colorSelect.toLowerCase();

    // Get selected position radio button
    currentPosition = getSelectedPosition();

    // Split surname into individual characters
    var letters = surname.split("");

    // For Reverse: reverse the array of letters
    if (currentPosition === "rev") {
        letters = letters.reverse();
    }

    // Create a <span> for each letter and place it in the output div
    for (var i = 0; i < letters.length; i++) {
        var span = document.createElement("span");
        span.textContent = letters[i];

        span.style.position = "absolute";
        span.style.fontFamily = font;
        span.style.fontSize = fontSize + "px";
        span.style.color = chosenColor;

        if (currentPosition === "seq" || currentPosition === "rev") {
            // Sequential and Reverse: intervals start at (15,15)
            // spacing slider value is added to widen the gap between letters
            var coord = (i + 1) * (15 + spacing);
            span.style.left = coord + "px";
            span.style.top = coord + "px";
        } else {
            // Random: x between 0-300px, y between 0-100px
            var x = Math.floor(Math.random() * 300);
            var y = Math.floor(Math.random() * 100);
            span.style.left = x + "px";
            span.style.top = y + "px";
        }

        output.appendChild(span);
    }
}

//APPLY STYLE
function applyStyle() 
{
    var colorSelect = document.getElementById("color-select").value;
    var fontSize = document.getElementById("font-size-input").value;
    var colorPicker = document.getElementById("color-picker").value;
    var output = document.getElementById("output");

    if (fontSize === "" || isNaN(fontSize)) 
    {
        fontSize = 16;
    }

    var chosenColor = (colorPicker !== "#000000") ? colorPicker : colorSelect.toLowerCase();
    var spans = output.querySelectorAll("span");

    for (var i = 0; i < spans.length; i++) 
    {
        spans[i].style.color = chosenColor;
        spans[i].style.fontSize = fontSize + "px";
    }
}

//Radio btn
function getSelectedPosition() 
{
    var radios = document.querySelectorAll('input[name="pos"]');
    for (var i = 0; i < radios.length; i++) 
    {
        if (radios[i].checked) 
        {
            return radios[i].value;
        }
    }
    return "seq"; 
}
