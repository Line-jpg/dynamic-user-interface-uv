"use client";
/* eslint-disable @next/next/no-img-element */
import { Fragment } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Svg from "./Svg";
import { useUv } from "./UvContext";
import styles from "./Navbar.module.css";

const items = [
  { href: "/", label: "UV-indeks", icon: "nav-indeks" },
  { href: "/sunsafety", label: "Solsikkerhed", icon: "nav-solhat" },
  { href: "/settings", label: "Indstillinger", icon: "nav-settings" },
  { href: "/about", label: "Information", icon: "nav-info" },
];

function Icon({ icon, active }) {
  const name = active ? `${icon}-active` : icon;
  if (icon === "nav-solhat") {
    return (
      <span className={styles.sunHatIcon}>
        {active ? (
          <span className={styles.sunHatActiveArt}>
            <Svg name={name} layout="block" />
          </span>
        ) : (
          <Svg name={name} />
        )}
      </span>
    );
  }
  if (icon === "nav-settings") {
    return (
      <span className={styles.settingsIcon}>
        <span className={styles.settingsIconArea}>
          <span
            className={active ? styles.settingsActiveArt : styles.settingsArt}
          >
            <Svg name={name} layout="block" />
          </span>
        </span>
      </span>
    );
  }
  return (
    <span className={styles.icon}>
      <Svg name={name} />
    </span>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const { uv } = useUv();
  const uvIndex = uv === null ? null : Math.round(uv);
  const smiley =
    uvIndex === null || uvIndex <= 2
      ? "green"
      : uvIndex <= 5
        ? "yellow"
        : uvIndex <= 7
          ? "orange"
          : uvIndex <= 10
            ? "red"
            : "purple";
  return (
    <div className={styles.navigationContainer}>
      <nav className={styles.navigation} aria-label="Hovednavigation">
        {items.map((item) => {
          const active = pathname === item.href;
          return (
            <Fragment key={item.href}>
              {item.href === "/settings" && (
                <span className={styles.smileySlot} aria-hidden="true" />
              )}
              <Link
                href={item.href}
                aria-label={item.label}
                title={item.label}
                aria-current={active ? "page" : undefined}
                className={styles.navigationLink}
              >
                <Icon icon={item.icon} active={active} />
              </Link>
            </Fragment>
          );
        })}
      </nav>
      <span className={styles.smileyTab} aria-hidden="true" />
      <img
        className={styles.smiley}
        src={`/figma/nav-smiley-${smiley}.svg`}
        width="90.72"
        height="60.75"
        alt="UV-indeks smiley"
        aria-hidden="true"
      />
    </div>
  );
}
