import type { ReactNode } from "react";
import "./Layout.css";

interface LayoutProps {
  header: ReactNode;
  sidebar?: ReactNode;
  children: ReactNode;
}

export function Layout({ header, sidebar, children }: LayoutProps) {
  return (
    <div className="layout-shell">
      <header className="layout__topbar">
        <div className="layout__topbar-inner">{header}</div>
      </header>
      <div className={sidebar ? "layout__body" : "layout__body layout__body--single"}>
        <main className="layout__main">{children}</main>
        {sidebar && <aside className="layout__sidebar">{sidebar}</aside>}
      </div>
    </div>
  );
}
