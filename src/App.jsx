import React, { useState, useEffect, useRef } from "react";
import { DATA } from "./data.js";
import PHOTO from "./assets/photo.jpg";

// h = React.createElement (pas besoin de JSX ni de Babel)
const h = React.createElement;
const RM = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- hooks ---------- */
function useInView(once = true) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(RM);
  useEffect(() => {
    const el = ref.current;
    if (!el || RM || !("IntersectionObserver" in window)) { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); if (once) io.disconnect(); }
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
}

function useTypewriter(words) {
  const [text, setText] = useState(RM ? words[0] : "");
  useEffect(() => {
    if (RM) return;
    let w = 0, i = 0, del = false, t;
    const tick = () => {
      const word = words[w];
      i += del ? -1 : 1;
      setText(word.slice(0, i));
      let wait = del ? 40 : 85;
      if (!del && i === word.length) { del = true; wait = 1400; }
      else if (del && i === 0) { del = false; w = (w + 1) % words.length; wait = 350; }
      t = setTimeout(tick, wait);
    };
    t = setTimeout(tick, 500);
    return () => clearTimeout(t);
  }, []);
  return text;
}

/* ---------- composants ---------- */
function Reveal({ children, delay = 0, className = "", ...rest }) {
  const [ref, seen] = useInView();
  return h("div", { ref, className: "reveal " + (seen ? "in " : "") + className, style: { transitionDelay: delay + "ms" }, ...rest }, children);
}

function Counter({ to }) {
  const [ref, seen] = useInView();
  const [n, setN] = useState(RM ? to : 0);
  useEffect(() => {
    if (!seen || RM) return;
    let start = null, raf;
    const step = ts => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / 1400, 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [seen]);
  return h("b", { ref }, "≈" + n);
}

function Tilt({ children, className = "card" }) {
  const ref = useRef(null);
  const move = e => {
    if (RM || e.pointerType === "touch") return;
    const el = ref.current, r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.transform = "perspective(900px) rotateX(" + ((0.5 - y) * 6) + "deg) rotateY(" + ((x - 0.5) * 8) + "deg) translateY(-4px)";
    el.style.setProperty("--cx", x * 100 + "%");
    el.style.setProperty("--cy", y * 100 + "%");
  };
  const leave = () => { if (ref.current) ref.current.style.transform = ""; };
  return h("article", { ref, className, onPointerMove: move, onPointerLeave: leave }, children);
}

function Tags({ items }) {
  return h("ul", { className: "tags" }, items.map(t => h("li", { key: t }, t)));
}

function Nav({ theme, onToggle, active }) {
  const items = [["projets", "Projets"], ["competences", "Compétences"], ["parcours", "Parcours"], ["contact", "Contact"]];
  return h("header", { className: "nav" },
    h("div", { className: "wrap" },
      h("a", { className: "logo", href: "#top" }, DATA.nom),
      h("nav", { className: "links", "aria-label": "Navigation principale" },
        items.map(([id, label]) => h("a", { key: id, href: "#" + id, className: active === id ? "on" : "" }, label))),
      h("button", {
        className: "iconbtn", onClick: onToggle,
        "aria-label": theme === "dark" ? "Passer en mode clair" : "Passer en mode sombre"
      }, theme === "dark" ? "☀" : "☾")
    ),
    h("div", { className: "progress" })
  );
}

function Hero() {
  const role = useTypewriter(DATA.roles);
  return h("div", { className: "hero", id: "top" },
    h("div", { className: "blob b1" }), h("div", { className: "blob b2" }),
    h("div", { className: "wrap" },
      h("div", { className: "grid" },
        h("div", null,
          h("div", { className: "status" }, h("span", { className: "dot" }), "Basé à " + DATA.ville),
          h("h1", null, DATA.nom,
            h("span", { className: "type", "aria-label": "Développeur Backend" }, role, h("i", { className: "caret", "aria-hidden": "true" }))),
          h("p", { className: "lead" }, DATA.bio),
          h("div", { className: "btns" },
            h("a", { className: "btn primary", href: "#projets" }, "Voir mes projets"),
            h("a", { className: "btn", href: DATA.github, target: "_blank", rel: "noopener noreferrer" }, "GitHub"),
            h("a", { className: "btn", href: "#contact" }, "Me contacter")
          )
        ),
        h("div", { className: "photo-wrap" },
          h("div", { className: "photo" }, h("img", { src: PHOTO, alt: "Portrait de " + DATA.nom, width: 260, height: 260 })))
      ),
      h("div", { className: "stats" },
        DATA.stats.map(([n, l], i) => h(Reveal, { key: l, delay: i * 120, className: "stat" }, h(Counter, { to: n }), h("span", null, l)))
      )
    )
  );
}

function Marquee() {
  const all = Array.from(new Set(DATA.competences.flatMap(c => c[1]))).slice(0, 22);
  const row = all.concat(all);
  return h("div", { className: "marquee", "aria-hidden": "true" },
    h("div", { className: "track" }, row.map((t, i) => h("span", { key: i }, t + "  ✦"))));
}

function Projets() {
  const types = ["Tous", ...Array.from(new Set(DATA.projets.map(p => p.type)))];
  const [filtre, setFiltre] = useState("Tous");
  const liste = DATA.projets.filter(p => filtre === "Tous" || p.type === filtre);
  return h("section", { id: "projets" },
    h("div", { className: "wrap" },
      h(Reveal, null, h("h2", null, "Projets"),
        h("p", { className: "sub" }, "Ce que j’ai construit pendant mes stages et mes missions, du backend au déploiement.")),
      h("div", { className: "filters", role: "group", "aria-label": "Filtrer les projets" },
        types.map(t => h("button", { key: t, className: "chip", "aria-pressed": filtre === t, onClick: () => setFiltre(t) }, t))),
      h("div", { className: "projects" },
        liste.map((p, i) => h(Reveal, { key: p.titre, delay: i * 100 },
          h(Tilt, null,
            h("div", { className: "top" }, h("h3", null, p.titre), h("span", { className: "when" }, p.periode)),
            h("p", null, p.desc),
            h("ul", null, p.points.map(x => h("li", { key: x }, x))),
            h(Tags, { items: p.stack }),
            p.liens.length > 0 && h("div", { className: "cardlinks" },
              p.liens.map(([l, u]) => h("a", { key: u, href: u, target: "_blank", rel: "noopener noreferrer" }, l)))
          )))
      )
    )
  );
}

function Competences() {
  return h("section", { id: "competences" },
    h("div", { className: "wrap" },
      h(Reveal, null, h("h2", null, "Compétences"),
        h("p", { className: "sub" }, "Les technologies que j’utilise, regroupées par domaine.")),
      h("div", { className: "skills" },
        DATA.competences.map(([titre, items], i) => h(Reveal, { key: titre, delay: i * 80 },
          h(Tilt, null, h("h3", null, titre), h(Tags, { items })))))
    )
  );
}

function Parcours() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const upd = () => {
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      const p = Math.min(Math.max((vh * 0.7 - r.top) / r.height, 0), 1);
      el.style.setProperty("--tl", p * 100 + "%");
    };
    upd();
    window.addEventListener("scroll", upd, { passive: true });
    return () => window.removeEventListener("scroll", upd);
  }, []);
  return h("section", { id: "parcours" },
    h("div", { className: "wrap" },
      h(Reveal, null, h("h2", null, "Parcours"), h("p", { className: "sub" }, "Expérience et formation.")),
      h("div", { className: "timeline", ref },
        DATA.parcours.map(([t, d, txt], i) => h(Reveal, { key: t, delay: i * 80, className: "step" },
          h("h3", null, t), h("span", { className: "when" }, d), h("p", null, txt)))),
      h(Reveal, { className: "two" },
        h("div", null, h("h3", { style: { marginBottom: 8 } }, "Langues"),
          h("ul", null, DATA.langues.map(([l, n]) => h("li", { key: l }, l, h("span", null, n))))),
        h("div", null, h("h3", { style: { marginBottom: 8 } }, "Centres d’intérêt"),
          h("ul", null, DATA.interets.map(i => h("li", { key: i }, i))))
      )
    )
  );
}

const FORM_ENDPOINT = "https://formsubmit.co/ajax/" + DATA.email;
const waLink = t => "https://wa.me/" + DATA.whatsapp + (t ? "?text=" + encodeURIComponent(t) : "");

function Contact() {
  const [copie, setCopie] = useState(false);
  const [form, setForm] = useState({ nom: "", email: "", message: "" });
  const [etat, setEtat] = useState("repos"); // repos | envoi | ok | secours
  const set = k => e => setForm({ ...form, [k]: e.target.value });
  const texte = () => form.message + "\n\n" + form.nom + (form.email ? " (" + form.email + ")" : "");
  const mailto = () => "mailto:" + DATA.email + "?subject=" + encodeURIComponent("Message de " + form.nom + " via ton portfolio") + "&body=" + encodeURIComponent(texte());

  const copier = () => {
    try {
      navigator.clipboard.writeText(DATA.email).then(() => { setCopie(true); setTimeout(() => setCopie(false), 2000); });
    } catch (e) { /* le lien mailto reste disponible */ }
  };

  const envoyer = async e => {
    e.preventDefault();
    setEtat("envoi");
    try {
      const r = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.nom, email: form.email, message: form.message,
          _subject: "Nouveau message depuis ton portfolio", _replyto: form.email, _honey: ""
        })
      });
      if (!r.ok) throw new Error("envoi refusé");
      setEtat("ok");
      setForm({ nom: "", email: "", message: "" });
    } catch (err) {
      setEtat("secours");
    }
  };

  const champ = (id, label, props) => h("div", null,
    h("label", { htmlFor: "c-" + id }, label),
    h(props.tag || "input", { id: "c-" + id, value: form[id], onChange: set(id), required: true, ...props.attrs }));

  return h("section", { id: "contact", className: "contact" },
    h("div", { className: "wrap" },
      h(Reveal, null,
        h("h2", null, "Contact"),
        h("p", { className: "sub" }, "Une mission, un stage ou un projet à construire ? Écris-moi directement ici, par WhatsApp ou par e-mail."),
        h("div", { className: "cgrid" },
          h("div", null,
            h("a", { className: "big", href: "mailto:" + DATA.email }, DATA.email),
            h("div", { className: "btns", style: { marginTop: 20 } },
              h("button", { className: "btn", onClick: copier, style: { font: "inherit", cursor: "pointer" } }, copie ? "Adresse copiée ✓" : "Copier l’adresse"),
              h("a", { className: "btn wa", href: waLink(""), target: "_blank", rel: "noopener noreferrer" }, "💬 WhatsApp")),
            h("p", { className: "hint" }, "WhatsApp : " + DATA.whatsappAffiche),
            h("p", { className: "hint" }, h("a", { href: DATA.github, target: "_blank", rel: "noopener noreferrer" }, "github.com/aggiokevin"))
          ),
          h("form", { className: "cform", onSubmit: envoyer },
            champ("nom", "Ton nom", { attrs: { type: "text", autoComplete: "name" } }),
            champ("email", "Ton adresse e-mail", { attrs: { type: "email", autoComplete: "email", placeholder: "nom@exemple.com" } }),
            champ("message", "Ton message", { tag: "textarea", attrs: { rows: 5 } }),
            h("button", { className: "btn primary", type: "submit", disabled: etat === "envoi" }, etat === "envoi" ? "Envoi en cours…" : "Envoyer le message"),
            h("p", { className: "status-msg" + (etat === "ok" ? " okm" : ""), role: "status", "aria-live": "polite" },
              etat === "ok" && "Message envoyé. Je te réponds à l’adresse indiquée.",
              etat === "secours" && h(React.Fragment, null,
                "L’envoi direct n’a pas fonctionné. Envoie ton message par ",
                h("a", { href: mailto() }, "e-mail"), " ou par ",
                h("a", { href: waLink(texte()), target: "_blank", rel: "noopener noreferrer" }, "WhatsApp"), ".")
            )
          )
        )
      )
    )
  );
}

export default function App() {
  const [theme, setTheme] = useState(() =>
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const [active, setActive] = useState("");
  useEffect(() => { document.documentElement.setAttribute("data-theme", theme); }, [theme]);
  useEffect(() => {
    const ids = ["projets", "competences", "parcours", "contact"];
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty("--p", max > 0 ? window.scrollY / max : 0);
      let cur = "";
      ids.forEach(id => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) cur = id; });
      setActive(cur);
    };
    const onMove = e => {
      const g = document.getElementById("glow");
      g.style.setProperty("--mx", e.clientX + "px");
      g.style.setProperty("--my", e.clientY + "px");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    if (!RM) window.addEventListener("pointermove", onMove);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("pointermove", onMove); };
  }, []);
  return h(React.Fragment, null,
    h(Nav, { theme, active, onToggle: () => setTheme(theme === "dark" ? "light" : "dark") }),
    h("main", null, h(Hero), h(Marquee), h(Projets), h(Competences), h(Parcours), h(Contact)),
    h("footer", null, h("div", { className: "wrap" }, "© 2026 " + DATA.nomComplet + " · " + DATA.ville)),
    h("a", { className: "fab", href: waLink(""), target: "_blank", rel: "noopener noreferrer", "aria-label": "Écrire sur WhatsApp" }, "💬")
  );
}

