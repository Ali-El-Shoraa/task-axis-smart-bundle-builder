import { Avatar } from "antd";
import { ThemeToggle } from "./ThemeToggle";
import { Link } from "react-router-dom";
import { UserOutlined } from "@ant-design/icons";
import { memo, useRef } from "react";
import { useMobile } from "../../../hooks/use-mobile";
import { SearchComponent } from "./search/SearchComponent";
import ShoppingCartSidebar from "./ShoppingCartSidebar";
import { environment } from "../../../environment/environment";

const Header = () => {
  const isMobile = useMobile();
  const searchRef = useRef<HTMLDivElement>(null);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur">
      <div className="mx-auto container px-5 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 font-bold text-lg shrink-0"
        >
          {/* <div className="w-8 h-8 bg-primary rounded-lg" /> */}
          {environment.logo_header}
        </Link>

        {/* Search (Desktop) */}
        <div
          className="flex-1 max-w-xl hidden md:block relative"
          ref={searchRef}
        >
          <SearchComponent />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 shrink-0">
          <ThemeToggle />

          <ShoppingCartSidebar />

          <button className="p-2 rounded-xl hover:bg-muted transition">
            <Avatar size="small" icon={<UserOutlined />} />
          </button>
        </div>
      </div>

      {/* Mobile Search */}
      {isMobile && (
        <div className="px-4 pb-3 relative" ref={searchRef}>
          <SearchComponent />
        </div>
      )}
    </header>
  );
};

export default memo(Header);
