import { useMemo, useState } from "react";
import { chapters, ideaKindLabel } from "../data";
import { useDemo } from "../demo";
import type { IdeaKind } from "../types";
import { ExampleMark } from "../ui";

const kinds = Object.entries(ideaKindLabel) as [IdeaKind, string][];

export function IdeaView() {
  const { ideas, route, go, addIdea } = useDemo();
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<"all" | IdeaKind>("all");
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [chapter, setChapter] = useState(chapters[0]);
  const [customChapter, setCustomChapter] = useState("");
  const [ideaKind, setIdeaKind] = useState<IdeaKind>("weekly");
  const [summary, setSummary] = useState("");
  const [outline, setOutline] = useState("");
  const [prep, setPrep] = useState("");
  const [error, setError] = useState("");

  const visible = useMemo(() => {
    const q = query.replace(/\s+/g, "");
    return ideas.filter((item) => {
      const kindOk = kind === "all" || item.kind === kind;
      const hay = `${item.title}${item.summary}${item.chapter}${item.outline.join("")}`.replace(/\s+/g, "");
      return kindOk && (!q || hay.includes(q));
    });
  }, [ideas, kind, query]);

  const selected = ideas.find((item) => item.id === route.id) ?? visible[0];

  const submit = () => {
    if (!title.trim() || !summary.trim() || !outline.trim()) {
      setError("제목, 한 줄 소개, 진행 순서를 적어 주세요.");
      return;
    }
    const chapterName = chapter === "그 밖" ? customChapter.trim() : chapter;
    if (!chapterName) {
      setError("지회 이름을 적어 주세요.");
      return;
    }
    setError("");
    addIdea({
      title: title.trim(),
      chapter: chapterName,
      kind: ideaKind,
      summary: summary.trim(),
      outline: outline.split("\n").map((line) => line.trim()).filter(Boolean),
      prep: prep.trim() || "준비물은 지회에서 보완합니다.",
    });
    setOpen(false);
    setTitle("");
    setSummary("");
    setOutline("");
    setPrep("");
  };

  return (
    <>
      <header className="page-intro">
        <p className="kicker">법회 아이디어 뱅크</p>
        <div className="intro-row">
          <h1>순서지를 다시 만들지 않도록</h1>
          <p>지회가 해 본 진행안과 후기를 올리고 찾습니다. 지금 올라간 글은 화면 예시이거나, 이 브라우저에만 저장된 글입니다.</p>
        </div>
      </header>
      <div className="tool-row">
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="연합법회, 창립제, 명상" aria-label="법회안 검색" />
        <button type="button" className="primary" onClick={() => setOpen((value) => !value)}>
          {open ? "올리기 닫기" : "진행안 올리기"}
        </button>
      </div>
      <div className="filters">
        <button type="button" className={kind === "all" ? "on" : ""} onClick={() => setKind("all")}>전체</button>
        {kinds.map(([id, label]) => (
          <button key={id} type="button" className={kind === id ? "on" : ""} onClick={() => setKind(id)}>
            {label}
          </button>
        ))}
      </div>
      {open && (
        <form className="card form" onSubmit={(event) => { event.preventDefault(); submit(); }}>
          <div className="fields">
            <label>제목<input value={title} maxLength={80} onChange={(event) => setTitle(event.target.value)} /></label>
            <label>
              종류
              <select value={ideaKind} onChange={(event) => setIdeaKind(event.target.value as IdeaKind)}>
                {kinds.map(([id, label]) => (
                  <option key={id} value={id}>{label}</option>
                ))}
              </select>
            </label>
            <label>
              지회
              <select value={chapter} onChange={(event) => setChapter(event.target.value)}>
                {chapters.map((item) => (
                  <option key={item}>{item}</option>
                ))}
                <option>그 밖</option>
              </select>
            </label>
            {chapter === "그 밖" && (
              <label>지회 이름<input value={customChapter} maxLength={40} onChange={(event) => setCustomChapter(event.target.value)} /></label>
            )}
          </div>
          <label>한 줄 소개<input value={summary} maxLength={140} onChange={(event) => setSummary(event.target.value)} /></label>
          <label>진행 순서<textarea value={outline} maxLength={800} rows={5} placeholder="한 줄에 한 순서" onChange={(event) => setOutline(event.target.value)} /></label>
          <label>준비물<input value={prep} maxLength={140} onChange={(event) => setPrep(event.target.value)} /></label>
          {error && <p className="error">{error}</p>}
          <button type="submit" className="primary">올리기</button>
        </form>
      )}
      <div className="split">
        <div className="list">
          {visible.map((item) => (
            <button key={item.id} type="button" className={selected?.id === item.id ? "on" : ""} onClick={() => go("ideas", item.id)}>
              <small>{ideaKindLabel[item.kind]} · {item.chapter}</small>
              <strong>{item.title}</strong>
              <span>{item.summary}</span>
            </button>
          ))}
          {visible.length === 0 && <p className="quiet">찾는 진행안이 없습니다. 검색어를 바꾸거나 새 안을 올려 주세요.</p>}
        </div>
        {selected && (
          <article className="card detail">
            <div className="detail-kicker">
              <ExampleMark>{selected.id.startsWith("idea-") && !selected.id.slice(5).match(/^\d/) ? "예시" : "이 브라우저"}</ExampleMark>
              <span>{ideaKindLabel[selected.kind]}</span>
            </div>
            <h2>{selected.title}</h2>
            <p className="when">{selected.chapter} · {selected.createdAt}</p>
            <p>{selected.summary}</p>
            <ol className="steps">
              {selected.outline.map((line) => (
                <li key={line}><span>{line}</span></li>
              ))}
            </ol>
            <p className="note">준비 · {selected.prep}</p>
          </article>
        )}
      </div>
    </>
  );
}
