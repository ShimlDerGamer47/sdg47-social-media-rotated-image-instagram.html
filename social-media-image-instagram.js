document.addEventListener("DOMContentLoaded", () => {
  try {
    const html = document.documentElement;
    const body = document.body;

    const fontFamilyVar = "--font-family-var";
    const robotoBold = getComputedStyle(html)
      .getPropertyValue(fontFamilyVar)
      .trim();

    const copy = "copy";
    const dragstart = "dragstart";
    const keydwon = "keydown";
    const select = "select";

    const none = "none";
    const def = "default";

    (function bodyToken() {
      const eventArray = [copy, dragstart, keydwon, select];

      eventArray.forEach((event) => {
        if (!event) return;

        body.addEventListener(event, (e) => e.preventDefault());
      });

      if (robotoBold) {
        Object.assign(body.style, {
          fontFamily: robotoBold,
          webkitUserSelect: none,
          userSelect: none,
          cursor: def,
          pointerEvents: none,
        });
      }
    })();

    const socialMediaImageInstagramDiv =
      document.getElementById("socialMediaImageInstagramContainerId") ||
      document.querySelector("#socialMediaImageInstagramContainerId");
    const socialMediaImageInstagram =
      document.getElementById("socialMediaImageInstagramId") ||
      document.querySelector("#socialMediaImageInstagramId");

    (function elementToken() {
      const elementArray = [
        socialMediaImageInstagramDiv,
        socialMediaImageInstagram,
      ];
      const eventArray = [copy, dragstart, keydwon, select];

      elementArray.forEach((element) => {
        if (!element) return;

        eventArray.forEach((event) => {
          if (!event) return;

          element.addEventListener(event, (e) => e.preventDefault());
        });
      });

      elementArray.filter(Boolean).forEach((element) => {
        if (!element) return;

        if (robotoBold) {
          Object.assign(element.style, {
            fontFamily: robotoBold,
            webkitUserSelect: none,
            userSelect: none,
            cursor: def,
            pointerEvents: none,
          });
        }
      });
    })();
  } catch (error) {
    console.error("Haupt-Fehler:", error);
  }
});
