import fs from "node:fs";
import * as icons from "simple-icons";
const config = JSON.parse(fs.readFileSync("profile/config.json", "utf8"));
const escape = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
let seed = 9363;
function rand() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
const range = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const rect = (x, y, w, h, c, r = 0, o = "") =>
  '<rect x="' +
  x +
  '" y="' +
  y +
  '" width="' +
  w +
  '" height="' +
  h +
  '" rx="' +
  r +
  '" fill="' +
  c +
  '" ' +
  o +
  "/>";
const p = (d, c, o = "") => '<path d="' + d + '" fill="' + c + '" ' + o + "/>";
const line = (d, c, w = 2, o = "") =>
  p(
    d,
    "none",
    'stroke="' +
      c +
      '" stroke-width="' +
      w +
      '" stroke-linecap="round" stroke-linejoin="round" ' +
      o,
  );
const g = (x, y, s, a = "") =>
  '<g transform="translate(' + x + " " + y + ')" ' + a + ">" + s + "</g>";
const label = (
  x,
  y,
  t,
  size,
  c,
  weight = 600,
  f = "Segoe UI, sans-serif",
  extra = "",
) =>
  '<text x="' +
  x +
  '" y="' +
  y +
  '" font-family="' +
  f +
  '" font-weight="' +
  weight +
  '" font-size="' +
  size +
  '" fill="' +
  c +
  '" ' +
  extra +
  ">" +
  t +
  "</text>";
const circle = (x, y, r, c, o = "") =>
  '<circle cx="' +
  x +
  '" cy="' +
  y +
  '" r="' +
  r +
  '" fill="' +
  c +
  '" ' +
  o +
  "/>";
const grad = (id, colors, dir = 'x2="0" y2="1"') =>
  '<linearGradient id="' +
  id +
  '" ' +
  dir +
  ">" +
  colors
    .map(
      (c, i) =>
        '<stop offset="' +
        i / (colors.length - 1) +
        '" stop-color="' +
        c +
        '"/>',
    )
    .join("") +
  "</linearGradient>";
const mono = "Consolas, monospace",
  sans = "Segoe UI, Arial, sans-serif",
  mid = 'text-anchor="middle"';
const move = (content, cl, delay = 0) =>
  '<g class="' +
  cl +
  '" style="animation-delay:' +
  delay +
  's">' +
  content +
  "</g>";
const animations = `
@keyframes rise{0%,100%{transform:translateY(3px)}50%{transform:translateY(-9px)}}
@keyframes glide{0%,100%{transform:translateX(-7px)}50%{transform:translateX(16px)}}
@keyframes light{0%,100%{opacity:.35}50%{opacity:1}}
@keyframes blink{0%,39%,43%,100%{transform:scaleY(1)}41%{transform:scaleY(.06)}}
@keyframes arrive{0%,12%,100%{opacity:1;transform:translateY(0)}16%{opacity:.18;transform:translateY(-10px)}21%{opacity:1;transform:translateY(0)}}
.float{animation:rise 4s ease-in-out infinite}.glide{animation:glide 12s ease-in-out infinite}.twinkle{animation:light 2.3s ease-in-out infinite}
.blink{animation:blink 4.6s infinite;transform-box:fill-box;transform-origin:center}
.tile{animation:arrive 10s ease-out infinite backwards}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
`;
function sky(dark) {
  seed = 9363;
  let s = rect(0, 0, 1080, 340, "url(#sky)");
  function cloud(x, y, a) {
    let d = "M0 0v-9h14v-9h18v-13h12v-13h26v6h9v19h8v-7h18v7h11v10h14v9Z";
    return (
      '<g transform="translate(' +
      x +
      " " +
      y +
      ") scale(" +
      a +
      ')">' +
      p(d, "#d7f3ff") +
      g(0, -6, p(d, "white")) +
      "</g>"
    );
  }
  s += move(
    cloud(-58, 115, 1.01) +
      cloud(449, 71, 0.64) +
      cloud(588, 174, 0.78) +
      cloud(973, 117, 1.33) +
      cloud(270, 31, 0.52),
    "glide",
  );
  for (let l = 0; l < 3; l++) {
    let d = "M0 350";
    for (let x = 0; x <= 1080; x += 6) {
      let h =
        (l === 0
          ? 260 + 27 * Math.sin(x / 80) + 10 * Math.cos(x / 33)
          : l === 1
            ? 290 + 20 * Math.cos(x / 72)
            : 332 + 6 * Math.sin(x / 98)) -
        Math.pow(Math.abs(x - 540) / 540, 4) * (62 - l * 4);
      h = Math.round(h / 6) * 6 + Math.round(rand() * 1.4) * 6;
      d += "H" + x + "V" + h;
    }
    s += p(d + "V350Z", ["#d7f5ff", "#b5e6ff", "#86cfff"][l]);
  }
  function pine(x, y, k, c) {
    return (
      '<g transform="translate(' +
      x +
      " " +
      y +
      ") scale(" +
      k +
      ')">' +
      p(
        "M-2 0V-8H-14V-13H-10V-18H-7V-22H-10V-26H-6V-31H-3V-37H3V-31H6V-26H10V-22H7V-18H10V-13H14V-8H2V0Z",
        c,
      ) +
      "</g>"
    );
  }
  for (let i = 0; i < 60; i++) {
    let u = rand() ** 2,
      x = i % 2 ? u * 400 : 1080 - u * 400;
    s += pine(
      Math.round(x),
      354,
      1 + (1 - u) * (rand() * 2.1),
      i > 42 ? "#4bace7" : "#79c7f6",
    );
  }
  let font = [
    "11001100110001100111110",
    "11101100110011001100000",
    "11101100110110001100000",
    "11011100111100000111100",
    "11011100110110000000110",
    "11001100110011000000110",
    "11001100110001101111100",
  ];
  font.forEach((row, y) =>
    [...row].forEach((v, x) => {
      if (v === "1")
        s += g(
          114 + x * 17,
          87 + y * 17,
          move(
            rect(0, 4, 15.6, 16, "#61b4ef", 2) +
              rect(0, 0, 15.6, 16, "#fff", 2) +
              rect(1, 0, 13.6, 13, y < 4 ? "#ffffff" : "#ebfaff", 1),
            "tile",
            (x * 0.041 + rand() * 0.17).toFixed(2),
          ),
        );
    }),
  );
  s += label(115, 254, "@" + config.login, 30, "#155786", 700, mono);
  let cat = [
    "       oooooooo       ",
    "     oobbbbbbbboo     ",
    "    obboooooooobbo    ",
    "   oboo        oobo   ",
    "   obo          obo   ",
    "  oooo          oooo  ",
    "  owwoo        oowwo  ",
    "  owawwoooooooowwawo  ",
    "  owaawwwwwwwwwwaawo  ",
    "  owwwwwwwwwwwwwwwwo  ",
    " oowwwwwwwwwwwwwwwwoo ",
    "oobwwwwwwwwwwwwwwwbooo",
    "obbowwwwwwwwwwwwwwobbo",
    "obboweewwwwwwwweewobbo",
    "obboweewwwwwwwweewobbo",
    "obbowaawwowwowwaawobbo",
    " ooowwwwwwoowwwwwwooo ",
    "   ooswwwwwwwwwwsbo   ",
    "    oossssssssssboo   ",
    "   owwoobbbbbbbowwo   ",
    "  owwwwobbddbbowwwwo  ",
    "  ossssoddddddosssso  ",
    "   oooo        oooo   ",
  ];
  let colors = {
    o: "#24558b",
    w: "#ffffff",
    a: "#ffbccc",
    s: "#d3efff",
    b: "#76caff",
    d: "#3287dc",
  };
  let kitty = "",
    eyes = "";
  cat.forEach((row, y) =>
    [...row].forEach((v, x) => {
      if (colors[v]) kitty += rect(x * 8, y * 8, 8.1, 8.1, colors[v]);
      if (v === "e") eyes += rect(x * 8, y * 8, 8.1, 8.1, colors.o);
    }),
  );
  let island = p(
    "M-95 188v-17h19v-16h27v-12h23v9h19v10h190v-16h20v-14h34v11h14v16h21v12h21v17h-21v12h-30v10h-40v10h-192v-10h-32v-10h-41v-12Z",
    "#b4e6ff",
  );
  island += p(
    "M-95 180v-12h19v-16h27v-12h23v9h19v10h190v-16h20v-14h34v11h14v16h21v12h21v12h-30v9h-44v10H-12v-10h-48v-10Z",
    "white",
  );
  const musicNote = (x, y, color, delay) =>
    g(
      x,
      y,
      move(
        rect(0, 13, 12, 8, color, 2) +
          rect(8, 0, 4, 17, color, 1) +
          rect(11, 0, 9, 4, color, 1) +
          rect(16, 3, 4, 4, color, 1),
        "note",
        delay,
      ),
    );
  const notes =
    musicNote(205, 71, "#ffffff", -0.3) +
    musicNote(227, 100, dark ? "#c5eaff" : "#155786", 0.8);
  s += g(724, 57, move(island + kitty + move(eyes, "blink") + notes, "float"));
  for (let [x, y, a] of [
    [73, 160, 1.1],
    [549, 206, 1.4],
    [638, 91, 1.6],
    [905, 49, 0.9],
    [712, 148, 0.66],
    [1002, 180, 0.65],
    [395, 58, 0.8],
    [575, 111, 0.7],
  ])
    s += g(
      x,
      y,
      move(
        p("M-3 -12H3V-3H10V3H3V12H-3V3H-10V-3H-3Z", "white"),
        "twinkle",
        -rand() * 3,
      ),
      "",
    ).replace(" " + y + ')"', " " + y + ") scale(" + a + ')"');
  const defs = grad(
    "sky",
    dark
      ? ["#164576", "#2d6093", "#558abe"]
      : ["#72c5fa", "#afe5ff", "#eefaff"],
  );
  if (dark) {
    for (const [a, b] of Object.entries({
      "#155786": "#fff",
      "#114e80": "#fff",
      "#d7f5ff": "#3b70a1",
      "#b5e6ff": "#305c90",
      "#86cfff": "#174575",
      "#79c7f6": "#32669f",
      "#4bace7": "#1b487b",
    }))
      s = s.replaceAll(a, b);
  }
  const musicStyles = `<style>
@keyframes music-note {
  0%, 72%, 100% { opacity: 0; transform: translate(0, 5px) }
  12% { opacity: 1 }
  42% { opacity: .84 }
  68% { opacity: 0; transform: translate(13px, -23px) }
}
.note { opacity: 0; animation: music-note 4.8s ease-out infinite }
@media(prefers-reduced-motion:reduce){.note{animation:none!important}}
</style>`;
  return wrap(1080, 340, s, defs + musicStyles);
}

function wrap(w, h, body, defs = "") {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<defs><clipPath id="clip"><rect width="${w}" height="${h}" rx="22"/></clipPath>${defs}</defs>
<style>${animations}
@keyframes pop {0%,26%,40%,100%{transform:scale(1);opacity:1}31%{transform:scale(.6);opacity:.36}}
@keyframes shine {0%,20%{fill:#a0f2ff}35%,100%{fill:#128ee9}}
.pop {animation:pop 12s ease infinite;transform-box:fill-box;transform-origin:center}
.record{animation:shine 10s infinite}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>
<g clip-path="url(#clip)">${body}</g></svg>\n`;
}
const data = fs.existsSync("profile/data/github.json")
  ? JSON.parse(fs.readFileSync("profile/data/github.json"))
  : null;
const themes = {
  light: [
    "#f5fbff",
    "#c7e6fa",
    "#123e69",
    "#375f7f",
    "#0b6ebf",
    "#dfF2ff",
    "#ffffff",
  ],
  dark: [
    "#10263d",
    "#254967",
    "#ecf8ff",
    "#bdd9ee",
    "#78caff",
    "#1e405e",
    "#152f48",
  ],
};
function generate(theme) {
  const [bg, border, ink, sub, accent, pale, white] = themes[theme];
  const save = (name, s) =>
    fs.writeFileSync("profile/cards/" + name + "-" + theme + ".svg", s);
  const panelFrame = (w, h) =>
    rect(
      1,
      1,
      w - 2,
      h - 2,
      bg,
      21,
      'stroke="' + border + '" stroke-width="2"',
    );
  const panel = (w, h, s) => wrap(w, h, panelFrame(w, h) + s);
  const t = (x, y, str, size = 23, color = ink, bold = 600, align = "") =>
    label(x, y, escape(str), size, color, bold, sans, align);
  const icon = (name, x, y, k) =>
    g(
      x,
      y,
      '<g transform="scale(' + k + ')">' + p(icons[name].path, accent) + "</g>",
    );
  const anim = (str, i) => move(str, "pop", Number(i.toFixed(3)));
  const square = (x, y, w, fill, extra) => rect(x, y, w, w, fill, 3, extra);
  save("sky", sky(theme === "dark"));
  const tools = Object.entries(config.tools);
  save(
    "tools",
    panel(
      1080,
      270,
      tools
        .map(([name, key], i) =>
          g(
            100 + (i % 6) * 176,
            Math.floor(i / 6) * 126,
            anim(
              rect(-42, 17, 84, 75, pale, 16) +
                icon(key, -23, 31, 1.92) +
                t(0, 118, name, 23, ink, 600, mid),
              i * 0.11,
            ),
          ),
        )
        .join(""),
    ),
  );
  // Original pixel sprites use the palette of the sky banner.
  const sprites = {
    cat: [
      "11..........11",
      "1211......1121",
      "12331111113321",
      "12222222222221",
      "12222222222221",
      "12211222211221",
      "12211222211221",
      "13322211222331",
      "12222122122221",
      ".122222222221.",
      "..1111111111..",
    ],
    shop: [
      "..1111111111..",
      "..1222222221..",
      ".111111111111.",
      ".133223322331.",
      "13332233223331",
      "13332233223331",
      ".111111111111.",
      ".123333311121.",
      ".123333312121.",
      ".122222212121.",
      ".111111111111.",
    ],
    moon: [
      ".....111......",
      "...1131....3..",
      "..1331....333.",
      ".13331.....3..",
      ".13331........",
      ".133331.......",
      ".13333311...1.",
      "..13333331131.",
      "...133333331..",
      "....1133311...",
      "......111.....",
    ],
    video: [
      ".111111111111.",
      "13223223223221",
      "11111111111111",
      "13333233333331",
      "13333223333331",
      "13333222233331",
      "13333223333331",
      "13333233333331",
      "11111111111111",
      "12232232232231",
      ".111111111111.",
    ],
  };
  const sprite = (key) =>
    sprites[key]
      .map((row, y) =>
        [...row]
          .map((v, x) =>
            v === "."
              ? ""
              : rect(
                  x * 4,
                  y * 4,
                  4.1,
                  4.1,
                  [
                    null,
                    theme === "dark" ? "#b3e6ff" : "#165689",
                    white,
                    theme === "dark" ? "#348dd6" : "#82ceff",
                  ][v],
                ),
          )
          .join(""),
      )
      .join("");
  const projectWidth = 530;
  const projectHeight = 260;
  const projectCards = config.projects.map(
    ({ name, category, sprite: key, body, tools }, i) => {
      let x = 28;
      const tags = tools
        .map((tag) => {
          const width = tag.length * 10.8 + 30;
          const s =
            rect(x, 199, width, 37, pale, 10) +
            t(x + width / 2, 224, tag, 20, accent, 650, mid);
          x += width + 10;
          return s;
        })
        .join("");
      return (
        panelFrame(projectWidth, projectHeight) +
        g(29, 29, anim(sprite(key), i * 0.17)) +
        t(102, 50, name, 32, ink, 700) +
        t(103, 77, category, 21, accent, 600) +
        g(
          480,
          30,
          line("M4 12V7a7 7 0 0 1 14 0v5", sub, 2.75) +
            rect(0, 11, 22, 17, sub, 4) +
            circle(11, 19, 2.3, bg),
        ) +
        body.map((str, j) => t(29, 114 + 32 * j, str, 24, sub, 450)).join("") +
        tags
      );
    },
  );
  for (let start = 0; start < projectCards.length; start += 2) {
    const row = Math.floor(start / 2);
    const first = projectCards[start];
    const second = projectCards[start + 1] ?? "";
    const gap = 20;
    save(
      "project-row-" + row,
      wrap(
        2 * projectWidth + gap,
        projectHeight,
        first + g(projectWidth + gap, 0, second),
      ),
    );
    save(
      "project-row-" + row + "-stacked",
      wrap(
        projectWidth,
        second ? 2 * projectHeight + gap : projectHeight,
        first + g(0, projectHeight + gap, second),
      ),
    );
  }
  const footer =
    label(32, 47, "$ git push origin main", 23, ink, 700, mono) +
    range(20, (i) =>
      anim(
        square(355 + i * 18, 32, 14, i % 4 === 0 ? "#68c4fd" : accent),
        i * 0.064,
      ),
    ) +
    label(
      1048,
      47,
      "Everything up-to-date",
      23,
      accent,
      600,
      mono,
      'text-anchor="end"',
    );
  save("footer", panel(1080, 76, footer));
  if (!data) return;
  const projects = data.repositories.nodes.filter(
    (n) => n.name.toLowerCase() !== config.login.toLowerCase(),
  );
  const stats = data.contributionsCollection,
    cal = stats.contributionCalendar;
  let days = cal.weeks.flatMap((w) => w.contributionDays);
  let run = 0,
    best = 0,
    finish = -1,
    active = 0;
  days.forEach(({ contributionCount: n }, i) => {
    if (n) active++;
    run = n ? run + 1 : 0;
    if (run > best) {
      best = run;
      finish = i;
    }
  });
  let current = run;
  if (!days.at(-1).contributionCount)
    for (let i = days.length - 2; i >= 0 && days[i].contributionCount; i--)
      current++;
  const dt = (d) => d.slice(8) + "/" + d.slice(5, 7) + "/" + d.slice(0, 4);
  let streak =
    t(34, 48, "A year on GitHub", 30, ink, 700) +
    t(
      1045,
      47,
      dt(days[0].date) + " – " + dt(days.at(-1).date),
      21,
      sub,
      500,
      'text-anchor="end"',
    );
  let k = 0;
  cal.weeks.forEach(({ contributionDays }, i) => {
    for (let day of contributionDays) {
      const n = day.contributionCount;
      const fill = !n
        ? pale
        : n < 3
          ? "#92d9ff"
          : n < 7
            ? "#4bbafa"
            : n < 12
              ? "#188fe7"
              : "#18569d";
      const highlight = k <= finish && k > finish - best;
      streak += square(
        34 + i * 19,
        76 + day.weekday * 19,
        16,
        fill,
        highlight
          ? 'class="record" style="animation-delay:' +
              ((k - finish + best) * 0.08).toFixed(2) +
              's" stroke="' +
              accent +
              '" stroke-width="1.5"'
          : "",
      );
      k++;
    }
  });
  const summary = [
    [cal.totalContributions, "contributions"],
    [active, "active days"],
    [current, "current streak"],
    [best, "longest streak"],
  ];
  streak += summary
    .map(([n, desc], i) =>
      g(
        144 + i * 264,
        0,
        t(0, 261, n, 40, accent, 750, mid) + t(0, 293, desc, 22, sub, 550, mid),
      ),
    )
    .join("");
  save("year", panel(1080, 323, streak));
  // Only aggregate percentages are stored. Public refreshes cannot see private projects.
  const lang = Object.entries(
    JSON.parse(fs.readFileSync("profile/languages.json", "utf8")),
  );
  if (Math.abs(lang.reduce((sum, [, v]) => sum + v, 0) - 100) > 0.01)
    throw Error("Invalid language shares");
  const palette = [
    "#238eef",
    "#85d4ff",
    theme === "dark" ? "#5564d8" : "#234f98",
    "#43c9bc",
    "#a8a2ef",
    theme === "dark" ? "#607994" : "#b5c8d8",
  ];
  let count = 0,
    share = 0;
  let languages =
    t(29, 43, "Project languages", 29, ink, 700) +
    t(29, 73, "By code size across the four projects", 20, sub, 450);
  lang.forEach(([name, v], i) => {
    share += v;
    for (; count < Math.round(share); count++)
      languages += anim(
        square(
          30 + (count % 10) * 19,
          101 + Math.floor(count / 10) * 19,
          16,
          palette[i],
        ),
        count * 0.013,
      );
    languages +=
      square(240, 101 + 32 * i, 16, palette[i]) +
      t(267, 116 + 32 * i, name, 22, sub) +
      t(
        500,
        116 + 32 * i,
        v.toFixed(1) + "%",
        22,
        ink,
        700,
        'text-anchor="end"',
      );
  });
  save("languages", panel(530, 315, languages));
  const values = [
    ["Commits", stats.totalCommitContributions],
    ["PRs", stats.totalPullRequestContributions],
    ["Issues", stats.totalIssueContributions],
    ["Stars", projects.reduce((n, r) => n + r.stargazerCount, 0)],
    ["Repos", projects.length],
  ];
  const max = Math.max(...values.map((v) => v[1]), 1);
  let bars =
    t(30, 43, "Public activity", 29, ink, 700) +
    t(30, 73, "Yearly activity · Stars and repos today", 20, sub, 450);
  values.forEach(([name, n], i) => {
    const h = Math.ceil((7 * Math.log1p(n)) / Math.log1p(max));
    bars += g(
      69 + 98 * i,
      33,
      range(7, (j) => rect(-28, 207 - j * 17, 56, 13, pale, 3)) +
        range(h, (j) =>
          anim(
            rect(
              -28,
              207 - j * 17,
              56,
              13,
              j === h - 1 ? accent : "#5abcf9",
              3,
            ),
            j * 0.085 + i * 0.08,
          ),
        ) +
        t(0, 212 - h * 17, n, 25, ink, 700, mid) +
        t(0, 257, name, 21, sub, 600, mid),
    );
  });
  save("stats", panel(530, 315, bars));
}
fs.mkdirSync("profile/cards", { recursive: true });
for (const theme of Object.keys(themes)) generate(theme);
const pic = (id, alt, width = "100%", stacked = false) => {
  const url = "profile/cards/" + id + "-";
  const narrowSources = stacked
    ? `<source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="${url}stacked-dark.svg"><source media="(max-width: 600px)" srcset="${url}stacked-light.svg">`
    : "";
  return `<picture>${narrowSources}<source media="(prefers-color-scheme: dark)" srcset="${url}dark.svg"><img src="${url}light.svg" width="${width}" alt="${escape(alt)}"></picture>`;
};
const link = (to, image) =>
  '<a href="https://github.com/' + config.login + to + '">' + image + "</a>";
const pair = (a, b) => '<p align="center">' + a + " " + b + "</p>";
const projectRows = [];
for (let start = 0; start < config.projects.length; start += 2) {
  const descriptions = config.projects
    .slice(start, start + 2)
    .map(
      ({ name, body, tools }) =>
        name + " (private) · " + body.join(" ") + " · " + tools.join(", "),
    );
  projectRows.push(
    pic(
      "project-row-" + Math.floor(start / 2),
      descriptions.join(" | "),
      "100%",
      true,
    ),
  );
}
const parts = [
  pic("sky", "NKS · @" + config.login),
  config.bio,
  "### Featured projects",
  ...projectRows,
  "### Tech stack",
  pic("tools", Object.keys(config.tools).join(" · ")),
  link(
    "?tab=overview",
    pic("year", "Contributions, active days and streaks over the last year"),
  ),
  pair(
    pic(
      "stats",
      "Yearly public commits, pull requests and issues. Stars and repository count exclude forks and the profile.",
      "49%",
    ),
    pic(
      "languages",
      "Code size across the four featured projects · " +
        Object.entries(
          JSON.parse(fs.readFileSync("profile/languages.json", "utf8")),
        )
          .map(([k, v]) => k + " " + v + "%")
          .join(", "),
      "49%",
    ),
  ),
  link("?tab=repositories", pic("footer", "View NKS's public repositories")),
];
fs.writeFileSync("README.md", parts.join("\n\n") + "\n");
