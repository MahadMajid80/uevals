/*
  Unit Entitlement Valuations: site behaviour (plain JavaScript, no libraries).
  1. Desktop Services menu: opens on hover (short pause), a click pins it, Escape or a click elsewhere closes it.
  2. Mobile menu: the Menu button opens the full-screen menu (a <dialog>).
  3. Contact form: checks the fields, sends to /api/enquiry/ and shows the result on the page.
     Without JavaScript the form still posts to the same address and lands on the thank-you page.
*/
(function () {
  "use strict";

  /* ---------- 1. Desktop Services menu ---------- */
  document.querySelectorAll(".nav__item--group").forEach(function (item) {
    var btn = item.querySelector(".nav__toggle");
    var panel =
      btn && document.getElementById(btn.getAttribute("aria-controls"));
    if (!btn || !panel) return;
    var timer = 0;
    var byHover = false;

    function set(open) {
      btn.setAttribute("aria-expanded", String(open));
      panel.hidden = !open;
      if (!open) byHover = false;
    }

    btn.addEventListener("click", function () {
      clearTimeout(timer);
      var open = btn.getAttribute("aria-expanded") === "true";
      if (open && byHover) {
        byHover = false; // the menu opened by hover; this click pins it open
        return;
      }
      set(!open);
    });
    item.addEventListener("pointerenter", function (e) {
      if (e.pointerType !== "mouse") return;
      clearTimeout(timer);
      if (btn.getAttribute("aria-expanded") !== "true") {
        timer = setTimeout(function () {
          set(true);
          byHover = true;
        }, 120);
      }
    });
    item.addEventListener("pointerleave", function (e) {
      if (e.pointerType !== "mouse") return;
      clearTimeout(timer);
      if (btn.getAttribute("aria-expanded") === "true")
        timer = setTimeout(function () {
          set(false);
        }, 220);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") {
        set(false);
        btn.focus();
      }
    });
    document.addEventListener("mousedown", function (e) {
      if (!item.contains(e.target)) set(false);
    });
  });

  /* ---------- 2. Mobile menu ---------- */
  var drawer = document.querySelector("dialog.drawer");
  if (drawer) {
    document.querySelectorAll(".menu-button").forEach(function (b) {
      b.addEventListener("click", function () {
        if (drawer.open) drawer.close();
        else drawer.showModal();
      });
    });
    drawer.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        drawer.close();
      });
    });
  }

  /* ---------- 3. Contact form ---------- */
  var form = document.querySelector("form.form");
  if (!form) return;

  var PHONE = "0418 259 750";
  var FIELDS = [
    "name",
    "phone",
    "email",
    "preference",
    "type",
    "plan",
    "message",
  ];
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var QUERY_ERRORS = {
    invalid: "Some details were missing. Please check the form and try again.",
    captcha: "Please tick “I'm not a robot” and try again.",
    rate: "Too many messages were sent from this connection. Please call us instead.",
  };
  var summary = form.querySelector("[aria-live]");
  var button = form.querySelector('button[type="submit"]');
  var startedAt = Date.now();
  var sending = false;

  // reCAPTCHA: load Google's script only on pages that have the checkbox.
  if (form.querySelector(".g-recaptcha")) {
    var s = document.createElement("script");
    s.src = "https://www.google.com/recaptcha/api.js";
    s.async = true;
    s.defer = true;
    document.head.appendChild(s);
  }

  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[c];
    });
  }

  function read() {
    var d = new FormData(form);
    var v = {};
    FIELDS.forEach(function (k) {
      v[k] = String(d.get(k) || "")
        .trim()
        .slice(0, k === "message" ? 4000 : 200);
    });
    return v;
  }

  // Same rules as api/_lib/enquiry.php.
  function validate(v) {
    var e = {};
    if (v.name.length < 2) e.name = "Enter your name.";
    var digits = v.phone.replace(/\D/g, "");
    if (!v.phone) e.phone = "Enter a phone number we can call you on.";
    else if (digits.length < 8 || !/^[+\d\s()-]+$/.test(v.phone))
      e.phone =
        "Enter a phone number with at least 8 digits, for example 0418 259 750.";
    if (!v.email) e.email = "Enter your email address.";
    else if (!EMAIL_RE.test(v.email))
      e.email = "Enter an email address like name@example.com.";
    if (v.preference !== "call" && v.preference !== "email")
      e.preference = "Choose how you'd like us to reply.";
    if (
      [
        "new-strata-plan",
        "subdivision",
        "community",
        "reallocation",
        "other",
      ].indexOf(v.type) < 0
    )
      e.type = "Choose what your enquiry is about.";
    return e;
  }

  // Shows each field's error under its label and a linked list at the top.
  function showErrors(errors) {
    FIELDS.forEach(function (k) {
      var wrap =
        k === "preference" || k === "type"
          ? document.getElementById(k)
          : form.querySelector("#" + k) &&
            form.querySelector("#" + k).closest(".field");
      if (!wrap) return;
      var old = wrap.querySelector(".field__error");
      if (old) old.remove();
      var input = wrap.matches("fieldset")
        ? wrap
        : wrap.querySelector("input, textarea");
      var describedBy = (input.getAttribute("aria-describedby") || "")
        .split(" ")
        .filter(function (id) {
          return id && id !== k + "-error";
        });
      if (errors[k]) {
        var p = document.createElement("p");
        p.className = "field__error";
        p.id = k + "-error";
        p.textContent = errors[k];
        var anchor = wrap.matches("fieldset")
          ? wrap.querySelector("legend")
          : wrap.querySelector("label");
        anchor.insertAdjacentElement("afterend", p);
        describedBy.push(k + "-error");
      }
      if (!wrap.matches("fieldset")) {
        wrap.classList.toggle("field--error", !!errors[k]);
        input.setAttribute("aria-invalid", errors[k] ? "true" : "false");
      }
      if (describedBy.length)
        input.setAttribute("aria-describedby", describedBy.join(" "));
      else input.removeAttribute("aria-describedby");
    });
    var keys = FIELDS.filter(function (k) {
      return errors[k];
    });
    if (!keys.length) {
      summary.innerHTML = "";
      return;
    }
    summary.innerHTML =
      '<div class="form-alert"><h2>There ' +
      (keys.length === 1
        ? "is a problem with 1 field"
        : "are problems with " + keys.length + " fields") +
      "</h2><ul>" +
      keys
        .map(function (k) {
          return '<li><a href="#' + k + '">' + esc(errors[k]) + "</a></li>";
        })
        .join("") +
      "</ul></div>";
    summary.focus();
  }

  function showFailure(message) {
    summary.innerHTML =
      '<div class="form-alert"><h2>Your message was not sent</h2><p>' +
      esc(message) +
      ' <a href="tel:0418259750">Call ' +
      PHONE +
      "</a></p></div>";
    summary.focus();
  }

  function showSent(reference) {
    var box = document.createElement("div");
    box.className = "form-success";
    box.setAttribute("role", "status");
    box.innerHTML =
      '<h2 tabindex="-1">Thank you, we have your enquiry</h2>' +
      "<p>A Qualified Valuer will be in touch, usually the same day. If it’s urgent, call " +
      PHONE +
      ".</p>" +
      '<p class="updated">Reference: ' +
      esc(reference || "") +
      "</p>";
    form.replaceWith(box);
    box.querySelector("h2").focus();
  }

  function setSending(on) {
    sending = on;
    button.setAttribute("aria-busy", on ? "true" : "false");
    button.textContent = on ? "Sending…" : "Send enquiry";
  }

  // After a send without JavaScript the server comes back here with ?error=...
  var code = new URLSearchParams(window.location.search).get("error");
  if (code)
    showFailure(
      QUERY_ERRORS[code] ||
        "Your message could not be sent. Please call us on " + PHONE + ".",
    );

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (sending) return;
    var values = read();
    var errors = validate(values);
    showErrors(errors);
    if (Object.keys(errors).length) return;

    var d = new FormData(form);
    values.company_website = String(d.get("company_website") || "");
    values.startedAt = startedAt;
    values["g-recaptcha-response"] = String(
      d.get("g-recaptcha-response") || "",
    );
    setSending(true);

    fetch(form.getAttribute("action"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(values),
    })
      .then(function (res) {
        return res
          .json()
          .catch(function () {
            return {};
          })
          .then(function (data) {
            return { res: res, data: data };
          });
      })
      .then(function (r) {
        setSending(false);
        if (r.res.ok && r.data.ok) return showSent(r.data.reference);
        if (r.data.errors) return showErrors(r.data.errors);
        showFailure(
          r.data.message ||
            "Your message could not be sent. Please call us on " + PHONE + ".",
        );
        if (window.grecaptcha && window.grecaptcha.reset)
          window.grecaptcha.reset();
      })
      .catch(function () {
        setSending(false);
        showFailure(
          "We couldn't reach the server. Check your connection, or call us on " +
            PHONE +
            ".",
        );
      });
  });
})();

/* ---------- BIV-style scroll effects ----------
   The header progress line runs on every page. On the homepage, sections marked data-scene become
   pinned scroll scenes on larger screens when motion is allowed; otherwise they stay as plain sections
   showing their finished state. */
(function () {
  var root = document.documentElement;
  var line = document.querySelector(".scroll-line");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var big = window.matchMedia("(min-width: 62em) and (min-height: 36em)");
  var scenes = Array.prototype.slice.call(document.querySelectorAll("[data-scene]"));
  var ticking = false;
  var layout = null;

  function clamp(v) {
    return v < 0 ? 0 : v > 1 ? 1 : v;
  }

  function enabled() {
    return scenes.length > 0 && big.matches && !reduce.matches;
  }

  /* Pieces scene: work out where each flying piece starts (its slot in the house) and lands (its card icon). */
  function measurePieces(el) {
    var stage = el.querySelector(".pieces__stage");
    var stick = el.querySelector(".pin__stick");
    var grid = el.querySelector(".pcards");
    if (!stage || !stick || !grid) return null;
    var sr = stick.getBoundingClientRect();
    var gr = grid.getBoundingClientRect();
    var house = Math.min(gr.height * 1.05, 300);
    var hx = gr.left - sr.left + gr.width / 2;
    var hy = gr.top - sr.top + gr.height / 2;
    stage.style.setProperty("--house", house + "px");
    stage.style.setProperty("--hx", hx + "px");
    stage.style.setProperty("--hy", hy + "px");
    var unit = house / 48;
    var slots = [
      [13, 22],
      [24.5, 22],
      [13, 31],
      [26.5, 29.5]
    ];
    var flyers = Array.prototype.slice.call(stage.querySelectorAll(".fly"));
    return flyers.map(function (f, i) {
      var key = f.getAttribute("data-key");
      var icon = el.querySelector('.pc[data-key="' + key + '"] .pc__icon');
      var ir = icon.getBoundingClientRect();
      var size = ir.width;
      var startSize = 11 * unit * (13 / 11);
      return {
        el: f,
        size: size,
        sx: hx - house / 2 + (slots[i][0] - 1) * unit,
        sy: hy - house / 2 + (slots[i][1] - 1) * unit,
        ss: startSize / size,
        ex: ir.left - sr.left,
        ey: ir.top - sr.top,
        rot: i === 3 ? -9 : 0
      };
    });
  }

  function measure() {
    layout = {};
    root.classList.add("scenes-measure");
    scenes.forEach(function (el) {
      if (el.getAttribute("data-scene") === "pieces") layout.pieces = measurePieces(el);
      if (el.getAttribute("data-scene") === "slide") {
        var track = el.querySelector(".tquotes__track");
        var shift = Math.max(0, track.scrollWidth - window.innerWidth + 24);
        el.style.setProperty("--shift", shift + "px");
      }
    });
    root.classList.remove("scenes-measure");
  }

  function ease(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function progressOf(el) {
    var r = el.getBoundingClientRect();
    var total = r.height - window.innerHeight;
    if (total <= 0) return 1;
    return clamp(-r.top / total);
  }

  function update() {
    ticking = false;
    var max = root.scrollHeight - window.innerHeight;
    if (line) line.style.setProperty("--scroll", max > 0 ? clamp(window.scrollY / max).toFixed(4) : 0);
    if (!root.classList.contains("scenes")) return;
    scenes.forEach(function (el) {
      var p = progressOf(el);
      el.style.setProperty("--p", p.toFixed(4));
      var type = el.getAttribute("data-scene");
      if (type === "pieces" && layout && layout.pieces) {
        layout.pieces.forEach(function (f, i) {
          var t = ease(clamp((p - 0.08 - i * 0.03) / 0.45));
          var x = f.sx + (f.ex - f.sx) * t;
          var y = f.sy + (f.ey - f.sy) * t;
          var s = f.ss + (1 - f.ss) * t;
          var rot = f.rot * (1 - t) + (1 - t) * t * (i % 2 ? 40 : -40);
          f.el.style.transform =
            "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) scale(" + s.toFixed(3) + ") rotate(" + rot.toFixed(1) + "deg)";
          f.el.style.transformOrigin = "0 0";
        });
      } else if (type === "words") {
        var words = el.querySelectorAll(".w");
        var lit = Math.round(clamp(p * 1.15) * words.length);
        for (var i = 0; i < words.length; i++) words[i].classList.toggle("is-lit", i < Math.max(lit, 9));
      } else if (type === "process") {
        var stage = Math.min(4, Math.floor(p * 4.6) + 1);
        el.querySelectorAll(".pstep").forEach(function (s, i) {
          s.classList.toggle("is-on", i < stage);
        });
        el.querySelectorAll(".iso-floor").forEach(function (f, i) {
          f.classList.toggle("is-built", p > i * 0.16);
        });
        var roof = el.querySelector(".iso-roof");
        if (roof) roof.classList.toggle("is-built", p > 0.62);
        var cert = el.querySelector(".iso-cert");
        if (cert) cert.classList.toggle("is-built", p > 0.7);
        var piece = el.querySelector(".iso-piece");
        if (piece) piece.classList.toggle("is-built", p > 0.82);
      }
    });
  }

  function request() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }

  function setup() {
    var on = enabled();
    root.classList.toggle("scenes", on);
    if (!on) {
      scenes.forEach(function (el) {
        el.style.removeProperty("--p");
        el.querySelectorAll(".is-on,.is-built").forEach(function (n) {
          n.classList.remove("is-on", "is-built");
        });
        el.querySelectorAll(".pstep").forEach(function (s) {
          s.classList.add("is-on");
        });
      });
    }
    if (on) measure();
    update();
  }

  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", function () {
    window.clearTimeout(setup._t);
    setup._t = window.setTimeout(setup, 120);
  });
  if (big.addEventListener) {
    big.addEventListener("change", setup);
    reduce.addEventListener("change", setup);
  }
  window.addEventListener("load", setup);
  setup();

  /* Numbers count up once when they come into view. */
  var counters = document.querySelectorAll("[data-count]");
  if (counters.length && "IntersectionObserver" in window && !reduce.matches) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          io.unobserve(entry.target);
          var el = entry.target;
          var to = parseInt(el.getAttribute("data-count"), 10);
          var from = parseInt(el.getAttribute("data-from") || "0", 10);
          var start = null;
          function step(ts) {
            if (start === null) start = ts;
            var t = clamp((ts - start) / 1400);
            el.textContent = String(Math.round(from + (to - from) * (1 - Math.pow(1 - t, 3))));
            if (t < 1) window.requestAnimationFrame(step);
          }
          window.requestAnimationFrame(step);
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach(function (c) {
      io.observe(c);
    });
  }
})();

/* ---------- "Last piece" homepage interactions ---------- */
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* Sample schedule: pick a lot to see its share, levy and vote. */
  var share = document.querySelector(".share");
  if (share) {
    var levy = parseInt(share.getAttribute("data-levy"), 10);
    var chips = Array.prototype.slice.call(share.querySelectorAll(".lotchip"));
    var segs = share.querySelectorAll(".share__seg");
    var out = function (k, v) { share.querySelector('[data-out="' + k + '"]').textContent = v; };
    var show = function (chip) {
      var lot = chip.getAttribute("data-lot");
      var ue = parseInt(chip.getAttribute("data-ue"), 10);
      var pct = (ue / 100).toFixed(ue % 100 ? (ue % 10 ? 2 : 1) : 0);
      out("pct", pct);
      out("lot", "Lot " + lot);
      out("level", chip.getAttribute("data-level"));
      out("ue", String(ue));
      out("levy", "$" + Math.round((levy * ue) / 10000).toLocaleString("en-AU"));
      out("vote", pct + "%");
      share.classList.toggle("is-last", lot === "12");
      segs.forEach(function (s) { s.classList.toggle("is-on", s.getAttribute("data-lot") === lot); });
    };
    var pressed = function () { return share.querySelector('.lotchip[aria-pressed="true"]') || chips[chips.length - 1]; };
    var pick = function (chip) {
      chips.forEach(function (c) { c.setAttribute("aria-pressed", c === chip ? "true" : "false"); });
      show(chip);
    };
    chips.forEach(function (c) {
      c.addEventListener("click", function () { pick(c); });
      c.addEventListener("mouseenter", function () { show(c); });
      c.addEventListener("focus", function () { pick(c); });
    });
    segs.forEach(function (s) {
      var chip = share.querySelector('.lotchip[data-lot="' + s.getAttribute("data-lot") + '"]');
      s.addEventListener("mouseenter", function () { show(chip); });
      s.addEventListener("click", function () { pick(chip); });
    });
    share.querySelector(".lotchips").addEventListener("mouseleave", function () { show(pressed()); });
    share.querySelector(".share__bar").addEventListener("mouseleave", function () { show(pressed()); });
    show(pressed());
  }

  /* Testimonials: previous / next buttons scroll the row by one card. */
  var vp = document.querySelector(".voices__viewport");
  if (vp) {
    document.querySelectorAll(".voices [data-scroll]").forEach(function (b) {
      b.addEventListener("click", function () {
        var card = vp.querySelector(".voices__track > li");
        var step = card ? card.getBoundingClientRect().width + 20 : 400;
        vp.scrollBy({ left: step * parseInt(b.getAttribute("data-scroll"), 10), behavior: reduce.matches ? "auto" : "smooth" });
      });
    });
  }

  /* Hero puzzle tilts slightly toward the pointer. */
  var art = document.querySelector(".phero__art");
  var svg = art && art.querySelector(".hpuzzle");
  if (svg && window.matchMedia("(hover: hover)").matches && !reduce.matches) {
    art.addEventListener("pointermove", function (e) {
      var r = art.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      svg.style.setProperty("--ty", (x * 8).toFixed(2) + "deg");
      svg.style.setProperty("--tx", (-y * 6).toFixed(2) + "deg");
    });
    art.addEventListener("pointerleave", function () {
      svg.style.setProperty("--ty", "0deg");
      svg.style.setProperty("--tx", "0deg");
    });
  }
})();
