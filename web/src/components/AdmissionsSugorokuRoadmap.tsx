import { ADMISSIONS_ROADMAP_STEPS } from "@/data/inquiryLpData";

interface ComicDialogSpec {
  masuLabel: string;
  studentLine: string;
  teacherLine: string;
  eventTag: string;
  illustration: "design" | "verify" | "goal";
}

const COMIC_SPECS: ComicDialogSpec[] = [
  {
    masuLabel: "マス 1",
    eventTag: "問いのタネ発見マス",
    studentLine:
      "「まだ将来の夢もテーマも決まってないけど、大丈夫かな…？」",
    teacherLine:
      "「日常の『なんで？』から一緒に問いを設計しよう！定期テストと評定の土台も同時に固めるよ。」",
    illustration: "design",
  },
  {
    masuLabel: "マス 2",
    eventTag: "実験・検証＆発表マス",
    studentLine:
      "「予想と違うデータが出ちゃった！これって失敗なのかな…？」",
    teacherLine:
      "「予想と違う結果こそ宝！原因を見直してまとめれば、他の受験生には真似できない説得力のある武器になるよ。」",
    illustration: "verify",
  },
  {
    masuLabel: "マス 3",
    eventTag: "二刀流で総仕上げマス",
    studentLine:
      "「総合型選抜も一般選抜も、両方ねらって大丈夫ですか？」",
    teacherLine:
      "「高1からの記録が書類と口頭試問の根拠になる！一般入試の過去問演習との二刀流で選択肢を守り切ろう！」",
    illustration: "goal",
  },
];

function SugorokuIllustration({ type }: { type: ComicDialogSpec["illustration"] }) {
  if (type === "design") {
    return (
      <svg
        viewBox="0 0 120 72"
        className="keio-sgrk-svg"
        role="img"
        aria-label="ノートと虫眼鏡で問いを見つけるイラスト"
      >
        <rect x="14" y="12" width="54" height="48" rx="5" fill="#ffffff" stroke="#172554" strokeWidth="2.4" />
        <line x1="23" y1="24" x2="56" y2="24" stroke="#b89448" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="23" y1="34" x2="52" y2="34" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="23" y1="44" x2="46" y2="44" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="80" cy="34" r="14" fill="#fdfaf3" stroke="#172554" strokeWidth="2.6" />
        <line x1="90" y1="44" x2="103" y2="57" stroke="#172554" strokeWidth="3.8" strokeLinecap="round" />
        <text x="80" y="39" textAnchor="middle" fontSize="15" fontWeight="800" fill="#b89448">
          ?
        </text>
      </svg>
    );
  }
  if (type === "verify") {
    return (
      <svg
        viewBox="0 0 120 72"
        className="keio-sgrk-svg"
        role="img"
        aria-label="グラフ分析と実験検証のイラスト"
      >
        <rect x="12" y="12" width="60" height="48" rx="5" fill="#ffffff" stroke="#172554" strokeWidth="2.4" />
        <rect x="22" y="38" width="9" height="14" rx="2" fill="#93c5fd" />
        <rect x="36" y="28" width="9" height="24" rx="2" fill="#3b82f6" />
        <rect x="50" y="20" width="9" height="32" rx="2" fill="#172554" />
        <polyline
          points="24,36 40,26 55,18"
          fill="none"
          stroke="#b89448"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M88 18 L98 18 L98 30 L108 54 C109 57 107 60 104 60 L82 60 C79 60 77 57 78 54 L88 30 Z"
          fill="#fdfaf3"
          stroke="#172554"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M83 47 L103 47 L106 56 L80 56 Z" fill="#f2d28b" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 120 72"
      className="keio-sgrk-svg"
      role="img"
      aria-label="書類と過去問の二刀流で合格へ進むイラスト"
    >
      <rect x="14" y="14" width="40" height="46" rx="4" fill="#ffffff" stroke="#172554" strokeWidth="2.4" />
      <line x1="22" y1="26" x2="46" y2="26" stroke="#172554" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="22" y1="35" x2="44" y2="35" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      <line x1="22" y1="44" x2="40" y2="44" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      <rect x="64" y="14" width="40" height="46" rx="4" fill="#fdfaf3" stroke="#b89448" strokeWidth="2.4" />
      <circle cx="84" cy="34" r="10" fill="#fce7f3" stroke="#172554" strokeWidth="2" />
      <path d="M79 34 L83 38 L90 30" fill="none" stroke="#172554" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <text x="59" y="42" textAnchor="middle" fontSize="14" fontWeight="900" fill="#b89448">
        ×
      </text>
    </svg>
  );
}

interface AdmissionsSugorokuRoadmapProps {
  /** セクション内の見出しレベル（トップHPでは h3、アコーディオン内では h4） */
  headingLevel?: "h3" | "h4";
}

/**
 * 高1 → 高2 → 高3｜大学入試「二刀流」3段階ロードマップ（すごろく × 漫画コマ表現）
 *
 * 生徒のリアルな不安（吹き出し）と講師の伴走（吹き出し）、各マスで手に入る成果物を
 * すごろくボードのルートに沿って視覚化し、保護者・生徒が一目で3年間の流れを納得できる設計。
 */
export function AdmissionsSugorokuRoadmap({
  headingLevel = "h3",
}: AdmissionsSugorokuRoadmapProps) {
  const HeadingTag = headingLevel;
  const CardHeadingTag = headingLevel === "h3" ? "h4" : "h5";

  return (
    <div className="keio-sgrk-wrap" aria-label="高1から高3までのすごろくロードマップ">
      <div className="keio-sgrk-head">
        <div className="keio-sgrk-start-pill" aria-hidden="true">
          START｜高1春
        </div>
        <HeadingTag className="keio-sgrk-title">
          高1 → 高2 → 高3｜二刀流を実現する「3段階すごろくロードマップ」
        </HeadingTag>
        <p className="keio-sgrk-lead">
          1コマずつ進むだけで、「定期テスト・一般選抜の学力」と「総合型・推薦選抜の探究実績」が両方そろう3年間の道のりです。
        </p>
      </div>

      <ol className="keio-sgrk-board">
        {ADMISSIONS_ROADMAP_STEPS.map((step, idx) => {
          const comic = COMIC_SPECS[idx] ?? COMIC_SPECS[0];
          return (
            <li key={step.grade} className="keio-sgrk-step">
              {/* コマ本体（漫画風フレーム＋すごろくマス帯） */}
              <article className="keio-sgrk-panel">
                <div className="keio-sgrk-panel-top">
                  <span className="keio-sgrk-masu">{comic.masuLabel}</span>
                  <span className="keio-sgrk-grade">{step.grade}</span>
                  <span className="keio-sgrk-event">{comic.eventTag}</span>
                </div>

                <div className="keio-sgrk-visual-row">
                  <div className="keio-sgrk-illust-box">
                    <SugorokuIllustration type={comic.illustration} />
                  </div>
                  <div className="keio-sgrk-phase-box">
                    <span className="keio-sgrk-phase">{step.phase}</span>
                    <CardHeadingTag className="keio-sgrk-panel-title">
                      {step.title}
                    </CardHeadingTag>
                  </div>
                </div>

                {/* 漫画の吹き出し（生徒の疑問 → 講師の伴走） */}
                <div className="keio-sgrk-bubbles">
                  <div className="keio-sgrk-bubble keio-sgrk-bubble--student">
                    <span className="keio-sgrk-speaker">生徒</span>
                    <p>{comic.studentLine}</p>
                  </div>
                  <div className="keio-sgrk-bubble keio-sgrk-bubble--teacher">
                    <span className="keio-sgrk-speaker">講師</span>
                    <p>{comic.teacherLine}</p>
                  </div>
                </div>

                {/* このマスで手に入る成果物 */}
                <div className="keio-sgrk-loot">
                  <span className="keio-sgrk-loot-label">
                    このマスで手に入る力・成果物
                  </span>
                  <ul className="keio-sgrk-loot-list">
                    {step.outputs.map((out) => (
                      <li key={out}>{out}</li>
                    ))}
                  </ul>
                </div>
              </article>

              {/* 次のマスへのすごろく進行矢印 */}
              {idx < ADMISSIONS_ROADMAP_STEPS.length - 1 && (
                <div className="keio-sgrk-connector" aria-hidden="true">
                  <span className="keio-sgrk-connector-line" />
                  <span className="keio-sgrk-connector-arrow">NEXT</span>
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {/* GOAL マス */}
      <div className="keio-sgrk-goal">
        <span className="keio-sgrk-goal-badge">GOAL｜志望校合格</span>
        <p className="keio-sgrk-goal-text">
          <strong>一般選抜 × 総合型・推薦選抜の「二刀流」で納得の進路へ！</strong>
          <span>
            評定平均・基礎学力と自分の手で積み上げた探究実績を両輪で仕上げるため、最後まで進路の選択肢を守り切れます。
          </span>
        </p>
      </div>
    </div>
  );
}
