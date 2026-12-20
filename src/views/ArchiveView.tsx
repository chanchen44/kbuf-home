import { articles } from "../data";
import { useDemo } from "../demo";
import type { Block } from "../types";

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        if (block.type === "p") return <p key={index}>{block.text}</p>;
        if (block.type === "h") return <h3 key={index}>{block.text}</h3>;
        if (block.type === "note") return <p key={index} className="note">{block.text}</p>;
        if (block.type === "ul") {
          return (
            <ul key={index} className="prose-list">
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }
        return (
          <ol key={index} className="steps">
            {block.items.map((item) => (
              <li key={item.t}>
                <strong>{item.t}</strong>
                <span>{item.d}</span>
              </li>
            ))}
          </ol>
        );
      })}
    </>
  );
}

export function ArchiveView() {
  const { route, go } = useDemo();
  const selected = articles.find((item) => item.id === route.id) ?? articles[0];

  return (
    <>
      <header className="page-intro">
        <p className="kicker">지회 활동 아카이브</p>
        <div className="intro-row">
          <h1>임원이 바뀌어도 남는 운영</h1>
          <p>한 지회의 흐름, 챙겨야 할 시기, 중앙에 요청할 일, 법회 사례, 임원 수기를 한곳에 둡니다.</p>
        </div>
      </header>
      <div className="split">
        <div className="list">
          {articles.map((item) => (
            <button key={item.id} type="button" className={selected.id === item.id ? "on" : ""} onClick={() => go("archive", item.id)}>
              <small>{item.index}</small>
              <strong>{item.title}</strong>
              <span>{item.summary}</span>
            </button>
          ))}
        </div>
        <article className="card detail">
          <p className="kicker">아카이브 {selected.index}</p>
          <h2>{selected.title}</h2>
          <Blocks blocks={selected.blocks} />
          {selected.id === "cases" && (
            <button type="button" className="primary" onClick={() => go("ideas", "idea-union")}>
              연합법회 진행안 보기
            </button>
          )}
        </article>
      </div>
    </>
  );
}
