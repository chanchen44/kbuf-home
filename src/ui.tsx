import type { ReactNode } from "react";
import type { CalStatus } from "./types";

export function Seal() {
  return (
    <span className="seal" aria-hidden="true">
      <span>大</span>
      <span>佛</span>
      <span>聯</span>
    </span>
  );
}

const statusLabel: Record<CalStatus, string> = {
  confirmed: "확정",
  planned: "예정",
  changed: "변경",
};

export function StatusPill({ status }: { status: CalStatus }) {
  return <span className={`pill pill-${status}`}>{statusLabel[status]}</span>;
}

export function ExampleMark({ children = "예시" }: { children?: string }) {
  return <span className="example">{children}</span>;
}

export function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  return (
    <div className="modal-back" role="presentation" onMouseDown={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="modal-h">
          <h2>{title}</h2>
          <button type="button" className="text-btn" onClick={onClose}>
            닫기
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function ChannelPreview({ kakao, insta }: { kakao: string; insta: string }) {
  return (
    <aside className="channels">
      <p className="kicker">메신저에는 이렇게만</p>
      <div className="phone">
        <div className="phone-top">카카오톡 · 대불련 알림</div>
        <p>{kakao}</p>
        <span className="fake-link">홈페이지에서 보기</span>
      </div>
      <div className="insta">
        <div className="insta-top">인스타그램 · 공식 계정</div>
        <p>{insta}</p>
      </div>
    </aside>
  );
}
