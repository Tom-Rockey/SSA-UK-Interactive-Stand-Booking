
(function () {
  const PROJECT_URL = "https://gzmtnkzosqpfcuwkxbvu.supabase.co";
  const PUBLISHABLE_KEY = "sb_publishable_FExLHMq3TzSW-l_ObxRpVA_PU-PIOin";

  async function updateAvailabilityCounts() {
    const updated = document.getElementById("availability-last-updated");

    if (!updated) return;

    try {
      const response = await fetch(
        PROJECT_URL + "/rest/v1/stands?select=stand_number,status",
        {
          headers: {
            "apikey": PUBLISHABLE_KEY,
            "Authorization": "Bearer " + PUBLISHABLE_KEY
          }
        }
      );

      if (!response.ok) {
        throw new Error("Unable to retrieve stand availability");
      }

      const stands = await response.json();

      const counts = {
        available: 0,
        held: 0,
        pending: 0,
        booked: 0
      };

      stands.forEach(function (stand) {
        const status = stand.status || "available";

        if (Object.prototype.hasOwnProperty.call(counts, status)) {
          counts[status]++;
        }
      });

      document.getElementById("count-available").textContent = counts.available;
      document.getElementById("count-held").textContent = counts.held;
      document.getElementById("count-pending").textContent = counts.pending;
      document.getElementById("count-booked").textContent = counts.booked;

      updated.textContent = "Updated " + new Date().toLocaleTimeString();

    } catch (error) {
      console.error("Availability error:", error);
      updated.textContent = "Availability unavailable";
    }
  }

  updateAvailabilityCounts();

  if (!window.bookingAvailabilityTimer) {
    window.bookingAvailabilityTimer = setInterval(
      updateAvailabilityCounts,
      10000
    );
  }
})();
