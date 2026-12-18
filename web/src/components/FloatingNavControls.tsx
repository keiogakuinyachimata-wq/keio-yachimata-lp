"use client";

import { useEffect, useRef, useState } from "react";

interface SectionNavItem {
  id: string;
  label: string;
}

const SECTION_ITEMS: SectionNavItem[] = [
  { id: "keio-empathy", label: "こんなお悩み・不安に" },
  { id: "keio-quick-info", label: "基本情報・指導方針" },
  { id: "keio-spiral", label: "四つ葉スパイラル" },
  { id: "keio-formats", label: "指導形態・サポート" },
  { id: "keio-tuition", label: "授業料一覧" },
  { id: "keio-exam-calendar", label: "テスト・入試日程" },
  { id: "keio-notices", label: "お知らせ" },
  { id: "keio-access", label: "アクセス・無料相談" },
];

export function FloatingNavControls() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("keio-empathy");
  const menuWrapRef = useRef<HTMLDivElement | null>(null);

  // 現在閲覧中のセクションを軽量 IntersectionObserver で検知
  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      return;
    }

    const targets = SECTION_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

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
  }, []);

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

  const activeLabel =
    SECTION_ITEMS.find((item) => item.id === activeId)?.label ?? "トップ";

  return (
    <>
      {/* 右下クイックメニュー（開閉式・PC/スマホ共通） */}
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
              {SECTION_ITEMS.map((item) => {
                const isCurrent = item.id === activeId;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`keio-fab-link ${isCurrent ? "is-current" : ""}`}
                      onClick={() => setMenuOpen(false)}
                    >
                      <span>{item.label}</span>
                      <span className="keio-fab-arrow" aria-hidden="true">
                        →
                      </span>
                    </a>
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
        <a href="#keio-tuition" className="keio-sp-bottom-btn">
          <span className="keio-sp-bottom-sub" aria-hidden="true">
            ¥
          </span>
          <span>料金・コース</span>
        </a>
        <a href="#keio-exam-calendar" className="keio-sp-bottom-btn">
          <span className="keio-sp-bottom-sub" aria-hidden="true">
            時
          </span>
          <span>時間帯</span>
        </a>
        <a href="#keio-notices" className="keio-sp-bottom-btn">
          <span className="keio-sp-bottom-sub" aria-hidden="true">
            知
          </span>
          <span>お知らせ</span>
        </a>
        <a
          href="#keio-access"
          className="keio-sp-bottom-btn keio-sp-bottom-btn--cta"
        >
          <span className="keio-sp-bottom-sub" aria-hidden="true">
            ✉
          </span>
          <span>体験・相談</span>
        </a>
      </nav>
    </>
  );
}
