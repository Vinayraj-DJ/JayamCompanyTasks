
const readline = require('readline');

// Create readline interface for terminal input
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function reverseString(str) {
    if (!str || str.length === 0) {
        return '';
    }
    let reversed = '';
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}


rl.question('Enter a string to reverse: ', (input) => {
    const result = reverseString(input);
    console.log(`\nOriginal string: "${input}"`);
    console.log(`Reversed string: "${result}"`);
    
    rl.close();
});


if (typeof module !== 'undefined' && module.exports) {
    module.exports = reverseString;
}
