// get input value

// pass input value into 3 functions

// each function calls render and updates conversion string values

let inputEl = document.getElementById("input-el");
const convertBtn = document.getElementById("convert-btn");
const lengthEl = document.getElementById("length").querySelector("p");
const volumeEl = document.getElementById("volume").querySelector("p");
const massEl = document.getElementById("mass").querySelector("p");

convertBtn.addEventListener("click", function () {
  const val = Number(inputEl.value);
  getLength(val);
  getVolume(val);
  getMass(val);
});

function getLength(value) {
  let metersToFeet = (value * 3.281).toFixed(3);
  let feetToMeters = (value / 3.281).toFixed(3);
  lengthEl.textContent = `${value} meters = ${metersToFeet} feet | ${value} feet = ${feetToMeters} meters`;
}

function getVolume(value) {
  let litersToGallons = (value * 0.264).toFixed(3);
  let gallonsToLiters = (value / 0.264).toFixed(3);
  volumeEl.textContent = `${value} liters = ${litersToGallons} gallons | ${value} gallons = ${gallonsToLiters} liters`;
}

function getMass(value) {
  let kilogramsToPounds = (value * 2.204).toFixed(3);
  let poundsToKilograms = (value / 2.204).toFixed(3);
  massEl.textContent = `${value} kilograms = ${kilogramsToPounds} pounds | ${value} pounds = ${poundsToKilograms} kilograms`;
}
