//Guess the number game

//Select the required html elements
let userGuess = document.querySelector("#number");
let result = document.querySelector("#result");
let guess = document.querySelector("#guess");
let random = document.querySelector("#random");


//create a random number upto 10
let randomNumber = Math.ceil(Math.random() * 10);


// create a function for guess number
function guessNum(){ 
    // console.log(randomNumber);
    // console.log(userGuess.value);
    guessNumber =parseInt( userGuess.value);
  
    if(guessNumber === "" ){
        alert("Please enter valid value");
    } 

else if(guessNumber < 1 || guessNumber > 10){
    alert("Please enter value from range of 1 to 10");
}
    // condition for value less or greater than the guessed number 
     else if(guessNumber  == randomNumber -1 || guessNumber == randomNumber +1  ){
        // console.log("You WON")
        guess.innerHTML = `User Guess: ${guessNumber}`;
        random.innerHTML = `Random Number: ${randomNumber}`;
        result.innerHTML = "Too Close";
        result.style.color = "purple";
        result.style.fontWeight = "800";


        // condition for equal numbers
} else if( guessNumber == randomNumber) {
    // console.log("TRY AGAIN");
    result.innerHTML = "User Won";
    result.style.color = "green";
    result.style.fontWeight = "800";
    guess.innerHTML = `User Guess: ${guessNumber}`;
    random.innerHTML = `Random Number: ${randomNumber}`;


    // condition for not equal numbers
} else{
    result.innerHTML = "User Failed";
    result.style.color = "red"
    result.style.fontWeight = "800";
    guess.innerHTML = `User Guess: ${guessNumber}`;
    random.innerHTML = `Random Number: ${randomNumber}`;
};
userGuess.value = "";

};