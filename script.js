document.addEventListener("click", (event) => {
  const nav = document.querySelector(".site-nav");
  const toggle = document.querySelector("#nav-toggle");

  if (
    toggle &&
    toggle.checked &&
    nav &&
    !nav.contains(event.target) &&
    !event.target.closest(".menu-button")
  ) {
    toggle.checked = false;
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  const toggle = document.querySelector("#nav-toggle");
  if (toggle?.checked) toggle.checked = false;
});

const workDialog = document.querySelector("#work-dialog");

if (workDialog) {
  const dialogTitle = workDialog.querySelector("#dialog-title");
  const dialogDescription = workDialog.querySelector("#dialog-description");
  const dialogYear = workDialog.querySelector("#dialog-year");
  const dialogTools = workDialog.querySelector("#dialog-tools");
  const closeButton = workDialog.querySelector(".dialog-close");

  document.querySelectorAll(".work-detail-button").forEach((button) => {
    button.addEventListener("click", () => {
      const work = button.closest(".work-item");

      if (!work) return;

      dialogTitle.textContent = work.dataset.title || "";
      dialogDescription.textContent = work.dataset.description || "";
      dialogYear.textContent = work.dataset.year || "未記載";
      dialogTools.textContent = work.dataset.tools || "未記載";

      workDialog.showModal();
    });
  });

  closeButton?.addEventListener("click", () => {
    workDialog.close();
  });

  workDialog.addEventListener("click", (event) => {
    if (event.target === workDialog) {
      workDialog.close();
    }
  });

  workDialog.addEventListener("cancel", () => {
    workDialog.close();
  });
}

const desktopPreviews = document.querySelectorAll(".pc-preview");

if (desktopPreviews.length) {
  const updateDesktopPreviews = () => {
    desktopPreviews.forEach((preview) => {
      const iframe = preview.querySelector("iframe");
      if (!iframe) return;

      const scale = preview.clientWidth / 1280;
      iframe.style.transform = `scale(${scale})`;
    });
  };

  updateDesktopPreviews();
  window.addEventListener("resize", updateDesktopPreviews);
}
