const T = THREE,
  $ = (s) => document.querySelector(s),
  audio = $("audio"),
  slider = $("input"),
  R = new T.WebGLRenderer({
    canvas: $("canvas"),
    antialias: true,
    preserveDrawingBuffer: true,
  }),
  C = new T.PerspectiveCamera(44, 9 / 16, 0.04, 100);
R.setSize(1080, 1920, false);
R.outputColorSpace = T.SRGBColorSpace;
let S,
  actors = [],
  loops = [],
  current = -1,
  seed;
function rand() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
const cube = new T.BoxGeometry(),
  ball = new T.DodecahedronGeometry(0.5),
  tube = new T.CylinderGeometry(0.42, 0.5, 1, 9),
  cone = new T.ConeGeometry(0.5, 1, 9),
  mats = {};
function put(p, o, x, y, z) {
  p.add(o);
  o.position.set(x, y, z);
  return o;
}
function group(p, x, y, z) {
  return put(p, new T.Group(), x, y, z);
}
function obj(p, g, c, x, y, z, w, h, d) {
  let o = put(
    p,
    new T.Mesh(
      g,
      (mats[c] ??= new T.MeshStandardMaterial({
        color: c,
        flatShading: true,
        roughness: 0.88,
      })),
    ),
    x,
    y,
    z,
  );
  o.scale.set(w, h, d);
  return o;
}
const box = (p, ...a) => obj(p, cube, ...a),
  orb = (p, ...a) => obj(p, ball, ...a),
  rod = (p, ...a) => obj(p, tube, ...a),
  wood = 0x663b29,
  cream = 0xffe6b3,
  navy = 0x17334a,
  red = 0xb23729;
function human(x, z, action, i, angle = 0) {
  let p = group(S, x, 0, z),
    body = group(p, 0, 0.91, 0),
    soldier = action == "march",
    skin = soldier
      ? 0xe7a77b
      : current == 2
        ? 0xb77149
        : [0x82432c, 0x603322, 0x995238][i % 3],
    shirt = soldier ? navy : [cream, 0xe68c34, 0x25817b, red, 0x92a6ac][i % 5];
  p.rotation.y = angle;
  p.scale.setScalar(i ? 0.88 + rand() * 0.16 : 1);
  orb(p, 0x47312b, 0, 0.006, 0, 0.82, 0.018, 0.48);
  rod(body, shirt, 0, 0.29, 0, 0.53, 0.62, 0.34);
  rod(body, soldier ? cream : red, 0, 0.06, 0, 0.54, 0.088, 0.36);
  if (soldier)
    box(body, cream, 0, 0.33, 0.16, 0.075, 0.58, 0.04).rotation.z = 0.57;
  let head = group(body, 0, 0.6, 0);
  rod(head, skin, 0, 0.03, 0, 0.16, 0.2, 0.16);
  orb(head, skin, 0, 0.21, 0, 0.38, 0.45, 0.39);
  orb(head, 0x241d21, 0, 0.33, -0.04, 0.42, 0.31, 0.43);
  orb(head, skin, 0, 0.18, 0.18, 0.072, 0.089, 0.08);
  for (let k of [-1, 1])
    orb(head, 0x201c20, 0.074 * k, 0.225, 0.161, 0.036, 0.03, 0.035);
  if (soldier) {
    rod(head, 0x202431, 0, 0.47, 0, 0.45, 0.36, 0.45);
    box(head, 0x211c22, 0, 0.318, 0.15, 0.37, 0.025, 0.27);
  } else {
    rod(head, i % 2 ? cream : 0xe9a64a, 0, 0.337, 0, 0.46, 0.115, 0.45);
    orb(head, shirt, -0.03, 0.403, -0.08, 0.38, 0.21, 0.34);
  }
  let limbs = [];
  for (let k of [-1, 1]) {
    let arm = group(body, k * 0.265, 0.515, 0),
      el = group(arm, 0, -0.31, 0),
      leg = group(p, k * 0.122, 0.92, 0),
      knee = group(leg, 0, -0.44, 0);
    rod(arm, shirt, 0, -0.15, 0, 0.17, 0.35, 0.17);
    rod(el, skin, 0, -0.155, 0, 0.129, 0.34, 0.129);
    orb(el, skin, 0, -0.34, 0, 0.15, 0.18, 0.16);
    rod(leg, soldier ? cream : navy, 0, -0.21, 0, 0.216, 0.48, 0.225);
    rod(knee, soldier ? cream : navy, 0, -0.2, 0, 0.17, 0.43, 0.18);
    box(knee, 0x322527, 0, -0.39, 0.05, 0.18, 0.14, 0.31);
    limbs.push({ arm, el, leg, knee, k });
    if (k == 1 && action == "dig") {
      rod(el, wood, 0, -0.34, 0.1, 0.05, 1.14, 0.05).rotation.x = 1.57;
      box(el, 0x434047, 0, -0.34, 0.65, 0.1, 0.47, 0.09);
    }
    if (k == 1 && action == "torch") {
      rod(el, wood, 0, -0.65, 0, 0.054, 0.78, 0.054);
      let fire = orb(el, 0xffac20, 0, -1.11, 0, 0.19, 0.4, 0.19);
      fire.material.emissive.setHex(0xff6600);
      loops.push((t) => (fire.scale.y = 0.39 + 0.09 * Math.sin(t * 21 + i)));
    }
  }
  loops.push((t, u) => {
    let walk = ["march", "run", "walk"].includes(action),
      s = t * (action == "run" ? 9 : 5) + i * 2.3,
      v = Math.sin(s),
      dig = action == "dig";
    p.position.z = z + (walk ? (u - 0.5) * (action == "run" ? 8 : 4) : 0);
    body.position.y = 0.91 + 0.026 * Math.cos(2 * s);
    body.rotation.x = dig
      ? 0.34 + 0.32 * v
      : action == "run"
        ? 0.22
        : 0.035 * v;
    head.rotation.y = 0.27 * Math.sin(s * 0.43);
    for (let { arm, leg, knee, el, k } of limbs) {
      leg.rotation.x = walk ? k * v * 0.55 : dig ? k * 0.22 : 0;
      knee.rotation.x = walk ? Math.max(0, -k * Math.cos(s)) * 0.83 : 0;
      arm.rotation.z = k * 0.12;
      arm.rotation.x = walk
        ? -k * v * 0.55
        : dig
          ? -1.35 + 0.91 * v
          : action == "cheer" || (action == "torch" && k == 1)
            ? -2.54 + 0.28 * v
            : action == "point" && k == 1
              ? -1.43
              : -0.12 + 0.09 * k * v;
      el.rotation.x = walk ? -0.57 : dig ? -0.42 + 0.29 * v : -0.17;
    }
  });
}
function ship(x, z, n) {
  let p = group(S, x, 0.08, z);
  p.scale.setScalar(n);
  p.rotation.y = 0.37;
  rod(p, wood, 0, 0.24, 0, 4, 0.65, 1.48).rotation.z = Math.PI;
  box(p, navy, 0, 0.48, 0, 3.35, 0.17, 0.83);
  for (let j of [-1, 0, 1]) {
    let h = j == 0 ? 3.7 : 2.9;
    rod(p, wood, j, h / 2, 0, 0.076, h, 0.076);
    for (let y of [0.48, 0.78]) {
      let sail = box(p, cream, j, h * y, 0, 0.85, h * 0.24, 0.09);
      sail.rotation.y = 0.26;
      sail.rotation.z = j * 0.07;
    }
  }
  loops.push((t) => {
    p.rotation.z = 0.035 * Math.sin(t + x);
    p.position.x = x + 0.38 * Math.sin(t * 0.4);
  });
}
function tree(x, z) {
  let h = 2 + rand() * 2;
  rod(S, wood, x, h / 2, z, 0.33, h, 0.33);
  for (let j = 0; j < 6; j++) {
    let g = group(S, x, h, z);
    g.rotation.y = j * 1.05;
    orb(
      g,
      [0x506447, 0x285446, 0x84914e][j % 3],
      0.65,
      0,
      0,
      2,
      0.48,
      0.7,
    ).rotation.z = 0.4 - rand() * 0.8;
  }
}
function build(i) {
  seed = 114 + i;
  current = i;
  S = new T.Scene();
  loops = [];
  let sea = [0, 1, 8, 9, 10].includes(i),
    night = i == 5 || i == 4,
    sky = night ? 0xab5c4c : sea ? 0xf9b878 : 0xffd49a;
  S.background = new T.Color(sky);
  S.fog = new T.FogExp2(sky, 0.049);
  S.add(new T.HemisphereLight(0xfff3e5, 0xab9aab, night ? 1.14 : 1.75));
  let sun = put(S, new T.DirectionalLight(0xffd18c, 2.4), -5, 7, 2);
  put(
    S,
    new T.Mesh(ball, new T.MeshBasicMaterial({ color: 0xffedb6, fog: false })),
    2,
    5,
    -17,
  ).scale.setScalar(3.2);
  for (let j = 0; j < 16; j++)
    orb(
      S,
      0x465463,
      rand() * 48 - 24,
      -1,
      -19 - rand() * 6,
      13,
      4 + rand() * 8,
      9,
    );
  box(
    S,
    sea ? 0xc19460 : i == 3 ? 0x986346 : 0xad804b,
    0,
    -0.11,
    sea ? 4 : 0,
    60,
    0.2,
    sea ? 12 : 48,
  );
  if (sea) {
    box(S, 0x266371, 0, -0.17, -12, 56, 0.2, 20);
    for (let j = 0; j < 64; j++) {
      let o = box(
        S,
        0xffdaa1,
        rand() * 17 - 8,
        0,
        -2 - rand() * 12,
        rand() * 1.5,
        0.015,
        0.04,
      );
      loops.push((t) => (o.position.y = 0.045 * Math.sin(j + 2 * t)));
    }
    ship(-2, -8, 1.22);
    ship(3, -11, 1.6);
    ship(0, -15, 1);
    if (i == 9 || i == 1) {
      box(S, wood, 0, 0.59, 0, 4, 0.2, 2);
      box(S, cream, 0, 0.71, 0, 1.6, 0.02, 1);
      for (let j = 0; j < 18; j++) {
        let o = rod(
          S,
          0xf6b640,
          ((j % 3) - 1) * 0.39,
          0.76,
          0,
          0.34,
          0.07,
          0.34,
        );
        loops.push(
          (t, u) =>
            (o.position.y =
              0.76 +
              0.073 * Math.floor(j / 3) +
              Math.min(5, Math.max(0, j - u * 22) * 0.69)),
        );
      }
      human(-0.83, -0.93, "point", 2, 0.7);
    } else {
      human(i == 8 ? -0.79 : -0.31, 0, "idle", 0, i == 10 ? 0.18 : 2.55);
      human(1.16, -0.87, "point", 2, 3.8);
    }
  } else {
    for (let j = 0; j < 27; j++)
      tree((j % 2 ? 1 : -1) * (2.8 + rand() * 7), 2 - rand() * 19);
    if (i == 2 || i == 4) {
      for (let j = -2; j <= 2; j++) {
        let x = j * 3;
        box(S, 0xe4b980, x, 1, -7, 2.7, 2, 2.5);
        obj(S, cone, 0x93492e, x, 2.54, -7, 4.35, 1.42, 4.35);
        box(S, wood, x, 0.73, -5.7, 0.76, 1.48, 0.1);
      }
    }
    if (i == 2) {
      for (let j = -4; j < 5; j++) rod(S, wood, j, 0.56, -1, 0.1, 1.12, 0.1);
      box(S, cream, 0, 0.87, -1, 9, 0.04, 0.04);
      human(-0.49, 0, "idle", 0, 1.14);
      human(0.59, -1.61, "point", 1, -0.81);
    }
    if (i == 3) {
      for (let j = -16; j < 6; j++)
        box(S, wood, 0, 0.049, j * 0.62, 1.75, 0.11, 0.24);
      for (let k of [-1, 1])
        box(S, 0x404048, k * 0.52, 0.14, -3, 0.09, 0.13, 14);
      for (let j = 0; j < 8; j++)
        human((j % 2 ? 1 : -1) * 0.96, -j * 1.14, "dig", j, j % 2 ? -1.5 : 1.5);
    }
    if (i >= 4) {
      for (let j = 0; j < 16; j++)
        human(
          ((j % 4) - 1.5) * 1.04 + 0.26,
          -Math.floor(j / 4) * 1.66 - (j % 2) * 0.62,
          ["run", "torch", "march", "cheer"][i - 4],
          j,
          (rand() - 0.5) * 0.4,
        );
    }
    if (i == 7) {
      rod(S, wood, -0.76, 1.85, 0.2, 0.055, 3.7, 0.055);
      for (let j = 0; j < 20; j++)
        for (let k = 0; k < 2; k++) {
          let o = box(
            S,
            k ? 0xc91e34 : 0x183e95,
            -0.76 + j * 0.077,
            3.46 - k * 0.46,
            0.2,
            0.09,
            0.47,
            0.048,
          );
          loops.push(
            (t) => (o.position.z = 0.2 + 0.16 * Math.sin(j * 0.37 - t * 4)),
          );
        }
    }
  }
}
function frame(t) {
  let i = scenes.findLastIndex((a) => a[0] <= t),
    [a, h, d] = scenes[i],
    u = (t - a) / ((scenes[i + 1]?.[0] || 90) - a);
  if (current != i) build(i);
  loops.forEach((f) => f(t, u));
  let coins = i == 1 || i == 9,
    walk = i == 4 || i == 6;
  let z = walk ? (u - 0.5) * (i == 4 ? 8 : 4) : 0;
  C.position.set(
    (u - 0.5) * 1.1 + (i == 3 ? 0.6 : 0),
    coins ? 2.45 : 1.55 + 0.45 * Math.sin(u * 3),
    z +
      (coins ? 2.15 : i == 7 ? 5.7 : i == 10 ? 2.67 : i == 8 ? 4.7 : 3.85) -
      0.55 * u,
  );
  C.lookAt(
    i == 10 ? -0.31 : 0,
    coins ? 0.91 : i == 7 ? 2.03 : i == 10 ? 1.44 : 1.24,
    z,
  );
  R.render(S, C);
  $("header").innerHTML = h + "<small>" + d + "</small>";
  let k = captions.findLastIndex((v) => v[0] <= t),
    [b, s] = captions[k],
    words = s.split(" "),
    m = Math.ceil(words.length / 7),
    part = Math.floor(((t - b) / ((captions[k + 1]?.[0] || 90) - b)) * m) || 0;
  $("article").innerHTML = words
    .slice(
      Math.round((part * words.length) / m),
      Math.round(((part + 1) * words.length) / m),
    )
    .map((w, j, l) => (j === l.length - 1 ? "<b>" + w + "</b>" : w))
    .join(" ");
  slider.value = t;
  $("span").textContent =
    Math.floor(t / 60) + ":" + String(Math.floor(t % 60)).padStart(2, "0");
}
function tick() {
  frame(audio.currentTime);
  if (!audio.paused) requestAnimationFrame(tick);
}
function toggle() {
  $("aside").style.display = "none";
  if (audio.paused) audio.play();
  else audio.pause();
}
$("#start").onclick = $("#play").onclick = $("canvas").onclick = toggle;
audio.onplay = () => {
  $("#play").textContent = "Ⅱ";
  tick();
};
audio.onpause = () => ($("#play").textContent = "▶");
slider.oninput = () => {
  $("aside").style.display = "none";
  audio.currentTime = +slider.value;
  frame(+slider.value);
};
$("#full").onclick = () =>
  document.fullscreenElement
    ? document.exitFullscreen()
    : $("main").requestFullscreen();
document.onkeydown = (e) => {
  if (e.code == "Space") {
    e.preventDefault();
    toggle();
  }
};
frame(0);
$("#quality").onclick = () => {
  const high = R.domElement.width === 1080;
  R.setSize(high ? 2160 : 1080, high ? 3840 : 1920, false);
  $("#quality").textContent = high ? "4K" : "HD";
  frame(audio.currentTime);
};
