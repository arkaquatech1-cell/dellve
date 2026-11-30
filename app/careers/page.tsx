
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Careers at DELLVE | Build Your Future With Us",
  description:
    "Explore career opportunities at DELLVE in software development, industrial automation, aquaculture automation, business consulting and digital growth.",
  keywords: [
    "DELLVE Careers",
    "Jobs in Hyderabad",
    "Industrial Automation Jobs",
    "Aquaculture Automation Careers",
    "Software Developer Jobs",
    "Technology Careers",
  ],
};

const opportunities = [
  {
    number: "01",
    title: "Software Development",
    category: "Technology",
    description:
      "Build modern digital platforms, scalable applications and innovative software solutions.",
    skills: ["React.js", "Next.js", "Node.js", "TypeScript"],
    icon: "⌘",
  },
  {
    number: "02",
    title: "Industrial Automation",
    category: "Engineering",
    description:
      "Work on smart industrial systems, production automation, equipment monitoring and process optimization.",
    skills: ["PLC", "SCADA", "IoT", "Industrial Systems"],
    icon: "⚙",
  },
  {
    number: "03",
    title: "Aquaculture Automation",
    category: "Smart Agriculture",
    description:
      "Develop smart aquaculture solutions involving water-quality monitoring, automated feeding and farm management.",
    skills: ["IoT", "Sensors", "Automation", "Monitoring"],
    icon: "◉",
  },
  {
    number: "04",
    title: "Business Consulting",
    category: "Consulting",
    description:
      "Help businesses identify opportunities, improve operations and implement effective growth strategies.",
    skills: ["Business Strategy", "Research", "Analysis"],
    icon: "↗",
  },
  {
    number: "05",
    title: "Digital Marketing & SEO",
    category: "Digital Growth",
    description:
      "Build digital visibility through SEO, content strategy, search marketing and lead generation.",
    skills: ["SEO", "AEO", "GEO", "Digital Marketing"],
    icon: "◎",
  },
  {
    number: "06",
    title: "Product Development",
    category: "Innovation",
    description:
      "Contribute to new product ideas, digital platforms and technology-driven business solutions.",
    skills: ["Product Strategy", "UI/UX", "Development"],
    icon: "✦",
  },
];

const benefits = [
  {
    title: "Innovation-Driven Work",
    description:
      "Explore modern technologies and solve real-world business challenges.",
    icon: "✦",
  },
  {
    title: "Learning & Development",
    description:
      "Improve your professional skills through practical project experience.",
    icon: "↗",
  },
  {
    title: "Collaborative Culture",
    description:
      "Work with people across business, technology and engineering.",
    icon: "◎",
  },
  {
    title: "Career Growth",
    description:
      "Build your capabilities and contribute to meaningful projects.",
    icon: "⌁",
  },
];

export default function CareersPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#101828]">

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#071B32] px-5 pb-24 pt-28 text-white sm:px-8 sm:pt-36 lg:px-12 lg:pb-32">
        <div className="absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-blue-500/20 blur-[100px]" />
        <div className="absolute -bottom-32 -left-20 -z-10 h-80 w-80 rounded-full bg-cyan-400/10 blur-[100px]" />

        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              Careers at DELLVE
            </span>

            <h1 className="mt-8 text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-7xl">
              Build Your Future.
              <span className="mt-2 block text-[#4D91FF]">
                Create Impact.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              At DELLVE, we believe great people build extraordinary
              things. Join us in shaping the future of business,
              technology, industrial automation and aquaculture
              innovation.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="#opportunities"
                className="rounded-xl bg-[#1769FF] px-7 py-4 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-blue-600"
              >
                Explore Opportunities ↗
              </Link>

              <Link
                href="/contact"
                className="rounded-xl border border-white/20 px-7 py-4 text-sm font-bold text-white transition hover:border-blue-400 hover:bg-white/5"
              >
                Contact Our Team
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 shadow-2xl backdrop-blur-xl sm:p-9">
              <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <div>
                  <p className="text-sm font-semibold text-slate-300">
                    Your Next Chapter
                  </p>
                  <h2 className="mt-2 text-2xl font-extrabold">
                    Starts Here.
                  </h2>
                </div>
                <span className="text-4xl text-blue-400">✦</span>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-4">
                {[
                  ["Technology", "01"],
                  ["Automation", "02"],
                  ["Innovation", "03"],
                  ["Growth", "04"],
                ].map(([title, number]) => (
                  <div
                    key={number}
                    className="rounded-2xl border border-white/10 bg-white/[0.05] p-5"
                  >
                    <p className="text-xs font-bold text-blue-300">
                      {number}
                    </p>
                    <p className="mt-5 text-base font-bold">{title}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl bg-[#1769FF]/15 p-5">
                <p className="text-sm font-bold text-blue-300">
                  DELLVE
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  Business Strategy. Technology. Innovation.
                  Opportunities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#1769FF]">
            Grow With DELLVE
          </p>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            More Than a Job.
            <span className="text-[#1769FF]"> A Journey of Innovation.</span>
          </h2>

          <p className="mt-6 text-base leading-8 text-[#667085]">
            We bring together talented people from different backgrounds
            to create meaningful business and technology solutions.
            Whether you are a developer, engineer, strategist or
            marketing professional, there is room to explore and grow.
          </p>
        </div>
      </section>

      {/* CAREER OPPORTUNITIES */}
      <section
        id="opportunities"
        className="bg-[#F7F9FC] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#1769FF]">
                Explore Career Paths
              </p>

              <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                Where Your Skills
                <span className="text-[#1769FF]"> Make an Impact.</span>
              </h2>
            </div>

            <p className="max-w-md leading-7 text-[#667085]">
              Explore our business domains and discover where your
              knowledge and experience can contribute.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {opportunities.map((job) => (
              <article
                key={job.number}
                className="group rounded-3xl border border-gray-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl text-[#1769FF] transition group-hover:bg-[#1769FF] group-hover:text-white">
                    {job.icon}
                  </div>

                  <span className="text-sm font-extrabold text-gray-300">
                    {job.number}
                  </span>
                </div>

                <p className="mt-7 text-xs font-bold uppercase tracking-wider text-[#1769FF]">
                  {job.category}
                </p>

                <h3 className="mt-3 text-xl font-extrabold">
                  {job.title}
                </h3>

                <p className="mt-4 min-h-[84px] text-sm leading-7 text-[#667085]">
                  {job.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-[#F2F5FA] px-3 py-2 text-[11px] font-semibold text-[#475467]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/contact?interest=${encodeURIComponent(job.title)}`}
                  className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#1769FF] transition-all group-hover:gap-4"
                >
                  Express Interest <span>→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY JOIN US */}
      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#1769FF]">
              Why DELLVE
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              A Place to Learn.
              <span className="text-[#1769FF]"> A Place to Grow.</span>
            </h2>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => (
              <div
                key={benefit.title}
                className="rounded-2xl border border-gray-100 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-xl text-[#1769FF]">
                  {benefit.icon}
                </div>

                <h3 className="mt-6 text-lg font-extrabold">
                  {benefit.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#667085]">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APPLICATION PROCESS */}
      <section className="bg-[#F7F9FC] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#1769FF]">
              Simple Process
            </p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              How to Get Started
            </h2>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Explore Opportunities",
                description:
                  "Find the career area that matches your skills and interests.",
              },
              {
                number: "02",
                title: "Share Your Profile",
                description:
                  "Contact our team with your resume and professional details.",
              },
              {
                number: "03",
                title: "Connect With Us",
                description:
                  "Our team can review your profile and contact you about suitable opportunities.",
              },
            ].map((step) => (
              <div key={step.number} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1769FF] text-xl font-extrabold text-white shadow-lg shadow-blue-500/20">
                  {step.number}
                </div>

                <h3 className="mt-6 text-xl font-extrabold">
                  {step.title}
                </h3>

                <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-[#667085]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative isolate overflow-hidden bg-[#1769FF] px-5 py-20 text-center text-white sm:px-8 lg:px-12 lg:py-28">
        <div className="absolute -left-20 -top-20 -z-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-32 -right-20 -z-10 h-96 w-96 rounded-full bg-cyan-300/20 blur-3xl" />

        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-100">
            Your Journey Starts Here
          </p>

          <h2 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Ready to Build the Future?
          </h2>

          <p className="mt-6 leading-8 text-blue-50">
            Share your profile with DELLVE. Let&apos;s explore how your
            skills, passion and ideas can contribute to our journey.
          </p>

          <Link
            href="/contact"
            className="mt-9 inline-flex items-center gap-3 rounded-xl bg-white px-8 py-4 text-sm font-extrabold text-[#1769FF] shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-blue-50"
          >
            Get in Touch <span>↗</span>
          </Link>
        </div>
      </section>

    </main>
  );
}
