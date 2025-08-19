export const useCalendly = () => {
  const openCalendlyPopup = () => {
    if (process.client && window.Calendly) {
      window.Calendly.initPopupWidget({
        url: "https://calendly.com/saharhage/1-1-free-consultation-web-development-services",
      });
    }
  };

  return {
    openCalendlyPopup,
  };
};
