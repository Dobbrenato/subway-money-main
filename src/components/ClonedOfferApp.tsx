import { useEffect, useRef } from "react";

/**
 * Mounts the cloned offer bundle (public/js/index-CKkcWsSO.js) into its own
 * detached #root container, outside of React's tree, after hydration.
 */
export function ClonedOfferApp() {
  const loaded = useRef(false);

  useEffect(() => {
    if (loaded.current) return;
    loaded.current = true;

    // The bundle's compiled CSS is unlayered and overrides the launcher's Tailwind v4 styles, so it loads only once the game starts.
    if (!document.getElementById("cloned-app-styles")) {
      const link = document.createElement("link");
      link.id = "cloned-app-styles";
      link.rel = "stylesheet";
      link.href = "/css/index-BmRJWhxq.css";
      document.head.appendChild(link);
    }

    let container = document.getElementById("root");
    if (!container) {
      container = document.createElement("div");
      container.id = "root";
      document.body.appendChild(container);
    }

    if (!document.getElementById("cloned-app-bundle")) {
      const script = document.createElement("script");
      script.type = "module";
      script.id = "cloned-app-bundle";
      script.src = "/js/index-CKkcWsSO.js";
      document.body.appendChild(script);
    }
  }, []);

  return null;
}
