const calculateBtn = document.getElementById("calculateBtn");
const inputAmount = document.getElementById("amount");
const inputPercentage = document.getElementById("percent");
const percentageResult = document.getElementById("percentageResult");
const finalResult = document.getElementById("finalResult");

// to perform calculations.
function calculate() {
  const numValue = parseFloat(inputAmount.value);
  // Returns string so parse .input field value .value
  const percentValue = parseFloat(inputPercentage.value);
  // isFinite()
  // validations
  if (isNaN(numValue) || isNaN(percentValue)) {
    alert("please enter a valid numbers");
    return;
  }
  const result = (numValue * percentValue) / 100;
  const final = numValue + result;
  percentageResult.textContent = formatNumber(result);
  finalResult.textContent = formatNumber(final);

  animateValue(percentageResult, 0, result, 1000);
  animateValue(finalResult, 0, final, 1000);

  // `$ ${result.toFixed(2)}`
}
function animateValue(element, start, end, duration) {
  const startTime = performance.now();
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const current = start + (end - start) * progress;
    element.textContent = `$${current.toFixed(2)}`;
    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }
  requestAnimationFrame(update);
}
function formatNumber(amount) {
  return (
    "$" +
    amount.toLocaleString("en-Us", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
  // pass 2 parameters-english using US,object 2 args
}
calculateBtn.addEventListener("click", calculate);

// document.addEventListener('DOMContentLoaded',()=>{});
