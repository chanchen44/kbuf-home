export type ViewId =
  | "home"
  | "calendar"
  | "news"
  | "temples"
  | "archive"
  | "ideas"
  | "suggestions"
  | "meetings"
  | "me";

export type Route = { view: ViewId; id?: string };

export type CalCategory = "central" | "study" | "meeting" | "chapter" | "practice";
export type CalStatus = "confirmed" | "planned" | "changed";

export type CalEvent = {
  id: string;
  title: string;
  month: number;
  week?: number;
  start?: string;
  end?: string;
  status: CalStatus;
  previous?: string;
  category: CalCategory;
  summary: string;
  detail: string[];
  alert?: string;
};

export type NewsKind = "scholarship" | "contest" | "notice";

export type NewsItem = {
  id: string;
  kind: NewsKind;
  title: string;
  date: string;
  deadline?: string;
  summary: string;
  body: string[];
  kakao: string;
  insta: string;
};

export type Partner = {
  id: string;
  name: string;
  blurb: string;
  forWhom: string;
};

export type Region = "서울·경기" | "강원" | "충청" | "경상" | "전라" | "제주" | "연합";

export type VisitedTemple = {
  id: string;
  name: string;
  region: Region;
  place: string;
  relation: string;
  contact: string;
  example: boolean;
};

export type Block =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "ol"; items: { t: string; d: string }[] }
  | { type: "ul"; items: string[] }
  | { type: "note"; text: string };

export type Article = {
  id: string;
  index: string;
  title: string;
  summary: string;
  blocks: Block[];
};

export type IdeaKind = "weekly" | "union" | "founding" | "booth" | "volunteer" | "temple";

export type Idea = {
  id: string;
  title: string;
  chapter: string;
  kind: IdeaKind;
  summary: string;
  outline: string[];
  prep: string;
  createdAt: string;
};

export type SuggestionCategory = "ops" | "event" | "temple" | "etc";

export type Suggestion = {
  id: string;
  category: SuggestionCategory;
  title: string;
  chapter: string;
  body: string;
  createdAt: string;
  reply?: { body: string; at: string };
};

export type Meeting = {
  id: string;
  title: string;
  when: string;
  month: number;
  agenda: string[];
  note: string;
};

export type Member = { name: string; chapter: string };

export type SearchHit = {
  view: ViewId;
  id?: string;
  title: string;
  hint: string;
};
