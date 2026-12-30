/* The lower 48 as a field of dots, projected with Albers so the shape looks right. */
const outline = [[-124.7,48.4],[-122.8,49],[-108,49],[-95.2,49],[-94.6,48.7],[-92.5,48.4],[-89.6,48],[-92,46.7],[-90.5,46.6],[-87.5,46.5],[-84.8,46.5],[-84.7,45.9],[-87,45.7],[-88,44.6],[-87.7,43],[-87.5,41.7],[-86.8,41.8],[-86.3,43],[-86.2,44.7],[-85,45.7],[-83.5,45.3],[-83.4,44],[-82.5,43],[-83.1,42],[-82.5,41.4],[-81,41.8],[-79,42.7],[-79,43.3],[-76.5,43.5],[-75,45],[-71.5,45],[-70.3,46],[-69.2,47.4],[-67.8,47],[-67,44.8],[-70,43.7],[-70.8,42.7],[-70,41.7],[-73.8,40.7],[-74,39.7],[-75.3,38],[-76,36.9],[-75.6,35.3],[-77.5,34.3],[-79.2,33.2],[-81,32],[-81.4,30.5],[-80.1,27],[-80.4,25.2],[-81.8,26],[-82.8,28],[-83.9,30],[-85.3,29.7],[-88,30.3],[-89.5,30.2],[-89.2,29.1],[-91.5,29.4],[-94,29.6],[-97,27.9],[-97.3,25.9],[-99.2,26.5],[-101.2,29.7],[-102.5,29.7],[-103.2,29],[-104.8,29.7],[-106.5,31.8],[-108.2,31.8],[-108.2,31.3],[-111,31.3],[-114.8,32.5],[-117.1,32.5],[-118.5,34],[-120.6,34.6],[-122.4,37.2],[-123.8,39.3],[-124.3,40.4],[-124,43],[-124,46.2]];
const R = Math.PI / 180, p1 = 29.5 * R, p2 = 45.5 * R, n = (Math.sin(p1) + Math.sin(p2)) / 2, C = Math.cos(p1) ** 2 + 2 * n * Math.sin(p1), r0 = Math.sqrt(C - 2 * n * Math.sin(37.5 * R)) / n;
const raw = ([lon, lat]) => { const r = Math.sqrt(C - 2 * n * Math.sin(lat * R)) / n, t = n * (lon + 96) * R; return [r * Math.sin(t), -(r0 - r * Math.cos(t))]; };
const pts = outline.map(raw), xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), minX = Math.min(...xs), minY = Math.min(...ys), k = 940 / (Math.max(...xs) - minX);
const round = v => Math.round(v * 10) / 10;
export const project = c => { const [x, y] = raw(c); return [round((x - minX) * k + 30), round((y - minY) * k + 30)]; };
export const size = [1000, round((Math.max(...ys) - minY) * k + 60)];
const poly = outline.map(project);
const inside = (x, y) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i], [d, e] = poly[j]; if (b > y !== e > y && x < ((d - a) * (y - b)) / (e - b) + a) c = !c; } return c; };
export const dots = [];
for (let y = 24, r = 0; y < size[1]; y += 14.5, r++) for (let x = 24 + (r % 2) * 8.4; x < 990; x += 16.8) if (inside(x, y)) dots.push([round(x), round(y)]);
/* gentle arc between two stops */
export const arc = (a, b, bend = 0.16) => { const [x1, y1] = a, [x2, y2] = b, dx = x2 - x1, dy = y2 - y1; return `M${x1} ${y1} Q${round((x1 + x2) / 2 + dy * bend)} ${round((y1 + y2) / 2 - dx * bend)} ${x2} ${y2}`; };
