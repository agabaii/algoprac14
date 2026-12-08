import { a, b } from "./data/data.js";
import { c, d } from "./utils/roomUtils.js";
import { f, g, i } from "./services/bookingService.js";

const j = (id, roomId, startTime, endTime, studentName = "Aida") => ({ id, roomId, studentName, date: "2026-12-10", startTime, endTime });
const k = x => x.map(y => y.name).join(", ");
const l = x => (x.success ? "сатти" : x.error);
const m = (x, y) => console.log("кутилетин:", x, "| накты:", y);

// 1
m("301 | 301, 502", k(c(a, "301")) + " | " + k(d(a, 30)));

// 2
m("бас тарту: уакыт аралыктары кабаттасады", l(f(a, b, j(2, 1, "09:30", "10:30"))));

// 3
m("сатти", l(f(a, b, j(3, 1, "11:30", "12:00"))));

// 4
m("сатти", l(f(a, b, j(4, 2, "10:00", "11:30"))));

// 5
m("бас тарту: уакыт аралыгы дурыс емес", l(f(a, b, j(5, 1, "11:00", "10:00"))));

// 6
m("бас тарту: аудитория табылмады", l(f(a, b, j(6, 999, "10:00", "11:00"))));

// 7
m("бас тарту: id кайталанады", l(f(a, b, j(1, 2, "10:00", "11:00"))));

// 8
m("бас тарту: студенттин аты дурыс емес", l(f(a, b, j(8, 2, "10:00", "11:00", ""))));

// 9
const n = g(b, 1);
m("сатти | 0", l(n) + " | " + n.bookings.length);

// 10
m("бас тарту: брондау табылмады", l(g(b, 99)));

// 11
m("502", k(i(a, b, 30, "2026-12-10", "10:00", "11:00")));

// 12
m("бастапкы дерек озгермеди: 1", b.length);
