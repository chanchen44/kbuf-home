import { useState } from "react";
import { news, newsKindLabel } from "../data";
import { useDemo } from "../demo";
import { formatFull } from "../format";
import type { NewsKind } from "../types";
import { ChannelPreview, ExampleMark } from "../ui";

const filters: { id: "all" | NewsKind; label: string }[] = [
  { id: "all", label: "전체" },
  { id: "scholarship", label: "장학" },
  { id: "contest", label: "공모·대외활동" },
  { id: "notice", label: "중앙 공지" },
];

export function NewsView() {
  const { route, go } = useDemo();
  const [kind, setKind] = useState<"all" | NewsKind>("all");
  const visible = news.filter((item) => kind === "all" || item.kind === kind);
  const selected = news.find((item) => item.id === route.id) ?? visible[0];

  return (
    <>
      <header className="page-intro">
        <p className="kicker">불교계 소식판</p>
        <div className="intro-row">
          <h1>지난 공지를 다시 찾는 곳</h1>
          <p>장학금, 공모, 중앙 공지를 종류별로 남겨 둡니다. 메신저에는 요약과 링크만 갑니다.</p>
        </div>
      </header>
      <div className="filters">
        {filters.map((filter) => (
          <button key={filter.id} type="button" className={kind === filter.id ? "on" : ""} onClick={() => setKind(filter.id)}>
            {filter.label}
          </button>
        ))}
      </div>
      <div className="split">
        <div className="list">
          {visible.map((item) => (
            <button key={item.id} type="button" className={selected?.id === item.id ? "on" : ""} onClick={() => go("news", item.id)}>
              <small>{newsKindLabel[item.kind]} · {formatFull(item.date)}</small>
              <strong>{item.title}</strong>
              <span>{item.summary}</span>
            </button>
          ))}
          {visible.length === 0 && <p className="quiet">이 분류의 소식이 없습니다.</p>}
        </div>
        {selected && (
          <article className="card detail">
            <div className="detail-kicker">
              <ExampleMark />
              <span>{newsKindLabel[selected.kind]}</span>
              {selected.deadline && <span>마감 {formatFull(selected.deadline)}</span>}
            </div>
            <h2>{selected.title}</h2>
            {selected.body.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <ChannelPreview kakao={selected.kakao} insta={selected.insta} />
          </article>
        )}
      </div>
    </>
  );
}
