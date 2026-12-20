import { useMemo, useState } from "react";
import { partners, regions, temples } from "../data";
import { useDemo } from "../demo";
import { ExampleMark } from "../ui";

export function TempleView() {
  const { openBooking, route } = useDemo();
  const [region, setRegion] = useState<string>("전체");
  const visible = useMemo(
    () => temples.filter((item) => region === "전체" || item.region === region),
    [region],
  );

  return (
    <>
      <header className="page-intro">
        <p className="kicker">사찰</p>
        <div className="intro-row">
          <h1>예약은 한 번에, 인연은 지역별로</h1>
          <p>MOU 예약은 제휴 화면으로 바로 가고, 지회가 함께한 사찰은 지역별로 쌓아 둡니다.</p>
        </div>
      </header>

      <section className="card mou-board">
        <div className="card-h">
          <h2>MOU 템플스테이 예약</h2>
          <ExampleMark>협의 전</ExampleMark>
        </div>
        <div className="partner-grid">
          {partners.map((partner) => (
            <article key={partner.id}>
              <h3>{partner.name}</h3>
              <p>{partner.blurb}</p>
              <small>{partner.forWhom}</small>
              <button type="button" className="primary" onClick={() => openBooking(partner.id)}>
                예약 연결
              </button>
            </article>
          ))}
        </div>
      </section>

      <div className="filters">
        <button type="button" className={region === "전체" ? "on" : ""} onClick={() => setRegion("전체")}>
          전체
        </button>
        {regions.map((item) => (
          <button key={item} type="button" className={region === item ? "on" : ""} onClick={() => setRegion(item)}>
            {item}
          </button>
        ))}
      </div>
      <div className="temple-grid">
        {visible.map((temple) => (
          <article key={temple.id} id={temple.id} className={`card temple${route.id === temple.id ? " on" : ""}`}>
            <div className="card-h">
              <h2>{temple.name}</h2>
              {temple.example ? <ExampleMark /> : <ExampleMark>소개집</ExampleMark>}
            </div>
            <p className="where">{temple.region} · {temple.place}</p>
            <p>{temple.relation}</p>
            <p className="quiet">{temple.contact}</p>
          </article>
        ))}
      </div>
    </>
  );
}
