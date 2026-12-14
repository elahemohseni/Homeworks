// Task 1: Student Dataset

const students = [
    {
        name: "Sara Al-Mansoor",
        department: "Software Engineering",
        scores: [94, 98, 92],
        attendance: 97
    },
    {
        name: "Marcus Brody",
        department: "Computer Science",
        scores: [82, 79, 85],
        attendance: 88
    },
    {
        name: "Elena Rostova",
        department: "Data Analytics",
        scores: [60, 58, 64],
        attendance: 75
    },
    {
        name: "Tariq Mahmoud",
        department: "Cybersecurity",
        scores: [90, 88, 95],
        attendance: 95
    },
    {
        name: "Chloe Dupont",
        department: "Web Development",
        scores: [50, 45, 52],
        attendance: 65
    }
];


// Task 2: Calculate Average

function calculateAverage(scores) {
    if (!scores || scores.length === 0) {
        return 0;
    }

    let total = 0;

    for (const score of scores) {
        total += score;
    }

    return Number((total / scores.length).toFixed(1));
}


// Task 3: Get Letter Grade

function getLetterGrade(average) {
    if (average >= 90) {
        return "A";
    } else if (average >= 80) {
        return "B";
    } else if (average >= 70) {
        return "C";
    } else if (average >= 60) {
        return "D";
    } else {
        return "F";
    }
}


// Task 4: Get Academic Status

function getAcademicStatus(average, attendance) {
    if (average >= 90 && attendance >= 90) {
        return "Honor Roll";
    } else if (average < 60 || attendance < 70) {
        return "Academic Warning";
    } else {
        return "Good Standing";
    }
}


// Task 5: Create Student Row

function createStudentRow(student) {
    const row = document.createElement("tr");

    const average = calculateAverage(student.scores);
    const grade = getLetterGrade(average);

    const status = getAcademicStatus(
        average,
        student.attendance
    );

    const nameCell = document.createElement("td");
    nameCell.textContent = student.name;

    const departmentCell = document.createElement("td");
    departmentCell.textContent = student.department;

    const averageCell = document.createElement("td");
    averageCell.textContent = average + "%";

    const gradeCell = document.createElement("td");
    gradeCell.textContent = grade;

    const attendanceCell = document.createElement("td");
    attendanceCell.textContent = student.attendance + "%";

    const statusCell = document.createElement("td");

    const badge = document.createElement("span");
    badge.textContent = status;
    badge.classList.add("badge");

    if (status === "Honor Roll") {
        badge.classList.add("honor");
    } else if (status === "Academic Warning") {
        badge.classList.add("warning");
    } else {
        badge.classList.add("good");
    }

    statusCell.appendChild(badge);

    row.appendChild(nameCell);
    row.appendChild(departmentCell);
    row.appendChild(averageCell);
    row.appendChild(gradeCell);
    row.appendChild(attendanceCell);
    row.appendChild(statusCell);

    return row;
}


// Task 6: Render Dashboard

function renderDashboard(students) {
    const tableBody = document.querySelector(
        "#student-table-body"
    );

    const cohortAverageElement = document.querySelector(
        "#cohort-average"
    );

    const honorCountElement = document.querySelector(
        "#honor-count"
    );

    const riskCountElement = document.querySelector(
        "#risk-count"
    );

    if (
        !tableBody ||
        !cohortAverageElement ||
        !honorCountElement ||
        !riskCountElement
    ) {
        console.error("Dashboard elements not found.");
        return;
    }

    tableBody.textContent = "";

    let totalAverage = 0;
    let honorCount = 0;
    let riskCount = 0;

    for (const student of students) {
        const average = calculateAverage(student.scores);

        const status = getAcademicStatus(
            average,
            student.attendance
        );

        totalAverage += average;
        if (status === "Honor Roll") {
            honorCount++;
        }

        if (status === "Academic Warning") {
            riskCount++;
        }

        const row = createStudentRow(student);
        tableBody.appendChild(row);
    }

    const cohortAverage = students.length > 0
        ? totalAverage / students.length
        : 0;

    cohortAverageElement.textContent =
        cohortAverage.toFixed(1) + "%";

    honorCountElement.textContent = honorCount;
    riskCountElement.textContent = riskCount;
}


// Task 7: Initial Render

renderDashboard(students);


// Task 8: Console Assertions

console.assert(
    calculateAverage([90, 80, 70]) === 80,
    "Average calculation failed"
);

console.assert(
    calculateAverage([]) === 0,
    "Empty array test failed"
);

console.assert(
    getLetterGrade(95) === "A",
    "Letter grade test failed"
);

console.assert(
    getLetterGrade(85) === "B",
    "Letter grade test failed"
);

console.assert(
    getAcademicStatus(95, 95) === "Honor Roll",
    "Honor Roll test failed"
);

console.assert(
    getAcademicStatus(50, 80) === "Academic Warning",
    "Academic Warning test failed"
);

console.log("Gradebook Dashboard Loaded Successfully!");