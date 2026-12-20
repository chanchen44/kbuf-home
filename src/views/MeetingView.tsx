import { useState } from "react";
import { meetings } from "../data";
import { useDemo } from "../demo";

const progress = ["홈페이지 한 화면", "연간계획 캘린더", "지회 활동 아카이브", "법회 아이디어 뱅크", "건의함과 사찰 소통", "지회장단 온라인 회의"];

export function MeetingView() {
  const { route, go, member } = useDemo();
  const selected = meetings.find((item) => item.id === route.id) ?? meetings[0];
  const [joined, setJoined] = useState<string | null>(null);

  return (
    <>
      <header className="page-intro">
        <p className="kicker">지회장단 회의</p>
        <div className="intro-row">
          <h1>지부장단이 모이는 달에, 온라인으로</h1>
          <p>지방 지회장도 이동 없이 참여합니다. 공약 진행, 중앙 행사, 영캠프처럼 큰 행사를 함께 봅니다.</p>
        </div>
      </header>
      <section className="card progress">
        <h2>회의에서 함께 보는 진행</h2>
        <ul>
          {progress.map((item) => (
            <li key={item}><span>{item}</span><em>이 시연</em></li>
          ))}
        </ul>
        <p className="quiet">반영된 건의는 다음 회의 안건에 다시 올립니다. 목록은 홈페이지 공약의 예시입니다.</p>
      </section>
      <div className="split">
        <div className="list">
          {meetings.map((item) => (
            <button key={item.id} type="button" className={selected.id === item.id ? "on" : ""} onClick={() => { setJoined(null); go("meetings", item.id); }}>
              <small>{item.when}</small>
              <strong>{item.title}</strong>
              <span>{item.agenda[0]}</span>
            </button>
          ))}
        </div>
        <article className="card detail">
          <p className="kicker">온라인 회의실 · 예시</p>
          <h2>{selected.title}</h2>
          <p className="when">{selected.when}</p>
          <p>{selected.note}</p>
          <h3>안건</h3>
          <ol className="steps">
            {selected.agenda.map((item) => (
              <li key={item}><span>{item}</span></li>
            ))}
          </ol>
          {!member && (
            <button type="button" className="primary" onClick={() => go("me")}>
              참석 표시 전에 회원 확인
            </button>
          )}
          {member && joined !== selected.id && (
            <button type="button" className="primary" onClick={() => setJoined(selected.id)}>
              {member.chapter} 지회로 참석 표시
            </button>
          )}
          {member && joined === selected.id && (
            <p className="note">
              {member.chapter} · {member.name} 님의 참석 표시가 이 화면에 남았습니다. 실제 회의 링크는 이 자리에 고정되고, 시연에서는 연결하지 않습니다.
            </p>
          )}
        </article>
      </div>
    </>
  );
}
