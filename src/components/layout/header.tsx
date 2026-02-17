import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "@/features/auth/stores/auth-store";
import { useLogout } from "@/features/auth/hooks/use-logout";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  LogOut,
  Package,
  UserCog,
  ShoppingCart,
  PackageSearch,
  ShoppingBag,
} from "lucide-react";

import i18n from "i18next";

export function Header() {
  const { t } = useTranslation(["common", "auth"]);
  const { user } = useAuthStore();
  const { mutate: logout, isPending } = useLogout();
  const navigate = useNavigate();
  const isRTL = i18n.dir() === "rtl";
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);

  const getInitials = (name: string) => {
    if (!name) return "CX";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <header className="flex h-16 items-center justify-between border-b bg-background px-6">
      <div className="flex items-center gap-6">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Package className="h-5 w-5" />
          </span>
          <span className="text-base font-semibold text-foreground">
            {t("common:storefront_name")}
          </span>
        </Link>
      </div>
    </header>
  );
}
