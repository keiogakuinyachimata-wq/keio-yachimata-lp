"use client";

import { useEffect, useMemo, useState } from "react";
import {
  EXAM_CALENDAR_EVENTS,
  EXAM_CATEGORIES,
  JHS_SCHOOL_FILTERS,
  type ExamCategory,
  type ExamEvent,
  type JhsSchoolFilter,
} from "@/data/examCalendarData";
import { RevealSection } from "@/components/RevealSection";

const WEEKDAYS = ["日", "月", "火", "水", "木", "金", "土"];

function getCategoryClass(category: ExamEvent["category"]): string {
  switch (category) {
    case "入試本番":
      return "keio-cal-tone--exam";
    case "季節講習・塾内テスト":
      return "keio-cal-tone--keio";
    case "定期テスト対策":
      return "keio-cal-tone--study";
    case "中学 定期・実力":
      return "keio-cal-tone--jhs";
    case "高校 定期・模試":
      return "keio-cal-tone--hs";
    case "予備校・外部模試":
      return "keio-cal-tone--prep";
  }
}

/** 日本時間（Asia/Tokyo）基準で「YYYY-MM-DD」を取得（SSR/クライアント一致） */
function getTodayJstKey(): string {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

/** YYYY-MM-DD 同士の日数差（target - base）を算出 */
function diffDays(baseKey: string, targetKey: string): number {
  const [by, bm, bd] = baseKey.split("-").map(Number);
  const [ty, tm, td] = targetKey.split("-").map(Number);
  const baseUtc = Date.UTC(by, bm - 1, bd);
  const targetUtc = Date.UTC(ty, tm - 1, td);
  return Math.round((targetUtc - baseUtc) / 86_400_000);
}

function getCountdownBadge(
  todayKey: string,
  startKey: string,
  endKey?: string
): { label: string; daysLeft: number | null; tone: "soon" | "future" | "today" | "past" } {
  const daysToStart = diffDays(todayKey, startKey);
  if (daysToStart > 0) {
    return {
      label: `あと${daysToStart}日`,
      daysLeft: daysToStart,
      tone: daysToStart <= 31 ? "soon" : "future",
    };
  }
  const effectiveEnd = endKey ?? startKey;
  const daysToEnd = diffDays(todayKey, effectiveEnd);
  if (daysToEnd >= 0) {
    return { label: "本日 本番", daysLeft: 0, tone: "today" };
  }
  return { label: "実施済み", daysLeft: null, tone: "past" };
}

function formatDateKey(year: number, monthIndex: number, day: number): string {
  const m = String(monthIndex + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

function formatDisplayDate(dateStr: string, endDateStr?: string): string {
  const [y, m, d] = dateStr.split("-");
  const base = `${Number(y)}年${Number(m)}月${Number(d)}日`;
  if (!endDateStr) return base;
  const [, em, ed] = endDateStr.split("-");
  if (m === em) {
    return `${base}〜${Number(ed)}日`;
  }
  return `${base}〜${Number(em)}月${Number(ed)}日`;
}

function isDateWithinEvent(dateKey: string, event: ExamEvent): boolean {
  if (!event.endDate) return event.date === dateKey;
  return dateKey >= event.date && dateKey <= event.endDate;
}

function isEventInMonth(
  event: ExamEvent,
  year: number,
  monthIndex: number
): boolean {
  const monthStart = formatDateKey(year, monthIndex, 1);
  const lastDay = new Date(year, monthIndex + 1, 0).getDate();
  const monthEnd = formatDateKey(year, monthIndex, lastDay);
  const eventEnd = event.endDate ?? event.date;
  return event.date <= monthEnd && eventEnd >= monthStart;
}

interface ExamCalendarSectionProps {
  /** サーバー側で確定した初期日付（YYYY-MM-DD / JST）。SSR・Hydration 一致を保証 */
  initialTodayJstKey?: string;
}

export function ExamCalendarSection({
  initialTodayJstKey,
}: ExamCalendarSectionProps) {
  const fallbackKey = initialTodayJstKey ?? "2027-01-01";
  const [todayJstKey, setTodayJstKey] = useState<string>(fallbackKey);
  const [initYear, initMonth] = fallbackKey.split("-").map(Number);
  const [currentYear, setCurrentYear] = useState<number>(initYear);
  const [currentMonth, setCurrentMonth] = useState<number>(initMonth - 1);

  // マウント後にクライアントの最新日本日付へ安全に同期（日付・年跨ぎの Hydration 不一致を防止）
  useEffect(() => {
    const clientToday = getTodayJstKey();
    if (clientToday !== fallbackKey) {
      setTodayJstKey(clientToday);
      const [cy, cm] = clientToday.split("-").map(Number);
      setCurrentYear(cy);
      setCurrentMonth(cm - 1);
    }
  }, [fallbackKey]);
  const [selectedCategory, setSelectedCategory] =
    useState<ExamCategory>("すべて");
  const [selectedJhsSchool, setSelectedJhsSchool] =
    useState<JhsSchoolFilter>("すべての中学校");
  const [viewMode, setViewMode] = useState<"calendar" | "list">("calendar");
  const [selectedDateKey, setSelectedDateKey] = useState<string | null>(null);

  // カウントダウン対象（千葉県公立高校入試・共通テスト・国公立二次［前・中・後］）
  const countdownEvents = useMemo(
    () =>
      EXAM_CALENDAR_EVENTS.filter((e) => e.isCountdownTarget).sort((a, b) =>
        a.date.localeCompare(b.date)
      ),
    []
  );

  // 各中学校の「次回定期テスト初日」カウントダウン（日本時間基準で自動抽出）
  const jhsRegularCountdowns = useMemo(() => {
    const schools = JHS_SCHOOL_FILTERS.filter(
      (s): s is Exclude<JhsSchoolFilter, "すべての中学校"> =>
        s !== "すべての中学校"
    );

    return schools.map((school) => {
      const regularExams = EXAM_CALENDAR_EVENTS.filter(
        (e) =>
          e.category === "中学 定期・実力" &&
          e.jhsSchool === school &&
          e.title.includes("定期テスト")
      ).sort((a, b) => a.date.localeCompare(b.date));

      const nextExam =
        regularExams.find((e) => (e.endDate ?? e.date) >= todayJstKey) ?? null;

      // 次回定期テストに連動する対策講座（初日の1〜20日前に始まる直近2週末）を自動取得
      const relatedPreps = nextExam
        ? EXAM_CALENDAR_EVENTS.filter((e) => {
            if (e.category !== "定期テスト対策" || e.jhsSchool !== school) {
              return false;
            }
            const gap = diffDays(e.date, nextExam.date);
            return gap >= 1 && gap <= 20;
          }).sort((a, b) => a.date.localeCompare(b.date))
        : [];

      const firstPrep = relatedPreps[0] ?? null;

      return {
        school,
        nextExam,
        hasAnyPublishedRegularExam: regularExams.length > 0,
        firstPrep,
      };
    });
  }, [todayJstKey]);

  const handleJumpToEvent = (ev: ExamEvent) => {
    const [y, m] = ev.date.split("-").map(Number);
    setViewMode("calendar");
    setSelectedCategory("すべて");
    if (ev.jhsSchool) {
      setSelectedJhsSchool(ev.jhsSchool);
    }
    setCurrentYear(y);
    setCurrentMonth(m - 1);
    setSelectedDateKey(ev.date);
  };

  const filteredEvents = useMemo(() => {
    const byCategory =
      selectedCategory === "すべて"
        ? EXAM_CALENDAR_EVENTS
        : EXAM_CALENDAR_EVENTS.filter((e) => e.category === selectedCategory);
    const bySchool =
      selectedJhsSchool === "すべての中学校"
        ? byCategory
        : byCategory.filter(
            (e) =>
              (e.category !== "中学 定期・実力" &&
                e.category !== "定期テスト対策") ||
              e.jhsSchool === selectedJhsSchool
          );
    return [...bySchool].sort((a, b) => a.date.localeCompare(b.date));
  }, [selectedCategory, selectedJhsSchool]);

  const monthEvents = useMemo(
    () =>
      filteredEvents.filter((e) =>
        isEventInMonth(e, currentYear, currentMonth)
      ),
    [filteredEvents, currentYear, currentMonth]
  );

  // 月間カレンダーのセル配列を生成
  const calendarCells = useMemo(() => {
    const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const cells: Array<{
      day: number | null;
      dateKey: string | null;
      events: ExamEvent[];
    }> = [];

    for (let i = 0; i < firstDayOfWeek; i++) {
      cells.push({ day: null, dateKey: null, events: [] });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const dateKey = formatDateKey(currentYear, currentMonth, d);
      const dayEvents = monthEvents.filter((ev) =>
        isDateWithinEvent(dateKey, ev)
      );
      cells.push({ day: d, dateKey, events: dayEvents });
    }
    return cells;
  }, [currentYear, currentMonth, monthEvents]);

  // 年間リスト用：月別グルーピング
  const groupedByMonth = useMemo(() => {
    const map = new Map<string, ExamEvent[]>();
    for (const ev of filteredEvents) {
      const [y, m] = ev.date.split("-");
      const key = `${y}年 ${Number(m)}月`;
      const existing = map.get(key) ?? [];
      existing.push(ev);
      map.set(key, existing);
    }
    return Array.from(map.entries());
  }, [filteredEvents]);

  const handlePrevMonth = () => {
    setSelectedDateKey(null);
    if (currentMonth === 0) {
      setCurrentYear((y) => y - 1);
      setCurrentMonth(11);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    setSelectedDateKey(null);
    if (currentMonth === 11) {
      setCurrentYear((y) => y + 1);
      setCurrentMonth(0);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  };

  const handleGoToday = () => {
    const [y, m] = getTodayJstKey().split("-").map(Number);
    setCurrentYear(y);
    setCurrentMonth(m - 1);
    setSelectedDateKey(null);
  };

  const displayedMonthEvents = selectedDateKey
    ? monthEvents.filter((ev) => isDateWithinEvent(selectedDateKey, ev))
    : monthEvents;

  return (
    <RevealSection
      id="keio-exam-calendar"
      className="keio-lp-section"
      delayMs={40}
    >
      <div className="keio-section-head">
        <span className="keio-section-eyebrow">EXAM & MOCK CALENDAR</span>
        <h2 id="lp-calendar-heading" className="keio-lp-section-title">
          入試本番・定期テスト・模試カレンダー
        </h2>
        <p className="keio-section-lead">
          千葉県公立高校入試・大学入試（共通テスト／国公立二次［前・中・後］）、八街市内の中学校定期・実力テスト、近隣高校・予備校模試の日程と本番までの残り日数をひと目で確認できます。
        </p>
      </div>

      {/* 入試本番カウントダウンボード（日本時間基準で毎日自動更新） */}
      <div
        className="keio-countdown-board"
        role="region"
        aria-label="主要入試 本番カウントダウン"
      >
        <div className="keio-countdown-head">
          <span className="keio-countdown-eyebrow">ENTRANCE EXAM COUNTDOWN</span>
          <span className="keio-countdown-today">
            本日：{formatDisplayDate(todayJstKey)} 時点
          </span>
        </div>
        <div className="keio-countdown-grid">
          {countdownEvents.map((ev) => {
            const cd = getCountdownBadge(todayJstKey, ev.date, ev.endDate);
            return (
              <button
                key={ev.id}
                type="button"
                className={`keio-countdown-card keio-countdown-card--${cd.tone}`}
                onClick={() => handleJumpToEvent(ev)}
                aria-label={`${ev.shortTitle ?? ev.title}（${formatDisplayDate(
                  ev.date,
                  ev.endDate
                )}）：${cd.label}。クリックでカレンダーを表示`}
              >
                <span className="keio-countdown-name">
                  {ev.shortTitle ?? ev.title}
                </span>
                <span className="keio-countdown-value">
                  {cd.daysLeft !== null && cd.daysLeft > 0 ? (
                    <>
                      <span className="keio-countdown-prefix">本番まであと</span>
                      <strong className="keio-countdown-num">
                        {cd.daysLeft}
                      </strong>
                      <span className="keio-countdown-unit">日</span>
                    </>
                  ) : (
                    <strong className="keio-countdown-status-text">
                      {cd.label}
                    </strong>
                  )}
                </span>
                <span className="keio-countdown-date">
                  {formatDisplayDate(ev.date, ev.endDate)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 各中学校 次回定期テスト初日カウントダウン（日本時間基準で自動更新） */}
      <div
        className="keio-jhs-countdown-board"
        role="region"
        aria-label="各中学校 次回定期テスト初日カウントダウン"
      >
        <div className="keio-jhs-countdown-head">
          <div>
            <span className="keio-jhs-countdown-eyebrow">
              REGULAR EXAM COUNTDOWN
            </span>
            <h3 className="keio-jhs-countdown-title">
              各中学校 次回定期テスト初日カウントダウン
            </h3>
          </div>
          <span className="keio-jhs-countdown-note">
            カードをクリックすると該当月の定期テスト・対策講座を表示します
          </span>
        </div>

        <div className="keio-jhs-countdown-grid">
          {jhsRegularCountdowns.map(
            ({ school, nextExam, hasAnyPublishedRegularExam, firstPrep }) => {
              if (!nextExam) {
                return (
                  <div
                    key={school}
                    className="keio-jhs-countdown-card keio-jhs-countdown-card--pending"
                  >
                    <div className="keio-jhs-countdown-school-row">
                      <span className="keio-jhs-countdown-school">
                        {school}
                      </span>
                      <span className="keio-jhs-countdown-status-chip">
                        {hasAnyPublishedRegularExam ? "次年度待ち" : "確認中"}
                      </span>
                    </div>
                    <p className="keio-jhs-countdown-pending-text">
                      {hasAnyPublishedRegularExam
                        ? "今年度の定期テストは終了しました。次年度日程が公開され次第更新します。"
                        : "公式年間予定がWeb未公開のため、最新の学校だよりで確認次第反映します。"}
                    </p>
                  </div>
                );
              }

              const cd = getCountdownBadge(
                todayJstKey,
                nextExam.date,
                nextExam.endDate
              );
              const cleanExamTitle = nextExam.title.replace(/^【[^】]+】/, "");
              const prepStartShort = firstPrep
                ? `${Number(firstPrep.date.split("-")[1])}/${Number(
                    firstPrep.date.split("-")[2]
                  )}`
                : null;

              return (
                <button
                  key={school}
                  type="button"
                  className={`keio-jhs-countdown-card keio-jhs-countdown-card--${cd.tone}`}
                  onClick={() => handleJumpToEvent(nextExam)}
                  aria-label={`${school} ${cleanExamTitle}（初日 ${formatDisplayDate(
                    nextExam.date
                  )}）：${cd.label}。クリックでカレンダーを表示`}
                >
                  <div className="keio-jhs-countdown-school-row">
                    <span className="keio-jhs-countdown-school">{school}</span>
                    <span className="keio-jhs-countdown-grade">
                      {nextExam.targetGrades}
                    </span>
                  </div>

                  <span className="keio-jhs-countdown-exam-name">
                    {cleanExamTitle}
                  </span>

                  <span className="keio-jhs-countdown-value">
                    {cd.daysLeft !== null && cd.daysLeft > 0 ? (
                      <>
                        <span className="keio-jhs-countdown-prefix">
                          初日まであと
                        </span>
                        <strong className="keio-jhs-countdown-num">
                          {cd.daysLeft}
                        </strong>
                        <span className="keio-jhs-countdown-unit">日</span>
                      </>
                    ) : (
                      <strong className="keio-jhs-countdown-today-text">
                        {cd.label}
                      </strong>
                    )}
                  </span>

                  <span className="keio-jhs-countdown-date">
                    {formatDisplayDate(nextExam.date, nextExam.endDate)}
                  </span>

                  {prepStartShort && (
                    <span className="keio-jhs-countdown-prep">
                      対策講座：{prepStartShort}〜（土日4日間）
                    </span>
                  )}
                </button>
              );
            }
          )}
        </div>
      </div>

      {/* フィルタ＆表示切替コントロール */}
      <div className="keio-cal-toolbar">
        <div
          className="keio-notice-filters keio-cal-filters"
          role="group"
          aria-label="テスト・模試カテゴリの絞り込み"
        >
          {EXAM_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                className={`keio-notice-filter-btn ${
                  isActive ? "is-active" : ""
                }`}
                aria-pressed={isActive}
                onClick={() => {
                  setSelectedCategory(category);
                  setSelectedDateKey(null);
                }}
              >
                {category !== "すべて" && (
                  <span
                    className={`keio-cal-dot ${getCategoryClass(category)}`}
                    aria-hidden="true"
                  />
                )}
                {category}
              </button>
            );
          })}
        </div>

        <div
          className="keio-cal-view-switch"
          role="group"
          aria-label="カレンダー表示切替"
        >
          <button
            type="button"
            className={`keio-cal-switch-btn ${
              viewMode === "calendar" ? "is-active" : ""
            }`}
            aria-pressed={viewMode === "calendar"}
            onClick={() => setViewMode("calendar")}
          >
            月間カレンダー
          </button>
          <button
            type="button"
            className={`keio-cal-switch-btn ${
              viewMode === "list" ? "is-active" : ""
            }`}
            aria-pressed={viewMode === "list"}
            onClick={() => setViewMode("list")}
          >
            年間一覧
          </button>
        </div>
      </div>

      {/* 中学校別絞り込みバー（「すべて」「定期テスト対策」「中学 定期・実力」選択時に表示） */}
      {(selectedCategory === "すべて" ||
        selectedCategory === "定期テスト対策" ||
        selectedCategory === "中学 定期・実力") && (
        <div
          className="keio-cal-school-bar"
          role="group"
          aria-label="八街市内の中学校別絞り込み"
        >
          <span className="keio-cal-school-label">中学校で絞り込む：</span>
          {JHS_SCHOOL_FILTERS.map((school) => {
            const isActive = selectedJhsSchool === school;
            return (
              <button
                key={school}
                type="button"
                className={`keio-cal-school-chip ${
                  isActive ? "is-active" : ""
                }`}
                aria-pressed={isActive}
                onClick={() => {
                  setSelectedJhsSchool(school);
                  setSelectedDateKey(null);
                }}
              >
                {school}
              </button>
            );
          })}
        </div>
      )}

      {/* 凡例＆注意書き */}
      <div className="keio-cal-disclaimer-group">
        <p className="keio-cal-disclaimer">
          ※「確定」は千葉県教育委員会・大学入試センター・文部科学省および各中学校公式HP公開の予定表に基づく日程です（八街南中は通年予定表Web未公開のため4月分のみ反映）。
        </p>
        <p className="keio-cal-disclaimer keio-cal-disclaimer--sub">
          ※国公立大学二次試験は大学・学部により日程が異なる場合があるため、最新の募集要項・学校だよりもご確認ください。「目安・要確認」は例年の実施時期に基づく参考枠です。
        </p>
      </div>

      {viewMode === "calendar" ? (
        <div className="keio-cal-shell">
          {/* 月ナビゲーション */}
          <div className="keio-cal-nav">
            <button
              type="button"
              className="keio-cal-nav-btn"
              onClick={handlePrevMonth}
              aria-label="前の月へ"
            >
              ‹ 前月
            </button>
            <div className="keio-cal-month-title">
              <strong>
                {currentYear}年 {currentMonth + 1}月
              </strong>
              <button
                type="button"
                className="keio-cal-today-btn"
                onClick={handleGoToday}
              >
                今月へ
              </button>
            </div>
            <button
              type="button"
              className="keio-cal-nav-btn"
              onClick={handleNextMonth}
              aria-label="次の月へ"
            >
              翌月 ›
            </button>
          </div>

          {/* 曜日ヘッダー */}
          <div className="keio-cal-grid keio-cal-weekdays" aria-hidden="true">
            {WEEKDAYS.map((w, idx) => (
              <div
                key={w}
                className={`keio-cal-weekday ${
                  idx === 0 ? "is-sun" : idx === 6 ? "is-sat" : ""
                }`}
              >
                {w}
              </div>
            ))}
          </div>

          {/* 日付グリッド */}
          <div className="keio-cal-grid keio-cal-days">
            {calendarCells.map((cell, idx) => {
              if (!cell.day || !cell.dateKey) {
                return (
                  <div
                    key={`empty-${idx}`}
                    className="keio-cal-cell keio-cal-cell--empty"
                    aria-hidden="true"
                  />
                );
              }
              const isSelected = selectedDateKey === cell.dateKey;
              const hasEvents = cell.events.length > 0;
              return (
                <button
                  key={cell.dateKey}
                  type="button"
                  className={`keio-cal-cell ${
                    hasEvents ? "has-events" : ""
                  } ${isSelected ? "is-selected" : ""}`}
                  onClick={() =>
                    setSelectedDateKey(isSelected ? null : cell.dateKey)
                  }
                  aria-label={`${currentMonth + 1}月${cell.day}日${
                    hasEvents ? `（予定${cell.events.length}件）` : "（予定なし）"
                  }`}
                >
                  <span className="keio-cal-day-num">{cell.day}</span>
                  {hasEvents && (
                    <div className="keio-cal-cell-events">
                      {cell.events.slice(0, 2).map((ev) => (
                        <span
                          key={ev.id}
                          className={`keio-cal-pill ${getCategoryClass(
                            ev.category
                          )}`}
                        >
                          <span className="keio-cal-pill-text">
                            {ev.title}
                          </span>
                        </span>
                      ))}
                      {cell.events.length > 2 && (
                        <span className="keio-cal-more">
                          +{cell.events.length - 2}件
                        </span>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* 当月（または選択日）の予定詳細リスト */}
          <div className="keio-cal-agenda">
            <div className="keio-cal-agenda-head">
              <h3 className="keio-cal-agenda-title">
                {selectedDateKey
                  ? `${formatDisplayDate(selectedDateKey)} の予定`
                  : `${currentYear}年${currentMonth + 1}月のテスト・模試一覧`}
              </h3>
              {selectedDateKey && (
                <button
                  type="button"
                  className="keio-cal-clear-btn"
                  onClick={() => setSelectedDateKey(null)}
                >
                  月全体の表示に戻す
                </button>
              )}
            </div>

            {displayedMonthEvents.length > 0 ? (
              <ul className="keio-cal-event-list">
                {displayedMonthEvents.map((ev) => {
                  const cd = getCountdownBadge(
                    todayJstKey,
                    ev.date,
                    ev.endDate
                  );
                  return (
                    <li key={ev.id} className="keio-cal-event-card">
                      <div className="keio-cal-event-meta">
                        <span
                          className={`keio-cal-badge ${getCategoryClass(
                            ev.category
                          )}`}
                        >
                          {ev.category}
                        </span>
                        <span
                          className={`keio-cal-status ${
                            ev.status === "confirmed"
                              ? "is-confirmed"
                              : "is-tentative"
                          }`}
                        >
                          {ev.status === "confirmed" ? "確定" : "目安・要確認"}
                        </span>
                        {cd.tone !== "past" && (
                          <span
                            className={`keio-cal-days-badge keio-cal-days-badge--${cd.tone}`}
                          >
                            {cd.label}
                          </span>
                        )}
                        <span className="keio-cal-event-date">
                          {formatDisplayDate(ev.date, ev.endDate)}
                        </span>
                      </div>
                      <h4 className="keio-cal-event-title">{ev.title}</h4>
                      <p className="keio-cal-event-org">
                        対象：{ev.targetGrades} ／ {ev.schoolOrOrg}
                      </p>
                      {ev.advice && (
                        <p className="keio-cal-event-advice">
                          対策メモ：{ev.advice}
                        </p>
                      )}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="keio-cal-empty-text">
                {selectedDateKey
                  ? "選択された日に登録されている予定はありません。"
                  : "この月に登録されている予定はありません（前月・翌月または「年間一覧」をご覧ください）。"}
              </p>
            )}
          </div>
        </div>
      ) : (
        /* 年間一覧ビュー */
        <div className="keio-cal-annual-list">
          {groupedByMonth.map(([monthLabel, events]) => (
            <div key={monthLabel} className="keio-cal-annual-group">
              <h3 className="keio-cal-annual-month">{monthLabel}</h3>
              <ul className="keio-cal-event-list">
                {events.map((ev) => {
                  const cd = getCountdownBadge(
                    todayJstKey,
                    ev.date,
                    ev.endDate
                  );
                  return (
                    <li key={ev.id} className="keio-cal-event-card">
                      <div className="keio-cal-event-meta">
                        <span
                          className={`keio-cal-badge ${getCategoryClass(
                            ev.category
                          )}`}
                        >
                          {ev.category}
                        </span>
                        <span
                          className={`keio-cal-status ${
                            ev.status === "confirmed"
                              ? "is-confirmed"
                              : "is-tentative"
                          }`}
                        >
                          {ev.status === "confirmed" ? "確定" : "目安・要確認"}
                        </span>
                        {cd.tone !== "past" && (
                          <span
                            className={`keio-cal-days-badge keio-cal-days-badge--${cd.tone}`}
                          >
                            {cd.label}
                          </span>
                        )}
                        <span className="keio-cal-event-date">
                          {formatDisplayDate(ev.date, ev.endDate)}
                        </span>
                      </div>
                      <h4 className="keio-cal-event-title">{ev.title}</h4>
                      <p className="keio-cal-event-org">
                        対象：{ev.targetGrades} ／ {ev.schoolOrOrg}
                      </p>
                      {ev.advice && (
                        <p className="keio-cal-event-advice">
                          対策メモ：{ev.advice}
                        </p>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* 行動心理ブリッジ：テスト確認直後の穏やかな対策相談導線 */}
      <div className="keio-cal-cta-bridge">
        <p className="keio-cal-cta-text">
          次のテストに向けた学習計画や苦手単元のご相談も、体験生用アカウント（無料体験・個別相談）から気軽にスタートできます。
        </p>
        <a href="#keio-flow" className="keio-cal-cta-link">
          体験・相談の流れを見る →
        </a>
      </div>
    </RevealSection>
  );
}
