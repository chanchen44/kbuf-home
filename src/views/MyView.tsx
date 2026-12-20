import { useState } from "react";
import { benefits, chapters } from "../data";
import { useDemo } from "../demo";

export function MyView() {
  const { member, setMember, notify } = useDemo();
  const [name, setName] = useState(member?.name ?? "시연 법우");
  const [chapter, setChapter] = useState(member?.chapter ?? chapters[0]);
  const [custom, setCustom] = useState("");

  const confirm = () => {
    const chapterName = chapter === "그 밖" ? custom.trim() : chapter;
    if (!name.trim() || !chapterName) {
      notify("이름과 지회를 적어 주세요.");
      return;
    }
    setMember({ name: name.trim(), chapter: chapterName });
  };

  return (
    <>
      <header className="page-intro">
        <p className="kicker">내 정보</p>
        <div className="intro-row">
          <h1>확인할 때만 여는 혜택</h1>
          <p>MOU 혜택처럼 회원 확인이 필요할 때 이 화면으로 봅니다. 계정과 커뮤니티는 만들지 않습니다.</p>
        </div>
      </header>
      <div className="me-grid">
        <section className="card">
          <h2>회원 확인</h2>
          <p className="quiet">시연용입니다. 입력한 이름은 이 브라우저에만 남고, 서버로 보내지 않습니다.</p>
          <form className="form plain" onSubmit={(event) => { event.preventDefault(); confirm(); }}>
            <label>이름<input value={name} maxLength={30} onChange={(event) => setName(event.target.value)} /></label>
            <label>
              지회
              <select value={chapter} onChange={(event) => setChapter(event.target.value)}>
                {chapters.map((item) => <option key={item}>{item}</option>)}
                <option>그 밖</option>
              </select>
            </label>
            {chapter === "그 밖" && (
              <label>지회 이름<input value={custom} maxLength={40} onChange={(event) => setCustom(event.target.value)} /></label>
            )}
            <div className="row-btns">
              <button type="submit" className="primary">회원 확인</button>
              {member && (
                <button type="button" className="ghost" onClick={() => setMember(null)}>
                  확인 해제
                </button>
              )}
            </div>
          </form>
        </section>
        <section className={`card benefits${member ? "" : " locked"}`}>
          <h2>MOU 혜택</h2>
          {!member && <p className="lock-copy">회원 확인이 필요한 안내입니다.</p>}
          {member && <p className="when">{member.chapter} · {member.name}</p>}
          <ul>
            {benefits.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
