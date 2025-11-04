"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// give grade to student based on avg score
function assignGrade(average) {
    if (average >= 90) {
        return 'A';
    }
    else if (average >= 80) {
        return 'B';
    }
    else if (average >= 70) {
        return 'C';
    }
    else if (average >= 60) {
        return 'D';
    }
    else {
        return 'F';
    }
}
// function to calculate average score and assign grade
function calculateAverage(student) {
    const scores = student.scores.english +
        student.scores.math +
        student.scores.design +
        student.scores.accounting +
        student.scores.statistics;
    const avg = scores / Object.keys(student.scores).length;
    return avg;
}
// create a student object  
function createStudent(name, age, english, math, design, accounting, statistics, sports) {
    return {
        names: name,
        age: age,
        scores: {
            english,
            math,
            design,
            accounting,
            statistics,
            sports: sports ?? 0 // default to 0 if not provided
        },
    };
}
// function to print student results
function printResults(student) {
    const average = calculateAverage(student);
    const grade = assignGrade(average);
    console.log(`Student: ${student.names}, Age: ${student.age}`);
    console.log(`Average Score: ${average.toFixed(2)}, Grade: ${grade}`);
}
function main() {
    const student1 = createStudent('Alice', 20, 85, 90, 78, 88, 92);
    const student2 = createStudent('Bob', 22, 65, 70, 72, 68, 74, 80);
    printResults(student1);
    printResults(student2);
}
main();
//# sourceMappingURL=index.js.map