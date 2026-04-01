// LOGIN
function login(){
    let u = document.getElementById("user").value;
    let p = document.getElementById("pass").value;

    if(u === "" || p === ""){
        alert("Please fill all fields!");
    } else {
        window.location.href = "home.html";
    }
}

// BOOKING VALIDATION
function validateForm(){
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let gender = document.querySelector('input[name="g"]:checked');

    if(name === "" || email === ""){
        alert("Please fill all fields!");
        return false;
    }

    if(!gender){
        alert("Please select gender!");
        return false;
    }

    alert("Booking Successful! 🎉");
    return true;
}

document.addEventListener("DOMContentLoaded", function () {

    let slider = document.getElementById("days");
    let output = document.getElementById("dayValue");

    if(slider && output){
        output.innerHTML = slider.value;

        slider.oninput = function () {
            output.innerHTML = this.value;
        }
    }

});

// TOOLTIP (kalau guna nanti)
document.addEventListener("DOMContentLoaded", function () {
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
    tooltipTriggerList.map(function (el) {
        return new bootstrap.Tooltip(el)
    });
});