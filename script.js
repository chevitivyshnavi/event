const totalSeats = 100;

let people = [];

function enterEvent() {

  const personNameInput = document.getElementById("personName");
  const personIdInput = document.getElementById("personId");

  const personName = personNameInput.value.trim();
  const personId = personIdInput.value.trim();

  if(personName === "" || personId === "") {
    alert("Please enter Name and ID");
    return;
  }

  // Duplicate ID Check
  const duplicate = people.find(person => person.id === personId);

  if(duplicate) {
    alert("Duplicate ID not allowed!");
    return;
  }

  // Seat Full Check
  if(people.length >= totalSeats) {

    updateAlert();

    alert("Event Hall Full!");
    return;
  }

  const person = {
    name: personName,
    id: personId
  };

  people.push(person);

  personNameInput.value = "";
  personIdInput.value = "";

  updateDashboard();

  displayPeople();

  updateAlert();
}

function displayPeople() {

  const peopleList = document.getElementById("peopleList");

  peopleList.innerHTML = "";

  people.forEach((person, index) => {

    const li = document.createElement("li");

    li.innerHTML = `
      <div class="person-details">
        <strong>👤 ${person.name}</strong>
        <span>🆔 ID: ${person.id}</span>
      </div>

      <button class="remove-btn" onclick="removePerson(${index})">
        Exit
      </button>
    `;

    peopleList.appendChild(li);
  });
}

function removePerson(index) {

  people.splice(index, 1);

  updateDashboard();

  displayPeople();

  updateAlert();
}

function updateDashboard() {

  document.getElementById("occupiedSeats").innerText = people.length;

  document.getElementById("availableSeats").innerText =
    totalSeats - people.length;
}

function updateAlert() {

  const alertBox = document.getElementById("alertBox");

  const availableSeats = totalSeats - people.length;

  if(availableSeats <= 0) {

    alertBox.className = "alert red";

    alertBox.innerHTML = "⛔ No Space Available - Event Full";

  }
  else if(availableSeats <= 10) {

    alertBox.className = "alert yellow";

    alertBox.innerHTML = "⚠ Very Few Seats Available";

  }
  else {

    alertBox.className = "alert green";

    alertBox.innerHTML = "✅ More Seats Available";
  }
}

updateDashboard();
updateAlert();