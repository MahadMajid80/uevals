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
