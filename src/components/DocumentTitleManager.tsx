import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { resolveRouteTitle } from "../config/routeTitle";
import { getStoredUser } from "../utils/auth";

export function DocumentTitleManager() {
  const { pathname } = useLocation();
  const role = (getStoredUser() as { role?: string } | null)?.role;

  useEffect(() => {
    const nextTitle = resolveRouteTitle(pathname, role);
    if (document.title !== nextTitle) {
      document.title = nextTitle;
    }
  }, [pathname, role]);

  return null;
}
