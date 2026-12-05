
(function () {
  const PROJECT_URL = "https://gzmtnkzosqpfcuwkxbvu.supabase.co";
  const PUBLISHABLE_KEY = "sb_publishable_FExLHMq3TzSW-l_ObxRpVA_PU-PIOin";

  const IMAGE_WIDTH = 1878;
  const IMAGE_HEIGHT = 1978;

  const stands = [
    {id:7,x:264,y:1850,w:62,h:43},
    {id:6,x:326,y:1850,w:62,h:43},
    {id:5,x:388,y:1850,w:62,h:43},
    {id:4,x:450,y:1850,w:62,h:43},
    {id:3,x:512,y:1850,w:62,h:43},
    {id:2,x:574,y:1850,w:62,h:43},
    {id:1,x:636,y:1850,w:62,h:43},

    {id:25,x:133,y:694,w:44,h:62},
    {id:24,x:133,y:756,w:44,h:62},
    {id:23,x:133,y:818,w:44,h:62},
    {id:22,x:133,y:880,w:44,h:62},
    {id:21,x:133,y:942,w:44,h:62},
    {id:20,x:133,y:1004,w:44,h:62},
    {id:19,x:133,y:1066,w:44,h:62},
    {id:18,x:133,y:1128,w:44,h:62},
    {id:17,x:133,y:1190,w:44,h:62},
    {id:16,x:133,y:1252,w:44,h:62},
    {id:15,x:133,y:1314,w:44,h:62},
    {id:14,x:133,y:1376,w:44,h:62},
    {id:13,x:133,y:1438,w:44,h:62},
    {id:12,x:133,y:1500,w:44,h:62},
    {id:11,x:133,y:1562,w:44,h:62},
    {id:10,x:133,y:1624,w:44,h:62},
    {id:9,x:133,y:1686,w:44,h:62},
    {id:8,x:133,y:1748,w:44,h:62},

    {id:26,x:841,y:1164,w:43,h:62},
    {id:27,x:841,y:1226,w:43,h:62},
    {id:28,x:841,y:1411,w:43,h:62},
    {id:29,x:841,y:1473,w:43,h:62},
    {id:30,x:841,y:1656,w:43,h:62},
    {id:31,x:841,y:1718,w:43,h:62},
    {id:32,x:841,y:1780,w:43,h:62},

    {id:33,x:948,y:1780,w:44,h:62},
    {id:34,x:948,y:1718,w:44,h:62},
    {id:35,x:948,y:1656,w:44,h:62},
    {id:36,x:948,y:1473,w:44,h:62},
    {id:37,x:948,y:1411,w:44,h:62},
    {id:38,x:948,y:1226,w:44,h:62},
    {id:39,x:948,y:1164,w:44,h:62},

    {id:40,x:948,y:980,w:44,h:62},
    {id:41,x:948,y:918,w:44,h:62},
    {id:42,x:948,y:856,w:44,h:62},
    {id:43,x:948,y:794,w:44,h:62},

    {id:44,x:1661,y:607,w:43,h:62},
    {id:45,x:1661,y:669,w:43,h:62},
    {id:46,x:1661,y:731,w:43,h:62},
    {id:47,x:1661,y:1014,w:43,h:62},
    {id:48,x:1661,y:1076,w:43,h:62},
    {id:49,x:1661,y:1138,w:43,h:62},
    {id:50,x:1661,y:1200,w:43,h:62},
    {id:51,x:1661,y:1262,w:43,h:62},
    {id:52,x:1661,y:1375,w:43,h:62},
    {id:53,x:1661,y:1437,w:43,h:62},
    {id:54,x:1661,y:1499,w:43,h:62},
    {id:55,x:1661,y:1561,w:43,h:62},
    {id:56,x:1661,y:1623,w:43,h:62},
    {id:57,x:1661,y:1685,w:43,h:62},

    {id:64,x:1184,y:1850,w:62,h:43},
    {id:63,x:1246,y:1850,w:62,h:43},
    {id:62,x:1308,y:1850,w:62,h:43},
    {id:61,x:1370,y:1850,w:62,h:43},
    {id:60,x:1432,y:1850,w:62,h:43},
    {id:59,x:1494,y:1850,w:62,h:43},
    {id:58,x:1556,y:1850,w:62,h:43}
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

  function escapeDirectoryText(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[character]);
  }

  // Display approved bookings in the directory.
  function renderBookedDirectory(data) {
    const list = document.getElementById("booked-exhibitors-list");
    const count = document.getElementById("booked-exhibitor-count");

    if (!list || !count) return;

    const booked = data
      .filter(stand => stand.status === "booked")
      .sort((a, b) =>
        Number(a.stand_number) - Number(b.stand_number)
      );

    count.textContent = booked.length +
      (booked.length === 1 ? " exhibitor" : " exhibitors");

    if (booked.length === 0) {
      list.innerHTML =
        '<p class="directory-empty">No exhibitors have booked yet.</p>';
      return;
    }

    list.innerHTML = booked.map(stand => {
      const number = Number(stand.stand_number);
      const organisation = escapeDirectoryText(
        stand.organisation_name || "Organisation not provided"
      );

      return `
        <button
          type="button"
          class="booked-exhibitor-row"
          data-stand-number="${number}"
        >
          <span class="directory-stand-number">
            Stand ${number}
          </span>

          <span class="directory-organisation">
            ${organisation}
          </span>

          <span class="directory-status">Booked</span>
        </button>
      `;
    }).join("");
  }

  function highlightElement(element) {
    if (!element) return;

    element.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

    element.classList.add("directory-highlight");

    setTimeout(() => {
      element.classList.remove("directory-highlight");
    }, 2000);
  }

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

      renderBookedDirectory(data);

      data.forEach(stand => {
        const number = Number(stand.stand_number);
        const button = buttons[number];

        if (!button) return;

        const status = stand.status || "available";
        const organisation = stand.organisation_name || "";

        button.classList.remove(
          "available",
          "held",
          "pending",
          "booked"
        );

        button.classList.add(status);
        button.replaceChildren();

        // Stand number.
        const numberLabel = document.createElement("span");
        numberLabel.className = "booking-stand-number";
        numberLabel.textContent = number;
        button.appendChild(numberLabel);

        // Organisation name inside booked stands.
        if (status === "booked" && organisation) {
          const organisationLabel = document.createElement("span");
          organisationLabel.className = "booking-stand-organisation";
          organisationLabel.textContent = organisation;
          button.appendChild(organisationLabel);
        }

        const organisationText = organisation
          ? " - " + organisation
          : "";

        button.title =
          "Stand " + number + " - " + status + organisationText;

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

    const remaining =
      new Date(hold.expiresAt).getTime() - Date.now();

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

    const organisation =
      document.getElementById("booking-organisation").value.trim();

    const contact =
      document.getElementById("booking-contact").value.trim();

    const email =
      document.getElementById("booking-email").value.trim();

    const phone =
      document.getElementById("booking-phone").value.trim();

    const comments =
      document.getElementById("booking-comments").value.trim();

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

        button.style.left =
          (stand.x / IMAGE_WIDTH * 100) + "%";

        button.style.top =
          (stand.y / IMAGE_HEIGHT * 100) + "%";

        button.style.width =
          (stand.w / IMAGE_WIDTH * 100) + "%";

        button.style.height =
          (stand.h / IMAGE_HEIGHT * 100) + "%";

        button.addEventListener("click", function (event) {
          event.stopPropagation();

          // Clicking a booked stand highlights its directory entry.
          if (button.classList.contains("booked")) {
            const entry = document.querySelector(
              '.booked-exhibitor-row[data-stand-number="' +
              stand.id + '"]'
            );

            if (entry) {
              highlightElement(entry);
            }

            return;
          }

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

      // Clicking a directory entry highlights its floorplan stand.
      const directory = document.getElementById("booked-exhibitors-list");

      if (directory) {
        directory.addEventListener("click", function (event) {
          const entry = event.target.closest(
            ".booked-exhibitor-row"
          );

          if (!entry) return;

          const number = Number(entry.dataset.standNumber);
          const standButton = buttons[number];

          if (standButton) {
            highlightElement(standButton);
          }
        });
      }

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
