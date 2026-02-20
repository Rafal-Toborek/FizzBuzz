// TODO: Define constants for the form and the result display area
const input = document.getElementById('input');
const result = document.getElementById('result');
const button = document.getElementById('Btn');
let num = input.value;

// TODO: Add the first line of the event listener to handle form submission
button.addEventListener('click', function(event) { 
    event.preventDefault();
    num = parseInt(input.value);
    if (num % 3 === 0 && num % 5 === 0) {
        result.textContent = "FizzBuzz";
}
    else if (num % 3 === 0) {
        result.textContent = "Fizz";
    }
    else if (num % 5 === 0) {
        result.textContent = "Buzz";
    }
    else {
        result.textContent = num;
    }
});
    // Prevent the form from refreshing the page

// TODO: Get the number from the form input

// TODO: Write FizzBuzz logic here
// If divisible by both 3 and 5, set the output to "FizzBuzz"
// If divisible by 3, set the output to "Fizz"
// If divisible by 5, set the output to "Buzz"
// Otherwise, set the output to the number itself

// Display the result on the page
result.textContent = output;
