// initialise feather icons
// feather.replace()

const goalAmountInput = document.getElementById("goal-amount");
const currentSavingsInput = document.getElementById("current-savings");
const monthlycontributionInput = document.getElementById(
  "monthly-contribution"
);

const calculateBtn = document.getElementById("calculate-btn");
const progressBarEl = document.getElementById("progress-bar");
const result = document.getElementById("result");
const AllInputFields = document.querySelectorAll("input");

calculateBtn.addEventListener("click", calculate);
function calculate() {
  const goalAmount = parseFloat(goalAmountInput.value);
  const currentSavings = parseFloat(currentSavingsInput.value);
  const monthlyContribution = parseFloat(monthlycontributionInput.value);
  if (
    isNaN(goalAmount) ||
    isNaN(currentSavings) ||
    isNaN(monthlyContribution)
  ) {
    result.textContent = "Please enter valid numbers";
    result.classList.add("show");
    return;
  }
  // calculate the remaining amount and months to reach the goal.
  const remainingAmount = goalAmount - currentSavings;
  const monthsToGoal = Math.ceil(remainingAmount / monthlyContribution);
  // ceil right greatest integer less than or equal to it.

  const progressPercentage = (currentSavings / goalAmount) * 100;
  // update the progress bar based on current savings.

  progressBarEl.style.width = `${progressPercentage}%`;
  // orange color ok.
  // sets the width
  progressBarEl.classList.remove("show");
  // opacity=1 translateY(0);
  setTimeout(() => {
    // Handle UI updates and transitions for result display.
    if (currentSavings >= goalAmount) {
      result.innerHTML = `
    🎉Congratulations! Your savings have bloomed to reach your goal. `;
    } else {
      result.innerHTML = `
    🌿Keep Nurturing your savings! You will reach your goal in ${monthsToGoal} month(s).`;
    }

    result.classList.add("show");
  }, 100);
  // Delay in milli seconds before the function runs.
  //time delay
  // a built-in js function takes a call back function
  // that will allow us to perform a function after a specified delay.
  AllInputFields.forEach((inputElement) => {
    inputElement.addEventListener("input", calculate);
  });
}
