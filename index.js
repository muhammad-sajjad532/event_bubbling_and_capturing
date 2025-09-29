document.querySelector("#grandparent").addEventListener("click", function() {
    console.log("Grandparent Clicked - Bubbling");
}, false); // false for bubbling phase

document.querySelector("#parent").addEventListener("click", function() {
    console.log("Parent Clicked - Bubbling");
}, false);

document.querySelector("#child").addEventListener("click", function() {
    console.log("Child Clicked - Bubbling");
}, false);

//by defualt it is false which means bubbling phase

//capturing phase
document.querySelector("#grandparent").addEventListener("click", function() {
    console.log("Grandparent Clicked - Capturing");
}, true); // true for capturing phase

document.querySelector("#parent").addEventListener("click", function() {
    console.log("Parent Clicked - Capturing");
}, true);

document.querySelector("#child").addEventListener("click", function() {
    console.log("Child Clicked - Capturing");
}, true);

//for bubbling phase we can use stopPropagation method to stop event propagation
document.querySelector("#child").addEventListener("click", function(event) {
    console.log("Child Clicked - Bubbling with stopPropagation");
    event.stopPropagation(); // Stops the event from propagating further
}, false);