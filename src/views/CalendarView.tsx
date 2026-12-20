import { useState } from "react";
import { categoryLabel, events } from "../data";
import { useDemo } from "../demo";
import { YEAR, eventTouchesDay, formatRange } from "../format";
import { MonthGrid } from "../MonthGrid";
import { ExampleMark, StatusPill } from "../ui";

export function CalendarView() {
  const { month, setMonth, route, go } = useDemo();
  const [day, setDay] = useState<string | null>(null);
  const counts = Array.from({ length: 12 }, (_, index) => events.filter((item) => item.month === index + 1).length);
  const monthEvents = events.filter((item) => item.month === month);
  const selected = events.find((item) => item.id === route.id) ?? null;
  const dated = monthEvents.filter((item) => item.start).sort((a, b) => (a.start ?? "").localeCompare(b.start ?? ""));
  const weeks = monthEvents.filter((item) => item.week).sort((a, b) => (a.week ?? 0) - (b.week ?? 0));
  const shownDated = day ? dated.filter((item) => eventTouchesDay(item, day)) : dated;

  return (
    <>
      <header className="page-intro">
        <p className="kicker">학기 시작 전 공개</p>
        <div className="intro-row">
          <h1>2027 연간계획</h1>
          <p>날짜가 있는 행사는 칸에, 아직인 행사는 주차로 먼저 둡니다. 바뀌면 이전 날짜를 남긴 채 고칩니다.</p>
        </div>
      </header>

      <div className="year-rail">
        {counts.map((count, index) => {
          const number = index + 1;
          return (
            <button
              key={number}
              type="button"
              className={number === month ? "on" : ""}
              onClick={() => {
                setMonth(number);
                setDay(null);
                go("calendar");
              }}
            >
              <b>{number}월</b>
              <i>{count}</i>
            </button>
          );
        })}
      </div>

      <div className="split cal-split">
        <section className="card">
          <MonthGrid activeIso={day} onDay={(iso) => setDay(iso || null)} />
          <div className="agenda">
            <div className="agenda-h">
              <h3>{day ? "고른 날짜" : `${month}월 확정·변경`}</h3>
              {day && (
                <button type="button" className="text-btn" onClick={() => setDay(null)}>
                  달 전체
                </button>
              )}
            </div>
            <ul>
              {shownDated.map((item) => (
                <li key={item.id}>
                  <button type="button" className={route.id === item.id ? "on" : ""} onClick={() => go("calendar", item.id)}>
                    <StatusPill status={item.status} />
                    <span>
                      <strong>{item.title}</strong>
                      <small>{formatRange(item)} · {categoryLabel[item.category]}</small>
                    </span>
                  </button>
                </li>
              ))}
              {shownDated.length === 0 && <li className="quiet">확정된 일정이 없습니다.</li>}
            </ul>
            <h3>아직 날짜 없는 일정</h3>
            <ul>
              {weeks.map((item) => (
                <li key={item.id}>
                  <button type="button" className={route.id === item.id ? "on" : ""} onClick={() => go("calendar", item.id)}>
                    <StatusPill status={item.status} />
                    <span>
                      <strong>{item.title}</strong>
                      <small>{formatRange(item)} · {categoryLabel[item.category]}</small>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <article className="card detail">
          {!selected && (
            <>
              <p className="kicker">일정 본문</p>
              <h2>일정을 누르면 변경 이력과 안내가 열립니다.</h2>
              <p>8월 영 부디스트 캠프는 날짜가 바뀐 예시입니다. 3월의 동아리 박람회는 요일 없이 ‘1주’만 있는 예시입니다.</p>
            </>
          )}
          {selected && (
            <>
              <div className="detail-kicker">
                <StatusPill status={selected.status} />
                <ExampleMark />
                <span>{categoryLabel[selected.category]}</span>
              </div>
              <h2>{selected.title}</h2>
              <p className="when">{formatRange(selected)} · {YEAR}년</p>
              {selected.previous && (
                <div className="change-box">
                  <p>이전 안내 <s>{selected.previous}</s></p>
                  <p>바뀐 날짜 <strong>{formatRange(selected)}</strong></p>
                  {selected.alert && <p>{selected.alert}</p>}
                </div>
              )}
              <p>{selected.summary}</p>
              {selected.detail.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <div className="phone slim">
                <div className="phone-top">일정이 바뀔 때 보내는 알림</div>
                <p>
                  {selected.status === "changed"
                    ? `[대불련] ${selected.title} 날짜가 바뀌었습니다.\n${selected.previous} → ${formatRange(selected)}\n캘린더는 이미 고쳐 두었습니다.`
                    : `[대불련] ${selected.title}\n${formatRange(selected)}\n자세한 안내는 홈페이지 일정에서 보세요.`}
                </p>
                <span className="fake-link">홈페이지 일정으로 이동</span>
              </div>
            </>
          )}
        </article>
      </div>
    </>
  );
}
