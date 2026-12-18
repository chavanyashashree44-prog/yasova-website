
import Image from "next/image";
import Navbar from "./components/Navbar";
import ContactForm from "./components/ContactForm";



const services = [
  {
    number: "01",
    title: "Website Development",
    description:
      "Modern, responsive and high-performance websites that strengthen your brand and help your business grow online.",
    tags: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
    ],
    symbol: "↗",
  },
  {
    number: "02",
    title: "Mobile App Development",
    description:
      "User-friendly mobile applications that connect your business with customers through seamless digital experiences.",
    tags: [
      "Flutter",
      "Dart",
      "React Native",
      "Firebase",
    ],
    symbol: "▣",
  },
  {
    number: "03",
    title: "UI/UX Design",
    description:
      "Clean, intuitive and engaging user interfaces designed to make digital products easy and enjoyable to use.",
    tags: [
      "Figma",
      "Wireframing",
      "Prototyping",
      "Responsive Design",
    ],
    symbol: "✧",
  },
  {
    number: "04",
    title: "AI & Automation",
    description:
      "Intelligent AI-powered solutions and workflow automation that help businesses simplify tasks and work smarter.",
    tags: [
      "Python",
      "Generative AI",
      "LLM Integration",
      "ChatGPT",
      "Claude AI",
      "Workflow Automation",
    ],
    symbol: "✳",
  },
  {
    number: "05",
    title: "Custom Software Solutions",
    description:
      "Tailored web platforms and software applications designed around your unique business requirements.",
    tags: [
      "Python",
      "Java",
      "Node.js",
      "FastAPI",
      "Database Integration",
    ],
    symbol: "⌘",
  },
  {
    number: "06",
    title: "Portfolio & Personal Websites",
    description:
      "Professional personal websites and portfolios that showcase your skills, work and personal brand.",
    tags: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Next.js",
    ],
    symbol: "◇",
  },
];


const projects = [
  {
    category: "AGRICULTURE / WEB APPLICATION",
    name: "AgroRover",
    description:
      "A modern agriculture-focused platform developed to provide smart digital solutions for farming and agricultural management through a responsive and user-friendly interface.",
    number: "01",
    technologies: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "JavaScript",
      "Axios",
      "React Query",
      "Chart.js",
      "Leaflet",
      "Socket.IO",
    ],
    liveDemo: "https://www.agrorover.com/",
  },
  
{
  category: "BIG DATA / MACHINE LEARNING",
  name: "Customer Churn Prediction",
  description:
    "A machine learning application that analyzes telecom customer data and predicts customer churn, helping businesses identify customers who may leave.",
  number: "02",
  technologies: [
    "Python",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "Streamlit",
    "Machine Learning",
  ],
  liveDemo:
    "https://bigdata-customer-churn-prediction-yankmrmlr9jbcb5kfocke4.streamlit.app/",
},

  {
  category: "BLOCKCHAIN / WEB APPLICATION",
  name: "CampusChain",
  description:
    "A blockchain-based student attendance management system that uses QR-based verification and secure blockchain-backed records for transparent and reliable attendance tracking.",
  number: "03",
  technologies: [
    "Blockchain",
    "Solidity",
    "Hardhat",
    "Ethers.js",
  ],
  liveDemo:
    "https://campus-chain-blockchain-student-att-phi.vercel.app/",
},
];


const processSteps: [string, string, string][] = [
  [
    "01",
    "Discover",
    "We understand your goals, ideas and business requirements.",
  ],
  [
    "02",
    "Design",
    "We create a thoughtful strategy and intuitive experience.",
  ],
  [
    "03",
    "Develop",
    "We turn your vision into a reliable digital product.",
  ],
  [
    "04",
    "Deliver",
    "We launch, refine and support your digital solution.",
  ],
];


export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#08070D] text-[#F5F2FA] selection:bg-violet-500/40">
      <Navbar />

      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-[680px] items-center overflow-hidden"
      >
        <div className="pointer-events-none absolute -left-40 top-10 h-[500px] w-[500px] rounded-full bg-violet-700/15 blur-[140px]" />
        <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-indigo-600/10 blur-[140px]" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 px-6 py-28 lg:grid-cols-[1.15fr_0.85fr] lg:px-10">
          <div>
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-violet-300/20 bg-violet-300/[0.06] px-4 py-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-violet-300" />
              <span className="text-[10px] font-medium tracking-[0.22em] text-violet-200">
                INDEPENDENT DIGITAL TECHNOLOGY STUDIO
              </span>
            </div>

            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
              Ideas into
              <span className="block bg-gradient-to-r from-violet-200 via-purple-400 to-indigo-300 bg-clip-text text-transparent">
                Digital Reality.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-zinc-400 sm:text-lg">
              We design, develop and deliver modern digital experiences.
              From powerful websites to intelligent AI solutions, we help
              businesses turn ambitious ideas into reality.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-violet-900/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-violet-500/40 active:scale-95 active:shadow-violet-500/40"
              >
                Start a Project <span className="ml-2">↗</span>
              </a>

              <a
                href="#services"
                className="rounded-full border border-white/15 px-7 py-4 text-sm font-medium text-zinc-200 transition hover:border-violet-300/50 hover:bg-white/5"
              >
                Explore Services <span className="ml-2">↓</span>
              </a>
            </div>

          </div>

          {/* MAIN YASOVA BRAND CARD */}
          <div className="relative mx-auto flex w-full max-w-md items-center justify-center">
            <div className="absolute h-80 w-80 rounded-full bg-violet-600/20 blur-[110px]" />

            <div className="relative flex w-full flex-col items-center rounded-[50%] border border-violet-300/20 bg-gradient-to-br from-white/[0.07] via-[#171322]/90 to-white/[0.02] px-10 py-16 sm:px-16 sm:py-20 shadow-2xl shadow-violet-950/30 sm:px-10 sm:py-12">
    

              <div className="absolute left-8 top-8 h-3 w-3 rounded-full bg-violet-300 shadow-[0_0_25px_5px_rgba(167,139,250,0.5)]" />
              <div className="absolute right-8 top-8 h-2 w-2 rounded-full bg-indigo-300 shadow-[0_0_20px_5px_rgba(129,140,248,0.5)]" />

              <div className="relative z-10 flex w-full flex-col items-center">
                <Image
                  src="/images/yasova-logo.png"
                  alt="YASOVA - Official company logo"
                  width={700}
                  height={700}
                  priority
                  className="h-auto w-full max-w-[270px] object-contain drop-shadow-[0_0_35px_rgba(139,92,246,0.25)] transition duration-500 hover:scale-105"
                />

                <div className="mt-5 h-px w-20 bg-gradient-to-r from-transparent via-violet-400/70 to-transparent" />

                <p className="mt-6 text-center text-xl font-semibold tracking-wide text-white sm:text-2xl">
                  Yashashree <span className="text-violet-300">&</span> Sofiya
                </p>

                <p className="mt-2 text-[10px] font-medium tracking-[0.3em] text-zinc-500">
                  CO-FOUNDERS
                </p>

                <p className="mt-7 text-center text-sm font-medium tracking-wide text-zinc-300">
                  Two Minds.
                  <span className="text-violet-300"> One Vision.</span>
                </p>

                <div className="mt-3 flex items-center gap-2">
                  <span className="h-px w-7 bg-violet-400/40" />
                  <span className="h-1 w-1 rounded-full bg-violet-300" />
                  <span className="h-px w-7 bg-violet-400/40" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-5 text-xs font-semibold tracking-[0.3em] text-violet-300">
              / WHO WE ARE
            </p>
            <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">
              Technology with
              <span className="block text-violet-300">a human vision.</span>
            </h2>
          </div>

          <div>
            <p className="text-base leading-8 text-zinc-400">
              YASOVA is an independent digital technology studio founded by
              two passionate minds, Yashashree and Sofiya. We believe every
              great idea deserves the right technology and a thoughtful
              digital experience.
            </p>
            <p className="mt-5 text-base leading-8 text-zinc-400">
              Our focus is on combining creativity, engineering and innovation
              to build digital solutions that make a meaningful difference.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-3">
          {[
            ["01", "Innovation First", "We approach every challenge with curiosity and fresh thinking."],
            ["02", "Quality Driven", "We focus on thoughtful design and dependable development."],
            ["03", "Client Focused", "Your goals and your users remain at the heart of our work."],
          ].map((item) => (
            <div
              key={item[0]}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-7 transition hover:-translate-y-1 hover:border-violet-300/30"
            >
              <span className="text-sm text-violet-300">{item[0]} /</span>
              <h3 className="mt-7 text-xl font-semibold">{item[1]}</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-500">{item[2]}</p>
            </div>
          ))}
        </div>
      </section>



      {/* CO-FOUNDERS */}
      <section id="co-founders" className="px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <p className="mb-3 text-sm tracking-[0.3em] text-purple-300">
              THE PEOPLE BEHIND YASOVA
            </p>
            <h2 className="text-3xl font-semibold text-white md:text-5xl">
              Meet the Co-founders
            </h2>
            <p className="mt-4 text-gray-400">
              Two Minds. One Vision.
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-2">

            {/* YASHASHREE */}
            <div className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center transition-all duration-500 ease-out hover:-translate-y-3 hover:scale-[1.02] hover:border-purple-300/40 hover:shadow-[0_15px_45px_rgba(168,85,247,0.16)]">
              <div className="relative mx-auto mb-6 h-[360px] w-[260px] overflow-hidden rounded-[50%] border border-purple-300/30 bg-white/5 shadow-[0_0_25px_rgba(168,85,247,0.12)]">
                <Image
                  src="/founders/yashashree.jpeg"
                  alt="Yashashree"
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-contain"
                />
              </div>

              <p className="mb-2 text-xs tracking-[0.25em] text-purple-300">
                CO-FOUNDER
              </p>

              <h3 className="text-2xl font-semibold text-white">
                Yashashree
              </h3>

              <div className="mt-5 flex justify-center gap-6 text-sm text-gray-300">
                <a
                  href="https://www.linkedin.com/in/yashashree-chavan-79613a28a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-purple-300"
                >
                  LinkedIn ↗
                </a>

                <a
                  href="https://yashashree-portfolio-orpin.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-purple-300"
                >
                  Portfolio ↗
                </a>
              </div>
            </div>

            {/* SOFIYA */}
            <div className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center transition-all duration-500 ease-out hover:-translate-y-3 hover:scale-[1.02] hover:border-purple-300/40 hover:shadow-[0_15px_45px_rgba(168,85,247,0.16)]">
              <div className="relative mx-auto mb-6 h-[360px] w-[260px] overflow-hidden rounded-[50%] border border-purple-300/30 bg-white/5 shadow-[0_0_25px_rgba(168,85,247,0.12)]">
                <Image
                  src="/founders/sofiya.jpeg"
                  alt="Sofiya"
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-contain"
                />
              </div>

              <p className="mb-2 text-xs tracking-[0.25em] text-purple-300">
                CO-FOUNDER
              </p>

              <h3 className="text-2xl font-semibold text-white">
                Sofiya
              </h3>

              <div className="mt-5 flex justify-center gap-6 text-sm text-gray-300">
                <a
                  href="https://www.linkedin.com/in/sofiya-mujawar-24bb152ba/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-purple-300"
                >
                  LinkedIn ↗
                </a>

                <a
                  href="https://sofiya234.github.io/portfolio-website/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-purple-300"
                >
                  Portfolio ↗
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="border-y border-white/[0.07] bg-[#0D0B14] py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-5 text-xs font-semibold tracking-[0.3em] text-violet-300">
                / WHAT WE DO
              </p>
              <h2 className="text-4xl font-semibold sm:text-5xl">
                Solutions built for
                <span className="block text-violet-300">what comes next.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-zinc-500">
              We bring ideas to life through technology, combining creative
              thinking with practical engineering.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="group rounded-2xl border border-white/[0.08] bg-gradient-to-br from-white/[0.045] to-transparent p-8 transition-all duration-300 hover:-translate-y-1 hover:border-violet-300/30 hover:bg-violet-400/[0.04] hover:shadow-[0_0_30px_rgba(167,139,250,0.15)] active:border-violet-300/40 active:bg-violet-400/[0.08] active:shadow-[0_0_30px_rgba(167,139,250,0.2)]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs tracking-widest text-violet-300">
                    {service.number} / SERVICE
                  </span>
                  <span className="text-3xl text-violet-300 transition group-hover:scale-110">
                    {service.symbol}
                  </span>
                </div>
                <h3 className="mt-9 text-2xl font-semibold">{service.title}</h3>
                <p className="mt-4 min-h-[72px] text-sm leading-7 text-zinc-400">
                  {service.description}
                </p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>


{/* PRICING */}
<section
  id="pricing"
  className="border-y border-white/[0.07] bg-[#0D0B14] py-28"
>
  <div className="mx-auto max-w-7xl px-6 lg:px-10">

    {/* SECTION HEADING */}
    <div className="mb-16 text-center">
      <p className="mb-5 text-xs font-semibold tracking-[0.3em] text-violet-300">
        / SIMPLE & TRANSPARENT PRICING
      </p>

      <h2 className="text-4xl font-semibold sm:text-5xl">
        Choose the right plan
        <span className="block text-violet-300">
          for your vision.
        </span>
      </h2>

      <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-zinc-400">
        Flexible website development packages designed to help
        individuals, startups and businesses grow digitally.
      </p>
    </div>

    {/* PRICING CARDS */}
    <div className="grid items-stretch gap-7 lg:grid-cols-3">

      {/* STARTER */}
      <article className="group flex flex-col rounded-3xl border border-white/10 bg-white/[0.025] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-violet-300/40 hover:shadow-[0_0_35px_rgba(167,139,250,0.16)] active:border-violet-300/40 active:bg-violet-400/[0.08] active:shadow-[0_0_35px_rgba(167,139,250,0.2)] [@media(hover:none)]:border-violet-300/40 [@media(hover:none)]:bg-violet-400/[0.04] [@media(hover:none)]:shadow-[0_0_35px_rgba(167,139,250,0.16)] sm:p-8">
        <p className="text-xs font-semibold tracking-[0.2em] text-violet-300">
          01 / STARTER
        </p>

        <h3 className="mt-5 text-2xl font-semibold">
          Landing Page
        </h3>

        <p className="mt-2 min-h-12 text-sm leading-6 text-zinc-400">
          Best for individuals and small businesses
        </p>

        <div className="mt-7">
          <span className="text-4xl font-bold">₹4,999</span>
        </div>

        <div className="my-7 border-t border-white/10" />

        <p className="mb-5 text-sm font-semibold">
          What's included
        </p>

        <ul className="flex-1 space-y-4 text-sm text-zinc-400">
          {[
            "Single-page website",
            "Responsive mobile design",
            "Basic UI/UX design",
            "Contact form",
            "Social media links",
            "Basic SEO setup",
            "1 revision round",
          ].map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <span className="text-violet-300">✓</span>
              {feature}
            </li>
          ))}
        </ul>

        <p className="mt-8 border-t border-white/10 pt-5 text-xs text-zinc-400">
          Estimated delivery: <span className="font-semibold text-violet-300">5–7 days</span>
        </p>

        <a
          href="#contact"
          className="mt-6 inline-flex justify-center rounded-full border border-violet-300/40 px-6 py-3.5 text-sm font-semibold text-violet-200 transition-all duration-300 hover:bg-violet-400/10 hover:shadow-[0_0_20px_rgba(167,139,250,0.2)] active:scale-95 active:bg-violet-400/20"
        >
          Get Started ↗
        </a>
      </article>

      {/* PROFESSIONAL */}
      <article className="group relative flex flex-col rounded-3xl border border-violet-400/50 bg-gradient-to-b from-violet-500/[0.13] to-indigo-500/[0.04] p-7 shadow-2xl shadow-violet-950/20 transition-all duration-300 hover:-translate-y-2 hover:border-violet-300/60 hover:shadow-[0_0_40px_rgba(167,139,250,0.2)] active:border-violet-300/60 active:shadow-[0_0_40px_rgba(167,139,250,0.25)] [@media(hover:none)]:border-violet-300/60 [@media(hover:none)]:shadow-[0_0_40px_rgba(167,139,250,0.2)] sm:p-8">

        <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 px-5 py-2 text-[10px] font-bold tracking-widest text-white shadow-lg">
          POPULAR
        </div>

        <p className="mt-3 text-xs font-semibold tracking-[0.2em] text-violet-300">
          02 / PROFESSIONAL
        </p>

        <h3 className="mt-5 text-2xl font-semibold">
          Business Website
        </h3>

        <p className="mt-2 min-h-12 text-sm leading-6 text-zinc-400">
          Best for growing businesses and startups
        </p>

        <div className="mt-7">
          <span className="text-4xl font-bold">₹9,999</span>
        </div>

        <div className="my-7 border-t border-violet-300/20" />

        <p className="mb-5 text-sm font-semibold">
          What's included
        </p>

        <ul className="flex-1 space-y-4 text-sm text-zinc-400">
          {[
            "Up to 5 website pages",
            "Custom UI/UX design",
            "Fully responsive website",
            "Contact and enquiry forms",
            "WhatsApp integration",
            "Basic SEO optimisation",
            "Animations and interactions",
            "2 revision rounds",
          ].map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <span className="text-violet-300">✓</span>
              {feature}
            </li>
          ))}
        </ul>

        <p className="mt-8 border-t border-violet-300/20 pt-5 text-xs text-zinc-400">
          Estimated delivery: <span className="font-semibold text-violet-300">7–12 days</span>
        </p>

        <a
          href="#contact"
          className="mt-6 inline-flex justify-center rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-900/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-violet-500/40 active:scale-95 active:shadow-violet-500/50"
        >
          Get Started ↗
        </a>
      </article>


      {/* PREMIUM */}
      <article className="group flex flex-col rounded-3xl border border-white/10 bg-white/[0.025] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-violet-300/40 hover:shadow-[0_0_35px_rgba(167,139,250,0.16)] active:border-violet-300/40 active:bg-violet-400/[0.08] active:shadow-[0_0_35px_rgba(167,139,250,0.2)] [@media(hover:none)]:border-violet-300/40 [@media(hover:none)]:bg-violet-400/[0.04] [@media(hover:none)]:shadow-[0_0_35px_rgba(167,139,250,0.16)] sm:p-8">

        <p className="text-xs font-semibold tracking-[0.2em] text-violet-300">
          03 / PREMIUM
        </p>

        <h3 className="mt-5 text-2xl font-semibold">
          Custom Web Application
        </h3>

        <p className="mt-2 min-h-12 text-sm leading-6 text-zinc-400">
          Best for established businesses and advanced projects
        </p>

        <div className="mt-7">
          <span className="text-4xl font-bold">₹19,999+</span>
        </div>

        <div className="my-7 border-t border-white/10" />

        <p className="mb-5 text-sm font-semibold">
          What's included
        </p>

        <ul className="flex-1 space-y-4 text-sm text-zinc-400">
          {[
            "Up to 10 pages (scope-based)",
            "Advanced UI/UX design",
            "Dynamic website functionality",
            "Database integration",
            "Admin dashboard (if required)",
            "Authentication (if required)",
            "API integration",
            "SEO and performance optimisation",
            "3 revision rounds",
          ].map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <span className="text-violet-300">✓</span>
              {feature}
            </li>
          ))}
        </ul>

        <p className="mt-8 border-t border-white/10 pt-5 text-xs text-zinc-400">
          Estimated delivery: <span className="font-semibold text-violet-300">15–25 days</span>
        </p>

        <a
          href="#contact"
          className="mt-6 inline-flex justify-center rounded-full border border-violet-300/40 px-6 py-3.5 text-sm font-semibold text-violet-200 transition-all duration-300 hover:bg-violet-400/10 hover:shadow-[0_0_20px_rgba(167,139,250,0.2)] active:scale-95 active:bg-violet-400/20"
        >
          Get Started ↗
        </a>
      </article>

    </div>

    {/* PRICING NOTE */}
    <p className="mx-auto mt-10 max-w-3xl text-center text-xs leading-6 text-zinc-500">
      All prices are starting estimates. Final pricing depends on
      project requirements and scope. Domain, hosting and paid
      third-party services may be charged separately.
    </p>

  </div>
</section>



      
      
      {/* WORK */}
      <section id="work" className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-xs font-semibold tracking-[0.3em] text-violet-300">
              / SELECTED WORK
            </p>
            <h2 className="text-4xl font-semibold sm:text-5xl">
              Ideas deserve
              <span className="block text-violet-300">great execution.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-zinc-500">
            A glimpse of the digital experiences and solutions we create.
            Explore our selected projects and their live demonstrations.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.number}
              className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#100E18] transition duration-300 hover:-translate-y-2 hover:border-violet-300/40"
            >
              
{/* PROJECT IMAGE */}
<div className="relative aspect-[5/4] overflow-hidden bg-white">
  {project.number === "01" ? (
    <Image
      src="/images/agrorover-homepage.png"
      alt="AgroRover Website Homepage"
      fill
      sizes="(max-width: 768px) 100vw, 50vw"
      className="object-contain transition duration-500 group-hover:scale-[1.02]"
    />
  ) : project.number === "02" ? (
    <Image
      src="/images/customer-churn-dashboard.png"
      alt="Customer Churn Prediction Dashboard"
      fill
      sizes="(max-width: 768px) 100vw, 50vw"
      className="object-contain p-2 transition duration-500 group-hover:scale-[1.02]"
    />
  ) : project.number === "03" ? (
    <Image
      src="/images/campuschain-homepage.png"
      alt="CampusChain Attendance Management Homepage"
      fill
      sizes="(max-width: 768px) 100vw, 50vw"
      className="object-contain transition duration-500 group-hover:scale-[1.02]"
    />
  ) : (
    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-violet-950 via-[#19132A] to-[#0D1428]">
      <span className="text-7xl font-light text-violet-200/60">
        ⌘
      </span>
    </div>
  )}
</div>

              {/* PROJECT DETAILS */}
              <div className="flex flex-1 flex-col p-6">
                <p className="text-[10px] font-semibold tracking-[0.2em] text-violet-300">
                  {project.category}
                </p>

                <h3 className="mt-3 text-xl font-semibold">
                  {project.name}
                </h3>

                <p className="mt-3 text-sm leading-6 text-zinc-400">
                  {project.description}
                </p>

                {"technologies" in project && (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-violet-300/15 bg-violet-300/[0.06] px-3 py-2 text-xs text-violet-200"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                )}

                {"liveDemo" in project && (
                  <div className="mt-auto pt-8">
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 px-4 py-3 text-center text-sm font-semibold text-white transition hover:-translate-y-1"
                    >
                      Live Demo ↗
                    </a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>



      {/* PROCESS */}
      <section id="process" className="border-y border-white/[0.07] bg-[#0D0B14] py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="text-center">
            <p className="mb-5 text-xs font-semibold tracking-[0.3em] text-violet-300">
              / HOW WE WORK
            </p>
            <h2 className="text-4xl font-semibold sm:text-5xl">
              From first idea
              <span className="text-violet-300"> to final launch.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-zinc-500">
              A clear, collaborative process that keeps your project focused
              from the first conversation to delivery.
            </p>
          </div>

          <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((item) => (
              <div key={item[0]} className="relative border-t border-violet-300/30 pt-7">
                <span className="text-sm font-semibold text-violet-300">{item[0]}</span>
                <h3 className="mt-6 text-2xl font-semibold">{item[1]}</h3>
                <p className="mt-4 text-sm leading-7 text-zinc-500">{item[2]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

     
      
      {/* CONTACT */}
      <section
        id="contact"
        className="relative overflow-hidden border-t border-white/[0.07] bg-[#0D0B14] py-28"
      >
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/15 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:items-start lg:px-10">

          {/* LEFT CONTENT */}
          <div>
            <p className="mb-6 text-xs font-semibold tracking-[0.3em] text-violet-300">
              / LET'S CREATE SOMETHING
            </p>

            <h2 className="text-5xl font-semibold leading-tight sm:text-6xl">
              Have an idea?
              <span className="block bg-gradient-to-r from-violet-200 to-indigo-400 bg-clip-text text-transparent">
                Let's build it.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-zinc-400">
              Every great project starts with a conversation. Tell us what
              you're imagining, and let's explore what's possible together.
            </p>

            <div className="mt-10 space-y-5">
              <div>
                <p className="font-semibold text-white">01 / Share your idea</p>
                <p className="mt-1 text-sm text-zinc-500">
                  Tell us what you want to build.
                </p>
              </div>

              <div>
                <p className="font-semibold text-white">02 / Let's connect</p>
                <p className="mt-1 text-sm text-zinc-500">
                  We'll discuss your requirements.
                </p>
              </div>

              <div>
                <p className="font-semibold text-white">03 / Build together</p>
                <p className="mt-1 text-sm text-zinc-500">
                  Let's turn your idea into reality.
                </p>
              </div>
            </div>
          </div>

          {/* CONTACT FORM CARD */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-6 shadow-2xl shadow-violet-950/20 sm:p-9">
            <h3 className="text-2xl font-semibold text-white">
              Tell us about your project
            </h3>

            <p className="mt-2 text-sm leading-6 text-zinc-500">
              Share a few details so we can understand your requirements.
            </p>

            <ContactForm />
          </div>

        </div>
      </section>


      
{/* FOOTER */}
<footer className="border-t border-white/[0.08] bg-[#06050A]">
  <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-6 py-10 md:flex-row md:items-center lg:px-10">
    <div>
      <a href="#home" className="text-2xl font-bold tracking-[0.2em]">
        YASOVA<span className="text-violet-400">.</span>
      </a>
      <p className="mt-2 text-xs text-zinc-500">
        Two Minds. One Vision.
      </p>
    </div>

    <div className="flex flex-wrap gap-6 text-xs text-zinc-500">
      <a href="#about" className="transition hover:text-violet-300">About</a>
      <a href="#services" className="transition hover:text-violet-300">Services</a>
      <a href="#work" className="transition hover:text-violet-300">Work</a>
      <a href="#contact" className="transition hover:text-violet-300">Contact</a>
    </div>

    <div className="flex items-center gap-5">
      <a
        href="https://www.instagram.com/yasova.ventures/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow YASOVA on Instagram"
        className="text-zinc-500 transition hover:text-violet-300"
      >
        Instagram ↗
      </a>

      <p className="text-xs text-zinc-600">
        © {new Date().getFullYear()} YASOVA. All rights reserved.
      </p>
    </div>
  </div>

</footer>

{/* FLOATING INSTAGRAM BUTTON */}
<a
  href="https://www.instagram.com/yasova.ventures/"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Visit YASOVA on Instagram"
  className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white shadow-xl shadow-purple-500/30 transition duration-300 hover:-translate-y-1 hover:scale-110"
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="27"
    height="27"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
  </svg>
</a>

</main>
);
}
