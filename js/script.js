let subject1 = Number(prompt("Enter marks for Subject 1"));
let subject2 = Number(prompt("Enter marks for Subject 2"));
let subject3 = Number(prompt("Enter marks for Subject 3"));
let subject4 = Number(prompt("Enter marks for Subject 4"));
let subject5 = Number(prompt("Enter marks for Subject 5"));
// Edge Case Validation
if (
    isNaN(subject1) || subject1 < 0 || subject1 > 100 ||
    isNaN(subject2) || subject2 < 0 || subject2 > 100 ||
    isNaN(subject3) || subject3 < 0 || subject3 > 100 ||
    isNaN(subject4) || subject4 < 0 || subject4 > 100 ||
    isNaN(subject5) || subject5 < 0 || subject5 > 100
) {
    alert("Please enter valid marks between 0 and 100");
}
else {

let total = subject1 + subject2 + subject3 + subject4 + subject5;

let average = total / 5;

let grade;

if (average >= 90) {
    grade = "A+";
}
else if (average >= 80) {
    grade = "A";
}
else if (average >= 70) {
    grade = "B";
}
else if (average >= 60) {
    grade = "C";
}
else if (average >= 50) {
    grade = "D";
}
else {
    grade = "F";
}


alert(
    "Total Marks = " + total +
    "\nAverage Marks = " + average +
    "\nGrade = " + grade
);
}