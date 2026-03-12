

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


console.log(reverseString("hello")); 
console.log(reverseString("JavaScript"));
console.log(reverseString("")); 
console.log(reverseString("a")); 
console.log(reverseString("12345")); 
if (typeof module !== 'undefined' && module.exports) {
    module.exports = reverseString;
}
