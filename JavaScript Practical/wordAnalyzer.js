let sentence = prompt("Enter a sentence:");

let characters = 0;
let vowels = 0;
let consonants = 0;
let spaces = 0;

for (let i = 0; i < sentence.length; i++) {
    let ch = sentence[i].toLowerCase();

    if (ch === " ") {
        spaces++;
    }
    else {
        characters++;

        if ("aeiou".includes(ch)) {
            vowels++;
        }
        else if (ch >= "a" && ch <= "z") {
            consonants++;
        }
    }
}

let reverse = sentence.split("").reverse().join("");

let words = sentence.split(" ");
let longest = words[0];

for (let i = 1; i < words.length; i++) {
    if (words[i].length > longest.length) {
        longest = words[i];
    }
}

console.log("Total Characters:", characters);
console.log("Total Vowels:", vowels);
console.log("Total Consonants:", consonants);
console.log("Total Spaces:", spaces);
console.log("Reverse Sentence:", reverse);
console.log("Longest Word:", longest);