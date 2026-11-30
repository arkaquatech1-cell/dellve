
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Aquaculture Automation Solutions | Smart Fish Farming | DELLVE",
  description:
    "Discover DELLVE aquaculture automation solutions for smart fish farming, water-quality monitoring, automated feeding, pond monitoring and connected aquaculture technology.",
  keywords: [
    "Aquaculture Automation",
    "Aquaculture Automation Solutions",
    "Smart Fish Farming",
    "Fish Farm Automation",
    "Water Quality Monitoring",
    "Automated Fish Feeding",
    "Aquaculture IoT",
    "Smart Aquaculture Technology",
  ],
  openGraph: {
    title: "Aquaculture Automation Solutions | DELLVE",
    description:
      "Smarter aquaculture through connected technology, intelligent monitoring and farm automation.",
    type: "website",
  },
};

const solutions = [
  {
    number: "01",
    title: "Water Quality Monitoring",
    description:
      "Explore sensor-based monitoring for important water parameters such as temperature, dissolved oxygen and pH.",
    icon: "◉",
  },
  {
    number: "02",
    title: "Automated Feeding Systems",
    description:
      "Support consistent feeding operations through automated feeding schedules and controlled feeding equipment.",
    icon: "⌁",
  },
  {
    number: "03",
    title: "Smart Pond Monitoring",
    description:
      "Monitor pond conditions and operational parameters using connected sensors and monitoring technologies.",
    icon: "◎",
  },
  {
    number: "04",
    title: "IoT-Based Farm Management",
    description:
      "Connect farm equipment and monitoring devices to provide centralized operational information.",
    icon: "⌘",
  },
  {
    number: "05",
    title: "Alerts & Notifications",
    description:
      "Explore alert systems that notify farm operators when monitored parameters reach configured thresholds.",
    icon: "↗",
  },
  {
    number: "06",
    title: "Data Analytics & Dashboards",
    description:
      "Present farm monitoring data through dashboards that help operators understand conditions and trends.",
    icon: "▦",
  },
];

const parameters = [
  "Water Temperature",
  "Dissolved Oxygen",
  "pH Monitoring",
  "Water Level",
  "Feeding Schedules",
  "Farm Environment",
];

const benefits = [
  {
    number: "01",
    title: "Better Monitoring",
    description:
      "Access important farm conditions through connected monitoring systems.",
  },
  {
    number: "02",
    title: "Operational Efficiency",
    description:
      "Reduce repetitive manual activities through suitable automation.",
  },
  {
    number: "03",
    title: "Data-Driven Decisions",
    description:
      "Use collected information to understand operational trends.",
  },
  {
    number: "04",
    title: "Timely Alerts",
    description:
      "Identify configured monitoring conditions through automated notifications.",
  },
];

const faqs = [
  {
    question: "What is aquaculture automation?",
    answer:
      "Aquaculture automation uses sensors, IoT devices, software and automated equipment to monitor and manage fish farming and aquatic farming operations.",
  },
  {
    question: "What can be monitored in an aquaculture farm?",
    answer:
      "Depending on the sensors and systems installed, farms can monitor water temperature, dissolved oxygen, pH, water levels and other operational parameters.",
  },
  {
    question: "Can fish feeding be automated?",
    answer:
      "Yes. Suitable automated feeding equipment can support scheduled and controlled feeding based on farm requirements and system configuration.",
  },
  {
    question: "Can I monitor my fish farm remotely?",
    answer:
      "With compatible connected sensors, communication infrastructure and monitoring software, farm operators can access available information remotely.",
  },
  {
    question: "How can I get an aquaculture automation solution?",
    answer:
      "Contact DELLVE with your farm type, location, pond setup and monitoring requirements so that potential technology solutions can be discussed.",
  },
];

export default function AquacultureAutomationPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#101828]">

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#071B32] px-5 pb-24 pt-28 text-white sm:px-8 sm:pt-36 lg:px-12 lg:pb-32">
        <div className="absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-cyan-400/20 blur-[100px]" />
        <div className="absolute -bottom-32 -left-20 -z-10 h-80 w-80 rounded-full bg-blue-500/10 blur-[100px]" />

        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <span className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
              Aquaculture Automation Solutions
            </span>

            <h1 className="mt-8 text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-7xl">
              Smarter Fish Farming.
              <span className="mt-2 block text-cyan-400">
                Intelligent Aquaculture.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Bring technology into aquaculture operations with smart
              water-quality monitoring, automated feeding, connected
              farm systems and intelligent operational dashboards.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded-xl bg-[#1769FF] px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-blue-600"
              >
                Discuss Your Farm Project ↗
              </Link>

              <Link
                href="#solutions"
                className="rounded-xl border border-white/20 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Explore Solutions
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 text-sm font-semibold text-slate-300">
              <span>✓ Smart Monitoring</span>
              <span>✓ Automated Feeding</span>
              <span>✓ Farm Intelligence</span>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl">
              <img
              src="https://images.unsplash.com/photo-1530053969600-caed2596d242?auto=format&fit=crop&w=1200&q=85"
                alt="Aquaculture fish farming and smart water-based agriculture"
                className="h-[350px] w-full object-cover sm:h-[480px]"
              />
            </div>

            <div className="absolute -bottom-6 -left-4 rounded-2xl border border-white/10 bg-[#102B49] p-5 shadow-xl sm:-left-8">
              <p className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                Smart Aquaculture
              </p>
              <p className="mt-2 text-lg font-extrabold text-white">
                Monitor. Automate. Grow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1518467166778-b88f373ffec7?auto=format&fit=crop&w=700&q=85"
                alt="Aquaculture water environment"
                className="h-64 w-full object-cover sm:h-80"
              />
            </div>

            <div className="mt-10 overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1524704654690-b56c05c78a00?auto=format&fit=crop&w=700&q=85"
                alt="Fish and aquatic farming environment"
                className="h-64 w-full object-cover sm:h-80"
              />
            </div>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#1769FF]">
              Connected Aquaculture
            </p>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              Modern Fish Farming Meets
              <span className="text-[#1769FF]"> Smart Technology.</span>
            </h2>

            <p className="mt-7 leading-8 text-[#667085]">
              Aquaculture operations depend on water conditions,
              feeding practices and consistent farm management.
              Monitoring these factors is essential for understanding
              farm performance.
            </p>

            <p className="mt-5 leading-8 text-[#667085]">
              DELLVE explores technology-driven aquaculture solutions
              that connect sensors, monitoring systems, automated
              equipment and digital platforms to support smarter
              fish farming operations.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex font-bold text-[#1769FF]"
            >
              Discuss Your Aquaculture Project →
            </Link>
          </div>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section
        id="solutions"
        className="bg-[#F5F8FF] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#1769FF]">
              Our Capabilities
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              Smart Aquaculture
              <span className="text-[#1769FF]"> Solutions.</span>
            </h2>

            <p className="mt-5 leading-8 text-[#667085]">
              Connected monitoring and automation concepts for
              modern fish farming and aquaculture operations.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {solutions.map((item) => (
              <article
                key={item.number}
                className="group rounded-3xl border border-gray-100 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-cyan-200 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-50 text-2xl text-cyan-700 transition group-hover:bg-[#1769FF] group-hover:text-white">
                    {item.icon}
                  </span>

                  <span className="text-sm font-extrabold text-gray-300">
                    {item.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-extrabold">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#667085]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MONITORING PARAMETERS */}
      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#1769FF]">
              Intelligent Monitoring
            </p>

            <h2 className="mt-5 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              Understand Your Farm Through
              <span className="text-[#1769FF]"> Connected Data.</span>
            </h2>

            <p className="mt-6 leading-8 text-[#667085]">
              Monitoring important operational parameters helps
              aquaculture operators understand changing farm
              conditions and respond to configured alerts.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3">
              {parameters.map((parameter, index) => (
                <div
                  key={parameter}
                  className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm"
                >
                  <span className="font-extrabold text-[#1769FF]">
                    0{index + 1}
                  </span>
                  <span className="text-sm font-semibold text-[#344054]">
                    {parameter}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem]">
            <img
              src="https://images.unsplash.com/photo-1530053969600-caed2596d242?auto=format&fit=crop&w=1200&q=85"
              alt="Aquatic environment for smart aquaculture monitoring"
              className="h-[380px] w-full object-cover sm:h-[500px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071B32]/70 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <p className="text-sm font-bold uppercase tracking-wider text-cyan-300">
                Connected Farm Technology
              </p>
              <h3 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                Better Visibility.
                <br />
                Smarter Farm Management.
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-[#071B32] px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">
              Why Smart Aquaculture
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              Technology That Supports
              <span className="text-cyan-400"> Better Farming.</span>
            </h2>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-white/10 bg-white/[0.05] p-7 transition hover:-translate-y-2 hover:bg-white/[0.09]"
              >
                <span className="text-3xl font-extrabold text-cyan-400">
                  {item.number}
                </span>

                <h3 className="mt-7 text-xl font-bold">{item.title}</h3>

                <p className="mt-4 text-sm leading-7 text-slate-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APPLICATIONS */}
      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#1769FF]">
              Applications
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Supporting Different
              <span className="text-[#1769FF]"> Aquaculture Operations.</span>
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                title: "Fish Farming",
                description:
                  "Monitoring and automation concepts for freshwater and other fish farming environments.",
              },
              {
                title: "Shrimp Farming",
                description:
                  "Connected water-quality monitoring and operational insights for shrimp farming facilities.",
              },
              {
                title: "Aquaculture Facilities",
                description:
                  "Technology integration for ponds, tanks and managed aquatic farming environments.",
              },
            ].map((item, index) => (
              <article
                key={item.title}
                className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <span className="text-sm font-extrabold text-[#1769FF]">
                  0{index + 1}
                </span>

                <h3 className="mt-6 text-xl font-extrabold">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#667085]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#F5F8FF] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#1769FF]">
              Frequently Asked Questions
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Aquaculture Automation FAQs
            </h2>
          </div>

          <div className="mt-12 space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-gray-200 bg-white p-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#101828]">
                  {faq.question}
                  <span className="text-xl text-[#1769FF] transition group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-4 text-sm leading-7 text-[#667085]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1769FF] px-5 py-20 text-center text-white sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-100">
            Let's Build Smarter Aquaculture
          </p>

          <h2 className="mt-5 text-4xl font-extrabold sm:text-5xl">
            Ready to Modernize Your Fish Farm?
          </h2>

          <p className="mt-6 leading-8 text-blue-50">
            Connect with DELLVE to explore smart monitoring,
            automation and technology solutions for your
            aquaculture business.
          </p>

          <Link
            href="/contact"
            className="mt-9 inline-flex rounded-xl bg-white px-8 py-4 text-sm font-extrabold text-[#1769FF] transition hover:-translate-y-1 hover:bg-blue-50"
          >
            Contact DELLVE ↗
          </Link>
        </div>
      </section>

    </main>
  );
}
