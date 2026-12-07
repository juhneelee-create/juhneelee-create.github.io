"use strict";

const surveyForm = document.querySelector("[data-survey-form]");
const surveyStatus = document.querySelector("[data-survey-status]");

if (!(surveyForm instanceof HTMLFormElement) || !(surveyStatus instanceof HTMLElement)) {
  throw new Error("The survey form or response message is missing.");
}

surveyForm.addEventListener("submit", (event) => {
  event.preventDefault();
  surveyStatus.hidden = false;
  surveyStatus.textContent = "Thank you for your feedback. Your responses were not sent or stored.";
});

surveyForm.addEventListener("reset", () => {
  surveyStatus.hidden = true;
  surveyStatus.textContent = "";
});
