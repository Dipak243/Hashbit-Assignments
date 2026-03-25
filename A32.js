

const prompt = require("prompt-sync")();

let str = prompt("Enter a sentence: ");

let result = str.split(" ").reverse().join(" ");

console.log(result);
