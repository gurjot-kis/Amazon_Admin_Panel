import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  LuLayoutDashboard,
  LuUserRound,
  LuLogOut,
  LuX,
  LuPackage,
  LuStore,
  LuTicketPercent,
  LuImages,
  LuChevronDown,
  LuShoppingCart,
  LuList,
  LuShoppingBag,
  LuUsers,
} from "react-icons/lu";

import speedyyLogo from "../../assets/vendor_sidebar_logo.svg";
import { getStoredUser, clearAuthSession } from "../../utils/auth";
import { resolveMediaUrl } from "../../config/api";
import { VENDOR_ROUTES, ROUTES } from "../../routes";
import { useAppDispatch } from "../../store/hooks";
import { logout } from "../../features/auth/authSlice";
import { clearRole } from "../../features/auth/roleSlice";
import { useLayout } from "../LayoutContext";
import "../../styles/VendorSidebar.css";
import { baseApi } from "../../store/api/baseApi";

interface NavSubItem {
  id: string;
  label: string;
  path: string;
  activePaths: string[];
  icon?: React.ReactElement;
}

interface NavItem {
  id: string;
  label: string;
  path?: string;
  activePaths?: string[];
  icon: React.ReactElement;
  children?: NavSubItem[];
}

interface StoredUser {
  name?: string;
  email?: string;
  profilePicture?: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    id: "Dashboard",
    label: "Dashboard",
    path: VENDOR_ROUTES.dashboard,
    activePaths: [VENDOR_ROUTES.dashboard],
    icon: <LuLayoutDashboard size={20} />,
  },
  {
    id: "Profile",
    label: "Profile",
    path: VENDOR_ROUTES.profile,
    activePaths: [VENDOR_ROUTES.profile],
    icon: <LuUserRound size={20} />,
  },
  {
    id: "Product",
    label: "Products",
    path: VENDOR_ROUTES.products,
    activePaths: [VENDOR_ROUTES.products],
    icon: <LuPackage size={20} />,
  },
  {
    id: "Stores",
    label: "Stores",
    path: VENDOR_ROUTES.stores,
    activePaths: [VENDOR_ROUTES.stores],
    icon: <LuStore size={20} />,
  },
  {
    id: "Coupons",
    label: "Coupons",
    path: VENDOR_ROUTES.couponList,
    activePaths: [VENDOR_ROUTES.couponList],
    icon: <LuTicketPercent size={20} />,
  },
  {
    id: "Orders",
    label: "Orders",
    path: VENDOR_ROUTES.orders,
    activePaths: [VENDOR_ROUTES.orders],
    icon: <LuPackage size={20} />,
  },
  {
    id: "Banners",
    label: "Banners",
    path: VENDOR_ROUTES.banners,
    activePaths: [VENDOR_ROUTES.banners],
    icon: <LuImages size={20} />,
  },

  {
    id: "POS",
    label: "POS",
    icon: <LuShoppingCart size={20} />,
    children: [
      {
        id: "pos-product-listing",
        label: "Product listing",
        path: VENDOR_ROUTES.posProductListing,
        activePaths: [VENDOR_ROUTES.posProductListing],
        icon: <LuList size={18} />,
      },
      {
        id: "pos-cart",
        label: "Cart",
        path: VENDOR_ROUTES.posCart,
        activePaths: [VENDOR_ROUTES.posCart],
        icon: <LuShoppingBag size={18} />,
      },
      {
        id: "pos-customers",
        label: "Customer list",
        path: VENDOR_ROUTES.posCustomers,
        activePaths: [VENDOR_ROUTES.posCustomers, "/vendor/pos/customers/"],
        icon: <LuUsers size={18} />,
      },
    ],
  },

  // {
  //   id: "Support",
  //   label: "Support",
  //   path: VENDOR_ROUTES.support,
  //   activePaths: [VENDOR_ROUTES.support],
  //   icon: <LuLifeBuoy size={20} />,
  // },
];

export default function VendorSidebar(): React.ReactElement {
  const user = getStoredUser() as StoredUser | null;
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { pathname } = useLocation();
  const { isSidebarOpen, setIsSidebarOpen } = useLayout();

  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});

  useEffect(() => {
    NAV_ITEMS.forEach((item) => {
      if (item.children) {
        const isChildActive = item.children.some((child) =>
          child.activePaths.some((p) => pathname.startsWith(p)),
        );
        if (isChildActive) {
          setOpenMenus((prev) => ({ ...prev, [item.id]: true }));
        }
      }
    });
  }, [pathname]);

  const toggleSubMenu = (menuId: string) => {
    setOpenMenus((prev) => ({ ...prev, [menuId]: !prev[menuId] }));
  };

  const handleNavClick = (path: string) => {
    navigate(path);
    if (window.innerWidth < 992) {
      setIsSidebarOpen(false);
    }
  };

  const handleLogout = () => {
    dispatch(baseApi.util.resetApiState());
    dispatch(logout());
    dispatch(clearRole());
    clearAuthSession();
    navigate(ROUTES.login, { replace: true });
  };

  return (
    <>
      {/* Mobile Backdrop */}
      <div
        className={`vendor-sidebar-backdrop ${isSidebarOpen ? "vendor-sidebar-backdrop-visible" : ""}`}
        onClick={() => setIsSidebarOpen(false)}
      />

      <aside
        className={`vendor-sidebar-container ${isSidebarOpen ? "vendor-sidebar-open" : ""}`}
      >
        {/* Brand / Close Header */}
        <div className="vendor-sidebar-brand-header">
          <div className="vendor-sidebar-brand-logo">
            <img
              src={speedyyLogo}
              alt="Speedyy"
              className="vendor-sidebar-logo-img"
            />
          </div>
          <button
            type="button"
            className="vendor-sidebar-close-btn d-lg-none"
            onClick={() => setIsSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <LuX size={20} />
          </button>
        </div>

        {/* User Card */}
        <div className="vendor-sidebar-user-card">
          <div className="vendor-sidebar-avatar-wrapper">
            {user?.profilePicture ? (
              <img
                src={resolveMediaUrl(user.profilePicture)}
                alt={user?.name || "Vendor Avatar"}
                className="vendor-sidebar-avatar-img"
              />
            ) : (
              <div className="vendor-sidebar-avatar-fallback">
                {user?.name ? user.name.charAt(0).toUpperCase() : "V"}
              </div>
            )}
            <span className="vendor-sidebar-status-badge" />
          </div>
          <div className="vendor-sidebar-user-info">
            <p className="vendor-sidebar-user-name">
              {user?.name || "Vendor Partner"}
            </p>
            <p className="vendor-sidebar-user-role">
              {user?.email || "vendor@domain.com"}
            </p>
          </div>
        </div>

        {/* Navigation Section */}
        <div className="vendor-sidebar-nav-wrapper">
          <span className="vendor-sidebar-nav-heading">
            Vendor Control Panel
          </span>
          <nav className="vendor-sidebar-nav-list">
            {NAV_ITEMS.map((item) => {
              if (item.children && item.children.length > 0) {
                const isOpen = !!openMenus[item.id];
                const isParentActive = item.children.some((child) =>
                  child.activePaths.some((p) => pathname.startsWith(p)),
                );

                return (
                  <div key={item.id} className="vendor-sidebar-dropdown-group">
                    <button
                      type="button"
                      className={`vendor-sidebar-nav-item vendor-sidebar-parent-item ${
                        isParentActive ? "vendor-sidebar-parent-active" : ""
                      }`}
                      onClick={() => toggleSubMenu(item.id)}
                    >
                      <span className="vendor-sidebar-nav-icon">{item.icon}</span>
                      <span className="vendor-sidebar-nav-label">{item.label}</span>
                      <LuChevronDown
                        size={16}
                        className={`vendor-sidebar-arrow-icon ${isOpen ? "vendor-sidebar-arrow-open" : ""}`}
                      />
                    </button>

                    {isOpen && (
                      <div className="vendor-sidebar-submenu-list">
                        {item.children.map((child) => {
                          const isChildActive = child.activePaths.some((p) =>
                            pathname.startsWith(p),
                          );
                          return (
                            <button
                              key={child.id}
                              type="button"
                              className={`vendor-sidebar-submenu-item ${
                                isChildActive
                                  ? "vendor-sidebar-submenu-item-active"
                                  : ""
                              }`}
                              onClick={() => handleNavClick(child.path)}
                            >
                              {child.icon && (
                                <span className="vendor-sidebar-submenu-icon">
                                  {child.icon}
                                </span>
                              )}
                              <span>{child.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              const isActive = item.activePaths?.some((p) =>
                pathname.startsWith(p),
              );
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`vendor-sidebar-nav-item ${isActive ? "vendor-sidebar-nav-item-active" : ""}`}
                  onClick={() => item.path && handleNavClick(item.path)}
                >
                  <span className="vendor-sidebar-nav-icon">{item.icon}</span>
                  <span className="vendor-sidebar-nav-label">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer Actions */}
        <div className="vendor-sidebar-footer">
          <button
            type="button"
            className="vendor-sidebar-logout-btn"
            onClick={handleLogout}
          >
            <LuLogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
