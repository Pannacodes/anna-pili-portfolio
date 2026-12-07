import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router";

/**
 * Scrolls to the top whenever you open a new page.
 * The browser's own back/forward buttons are left alone, so going back
 * returns you to where you were (e.g. the project card you clicked).
 */
function ScrollToTop() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType !== "POP") {
      window.scrollTo(0, 0);
    }
  }, [pathname, navigationType]);

  return null;
}

export default ScrollToTop;
