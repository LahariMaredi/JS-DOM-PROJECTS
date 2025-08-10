// new event-DOMContentLoaded
// The PURPOSE of this event is it is going to be fired as soon as the html is being loaded
// JS interacts on html css -if html not loaded-JS faces bugs.So to avoid this event
// make sure they are loaded before JS operates on them.
//pass in callback function

// DocumentContentLoaded
document.addEventListener("DOMContentLoaded", () => {
  const amountInput = document.getElementById("amount");
  const interestInput = document.getElementById("interest");
  const timeInput = document.getElementById("years"); // cuz input field-amountInput.value=20

  const monthlyPayment = document.getElementById("monthly");
  const yearlyPayment = document.getElementById("total");
  const interestPaid = document.getElementById("totalInterest");
  const calculateBtnEl = document.getElementById("calculateBtn");

  function calculateLoan() {
    const principal = parseFloat(amountInput.value);
    // convert everything into a number -String generally->Number parseFloat() typeof principal
    // annual interest rate-monthly interest rate -(interest/100)/12;
    const interest = parseFloat(interestInput.value) / 100 / 12;
    const time = parseFloat(timeInput.value) * 12;
    if (isNaN(principal) || isNaN(interest) || isNaN(time)) {
      alert("please enter valid numbers");
      return;
    }
    console.log("hi");
    const x = Math.pow(1 + interest, time);
    const monthly = (principal * x * interest) / (x - 1);
    if (isFinite(monthly)) {
      //for validity
      // if ok then calc the total and total interest payment
      const total = monthly * time;
      const totalInterest = total - principal;
      monthlyPayment.textContent = `$ ${monthly.toFixed(2)}`;
      yearlyPayment.textContent = `$ ${total.toFixed(2)}`;
      interestPaid.textContent = `$ ${totalInterest.toFixed(2)}`;
      // console.log(monthlyPayment+" "+yearlyPayment+" "+interestPaid);
      // [object HTMLSpanElement] [object HTMLSpanElement] [object HTMLSpanElement]
      animateValue(monthlyPayment, 0, monthly, 1000);
      // element
      animateValue(yearlyPayment, 0, total, 1000);
      animateValue(interestPaid, 0, totalInterest, 1000);
    }
  }
  // animation
  function animateValue(element, start, end, duration) {
    const startTime = performance.now();
    // it returns high resolution timestamp measured in milliseconds.
    function update(currentTime) {
      const elapse = currentTime - startTime; //elapsedTime
      const progress = Math.min(elapse / duration, 1); //getProgress
      const current = start + (end - start) * progress;
      element.textContent = `$ ${current.toFixed(2)}`;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }
    requestAnimationFrame(update);
  }
  calculateBtnEl.addEventListener("click", calculateLoan);
});
