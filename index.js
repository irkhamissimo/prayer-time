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
      let data = response.data.timings;
      let app = document.getElementById("app");
      let table = document.createElement("table");
      let tableTbody = document.createElement("tbody");

      for (const key in data) {
        let row = tableTbody.insertRow();
        let name = row.insertCell(0);
        let time = row.insertCell(1);
        name.innerHTML = key;
        time.innerHTML = data[key];
        tableTbody.appendChild(row);
        table.appendChild(tableTbody);
      }
      app.appendChild(table);
    });
}

function success(position) {
  prayerTimes(position.coords.latitude, position.coords.longitude);
}

function error() {
  prayerTimes("-6.200000", "106.816666");
}

function getLocation() {
  if (!navigator.geolocation) {
    alert("Geolocation tidak didukung");
    return;
  } else {
    navigator.geolocation.getCurrentPosition(success, error);
  }
}

// function getLocation() {
//   if (!("geolocation" in navigator)) {
//     alert("Geolocation tidak didukung oleh browser ini");
//     return;
//   }

//   navigator.geolocation.getCurrentPosition(
//     (success, error) => {
//       console.log("Latitude:", position.coords.latitude);
//       console.log("Longitude:", position.coords.longitude);
//     },
//     (err) => {
//       switch (err.code) {
//         case err.PERMISSION_DENIED:
//           alert("Izin lokasi ditolak.");
//           break;
//         case err.POSITION_UNAVAILABLE:
//           alert("Lokasi tidak tersedia sekarang. Coba lagi.");
//           // optional retry after a delay:
//           setTimeout(getLocation, 3000);
//           break;
//         case err.TIMEOUT:
//           alert("Permintaan lokasi kehabisan waktu.");
//           break;
//         default:
//           alert("Terjadi error lokasi: " + err.message);
//       }
//     },
//     {
//       enableHighAccuracy: true,
//       timeout: 10000,
//       maximumAge: 0,
//     },
//   );
// }

function index() {
  let app = document.getElementById("app");
  let h3 = document.createElement("h3");
  h3.innerHTML = "Prayer Times";

  app.appendChild(h3);
  getLocation();
}

index();
