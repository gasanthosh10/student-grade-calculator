const form = document.getElementById("gradeForm");
const resultBox = document.getElementById("resultBox");
const resultName = document.getElementById("resultName");
const totalMarks = document.getElementById("totalMarks");
const percentage = document.getElementById("percentage");
const grade = document.getElementById("grade");
const statusBadge = document.getElementById("statusBadge");
const message = document.getElementById("message");

function getMarks() {
  const english = Number(document.getElementById("english").value);
  const maths = Number(document.getElementById("maths").value);
  const science = Number(document.getElementById("science").value);
  const social = Number(document.getElementById("social").value);
  const computer = Number(document.getElementById("computer").value);

  return [english, maths, science, social, computer];
}

function isValidMarks(marks) {
  for (let i = 0; i < marks.length; i++) {
    if (marks[i] < 0 || marks[i] > 100) {
      return false;
    }
  }

  return true;
}

function calculateTotal(marks) {
  let total = 0;

  for (let i = 0; i < marks.length; i++) {
    total = total + marks[i];
  }

  return total;
}

function calculateGrade(percent) {
  if (percent >= 90) {
    return "A+";
  } else if (percent >= 80) {
    return "A";
  } else if (percent >= 70) {
    return "B";
  } else if (percent >= 60) {
    return "C";
  } else if (percent >= 50) {
    return "D";
  } else if (percent >= 35) {
    return "E";
  } else {
    return "Fail";
  }
}

function showResult(studentName, total, percent, finalGrade) {
  const isPass = finalGrade !== "Fail";

  resultName.textContent = studentName ? studentName + "'s Result" : "Student Result";
  totalMarks.textContent = total + " / 500";
  percentage.textContent = percent.toFixed(2) + "%";
  grade.textContent = finalGrade;
  statusBadge.textContent = isPass ? "Pass" : "Fail";

  if (isPass) {
    message.textContent = "Good work. Keep practising and try to improve your score in the next test.";
    resultBox.classList.remove("fail");
  } else {
    message.textContent = "You need more practice. Focus on the weak subjects and try again.";
    resultBox.classList.add("fail");
  }

  resultBox.classList.remove("hidden");
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const studentName = document.getElementById("studentName").value.trim();
  const marks = getMarks();

  if (!isValidMarks(marks)) {
    alert("Please enter marks between 0 and 100 only.");
    return;
  }

  const total = calculateTotal(marks);
  const percent = total / marks.length;
  const finalGrade = calculateGrade(percent);

  showResult(studentName, total, percent, finalGrade);
});

form.addEventListener("reset", function () {
  resultBox.classList.add("hidden");
});
