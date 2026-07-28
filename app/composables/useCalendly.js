// cal.com booking popup. Loads on first click rather than on every route, so
// the embed script never costs anything to visitors who don't book.
const CAL_LINK = "sahar-satobuilds/free-consultation";
const CAL_URL = "https://cal.com/" + CAL_LINK;
const EMBED_SRC = "https://app.cal.com/embed/embed.js";

let loader = null;

const loadCal = () => {
  if (loader) return loader;

  loader = new Promise((resolve, reject) => {
    if (window.Cal) return resolve();

    const existing = document.querySelector(`script[src="${EMBED_SRC}"]`);
    if (existing) {
      existing.addEventListener("load", () => resolve());
      existing.addEventListener("error", reject);
      return;
    }

    const script = document.createElement("script");
    script.src = EMBED_SRC;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      loader = null; // allow a retry on the next click
      reject(new Error("cal.com embed failed to load"));
    };
    document.head.appendChild(script);
  });

  return loader;
};

export const useCalendly = () => {
  const openCalendlyPopup = async () => {
    if (!import.meta.client) return;

    try {
      await loadCal();

      // The embed script defines window.Cal as a queueing function.
      if (typeof window.Cal !== "function") throw new Error("Cal unavailable");

      window.Cal("init", { origin: "https://cal.com" });
      window.Cal("ui", {
        theme: "dark",
        styles: { branding: { brandColor: "#efc3ca" } },
        hideEventTypeDetails: false,
      });
      window.Cal("modal", { calLink: CAL_LINK });
    } catch (err) {
      console.error(err);
      // Never leave the click dead.
      window.open(CAL_URL, "_blank", "noopener");
    }
  };

  return { openCalendlyPopup, calUrl: CAL_URL };
};
