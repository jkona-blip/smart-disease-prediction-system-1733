// Save patient info
function savePatient() {
  const name = document.getElementById("pname").value;
  const age = document.getElementById("page").value;
  const gender = document.getElementById("pgender").value;
  localStorage.setItem("patient", JSON.stringify({ name, age, gender }));
  window.location.href = "details.html";
}

// Save health details
function saveDetails() {
  const bp = document.getElementById("bp").value;
  const sugar = document.getElementById("sugar").value;
  localStorage.setItem("details", JSON.stringify({ bp, sugar }));
  window.location.href = "diseasetype.html";
}

// Predict disease (simple demo)
function predictDisease() {
  const symptoms = document.getElementById("symptoms").value.toLowerCase();
  let prediction = "Unknown Disease";

  if (symptoms.includes("fever") && symptoms.includes("cough")) {
    prediction = "Flu / Cold";
  } else if (symptoms.includes("chest pain")) {
    prediction = "Heart Disease";
  } else if (symptoms.includes("thirst") && symptoms.includes("urination")) {
    prediction = "Diabetes";
  } else if (symptoms.includes("headache") && symptoms.includes("vomit")) {
    prediction = "Migraine";
  }

  localStorage.setItem("prediction", prediction);
  window.location.href = "prediction.html";
}

// Load prediction result
function loadPrediction() {
  const result = localStorage.getItem("prediction");
  document.getElementById("result").innerText = result;
}
