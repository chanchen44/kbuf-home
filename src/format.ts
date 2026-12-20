import type { CalEvent } from "./types";

export const YEAR = 2027;

export function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function monthCells(year: number, month: number) {
  const first = new Date(Date.UTC(year, month - 1, 1));
  const start = first.getUTCDay();
  const count = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const cells: { day: number | null; iso: string | null }[] = [];
  for (let i = 0; i < start; i += 1) cells.push({ day: null, iso: null });
  for (let day = 1; day <= count; day += 1) {
    cells.push({ day, iso: `${year}-${pad(month)}-${pad(day)}` });
  }
  while (cells.length % 7 !== 0) cells.push({ day: null, iso: null });
  return cells;
}

export function eventTouchesDay(event: CalEvent, iso: string) {
  if (!event.start || !event.end) return false;
  return iso >= event.start && iso <= event.end;
}

export function formatMd(iso: string) {
  const [, m, d] = iso.split("-");
  return `${Number(m)}월 ${Number(d)}일`;
}

export function formatRange(event: CalEvent) {
  if (event.week) return `${event.month}월 ${event.week}주`;
  if (!event.start) return `${event.month}월`;
  if (!event.end || event.start === event.end) return formatMd(event.start);
  const [, sm, sd] = event.start.split("-");
  const [, em, ed] = event.end.split("-");
  if (sm === em) return `${Number(sm)}월 ${Number(sd)}일–${Number(ed)}일`;
  return `${formatMd(event.start)}–${formatMd(event.end)}`;
}

export function formatFull(iso: string) {
  const [y, m, d] = iso.split("-");
  return `${y}.${m}.${d}`;
}

export function eventsOnDay(events: CalEvent[], iso: string) {
  return events.filter((event) => eventTouchesDay(event, iso));
}

export function weekdayLabels() {
  return ["일", "월", "화", "수", "목", "금", "토"];
}
