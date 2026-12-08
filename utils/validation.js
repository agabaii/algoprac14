// 5
export const h = (a, b) => {
  if (typeof b.studentName !== "string" || b.studentName.trim() === "") return "студенттин аты дурыс емес";
  if (!Number.isInteger(b.id) || b.id <= 0) return "id дурыс емес";
  if (a.some(x => x.id === b.id)) return "id кайталанады";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(b.date) || new Date(b.date + "T00:00:00Z").toISOString().slice(0, 10) !== b.date) return "кун форматы дурыс емес";
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(b.startTime) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(b.endTime)) return "уакыт форматы дурыс емес";
  return null;
};
