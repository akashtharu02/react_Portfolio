import { useState, useEffect, useRef } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Skill", href: "#skills" },
  {
    label: "My-Blog",
    href: "https://akash-blog-post.vercel.app/",
    external: true,
  },
  { label: "Contact", href: "#contact" },
];

const PROJECTS = [
  {
    id: 1,
    title: "Major Project",
    desc: "An Arduino-based robotic vehicle coded with C++.",
    img: "img/major_project1.jpg",
    link: "https://docs.google.com/presentation/d/13MrvLWvphXISatu743mEhEmfKfaXLGab/edit",
    cats: ["website", "webapp", "graphic", "other"],
  },
  {
    id: 2,
    title: "Weather Data Fetcher",
    desc: "Responsive weather data fetcher using vanilla JS and OpenWeatherMap API.",
    img: "img/Weather App.png",
    link: "https://weather-web-gamma-sand.vercel.app/",
    cats: ["website", "webapp", "graphic", "other"],
  },
  {
    id: 3,
    title: "CrediSkill",
    desc: "A hackathon platform connecting talented individuals with fair-paying jobs.",
    img: "img/crediSkill_hackathon.png",
    link: "https://credskill.vercel.app/",
    cats: ["website", "webapp", "graphic", "other"],
  },
  {
    id: 4,
    title: "ChatGPT Clone",
    desc: "A ChatGPT clone where users interact with AI via OpenAI API.",
    img: "img/chatgpt_react.png",
    link: "https://chat-gpt-react-ten.vercel.app/",
    cats: ["website", "webapp", "graphic", "other"],
  },
  {
    id: 5,
    title: "Date Converter",
    desc: "Convert dates from AD↔BS and calculate age. Built in JavaScript.",
    img: "img/date_converter3.png",
    link: "https://date-converter-and-age-calculator.vercel.app/",
    cats: ["website", "webapp", "graphic", "other"],
  },
  {
    id: 6,
    title: "TodoApp (1)",
    desc: "Simple Todo web app with full CRUD operations in JavaScript.",
    img: "img/TodoApp_JavaScript.png",
    link: "https://todo-web-app-javascript.vercel.app/",
    cats: ["website", "webapp", "graphic", "other"],
  },
  {
    id: 7,
    title: "TodoApp (2)",
    desc: "Version 2 of Todo Web App — built with React.",
    img: "img/TodoApp_2_React.png",
    link: "https://todo-app-react-green-six.vercel.app/",
    cats: ["website", "webapp", "graphic"],
  },
  {
    id: 8,
    title: "Shoes Shop",
    desc: "An e-commerce website designed with HTML, CSS, and JavaScript.",
    img: "img/nike_shoes2.png",
    link: "https://akash-shoes-shop.vercel.app/",
    cats: ["website", "webapp", "graphic", "other"],
  },
  {
    id: 9,
    title: "Blog Post",
    desc: "A simple Blog Posting website built with HTML, CSS and JavaScript.",
    img: "img/5.jpg",
    link: "https://akash-blog-post.vercel.app/",
    cats: ["website", "webapp", "graphic", "other"],
  },
  {
    id: 10,
    title: "QA Project",
    desc: "Coming Soon...",
    img: "img/qa project coming soon.png",
    link: "#",
    cats: ["website", "webapp", "graphic", "other"],
  },
  {
    id: 11,
    title: "QA Project",
    desc: "Coming Soon...",
    img: "img/qa project coming soon.png",
    link: "#",
    cats: ["website", "webapp", "graphic", "other"],
  },
];

const FILTER_CATS = ["all", "website", "webapp", "graphic", "other"];

const TECH_SKILLS = [
  {
    label: "HTML, CSS, Tailwind, JavaScript, Java",
    color: "#ffb300",
    width: "90%",
  },
  {
    label: "Test Case Writing, Test Scenario Design, Bug Reporting & Tracking",
    color: "rgb(251,255,0)",
    width: "80%",
  },
  {
    label:
      "Google Docs, Trello, Jira, JMeter, Git/Github, Jenkins, Selenium, Postman",
    color: "rgb(141,241,2)",
    width: "75%",
  },
  {
    label: "Manual Testing, Automation Testing, API Testing, Load Testing",
    color: "#aaa011",
    width: "40%",
  },
];

const PRO_SKILLS = [
  { label: "Curious Mindset", percent: 80 },
  { label: "Attention to Detail", percent: 80 },
  { label: "Team Collaboration", percent: 80 },
  { label: "Creative Mindset", percent: 80 },
];

const EDUCATION = [
  {
    period: "2022 – 2025",
    degree: "Diploma in Computer Engineering",
    inst: "Crimsion Technical College (Pokhara University)",
    desc: "Pursuing a Diploma in Computer Engineering, enhancing technical skills and preparing for a successful career in the tech industry.",
    link: "https://cct.edu.np/",
  },
  {
    period: "2019 – 2021",
    degree: "Secondary Level",
    inst: "Shree Panchajanya Model Secondary School",
    desc: "Completed Secondary Level (Class 10) in Bardiya with distinction, furthering academic skills for higher studies.",
    link: "https://panchajanya.edu.np/",
  },
  {
    period: "2010 – 2019",
    degree: "Basic Level",
    inst: "Kusma Devi Basic School",
    desc: "Completed Basic Level (Class 8) with distinction, building foundational skills for the academic journey ahead.",
    link: "https://www.facebook.com/profile.php?id=100066756815503",
  },
];

const COURSES = [
  {
    period: "2025",
    title: "Software Testing & Quality Assurance Fundamentals",
    inst: "Udemy (Online Learning Platform)",
    desc: "Completed QA basics from MTF Institute — testing principles, QA processes, and defect detection.",
    link: "https://www.udemy.com/",
  },
  {
    period: "2023",
    title: "IOT Basic",
    inst: "CISCO (Online Learning Platform)",
    desc: "Completed Intro to IoT and Digital Transformation, learning about IoT architecture, data analytics, and applications.",
    link: "https://en.wikipedia.org/wiki/Cisco",
  },
];

const TYPED_ROLES = ["Quality Tester", "QA Analyst", "Software Tester"];

// ─── HOOKS ───────────────────────────────────────────────────────────────────

function useTyped(
  strings,
  loop = true,
  speed = 130,
  backSpeed = 100,
  backDelay = 1200,
) {
  const [text, setText] = useState("");
  const [idx, setIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = strings[idx % strings.length];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          setText(current.slice(0, charIdx + 1));
          if (charIdx + 1 === current.length) {
            if (loop) setTimeout(() => setDeleting(true), backDelay);
          } else setCharIdx((c) => c + 1);
        } else {
          setText(current.slice(0, charIdx - 1));
          if (charIdx === 0) {
            setDeleting(false);
            setIdx((i) => i + 1);
          } else setCharIdx((c) => c - 1);
        }
      },
      deleting ? backSpeed : speed,
    );
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, idx]);

  return text;
}

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function CircleSkill({ label, percent }) {
  const r = 36,
    cx = 44,
    cy = 44;
  const circ = 2 * Math.PI * r;
  const dash = (percent / 100) * circ;
  return (
    <div className="flex flex-col items-center gap-2">
      <svg width="88" height="88" viewBox="0 0 88 88">
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="#2a3256"
          strokeWidth="8"
        />
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="#12f7ff"
          strokeWidth="8"
          strokeDasharray={`${dash} ${circ}`}
          strokeDashoffset={circ / 4}
          strokeLinecap="round"
          style={{
            filter: "drop-shadow(0 0 6px #12f7ff)",
            transition: "stroke-dasharray 1s ease",
          }}
        />
        <text
          x="50%"
          y="50%"
          dominantBaseline="middle"
          textAnchor="middle"
          fill="#12f7ff"
          fontSize="13"
          fontWeight="bold"
        >
          {percent}%
        </text>
      </svg>
      <span className="text-xs text-gray-300 text-center">{label}</span>
    </div>
  );
}

function NavBar({ mobileOpen, setMobileOpen }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-[rgba(42,50,86,0.97)] shadow-lg" : "bg-[rgba(42,50,86,0.9)]"} h-[66px] flex items-center justify-between px-6 md:px-[10%]`}
    >
      {/* hamburger */}
      <button
        className="md:hidden text-3xl text-cyan-300"
        onClick={() => setMobileOpen((o) => !o)}
      >
        <span>&#9776;</span>
      </button>

      <a
        href="#home"
        className="text-white font-bold text-3xl"
        style={{
          fontFamily: "'Clicker Script', cursive",
          textShadow: "4.5px 4px 10px rgb(199,51,222)",
          letterSpacing: "3px",
        }}
      >
        Akash.Chy
      </a>

      {/* Desktop nav */}
      <nav className="hidden md:flex gap-7">
        {NAV_LINKS.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target={l.external ? "_blank" : undefined}
            rel={l.external ? "noopener noreferrer" : undefined}
            className="text-cyan-300 font-semibold text-lg transition-all duration-300 hover:text-yellow-300"
            style={{ textShadow: "3px 3px 20px rgb(16,178,219)" }}
          >
            {l.label}
          </a>
        ))}
      </nav>

      {/* Mobile nav drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-[rgba(8,27,41,0.97)] flex flex-col items-center justify-center gap-8 md:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <button className="absolute top-5 right-7 text-4xl text-cyan-300">
            &times;
          </button>
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.external ? "_blank" : undefined}
              className="text-cyan-300 text-2xl font-bold hover:text-yellow-300"
              onClick={() => setMobileOpen(false)}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

function HomeSection() {
  const role = useTyped(TYPED_ROLES);
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-[66px]"
    >
      {/* Background image */}
      <div className="absolute inset-0 bg-[url('img/bg.jpg')] bg-center bg-cover bg-no-repeat z-[-2]" />
      <div className="absolute inset-0 bg-[rgba(8,15,30,0.55)] z-[-1]" />

      {/* Mobile profile pic */}
      <div className="flex justify-center mt-6 md:hidden">
        <img
          src="img/lastpp.jpg"
          alt="Akash Tharu"
          className="w-36 h-36 rounded-full object-cover border-4 border-cyan-400 shadow-[0_0_20px_#12f7ff]"
        />
      </div>

      <div className="flex flex-col items-center md:items-start px-6 md:px-[7%] py-10 md:py-0 text-center md:text-left">
        <h3 className="text-2xl font-bold text-cyan-400 mb-3 animate-[slideBottom_1.4s_ease_forwards_0.5s] opacity-0">
          Hello, <span className="text-white">It's me.</span>
        </h3>
        <h1
          className="text-4xl md:text-6xl font-bold mb-5 animate-[slideRight_1.4s_ease_forwards_0.5s] opacity-0"
          style={{
            background:
              "linear-gradient(to right, rgb(47,255,24), rgb(180,68,217))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Akash Tharu
        </h1>
        <h3 className="text-xl md:text-2xl font-semibold text-cyan-300 mb-5 min-h-[2rem]">
          {role}
          <span className="animate-pulse">|</span>
        </h3>
        <p className="text-gray-300 max-w-xl mb-6 leading-relaxed text-sm md:text-base">
          Entry-Level QA Engineer with hands-on experience in manual, API,
          automation, and performance testing. Passionate about delivering
          high-quality software through effective test design, API validation,
          test automation, and defect management across diverse business
          applications
        </p>

        {/* Social icons */}
        <div className="flex gap-4 mb-8 justify-center md:justify-start">
          {[
            {
              href: "https://www.facebook.com/akashtharu270",
              icon: "bxl-facebook-circle",
            },
            {
              href: "https://www.instagram.com/only_akash424/",
              icon: "bxl-instagram",
            },
            { href: "https://x.com/akashtharu270", icon: "bxl-twitter" },
            {
              href: "https://www.youtube.com/channel/UCxk5dueE-WyPx5-tDHwYYoQ/",
              icon: "bxl-youtube",
            },
            {
              href: "https://www.linkedin.com/in/akashchy/",
              icon: "bxl-linkedin-square",
            },
          ].map((s) => (
            <a
              key={s.icon}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border-2 border-cyan-400 flex items-center justify-center text-xl text-cyan-300 hover:bg-cyan-400 hover:text-black transition-all duration-300 shadow-[0_0_8px_#12f7ff]"
            >
              <i className={`bx ${s.icon}`} />
            </a>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 justify-center md:justify-start">
          {[
            { label: "My Project", href: "#portfolio" },
            {
              label: "My CV",
              href: "https://drive.google.com/file/d/1aunzLROc6qsq184Cm7H_q7ykLZ8kKoVG/view?usp=sharing",
              external: true,
            },
            { label: "Hire Me!", href: "#contact" },
          ].map((b) => (
            <a
              key={b.label}
              href={b.href}
              target={b.external ? "_blank" : undefined}
              className="px-6 py-2 border-2 border-cyan-400 text-cyan-300 rounded font-semibold hover:bg-cyan-400 hover:text-black transition-all duration-300 shadow-[0_0_8px_#12f7ff] text-sm"
            >
              {b.label}
            </a>
          ))}
        </div>
      </div>

      {/* Marquee */}
      <div className="hidden lg:block mt-auto">
        <div className="overflow-hidden bg-[rgba(42,50,86,0.6)] py-2">
          <div className="animate-[marquee_18s_linear_infinite] whitespace-nowrap text-cyan-300 font-semibold text-sm tracking-widest">
            &nbsp;&nbsp;&nbsp;My services : Software Testing · Quality Analysis
            · Quality Assurance · Quality Control · Manual Testing · API Testing
            · Load Testing&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;My services :
            Software Testing · Quality Analysis · Quality Assurance · Quality
            Control · Manual Testing · API Testing · Load Testing
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  const role2 = useTyped(TYPED_ROLES, true, 150, 140, 150);
  const [showEdu, setShowEdu] = useState(false);
  const [showServices, setShowServices] = useState(false);
  return (
    <>
      <section id="about" className="py-20 px-6 md:px-[7%] bg-[#081b29]">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          {/* Image */}
          <div className="flex flex-col items-center gap-4 min-w-[220px]">
            <img
              src="img/lastpp.jpg"
              alt="Akash Tharu"
              className="w-52 h-52 md:w-64 md:h-64 rounded-full object-cover border-4 border-cyan-400 shadow-[0_0_25px_#12f7ff] animate-[morph_8s_ease-in-out_infinite]"
            />
            <div className="flex flex-col gap-2 w-full items-center">
              <a
                href="https://drive.google.com/file/d/1aunzLROc6qsq184Cm7H_q7ykLZ8kKoVG/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="w-40 text-center px-4 py-2 border-2 border-cyan-400 text-cyan-300 text-sm rounded hover:bg-cyan-400 hover:text-black transition-all font-semibold"
              >
                MY CV
              </a>
              <button
                onClick={() => {
                  setShowEdu((s) => !s);
                }}
                className="w-40 text-center px-4 py-2 border-2 border-cyan-400 text-cyan-300 text-sm rounded hover:bg-cyan-400 hover:text-black transition-all font-semibold"
              >
                {showEdu ? "Hide Education" : "Education"}
              </button>
              <button
                onClick={() => setShowServices((s) => !s)}
                className="w-40 text-center px-4 py-2 border-2 border-cyan-400 text-cyan-300 text-sm rounded hover:bg-cyan-400 hover:text-black transition-all font-semibold"
              >
                My Services
              </button>
            </div>
          </div>

          {/* Text */}
          <div className="flex-1">
            <h2 className="text-4xl font-bold text-white mb-2">
              About <span className="text-cyan-400">Me</span>
            </h2>
            <h4 className="text-lg text-gray-300 mb-4">
              It's me a{" "}
              <span className="text-cyan-300">
                {role2}
                <span className="animate-pulse">|</span>
              </span>
            </h4>
            <p className="text-gray-300 leading-relaxed text-sm md:text-base">
              Computer Engineering graduate from CTEVT (Diploma 3 Years) with a
              passion for Quality Assurance and Software Testing. My coursework
              in data structures, database systems, and software testing
              sharpened my analytical and problem-solving skills.
              <br />
              <br />I have also worked in web development—designing
              user-friendly interfaces—before shifting focus entirely to QA. I
              specialize in manual testing, bug reporting, test-case design, API
              testing using Postman and load testing with JMeter. I'm familiar
              with Selenium, JIRA, Trello, basic Java and JavaScript, SQL, and
              rigorous documentation practices.
            </p>
            <div className="mt-5">
              <button
                onClick={() => setShowEdu((s) => !s)}
                className="px-5 py-2 border-2 border-cyan-400 text-cyan-300 text-sm rounded hover:bg-cyan-400 hover:text-black transition-all font-semibold"
              >
                {showEdu ? "See Less" : "More About Me"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Education (toggleable) */}
      {showEdu && (
        <section id="education" className="py-16 px-6 md:px-[7%] bg-[#0d1f30]">
          <div className="text-center mb-10">
            <span className="text-cyan-400 text-sm tracking-widest uppercase">
              My Education History
            </span>
            <h2 className="text-4xl font-bold text-white mt-1">
              My <span className="text-cyan-400">Education</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-10">
            {/* Education */}
            <div>
              <h3 className="text-2xl font-bold text-cyan-400 border-b border-cyan-800 pb-2 mb-6">
                Education
              </h3>
              <div className="flex flex-col gap-6">
                {EDUCATION.map((e, i) => (
                  <div
                    key={i}
                    className="border-l-4 border-cyan-500 pl-5 bg-[rgba(42,50,86,0.4)] p-4 rounded-r-lg"
                  >
                    <h4 className="text-cyan-300 text-sm font-semibold mb-1">
                      {e.period} ({e.degree})
                    </h4>
                    <h3 className="text-white font-bold mb-2">
                      <a
                        href={e.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-cyan-400 transition-colors"
                      >
                        {e.inst}
                      </a>
                    </h3>
                    <p className="text-gray-400 text-sm">{e.desc}</p>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setShowEdu(false)}
                className="mt-6 px-5 py-2 bg-red-700 text-white text-sm rounded hover:bg-red-600 transition-all font-semibold"
              >
                Hide Section
              </button>
            </div>
            {/* Courses */}
            <div>
              <h3 className="text-2xl font-bold text-cyan-400 border-b border-cyan-800 pb-2 mb-6">
                Completed Courses
              </h3>
              <div className="flex flex-col gap-6">
                {COURSES.map((c, i) => (
                  <div
                    key={i}
                    className="border-l-4 border-purple-500 pl-5 bg-[rgba(42,50,86,0.4)] p-4 rounded-r-lg"
                  >
                    <h4 className="text-purple-300 text-sm font-semibold mb-1">
                      {c.period} – {c.title}
                    </h4>
                    <h3 className="text-white font-bold mb-2">
                      <a
                        href={c.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-purple-400 transition-colors"
                      >
                        {c.inst}
                      </a>
                    </h3>
                    <p className="text-gray-400 text-sm">{c.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Services (toggleable) */}
      {showServices && (
        <section id="services" className="py-16 px-6 md:px-[7%] bg-[#111827]">
          <div className="flex justify-center mb-4">
            <button
              onClick={() => setShowServices(false)}
              className="px-5 py-2 bg-red-800 text-white text-sm rounded hover:bg-red-700 font-semibold"
            >
              Hide Section | ✕
            </button>
          </div>
          <h2 className="text-4xl font-bold text-center text-white mb-2">
            My <span className="text-cyan-400">Services</span>
          </h2>
          <p className="text-center text-cyan-300 text-sm mb-10">
            We provide the best quality work
          </p>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                icon: "bx-code-block",
                title: "Web Development",
                desc: "I create responsive, user-friendly websites with strong back-end systems. My solutions enhance your online presence and engage customers.",
              },
              {
                icon: "bx-desktop",
                title: "Web Design",
                desc: "I offer visually stunning, user-friendly website designs tailored to meet your unique needs and enhance your online presence.",
              },
            ].map((s) => (
              <div
                key={s.title}
                className="border border-cyan-700 rounded-xl p-8 text-center hover:border-cyan-400 hover:shadow-[0_0_15px_#12f7ff] transition-all duration-300 bg-[rgba(42,50,86,0.3)]"
              >
                <i className={`bx ${s.icon} text-5xl text-cyan-400 mb-4`} />
                <h2 className="text-xl font-bold text-white mb-3">{s.title}</h2>
                <p className="text-gray-400 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="flex gap-4 justify-center mt-8">
            <a
              href="#portfolio"
              className="px-6 py-2 border-2 border-cyan-400 text-cyan-300 rounded hover:bg-cyan-400 hover:text-black transition-all font-semibold"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-6 py-2 border-2 border-cyan-400 text-cyan-300 rounded hover:bg-cyan-400 hover:text-black transition-all font-semibold"
            >
              Contact Me!
            </a>
          </div>
        </section>
      )}
    </>
  );
}

function PortfolioSection() {
  const [active, setActive] = useState("all");
  const filtered =
    active === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.cats.includes(active));
  return (
    <section id="portfolio" className="py-20 px-6 md:px-[7%] bg-[#081b29]">
      <div className="text-center mb-10">
        <span className="text-cyan-400 text-sm tracking-widest uppercase">
          What I did — You can visit here
        </span>
        <h2 className="text-4xl font-bold text-white mt-1">
          My <span className="text-cyan-400">Project</span>
        </h2>
      </div>

      {/* Filter buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {FILTER_CATS.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`px-5 py-2 rounded-full border-2 text-sm font-semibold capitalize transition-all duration-300 ${active === c ? "bg-cyan-400 text-black border-cyan-400" : "border-cyan-600 text-cyan-300 hover:border-cyan-400 hover:text-white"}`}
          >
            {c === "all"
              ? "All"
              : c === "webapp"
                ? "Web App"
                : c.charAt(0).toUpperCase() + c.slice(1)}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="group relative rounded-xl overflow-hidden border border-[#2a3256] hover:border-cyan-400 hover:shadow-[0_0_20px_#12f7ff40] transition-all duration-300 bg-[rgba(42,50,86,0.3)]"
          >
            <div className="overflow-hidden h-48">
              <img
                src={p.img}
                alt={p.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  e.target.src = "img/qa project coming soon.png";
                }}
              />
            </div>
            <div className="p-5">
              <h3 className="text-white font-bold text-lg mb-1">{p.title}</h3>
              <p className="text-gray-400 text-sm mb-3">{p.desc}</p>
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-cyan-400 hover:text-cyan-200 text-sm font-semibold transition-colors"
              >
                <i className="bx bx-link-external text-lg" /> View Project
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section id="skills" className="py-20 px-6 md:px-[7%] bg-[#0d1f30]">
      <div className="text-center mb-12">
        <span className="text-cyan-400 text-sm tracking-widest uppercase">
          Technical and Professional
        </span>
        <h2 className="text-4xl font-bold text-white mt-1">
          My <span className="text-cyan-400">Skills</span>
        </h2>
      </div>
      <div className="grid md:grid-cols-2 gap-12">
        {/* Technical */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            Technical Skills
          </h3>
          <div className="flex flex-col gap-5">
            {TECH_SKILLS.map((s, i) => (
              <div key={i}>
                <div className="flex justify-between mb-1">
                  <span
                    className="text-sm font-semibold"
                    style={{ color: s.color }}
                  >
                    <i className="bx bxs-shield-alt-2 text-red-500 mr-1" />
                    {s.label}
                  </span>
                  <span className="text-cyan-400 text-xs">🏃🏻‍➡️</span>
                </div>
                <div className="w-full bg-[#2a3256] rounded-full h-3">
                  <div
                    className="h-3 rounded-full transition-all duration-1000"
                    style={{
                      width: s.width,
                      background: `linear-gradient(to right, ${s.color}, #12f7ff)`,
                      boxShadow: `0 0 8px ${s.color}`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Professional */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            Professional Skills
          </h3>
          <div className="grid grid-cols-2 gap-6 justify-items-center">
            {PRO_SKILLS.map((s, i) => (
              <CircleSkill key={i} label={s.label} percent={s.percent} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        access_key: "f878c7da-2f33-4b31-a836-1ec8ab5b3224",
        ...form,
      }),
    });
    if (res.ok) setSubmitted(true);
    setLoading(false);
  };

  return (
    <section id="contact" className="py-20 px-6 md:px-[7%] bg-[#081b29]">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-white">
          Let's <span className="text-cyan-400">Build Something Together</span>
        </h2>
      </div>
      <div className="grid md:grid-cols-2 gap-12">
        {/* Contact info */}
        <div>
          <h4 className="text-xl font-bold text-cyan-300 mb-4">
            Let's Connect 👉🏻
          </h4>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Let's collaborate and exchange our expertise and ideas to create
            impactful projects. Together, we can build innovative solutions,
            learn from each other's experiences, and push the boundaries of
            creativity and technology.
          </p>
          <div className="flex flex-col gap-3 mb-6">
            {[
              {
                icon: "bxs-phone",
                text: "+977-9822483959",
                href: "tel:+9779822483959",
              },
              {
                icon: "bxs-send",
                text: "akash.tech424@gmail.com",
                href: "mailto:codeak424@gmail.com",
              },
              {
                icon: "bx-current-location",
                text: "Lalitpur, Nepal (Lumbini Province)",
                href: "https://maps.app.goo.gl/kgsGTsXfv4XQDekR7",
              },
              {
                icon: "bx-location-plus",
                text: "Barbardiya Municipality, Bardiya",
                href: "https://maps.app.goo.gl/PUGgFVcnX3PsUAw76",
              },
            ].map((c) => (
              <a
                key={c.text}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-300 hover:text-cyan-400 text-sm transition-colors"
              >
                <i className={`bx ${c.icon} text-cyan-400 text-xl`} />
                {c.text}
              </a>
            ))}
          </div>
          <div className="flex gap-4 mb-6">
            {[
              { href: "https://github.com/akashtharu02", icon: "bxl-github" },
              {
                href: "https://www.linkedin.com/in/akashchy/",
                icon: "bxl-linkedin",
              },
              {
                href: "https://www.facebook.com/akashtharu270",
                icon: "bxl-facebook-circle",
              },
              {
                href: "https://www.instagram.com/only_akash424/",
                icon: "bxl-instagram",
              },
              { href: "https://x.com/akashtharu270", icon: "bxl-twitter" },
              {
                href: "https://www.youtube.com/channel/UCxk5dueE-WyPx5-tDHwYYoQ/",
                icon: "bxl-youtube",
              },
            ].map((s) => (
              <a
                key={s.icon}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border-2 border-cyan-500 flex items-center justify-center text-cyan-300 hover:bg-cyan-400 hover:text-black transition-all text-lg"
              >
                <i className={`bx ${s.icon}`} />
              </a>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="#education"
              className="px-4 py-2 border-2 border-cyan-500 text-cyan-300 text-sm rounded hover:bg-cyan-400 hover:text-black transition-all font-semibold"
            >
              My Education
            </a>
            <a
              href="#portfolio"
              className="px-4 py-2 border-2 border-cyan-500 text-cyan-300 text-sm rounded hover:bg-cyan-400 hover:text-black transition-all font-semibold"
            >
              My Project
            </a>
          </div>
        </div>

        {/* Form */}
        <div className="bg-[rgba(42,50,86,0.3)] border border-[#2a3256] rounded-xl p-8">
          <h4 className="text-xl font-bold text-white mb-6">
            Let's build something together
          </h4>
          {submitted ? (
            <div className="text-center py-10">
              <div className="text-5xl text-cyan-400 mb-4">✓</div>
              <p className="text-white font-bold text-xl">Message Sent!</p>
              <p className="text-gray-400 text-sm mt-2">
                Thank you for reaching out. I'll get back to you soon.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {[
                {
                  id: "name",
                  label: "Full Name",
                  type: "text",
                  placeholder: "Enter Your Full-Name Here",
                },
                {
                  id: "email",
                  label: "Email Address",
                  type: "email",
                  placeholder: "Enter Your Valid Email Address",
                },
                {
                  id: "subject",
                  label: "Subject",
                  type: "text",
                  placeholder: "Enter the Subject",
                },
              ].map((f) => (
                <div key={f.id} className="flex flex-col gap-1">
                  <label className="text-gray-300 text-sm font-semibold">
                    {f.label}:
                  </label>
                  <input
                    type={f.type}
                    required
                    placeholder={f.placeholder}
                    value={form[f.id]}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, [f.id]: e.target.value }))
                    }
                    className="bg-[#0d1f30] border border-[#2a3256] rounded px-4 py-2 text-white text-sm focus:outline-none focus:border-cyan-400 placeholder-gray-600 transition-colors"
                  />
                </div>
              ))}
              <div className="flex flex-col gap-1">
                <label className="text-gray-300 text-sm font-semibold">
                  Message:
                </label>
                <textarea
                  rows={5}
                  placeholder="Write Your message Here"
                  value={form.message}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, message: e.target.value }))
                  }
                  className="bg-[#0d1f30] border border-[#2a3256] rounded px-4 py-2 text-white text-sm focus:outline-none focus:border-cyan-400 placeholder-gray-600 transition-colors resize-none"
                />
              </div>
              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-2 bg-cyan-500 text-black font-bold rounded hover:bg-cyan-400 transition-all disabled:opacity-60"
                >
                  {loading ? "Sending..." : "Submit"}
                </button>
                <button
                  type="reset"
                  onClick={() =>
                    setForm({ name: "", email: "", subject: "", message: "" })
                  }
                  className="flex-1 py-2 border-2 border-gray-500 text-gray-300 font-bold rounded hover:border-cyan-400 hover:text-cyan-300 transition-all"
                >
                  Reset
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div
      className="min-h-screen bg-[#081b29] text-white"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      {/* Boxicons CDN */}
      <link
        rel="stylesheet"
        href="https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css"
      />
      {/* Google Fonts */}
      <link
        href="https://fonts.googleapis.com/css2?family=Clicker+Script&family=Poppins:wght@400;600;700&display=swap"
        rel="stylesheet"
      />

      {/* Custom keyframes via style tag */}
      <style>{`
        @keyframes marquee { from { transform: translateX(100%); } to { transform: translateX(-100%); } }
        @keyframes morph {
          0%,100% { border-radius: 40% 60% 70% 30% / 40% 40% 60% 50%; }
          30% { border-radius: 70% 30% 50% 50% / 30% 30% 70% 70%; }
          60% { border-radius: 100% 60% 60% 100% / 100% 100% 60% 60%; }
          80% { border-radius: 69% 31% 66% 34% / 21% 30% 70% 79%; }
        }
        @keyframes slideBottom { from { opacity:0; transform: translateY(-40px); } to { opacity:1; transform: translateY(0); } }
        @keyframes slideRight { from { opacity:0; transform: translateX(-60px); } to { opacity:1; transform: translateX(0); } }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #081b29; }
        ::-webkit-scrollbar-thumb { background: #12f7ff55; border-radius: 3px; }
      `}</style>

      <NavBar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      <HomeSection />
      <AboutSection />
      <PortfolioSection />
      <SkillsSection />
      <ContactSection />

      <footer className="bg-[#0d1f30] border-t border-[#2a3256] py-5 text-center text-gray-400 text-sm font-bold tracking-wider">
        &copy; 2024 Akash Tharu || All Right Reserved.
      </footer>
    </div>
  );
}
