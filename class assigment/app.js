var age = 18
if (age >= 18) {
    console.log("you are eligible to vote");
} else {
    console.log("you are not eligible to vote");
}


// question 2
var studentName = "hassan ahmed";

console.log(studentName.toUpperCase());
console.log(studentName.length);
console.log(studentName.replace("hassan ahmed", "hasan ahmed"));
var paragraph = "mera name hassan ahmed hai me  ek student hun"
if (paragraph.includes("hassan")) {
    console.log("yes, the paragraph contains the word 'hassan'");
} else {
    console.log("no, the paragraph does not contain the word 'hassan'")
}

// question 3
var number = 0;
if (number === 0) {
    console.log("zero");
} else if (number > 0 && number % 2 === 0) {
    console.log("positive even");
} else if (number > 0 && number % 2 !== 0) {
    console.log("negative odd");
}

// question 4

for (var i = 1; i <= 10; i++) {
    if (i % 2 !== 0) {
        continue;
    }
    console.log(i);
}

// question 5
let students = ["hasan", "ahmed", "ali", "usman", "imran"]
students.push("bakir");
students.shift();
console.log(students.length);
console.log(students);
 
// question 6
function calculategrade(marks) {
    if (marks >= 75) {
        return "A grade";
    } else if (marks >= 70) {
        return "B grade";
    } else if (marks >= 60) {
        return "C grade";
    } else if (marks >= 50) {
        return "D grade";
    } else {
        return "Fail";
    }
} 
console.log(calculategrade(85));

// question 7

const numbers = [45, 55, 65, 75, 85];

let sum = 0;

console.log("40 se greater numbers:");


for (let i = 0; i < numbers.length; i++) {
  
  if (numbers[i] > 40) {
    console.log(numbers[i]);
  }

  
  sum += numbers[i];
}

const average = sum / numbers.length;

console.log("Total Sum:", sum);
console.log("Average:", average);

// question 8
let word = "hassan";
let vowelcount = 0;
let vowels = ["a", "e", "i", "o", "u"];

for (let i = 0; i < word.length; i++) {
    let char = word[i];

    console.log(char);

    if (vowels.includes(char.toLocaleLowerCase())) {
        vowelcount++;
    }
}
console.log("Number of vowels:", vowelcount);

// question 9

let values = [12, 45, 7, 89, 34, 4, 56];
let largest = values[0];
let smallest = values[0];

for (let i = 1; i < values.length; i++) {
    if (values[i] > largest) {
        largest = values[i];
    }
    if (values[i] < smallest) {
        smallest = values[i];
    }
}

console.log("Largest number:", largest);
console.log("Smallest number:", smallest);




