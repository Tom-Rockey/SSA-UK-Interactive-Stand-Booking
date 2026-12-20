
(function () {
  const PROJECT_URL = "https://gzmtnkzosqpfcuwkxbvu.supabase.co";
  const PUBLISHABLE_KEY = "sb_publishable_FExLHMq3TzSW-l_ObxRpVA_PU-PIOin";

  const IMAGE_WIDTH = 1829;
  const IMAGE_HEIGHT = 1944;

  const stands = [
    {id:"7",x:252.5,y:1822.5,w:60.7,h:41.0},
    {id:"6",x:313.2,y:1822.5,w:60.7,h:41.0},
    {id:"5",x:373.9,y:1822.5,w:60.7,h:41.0},
    {id:"4",x:434.6,y:1822.5,w:60.7,h:41.0},
    {id:"3",x:495.4,y:1822.5,w:60.7,h:41.0},
    {id:"2",x:556.1,y:1822.5,w:60.7,h:41.0},
    {id:"1",x:616.8,y:1822.5,w:60.7,h:41.0},
    {id:"64",x:1154.5,y:1822.5,w:60.7,h:41.0},
    {id:"63",x:1215.2,y:1822.5,w:60.7,h:41.0},
    {id:"62",x:1275.9,y:1822.5,w:60.7,h:41.0},
    {id:"61",x:1336.6,y:1822.5,w:60.7,h:41.0},
    {id:"60",x:1397.4,y:1822.5,w:60.7,h:41.0},
    {id:"59",x:1458.1,y:1822.5,w:60.7,h:41.0},
    {id:"58",x:1518.8,y:1822.5,w:60.7,h:41.0},
    {id:"25",x:124.5,y:689.0,w:40.5,h:60.7},
    {id:"24",x:124.5,y:749.7,w:40.5,h:60.7},
    {id:"23",x:124.5,y:810.4,w:40.5,h:60.7},
    {id:"22",x:124.5,y:871.1,w:40.5,h:60.7},
    {id:"21",x:124.5,y:931.8,w:40.5,h:60.7},
    {id:"20",x:124.5,y:992.5,w:40.5,h:60.7},
    {id:"19",x:124.5,y:1053.2,w:40.5,h:60.7},
    {id:"18",x:124.5,y:1113.9,w:40.5,h:60.7},
    {id:"17",x:124.5,y:1174.6,w:40.5,h:60.7},
    {id:"16",x:124.5,y:1235.2,w:40.5,h:60.7},
    {id:"15",x:124.5,y:1295.9,w:40.5,h:60.7},
    {id:"14",x:124.5,y:1356.6,w:40.5,h:60.7},
    {id:"13",x:124.5,y:1417.3,w:40.5,h:60.7},
    {id:"12",x:124.5,y:1478.0,w:40.5,h:60.7},
    {id:"11",x:124.5,y:1538.7,w:40.5,h:60.7},
    {id:"10",x:124.5,y:1599.4,w:40.5,h:60.7},
    {id:"9",x:124.5,y:1660.1,w:40.5,h:60.7},
    {id:"8",x:124.5,y:1720.8,w:40.5,h:60.7},
    {id:"26",x:818.0,y:1149.5,w:41.0,h:61.0},
    {id:"27",x:818.0,y:1210.5,w:41.0,h:60.5},
    {id:"28",x:818.0,y:1392.5,w:41.0,h:61.0},
    {id:"29",x:818.0,y:1453.5,w:41.0,h:60.0},
    {id:"30",x:818.0,y:1631.5,w:41.0,h:61.0},
    {id:"31",x:818.0,y:1692.5,w:41.0,h:61.0},
    {id:"32",x:818.0,y:1753.5,w:41.0,h:60.0},
    {id:"33",x:923.5,y:1753.5,w:40.0,h:60.0},
    {id:"34",x:923.5,y:1692.5,w:40.0,h:61.0},
    {id:"35",x:923.5,y:1631.5,w:40.0,h:61.0},
    {id:"36",x:923.5,y:1453.5,w:40.0,h:60.0},
    {id:"37",x:923.5,y:1392.5,w:40.0,h:61.0},
    {id:"38",x:923.5,y:1210.5,w:40.0,h:60.5},
    {id:"39",x:923.5,y:1149.5,w:40.0,h:61.0},
    {id:"40",x:923.5,y:967.5,w:40.0,h:61.0},
    {id:"41",x:923.5,y:907.5,w:40.0,h:60.0},
    {id:"42",x:923.5,y:846.5,w:40.0,h:61.0},
    {id:"43",x:923.5,y:785.5,w:40.0,h:61.0},
    {id:"44",x:1621.5,y:604.5,w:41.0,h:61.0},
    {id:"45",x:1621.5,y:665.5,w:41.0,h:60.0},
    {id:"46",x:1621.5,y:725.5,w:41.0,h:61.0},
    {id:"47",x:1621.5,y:1003.5,w:41.0,h:60.0},
    {id:"48",x:1621.5,y:1063.5,w:41.0,h:61.0},
    {id:"49",x:1621.5,y:1124.5,w:41.0,h:61.0},
    {id:"50",x:1621.5,y:1185.5,w:41.0,h:60.0},
    {id:"51",x:1621.5,y:1245.5,w:41.0,h:61.0},
    {id:"52",x:1621.5,y:1356.5,w:41.0,h:61.0},
    {id:"53",x:1621.5,y:1417.5,w:41.0,h:60.0},
    {id:"54",x:1621.5,y:1477.5,w:41.0,h:61.0},
    {id:"55",x:1621.5,y:1538.5,w:41.0,h:61.0},
    {id:"56",x:1621.5,y:1599.5,w:41.0,h:61.0},
    {id:"57",x:1621.5,y:1660.5,w:41.0,h:60.0},

    // C stands
    {id:"C3",x:273,y:636,w:48,h:121},
    {id:"C5",x:270,y:923,w:50,h:121},
    {id:"C4",x:478,y:831,w:49,h:122},
    {id:"C6",x:447,y:1077,w:122,h:49},
    {id:"C7",x:731,y:908,w:50,h:122},
    {id:"C2",x:723,y:644,w:50,h:122},
    {id:"C8",x:1256,y:585,w:49,h:121},
    {id:"C9",x:1035,y:671,w:50,h:122},
    {id:"C10",x:1466,y:619,w:50,h:122},
    {id:"C11",x:1070,y:920,w:50,h:121},
    {id:"C14",x:1359,y:1116,w:122,h:50},

    // P stands
    {id:"P1",x:280,y:1453,w:122,h:61},
    {id:"P2",x:589,y:1394,w:122,h:59},
    {id:"P3",x:527,y:1696,w:122,h:61},
    {id:"P4",x:1085,y:1696,w:122,h:62},
    {id:"P5",x:1379,y:1306,w:122,h:61},
    {id:"P6",x:1379,y:1412,w:121,h:61},
    {id:"P7",x:1365,y:1696,w:120,h:61}
  ];

  const buttons = {};

  let initialised = false;
  let selectedStand = null;
  let submitting = false;
  let bookedStandTooltip = null;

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

  function showBookedStandTooltip(button, standNumber, organisation) {
    if (!organisation) return;

    if (!bookedStandTooltip) {
      bookedStandTooltip = document.createElement("div");
      bookedStandTooltip.id = "booked-stand-tooltip";

      Object.assign(bookedStandTooltip.style, {
        position: "fixed",
        zIndex: "999999",
        background: "#ffffff",
        color: "#202938",
        padding: "13px 18px",
        borderRadius: "9px",
        boxShadow: "0 5px 22px rgba(0,0,0,0.22)",
        border: "1px solid #dce1e8",
        fontSize: "17px",
        fontWeight: "600",
        lineHeight: "1.4",
        textAlign: "center",
        maxWidth: "280px",
        width: "max-content",
        pointerEvents: "none",
        opacity: "0",
        transform: "translate(-50%, 5px) scale(0.95)",
        transition: "opacity 0.15s ease, transform 0.15s ease"
      });

      document.body.appendChild(bookedStandTooltip);
    }

    bookedStandTooltip.replaceChildren();

    const standLabel = document.createElement("div");
    standLabel.textContent = "Stand " + standNumber;

    Object.assign(standLabel.style, {
      fontSize: "12px",
      fontWeight: "500",
      color: "#737d8b",
      marginBottom: "4px"
    });

    const organisationLabel = document.createElement("div");
    organisationLabel.textContent = organisation;

    bookedStandTooltip.appendChild(standLabel);
    bookedStandTooltip.appendChild(organisationLabel);

    const rect = button.getBoundingClientRect();

    bookedStandTooltip.style.left =
      (rect.left + rect.width / 2) + "px";

    bookedStandTooltip.style.top =
      Math.max(8, rect.top - 12) + "px";

    bookedStandTooltip.style.transform =
      "translate(-50%, -100%) scale(1)";

    bookedStandTooltip.style.opacity = "1";
  }

  function hideBookedStandTooltip() {
    if (bookedStandTooltip) {
      bookedStandTooltip.style.opacity = "0";
      bookedStandTooltip.style.transform =
        "translate(-50%, -100%) scale(0.95)";
    }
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
    selectedStand = standNumber;

    const form = document.getElementById("stand-booking-form");
    const message = document.getElementById("booking-form-message");
    const submitButton = document.getElementById("submit-stand-booking");
    const modal = document.getElementById("stand-booking-modal");

    form.reset();

    const termsCheckbox = document.getElementById("booking-accept-terms");
    if (termsCheckbox) termsCheckbox.checked = false;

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
  }

  function closeBookingForm() {
    const modal = document.getElementById("stand-booking-modal");

    if (modal) modal.style.display = "none";

    selectedStand = null;
    submitting = false;
  }

  async function submitBooking(event) {
    event.preventDefault();

    if (submitting || selectedStand === null) return;

    const standNumber = selectedStand;

    const message = document.getElementById("booking-form-message");
    const submitButton = document.getElementById("submit-stand-booking");

    const organisation = document.getElementById("booking-organisation").value.trim();
    const contact = document.getElementById("booking-contact").value.trim();
    const email = document.getElementById("booking-email").value.trim();
    const phone = document.getElementById("booking-phone").value.trim();
    const comments = document.getElementById("booking-comments").value.trim();
    const termsCheckbox = document.getElementById("booking-accept-terms");

    if (!termsCheckbox || !termsCheckbox.checked) {
      message.textContent =
        "Please confirm that you have read and accepted the Exhibition Terms and Conditions.";
      message.style.color = "red";

      if (termsCheckbox) termsCheckbox.focus();

      return;
    }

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
            p_organisation_name: organisation,
            p_contact_name: contact,
            p_email: email,
            p_phone: phone,
            p_comments: comments,
            p_accepted_terms: true
          })
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || result.details || "Your booking could not be submitted."
        );
      }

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

        button.style.left = (stand.x / IMAGE_WIDTH * 100) + "%";
        button.style.top = (stand.y / IMAGE_HEIGHT * 100) + "%";
        button.style.width = (stand.w / IMAGE_WIDTH * 100) + "%";
        button.style.height = (stand.h / IMAGE_HEIGHT * 100) + "%";

        button.addEventListener("click", function (event) {
          event.stopPropagation();

          if (!button.classList.contains("available")) return;

          openBookingForm(stand.id);
        });

        button.addEventListener("mouseenter", function () {
          if (!button.classList.contains("booked")) return;

          const organisationLabel = button.querySelector(
            ".booking-stand-organisation"
          );

          if (organisationLabel) {
            showBookedStandTooltip(
              button,
              stand.id,
              organisationLabel.textContent
            );
          }
        });

        button.addEventListener("mouseleave", function () {
          hideBookedStandTooltip();
        });

        buttons[stand.id] = button;
        overlay.appendChild(button);
      });

      wrapper.appendChild(overlay);

      const form = document.getElementById("stand-booking-form");
      const modal = document.getElementById("stand-booking-modal");
      const submitButton = document.getElementById("submit-stand-booking");

      // Add mandatory Exhibition Terms and Conditions acceptance
      if (!document.getElementById("booking-terms-acceptance")) {
        const termsContainer = document.createElement("div");
        termsContainer.id = "booking-terms-acceptance";
        termsContainer.style.cssText =
          "margin:18px 0 14px;padding:14px 16px;background:#f7f9fc;border:1px solid #dce3ec;border-radius:8px;";

        const termsLabel = document.createElement("label");
        termsLabel.htmlFor = "booking-accept-terms";
        termsLabel.style.cssText =
          "display:flex;align-items:flex-start;gap:12px;cursor:pointer;font-size:14px;line-height:1.5;color:#263445;";

        const termsCheckbox = document.createElement("input");
        termsCheckbox.type = "checkbox";
        termsCheckbox.id = "booking-accept-terms";
        termsCheckbox.name = "accepted_terms";
        termsCheckbox.required = true;

        // Force checkbox visibility against conflicting website CSS
        termsCheckbox.style.setProperty("display", "block", "important");
        termsCheckbox.style.setProperty("visibility", "visible", "important");
        termsCheckbox.style.setProperty("opacity", "1", "important");
        termsCheckbox.style.setProperty("appearance", "auto", "important");
        termsCheckbox.style.setProperty("-webkit-appearance", "checkbox", "important");
        termsCheckbox.style.setProperty("position", "static", "important");
        termsCheckbox.style.setProperty("width", "18px", "important");
        termsCheckbox.style.setProperty("height", "18px", "important");
        termsCheckbox.style.setProperty("min-width", "18px", "important");
        termsCheckbox.style.setProperty("margin", "3px 0 0 0", "important");
        termsCheckbox.style.setProperty("flex", "0 0 18px", "important");
        termsCheckbox.style.setProperty("cursor", "pointer", "important");

        const termsText = document.createElement("span");
        termsText.append("I confirm that I have read and accept the ");

        const termsLink = document.createElement("a");
        termsLink.href = "https://www.ssauk.com/asset/0670B29E%2D0A7D%2D4CDB%2DA854111140E8989A/";
        termsLink.target = "_blank";
        termsLink.rel = "noopener noreferrer";
        termsLink.textContent = "Exhibition Terms and Conditions";
        termsLink.style.cssText =
          "color:#1769aa;text-decoration:underline;font-weight:600;";

        termsText.appendChild(termsLink);
        termsText.append(
          ". I understand that this booking request is subject to approval by SSA UK."
        );

        termsLabel.append(termsCheckbox, termsText);
        termsContainer.appendChild(termsLabel);

        if (submitButton && submitButton.parentNode) {
          submitButton.parentNode.insertBefore(termsContainer, submitButton);
        } else {
          form.appendChild(termsContainer);
        }
      }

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
