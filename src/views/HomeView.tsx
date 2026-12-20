import { useMemo, useState } from "react";
import { categoryLabel, events, news, partners } from "../data";
import { useDemo } from "../demo";
import { eventTouchesDay, formatRange } from "../format";
import { MonthGrid } from "../MonthGrid";
import { ExampleMark, StatusPill } from "../ui";

export function HomeView() {
  const { month, go, openBooking, ideas, suggestions } = useDemo();
  const [day, setDay] = useState<string | null>(null);
  const scholarship = news.find((item) => item.id === "scholarship");
  const contest = news.find((item) => item.id === "contest-board");
  const monthEvents = events.filter((item) => item.month === month);
  const dated = monthEvents.filter((item) => item.start).sort((a, b) => (a.start ?? "").localeCompare(b.start ?? ""));
  const weeks = monthEvents.filter((item) => item.week).sort((a, b) => (a.week ?? 0) - (b.week ?? 0));
  const focus = useMemo(() => (day ? dated.filter((item) => eventTouchesDay(item, day)) : dated), [day, dated]);

  return (
    <>
      <header className="page-intro">
        <p className="kicker">손을 잡고 함께 크는 대불련</p>
        <h1>한 눈에 보는 대불련</h1>
      </header>

      <div className="home-grid">
        <section className="card cal-card">
          <div className="card-h">
            <h2>연간계획</h2>
            <button type="button" className="text-btn" onClick={() => go("calendar")}>
              한 해 전체
            </button>
          </div>
          <MonthGrid compact activeIso={day} onDay={(iso) => setDay(iso || null)} />
          <div className="agenda">
            <div className="agenda-h">
              <h3>{day ? "고른 날짜" : "이번 달 확정·변경"}</h3>
              {day && (
                <button type="button" className="text-btn" onClick={() => setDay(null)}>
                  달 전체
                </button>
              )}
            </div>
            {focus.length === 0 && <p className="quiet">이 날짜에 확정된 일정은 없습니다.</p>}
            <ul>
              {focus.map((item) => (
                <li key={item.id}>
                  <button type="button" onClick={() => go("calendar", item.id)}>
                    <StatusPill status={item.status} />
                    <span>
                      <strong>{item.title}</strong>
                      <small>{formatRange(item)} · {categoryLabel[item.category]}</small>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <h3>아직 날짜 없는 일정</h3>
            <ul>
              {weeks.map((item) => (
                <li key={item.id}>
                  <button type="button" onClick={() => go("calendar", item.id)}>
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

        <div className="stack">
          {scholarship && (
            <section className="card scholar">
              <div className="card-h">
                <h2>장학금 공지</h2>
                <ExampleMark />
              </div>
              <p className="deadline">
                <b>3.27</b>
                <span>마감</span>
              </p>
              <h3>{scholarship.title}</h3>
              <p>{scholarship.summary}</p>
              <button type="button" className="primary" onClick={() => go("news", scholarship.id)}>
                공지 열기
              </button>
              {contest && (
                <button type="button" className="sublink" onClick={() => go("news", contest.id)}>
                  불교계 소식판 · {contest.title}
                </button>
              )}
            </section>
          )}

          <section className="card mou">
            <div className="card-h">
              <h2>MOU 템플스테이</h2>
              <ExampleMark>연결 예시</ExampleMark>
            </div>
            <p className="quiet">사찰 이름은 협의 후 붙입니다. 버튼은 예약 화면으로 바로 가는 자리입니다.</p>
            <ul className="partners">
              {partners.map((partner) => (
                <li key={partner.id}>
                  <div>
                    <strong>{partner.name}</strong>
                    <small>{partner.blurb}</small>
                  </div>
                  <button type="button" onClick={() => openBooking(partner.id)}>
                    예약 연결
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <section className="teasers">
        <button type="button" onClick={() => go("news")}>
          <small>불교계 소식판</small>
          <strong>장학·공모·중앙 공지 {news.length}건</strong>
          <span>지난 공지를 카톡에서 찾지 않습니다.</span>
        </button>
        <button type="button" onClick={() => go("archive", "year-flow")}>
          <small>지회 활동 아카이브</small>
          <strong>1년 운영이 글로 남습니다</strong>
          <span>임원이 바뀌어도 순서와 지원 목록이 있습니다.</span>
        </button>
        <button type="button" onClick={() => go("ideas")}>
          <small>법회 아이디어 뱅크</small>
          <strong>진행안 {ideas.length}건</strong>
          <span>지회가 써 본 순서와 후기를 올리고 찾습니다.</span>
        </button>
        <button type="button" onClick={() => go("suggestions", "sug-monk")}>
          <small>대불련 건의함</small>
          <strong>사찰 소통 포함 {suggestions.length}건</strong>
          <span>회의 전에 남기고, 중앙이 답글로 답합니다.</span>
        </button>
      </section>
    </>
  );
}
