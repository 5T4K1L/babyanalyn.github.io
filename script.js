(function () {
  var $ = function (id) {
    return document.getElementById(id);
  };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var R = function (a, b) {
    return a + Math.random() * (b - a);
  };
  var NS = "http://www.w3.org/2000/svg";

  /* title letters */
  var t = $("title"),
    txt = t.textContent;
  t.textContent = "";
  t.setAttribute("aria-label", txt);
  txt.split("").forEach(function (c, i) {
    var s = document.createElement("span");
    s.className = "ch" + (c === " " ? " sp" : "");
    s.style.setProperty("--i", i);
    s.setAttribute("aria-hidden", "true");
    s.textContent = c === " " ? "\u00a0" : c;
    t.appendChild(s);
  });

  /* petals + stagger */
  document.querySelectorAll(".petals .p").forEach(function (p, i) {
    p.style.setProperty("--k", i);
  });
  document.querySelectorAll(".letter p").forEach(function (p, i) {
    p.style.setProperty("--i", i);
  });

  /* drifting background */
  if (!reduce) {
    var bg = $("bg"),
      g = ["\u2665", "\u273F", "\u2726", "\u2661", "\u2740"];
    for (var i = 0; i < 18; i++) {
      var f = document.createElement("span");
      f.className = "fl";
      f.textContent = g[i % g.length];
      f.style.left = R(0, 100) + "%";
      f.style.fontSize = R(14, 34) + "px";
      f.style.animationDuration = R(14, 30) + "s";
      f.style.animationDelay = -R(0, 30) + "s";
      f.style.setProperty("--sx", R(-80, 80) + "px");
      f.style.setProperty("--rot", R(-200, 200) + "deg");
      f.style.color = i % 3 ? "#ff9ec1" : "#e8467f";
      bg.appendChild(f);
    }
  }

  /* generic burst helper */
  function burst(x, y, chars, n, cls) {
    if (reduce) return;
    for (var i = 0; i < n; i++) {
      var e = document.createElement("span");
      e.className = cls || "pop";
      e.textContent = chars[(Math.random() * chars.length) | 0];
      e.style.left = x + "px";
      e.style.top = y + "px";
      var a = R(0, 6.28),
        d = R(60, 150);
      e.style.setProperty("--dx", Math.cos(a) * d + "px");
      e.style.setProperty("--dy", Math.sin(a) * d - 40 + "px");
      document.body.appendChild(e);
      setTimeout(
        function (el) {
          el.remove();
        }.bind(null, e),
        1200,
      );
    }
  }
  function confetti(n) {
    if (reduce) return;
    var c = ["\u2665", "\u273F", "\u2726", "\u2740"];
    for (var i = 0; i < n; i++) {
      var e = document.createElement("span");
      e.className = "conf";
      e.textContent = c[i % 4];
      e.style.left = R(0, 100) + "vw";
      e.style.fontSize = R(16, 30) + "px";
      e.style.color = ["#ff9ec1", "#e8467f", "#ffd86b", "#e5254f"][i % 4];
      e.style.animationDuration = R(2.5, 4.5) + "s";
      e.style.animationDelay = R(0, 1) + "s";
      e.style.setProperty("--sx", R(-120, 120) + "px");
      e.style.setProperty("--r", R(-540, 540) + "deg");
      document.body.appendChild(e);
      setTimeout(
        function (el) {
          el.remove();
        }.bind(null, e),
        6000,
      );
    }
  }

  /* sparkle trail (mouse) and tap sparkles (touch) */
  var last = 0;
  addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse" || reduce) return;
    var n = Date.now();
    if (n - last < 45) return;
    last = n;
    var s = document.createElement("span");
    s.className = "spark";
    s.textContent = "\u2726";
    s.style.left = e.clientX + "px";
    s.style.top = e.clientY + "px";
    s.style.setProperty("--dx", R(-20, 20) + "px");
    s.style.setProperty("--dy", R(10, 40) + "px");
    document.body.appendChild(s);
    setTimeout(function () {
      s.remove();
    }, 800);
  });
  addEventListener("pointerdown", function (e) {
    if (e.pointerType !== "mouse")
      burst(e.clientX, e.clientY, ["\u2726", "\u2665"], 4, "pop");
  });

  /* photo: 3D tilt + poke */
  var tilt = $("tilt"),
    pol = $("polaroid");
  tilt.addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse" || reduce) return;
    var r = tilt.getBoundingClientRect(),
      x = (e.clientX - r.left) / r.width - 0.5,
      y = (e.clientY - r.top) / r.height - 0.5;
    pol.style.transform =
      "rotate(-3deg) rotateY(" + x * 16 + "deg) rotateX(" + -y * 16 + "deg)";
  });
  tilt.addEventListener("pointerleave", function () {
    pol.style.transform = "";
  });
  pol.addEventListener("click", function (e) {
    pol.classList.remove("wiggle");
    void pol.offsetWidth;
    pol.classList.add("wiggle");
    burst(
      e.clientX,
      e.clientY,
      [
        "\uD83C\uDF80",
        "\uD83D\uDC96",
        "\u2728",
        "\uD83C\uDF38",
        "\uD83D\uDC8B",
      ],
      8,
      "pop",
    );
  });

  /* flower */
  var btn = $("flower"),
    garden = document.querySelector(".garden");
  btn.addEventListener("click", function (e) {
    var open = garden.classList.toggle("opened");
    btn.setAttribute("aria-expanded", open);
    btn.setAttribute(
      "aria-label",
      open ? "Close the message" : "Open the message",
    );
    if (open) {
      var r = btn.getBoundingClientRect();
      burst(
        r.left + r.width / 2,
        r.top + r.height * 0.3,
        ["\u2665", "\uD83C\uDF38", "\u2728"],
        14,
        "pop",
      );
      confetti(40);
      setTimeout(function () {
        $("letter").scrollIntoView({
          behavior: reduce ? "auto" : "smooth",
          block: "start",
        });
      }, 800);
    }
  });

  /* 500 kisses */
  var kb = $("kissBtn"),
    n = 0,
    timer = null,
    meter = document.querySelector(".meter");
  function kiss() {
    if (n >= 500) return;
    n++;
    $("num").textContent = n;
    $("fill").style.width = n / 5 + "%";
    meter.setAttribute("aria-valuenow", n);
    var r = kb.getBoundingClientRect();
    burst(
      r.left + r.width / 2,
      r.top + 10,
      ["\uD83D\uDC8B", "\u2665"],
      1,
      "kmoji",
    );
    if (n === 500) {
      stop();
      $("hug").classList.add("on");
      confetti(120);
      burst(
        r.left + 46,
        r.top + 46,
        ["\uD83E\uDD17", "\uD83D\uDC96"],
        16,
        "pop",
      );
    }
  }
  function stop() {
    clearInterval(timer);
    timer = null;
    kb.classList.remove("down");
  }
  kb.addEventListener("pointerdown", function (e) {
    e.preventDefault();
    kb.classList.add("down");
    kiss();
    timer = setInterval(kiss, 70);
  });
  ["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) {
    kb.addEventListener(ev, stop);
  });
  kb.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      kiss();
    }
  });
})();
