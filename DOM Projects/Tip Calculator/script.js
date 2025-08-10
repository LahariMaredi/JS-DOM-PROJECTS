// document.addEventListener('DOMContentLoaded',()=>{

// });

const calculateSplit=document.getElementById('calculateSplit');
calculateSplit.addEventListener('click',calculateTip);
function calculateTip(){
    console.log("hi");
    const billAmount=parseFloat(document.getElementById('bill-amount').value);
const serviceQuality=parseFloat(document.getElementById('rating').value);
const numberOfPeople=parseFloat(document.getElementById('Npeople').value);

console.log(billAmount+" "+serviceQuality+" "+numberOfPeople);

// validations
if(!isFinite(billAmount) || billAmount<=0){
    alert('Please enter a valid bill Amount.');
    return;
}
if(numberOfPeople<1){
    alert('Please enter atleast 1 person.');
    return;
}
// perform calculations.
const tipAmount=billAmount*serviceQuality;//total tip
const totalAmount=billAmount+tipAmount;
const perPerson=totalAmount/numberOfPeople;
const tipPerPerson=tipAmount/numberOfPeople;

const tipAmountEl=document.getElementById('tip-amount');
tipAmountEl.textContent=`$${tipAmount.toFixed(2)}`;
const totalAmountEl=document.getElementById('total');
totalAmountEl.textContent=`$${totalAmount.toFixed(2)}`;
const perPersonEl=document.getElementById('per-person');
perPersonEl.textContent=`$${perPerson.toFixed(2)}`;
const tipPerPersonEl=document.getElementById('tip-pPerson');
tipPerPersonEl.textContent=`$${tipPerPerson.toFixed(2)}`;

const allEls=document.querySelectorAll("input,select");
console.log(allEls);
// it going to be an array.
// to select each field.to fire the function anytime a user interacts with any of the function.

allEls.forEach((el)=>{
    // console.log("hi");

el.addEventListener('input',calculateTip);
});
console.log("hello");
}