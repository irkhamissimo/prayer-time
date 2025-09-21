function prayerTimes(latitude, longitude) {
  const today = new Date();
  // const dateNow = date.getDate();
  const day = String(today.getDate()).padStart(2, "0");
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const year = today.getFullYear();
  const formattedDay = `${day}-${month}-${year}`;
  fetch(
    "http://api.aladhan.com/v1/timings/" +
      formattedDay +
      "?latitude=" +
      latitude +
      "&longitude=" +
      longitude +
      "&method=20",
  )
    .then((response) => response.json())
    .then(function (response) {
      console.log(response);
    });
}

function success(position) {
  prayerTimes(position.coords.latitude, position.coords.longitude);
}

function error() {
  alert("Posisi tidak dapat diakese");
}

function getLocation() {
  if (!navigator.geolocation) {
    alert("Geolocation tidak didukung");
  } else {
    navigator.geolocation.getCurrentPosition(success, error);
  }
}

function index() {
  let app = document.getElementById("app");
  let h3 = document.createElement("h3");
  h3.innerHTML = "Prayer Times";

  app.appendChild(h3);
  getLocation();
}

index();
