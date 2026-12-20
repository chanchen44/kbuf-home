import { events } from "./data";
import { useDemo } from "./demo";
import { YEAR, eventsOnDay, monthCells, weekdayLabels } from "./format";

const jumps = [
  { month: 3, label: "3월 학기초" },
  { month: 5, label: "5월 연등회" },
  { month: 8, label: "8월 영캠프" },
  { month: 12, label: "12월 총회" },
];

export function MonthGrid({
  activeIso,
  onDay,
  compact = false,
}: {
  activeIso: string | null;
  onDay: (iso: string) => void;
  compact?: boolean;
}) {
  const { month, setMonth } = useDemo();
  const cells = monthCells(YEAR, month);
  const labels = weekdayLabels();

  const shift = (delta: number) => {
    const next = month + delta;
    if (next < 1 || next > 12) return;
    setMonth(next);
    onDay("");
  };

  return (
    <div className={compact ? "month compact" : "month"}>
      <div className="cal-toolbar">
        <div className="month-nav">
          <button type="button" onClick={() => shift(-1)} disabled={month === 1} aria-label="이전 달">
            이전
          </button>
          <strong>
            {YEAR}년 {month}월 <em>예시 일정</em>
          </strong>
          <button type="button" onClick={() => shift(1)} disabled={month === 12} aria-label="다음 달">
            다음
          </button>
        </div>
        <div className="jumps">
          {jumps.map((jump) => (
            <button
              key={jump.month}
              type="button"
              className={jump.month === month ? "on" : ""}
              onClick={() => {
                setMonth(jump.month);
                onDay("");
              }}
            >
              {jump.label}
            </button>
          ))}
        </div>
      </div>
      <div className="legend">
        <span><i className="dot confirmed" /> 날짜 확정</span>
        <span><i className="dot changed" /> 날짜 변경</span>
        <span><i className="dot planned" /> 주차 안내는 칸 아래 목록</span>
      </div>
      <div className="weekdays">
        {labels.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
      <div className="cal-grid">
        {cells.map((cell, index) => {
          if (!cell.iso || !cell.day) return <span key={`e-${index}`} className="cell empty" />;
          const hits = eventsOnDay(events, cell.iso);
          const changed = hits.some((item) => item.status === "changed");
          return (
            <button
              key={cell.iso}
              type="button"
              className={`cell${hits.length ? " has" : ""}${activeIso === cell.iso ? " active" : ""}${changed ? " is-changed" : ""}`}
              onClick={() => onDay(activeIso === cell.iso ? "" : cell.iso!)}
            >
              <b>{cell.day}</b>
              {hits.length > 0 && (
                <span className="cell-marks">
                  {hits.slice(0, 2).map((item) => (
                    <i key={item.id} className={`dot ${item.status}`} title={item.title} />
                  ))}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
