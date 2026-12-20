import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { events, news, articles, temples, seedIdeas, seedSuggestions, meetings } from "./data";
import type { Idea, Member, Route, SearchHit, Suggestion, ViewId } from "./types";

const STORAGE = "kbuf-policy04-demo-v1";

const views: ViewId[] = ["home", "calendar", "news", "temples", "archive", "ideas", "suggestions", "meetings", "me"];

export function parseRoute(hash: string): Route {
  const raw = hash.replace(/^#\/?/, "");
  const [view, id] = raw.split("/").filter(Boolean);
  if (!views.includes(view as ViewId)) return { view: "home" };
  return { view: view as ViewId, id };
}

function norm(value: string) {
  return value.toLowerCase().replace(/\s+/g, "");
}

function loadStore(): { ideas: Idea[]; suggestions: Suggestion[]; member: Member | null } {
  const base = { ideas: seedIdeas, suggestions: seedSuggestions, member: null };
  try {
    const raw = localStorage.getItem(STORAGE);
    if (!raw) return base;
    const parsed = JSON.parse(raw) as Partial<typeof base>;
    return {
      ideas: Array.isArray(parsed.ideas) ? parsed.ideas : seedIdeas,
      suggestions: Array.isArray(parsed.suggestions) ? parsed.suggestions : seedSuggestions,
      member: parsed.member ?? null,
    };
  } catch {
    return base;
  }
}

type DemoValue = {
  route: Route;
  go: (view: ViewId, id?: string) => void;
  month: number;
  setMonth: (month: number) => void;
  ideas: Idea[];
  suggestions: Suggestion[];
  member: Member | null;
  addIdea: (idea: Omit<Idea, "id" | "createdAt">) => void;
  addSuggestion: (item: Omit<Suggestion, "id" | "createdAt" | "reply">) => void;
  setMember: (member: Member | null) => void;
  resetDemo: () => void;
  bookingId: string | null;
  openBooking: (id: string) => void;
  closeBooking: () => void;
  guideOpen: boolean;
  setGuideOpen: (open: boolean) => void;
  toast: string | null;
  notify: (message: string) => void;
  search: (query: string) => SearchHit[];
};

const DemoContext = createContext<DemoValue | null>(null);

export function useDemo() {
  const value = useContext(DemoContext);
  if (!value) throw new Error("DemoContext가 없습니다.");
  return value;
}

export function DemoProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<Route>(() => parseRoute(window.location.hash));
  const [month, setMonthState] = useState(3);
  const [store, setStore] = useState(loadStore);
  const [bookingId, setBookingId] = useState<string | null>(null);
  const [guideOpen, setGuideOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const onHash = () => setRoute(parseRoute(window.location.hash));
    window.addEventListener("hashchange", onHash);
    if (!window.location.hash) window.location.replace("#/home");
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE, JSON.stringify(store));
  }, [store]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (route.view !== "calendar" || !route.id) return;
    const event = events.find((item) => item.id === route.id);
    if (event) setMonthState(event.month);
  }, [route]);

  const titles: Record<ViewId, string> = {
    home: "홈",
    calendar: "연간계획",
    news: "소식",
    temples: "사찰",
    archive: "아카이브",
    ideas: "법회안",
    suggestions: "건의함",
    meetings: "지회장단",
    me: "내 정보",
  };

  useEffect(() => {
    document.title = `${titles[route.view]} · 대불련 홈페이지 시연`;
  }, [route.view]);

  const value = useMemo<DemoValue>(() => {
    const go = (view: ViewId, id?: string) => {
      const next = id ? `#/${view}/${id}` : `#/${view}`;
      if (window.location.hash === next) setRoute({ view, id });
      else window.location.hash = next;
      window.scrollTo(0, 0);
    };

    const search = (query: string) => {
      const q = norm(query);
      if (!q) return [];
      const hits: SearchHit[] = [];
      const push = (hit: SearchHit, hay: string) => {
        if (norm(hay).includes(q)) hits.push(hit);
      };
      events.forEach((item) => push({ view: "calendar", id: item.id, title: item.title, hint: "연간계획" }, `${item.title} ${item.summary}`));
      news.forEach((item) => push({ view: "news", id: item.id, title: item.title, hint: "소식" }, `${item.title} ${item.summary}`));
      articles.forEach((item) => push({ view: "archive", id: item.id, title: item.title, hint: "아카이브" }, `${item.title} ${item.summary}`));
      temples.forEach((item) => push({ view: "temples", id: item.id, title: item.name, hint: "사찰" }, `${item.name} ${item.relation} ${item.region}`));
      store.ideas.forEach((item) => push({ view: "ideas", id: item.id, title: item.title, hint: "법회안" }, `${item.title} ${item.summary} ${item.outline.join(" ")}`));
      store.suggestions.forEach((item) =>
        push({ view: "suggestions", id: item.id, title: item.title, hint: "건의함" }, `${item.title} ${item.body}`),
      );
      meetings.forEach((item) => push({ view: "meetings", id: item.id, title: item.title, hint: "지회장단" }, `${item.title} ${item.agenda.join(" ")}`));
      return hits
        .sort((a, b) => Number(!norm(a.title).includes(q)) - Number(!norm(b.title).includes(q)))
        .slice(0, 8);
    };

    return {
      route,
      go,
      month,
      setMonth: setMonthState,
      ideas: store.ideas,
      suggestions: store.suggestions,
      member: store.member,
      addIdea: (idea) => {
        const next: Idea = { ...idea, id: `idea-${Date.now()}`, createdAt: new Date().toISOString().slice(0, 10) };
        setStore((prev) => ({ ...prev, ideas: [next, ...prev.ideas] }));
        setToast("이 브라우저에만 올라갔습니다.");
        go("ideas", next.id);
      },
      addSuggestion: (item) => {
        const next: Suggestion = { ...item, id: `sug-${Date.now()}`, createdAt: new Date().toISOString().slice(0, 10) };
        setStore((prev) => ({ ...prev, suggestions: [next, ...prev.suggestions] }));
        setToast("접수되었습니다. 이 브라우저에만 남습니다.");
        go("suggestions", next.id);
      },
      setMember: (member) => setStore((prev) => ({ ...prev, member })),
      resetDemo: () => {
        localStorage.removeItem(STORAGE);
        setStore({ ideas: seedIdeas, suggestions: seedSuggestions, member: null });
        setToast("시연 기록을 처음 상태로 되돌렸습니다.");
      },
      bookingId,
      openBooking: setBookingId,
      closeBooking: () => setBookingId(null),
      guideOpen,
      setGuideOpen,
      toast,
      notify: setToast,
      search,
    };
  }, [route, month, store, bookingId, guideOpen, toast]);

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}
