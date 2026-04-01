const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let passwordButton = document.getElementById("password-button")


function getRandomCharacter() {
    let randomCharIndex = Math.floor (Math.random() * characters.length);
    return characters [randomCharIndex];
}

function getRandomPassword(length) {
    let randomPassword = "";
    for (let i = 0; i < length; i++) {
        randomPassword += getRandomCharacter ();
}
return randomPassword;
}

if (passwordButton) {
    passwordButton.addEventListener("click", function() {
    const passwordLength = 15;
    const generatePassword = getRandomPassword(passwordLength);
    console.log ("Here is a random password:", generatePassword);
    
    document.getElementById("password-output").textContent = generatePassword;
});
}


// passwordButton.addEventListener("click", function getRandomCharacter() {
//    let randomChar = Math.floor (Math.random() * characters.length)
//    return characters[randomChar]
//    }

// function generateRandomPassword () {
//     let randomPassword = " "
//     for (i = 0; i < characters.length; i++) {
//         getRandomCharacter + getRandomCharacter ()
//     }
//     return randomPassword()
// }

// const generatePasswordOne = generateRandomPassword ()

// console.log ("Here is a random password", generatePasswordOne )