import { useEffect, useState } from "react";
import { profile, about, hobbies, values, journey, projects, skillGroups } from "./data.js";

const wa = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(
  "Hi Shadu, I saw your portfolio and I'd like to talk about a project."
)}`;
const mail = `mailto:${profile.email}`;
const insta = `https://instagram.com/${profile.instagram}`;

const btnPrimary = "inline-block rounded-full bg-cherry text-cream px-6 py-3 font-semibold hover:bg-ink transition-colors";
const btnGhost = "inline-block rounded-full border-2 border-ink/80 px-6 py-3 font-semibold hover:bg-ink hover:text-cream transition-colors";

const levelStyle = {
  Comfortable: "bg-cherry text-cream",
  Familiar: "bg-powder text-ink",
  "Currently Learning": "border border-cherry text-cherry",
};

const pins = [
  { t: "Frontend Developer", s: "React, Tailwind, JavaScript", c: "bg-powder", r: "-3deg", d: "0.3s" },
  { t: "📸 Photography", s: "Skies, nature, everyday moments", c: "bg-white border border-ink/10", r: "2deg", d: "0.5s", mt: "mt-8" },
  { t: "🐍 Learning Python", s: "One small step at a time", c: "bg-cherry text-cream", r: "1.5deg", d: "0.7s" },
  { t: "⚽ Football", s: "And calisthenics for consistency", c: "bg-white border border-ink/10", r: "-2deg", d: "0.9s", mt: "mt-8" },
];

const Section = ({ id, title, note, children }) => (
  <section id={id} className="max-w-6xl mx-auto px-5 py-14 scroll-mt-16">
    <h2 className="font-display font-bold text-3xl sm:text-4xl">{title}</h2>
    {note && <p className="mt-2 text-ink/70 max-w-xl">{note}</p>}
    <div className="mt-8">{children}</div>
  </section>
);

// Pinterest-style columns: cards flow left to right, and colours alternate like a checkerboard.
function useColumns() {
  const get = () =>
    window.matchMedia("(min-width: 1024px)").matches ? 3 : window.matchMedia("(min-width: 640px)").matches ? 2 : 1;
  const [n, setN] = useState(get);
  useEffect(() => {
    const onResize = () => setN(get());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return n;
}

function Masonry({ items, render }) {
  const n = useColumns();
  const cols = Array.from({ length: n }, () => []);
  items.forEach((item, i) => cols[i % n].push(render(item, (Math.floor(i / n) + (i % n)) % 2)));
  return (
    <div className="flex items-start gap-5">
      {cols.map((c, i) => (
        <div key={i} className="flex flex-1 min-w-0 flex-col gap-5">{c}</div>
      ))}
    </div>
  );
}

const Card = ({ children, tint = 0, className = "" }) => (
  <div className={`mb-5 break-inside-avoid rounded-2xl border border-ink/10 p-6 ${tint % 2 ? "bg-powder/45" : "bg-white"} ${className}`}>
    {children}
  </div>
);

export default function App() {
  return (
    <>
      <nav className="sticky top-0 z-10 bg-cream/90 backdrop-blur border-b border-ink/10">
        <div className="max-w-6xl mx-auto px-5 h-14 flex items-center justify-between">
          <a href="#" className="font-display font-extrabold text-xl">{profile.displayName}</a>
          <div className="flex items-center gap-5 text-sm font-semibold">
            <a className="hidden sm:inline hover:text-cherry" href="#projects">Projects</a>
            <a className="hidden sm:inline hover:text-cherry" href="#about">About</a>
            <a className="hidden sm:inline hover:text-cherry" href="#skills">Skills</a>
            <a className="rounded-full bg-cherry text-cream px-4 py-1.5" href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      <header className="max-w-6xl mx-auto px-5 pt-14 pb-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="rise">
          <h1 className="font-display font-extrabold text-5xl sm:text-7xl leading-[1.02]">
            Hi, I'm {profile.displayName.slice(0, -1)}
            <span className="relative inline-block">
              {profile.displayName.slice(-1)}
              <svg
                viewBox="0 0 100 60"
                aria-hidden="true"
                className="absolute left-[90%] -top-[0.4em] w-[0.95em] -translate-x-1/2 rotate-[30deg] pointer-events-none"
              >
                <ellipse cx="50" cy="42" rx="48" ry="13" fill="#E9C46A" stroke="#2B1B1D" strokeWidth="3" />
                <path d="M24 40 C24 10 76 10 76 40 Z" fill="#E9C46A" stroke="#2B1B1D" strokeWidth="3" strokeLinejoin="round" />
                <path d="M25 33 Q50 41 75 33 L76 40 Q50 48 24 40 Z" fill="#C1121F" />
              </svg>
            </span>
            .
          </h1>
          <p className="mt-3 font-display text-2xl sm:text-3xl text-cherry font-semibold">{profile.role}</p>
          <p className="mt-5 text-lg max-w-md text-ink/80">{profile.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className={btnPrimary} href="#projects">See my projects</a>
            <a className={btnGhost} href={wa} target="_blank" rel="noreferrer">Message on WhatsApp</a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 max-w-md lg:max-w-none" aria-hidden="true">
          {pins.map((p) => (
            <div key={p.t} className={`pin rounded-2xl p-5 min-h-36 ${p.c} ${p.mt || ""}`} style={{ "--r": p.r, animationDelay: p.d }}>
              <p className="font-display font-bold text-xl">{p.t}</p>
              <p className="mt-1 text-sm opacity-80">{p.s}</p>
            </div>
          ))}
        </div>
      </header>

      <Section id="projects" title="Projects" note="Things I've built while learning. Each one taught me something new.">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {projects.map((p) => (
            <article key={p.title} className="flex flex-col rounded-2xl border border-ink/10 bg-white overflow-hidden transition-transform hover:-translate-y-1">
              {p.image ? (
                <img src={p.image} alt={`${p.title} screenshot`} className="w-full h-40 object-cover" />
              ) : (
                <div className={`h-40 ${p.bg} grid place-items-center text-5xl`}>{p.emoji}</div>
              )}
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-display font-bold text-xl">{p.title}</h3>
                <p className="mt-2 text-ink/75">{p.text}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <li key={t} className="text-xs font-semibold rounded-full bg-powder/50 px-2.5 py-1">{t}</li>
                  ))}
                </ul>
                <div className="mt-auto pt-4 flex flex-wrap gap-4 text-sm">
                  {p.github && <a className="font-semibold text-cherry hover:underline" href={p.github} target="_blank" rel="noreferrer">Code</a>}
                  {p.live && <a className="font-semibold text-cherry hover:underline" href={p.live} target="_blank" rel="noreferrer">Live demo</a>}
                  {!p.live && <span className="text-ink/55">{p.note}</span>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="about" title="About me">
        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 self-start rounded-2xl bg-white border border-ink/10 p-7 sm:p-9 space-y-4 text-lg leading-relaxed">
            {about.map((t) => <p key={t}>{t}</p>)}
          </div>
          <div className="lg:col-span-2">
            <h3 className="font-display font-bold text-2xl mb-4">What I believe in</h3>
            {values.map((v, i) => (
              <Card key={v.title} tint={i} className="!p-5">
                <p className="font-display font-bold text-lg">{v.title}</p>
                <p className="mt-1 text-ink/75">{v.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      <Section id="hobbies" title="Hobbies & interests">
        <Masonry
          items={hobbies}
          render={(h, tint) => (
            <Card key={h.title} tint={tint} className="!mb-0">
              <p className="text-3xl">{h.emoji}</p>
              <p className="mt-3 font-display font-bold text-xl">{h.title}</p>
              <p className="mt-1 text-ink/75">{h.text}</p>
            </Card>
          )}
        />
      </Section>

      <Section id="journey" title="My journey" note="Still in progress.">
        <ol className="grid sm:grid-cols-2 gap-5">
          {journey.map((j, i) => (
            <li key={j.title} className="rounded-2xl border border-ink/10 bg-white p-6 flex gap-4">
              <span className="shrink-0 h-10 w-10 rounded-full bg-cherry text-cream grid place-items-center font-display font-bold">{i + 1}</span>
              <div>
                <p className="font-display font-bold text-xl">{j.title}</p>
                <p className="mt-1 text-ink/75">{j.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="skills" title="Skills & tools" note="Labels show where I honestly am: Comfortable, Familiar, or Currently Learning.">
        <Masonry
          items={skillGroups}
          render={(g, tint) => (
            <Card key={g.title} tint={tint} className={`!mb-0 ${g.featured ? "!border-cherry/50 !border-2" : ""}`}>
              <h3 className="font-display font-bold text-xl">{g.title}</h3>
              {g.levels ? (
                <ul className="mt-3 divide-y divide-ink/10">
                  {g.items.map((s) => (
                    <li key={s.name} className="flex items-center justify-between gap-3 py-2">
                      <span>{s.name}</span>
                      <span className={`text-xs font-semibold rounded-full px-2.5 py-1 whitespace-nowrap ${levelStyle[s.level]}`}>{s.level}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="mt-3 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li key={s.name} className="rounded-full bg-cream border border-ink/10 px-3 py-1 text-sm">{s.name}</li>
                  ))}
                </ul>
              )}
            </Card>
          )}
        />
      </Section>

      <Section id="contact" title="Let's talk">
        <div className="rounded-3xl bg-cherry text-cream p-8 sm:p-12">
          <p className="font-display font-bold text-2xl sm:text-3xl max-w-xl">Have a project in mind, or just want to say hi? Send me a message.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="rounded-full bg-cream text-cherry px-6 py-3 font-semibold hover:bg-powder transition-colors" href={wa} target="_blank" rel="noreferrer">WhatsApp</a>
            <a className="rounded-full border-2 border-cream px-6 py-3 font-semibold hover:bg-cream hover:text-cherry transition-colors" href={mail}>Email</a>
            <a className="rounded-full border-2 border-cream px-6 py-3 font-semibold hover:bg-cream hover:text-cherry transition-colors" href={insta} target="_blank" rel="noreferrer">Instagram @{profile.instagram}</a>
          </div>
        </div>
      </Section>

      <footer className="max-w-6xl mx-auto px-5 py-10 text-sm text-ink/60">
        © {new Date().getFullYear()} {profile.fullName}. Still growing.
      </footer>
    </>
  );
}
