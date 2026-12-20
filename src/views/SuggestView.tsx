import { useMemo, useState } from "react";
import { chapters, suggestionLabel } from "../data";
import { useDemo } from "../demo";
import type { SuggestionCategory } from "../types";
import { ExampleMark } from "../ui";

const categories = Object.entries(suggestionLabel) as [SuggestionCategory, string][];

export function SuggestView() {
  const { suggestions, route, go, addSuggestion } = useDemo();
  const [category, setCategory] = useState<"all" | SuggestionCategory>("all");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [chapter, setChapter] = useState(chapters[0]);
  const [customChapter, setCustomChapter] = useState("");
  const [kind, setKind] = useState<SuggestionCategory>("ops");
  const [error, setError] = useState("");

  const visible = useMemo(
    () => suggestions.filter((item) => category === "all" || item.category === category),
    [suggestions, category],
  );
  const selected = suggestions.find((item) => item.id === route.id) ?? visible[0];

  const submit = () => {
    if (!title.trim() || !body.trim()) {
      setError("제목과 내용을 적어 주세요.");
      return;
    }
    const chapterName = chapter === "그 밖" ? customChapter.trim() : chapter;
    if (!chapterName) {
      setError("지회 이름을 적어 주세요.");
      return;
    }
    setError("");
    addSuggestion({ title: title.trim(), body: body.trim(), chapter: chapterName, category: kind });
    setTitle("");
    setBody("");
  };

  return (
    <>
      <header className="page-intro">
        <p className="kicker">대불련 건의함</p>
        <div className="intro-row">
          <h1>회의를 기다리지 않아도 됩니다</h1>
          <p>운영 이야기와, 스님 모시기·법회 장소처럼 혼자 꺼내기 어려운 사찰 이야기를 나눕니다. 중앙사무국이 답글로 답합니다.</p>
        </div>
      </header>
      <div className="filters">
        <button type="button" className={category === "all" ? "on" : ""} onClick={() => setCategory("all")}>전체</button>
        {categories.map(([id, label]) => (
          <button key={id} type="button" className={category === id ? "on" : ""} onClick={() => setCategory(id)}>
            {label}
          </button>
        ))}
      </div>
      <div className="split">
        <div>
          <div className="list">
            {visible.map((item) => (
              <button key={item.id} type="button" className={selected?.id === item.id ? "on" : ""} onClick={() => go("suggestions", item.id)}>
                <small>{suggestionLabel[item.category]} · {item.reply ? "답글 있음" : "접수"}</small>
                <strong>{item.title}</strong>
                <span>{item.chapter}</span>
              </button>
            ))}
            {visible.length === 0 && <p className="quiet">이 분류의 건의가 없습니다.</p>}
          </div>
          <form className="card form" onSubmit={(event) => { event.preventDefault(); submit(); }}>
            <h2>건의 남기기</h2>
            <div className="seg">
              {categories.map(([id, label]) => (
                <button key={id} type="button" className={kind === id ? "on" : ""} onClick={() => setKind(id)}>
                  {label}
                </button>
              ))}
            </div>
            {kind === "temple" && <p className="note">지도법사 스님 모시기, 법회 장소처럼 지회가 혼자 말하기 어려운 이야기도 이곳에 남기면 됩니다.</p>}
            <label>제목<input value={title} maxLength={80} onChange={(event) => setTitle(event.target.value)} /></label>
            <label>
              지회
              <select value={chapter} onChange={(event) => setChapter(event.target.value)}>
                {chapters.map((item) => <option key={item}>{item}</option>)}
                <option>그 밖</option>
              </select>
            </label>
            {chapter === "그 밖" && (
              <label>지회 이름<input value={customChapter} maxLength={40} onChange={(event) => setCustomChapter(event.target.value)} /></label>
            )}
            <label>내용<textarea value={body} maxLength={800} rows={5} onChange={(event) => setBody(event.target.value)} /></label>
            {error && <p className="error">{error}</p>}
            <button type="submit" className="primary">남기기</button>
            <p className="quiet">시연에서는 전송되지 않고 이 브라우저에만 접수 상태로 남습니다.</p>
          </form>
        </div>
        {selected && (
          <article className={`card detail${selected.category === "temple" ? " temple-thread" : ""}`}>
            <div className="detail-kicker">
              <ExampleMark>{selected.reply ? "예시" : "접수"}</ExampleMark>
              <span>{suggestionLabel[selected.category]}</span>
            </div>
            <h2>{selected.title}</h2>
            <p className="when">{selected.chapter} · {selected.createdAt}</p>
            <p>{selected.body}</p>
            {selected.reply ? (
              <div className="reply">
                <strong>중앙사무국 답글 · {selected.reply.at}</strong>
                <p>{selected.reply.body}</p>
              </div>
            ) : (
              <p className="note">중앙사무국 답글을 기다리는 상태입니다. 반영 여부는 다음 지회장단 회의에서 다시 확인합니다.</p>
            )}
          </article>
        )}
      </div>
    </>
  );
}
