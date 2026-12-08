import { d } from "../utils/roomUtils.js";
import { h } from "../utils/validation.js";

// 3
export const e = (a, b) =>
  !a.some(x => x.roomId === b.roomId && x.date === b.date && b.startTime < x.endTime && x.startTime < b.endTime);

// 4
export const f = (a, b, c) => {
  if (!a.some(x => x.id === c.roomId)) return { success: false, bookings: b, error: "аудитория табылмады" };
  const p = h(b, c);
  if (p) return { success: false, bookings: b, error: p };
  if (c.startTime >= c.endTime) return { success: false, bookings: b, error: "уакыт аралыгы дурыс емес" };
  if (!e(b, c)) return { success: false, bookings: b, error: "уакыт аралыктары кабаттасады" };
  return { success: true, bookings: [...b, c], error: null };
};

// 6
export const g = (a, b) => {
  if (!a.some(x => x.id === b)) return { success: false, bookings: a, error: "брондау табылмады" };
  return { success: true, bookings: a.filter(x => x.id !== b), error: null };
};

// 7
export const i = (p, q, r, s, t, u) =>
  d(p, r).filter(x => e(q, { roomId: x.id, date: s, startTime: t, endTime: u }));
