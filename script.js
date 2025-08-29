let selected = []; // Movie seats

function openBox(id){
  document.querySelectorAll('.card').forEach(c => c.classList.add('hidden'));
  document.querySelector('.menu').classList.add('hidden');
  document.getElementById(id).classList.remove('hidden');

  // Reset movie seats
  if(id === "movieBox"){
    selected = [];
    document.getElementById("selectedSeats").textContent = "None";
    document.querySelectorAll("#seatGrid .seat").forEach(s => s.classList.remove("selected"));
  }
}

function prevStep(current, prev){
  document.getElementById(current).classList.add('hidden');
  document.getElementById(prev).classList.remove('hidden');
}

function goBack(){
  document.querySelectorAll('.card').forEach(c => c.classList.add('hidden'));
  document.querySelector('.menu').classList.remove('hidden');
}

function validateStep(current, next, fields, isPayment=false){
  for(let f of (fields || [])){
    let el = document.getElementById(f);
    if(!el || !el.value){
      alert("⚠ Please fill all required fields!");
      return;
    }
  }
  document.getElementById(current).classList.add("hidden");
  if(isPayment){
    alert("✅ Booking Confirmed!");
    goBack();
  } else if(next){
    document.getElementById(next).classList.remove("hidden");
  }
}

function validateSeats(current, next){
  if(selected.length === 0){
    alert("⚠ Please select at least one seat!");
    return;
  }
  document.getElementById(current).classList.add("hidden");
  if(next) document.getElementById(next).classList.remove("hidden");
}

// Movie seat selection
const seatGrid = document.getElementById("seatGrid");
if(seatGrid){
  for(let i=1; i<=50; i++){
    let btn = document.createElement("button");
    btn.textContent = i;
    btn.className = "seat";
    btn.type = "button";
    btn.onclick = () => {
      if(selected.includes(i)){
        selected = selected.filter(s => s !== i);
        btn.classList.remove("selected");
      } else {
        selected.push(i);
        btn.classList.add("selected");
      }
      document.getElementById("selectedSeats").textContent = selected.length ? selected.join(", ") : "None";
    };
    seatGrid.appendChild(btn);
  }
}

// Show booking summary
function showSummary(type){
  let summary = "";
  let total = 0;

  if(type === "movie"){
    const movie = document.getElementById("movieName").value;
    const name = document.getElementById("movieUser").value;
    const email = document.getElementById("movieEmail").value;
    const seats = selected.join(", ");
    total = selected.length * 150;
    summary += `<p><strong>Movie:</strong> ${movie}</p>`;
    summary += `<p><strong>Seats:</strong> ${seats} (₹150 per seat)</p>`;
    summary += `<p><strong>Name:</strong> ${name}</p>`;
    summary += `<p><strong>Email:</strong> ${email}</p>`;
  }

  if(type === "hotel"){
    const roomData = document.getElementById("roomType").value;
    const name = document.getElementById("hotelUser").value;
    const aadhar = document.getElementById("hotelAadhar").value;
    const checkIn = new Date(document.getElementById("checkIn").value);
    const checkOut = new Date(document.getElementById("checkOut").value);
    const nights = Math.ceil((checkOut - checkIn) / (1000*60*60*24));
    const pricePerNight = parseInt(roomData.split("-")[1]);
    total = nights * pricePerNight;

    summary += `<p><strong>Room:</strong> ${roomData.split("-")[0]}</p>`;
    summary += `<p><strong>Check-in:</strong> ${checkIn.toDateString()}</p>`;
    summary += `<p><strong>Check-out:</strong> ${checkOut.toDateString()}</p>`;
    summary += `<p><strong>Nights:</strong> ${nights} x ₹${pricePerNight} = ₹${total}</p>`;
    summary += `<p><strong>Name:</strong> ${name}</p>`;
    summary += `<p><strong>Aadhar:</strong> ${aadhar}</p>`;
  }

  if(type === "doctor"){
    const doctor = document.getElementById("doctorType").value;
    const date = document.getElementById("docDate").value;
    const time = document.getElementById("docTime").value;
    const name = document.getElementById("docName").value;
    const email = document.getElementById("docEmail").value;
    total = parseInt(doctor.split("-")[1]);

    summary += `<p><strong>Doctor:</strong> ${doctor.split("-")[0]}</p>`;
    summary += `<p><strong>Date:</strong> ${date}</p>`;
    summary += `<p><strong>Time:</strong> ${time}</p>`;
    summary += `<p><strong>Name:</strong> ${name}</p>`;
    summary += `<p><strong>Email:</strong> ${email}</p>`;
    summary += `<p><strong>Fee:</strong> ₹${total}</p>`;
  }

  if(type === "restaurant"){
    const table = document.getElementById("tableType").value;
    const date = document.getElementById("restDate").value;
    const time = document.getElementById("restTime").value;
    const name = document.getElementById("restName").value;
    const email = document.getElementById("restEmail").value;
    total = parseInt(table.split("-")[1]);

    summary += `<p><strong>Table:</strong> ${table.split("-")[0]}</p>`;
    summary += `<p><strong>Date:</strong> ${date}</p>`;
    summary += `<p><strong>Time:</strong> ${time}</p>`;
    summary += `<p><strong>Name:</strong> ${name}</p>`;
    summary += `<p><strong>Email:</strong> ${email}</p>`;
    summary += `<p><strong>Price:</strong> ₹${total}</p>`;
  }

  summary += `<hr><p><strong>Total Amount: ₹${total}</strong></p>`;
  document.getElementById("summaryDetails").innerHTML = summary;

  document.querySelectorAll('.card').forEach(c => c.classList.add('hidden'));
  document.getElementById("summaryBox").classList.remove("hidden");
}

// Go back from summary to previous booking step
function goBackToBooking(){
  document.getElementById("summaryBox").classList.add("hidden");
  document.querySelector('.menu').classList.remove('hidden');
}
