export interface RouteTitleEntry {
  prefix: string;
  title: string;
}

export const ROUTE_TITLES: RouteTitleEntry[] = [
  { prefix: "/admin", title: "Admin Dashboard - Speedyy" },
  { prefix: "/vendor", title: "Vendor Dashboard - Speedyy" },
  { prefix: "/login", title: "Sign In - Speedyy" },
  { prefix: "/forgot-password", title: "Forgot Password - Speedyy" },
  { prefix: "/verify-otp", title: "Verify OTP - Speedyy" },
  { prefix: "/reset-password", title: "Reset Password - Speedyy" },
  { prefix: "/about-us", title: "About Us - Speedyy" },
  { prefix: "/contact-us", title: "Contact Us - Speedyy" },
  { prefix: "/terms-and-conditions", title: "Terms & Conditions - Speedyy" },
  { prefix: "/privacy-policy", title: "Privacy Policy - Speedyy" },
  { prefix: "/pricing", title: "Pricing - Speedyy" },
  { prefix: "/refund-policy", title: "Cancellation & Refund Policy - Speedyy" },
];

export const DEFAULT_TITLE = "Speedyy";

export function resolveRouteTitle(pathname: string, role?: string): string {
  const matched = [...ROUTE_TITLES]
    .sort((a, b) => b.prefix.length - a.prefix.length)
    .find((item) => pathname.startsWith(item.prefix));

  if (matched) return matched.title;

  const normalizedRole = role?.toLowerCase();
  if (normalizedRole === "superadmin" || normalizedRole === "admin") {
    return "Admin Dashboard - Speedyy";
  }
  if (normalizedRole === "vendor") {
    return "Vendor Dashboard - Speedyy";
  }

  return DEFAULT_TITLE;
}
