const form = document.getElementById("predictionForm");
const resultSection = document.getElementById("result");
const resetBtn = document.getElementById("resetBtn");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const attendance = Number(document.getElementById("attendance").value);
  const studyHours = Number(document.getElementById("studyHours").value);
  const previousMarks = Number(document.getElementById("previousMarks").value);
  const assignments = Number(document.getElementById("assignments").value);
  const sleep = Number(document.getElementById("sleep").value);

  // Convert study hours into a score out of 100
  const studyScore = Math.min((studyHours / 8) * 100, 100);

  // Sleep score: ideal range is 7 to 9 hours
  let sleepScore;

  if (sleep >= 7 && sleep <= 9) {
    sleepScore = 100;
  } else if (sleep < 7) {
    sleepScore = Math.max((sleep / 7) * 100, 0);
  } else {
    sleepScore = Math.max(100 - ((sleep - 9) * 20), 0);
  }

  // Weighted prediction formula
  const finalScore =
    (attendance * 0.25) +
    (studyScore * 0.20) +
    (previousMarks * 0.30) +
    (assignments * 0.15) +
    (sleepScore * 0.10);

  const roundedScore = Math.round(finalScore);

  // Determine predicted performance
  let category;
  let message;

  if (roundedScore >= 80) {
    category = "Excellent Performance";
    message = "The estimated performance is excellent.";
  } else if (roundedScore >= 60) {
    category = "Good Performance";
    message = "The estimated performance is good.";
  } else if (roundedScore >= 40) {
    category = "Average Performance";
    message = "The estimated performance is average.";
  } else {
    category = "Needs Improvement";
    message = "The estimated performance needs improvement.";
  }

  // Display result
  document.getElementById("studentName").textContent =
    "Student: " + name;

  document.getElementById("score").textContent = roundedScore;
  document.getElementById("prediction").textContent = category;
  document.getElementById("message").textContent = message;

  resultSection.hidden = false;

  resultSection.scrollIntoView({
    behavior: "smooth"
  });
});

// Reset form and hide result
resetBtn.addEventListener("click", function () {
  form.reset();
  resultSection.hidden = true;

  form.scrollIntoView({
    behavior: "smooth"
  });
});