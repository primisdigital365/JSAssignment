// # Student Management Script
// Create an array of student objects
let students = [
    { id: 1, name: "Prashant", age: 22, marks: 85 },
    { id: 2, name: "Rahul", age: 21, marks: 78 },
    { id: 3, name: "Sneha", age: 23, marks: 92 }
];


// Use Destructuring to extract properties

students.forEach(student => {
    let { id, name, age, marks } = student;
    console.log(id, name, age, marks);
});

// Use Spread Operator to add new students

let newStudent = { id: 4, name: "Amit", age: 20, marks: 88 };

let updatedStudents = [...students, newStudent];

console.log(updatedStudents);

// Create functions using Arrow Functions

const getStudentNames = (students) => {
    return students.map(student => student.name);
};

console.log(getStudentNames(updatedStudents));


// Display student information (Template Literals)

const displayStudents = (students) => {
    students.forEach(({ name, age, marks }) => {
        console.log(`Name: ${name}, Age: ${age}, Marks: ${marks}`);
    });
};

displayStudents(updatedStudents);