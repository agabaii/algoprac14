// 1
export const c = (a, b) => a.filter(x => x.name.toLowerCase().includes(b.toLowerCase()));

// 2
export const d = (a, b) => a.filter(x => x.capacity >= b);
