// Question 1: Student marks management

const marks = [78, 45, 32, 90, 65];

// forEach() - display marks of all students
console.log("Marks of all students:");
marks.forEach((mark, index) => {
  console.log(`Student ${index + 1}: ${mark}`);
});

// filter() - students who passed (marks >= 40)
const passedStudents = marks.filter((mark) => mark >= 40);

// map() - add 5 grace marks to every student
const updatedMarks = marks.map((mark) => mark + 5);

// reduce() - calculate average
function calculateAverage(arr) {
  const total = arr.reduce((sum, mark) => sum + mark, 0);
  return total / arr.length;
}

const average = calculateAverage(marks);

// Display results
console.log();
console.log("Original Marks: " + marks.join(", "));
console.log();
console.log("Passed Students: " + passedStudents.join(", "));
console.log();
console.log("Updated Marks: " + updatedMarks.join(", "));
console.log();
console.log("Average Marks: " + average);
