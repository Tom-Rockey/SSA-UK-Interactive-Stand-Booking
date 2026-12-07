// TESTING VERSION CONFIRMATION
(function () {
  function showTestingVersion() {
    const badge = document.createElement('div');

    badge.id = 'stand-booking-testing-indicator';
    badge.textContent = 'TESTING VERSION LOADED';

    badge.style.cssText = `
      position: fixed;
      top: 10px;
      right: 10px;
      z-index: 999999;
      background: #d93025;
      color: white;
      padding: 10px 16px;
      font-size: 13px;
      font-weight: bold;
      font-family: Arial, sans-serif;
      border-radius: 5px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);
    `;

    document.body.appendChild(badge);
  }

  if (document.body) {
    showTestingVersion();
  } else {
    document.addEventListener('DOMContentLoaded', showTestingVersion);
  }
})();





(function () {
  const PROJECT_URL = "https://gzmtnkzosqpfcuwkxbvu.supabase.co";
  const PUBLISHABLE_KEY = "sb_publishable_FExLHMq3TzSW-l_ObxRpVA_PU-PIOin";

  // Dimensions of the floorplan used to measure the stand positions
  const IMAGE_WIDTH = 1829;
  const IMAGE_HEIGHT = 1944;

  // Stand positions: x/y = top-left, w/h = width and height
  const stands = [
    // Bottom row
    {id:"7",x:257,y:1818,w:60,h:42},
    {id:"6",x:317,y:1818,w:60,h:42},
    {id:"5",x:378,y:1818,w:60,h:42},
    {id:"4",x:438,y:1818,w:60,h:42},
    {id:"3",x:499,y:1818,w:60,h:42},
    {id:"2",x:559,y:1818,w:60,h:42},
    {id:"1",x:619,y:1818,w:60,h:42},

    // Left-hand stands
    {id:"25",x:130,y:682,w:43,h:61},
    {id:"24",x:130,y:743,w:43,h:61},
    {id:"23",x:130,y:804,w:43,h:61},
    {id:"22",x:130,y:865,w:43,h:61},
    {id:"21",x:130,y:926,w:43,h:61},
    {id:"20",x:130,y:987,w:43,h:61},
    {id:"19",x:130,y:1048,w:43,h:61},
    {id:"18",x:130,y:1109,w:43,h:61},
    {id:"17",x:130,y:1170,w:43,h:61},
    {id:"16",x:130,y:1230,w:43,h:61},
    {id:"15",x:130,y:1291,w:43,h:61},
    {id:"14",x:130,y:1352,w:43,h:61},
    {id:"13",x:130,y:1413,w:43,h:61},
    {id:"12",x:130,y:1474,w:43,h:61},
    {id:"11",x:130,y:1535,w:43,h:61},
    {id:"10",x:130,y:1596,w:43,h:61},
    {id:"9",x:130,y:1657,w:43,h:61},
    {id:"8",x:130,y:1718,w:43,h:61},

    // Central-left stands
    {id:"26",x:819,y:1144,w:42,h:61},
    {id:"27",x:819,y:1205,w:42,h:61},
    {id:"28",x:819,y:1387,w:42,h:61},
    {id:"29",x:819,y:1448,w:42,h:61},
    {id:"30",x:819,y:1628,w:42,h:61},
    {id:"31",x:819,y:1688,w:42,h:61},
    {id:"32",x:819,y:1749,w:42,h:61},

    // Central-right stands
    {id:"33",x:923,y:1749,w:43,h:61},
    {id:"34",x:923,y:1688,w:43,h:61},
    {id:"35",x:923,y:1628,w:43,h:61},
    {id:"36",x:923,y:1448,w:43,h:61},
    {id:"37",x:923,y:1387,w:43,h:61},
    {id:"38",x:923,y:1205,w:43,h:61},
    {id:"39",x:923,y:1144,w:43,h:61},
    {id:"40",x:923,y:963,w:43,h:61},
    {id:"41",x:923,y:902,w:43,h:61},
    {id:"42",x:923,y:841,w:43,h:61},
    {id:"43",x:923,y:780,w:43,h:61},

    // Right-hand stands
    {id:"44",x:1618,y:597,w:42,h:61},
    {id:"45",x:1618,y:658,w:42,h:61},
    {id:"46",x:1618,y:718,w:42,h:61},
    {id:"47",x:1618,y:997,w:42,h:61},
    {id:"48",x:1618,y:1058,w:42,h:61},
    {id:"49",x:1618,y:1118,w:42,h:61},
    {id:"50",x:1618,y:1179,w:42,h:61},
    {id:"51",x:1618,y:1240,w:42,h:61},
    {id:"52",x:1618,y:1351,w:42,h:61},
    {id:"53",x:1618,y:1412,w:42,h:61},
    {id:"54",x:1618,y:1473,w:42,h:61},
    {id:"55",x:1618,y:1534,w:42,h:61},
    {id:"56",x:1618,y:1595,w:42,h:61},
    {id:"57",x:1618,y:1656,w:42,h:61},

    // Bottom-right row
    {id:"64",x:1153,y:1818,w:60,h:42},
    {id:"63",x:1213,y:1818,w:60,h:42},
    {id:"62",x:1274,y:1818,w:60,h:42},
    {id:"61",x:1334,y:1818,w:60,h:42},
    {id:"60",x:1395,y:1818,w:60,h:42},
    {id:"59",x:1455,y:1818,w:60,h:42},
    {id:"58",x:1515,y:1818,w:60,h:42},

    // C stands
    {id:"C1",x:349,y:430,w:50,h:122},
    {id:"C2",x:633,y:430,w:50,h:122},
    {id:"C3",x:445,y:672,w:125,h:50},
    {id:"C4",x:273,y:638,w:50,h:122},
    {id:"C5",x:271,y:925,w:50,h:122},
    {id:"C6",x:479,y:835,w:50,h:123},
    {id:"C7",x:448,y:1082,w:123,h:50},
    {id:"C8",x:735,y:911,w:50,h:122},
    {id:"C9",x:727,y:646,w:50,h:123},
    {id:"C10",x:1038,y:673,w:50,h:123},
    {id:"C11",x:1260,y:587,w:50,h:123},
    {id:"C12",x:1471,y:622,w:50,h:123},
    {id:"C13",x:1075,y:922,w:50,h:123},
    {id:"C14",x:1364,y:1120,w:123,h:50},

    // P stands
    {id:"P1",x:280,y:1458,w:123,h:62},
    {id:"P2",x:591,y:1399,w:122,h:61},
    {id:"P3",x:530,y:1700,w:122,h:62},
    {id:"P4",x:1088,y:1702,w:123,h:62},
    {id:"P5",x:1384,y:1310,w:122,h:62},
    {id:"P6",x:1384,y:1415,w:122,h:62},
    {id:"P7",x:1367,y:1702,w:123,h:62}
  ];

  const buttons = {};
  const activeHolds = {};

  let initialised = false;
  let selectedStand = null;
  let countdownTimer = null;
  let submitting = false;

  function headers(extra) {
    return Object.assign({
      "apikey": PUBLISHABLE_KEY,
      "Authorization": "Bearer " + PUBLISHABLE_KEY
    }, extra || {});
  }

  function setMessage(text, colour) {
    const element = document.getElementById("stand-connection-status");

    if (element) {
      element.textContent = text;
      element.style.color = colour || "#666";
    }
  }

  // Load stand statuses from Supabase
  async function loadStandStatuses() {
    try {
      const response = await fetch(
        PROJECT_URL +
        "/rest/v1/stands?select=stand_number,status,organisation_name&order=stand_number.asc",
        { headers: headers() }
      );

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Could not retrieve stands");
      }

      const data = await response.json();

      data.forEach(stand => {
        const number = String(stand.stand_number);
        const button = buttons[number];

        if (!button) return;

        const status = stand.status || "available";
        const organisation = stand.organisation_name || "";

        button.classList.remove("available", "held", "pending", "booked");
        button.classList.add(status);
        button.replaceChildren();

        const numberLabel = document.createElement("span");
        numberLabel.className = "booking-stand-number";
        numberLabel.textContent = number;
        button.appendChild(numberLabel);

        if (status === "booked" && organisation) {
          const organisationLabel = document.createElement("span");
          organisationLabel.className = "booking-stand-organisation";
          organisationLabel.textContent = organisation;
          button.appendChild(organisationLabel);
        }

        const organisationText = organisation
          ? " - " + organisation
          : "";

        button.title = "Stand " + number + " - " + status + organisationText;

        button.setAttribute(
          "aria-label",
          "Stand " + number + " - " + status + organisationText
        );

        if (status !== "held" && activeHolds[number]) {
          delete activeHolds[number];

          if (selectedStand === number) {
            closeBookingForm();
          }
        }
      });

      setMessage(
        "Connected successfully – " + data.length +
        " stands loaded. Last updated " +
        new Date().toLocaleTimeString(),
        "green"
      );

    } catch (error) {
      console.error("Supabase error:", error);
      setMessage("Connection error: " + error.message, "red");
    }
  }

  function openBookingForm(standNumber) {
    const hold = activeHolds[standNumber];

    if (!hold || new Date(hold.expiresAt).getTime() <= Date.now()) {
      alert("Your temporary hold has expired. Please select an available stand again.");
      delete activeHolds[standNumber];
      closeBookingForm();
      loadStandStatuses();
      return;
    }

    selectedStand = standNumber;

    const form = document.getElementById("stand-booking-form");
    const message = document.getElementById("booking-form-message");
    const submitButton = document.getElementById("submit-stand-booking");
    const modal = document.getElementById("stand-booking-modal");

    form.reset();
    submitting = false;
    submitButton.disabled = false;
    submitButton.textContent = "Submit booking request";
    message.textContent = "";
    message.style.color = "";

    document.getElementById("booking-form-title").textContent =
      "Request stand " + standNumber;

    document.getElementById("booking-form-description").textContent =
      "Complete the form below to submit your booking request to SSA UK.";

    modal.style.display = "flex";

    updateCountdown();

    if (countdownTimer) clearInterval(countdownTimer);
    countdownTimer = setInterval(updateCountdown, 1000);
  }

  function updateCountdown() {
    if (selectedStand === null) return;

    const hold = activeHolds[selectedStand];

    if (!hold) {
      closeBookingForm();
      return;
    }

    const remaining = new Date(hold.expiresAt).getTime() - Date.now();

    const countdown = document.getElementById("booking-countdown");
    const message = document.getElementById("booking-form-message");
    const submitButton = document.getElementById("submit-stand-booking");

    if (remaining <= 0) {
      countdown.textContent = "Your hold has expired.";
      message.textContent = "Please select another available stand.";
      message.style.color = "red";
      submitButton.disabled = true;
      delete activeHolds[selectedStand];
      return;
    }

    const minutes = Math.floor(remaining / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);

    countdown.textContent =
      "Your stand is held for " +
      minutes + ":" + String(seconds).padStart(2, "0") +
      " minutes.";
  }

  function closeBookingForm() {
    const modal = document.getElementById("stand-booking-modal");

    if (modal) modal.style.display = "none";

    if (countdownTimer) {
      clearInterval(countdownTimer);
      countdownTimer = null;
    }

    selectedStand = null;
    submitting = false;
  }

  // Temporarily hold a stand
  async function holdStand(stand, button) {
    if (button.classList.contains("held") && activeHolds[stand.id]) {
      openBookingForm(stand.id);
      return;
    }

    if (!button.classList.contains("available")) return;

    button.disabled = true;
    button.textContent = "...";

    try {
      const response = await fetch(
        PROJECT_URL + "/rest/v1/rpc/hold_stand",
        {
          method: "POST",
          headers: headers({ "Content-Type": "application/json" }),
          body: JSON.stringify({
            p_stand_number: String(stand.id)
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not reserve this stand.");
      }

      if (!data || data.length === 0) {
        alert("Sorry, this stand is no longer available. Please choose another.");
        await loadStandStatuses();
        return;
      }

      activeHolds[stand.id] = {
        token: data[0].hold_token,
        expiresAt: data[0].hold_expires_at
      };

      button.classList.remove("available");
      button.classList.add("held");
      button.textContent = stand.id;
      button.title = "Stand " + stand.id + " - Temporarily held";

      await loadStandStatuses();
      openBookingForm(stand.id);

    } catch (error) {
      console.error("Stand reservation error:", error);
      alert("We couldn't reserve this stand: " + error.message);
      await loadStandStatuses();

    } finally {
      button.disabled = false;
    }
  }

  // Submit booking request
  async function submitBooking(event) {
    event.preventDefault();

    if (submitting || selectedStand === null) return;

    const standNumber = selectedStand;
    const hold = activeHolds[standNumber];

    const message = document.getElementById("booking-form-message");
    const submitButton = document.getElementById("submit-stand-booking");

    if (!hold || new Date(hold.expiresAt).getTime() <= Date.now()) {
      message.textContent = "Your hold has expired. Please select another stand.";
      message.style.color = "red";
      return;
    }

    const organisation = document.getElementById("booking-organisation").value.trim();
    const contact = document.getElementById("booking-contact").value.trim();
    const email = document.getElementById("booking-email").value.trim();
    const phone = document.getElementById("booking-phone").value.trim();
    const comments = document.getElementById("booking-comments").value.trim();

    submitting = true;
    submitButton.disabled = true;
    submitButton.textContent = "Submitting...";
    message.textContent = "Submitting your booking request...";
    message.style.color = "#555";

    try {
      const response = await fetch(
        PROJECT_URL + "/rest/v1/rpc/submit_stand_booking",
        {
          method: "POST",
          headers: headers({ "Content-Type": "application/json" }),
          body: JSON.stringify({
            p_stand_number: String(standNumber),
            p_hold_token: hold.token,
            p_organisation_name: organisation,
            p_contact_name: contact,
            p_email: email,
            p_phone: phone,
            p_comments: comments
          })
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || result.details || "Your booking could not be submitted."
        );
      }

      delete activeHolds[standNumber];

      message.textContent =
        "Your booking request has been submitted successfully. SSA UK will review your request.";

      message.style.color = "green";
      submitButton.textContent = "Request submitted";

      await loadStandStatuses();

      setTimeout(function () {
        closeBookingForm();
      }, 3500);

    } catch (error) {
      console.error("Booking submission error:", error);

      message.textContent = error.message;
      message.style.color = "red";

      submitting = false;
      submitButton.disabled = false;
      submitButton.textContent = "Try again";
    }
  }

  // Create stand buttons on the floorplan
  function initialise() {
    const wrapper = document.getElementById("floorplan-wrapper");
    const overlay = document.getElementById("all-stands-overlay");

    if (!wrapper || !overlay) return false;

    if (!initialised) {
      initialised = true;

      stands.forEach(stand => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "booking-stand available";
        button.textContent = stand.id;
        button.title = "Stand " + stand.id;

        button.style.left = (stand.x / IMAGE_WIDTH * 100) + "%";
        button.style.top = (stand.y / IMAGE_HEIGHT * 100) + "%";
        button.style.width = (stand.w / IMAGE_WIDTH * 100) + "%";
        button.style.height = (stand.h / IMAGE_HEIGHT * 100) + "%";

        button.addEventListener("click", function (event) {
          event.stopPropagation();
          holdStand(stand, button);
        });

        buttons[stand.id] = button;
        overlay.appendChild(button);
      });

      wrapper.appendChild(overlay);

      const form = document.getElementById("stand-booking-form");
      const modal = document.getElementById("stand-booking-modal");

      form.addEventListener("submit", submitBooking);

      document.getElementById("close-stand-modal")
        .addEventListener("click", closeBookingForm);

      modal.addEventListener("click", function (event) {
        if (event.target === modal) closeBookingForm();
      });

      loadStandStatuses();

      if (!window.standStatusRefreshTimer) {
        window.standStatusRefreshTimer = setInterval(
          loadStandStatuses,
          10000
        );
      }
    }

    return true;
  }

  // Wait for the floorplan wrapper if the CMS loads it later
  if (!initialise()) {
    const observer = new MutationObserver(() => {
      if (initialise()) observer.disconnect();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }
})();
