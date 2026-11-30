
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Industrial Automation Solutions | DELLVE",
  description:
    "DELLVE provides industrial automation solutions covering PLC, SCADA, IoT integration, smart manufacturing, process monitoring and industrial digital transformation.",
  keywords: [
    "Industrial Automation Solutions",
    "Industrial Automation Company",
    "PLC Automation",
    "SCADA Systems",
    "Industrial IoT",
    "Factory Automation",
    "Smart Manufacturing",
    "Industrial Process Automation",
  ],
  openGraph: {
    title: "Industrial Automation Solutions | DELLVE",
    description:
      "Transform industrial operations with intelligent automation, monitoring and connected technology solutions.",
    type: "website",
  },
};

const solutions = [
  {
    number: "01",
    title: "PLC Automation",
    description:
      "Programmable logic controller integration for industrial equipment, machinery and automated production processes.",
    icon: "⚙",
  },
  {
    number: "02",
    title: "SCADA Systems",
    description:
      "Supervisory control and data acquisition solutions for monitoring industrial processes and operational performance.",
    icon: "▦",
  },
  {
    number: "03",
    title: "Industrial IoT",
    description:
      "Connect industrial equipment and sensors to collect operational data and improve visibility across facilities.",
    icon: "◉",
  },
  {
    number: "04",
    title: "Process Automation",
    description:
      "Automate repetitive industrial workflows to improve consistency, productivity and operational efficiency.",
    icon: "↗",
  },
  {
    number: "05",
    title: "Machine Monitoring",
    description:
      "Monitor machine performance, operating conditions and equipment status through connected monitoring systems.",
    icon: "⌁",
  },
  {
    number: "06",
    title: "Smart Manufacturing",
    description:
      "Explore connected manufacturing technologies, production insights and data-driven industrial operations.",
    icon: "✦",
  },
];

const industries = [
  "Manufacturing & Production",
  "Automotive & Engineering",
  "Food Processing",
  "Pharmaceutical Industries",
  "Warehousing & Logistics",
  "Industrial Infrastructure",
];

const process = [
  {
    number: "01",
    title: "Understand",
    description:
      "Understand your industrial requirements, existing infrastructure and operational challenges.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "Identify suitable automation technologies and develop an implementation approach.",
  },
  {
    number: "03",
    title: "Integrate",
    description:
      "Integrate relevant automation systems, equipment and monitoring technologies.",
  },
  {
    number: "04",
    title: "Optimize",
    description:
      "Evaluate performance and identify opportunities for continuous operational improvement.",
  },
];

const faqs = [
  {
    question: "What is industrial automation?",
    answer:
      "Industrial automation uses control systems, software, sensors and connected equipment to operate and monitor industrial processes with reduced manual intervention.",
  },
  {
    question: "What industrial automation solutions does DELLVE offer?",
    answer:
      "Our industrial automation service areas include PLC and SCADA concepts, Industrial IoT integration, process automation, machine monitoring and smart manufacturing solutions, based on project requirements.",
  },
  {
    question: "Can automation improve manufacturing productivity?",
    answer:
      "Appropriately designed automation can improve process consistency, provide better operational visibility and reduce repetitive manual activities.",
  },
  {
    question: "Can existing industrial equipment be connected?",
    answer:
      "Depending on equipment compatibility, interfaces and infrastructure, existing machines may be integrated with suitable monitoring and automation technologies.",
  },
  {
    question: "How can I discuss an industrial automation project?",
    answer:
      "Contact DELLVE with your facility details, operational requirements and automation objectives. Our team can discuss potential solutions for your project.",
  },
];

export default function IndustrialAutomationPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#101828]">

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#071B32] px-5 pb-24 pt-28 text-white sm:px-8 sm:pt-36 lg:px-12 lg:pb-32">
        <div className="absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-blue-500/20 blur-[100px]" />
        <div className="absolute -bottom-32 -left-20 -z-10 h-80 w-80 rounded-full bg-cyan-400/10 blur-[100px]" />

        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <span className="inline-flex rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
              Industrial Automation Solutions
            </span>

            <h1 className="mt-8 text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-7xl">
              Smarter Industries.
              <span className="mt-2 block text-[#4D91FF]">
                Intelligent Automation.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Transform industrial operations through intelligent
              automation, connected technologies and data-driven
              manufacturing solutions. DELLVE helps businesses explore
              smarter ways to monitor, control and optimize industrial
              processes.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded-xl bg-[#1769FF] px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-blue-600"
              >
                Discuss Your Project ↗
              </Link>

              <Link
                href="#solutions"
                className="rounded-xl border border-white/20 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Explore Solutions
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 text-sm font-semibold text-slate-300">
              <span>✓ Smart Manufacturing</span>
              <span>✓ Industrial IoT</span>
              <span>✓ Process Monitoring</span>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1200&q=85"
                alt="Industrial automation and advanced manufacturing machinery"
                className="h-[350px] w-full object-cover sm:h-[480px]"
              />
            </div>

            <div className="absolute -bottom-6 -left-4 rounded-2xl border border-white/10 bg-[#102B49] p-5 shadow-xl sm:-left-8">
              <p className="text-xs font-bold uppercase tracking-wider text-blue-300">
                Technology Focus
              </p>
              <p className="mt-2 text-lg font-extrabold text-white">
                Connect. Monitor. Optimize.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#1769FF]">
              Industrial Digital Transformation
            </p>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              Transform Industrial Operations Through
              <span className="text-[#1769FF]"> Smart Technology.</span>
            </h2>

            <p className="mt-7 leading-8 text-[#667085]">
              Modern industries need more than traditional equipment.
              They need connected systems, reliable monitoring and
              intelligent processes that support better operational
              decisions.
            </p>

            <p className="mt-5 leading-8 text-[#667085]">
              DELLVE brings technology and business understanding
              together to explore industrial automation solutions
              aligned with manufacturing requirements, infrastructure
              and long-term operational goals.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex font-bold text-[#1769FF] hover:gap-3"
            >
              Talk to Our Team →
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=700&q=85"
                alt="Industrial engineer working with machinery"
                className="h-64 w-full object-cover sm:h-80"
              />
            </div>
            <div className="mt-10 overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=700&q=85"
                alt="Industrial equipment and engineering technology"
                className="h-64 w-full object-cover sm:h-80"
              />
            </div>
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
              Industrial Automation
              <span className="text-[#1769FF]"> Solutions.</span>
            </h2>

            <p className="mt-5 leading-8 text-[#667085]">
              Technology-driven capabilities designed to support
              connected, efficient and intelligent industrial
              environments.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {solutions.map((item) => (
              <article
                key={item.number}
                className="group rounded-3xl border border-gray-100 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl text-[#1769FF] transition group-hover:bg-[#1769FF] group-hover:text-white">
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

      {/* INDUSTRIES */}
      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#1769FF]">
                Industries We Support
              </p>

              <h2 className="mt-5 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
                Automation Across
                <span className="text-[#1769FF]"> Industries.</span>
              </h2>

              <p className="mt-6 leading-8 text-[#667085]">
                Different industries have different operational
                requirements. We explore technology solutions based
                on the processes, equipment and objectives of each
                business.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex rounded-xl bg-[#1769FF] px-7 py-4 text-sm font-bold text-white transition hover:bg-blue-700"
              >
                Discuss Your Requirements ↗
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {industries.map((industry, index) => (
                <div
                  key={industry}
                  className="flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-md"
                >
                  <span className="font-extrabold text-[#1769FF]">
                    0{index + 1}
                  </span>
                  <span className="text-sm font-bold text-[#344054]">
                    {industry}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-[#071B32] px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-300">
              Our Approach
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              From Industrial Challenges to
              <span className="text-blue-400"> Smart Solutions.</span>
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {process.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-white/10 bg-white/[0.05] p-7 transition hover:bg-white/[0.09]"
              >
                <span className="text-3xl font-extrabold text-blue-400">
                  {item.number}
                </span>

                <h3 className="mt-6 text-xl font-bold">{item.title}</h3>

                <p className="mt-4 text-sm leading-7 text-slate-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#1769FF]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Industrial Automation FAQs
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
            Let's Build Smarter Industries
          </p>

          <h2 className="mt-5 text-4xl font-extrabold sm:text-5xl">
            Ready to Explore Industrial Automation?
          </h2>

          <p className="mt-6 leading-8 text-blue-50">
            Let's discuss your industrial requirements and explore
            intelligent automation opportunities for your business.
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
