const principalEl = document.getElementById("principal");
const cf = document.getElementById("cf");
const contributionEl = document.getElementById("contribution");
const interestRateEl = document.getElementById("interest-rate");
const timeEl = document.getElementById("time");
const calculateButton = document.querySelector(".calculate");
const msg = document.querySelector("h2");

calculateButton.addEventListener("click", calculate);

function errorCheck() {
  if (
    principalEl.value === "" ||
    contributionEl.value === "" ||
    interestRateEl.value === "" ||
    timeEl.value === ""
  ) {
    msg.style.display = "block";
    msg.textContent = "Please double check the form";
    return false;
  }

  if (
    Number(principalEl.value) < 0 ||
    Number(contributionEl.value) < 0 ||
    Number(interestRateEl.value) < 0 ||
    Number(timeEl.value) < 0
  ) {
    msg.style.display = "block";
    msg.textContent = "Please double check the form";
    return false;
  }

  return true;
}

function calculate() {
  if (!errorCheck()) return;

  let principal = Number(principalEl.value);
  let contribution = Number(contributionEl.value);
  let interestRate = Number(interestRateEl.value) / 100; 
  let time = Number(timeEl.value);

  let compoundPeriodsPerYear;
  if (cf.value === "daily") compoundPeriodsPerYear = 365;
  if (cf.value === "weekly") compoundPeriodsPerYear = 52;
  if (cf.value === "monthly") compoundPeriodsPerYear = 12;
  if (cf.value === "yearly") compoundPeriodsPerYear = 1;

  let result = Math.round(
    principal * (1 + interestRate / compoundPeriodsPerYear) ** (compoundPeriodsPerYear * time) +
    contribution * (((1 + interestRate / compoundPeriodsPerYear) ** (compoundPeriodsPerYear * time) - 1) / (interestRate / compoundPeriodsPerYear))
  );

  msg.style.display = "block";
  msg.textContent = `In ${time} years you will have ${result}€`;
}