function calculateGrade() {
    const scoreInput = document.getElementById('scoreInput');
    const resultSpan = document.getElementById('result');
    const score = parseInt(scoreInput.value);

    if (isNaN(score) || score < 0 || score > 100) {
        resultSpan.textContent = "Invalid input. Please enter a score between 0 and 100.";
        resultSpan.className = "text-danger"; // Bootstrap class for error
        return;
    }

    let grade;
    if (score >= 90) {
        grade = 'A';
    } else if (score >= 80) {
        grade = 'B';
    } else if (score >= 70) {
        grade = 'C';
    } else if (score >= 60) {
        grade = 'D';
    } else {
        grade = 'F';
    }

    resultSpan.textContent = grade;
    resultSpan.className = "text-success"; // Bootstrap class for success
}