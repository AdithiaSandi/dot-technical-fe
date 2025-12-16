import React from "react";
import type { ReactNode } from "react";
import styles from "./Layout.module.css";
import { useAuth } from "../../context/useAuth";
import { Button } from "../Button/Button";

interface LayoutProps {
  children: ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user, logout } = useAuth();

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <nav className={styles.nav}>
          <div className={styles.logo}>TaskMaster</div>
          {user && (
            <div className={styles.userSection}>
              <span className={styles.username}>Hi, {user.username}</span>
              <Button
                variant="secondary"
                onClick={logout}
                style={{ padding: "0.4rem 0.8rem", fontSize: "0.8rem" }}
              >
                Logout
              </Button>
            </div>
          )}
        </nav>
      </header>

      <main className={styles.main}>{children}</main>

      <footer className={styles.footer}>
        © {new Date().getFullYear()} TaskMaster. Simple & Effective.
      </footer>
    </div>
  );
};
