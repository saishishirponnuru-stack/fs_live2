// ---------- Settings ----------
var totalLifetime = 10;     // bulb can glow for 10 seconds total
var maxClicks = 6;          // bulb fuses after 6 button clicks
var correctPassword = "kommadi@143"; // password to install a new bulb

// ---------- Variables that track the current state ----------
var bulbIsOn = false;
var bulbIsFused = false;
var secondsLeft = totalLifetime;
var clickCount = 0;
var timer = null; // will hold our setInterval so we can stop it later

// ---------- Grab the HTML elements we need ----------
var bulb = document.getElementById("bulb");
var toggleBtn = document.getElementById("toggleBtn");
var changeBtn = document.getElementById("changeBtn");
var statusText = document.getElementById("status");

// Sets the bulb's color and the page background based on how much
// life the bulb has left. Full life = yellow, no life left = red.
function updateColor() {
  var percentBurned = (totalLifetime - secondsLeft) / totalLifetime;

  // Red stays at 255 the whole time.
  // Green and blue start high (yellow) and drop to low (red).
  var green = Math.round(221 - percentBurned * 221);
  var blue = Math.round(51 - percentBurned * 51);

  var bulbColor = "rgb(255, " + green + ", " + blue + ")";
  var backgroundColor = "rgb(" + Math.round(255 / 6) + ", " + Math.round(green / 6) + ", " + Math.round(blue / 6) + ")";

  bulb.style.backgroundColor = bulbColor;
  bulb.style.boxShadow = "0 0 40px 15px " + bulbColor;
  document.body.style.backgroundColor = backgroundColor;
}

function turnBulbOn() {
  bulbIsOn = true;
  toggleBtn.textContent = "Click to Off";
  updateColor();

  // Every second, reduce the bulb's remaining life by 1
  timer = setInterval(function () {
    secondsLeft = secondsLeft - 1;

    if (secondsLeft <= 0) {
      secondsLeft = 0;
      updateColor();
      fuseBulb();
    } else {
      updateColor();
    }
  }, 1000);
}

function turnBulbOff() {
  bulbIsOn = false;
  toggleBtn.textContent = "Click to On";
  clearInterval(timer);

  bulb.style.backgroundColor = "#333";
  bulb.style.boxShadow = "none";
  document.body.style.backgroundColor = "#1a1a1a";
}

function fuseBulb() {
  bulbIsFused = true;
  bulbIsOn = false;
  clearInterval(timer);

  bulb.style.backgroundColor = "black";
  bulb.style.boxShadow = "none";
  document.body.style.backgroundColor = "#0a0a0a";

  toggleBtn.disabled = true;
  toggleBtn.textContent = "Fused";
  changeBtn.style.display = "inline-block";
  statusText.textContent = "The bulb has fused. Replace it to continue.";
}

function installNewBulb() {
  bulbIsFused = false;
  bulbIsOn = false;
  secondsLeft = totalLifetime;
  clickCount = 0;

  bulb.style.backgroundColor = "#333";
  bulb.style.boxShadow = "none";
  document.body.style.backgroundColor = "#1a1a1a";

  toggleBtn.disabled = false;
  toggleBtn.textContent = "Click to On";
  changeBtn.style.display = "none";
  statusText.textContent = "New bulb installed.";
}

// ---------- Button click handlers ----------

toggleBtn.addEventListener("click", function () {
  if (bulbIsFused) {
    return; // do nothing, the bulb is dead
  }

  clickCount = clickCount + 1;
  statusText.textContent = "Toggles used: " + clickCount + " / " + maxClicks;

  if (bulbIsOn) {
    turnBulbOff();
  } else {
    turnBulbOn();
  }

  if (clickCount >= maxClicks) {
    fuseBulb();
  }
});

changeBtn.addEventListener("click", function () {
  var enteredPassword = prompt("Enter password to change the bulb:");

  if (enteredPassword === null) {
    return; // user pressed Cancel
  }

  if (enteredPassword === correctPassword) {
    installNewBulb();
  } else {
    alert("Incorrect password.");
  }
});
