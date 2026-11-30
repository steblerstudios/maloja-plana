/*! Anatomy-Kit, MIT, Lizenz: /licenses/anatomy-LICENSE.txt — «Wie die Schweiz entscheidet: zum Ausprobieren», Stebler Studios */
const AZIMUTH = 45;
const ELEVATION = 30;
const SHADES = 4;
const RADIANS = Math.PI / 180;
const UNIT = Math.sqrt(1.6);
function cameraOf({ scale, azimuth = AZIMUTH, elevation = ELEVATION }) {
    const a = azimuth * RADIANS;
    const e = elevation * RADIANS;
    return { sinA: Math.sin(a), cosA: Math.cos(a), sinE: Math.sin(e), cosE: Math.cos(e), k: scale * UNIT };
}
function iso([x, y, z], projection) {
    const { origin } = projection;
    const { sinA, cosA, sinE, cosE, k } = cameraOf(projection);
    return [origin[0] + (x * sinA - y * cosA) * k, origin[1] + ((x * cosA + y * sinA) * sinE - z * cosE) * k];
}
function towardViewer(projection) {
    const { sinA, cosA } = cameraOf(projection);
    return [cosA, sinA];
}
function depthOf([x, y, z], projection) {
    const { sinA, cosA, sinE, cosE } = cameraOf(projection);
    return (x * cosA + y * sinA) * cosE + z * sinE;
}
const tenth = (value) => {
    const text = (Math.round(value * 10) / 10).toFixed(1).replace(/\.0$/, "");
    return text === "-0" ? "0" : text;
};
function pathOf(points, closed = false) {
    if (!points.length)
        return "";
    return points.map(([x, y], at) => `${at ? "L" : "M"}${tenth(x)} ${tenth(y)}`).join("") + (closed ? "Z" : "");
}
const joinPaths = (paths) => paths.filter(Boolean).join("");
function roundedPlan({ x, y, w, d, r }, steps = 8) {
    const radius = Math.max(0, Math.min(r, w / 2, d / 2));
    const corners = [
        [x + w - radius, y + radius, -90],
        [x + w - radius, y + d - radius, 0],
        [x + radius, y + d - radius, 90],
        [x + radius, y + radius, 180],
    ];
    const out = [];
    for (const [cx, cy, start] of corners) {
        const count = radius > 0 ? steps : 0;
        for (let step = 0; step <= count; step++) {
            const angle = (start + (count ? (90 * step) / count : 45)) * RADIANS;
            out.push([cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)]);
        }
    }
    return out;
}
function signedArea(points) {
    let area = 0;
    for (let index = 0; index < points.length; index++) {
        const [ax, ay] = points[index];
        const [bx, by] = points[(index + 1) % points.length];
        area += ax * by - bx * ay;
    }
    return area / 2;
}
const oriented = (points) => (signedArea(points) < 0 ? [...points].reverse() : points);
function convexHull(points) {
    const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    if (sorted.length < 3)
        return sorted;
    const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const lower = [];
    for (const point of sorted) {
        while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], point) <= 0)
            lower.pop();
        lower.push(point);
    }
    const upper = [];
    for (let index = sorted.length - 1; index >= 0; index--) {
        const point = sorted[index];
        while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], point) <= 0)
            upper.pop();
        upper.push(point);
    }
    return [...lower.slice(0, -1), ...upper.slice(0, -1)];
}
function runsOf(flags, want) {
    const count = flags.length;
    const runs = [];
    const start = flags.findIndex((flag, index) => flag !== flags[(index + count - 1) % count]);
    if (start < 0)
        return flags[0] === want ? [Array.from({ length: count + 1 }, (_, index) => index % count)] : [];
    let run = null;
    for (let step = 0; step < count; step++) {
        const index = (start + step) % count;
        if (flags[index] === want) {
            if (!run)
                run = [index];
            run.push((index + 1) % count);
        }
        else if (run) {
            runs.push(run);
            run = null;
        }
    }
    if (run)
        runs.push(run);
    return runs;
}
function extrude(ring, z, height, projection, options = {}) {
    const convex = options.convex ?? true;
    const count = ring.length;
    const counter = signedArea(ring) > 0;
    const [vx, vy] = towardViewer(projection);
    const { sinA, cosA } = cameraOf(projection);
    const normals = ring.map(([ax, ay], index) => {
        const [bx, by] = ring[(index + 1) % count];
        const dx = bx - ax;
        const dy = by - ay;
        const length = Math.hypot(dx, dy) || 1;
        return (counter ? [dy / length, -dx / length] : [-dy / length, dx / length]);
    });
    const facing = normals.map(([nx, ny]) => nx * vx + ny * vy > 1e-9);
    const top = ring.map(([x, y]) => iso([x, y, z + height], projection));
    const bottom = ring.map(([x, y]) => iso([x, y, z], projection));
    const outline = [];
    const crease = [];
    for (const run of runsOf(facing, false))
        outline.push(pathOf(run.map((index) => top[index])));
    for (const run of runsOf(facing, true)) {
        crease.push(pathOf(run.map((index) => top[index])));
        if (height > 0)
            outline.push(pathOf(run.map((index) => bottom[index])));
    }
    if (height > 0) {
        for (let index = 0; index < count; index++) {
            if (facing[(index + count - 1) % count] !== facing[index])
                outline.push(pathOf([top[index], bottom[index]]));
        }
    }
    let fill;
    if (convex) {
        fill = pathOf(convexHull([...top, ...bottom]), true);
    }
    else {
        const parts = [pathOf(oriented(top), true), pathOf(oriented(bottom), true)];
        for (let index = 0; index < count; index++) {
            if (!facing[index])
                continue;
            const next = (index + 1) % count;
            parts.push(pathOf(oriented([top[index], top[next], bottom[next], bottom[index]]), true));
        }
        fill = parts.join("");
    }
    const buckets = Array.from({ length: SHADES }, () => []);
    if (height > 0) {
        const [lx, ly] = [-sinA, cosA];
        for (let index = 0; index < count; index++) {
            if (!facing[index])
                continue;
            const [nx, ny] = normals[index];
            const lit = (nx * lx + ny * ly + 1) / 2;
            const shade = Math.min(SHADES - 1, Math.max(0, Math.floor(lit * SHADES)));
            const next = (index + 1) % count;
            buckets[shade].push(pathOf(oriented([top[index], top[next], bottom[next], bottom[index]]), true));
        }
    }
    let bevel;
    if (options.bevel && options.bevel > 0) {
        const by = options.bevel;
        const inset = ring.map(([x, y], index) => {
            const [ax, ay] = normals[(index + count - 1) % count];
            const [bx, by2] = normals[index];
            const mx = ax + bx;
            const my = ay + by2;
            const length = Math.hypot(mx, my) || 1;
            return [x - (mx / length) * by, y - (my / length) * by];
        });
        const insetTop = inset.map(([x, y]) => iso([x, y, z + height], projection));
        bevel = runsOf(facing, true)
            .map((run) => pathOf([top[run[0]], ...run.slice(1, -1).map((index) => insetTop[index]), top[run[run.length - 1]]]))
            .join("");
    }
    return {
        fill,
        outline: outline.join(""),
        crease: crease.join(""),
        top: pathOf(oriented(top), true),
        shades: buckets.map((paths) => paths.join("")),
        bevel,
    };
}
const ringOf = (plan, steps = 8) => roundedPlan(plan, steps);
function slabOf(plan, z, height, projection, steps = 8, bevel = 0) {
    return extrude(ringOf(plan, steps), z, height, projection, { convex: true, bevel });
}
function circleRing(cx, cy, radius, steps = 40) {
    return Array.from({ length: steps }, (_, step) => {
        const angle = (step / steps) * Math.PI * 2;
        return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)];
    });
}
function cylinder(cx, cy, radius, z, height, projection, steps = 32, bevel = 0) {
    return extrude(circleRing(cx, cy, radius, steps), z, height, projection, { convex: true, bevel });
}
const insetPlan = ({ x, y, w, d, r }, by) => ({ x: x + by, y: y + by, w: w - by * 2, d: d - by * 2, r: Math.max(0, r - by) });
function onTop(points, z, projection, closed = false) {
    return pathOf(points.map(([x, y]) => iso([x, y, z], projection)), closed);
}
const planOutline = (plan, z, projection, steps = 8) => onTop(ringOf(plan, steps), z, projection, true);
const lineOnTop = (from, to, z, projection) => onTop([from, to], z, projection);
const segment = (from, to, projection) => pathOf([iso(from, projection), iso(to, projection)]);
const rise = (at, from, to, projection) => segment([at[0], at[1], from], [at[0], at[1], to], projection);
const ring = (cx, cy, radius, z, projection, steps = 40) => onTop(circleRing(cx, cy, radius, steps), z, projection, true);
const pointsAt = (points, projection) => points.map((point) => iso(point, projection));
function dotGrid(x, y, columns, rows, gap, z, projection) {
    const dots = [];
    for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++)
            dots.push(iso([x + column * gap, y + row * gap, z], projection));
    }
    return dots;
}
function corners({ x, y, w, d }, inset = 0) {
    return [
        [x + inset, y + inset],
        [x + w - inset, y + inset],
        [x + inset, y + d - inset],
        [x + w - inset, y + d - inset],
    ];
}
function boxCorners({ x, y, w, d }, z0, z1) {
    const out = [];
    for (const px of [x, x + w])
        for (const py of [y, y + d])
            for (const z of [z0, z1])
                out.push([px, py, z]);
    return out;
}
function knurl(cx, cy, radius, z0, z1, count, projection, inset = 0.4) {
    const [vx, vy] = towardViewer(projection);
    const lines = [];
    for (let index = 0; index < count; index++) {
        const angle = (index / count) * Math.PI * 2;
        const nx = Math.cos(angle);
        const ny = Math.sin(angle);
        if (nx * vx + ny * vy < 0.15)
            continue;
        lines.push(segment([cx + radius * nx, cy + radius * ny, z0 + inset], [cx + radius * nx, cy + radius * ny, z1 - inset], projection));
    }
    return lines.join("");
}
function sideArc(cx, cy, radius, z, projection, steps = 24) {
    const [vx, vy] = towardViewer(projection);
    const facing = Math.atan2(vy, vx);
    const points = [];
    for (let step = 0; step <= steps; step++) {
        const angle = facing - Math.PI / 2 + (step / steps) * Math.PI;
        points.push(iso([cx + radius * Math.cos(angle), cy + radius * Math.sin(angle), z], projection));
    }
    return pathOf(points);
}
function ringSeam(ring, z, projection) {
    const count = ring.length;
    const counter = signedArea(ring) > 0;
    const [vx, vy] = towardViewer(projection);
    const facing = ring.map(([ax, ay], index) => {
        const [bx, by] = ring[(index + 1) % count];
        const dx = bx - ax;
        const dy = by - ay;
        const [nx, ny] = counter ? [dy, -dx] : [-dy, dx];
        return nx * vx + ny * vy > 1e-9;
    });
    return runsOf(facing, true).map((run) => pathOf(run.map((index) => iso([ring[index][0], ring[index][1], z], projection)))).join("");
}
const sideSeam = (plan, z, projection, steps = 8) => ringSeam(ringOf(plan, steps), z, projection);
function sideRing(center, radius, axis, projection, steps = 20) {
    const [px, py, pz] = center;
    const points = [];
    for (let step = 0; step < steps; step++) {
        const angle = (step / steps) * Math.PI * 2;
        const u = radius * Math.cos(angle);
        const v = radius * Math.sin(angle);
        points.push(iso(axis === "x" ? [px, py + u, pz + v] : [px + u, py, pz + v], projection));
    }
    return pathOf(points, true);
}
function coil(from, to, center, radius, turns, axis, projection, perTurn = 16) {
    const count = Math.max(1, Math.round(turns * perTurn));
    const back = [];
    const front = [];
    let run = [];
    let near = null;
    for (let index = 0; index <= count; index++) {
        const share = index / count;
        const angle = share * turns * Math.PI * 2;
        const u = radius * Math.cos(angle);
        const v = radius * Math.sin(angle);
        const along = from + (to - from) * share;
        const point = axis === "x" ? [along, center[0] + u, center[1] + v] : [center[0] + u, along, center[1] + v];
        const normal = axis === "x" ? [0, Math.cos(angle), Math.sin(angle)] : [Math.cos(angle), 0, Math.sin(angle)];
        const facing = depthOf(normal, projection) > 0;
        const flat = iso(point, projection);
        if (near === null)
            near = facing;
        if (facing !== near) {
            run.push(flat);
            (near ? front : back).push(pathOf(run));
            run = [flat];
            near = facing;
            continue;
        }
        run.push(flat);
    }
    if (run.length > 1)
        (near ? front : back).push(pathOf(run));
    return { back: back.join(""), front: front.join("") };
}
function topTicks(from, to, step, every, edge, z, lengths, projection, axis = "x") {
    const minor = [];
    const major = [];
    const first = Math.ceil(from / step) * step;
    for (let at = first, index = Math.round(first / step); at <= to + 1e-9; at += step, index++) {
        const big = index % every === 0;
        const length = big ? lengths[1] : lengths[0];
        const a = axis === "x" ? [at, edge] : [edge, at];
        const b = axis === "x" ? [at, edge + length] : [edge + length, at];
        (big ? major : minor).push(lineOnTop(a, b, z, projection));
    }
    return { minor: minor.join(""), major: major.join("") };
}
function sideTicks(from, to, step, every, face, top, lengths, projection, axis = "x") {
    const minor = [];
    const major = [];
    const first = Math.ceil(from / step) * step;
    for (let at = first, index = Math.round(first / step); at <= to + 1e-9; at += step, index++) {
        const big = index % every === 0;
        const length = big ? lengths[1] : lengths[0];
        const a = axis === "x" ? [at, face, top] : [face, at, top];
        const b = axis === "x" ? [at, face, top - length] : [face, at, top - length];
        (big ? major : minor).push(segment(a, b, projection));
    }
    return { minor: minor.join(""), major: major.join("") };
}
function radialTicks(cx, cy, radius, count, every, z, lengths, projection, from = 0, span = Math.PI * 2) {
    const minor = [];
    const major = [];
    const closed = Math.abs(span - Math.PI * 2) < 1e-9;
    const steps = closed ? count : count + 1;
    for (let index = 0; index < steps; index++) {
        const angle = from + (index / count) * span;
        const big = index % every === 0;
        const inner = radius - (big ? lengths[1] : lengths[0]);
        const sx = Math.sin(angle);
        const sy = -Math.cos(angle);
        (big ? major : minor).push(lineOnTop([cx + sx * inner, cy + sy * inner], [cx + sx * radius, cy + sy * radius], z, projection));
    }
    return { minor: minor.join(""), major: major.join("") };
}
const haloOf = (plan, z, height, projection) => slabOf(plan, z, height, projection).fill;
function axisVector(projection, [dx, dy, dz]) {
    const origin = iso([0, 0, 0], projection);
    const moved = iso([dx, dy, dz], projection);
    return [moved[0] - origin[0], moved[1] - origin[1]];
}
const fine = (value) => Math.round(value * 100) / 100;
function translateAlong(projection, by) {
    const [x, y] = axisVector(projection, by);
    return `translate(${fine(x)} ${fine(y)})`;
}
const thousandth = (value) => Math.round(value * 1000) / 1000;
function axesAt(at, z, projection) {
    const origin = iso([at[0], at[1], z], projection);
    const along = (point) => {
        const [px, py] = iso(point, projection);
        return [px - origin[0], py - origin[1]];
    };
    return { origin, x: along([at[0] + 1, at[1], z]), y: along([at[0], at[1] + 1, z]), z: along([at[0], at[1], z + 1]) };
}
const matrixOf = (u, v, origin) => `matrix(${thousandth(u[0])} ${thousandth(u[1])} ${thousandth(v[0])} ${thousandth(v[1])} ${thousandth(origin[0])} ${thousandth(origin[1])})`;
function holdStill(element, [dx, dy]) {
    const text = dx || dy ? `translate(${-dx} ${-dy})` : "";
    element.querySelectorAll("[data-hold]").forEach((node) => (text ? node.setAttribute("transform", text) : node.removeAttribute("transform")));
}
function topMatrix(at, z, projection, along = "x") {
    const { origin, x, y } = axesAt(at, z, projection);
    return along === "x" ? matrixOf(x, y, origin) : matrixOf([-y[0], -y[1]], x, origin);
}
function sideMatrix(at, z, projection, face) {
    const { origin, x, y, z: up } = axesAt(at, z, projection);
    const down = [-up[0], -up[1]];
    return face === "left" ? matrixOf(x, down, origin) : matrixOf([-y[0], -y[1]], down, origin);
}
function screenRise(height, projection) {
    const { cosE, k } = cameraOf(projection);
    return height * cosE * k;
}
function fitProjection(points, width, height, { pad = 24, headroom = 0, azimuth = AZIMUTH, elevation = ELEVATION } = {}) {
    const unit = { origin: [0, 0], scale: 1, azimuth, elevation };
    const flat = points.map((point) => iso(point, unit));
    const xs = flat.map(([x]) => x);
    const ys = flat.map(([, y]) => y);
    const left = Math.min(...xs);
    const right = Math.max(...xs);
    const up = Math.min(...ys);
    const down = Math.max(...ys);
    const scale = Math.min((width - pad * 2) / (right - left), (height - pad * 2 - headroom) / (down - up));
    return {
        origin: [width / 2 - ((left + right) / 2) * scale, headroom + (height - headroom) / 2 - ((up + down) / 2) * scale],
        scale,
        azimuth,
        elevation,
    };
}
const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const attrs = (pairs) => Object.entries(pairs)
    .filter(([, value]) => value !== undefined && value !== false)
    .map(([key, value]) => ` ${key}="${escape(String(value))}"`)
    .join("");
function solidSvg(paths, { tone = "hi", crease = "faint", halo = false, lit = false, flat = false, className, inner = "" } = {}) {
    const parts = [];
    if (halo)
        parts.push(`<path class="iso-halo" d="${paths.fill}"/>`);
    parts.push(`<path class="iso-fill" d="${paths.fill}"/>`);
    if (!flat) {
        paths.shades.forEach((d, shade) => {
            if (d)
                parts.push(`<path class="iso-shade" data-shade="${shade}" d="${d}"/>`);
        });
        parts.push(`<path class="iso-top" d="${paths.top}"/>`);
    }
    if (crease !== "none" && paths.crease)
        parts.push(`<path class="iso-line iso-crease" data-tone="${crease}" d="${paths.crease}"/>`);
    if (crease !== "none" && paths.bevel)
        parts.push(`<path class="iso-line iso-bevel" data-tone="${crease}" d="${paths.bevel}"/>`);
    if (inner)
        parts.push(inner);
    parts.push(`<path class="iso-line iso-edge" data-tone="${tone}" d="${paths.outline}"/>`);
    return `<g${attrs({ class: className ? `iso-solid ${className}` : "iso-solid", "data-lit": lit ? "" : undefined, "data-seamless": paths.seamless ? "" : undefined })}>${parts.join("")}</g>`;
}
function lineSvg(d, { tone = "lo", dotted = false, dashed = false, flow = false, className, free } = {}) {
    if (!d)
        return "";
    return `<path${attrs({
        class: className ? `iso-line ${className}` : "iso-line",
        "data-tone": tone,
        "data-free": free === true ? "" : free || undefined,
        "data-dotted": dotted ? "" : undefined,
        "data-dashed": dashed ? "" : undefined,
        "data-flow": flow ? "" : undefined,
        d,
    })}/>`;
}
function dotsSvg(points, { size = 0.5, tone = "mid", pulse = false } = {}) {
    const dots = points
        .map(([x, y, alpha], index) => `<circle cx="${tenth(x)}" cy="${tenth(y)}" r="${size}"${alpha !== undefined && alpha < 1 ? ` fill-opacity="${Math.max(0, alpha).toFixed(2)}"` : ""}${pulse ? ` data-pulse="" style="--pulse-at:${(index * 137) % 1600}ms"` : ""}/>`)
        .join("");
    return `<g class="iso-dots" data-tone="${tone}">${dots}</g>`;
}
function fadedSvg(list, style = {}) {
    const groups = new Map();
    for (const entry of list) {
        const [d, alpha] = Array.isArray(entry) ? entry : [entry.d, entry.alpha];
        if (!d || !(alpha > 0.02))
            continue;
        const level = Math.min(1, Math.round(alpha * 20) / 20);
        groups.set(level, (groups.get(level) ?? "") + d);
    }
    return [...groups].map(([alpha, d]) => (alpha >= 1 ? lineSvg(d, style) : `<g opacity="${alpha.toFixed(2)}">${lineSvg(d, style)}</g>`)).join("");
}
function fadeLineSvg(points, { fade = [0, 0], tone = "lo", className, stops = 6 } = {}) {
    if (points.length < 2)
        return "";
    const ease = (t) => t * t * (3 - 2 * t);
    const hashOf = (text) => {
        let hash = 2166136261;
        for (let index = 0; index < text.length; index++)
            hash = Math.imul(hash ^ text.charCodeAt(index), 16777619);
        return (hash >>> 0).toString(36);
    };
    const lengths = [0];
    for (let index = 1; index < points.length; index++)
        lengths.push(lengths[index - 1] + Math.hypot(points[index][0] - points[index - 1][0], points[index][1] - points[index - 1][1]));
    const at = (length) => {
        let index = 1;
        while (index < points.length - 1 && lengths[index] < length)
            index++;
        const span = lengths[index] - lengths[index - 1] || 1;
        const t = Math.max(0, Math.min(1, (length - lengths[index - 1]) / span));
        return [points[index - 1][0] + (points[index][0] - points[index - 1][0]) * t, points[index - 1][1] + (points[index][1] - points[index - 1][1]) * t];
    };
    const pieceOf = (from, to) => [at(from), ...points.filter((_, index) => lengths[index] > from + 1e-6 && lengths[index] < to - 1e-6), at(to)];
    const total = lengths[lengths.length - 1];
    if (total < 1e-6)
        return "";
    let [start, end] = Array.isArray(fade) ? fade : [fade, fade];
    if (start + end > total) {
        const share = total / (start + end);
        start *= share;
        end *= share;
    }
    const paint = `var(--anatomy-${tone})`;
    const ramp = (piece, rising) => {
        const d = pathOf(piece);
        const [x1, y1] = piece[0];
        const [x2, y2] = piece[piece.length - 1];
        const id = `iso-fade-${hashOf(`${d}|${tone}|${rising}`)}`;
        const marks = Array.from({ length: stops + 1 }, (_, index) => {
            const t = index / stops;
            const alpha = ease(rising ? t : 1 - t);
            return `<stop offset="${t.toFixed(3)}" stop-opacity="${alpha.toFixed(3)}" style="stop-color:${paint}"/>`;
        }).join("");
        const gradient = `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${tenth(x1)}" y1="${tenth(y1)}" x2="${tenth(x2)}" y2="${tenth(y2)}">${marks}</linearGradient>`;
        return `<defs>${gradient}</defs><path${attrs({ class: className ? `iso-line ${className}` : "iso-line", "data-tone": tone, "data-free": rising ? "start" : "end", d, style: `stroke:url(#${id})` })}/>`;
    };
    const parts = [];
    if (start > 0.05)
        parts.push(ramp(pieceOf(0, start), true));
    if (total - end - start > 0.05)
        parts.push(lineSvg(pathOf(pieceOf(start, total - end)), { tone, className }));
    if (end > 0.05)
        parts.push(ramp(pieceOf(total - end, total), false));
    return `<g class="iso-fade">${parts.join("")}</g>`;
}
function wireSvg(from, to, { via = [], tone = "lo", dotted = false, dashed = false, flow = false, ends = "both", size = 1.2 } = {}) {
    const d = pathOf([from, ...via, to]);
    const end = ([x, y]) => `<circle class="iso-wire-end" cx="${tenth(x)}" cy="${tenth(y)}" r="${size}"/>`;
    return `<g class="iso-wire" data-tone="${tone}">${lineSvg(d, { tone, dotted, dashed, flow })}${ends === "both" || ends === "from" ? end(from) : ""}${ends === "both" || ends === "to" ? end(to) : ""}</g>`;
}
function faceTextSvg(transform, text, { size = 3, tone = "mid", anchor = "start" } = {}) {
    return `<text class="iso-face-text" data-tone="${tone}" transform="${transform}" font-size="${size}" text-anchor="${anchor}">${escape(text)}</text>`;
}
function groupSvg(children, extra = {}) {
    return `<g${attrs(extra)}>${Array.isArray(children) ? children.join("") : children}</g>`;
}
function figureSvg({ width, height, label, body, standalone = false, className }) {
    const style = standalone ? `<style>${ISO_CSS}</style>` : "";
    return `<svg${attrs({
        xmlns: "http://www.w3.org/2000/svg",
        class: `iso-svg${standalone ? " iso" : ""}${className ? ` ${className}` : ""}`,
        "data-theme": standalone || undefined,
        viewBox: `0 0 ${width} ${height}`,
        role: "img",
        "aria-label": label,
    })}>${style}${Array.isArray(body) ? body.join("") : body}</svg>`;
}
function swatchSvg(mark) {
    if (mark === "raised" || mark === "flat" || mark === "lit") {
        const body = mark === "flat" ? "M2 6.5 8 3.5 14 6.5 8 9.5Z" : "M2 4.5 8 1.5 14 4.5 14 6 8 9 2 6Z";
        const crease = mark === "flat" ? "" : `<path class="iso-swatch-crease" d="M2 4.5 8 7.5 14 4.5"/>`;
        return `<svg class="iso-swatch" data-mark="${mark}" viewBox="0 0 16 10" aria-hidden="true"><path d="${body}"/>${crease}</svg>`;
    }
    return `<svg class="iso-swatch" data-mark="${mark}" viewBox="0 0 16 10" aria-hidden="true"><path d="M1.5 5h13"/></svg>`;
}
function plateHtml({ fig, title, hint, readout = "", keys = [], caption, body }) {
    const corner = (name, text, extra = "") => `<span class="iso-plate-corner" data-corner="${name}"${extra}>${escape(text)}</span>`;
    const legend = keys.length || caption
        ? `<figcaption class="iso-legend">${keys.length ? `<span class="iso-keys">${keys.map((key) => `<span class="iso-key">${swatchSvg(key.mark)}${escape(key.label)}</span>`).join("")}</span>` : ""}${caption ? `<span class="iso-caption">${escape(caption)}</span>` : ""}</figcaption>`
        : "";
    return `<figure class="iso-figure"><div class="iso-plate"><div class="iso-plate-corners" aria-hidden="true">${corner("fig", fig)}${title ? corner("title", title) : ""}${hint ? corner("hint", hint) : ""}${corner("readout", readout, " data-readout")}</div>${body}</div>${legend}</figure>`;
}
function pageHtml({ title, theme = "dark", body, script = "", width = 650 }) {
    return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escape(title)}</title><style>${ISO_CSS}${PAGE_CSS.replace("__WIDTH__", String(width))}</style></head><body class="iso" data-theme="${theme}"><main class="iso-page">${body}</main>${script ? `<script type="module">${script.replace(/<\/(script)/gi, "<\\/$1")}<\/script>` : ""}</body></html>`;
}
const PAGE_CSS = `
*{box-sizing:border-box}
html{color-scheme:dark}
body[data-theme="light"]{color-scheme:light}
body{margin:0;background:var(--anatomy-page);color:var(--anatomy-text);font:14px/1.6 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-font-smoothing:antialiased}
.iso-page{width:min(__WIDTH__px,100% - 32px);margin:64px auto 96px}
`;
const ISO_CSS = `
.iso{
  --anatomy-page:#0b0b0b;--anatomy-card:#131313;--anatomy-text:#a3a3a3;--anatomy-strong:#e6e6e6;--anatomy-muted:#6e6e6e;
  --anatomy-paper:#131313;--anatomy-face:#1b1b1b;--anatomy-top:#1c1c1c;
  --anatomy-shade-0:#0f0f0f;--anatomy-shade-1:#121212;--anatomy-shade-2:#151515;--anatomy-shade-3:#181818;
  --anatomy-lit-top:#262626;--anatomy-lit-shade:#1d1d1d;
  --anatomy-hi:#d4d4d4;--anatomy-mid:#6a6a6a;--anatomy-lo:#3e3e3e;--anatomy-faint:#2a2a2a;--anatomy-lit:#ffffff;
  --anatomy-halo:#050505;--anatomy-halo-opacity:.9;--anatomy-dot:#e6e6e6;
  --anatomy-red:#ff6b6b;--anatomy-green:#6be0a0;--anatomy-blue:#6b9bff;
  --anatomy-weight:.6px;--anatomy-ease:cubic-bezier(.32,.72,0,1);
  --anatomy-mono:ui-monospace,"SF Mono",Menlo,Consolas,monospace;
  --anatomy-lift:inset 0 1px 0 0 #ffffff0a,inset 0 0 0 1px #ffffff06,0 0 0 1px #00000026,0 1px 1px -.5px #00000014,0 3px 3px -1.5px #00000014,0 6px 6px -3px #00000014,0 12px 12px -6px #00000014;
}
.iso[data-theme="light"]{
  --anatomy-page:#f2f2ef;--anatomy-card:#fbfbfa;--anatomy-text:#57575a;--anatomy-strong:#18181a;--anatomy-muted:#8c8c90;
  --anatomy-paper:#fbfbfa;--anatomy-face:#ffffff;--anatomy-top:#ffffff;
  --anatomy-shade-0:#dcdcd9;--anatomy-shade-1:#e5e5e2;--anatomy-shade-2:#ededea;--anatomy-shade-3:#f4f4f1;
  --anatomy-lit-top:#ffffff;--anatomy-lit-shade:#eeeeeb;
  --anatomy-hi:#26262a;--anatomy-mid:#8a8a8f;--anatomy-lo:#b4b4b8;--anatomy-faint:#d4d4d6;--anatomy-lit:#000000;
  --anatomy-halo:#8a8a80;--anatomy-halo-opacity:.32;--anatomy-dot:#3a3a3e;
  --anatomy-red:#e5484d;--anatomy-green:#30a46c;--anatomy-blue:#3e63dd;
  --anatomy-lift:inset 0 1px 0 0 #ffffff,0 0 0 1px #0000000f,0 1px 1px -.5px #0000000a,0 3px 3px -1.5px #0000000a,0 6px 6px -3px #0000000a,0 12px 12px -6px #0000000a;
}
.iso-svg{display:block;width:100%;height:auto;overflow:visible}
.iso-svg path,.iso-svg circle{vector-effect:non-scaling-stroke}
.iso-fill{fill:var(--anatomy-paper);stroke:none}
.iso-solid[data-lit]>.iso-fill{fill:var(--anatomy-face)}
.iso-shade,.iso-top{stroke:none}
.iso-shade[data-shade="0"]{fill:var(--anatomy-shade-0)}
.iso-shade[data-shade="1"]{fill:var(--anatomy-shade-1)}
.iso-shade[data-shade="2"]{fill:var(--anatomy-shade-2)}
.iso-shade[data-shade="3"]{fill:var(--anatomy-shade-3)}
.iso-top{fill:var(--anatomy-top)}
.iso-solid[data-lit]>.iso-top{fill:var(--anatomy-lit-top)}
.iso-solid[data-lit]>.iso-shade{fill:var(--anatomy-lit-shade)}
.iso-solid[data-seamless]>.iso-shade,.iso-solid[data-seamless]>.iso-top{stroke-width:.4;stroke-linejoin:round}
.iso-solid[data-seamless]>.iso-shade[data-shade="0"]{stroke:var(--anatomy-shade-0)}
.iso-solid[data-seamless]>.iso-shade[data-shade="1"]{stroke:var(--anatomy-shade-1)}
.iso-solid[data-seamless]>.iso-shade[data-shade="2"]{stroke:var(--anatomy-shade-2)}
.iso-solid[data-seamless]>.iso-shade[data-shade="3"]{stroke:var(--anatomy-shade-3)}
.iso-solid[data-seamless]>.iso-top{stroke:var(--anatomy-top)}
.iso-solid[data-seamless][data-lit]>.iso-top{stroke:var(--anatomy-lit-top)}
.iso-solid[data-seamless][data-lit]>.iso-shade{stroke:var(--anatomy-lit-shade)}
.iso-solid[data-lit]>.iso-edge{stroke:var(--anatomy-lit)}
.iso-halo{fill:var(--anatomy-halo);stroke:none;filter:blur(9px);opacity:var(--anatomy-halo-opacity);transform:translateY(3px)}
.iso-line{fill:none;stroke:var(--anatomy-lo);stroke-width:var(--anatomy-weight);stroke-linecap:round;stroke-linejoin:round}
.iso-line[data-tone="hi"]{stroke:var(--anatomy-hi)}
.iso-line[data-tone="mid"]{stroke:var(--anatomy-mid)}
.iso-line[data-tone="lo"]{stroke:var(--anatomy-lo)}
.iso-line[data-tone="faint"]{stroke:var(--anatomy-faint)}
.iso-line[data-tone="lit"]{stroke:var(--anatomy-lit)}
.iso-line[data-tone="red"]{stroke:var(--anatomy-red)}
.iso-line[data-tone="green"]{stroke:var(--anatomy-green)}
.iso-line[data-tone="blue"]{stroke:var(--anatomy-blue)}
.iso-line[data-dotted]{stroke-dasharray:.01 3.5;stroke-width:1}
.iso-line[data-dashed]{stroke-dasharray:3 3}
.iso-line[data-flow]{stroke-dasharray:2 6}
.iso-wire-end{fill:var(--anatomy-paper);stroke:var(--anatomy-lo);stroke-width:var(--anatomy-weight)}
.iso-wire[data-tone="hi"] .iso-wire-end{stroke:var(--anatomy-hi)}
.iso-wire[data-tone="mid"] .iso-wire-end{stroke:var(--anatomy-mid)}
.iso-wire[data-tone="faint"] .iso-wire-end{stroke:var(--anatomy-faint)}
.iso-wire[data-tone="lit"] .iso-wire-end{stroke:var(--anatomy-lit)}
.iso-dots circle{fill:var(--anatomy-dot);stroke:none;opacity:.32}
.iso-dots[data-tone="hi"] circle{opacity:.85}
.iso-dots[data-tone="mid"] circle{opacity:.45}
.iso-dots[data-tone="lo"] circle{opacity:.22}
.iso-dots[data-tone="faint"] circle{opacity:.12}
.iso-face-text{fill:var(--anatomy-mid);font-family:var(--anatomy-mono);letter-spacing:.04em}
.iso-face-text[data-tone="hi"]{fill:var(--anatomy-hi)}
.iso-face-text[data-tone="lo"]{fill:var(--anatomy-lo)}
.iso-face-text[data-tone="faint"]{fill:var(--anatomy-faint)}
.tb-body{fill:var(--anatomy-shade-2);stroke:none}
.tb-shine{fill:var(--anatomy-top);stroke:none}
.tb-shade{fill:var(--anatomy-shade-0);stroke:none}
.tb-ring{fill:none;stroke:var(--anatomy-lo);stroke-width:.45;stroke-linecap:butt;stroke-linejoin:round}
.tb-ring[data-tone="mid"]{stroke:var(--anatomy-mid)}
.tb-ring[data-tone="faint"]{stroke:var(--anatomy-faint)}
.tb-ring[data-tone="hi"]{stroke:var(--anatomy-hi)}
@keyframes iso-flow{to{stroke-dashoffset:-32}}
@keyframes iso-pulse{0%,100%{opacity:.18}12%{opacity:1}40%{opacity:.18}}
.iso-line[data-flow]{animation:iso-flow 1600ms linear infinite}
.iso-dots circle[data-pulse]{animation:iso-pulse 1600ms steps(1,end) infinite;animation-delay:var(--pulse-at,0ms)}
.iso-figure{margin:32px 0 36px}
.iso-plate{position:relative;padding:52px 24px;border-radius:0;background:var(--anatomy-card);box-shadow:0 0 0 1px var(--anatomy-mid);--anatomy-paper:var(--anatomy-card)}
.iso-plate-corners{position:absolute;inset:18px 20px;pointer-events:none}
.iso-plate-corner{position:absolute;color:var(--anatomy-muted);font-family:var(--anatomy-mono);font-size:10.5px;line-height:1;letter-spacing:.04em;white-space:nowrap}
.iso-plate-corner[data-corner="fig"]{top:0;left:0;color:var(--anatomy-text)}
.iso-plate-corner[data-corner="title"]{top:0;right:0;text-transform:uppercase;letter-spacing:.1em}
.iso-plate-corner[data-corner="hint"]{bottom:0;left:0;text-transform:uppercase;letter-spacing:.1em}
.iso-plate-corner[data-corner="readout"]{right:0;bottom:0;color:var(--anatomy-text);font-variant-numeric:tabular-nums}
.iso-plate .iso-svg{margin:0 auto}
.iso-legend{display:grid;gap:8px;margin-top:12px;color:var(--anatomy-muted);font-size:13px;line-height:1.55}
.iso-keys{display:flex;flex-wrap:wrap;gap:6px 18px}
.iso-key{display:inline-flex;align-items:center;gap:7px}
.iso-swatch{width:16px;height:10px;flex:none;overflow:visible}
.iso-swatch path{fill:none;stroke:var(--anatomy-hi);stroke-width:1;vector-effect:non-scaling-stroke;stroke-linejoin:round;stroke-linecap:round}
.iso-swatch[data-mark="raised"] path,.iso-swatch[data-mark="flat"] path{stroke:var(--anatomy-mid)}
.iso-swatch[data-mark="lit"] path{stroke:var(--anatomy-lit)}
.iso-swatch[data-mark="dim"] path{stroke:var(--anatomy-lo)}
.iso-swatch[data-mark="dotted"] path{stroke-dasharray:.01 3;stroke-width:1.4}
.iso-swatch[data-mark="dashed"] path{stroke-dasharray:3 2.5}
.iso-swatch[data-mark="red"] path{stroke:var(--anatomy-red)}
.iso-swatch[data-mark="green"] path{stroke:var(--anatomy-green)}
.iso-swatch[data-mark="blue"] path{stroke:var(--anatomy-blue)}
.iso-swatch-crease{stroke:var(--anatomy-lo)!important}
@media (max-width:560px){.iso-plate{padding:48px 12px 70px}.iso-plate-corner[data-corner="hint"]{bottom:18px}}
@media (prefers-reduced-motion:reduce){.iso-line[data-flow],.iso-dots circle[data-pulse]{animation:none}}
`;if (document.querySelector("#uhr")) {

  const PU = {"origin":[147.21400778210113,109.70460003381964],"scale":1.5400156887839018,"azimuth":45,"elevation":30}, M = [[0,0],[42.91745197530327,-29.36140861654184],[85.83490395060655,0],[128.75235592590982,-29.36140861654184],[171.6698079012131,0],[214.58725987651636,-29.36140861654184],[257.50471185181965,0]], V = [0,2.116125578789226,4.516125578789226,2.116125578789226,4.516125578789226,2.1161255787892257,4.516125578789225], RAEDER = ["SVP","SVP","SP","SP","FDP","FDP","Mitte"], N = 18, RT = 28, RR = 24, H = 11;
  const stage = document.querySelector("#uhr"), read = document.querySelector("#uhr-stand"), still = matchMedia("(prefers-reduced-motion: reduce)");
  const raeder = M.map((_, i) => { const g = stage.querySelector('[data-rad="' + i + '"]'); return { u: g.querySelector('[data-z="u"]'), o: g.querySelector('[data-z="o"]'), s: g.querySelector('[data-z="s"]'), k: stage.querySelector('[data-kranz="' + i + '"]') }; });
  const SP = { SVP: 3, SP: 4, FDP: 5, Mitte: 6 };
  const zahn = (c, w) => { const p = [], t = 2 * Math.PI / N; for (let n = 0; n < N; n++) { const a = w + n * t; for (const [d, r] of [[-0.31, RR], [-0.17, RT], [0.17, RT], [0.31, RR]]) p.push([c[0] + r * Math.cos(a + d * t), c[1] + r * Math.sin(a + d * t)]); } return p; };
  const speichen = (c, n, w) => { let d = ""; for (let i = 0; i < n; i++) { const a = w + (i * 2 * Math.PI) / n; d += lineOnTop([c[0] + 7 * Math.cos(a), c[1] + 7 * Math.sin(a)], [c[0] + 20 * Math.cos(a), c[1] + 20 * Math.sin(a)], H, PU); } return d; };
  let drehung = 0, ziel = 0, vorsitz = 0, frame = 0, last = 0, sicht = false, gesehen = false;
  function zeichne() {
    let w = drehung;
    raeder.forEach((r, i) => { const a = i === 0 ? drehung : (w = V[i] - w); const f = zahn(M[i], a); r.u.setAttribute("d", onTop(f, H - 7, PU, true)); r.o.setAttribute("d", onTop(f, H, PU, true)); r.s.setAttribute("d", speichen(M[i], SP[RAEDER[i]], a)); });
  }
  function vorsitzen(i) { vorsitz = i; raeder.forEach((r, n) => { r.k.style.opacity = n === i ? 1 : 0; }); stage.querySelector("[data-jahr]").setAttribute("transform", translateAlong(PU, [(i * 356) / 6, 0, 0])); read.textContent = "Vorsitz bei Rad " + (i + 1) + " · " + RAEDER[i]; }
  function tick(now) {
    const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60; last = now;
    drehung += (ziel - drehung) * (1 - Math.exp(-dt / 0.3));
    const ruht = Math.abs(ziel - drehung) < 0.001;
    if (ruht) drehung = ziel;
    zeichne();
    frame = sicht && !ruht && !window.__halt2 ? requestAnimationFrame(tick) : 0;
  }
  const lauf = () => { if (still.matches) { drehung = ziel; zeichne(); return; } if (!frame && sicht) { last = 0; frame = requestAnimationFrame(tick); } };
  new IntersectionObserver((e) => { sicht = e[e.length - 1].isIntersecting; if (sicht && !gesehen) { gesehen = true; ziel += 1.2; } lauf(); }, { threshold: 0.35 }).observe(stage);
  stage.addEventListener("pointermove", (ev) => { const b = stage.getBoundingClientRect(); ziel = ((ev.clientX - b.left) / b.width) * 6; lauf(); });
  document.querySelector("#naechstes-jahr").addEventListener("click", () => { vorsitzen((vorsitz + 1) % 7); ziel += 0.7; lauf(); });
  zeichne(); vorsitzen(0);
  if (window.__PRUEF) window.__uhr = { lauf, setze: (w, i) => { window.__halt2 = true; drehung = ziel = w; zeichne(); vorsitzen(i); return stage.querySelector('[data-z="o"]').getAttribute("d").length; } };
}
if (document.querySelector("#mehr-bank")) {
  const PM = {"origin":[234.86153846153846,100.38436838650833],"scale":1.530846538442164,"azimuth":45,"elevation":30}, KANTONE = [{"name":"ZH","leute":1620020,"stimme":1},{"name":"BE","leute":1071216,"stimme":1},{"name":"VD","leute":855106,"stimme":1},{"name":"AG","leute":735808,"stimme":1},{"name":"SG","leute":540036,"stimme":1},{"name":"GE","leute":531102,"stimme":1},{"name":"LU","leute":437944,"stimme":1},{"name":"VS","leute":371288,"stimme":1},{"name":"TI","leute":358903,"stimme":1},{"name":"FR","leute":346674,"stimme":1},{"name":"BL","leute":301323,"stimme":0.5},{"name":"TG","leute":299509,"stimme":1},{"name":"SO","leute":289792,"stimme":1},{"name":"GR","leute":206138,"stimme":1},{"name":"BS","leute":201384,"stimme":0.5},{"name":"NE","leute":179518,"stimme":1},{"name":"SZ","leute":168931,"stimme":1},{"name":"ZG","leute":133739,"stimme":1},{"name":"SH","leute":88667,"stimme":1},{"name":"JU","leute":74840,"stimme":1},{"name":"AR","leute":56705,"stimme":0.5},{"name":"NW","leute":45345,"stimme":0.5},{"name":"GL","leute":42371,"stimme":1},{"name":"OW","leute":39662,"stimme":0.5},{"name":"UR","leute":38275,"stimme":1},{"name":"AI","leute":16733,"stimme":0.5}], REGELN = {"bundesrat":7,"nationalrat":200,"staenderat":46,"referendum":50000,"tage":100,"initiative":100000,"staende":23}, Z = 19.4;
  const neigung = (leute) => 7 * Math.log10(leute / 200000), zaehle = function zaehle(kantone, schub, neigungVon) {
  let ja = 0, alle = 0, staende = 0;
  const offen = kantone.map((c) => {
    const anteil = Math.min(100, Math.max(0, 50 + schub + neigungVon(c.leute)));
    ja += (c.leute * anteil) / 100; alle += c.leute;
    if (anteil > 50) staende += c.stimme;
    return anteil > 50;
  });
  return { volk: (100 * ja) / alle, staende, offen };
};
  const stage = document.querySelector("#mehr-bank"), read = document.querySelector("#mehr-stand"), regler = document.querySelector("#stimmung"), still = matchMedia("(prefers-reduced-motion: reduce)");
  const fahnen = KANTONE.map((_, i) => stage.querySelector('[data-stand="' + i + '"]')), m = (s) => stage.querySelector(s);
  const zeig = (c, f) => { const w = f * 2 * Math.PI; return lineOnTop([c[0] - Math.sin(w) * 3, c[1] + Math.cos(w) * 3], [c[0] + Math.sin(w) * 14, c[1] - Math.cos(w) * 14], Z, PM); };
  const hebe = KANTONE.map(() => 0);
  let schub = -7, ziel = -7, frame = 0, last = 0, sicht = false, gesehen = false, r1 = 0, r2 = 0, bg = 0;
  const komma = (v) => v.toFixed(1).replace(".", ",");
  function zeichne(dt) {
    const e = zaehle(KANTONE, schub, neigung), a = e.volk > 50, b = e.staende > REGELN.staende / 2, f = dt ? 1 - Math.exp(-dt / 0.14) : 1;
    KANTONE.forEach((c, i) => { hebe[i] += ((e.offen[i] ? 1 : 0) - hebe[i]) * f; fahnen[i].setAttribute("transform", translateAlong(PM, [0, 0, hebe[i] * (c.stimme === 1 ? 15 : 7.5)])); });
    m('[data-m="volk"]').setAttribute("d", zeig([247, 42], e.volk / 100));
    m('[data-m="staende"]').setAttribute("d", zeig([247, 98], e.staende / REGELN.staende));
    r1 += ((a ? 1 : 0) - r1) * f; r2 += ((b ? 1 : 0) - r2) * f; bg += ((a && b ? 1 : 0) - bg) * f;
    m('[data-m2="r1"]').setAttribute("transform", translateAlong(PM, [r1 * 6, 0, 0]));
    m('[data-m2="r2"]').setAttribute("transform", translateAlong(PM, [r2 * 6, 0, 0]));
    m('[data-m2="buegel"]').setAttribute("transform", translateAlong(PM, [0, 0, bg * 9]));
    const st = String(e.staende).replace(".", ","), text = "Volk " + komma(e.volk) + " % · Stände " + st + " von " + REGELN.staende + " · " + (a && b ? "angenommen" : a ? "scheitert am Ständemehr" : b ? "scheitert am Volksmehr" : "abgelehnt");
    if (read.textContent !== text) read.textContent = text;
  }
  function tick(now) {
    const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60; last = now;
    schub += (ziel - schub) * (1 - Math.exp(-dt / 0.45)); zeichne(dt);
    const ruht = Math.abs(ziel - schub) < 0.01 && Math.abs(bg - Math.round(bg)) < 0.01;
    if (ruht) regler.setAttribute("aria-valuetext", read.textContent);
    frame = sicht && !ruht && !window.__halt3 ? requestAnimationFrame(tick) : 0;
  }
  const lauf = () => { if (still.matches) { schub = ziel; zeichne(0); return; } if (!frame && sicht) { last = 0; frame = requestAnimationFrame(tick); } };
  new IntersectionObserver((e) => { sicht = e[e.length - 1].isIntersecting; if (sicht && !gesehen) { gesehen = true; ziel = +regler.value; } lauf(); }, { threshold: 0.35 }).observe(stage);
  regler.addEventListener("input", () => { ziel = +regler.value; lauf(); });
  zeichne(0);
  if (window.__PRUEF) window.__mehr = { lauf, setze: (s) => { window.__halt3 = true; schub = ziel = s; zeichne(0); return read.textContent; } };
}
if (document.querySelector("#sortier")) {
  const P = {"origin":[250.00338440422695,248.84024276188134],"scale":1.2317002937163473,"azimuth":45,"elevation":30}, AUFGABEN = [{"name":"Armee","ebenen":[0],"beleg":"BV 60","text":"Die Armee ist Sache des Bundes, darum bleibt sie oben."},{"name":"Geld","ebenen":[0],"beleg":"BV 99","text":"Münzen und Banknoten gibt nur der Bund aus."},{"name":"AHV","ebenen":[0],"beleg":"BV 112","text":"Die Regeln der AHV sind für die ganze Schweiz gleich und kommen vom Bund."},{"name":"Schule","ebenen":[1],"beleg":"BV 62","text":"Für die Schule sind die Kantone zuständig. Darum unterscheidet sie sich von Kanton zu Kanton."},{"name":"Kultur","ebenen":[1],"beleg":"BV 69","text":"Die Kultur liegt bei den Kantonen. Der Bund kann unterstützen, was für die ganze Schweiz wichtig ist."},{"name":"Abfall","ebenen":[1,2],"beleg":"USG 31b, BV 50","text":"Das Gesetz weist den Kehricht aus den Haushalten den Kantonen zu. Wie viel davon die Gemeinden übernehmen, regelt der Kanton."},{"name":"Steuern","ebenen":[0,1,2],"beleg":"BV 128, 129","text":"Steuern erheben alle drei. Darum stehen auf der Rechnung oft mehrere Beträge."}], YC = [-121,-50,48], RX = 188, BALL = 4.6, R0 = [188,-156,122], R1 = [188,106,6], ZIEL = [[120,-121,103.19999999999999],[112,-50,65.19999999999999],[104,48,25.200000000000003]];
  const stage = document.querySelector("#sortier"), svg = stage.querySelector("svg"), stand = document.querySelector("#ebene-stand"), txt = document.querySelector("#aufgabe-text"), still = matchMedia("(prefers-reduced-motion: reduce)");
  const kugeln = [0, 1, 2].map((n) => svg.querySelector('[data-kugel="' + n + '"]')), rahmen = [0, 1, 2].map((n) => svg.querySelector('[data-ebene="' + n + '"]')), NAME = ["Bund", "Kantone", "Gemeinden"];
  const rz = (y) => R0[2] + ((y - R0[1]) / (R1[1] - R0[1])) * (R1[2] - R0[2]) + BALL + 2;
  /** Der Weg zur Ebene i: die Rinne hinab, dann ins Becken. */
  const weg = (i) => { const s = [[RX, R0[1] + 4, rz(R0[1] + 4)], [RX, YC[i], rz(YC[i])], ZIEL[i]]; return { s, d: s.slice(1).map((p, n) => Math.hypot(p[0] - s[n][0], p[1] - s[n][1], p[2] - s[n][2]) / 95) }; };
  let wahl = 0, clock = 0, frame = 0, last = 0, sicht = false, gesehen = false;
  const gesamt = () => { const e = AUFGABEN[wahl].ebenen; return (e.length - 1) * 0.8 + Math.max(...e.map((i) => weg(i).d.reduce((a, b) => a + b, 0))) + 0.2; };
  function zeige(t) {
    const a = AUFGABEN[wahl];
    kugeln.forEach((k, n) => {
      const i = a.ebenen[n];
      if (i === undefined) { k.style.opacity = 0; return; }
      const w = weg(i); let r = t - n * 0.8;
      if (r < 0) { k.style.opacity = 0; return; }
      let leg = 0; while (leg < w.d.length - 1 && r > w.d[leg]) { r -= w.d[leg]; leg++; }
      const u = Math.min(1, r / w.d[leg]), p = w.s[leg].map((v, c) => v + (w.s[leg + 1][c] - v) * u);
      k.style.opacity = 1; k.setAttribute("transform", translateAlong(P, p));
      const platz = svg.querySelector('[data-platz="' + (leg === 0 ? 3 : i) + '"]'); if (k.parentNode !== platz) platz.appendChild(k);
    });
    const fertig = t >= gesamt();
    rahmen.forEach((r, i) => { r.style.opacity = fertig && a.ebenen.includes(i) ? 1 : 0; });
    const text = a.name + " · " + (fertig ? a.ebenen.map((i) => NAME[i]).join(", ") : "unterwegs");
    if (stand.textContent !== text) stand.textContent = text;
  }
  function tick(now) { const dt = last ? Math.min((now - last) / 1000, 0.1) : 1 / 60; last = now; clock += dt; zeige(clock); frame = sicht && clock < gesamt() + 0.2 && !window.__halt4 ? requestAnimationFrame(tick) : 0; }
  const lauf = () => { if (still.matches) { clock = 99; zeige(99); return; } if (!frame && sicht) { last = 0; frame = requestAnimationFrame(tick); } };
  function waehle(n) { wahl = n; clock = 0; txt.textContent = AUFGABEN[n].text + " (" + AUFGABEN[n].beleg + ")"; document.querySelectorAll("[data-aufgabe]").forEach((el) => el.setAttribute("aria-pressed", String(+el.dataset.aufgabe === n))); zeige(0); lauf(); }
  document.querySelectorAll("[data-aufgabe]").forEach((el) => el.addEventListener("click", () => waehle(+el.dataset.aufgabe)));
  new IntersectionObserver((e) => { sicht = e[e.length - 1].isIntersecting; if (sicht && !gesehen) { gesehen = true; waehle(6); } else lauf(); }, { threshold: 0.35 }).observe(stage);
  if (window.__PRUEF) window.__ebenen = { waehle, zeige: (n, t) => { window.__halt4 = true; wahl = n; zeige(t); return gesamt(); } };
}
if (document.querySelector("#wahlbank")) {
  const P = {"origin":[239.7497627980766,180.41283795158284],"scale":1.425495746563503,"azimuth":45,"elevation":30}, SITZE = [["Zürich",36],["Bern",24],["Waadt",19],["Aargau",16],["St. Gallen",12],["Genf",12],["Luzern",9],["Tessin",8],["Wallis",8],["Freiburg",7],["Basel-Landschaft",7],["Solothurn",6],["Thurgau",6],["Graubünden",5],["Basel-Stadt",4],["Neuenburg",4],["Schwyz",4],["Zug",3],["Schaffhausen",2],["Jura",2],["Uri",1],["Obwalden",1],["Nidwalden",1],["Glarus",1],["Appenzell Ausserrhoden",1],["Appenzell Innerrhoden",1]], SCHALE = [{"x":16,"y":36,"w":44,"d":44,"r":5},{"x":84,"y":36,"w":44,"d":44,"r":5},{"x":152,"y":36,"w":44,"d":44,"r":5},{"x":220,"y":36,"w":44,"d":44,"r":5}], PITCH = 11, CY = -20;
  const verteile = function verteile(stimmen, sitze) {
  if (sitze === 1) { const m = Math.max(...stimmen); return stimmen.map((s, i) => (i === stimmen.indexOf(m) ? 1 : 0)); }
  const summe = stimmen.reduce((a, b) => a + b, 0), vz = Math.floor(summe / (sitze + 1)) + 1;
  const m = stimmen.map((s) => Math.floor(s / vz)), rest = stimmen.map((s) => s % vz);
  while (m.reduce((a, b) => a + b, 0) < sitze) {
    const q = stimmen.map((s, i) => s / (m[i] + 1)), top = Math.max(...q);
    let w = -1; q.forEach((v, i) => { if (v === top && (w < 0 || rest[i] > rest[w])) w = i; });
    m[w]++;
  }
  return m;
};
  const stage = document.querySelector("#wahlbank"), svg = stage.querySelector("svg"), stand = document.querySelector("#wahl-stand"), wahl = document.querySelector("#kanton"), regler = document.querySelector("#klein"), zeile = document.querySelector("#wahl-zahl"), still = matchMedia("(prefers-reduced-motion: reduce)");
  const saeulen = svg.querySelector("[data-saeulen]"), stapel = [0, 1, 2, 3].map((i) => svg.querySelector('[data-stapel="' + i + '"]'));
  const ND = ["A", "B", "C", "die kleine Partei"];
  const scheibe = (x, y, r, z, h, ton, hell) => solidSvg(cylinder(x, y, r, z, h, P, 14), { tone: ton, crease: "none", lit: hell });
  function zeichneSaeulen(sel) { saeulen.innerHTML = SITZE.map((s, i) => { let o = ""; for (let n = 0; n < s[1]; n++) o += scheibe(i * PITCH, CY, 4, 2 + n * 2.2, 2.2, i === sel ? "hi" : "mid", i === sel); if (i === sel) o += lineSvg(ring(i * PITCH, CY, 5, 2 + s[1] * 2.2, P, 20), { tone: "lit" }) + lineSvg(ring(i * PITCH, CY, 6.4, 2, P, 20), { tone: "lit" }); return o; }).join(""); }
  let kanton = 0, gezeigt = [0, 0, 0, 0], ziel = [0, 0, 0, 0], frame = 0, last = 0, warte = 0, sicht = false, gesehen = false;
  const zeichneStapel = (i) => { const t = SCHALE[i], c = [t.x + t.w / 2, t.y + t.d / 2]; let o = ""; for (let n = 0; n < gezeigt[i]; n++) o += scheibe(c[0], c[1], 9, 3 + n * 2.6, 2.6, i === 3 ? "hi" : "mid", i === 3); if (i === 3 && gezeigt[3]) o += lineSvg(ring(c[0], c[1], 9.8, 3 + gezeigt[3] * 2.6, P, 28), { tone: "lit" }); stapel[i].innerHTML = o; };
  function rechne() {
    const p = +regler.value, st = [0.4, 0.35, 0.25].map((a) => Math.round(a * (100 - p) * 1000)).concat(Math.round(p * 1000));
    ziel = verteile(st, SITZE[kanton][1]);
    const n = SITZE[kanton][1], w = n === 1 ? "Eine Person gewinnt den einen Sitz" : "Proporz";
    { const t = SITZE[kanton][0] + " · " + n + (n === 1 ? " Sitz" : " Sitze") + " · " + w; if (stand.textContent !== t) stand.textContent = t; }
    const k = ziel[3]; zeile.textContent = "Die kleine Partei hat " + String(p).replace(".", ",") + " % der Stimmen und bekommt " + (k === 0 ? "keinen Sitz" : k === 1 ? "einen Sitz" : k + " Sitze") + ". Sitze der anderen Parteien: A " + ziel[0] + ", B " + ziel[1] + ", C " + ziel[2] + ".";
    regler.setAttribute("aria-valuetext", zeile.textContent);
  }
  function tick(now) {
    const dt = last ? Math.min((now - last) / 1000, 0.1) : 1 / 60; last = now; warte -= dt;
    let offen = gezeigt.some((v, i) => v !== ziel[i]);
    if (offen && warte <= 0) { warte = 0.05; const i = gezeigt.findIndex((v, n) => v > ziel[n]), j = i >= 0 ? i : gezeigt.findIndex((v, n) => v < ziel[n]); gezeigt[j] += gezeigt[j] > ziel[j] ? -1 : 1; zeichneStapel(j); offen = gezeigt.some((v, n) => v !== ziel[n]); }
    frame = offen && sicht ? requestAnimationFrame(tick) : 0;
  }
  const lauf = () => { if (still.matches) { gezeigt = ziel.slice(); [0, 1, 2, 3].forEach(zeichneStapel); return; } if (!frame && sicht) { last = 0; frame = requestAnimationFrame(tick); } };
  function waehle(i) { kanton = i; wahl.value = i; document.querySelectorAll("[data-kanton-kurz]").forEach((el) => el.setAttribute("aria-pressed", String(+el.dataset.kantonKurz === i))); zeichneSaeulen(i); rechne(); lauf(); }
  wahl.innerHTML = SITZE.map((s, i) => '<option value="' + i + '">' + s[0] + " (" + s[1] + ")</option>").join("");
  wahl.addEventListener("change", () => waehle(+wahl.value));
  regler.addEventListener("input", () => { rechne(); lauf(); });
  svg.querySelectorAll("[data-kanton]").forEach((el) => el.addEventListener("click", () => waehle(+el.dataset.kanton)));
  document.querySelectorAll("[data-kanton-kurz]").forEach((el) => el.addEventListener("click", () => waehle(+el.dataset.kantonKurz)));
  new IntersectionObserver((e) => { sicht = e[e.length - 1].isIntersecting; if (sicht && !gesehen) { gesehen = true; waehle(0); } else lauf(); }, { threshold: 0.35 }).observe(stage);
  zeichneSaeulen(0); rechne();
  if (window.__PRUEF) window.__wahl = { waehle, ziel: () => ziel.slice() };
}
if (document.querySelector("#waage")) {
  const P = {"origin":[380,273.7462890200302],"scale":1.4620444468267855,"azimuth":45,"elevation":30}, RAETE = [{"name":"Zürich","nr":36,"sr":2},{"name":"Bern","nr":24,"sr":2},{"name":"Waadt","nr":19,"sr":2},{"name":"Aargau","nr":16,"sr":2},{"name":"St. Gallen","nr":12,"sr":2},{"name":"Genf","nr":12,"sr":2},{"name":"Luzern","nr":9,"sr":2},{"name":"Tessin","nr":8,"sr":2},{"name":"Wallis","nr":8,"sr":2},{"name":"Freiburg","nr":7,"sr":2},{"name":"Basel-Landschaft","nr":7,"sr":1},{"name":"Solothurn","nr":6,"sr":2},{"name":"Thurgau","nr":6,"sr":2},{"name":"Graubünden","nr":5,"sr":2},{"name":"Basel-Stadt","nr":4,"sr":1},{"name":"Neuenburg","nr":4,"sr":2},{"name":"Schwyz","nr":4,"sr":2},{"name":"Zug","nr":3,"sr":2},{"name":"Schaffhausen","nr":2,"sr":2},{"name":"Jura","nr":2,"sr":2},{"name":"Uri","nr":1,"sr":2},{"name":"Obwalden","nr":1,"sr":1},{"name":"Nidwalden","nr":1,"sr":1},{"name":"Glarus","nr":1,"sr":2},{"name":"Appenzell Ausserrhoden","nr":1,"sr":1},{"name":"Appenzell Innerrhoden","nr":1,"sr":1}], LI = [[126.3,164.3],[131.3,166.8],[136.2,169.3],[141.2,171.8],[146.1,174.3],[151.1,176.7],[156,179.2],[161,181.7],[166,184.2],[170.9,186.6],[175.9,189.1],[180.8,191.6],[185.8,194.1],[190.7,196.6],[195.7,199],[200.6,201.5],[205.6,204],[210.6,206.5],[215.5,208.9],[220.5,211.4],[118.7,168.1],[123.7,170.6],[128.6,173.1],[133.6,175.6],[138.5,178],[143.5,180.5],[148.5,183],[153.4,185.5],[158.4,188],[163.3,190.4],[168.3,192.9],[173.2,195.4],[178.2,197.9],[183.1,200.3],[188.1,202.8],[193.1,205.3],[198,207.8],[203,210.3],[207.9,212.7],[212.9,215.2],[111.1,171.9],[116.1,174.4],[121,176.9],[126,179.4],[131,181.8],[135.9,184.3],[140.9,186.8],[145.8,189.3],[150.8,191.7],[155.7,194.2],[160.7,196.7],[165.6,199.2],[170.6,201.7],[175.6,204.1],[180.5,206.6],[185.5,209.1],[190.4,211.6],[195.4,214],[200.3,216.5],[205.3,219],[103.6,175.7],[108.5,178.2],[113.5,180.7],[118.4,183.1],[123.4,185.6],[128.3,188.1],[133.3,190.6],[138.2,193.1],[143.2,195.5],[148.2,198],[153.1,200.5],[158.1,203],[163,205.4],[168,207.9],[172.9,210.4],[177.9,212.9],[182.8,215.4],[187.8,217.8],[192.8,220.3],[197.7,222.8],[96,179.5],[100.9,182],[105.9,184.5],[110.8,186.9],[115.8,189.4],[120.7,191.9],[125.7,194.4],[130.7,196.9],[135.6,199.3],[140.6,201.8],[145.5,204.3],[150.5,206.8],[155.4,209.2],[160.4,211.7],[165.3,214.2],[170.3,216.7],[175.3,219.2],[180.2,221.6],[185.2,224.1],[190.1,226.6],[88.4,183.3],[93.3,185.8],[98.3,188.3],[103.3,190.7],[108.2,193.2],[113.2,195.7],[118.1,198.2],[123.1,200.6],[128,203.1],[133,205.6],[137.9,208.1],[142.9,210.6],[147.9,213],[152.8,215.5],[157.8,218],[162.7,220.5],[167.7,222.9],[172.6,225.4],[177.6,227.9],[182.5,230.4],[80.8,187.1],[85.8,189.6],[90.7,192],[95.7,194.5],[100.6,197],[105.6,199.5],[110.5,202],[115.5,204.4],[120.4,206.9],[125.4,209.4],[130.4,211.9],[135.3,214.3],[140.3,216.8],[145.2,219.3],[150.2,221.8],[155.1,224.3],[160.1,226.7],[165,229.2],[170,231.7],[175,234.2],[73.2,190.9],[78.2,193.4],[83.1,195.8],[88.1,198.3],[93,200.8],[98,203.3],[102.9,205.8],[107.9,208.2],[112.9,210.7],[117.8,213.2],[122.8,215.7],[127.7,218.1],[132.7,220.6],[137.6,223.1],[142.6,225.6],[147.5,228.1],[152.5,230.5],[157.5,233],[162.4,235.5],[167.4,238],[65.6,194.7],[70.6,197.2],[75.5,199.6],[80.5,202.1],[85.5,204.6],[90.4,207.1],[95.4,209.5],[100.3,212],[105.3,214.5],[110.2,217],[115.2,219.5],[120.1,221.9],[125.1,224.4],[130.1,226.9],[135,229.4],[140,231.8],[144.9,234.3],[149.9,236.8],[154.8,239.3],[159.8,241.8],[58,198.5],[63,200.9],[68,203.4],[72.9,205.9],[77.9,208.4],[82.8,210.9],[87.8,213.3],[92.7,215.8],[97.7,218.3],[102.6,220.8],[107.6,223.2],[112.6,225.7],[117.5,228.2],[122.5,230.7],[127.4,233.2],[132.4,235.6],[137.3,238.1],[142.3,240.6],[147.2,243.1],[152.2,245.5]], RE = [[589.2,173.5],[593,175.4],[596.8,177.3],[600.5,179.1],[604.3,181],[608.1,182.9],[611.8,184.8],[615.6,186.7],[619.4,188.6],[623.1,190.4],[626.9,192.3],[630.7,194.2],[634.4,196.1],[638.2,198],[642,199.9],[645.7,201.7],[649.5,203.6],[653.3,205.5],[657,207.4],[660.8,209.3],[664.6,211.2],[668.3,213],[672.1,214.9],[675.9,216.8],[679.6,218.7],[683.4,220.6],[557.8,189.2],[561.6,191.1],[565.4,193],[569.1,194.8],[572.9,196.7],[576.7,198.6],[580.4,200.5],[584.2,202.4],[588,204.3],[591.7,206.1],[595.5,208],[599.3,209.9],[603,211.8],[606.8,213.7],[610.6,215.5],[614.3,217.4],[618.1,219.3],[621.9,221.2],[625.6,223.1],[629.4,225]], ARM = 92, Z = 118;
  const stage = document.querySelector("#waage"), svg = stage.querySelector("svg"), regler = document.querySelector("#gross"), stand = document.querySelector("#waage-stand"), still = matchMedia("(prefers-reduced-motion: reduce)");
  const pfad = (a) => a.map((p) => "M" + p[0] + " " + p[1] + "h0").join(""), q = (s) => svg.querySelector(s);
  const prozent = (a, b) => String(Math.round((1000 * a) / b) / 10).replace(".", ",");
  function zeichne() {
    const n = +regler.value, nr = RAETE.slice(0, n).reduce((a, r) => a + r.nr, 0), sr = RAETE.slice(0, n).reduce((a, r) => a + r.sr, 0);
    q('[data-stift="-1"]').setAttribute("d", pfad(LI.slice(nr))); q('[data-stifthell="-1"]').setAttribute("d", pfad(LI.slice(0, nr)));
    q('[data-stift="1"]').setAttribute("d", pfad(RE.slice(sr))); q('[data-stifthell="1"]').setAttribute("d", pfad(RE.slice(0, sr)));
    const was = n === 1 ? "Der grösste Kanton" : n === 26 ? "Alle 26 Kantone" : "Die " + n + " grössten Kantone";
    stand.textContent = was + ": " + nr + " von 200 Sitzen im Nationalrat (" + prozent(nr, 200) + " %), " + sr + " von 46 im Ständerat (" + prozent(sr, 46) + " %)";
    regler.setAttribute("aria-valuetext", stand.textContent);
  }
  const balken = (a) => q("[data-balken]").setAttribute("d", segment([-ARM, ARM, Z - a], [ARM, -ARM, Z + a], P));
  const neige = (a) => { balken(a); q('[data-schale="-1"]').setAttribute("transform", translateAlong(P, [0, 0, -a])); q('[data-schale="1"]').setAttribute("transform", translateAlong(P, [0, 0, a])); };
  let t = 0, frame = 0, last = 0;
  function tick(now) { const dt = last ? Math.min((now - last) / 1000, 0.1) : 1 / 60; last = now; t += dt; const a = 11 * Math.exp(-t * 1.3) * Math.cos(t * 3.2); neige(a); frame = t < 4 ? requestAnimationFrame(tick) : (neige(0), 0); }
  new IntersectionObserver((e) => { if (e[e.length - 1].isIntersecting && !still.matches && !frame && t === 0) frame = requestAnimationFrame(tick); }, { threshold: 0.4 }).observe(stage);
  regler.addEventListener("input", zeichne);
  neige(0); zeichne();
  if (window.__PRUEF) window.__waage = { neige, zeichne };
}
if (document.querySelector("#bahn")) {
const P = {"origin":[188.49559419216007,259.83857447765274],"scale":1.3381777168032363,"azimuth":45,"elevation":30}, REGELN = {"bundesrat":7,"nationalrat":200,"staenderat":46,"referendum":50000,"tage":100,"initiative":100000,"staende":23}, FAELLE = [{"name":"Gesetz, kein Referendum","art":"gesetz","unterschriften":31000,"volk":null,"staende":null},{"name":"Gesetz, Referendum","art":"gesetz","unterschriften":62000,"volk":56,"staende":null},{"name":"Verfassung","art":"verfassung","unterschriften":null,"volk":52,"staende":11},{"name":"Volksinitiative","art":"initiative","unterschriften":null,"volk":54,"staende":13}], AUSGANG = ["inkraft","ja","nein","ja"];
const WEG = [{"p":[6,0,139.2],"slot":0},{"p":[28,0,139.2],"slot":0,"halt":0},{"p":[54,0,139.2],"slot":0},{"p":[80,0,117.19999999999999],"slot":1},{"p":[102,0,117.19999999999999],"slot":1,"halt":1},{"p":[128,0,117.19999999999999],"slot":1},{"p":[154,0,95.19999999999999],"slot":2},{"p":[176,0,95.19999999999999],"slot":2,"halt":2},{"p":[202,0,95.19999999999999],"slot":2}], TAIL = [{"p":[228,0,73.19999999999999],"slot":3},{"p":[250,0,73.19999999999999],"slot":3,"halt":3}], ZUR_URNE = [{"p":[276,0,73.19999999999999],"slot":3},{"p":[302,0,47.2],"slot":4},{"p":[339,0,54.2],"slot":4,"halt":4}], INS_GLEIS = [{"p":[258,26,73.19999999999999],"slot":3},{"p":[258,31,67.19999999999999],"slot":5},{"p":[235,80,9.2],"slot":5}], JA = [{"p":[363,0,28.200000000000003],"slot":6,"hidden":1},{"p":[364,0,28.200000000000003],"slot":6},{"p":[357,0,9.2],"slot":6}], PENDEL = [{"p":[139,0,143.2],"slot":1},{"p":[102,0,117.19999999999999],"slot":1,"halt":1,"label":"Die Räte bereinigen ihre Differenz"},{"p":[139,0,143.2],"slot":2},{"p":[176,0,95.19999999999999],"slot":2,"halt":2,"label":"Die Räte bereinigen ihre Differenz"}], OBEN = [{"p":[339,0,117.19999999999999],"slot":4,"schweben":1},{"p":[339,0,54.2],"slot":4,"halt":4}], NEIN = [{"p":[333,32,28.200000000000003],"slot":8,"hidden":1},{"p":[333,33,28.200000000000003],"slot":8},{"p":[306,76,9.2],"slot":8}];
const WAHL = [-4,60], WAHL_W = [-1.0471975511965976,-0.3490658503988659,0.3490658503988659,1.0471975511965976], DUNT = [265,-15], DVOLK = [313,-13], DECK3 = 68, DECK4 = 42, X3 = 222, XM3 = 250, XE3 = 278;
const NAME = ["Bundesrat · bereitet vor", "Nationalrat · 200 Sitze", "Ständerat · 46 Sitze", "Referendum · 100 Tage", "Urne"];
const stage = document.querySelector("#bahn"), svg = stage.querySelector("svg"), readout = document.querySelector("#bahn-stand"), srStand = document.querySelector("#bahn-sr");
const $ = (s) => svg.querySelector(s), $$ = (s) => [...svg.querySelectorAll(s)];
const kugel = $('[data-part="kugel"]'), tore = $$("[data-tor]"), flags = $$("[data-flag]"), lit = $$("[data-deck]");
const still = matchMedia("(prefers-reduced-motion: reduce)");
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), ease = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const lenOf = (a, b) => Math.hypot(a.p[0] - b.p[0], a.p[1] - b.p[1], a.p[2] - b.p[2]);
const uhr = (c, z, f, R) => { const w = f * 2 * Math.PI; return lineOnTop([c[0] - Math.sin(w) * 2, c[1] + Math.cos(w) * 2], [c[0] + Math.sin(w) * R, c[1] - Math.cos(w) * R], z, P); };

const zahl = (n) => String(n).replace(/(.)(?=(...)+$)/g, "$1 ");
/** Ein Lauf als Zeitleiste: rollen, halten, zählen. Alles liest aus dem Fall. */
function ablauf(n) {
  const f = FAELLE[n], a = AUSGANG[n], ev = [];
  let t = 0; const SPEED = 62;
  const roll = (pts) => { for (let i = 0; i + 1 < pts.length; i++) { const d = lenOf(pts[i], pts[i + 1]) / SPEED; ev.push({ t, d, von: pts[i], nach: pts[i + 1] }); t += d; if (pts[i + 1].halt !== undefined) { ev.push({ t, d: 0.9, halt: pts[i + 1].halt, bei: pts[i + 1] }); t += 0.9; } } };
  if (f.art === "initiative") { roll(OBEN); const l = { n, ev, zaehl: null, volk: [t, 2.4], weiche: Infinity }; ev.push({ t, d: 2.4, halt: 4, bei: OBEN[1], weg: 1 }); t += 2.4; roll(a === "ja" ? JA : NEIN); l.ende = t; return l; }
  const W = [...WEG, ...TAIL];
  if (n === 1) { roll(W.slice(0, 8)); roll([W[7], ...PENDEL]); roll([PENDEL[3], ...W.slice(8)]); }
  else roll(W);
  const lauf = { n, ev, zaehl: null, volk: null, weg: null };
  if (f.art === "gesetz") { lauf.zaehl = [t, 2.2]; ev.push({ t, d: 2.2, halt: 3, bei: TAIL[1] }); t += 2.2; }
  else { ev.push({ t, d: 0.6, halt: 3, bei: TAIL[1] }); t += 0.6; }
  lauf.weiche = t - 0.4;
  if (a === "inkraft") roll([TAIL[1], ...INS_GLEIS]);
  else {
    roll([TAIL[1], ...ZUR_URNE]);
    lauf.volk = [t, 2.4]; ev.push({ t, d: 2.4, halt: 4, bei: ZUR_URNE[2], weg: 1 }); t += 2.4;
    roll(a === "ja" ? JA : NEIN);
  }
  lauf.ende = t;
  return lauf;
}

let fall = 0, lauf = ablauf(0), clock = 0, frame = 0, last = 0, visible = false, wahlW = WAHL_W[0], hoverStation = -1;
const FALLTEXT = ["Das Parlament beschliesst ein Gesetz. Es kommen nur 31 000 Unterschriften zusammen, also gilt es ohne Abstimmung.","Die Räte sind sich zuerst nicht einig, die Vorlage pendelt zwischen ihnen. Dann kommen 62 000 Unterschriften zusammen: Das Volk stimmt ab, und die einfache Mehrheit entscheidet.","Eine Verfassungsänderung geht immer an die Urne. Hier sagt das Volk knapp Ja, die Stände aber Nein. Damit bleibt alles, wie es ist.","Die Volksinitiative beginnt nicht im Bundeshaus. Bundesrat und Parlament beraten sie und geben eine Empfehlung ab, eine gültige Initiative aufhalten können sie aber nicht. Die Kugel zeigt das verkürzt: Sie fällt von aussen in die Urne."];
function zeige(t) {
  const f = FAELLE[lauf.n], a = AUSGANG[lauf.n];
  let e = lauf.ev[lauf.ev.length - 1];
  for (const x of lauf.ev) if (t >= x.t && t < x.t + x.d) { e = x; break; }
  let w = e.von ? e.von : e.bei, p;
  if (e.von) { const u = clamp((t - e.t) / e.d, 0, 1); p = e.von.p.map((v, i) => v + (e.nach.p[i] - v) * u); w = e.nach.hidden ? e.nach : e.von.slot === e.nach.slot ? e.nach : e.nach; }
  else p = e.bei.p;
  const ziel = svg.querySelector('[data-slot="' + w.slot + '"]');
  if (kugel.parentNode !== ziel) ziel.appendChild(kugel);
  kugel.setAttribute("transform", translateAlong(P, p));
  kugel.style.opacity = (e.weg || (e.von && e.von.hidden)) ? 0 : e.von && e.von.schweben ? clamp((t - e.t) / e.d, 0, 1) : 1;
  const station = e.halt ?? -1, spaeter = t >= lauf.ende;
  if (hoverStation < 0) 
  lit.forEach((el, i) => { el.style.opacity = i === station ? 1 : 0; });
  else lit.forEach((el, i) => { el.style.opacity = i === hoverStation ? 1 : 0; });
  // Tore: jedes hebt sich, kurz bevor die Kugel es erreicht
  const offen = [0, 1, 2, 3].map((i) => { const h = lauf.ev.find((x) => x.halt === i); return h ? ease((t - h.t - h.d + 0.5) / 0.4) : 0; });
  offen[3] = AUSGANG[lauf.n] === "inkraft" ? 0 : offen[3];
  tore.forEach((el, i) => el.setAttribute("transform", translateAlong(P, [0, 0, offen[i] * 9])));
  // Referendum
  const z = lauf.zaehl ? clamp((t - lauf.zaehl[0]) / lauf.zaehl[1], 0, 1) : 0;
  const unt = f.unterschriften ? f.unterschriften * z : 0;
  $('[data-part="tag"]').setAttribute("transform", translateAlong(P, [z * 42, 0, 0]));
  $('[data-part="uhr"]').setAttribute("d", uhr(DUNT, DECK3 + 12.5, unt / 100000, 7.5));
  const straight = a !== "inkraft", gestellt = t >= lauf.weiche;
  const b = !gestellt ? [XM3 + 8, 4] : straight ? [XE3 - 6, 0] : [XM3 + 8, 16];
  $('[data-part="weiche"]').setAttribute("d", lineOnTop([XM3 - 8, 0], b, DECK3 + 1.8, P));
  // Urne
  const v = lauf.volk ? clamp((t - lauf.volk[0]) / lauf.volk[1], 0, 1) : 0;
  const prozent = f.volk ? f.volk * v : 0;
  $('[data-part="volk"]').setAttribute("d", uhr(DVOLK, DECK4 + 3.4, prozent / 100, 8));
  let ganz = 0, halb = 0, soll = f.staende ? f.staende * 2 * v : 0;
  flags.forEach((el, n) => { const gewicht = n >= 20 ? 1 : 2, oben = soll >= gewicht; if (oben) soll -= gewicht; if (oben) n >= 20 ? halb++ : ganz++; el.setAttribute("transform", translateAlong(P, [0, 0, oben ? (n >= 20 ? 3.5 : 7) : 0])); });
  const staende = ganz + halb / 2;
  const vorbei = lauf.ev.filter((x) => x.halt !== undefined && x.t <= t).pop();
  let text = f.art === "initiative" && !vorbei ? "Volksinitiative · " + zahl(REGELN.initiative) + " Unterschriften" : NAME[station >= 0 ? station : vorbei ? vorbei.halt : 0];
  if (e.bei && e.bei.label) text = e.bei.label;
  if (station === 3 && lauf.zaehl) text = "Referendum · " + zahl(Math.round(unt / 100) * 100) + " von " + zahl(REGELN.referendum) + " · Tag " + Math.round(z * REGELN.tage);
  if (station === 3 && !lauf.zaehl) text = "Verfassung · Abstimmung obligatorisch";
  if (station === 4 && t >= (lauf.volk ? lauf.volk[0] : Infinity)) text = "Auszählung · " + (f.staende ? "Volk " + Math.round(prozent) + " % · Stände " + String(staende).replace(".", ",") + " von " + REGELN.staende : "Volk " + Math.round(prozent) + " %");
  if (spaeter || (station < 0 && lauf.volk && t >= lauf.volk[0] + lauf.volk[1])) text = a === "inkraft" ? "Kein Referendum · Gesetz gilt" : a === "ja" ? "Volk " + f.volk + " %" + (f.staende ? ", Stände " + f.staende + " von " + REGELN.staende : "") + " · angenommen" : "Volk " + f.volk + " %, Stände " + f.staende + " von " + REGELN.staende + " · abgelehnt";
  if (readout.textContent !== text) readout.textContent = text;
  // Vorlesen nur, wenn etwas Neues ansteht, nicht bei jeder gezählten Zahl
  const ansage = /Tag \d|Auszählung/.test(text) ? NAME[station] : text;
  if (srStand.textContent !== ansage) srStand.textContent = ansage;
}
function start(n) { fall = n; lauf = ablauf(n); clock = 0; document.querySelectorAll("[data-fall]").forEach((el) => el.setAttribute("aria-pressed", String(+el.dataset.fall === n))); const t = document.querySelector("#fall-text"); if (t) t.textContent = FALLTEXT[n]; run(); }
function wahlDraw() { $('[data-part="wahl"]').setAttribute("d", lineOnTop(WAHL, [WAHL[0] + Math.sin(wahlW) * 9, WAHL[1] - Math.cos(wahlW) * 9], 11, P)); }
function tick(now) {
  if (window.__halt) { frame = 0; return; }
  const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60; last = now;
  clock += dt;
  wahlW += (WAHL_W[fall] - wahlW) * (1 - Math.exp(-dt / 0.14)); wahlDraw();
  zeige(Math.min(clock, lauf.ende));
  frame = visible && clock <= lauf.ende + 0.5 ? requestAnimationFrame(tick) : 0;
}
function run() { if (still.matches) { wahlW = WAHL_W[fall]; wahlDraw(); clock = lauf.ende + 1; zeige(lauf.ende); return; } if (!frame && visible) { last = 0; frame = requestAnimationFrame(tick); } }
let gesehen = false;
new IntersectionObserver((e) => { visible = e[e.length - 1].isIntersecting; if (visible && !gesehen) { gesehen = true; start(0); } else if (visible) run(); }, { threshold: 0.35 }).observe(stage);
document.querySelectorAll("[data-fall]").forEach((el) => el.addEventListener("click", () => start(+el.dataset.fall)));
document.querySelector("#nochmals").addEventListener("click", () => start(fall));
$$("[data-station]").forEach((el) => { const i = +el.dataset.station; el.addEventListener("pointerenter", () => { hoverStation = i; lit.forEach((d, n) => { d.style.opacity = n === i ? 1 : 0; }); }); el.addEventListener("pointerleave", () => { hoverStation = -1; lit.forEach((d) => { d.style.opacity = 0; }); }); el.addEventListener("focus", () => { hoverStation = i; lit.forEach((d, n) => { d.style.opacity = n === i ? 1 : 0; }); }); el.addEventListener("blur", () => { hoverStation = -1; lit.forEach((d) => { d.style.opacity = 0; }); }); });
zeige(0);
if (window.__PRUEF) window.__fig = { start, zeige: (n, t) => { window.__halt = true; lauf = ablauf(n); fall = n; wahlW = WAHL_W[n]; wahlDraw(); zeige(t); return lauf.ende; } };
}
{
  const FENSTER = {"s0":{"t":"Bundesrat","p":["Die sieben Mitglieder führen das Land und bereiten die meisten Vorlagen vor. Wichtige Vorhaben gehen zuerst in die Vernehmlassung: Kantone, Parteien und interessierte Kreise nehmen Stellung.","Eine Vorlage kann auch aus dem Parlament oder von einem Kanton kommen."],"b":"BV 147, 160, 174","weiter":["/politsystem/bewegt/bundesrat/","Zum Bundesrat"]},"s1":{"t":"Nationalrat","p":["Die 200 Sitze sind nach Bevölkerung auf die Kantone verteilt. Zürich hat viele, jeder Kanton mindestens einen. Hier steht jeder Stift für einen Sitz.","Gewählt wird alle vier Jahre."],"b":"BV 149","weiter":["/politsystem/bewegt/nationalrat/","Zur Wahl des Nationalrats"]},"s2":{"t":"Ständerat","p":["Hier spielt die Grösse keine Rolle: 20 Kantone haben zwei Sitze, sechs Kantone einen. Das ergibt 46 Stifte.","Beide Räte haben gleich viel Gewicht und müssen sich einigen."],"b":"BV 148, 150, 156","weiter":["/politsystem/bewegt/staenderat/","Zum Ständerat"]},"s3":{"t":"Referendum","p":["Ein neues Gesetz gilt in der Regel nicht sofort. 100 Tage lang können 50 000 Stimmberechtigte oder acht Kantone verlangen, dass das Volk darüber abstimmt.","Kommt das nicht zustande, gilt das Gesetz ohne Abstimmung."],"b":"BV 141"},"s4":{"t":"Urne","p":["Bei einem Gesetz entscheidet die Mehrheit der Stimmen. Bei einer Verfassungsänderung braucht es zusätzlich die Mehrheit der Kantone.","Das nennt man doppeltes Mehr."],"b":"BV 140, 142","weiter":["/politsystem/bewegt/mehr/","Zum doppelten Mehr"]},"proporz":{"t":"Proporz","p":["Die Sitze werden nach dem Stimmenanteil der Parteien verteilt. Hat eine Partei 30 von 100 Stimmen, bekommt sie etwa 30 von 100 Sitzen. Weil das selten genau aufgeht, legt das Gesetz eine feste Rechnung für die Reste fest."],"b":"BV 149, BPR 40, 41"},"einigung":{"t":"Einigungskonferenz","p":["Je 13 Mitglieder der zuständigen Kommissionen beider Räte suchen gemeinsam eine Lösung. Lehnt danach ein Rat den Vorschlag ab, ist die Vorlage in der Regel gescheitert."],"b":"ParlG 91–93"},"staende":{"t":"Stände","p":["So heissen die Kantone, wenn sie als Stimme zählen. 20 Kantone zählen ganz, sechs halb. Zusammen sind das 23 Standesstimmen."],"b":"BV 142"},"konkordanz":{"t":"Konkordanz","p":["Die grossen Parteien regieren gemeinsam, statt sich als Regierung und Opposition gegenüberzustehen. Das zwingt zum Ausgleich."],"b":"Übung, kein Gesetz"},"zauberformel":{"t":"Zauberformel","p":["So nennt man die Verteilung der sieben Sitze von 1959 bis 2003: FDP, CVP und SP je zwei, die heutige SVP einen. 2003 gewann die SVP einen zweiten Sitz auf Kosten der CVP, heute Die Mitte. Heute gilt: Schweizerische Volkspartei (SVP) 2, Sozialdemokratische Partei (SP) 2, FDP.Die Liberalen 2, Die Mitte 1."],"b":"Übung, kein Gesetz · Historisches Lexikon der Schweiz, admin.ch"},"referendum":{"t":"Referendum","p":["Das Recht, über einen Beschluss des Parlaments abzustimmen. Bei Verfassungsänderungen und wenigen weiteren Fällen geschieht das immer. Bei Gesetzen und einigen anderen Beschlüssen nur, wenn 50 000 Unterschriften oder acht Kantone es verlangen."],"b":"BV 140, 141"},"initiative":{"t":"Volksinitiative","p":["100 000 Stimmberechtigte können innert 18 Monaten eine Änderung der Verfassung verlangen. Das Parlament prüft, ob sie gültig ist, und gibt eine Empfehlung ab. Oft stellt es einen Gegenvorschlag daneben. Beim fertig ausgearbeiteten Text, dem Regelfall, entscheiden dann Volk und Stände."],"b":"BV 139"},"differenz":{"t":"Differenzbereinigung","p":["Sind sich die Räte nicht einig, geht die Vorlage zwischen ihnen hin und her, bis beide dasselbe beschlossen haben oder die Vorlage scheitert. In der Kugelbahn sehen Sie das beim Gesetz mit Referendum."],"b":"BV 156"},"gericht":{"t":"Bundesgericht","p":["Das oberste Gericht beurteilt Streitfälle. Bundesgesetze und Völkerrecht muss es anwenden. Ein Bundesgesetz aufheben kann es nicht."],"b":"BV 188–190"}};
  const f = document.querySelector("#fenster"), zu = f.querySelector(".zu");
  let vorher = null;
  function schliesse() { f.classList.remove("auf"); if (vorher) { vorher.focus({ preventScroll: true }); vorher = null; } }
  function oeffne(id, ausloeser, ev) {
    const d = FENSTER[id]; if (!d) return;
    f.querySelector("#fenster-t").textContent = d.t;
    const p = f.querySelector("#fenster-p"); p.replaceChildren(...d.p.map((s) => { const e = document.createElement("p"); e.textContent = s; return e; }));
    if (d.weiter) { const a = document.createElement("a"); a.href = d.weiter[0]; a.textContent = d.weiter[1]; a.addEventListener("click", schliesse); const w = document.createElement("p"); w.append(a); p.append(w); }
    f.querySelector("#fenster-b").textContent = d.b;
    const b = ausloeser.getBoundingClientRect(), w = Math.min(360, innerWidth - 32);
    const x = ev && ev.clientX ? ev.clientX : b.left + b.width / 2, y = ev && ev.clientY ? ev.clientY : b.top + b.height / 2;
    f.style.left = Math.max(16, Math.min(innerWidth - w - 16, x + 16)) + "px";
    f.style.top = Math.max(16, Math.min(innerHeight - 300, y - 40)) + "px";
    vorher = ausloeser; f.classList.add("auf"); zu.focus({ preventScroll: true });
  }
  document.addEventListener("click", (ev) => {
    const l = ev.target.closest('a[href^="#"]:not([data-fenster])');
    if (l) { ev.preventDefault(); const z = document.querySelector(l.getAttribute("href")); if (z) { z.classList.add("da"); z.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); } if (f.classList.contains("auf")) schliesse(); return; }
    const t = ev.target.closest("[data-station],[data-fenster]");
    if (t) { ev.preventDefault(); ev.stopPropagation(); oeffne(t.dataset.fenster || "s" + t.dataset.station, t, ev); return; }
    if (f.classList.contains("auf") && !ev.target.closest("#fenster")) schliesse();
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") return schliesse();
    if (ev.key === "Tab" && f.classList.contains("auf")) { const z = [...f.querySelectorAll("button,a[href]")], i = z.indexOf(document.activeElement); ev.preventDefault(); z[(i + (ev.shiftKey ? -1 : 1) + z.length) % z.length].focus(); return; }
    const t = ev.target.closest && ev.target.closest("[data-station],[data-fenster]");
    if (t && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); oeffne(t.dataset.fenster || "s" + t.dataset.station, t); }
  });
  zu.addEventListener("click", schliesse);
  document.querySelector("#thema")?.addEventListener("click", () => { document.body.dataset.theme = document.body.dataset.theme === "dark" ? "light" : "dark"; });
  const auf = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("da"); auf.unobserve(e.target); } }), { threshold: 0.1 });
  document.querySelectorAll(".spur").forEach((el) => auf.observe(el));
}