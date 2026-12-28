"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  UNIFIED_MENU_ITEMS,
  resolveUnifiedMenuHref,
  type NavCurrentPage,
} from "@/config/navItems";

interface FloatingNavControlsProps {
  currentPage?: NavCurrentPage;
}

export function FloatingNavControls({
  currentPage = "home",
}: FloatingNavControlsProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>(
    currentPage === "inquiry" ? "keio-hqe" : UNIFIED_MENU_ITEMS[0].id
  );
  const menuWrapRef = useRef<HTMLDivElement | null>(null);

  // トップページ閲覧時のみ現在閲覧中のセクションを軽量 IntersectionObserver で検知
  useEffect(() => {
    if (currentPage !== "home") {
      setActiveId("keio-hqe");
      return;
    }
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      return;
    }

    const targets = UNIFIED_MENU_ITEMS.filter((item) => !item.href)
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top)
          );
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: 0,
      }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [currentPage]);

  // 外側クリック・Escapeキーでクイックメニューを閉じる
  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (
        menuWrapRef.current &&
        e.target instanceof Node &&
        !menuWrapRef.current.contains(e.target)
      ) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown, { passive: true });
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [menuOpen]);

  const handleScrollTop = () => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
    setMenuOpen(false);
  };

  /** 同一ページ内アンカー押下時に即時可視化＆HQE展開イベントを通知して確実に移動 */
  const handleInPageJump = (targetId: string) => {
    setMenuOpen(false);
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("keio:nav-jump", { detail: { id: targetId } })
      );
    }
  };

  const activeLabel =
    UNIFIED_MENU_ITEMS.find((item) => item.id === activeId)?.label ?? "トップ";

  const spPrefix = currentPage === "home" ? "" : "/";

  return (
    <>
      {/* 右下クイックメニュー（開閉式・ページ上部メニューと完全統一） */}
      <div className="keio-fab-menu" ref={menuWrapRef}>
        {menuOpen && (
          <div
            id="keio-fab-panel"
            className="keio-fab-panel"
            role="dialog"
            aria-label="ページ内クイックメニュー"
          >
            <div className="keio-fab-current">
              <span className="keio-fab-current-eyebrow">現在地</span>
              <span className="keio-fab-current-label">{activeLabel}</span>
            </div>
            <ul className="keio-fab-list">
              {UNIFIED_MENU_ITEMS.map((item) => {
                const isCurrent = item.id === activeId;
                const href = resolveUnifiedMenuHref(item, currentPage);
                const isHashOnly = href.startsWith("#");
                const linkClass = `keio-fab-link ${isCurrent ? "is-current" : ""} ${
                  item.accent ? "is-accent" : ""
                }`;
                return (
                  <li key={item.id}>
                    {isHashOnly ? (
                      <a
                        href={href}
                        className={linkClass}
                        onClick={() => handleInPageJump(item.id)}
                      >
                        <span>{item.label}</span>
                        <span className="keio-fab-arrow" aria-hidden="true">
                          →
                        </span>
                      </a>
                    ) : (
                      <Link
                        href={href}
                        className={linkClass}
                        onClick={() => setMenuOpen(false)}
                      >
                        <span>{item.label}</span>
                        <span className="keio-fab-arrow" aria-hidden="true">
                          →
                        </span>
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
            <button
              type="button"
              className="keio-fab-top-btn"
              onClick={handleScrollTop}
            >
              ▲ ページ上部へ戻る
            </button>
          </div>
        )}

        <button
          type="button"
          className={`keio-fab-trigger ${menuOpen ? "is-open" : ""}`}
          aria-expanded={menuOpen}
          aria-controls="keio-fab-panel"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="keio-fab-trigger-icon" aria-hidden="true">
            {menuOpen ? "×" : "≡"}
          </span>
          <span>{menuOpen ? "閉じる" : "メニュー"}</span>
        </button>
      </div>

      {/* スマホ下部固定バー（幅768px以下で常時表示） */}
      <nav
        className="keio-sp-bottom-bar"
        aria-label="スマホ下部クイックナビゲーション"
      >
        {currentPage === "home" ? (
          <>
            <a
              href="#keio-tuition"
              className="keio-sp-bottom-btn"
              onClick={() => handleInPageJump("keio-tuition")}
            >
              <span className="keio-sp-bottom-sub" aria-hidden="true">
                ¥
              </span>
              <span>料金・コース</span>
            </a>
            <a
              href="#keio-notices"
              className="keio-sp-bottom-btn"
              onClick={() => handleInPageJump("keio-notices")}
            >
              <span className="keio-sp-bottom-sub" aria-hidden="true">
                知
              </span>
              <span>お知らせ</span>
            </a>
            <a
              href="#keio-exam-calendar"
              className="keio-sp-bottom-btn"
              onClick={() => handleInPageJump("keio-exam-calendar")}
            >
              <span className="keio-sp-bottom-sub" aria-hidden="true">
                時
              </span>
              <span>時間帯・日程</span>
            </a>
            <a
              href="#keio-contact-channels"
              className="keio-sp-bottom-btn keio-sp-bottom-btn--cta"
              onClick={() => handleInPageJump("keio-contact-channels")}
            >
              <span className="keio-sp-bottom-sub" aria-hidden="true">
                ✉
              </span>
              <span>体験・相談</span>
            </a>
          </>
        ) : (
          <>
            <Link href={`${spPrefix}#keio-tuition`} className="keio-sp-bottom-btn">
              <span className="keio-sp-bottom-sub" aria-hidden="true">
                ¥
              </span>
              <span>料金・コース</span>
            </Link>
            <Link href={`${spPrefix}#keio-notices`} className="keio-sp-bottom-btn">
              <span className="keio-sp-bottom-sub" aria-hidden="true">
                知
              </span>
              <span>お知らせ</span>
            </Link>
            <Link
              href={`${spPrefix}#keio-exam-calendar`}
              className="keio-sp-bottom-btn"
            >
              <span className="keio-sp-bottom-sub" aria-hidden="true">
                時
              </span>
              <span>時間帯・日程</span>
            </Link>
            <Link
              href={`${spPrefix}#keio-contact-channels`}
              className="keio-sp-bottom-btn keio-sp-bottom-btn--cta"
            >
              <span className="keio-sp-bottom-sub" aria-hidden="true">
                ✉
              </span>
              <span>体験・相談</span>
            </Link>
          </>
        )}
      </nav>
    </>
  );
}
