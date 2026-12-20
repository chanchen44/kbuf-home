import { useEffect, useState } from "react";
import { guide, partners } from "./data";
import { DemoProvider, useDemo } from "./demo";
import type { ViewId } from "./types";
import { Modal, Seal } from "./ui";
import { ArchiveView } from "./views/ArchiveView";
import { CalendarView } from "./views/CalendarView";
import { HomeView } from "./views/HomeView";
import { IdeaView } from "./views/IdeaView";
import { MeetingView } from "./views/MeetingView";
import { MyView } from "./views/MyView";
import { NewsView } from "./views/NewsView";
import { SuggestView } from "./views/SuggestView";
import { TempleView } from "./views/TempleView";

const nav: { id: ViewId; label: string }[] = [
  { id: "home", label: "홈" },
  { id: "calendar", label: "연간계획" },
  { id: "news", label: "소식" },
  { id: "temples", label: "사찰" },
  { id: "archive", label: "아카이브" },
  { id: "ideas", label: "법회안" },
  { id: "suggestions", label: "건의함" },
  { id: "meetings", label: "지회장단" },
];

function BookingModal() {
  const { bookingId, closeBooking } = useDemo();
  const partner = partners.find((item) => item.id === bookingId);
  const [chapter, setChapter] = useState("중앙대학교");
  const [date, setDate] = useState("2027-03-20");
  const [people, setPeople] = useState("15");
  const [name, setName] = useState("시연 법우");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!bookingId) return;
    setDone(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeBooking();
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [bookingId, closeBooking]);

  if (!partner) return null;

  return (
    <Modal title="예약 연결" onClose={closeBooking}>
      <p className="quiet">{partner.name} · {partner.blurb}</p>
      {!done && (
        <form
          className="form plain"
          onSubmit={(event) => {
            event.preventDefault();
            setDone(true);
          }}
        >
          <label>지회<input value={chapter} maxLength={40} onChange={(event) => setChapter(event.target.value)} /></label>
          <label>희망일<input type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label>
          <label>인원<input value={people} maxLength={4} onChange={(event) => setPeople(event.target.value)} /></label>
          <label>담당 법우<input value={name} maxLength={30} onChange={(event) => setName(event.target.value)} /></label>
          <button type="submit" className="primary">이 화면으로 연결</button>
        </form>
      )}
      {done && (
        <div className="change-box">
          <p><strong>연결 화면 시연입니다.</strong></p>
          <p>{chapter} · {date} · {people}명 · {name}</p>
          <p>입력은 저장하거나 전송하지 않았습니다. 실제로는 이 버튼이 제휴 사찰 예약 페이지로 바로 이동합니다.</p>
        </div>
      )}
    </Modal>
  );
}

function Guide() {
  const { guideOpen, setGuideOpen, go, resetDemo } = useDemo();
  if (!guideOpen) return null;
  return (
    <div className="guide-back" onMouseDown={() => setGuideOpen(false)}>
      <aside className="guide" onMouseDown={(event) => event.stopPropagation()} aria-label="시연 순서">
        <div className="modal-h">
          <h2>총회에서 누르는 순서</h2>
          <button type="button" className="text-btn" onClick={() => setGuideOpen(false)}>닫기</button>
        </div>
        <ol>
          {guide.map((step) => (
            <li key={step.n}>
              <strong>{step.n}. {step.title}</strong>
              <p>{step.text}</p>
              <button
                type="button"
                onClick={() => {
                  go(step.view, step.id);
                  setGuideOpen(false);
                }}
              >
                이 화면 열기
              </button>
            </li>
          ))}
        </ol>
        <button type="button" className="ghost" onClick={resetDemo}>
          시연 중 추가한 글 지우기
        </button>
      </aside>
    </div>
  );
}

function Shell() {
  const { route, go, member, search, setGuideOpen, toast } = useDemo();
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const hits = search(query);

  const move = (view: ViewId, id?: string) => {
    setMenu(false);
    setSearchOpen(false);
    setQuery("");
    go(view, id);
  };

  return (
    <>
      <div className="sticky-chrome">
      <div className="demo-strip">
        <div className="inner">
          <p>정기총회 시연 · 기호 1번 유준호 · 정책 04 · 일정과 공지, 제휴, 답글은 모두 예시입니다.</p>
          <button type="button" onClick={() => setGuideOpen(true)}>시연 순서</button>
        </div>
      </div>
      <header className="head">
        <div className="inner head-row">
          <a className="brand" href="#/home" onClick={() => setMenu(false)}>
            <Seal />
            <span className="brand-text">
              <small>KBUF</small>
              <strong>한국대학생불교연합회</strong>
            </span>
          </a>
          <button type="button" className="menu-btn" aria-expanded={menu} onClick={() => setMenu((value) => !value)}>
            메뉴
          </button>
          <nav className={menu ? "open" : ""} aria-label="주요">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#/${item.id}`}
                aria-current={route.view === item.id ? "page" : undefined}
                onClick={() => setMenu(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="head-tools">
            <form
              className="search"
              role="search"
              onSubmit={(event) => {
                event.preventDefault();
                if (hits[0]) move(hits[0].view, hits[0].id);
              }}
            >
              <label className="sr-only" htmlFor="q">검색</label>
              <input
                id="q"
                value={query}
                placeholder="장학, 영캠프, 연합법회"
                onChange={(event) => {
                  setQuery(event.target.value);
                  setSearchOpen(true);
                }}
                onFocus={() => setSearchOpen(true)}
                onBlur={() => window.setTimeout(() => setSearchOpen(false), 180)}
              />
              {searchOpen && query.trim() && (
                <div className="search-panel">
                  {hits.length === 0 && <p>검색 결과가 없습니다.</p>}
                  {hits.map((hit) => (
                    <button key={`${hit.view}-${hit.id}`} type="button" onMouseDown={() => move(hit.view, hit.id)}>
                      <small>{hit.hint}</small>
                      {hit.title}
                    </button>
                  ))}
                </div>
              )}
            </form>
            <button type="button" className={`me-btn${route.view === "me" ? " on" : ""}`} onClick={() => move("me")}>
              {member ? member.name : "내 정보"}
            </button>
          </div>
        </div>
      </header>
      </div>
      <main className="wrap">
        {route.view === "home" && <HomeView />}
        {route.view === "calendar" && <CalendarView />}
        {route.view === "news" && <NewsView />}
        {route.view === "temples" && <TempleView />}
        {route.view === "archive" && <ArchiveView />}
        {route.view === "ideas" && <IdeaView />}
        {route.view === "suggestions" && <SuggestView />}
        {route.view === "meetings" && <MeetingView />}
        {route.view === "me" && <MyView />}
      </main>
      <footer className="foot">
        <div className="inner">
          <p>한국대학생불교연합회 홈페이지 시연본 · 제65년차 중앙회장 후보 기호 1번 유준호 · 정책 04</p>
          <p>화면에 보이는 일정, 공고, 제휴, 사찰 연락, 답글은 구성을 보여 주기 위한 예시이며 실제 대불련 공고가 아닙니다.</p>
        </div>
      </footer>
      {toast && <div className="toast" role="status">{toast}</div>}
      <BookingModal />
      <Guide />
    </>
  );
}

export function App() {
  return (
    <DemoProvider>
      <Shell />
    </DemoProvider>
  );
}
