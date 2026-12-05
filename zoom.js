
(function () {
  function initialise() {
    const viewer = document.getElementById("floorplan-viewer");
    const wrapper = document.getElementById("floorplan-wrapper");

    if (!viewer || !wrapper || !wrapper.querySelector("img")) {
      return false;
    }

    if (viewer.dataset.initialised === "true") return true;
    viewer.dataset.initialised = "true";

    viewer.appendChild(wrapper);

    const image = wrapper.querySelector("img");
    const zoomIn = document.getElementById("fp-zoom-in");
    const zoomOut = document.getElementById("fp-zoom-out");
    const reset = document.getElementById("fp-zoom-reset");
    const level = document.getElementById("fp-zoom-level");
    const loading = document.getElementById("floorplan-loading");

    let zoom = 1;
    let fitScale = 1;
    let x = 0;
    let y = 0;
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let activePointerId = null;

    function update() {
      const actualScale = fitScale * zoom;

      wrapper.style.transform =
        `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${actualScale})`;

      level.textContent = Math.round(zoom * 100) + "%";
    }

    function fitFloorplan() {
      if (!image.naturalWidth || !image.naturalHeight) return;

      const availableWidth = viewer.clientWidth - 30;
      const availableHeight = viewer.clientHeight - 30;

      fitScale = Math.min(
        availableWidth / image.naturalWidth,
        availableHeight / image.naturalHeight
      );

      wrapper.style.width = image.naturalWidth + "px";
      wrapper.style.height = image.naturalHeight + "px";

      zoom = 1;
      x = 0;
      y = 0;

      loading.style.display = "none";
      update();
    }

    function changeZoom(amount) {
      zoom = Math.max(1, Math.min(5, zoom + amount));

      if (zoom === 1) {
        x = 0;
        y = 0;
      }

      update();
    }

    zoomIn.addEventListener("click", () => changeZoom(0.25));
    zoomOut.addEventListener("click", () => changeZoom(-0.25));
    reset.addEventListener("click", fitFloorplan);

    viewer.addEventListener("pointerdown", event => {
      if (event.target.closest(".booking-stand")) return;
      if (event.target.closest(".stand-modal")) return;
      if (event.target.closest("#floorplan-viewer-controls")) return;

      if (zoom <= 1) return;

      if (event.pointerType === "mouse" && event.button !== 0) return;

      dragging = true;
      activePointerId = event.pointerId;

      startX = event.clientX - x;
      startY = event.clientY - y;

      viewer.classList.add("dragging");
      viewer.setPointerCapture(event.pointerId);
    });

    viewer.addEventListener("pointermove", event => {
      if (!dragging || event.pointerId !== activePointerId) return;

      x = event.clientX - startX;
      y = event.clientY - startY;

      update();
    });

    function stopDragging(event) {
      if (
        event &&
        activePointerId !== null &&
        event.pointerId !== activePointerId
      ) return;

      dragging = false;
      activePointerId = null;
      viewer.classList.remove("dragging");
    }

    viewer.addEventListener("pointerup", stopDragging);
    viewer.addEventListener("pointercancel", stopDragging);
    viewer.addEventListener("lostpointercapture", stopDragging);

    image.addEventListener("dragstart", event => event.preventDefault());

    if (image.complete && image.naturalWidth) {
      fitFloorplan();
    } else {
      image.addEventListener("load", fitFloorplan, { once: true });
    }

    if ("ResizeObserver" in window) {
      new ResizeObserver(fitFloorplan).observe(viewer);
    } else {
      window.addEventListener("resize", fitFloorplan);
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
