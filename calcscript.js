// Select input box
let inputBox = document.getElementById("inputBox");

// Select all buttons
let buttons = document.querySelectorAll("button");

// Store calculator data
let data = "";

// Apply loop on all buttons
buttons.forEach(function(button){

    // Add click event
    button.addEventListener("click", function(){

        // Get button value
        let value = button.innerText;

        // If "=" button clicked
        if(value == "="){

            data = eval(data);

            inputBox.value = data;
        }

        // If AC button clicked
        else if(value == "AC"){

            data = "";

            inputBox.value = data;
        }

        // If DEL button clicked
        else if(value == "DEL"){

            data = data.slice(0,data.length - 1);

            inputBox.value = data;
        }

        // Otherwise add values
        else{

            data = data + value;

            inputBox.value = data;
        }

    });

});