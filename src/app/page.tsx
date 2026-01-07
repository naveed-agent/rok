'use client'

import React, { useState } from 'react'

/* =========================
   DATA
========================= */

const features = [
  { icon: "⚡", title: "Fast Performance", desc: "Lightning-fast UI built for modern web apps." },
  { icon: "🎨", title: "Clean Interface", desc: "Minimal and user-friendly design experience." },
  { icon: "📱", title: "Fully Responsive", desc: "Looks perfect on all screen sizes." },
  { icon: "🌙", title: "Dark & Light Mode", desc: "Supports both dark and light themes." },
  { icon: "🧩", title: "Reusable Components", desc: "Pre-built components to speed up development." },
  { icon: "⚙️", title: "Easy Customization", desc: "Quickly change colors, text, and layout." },
]

const pricingPlans = [
  {
    name: "Starter",
    price: "$9",
    note: "For personal projects",
    features: ["Basic UI components", "Responsive layout", "Light mode", "Community support"],
    popular: false,
  },
  {
    name: "Pro",
    price: "$19",
    note: "Best for startups",
    features: ["All Starter features", "Dark & light mode", "Reusable components", "Priority support"],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "$39",
    note: "For large teams",
    features: ["All Pro features", "Advanced UI sections", "Easy customization", "Dedicated support"],
    popular: false,
  },
]

const faqs = [
  {
    question: "What is this platform for?",
    answer: "This platform helps you build modern AI & SaaS interfaces quickly.",
  },
  {
    question: "Is it mobile-friendly?",
    answer: "Yes! All components are fully responsive and work on any screen size.",
  },
  {
    question: "Can I customize the components?",
    answer: "Absolutely! Colors, text, and layout are easy to customize.",
  },
  {
    question: "Does it support dark mode?",
    answer: "Yes, both dark and light themes are supported.",
  },
]

/* =========================
   PAGE
========================= */

const Page = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <main className="bg-black text-white">

      {/* ================= HERO ================= */}
      <section className="flex flex-col items-center text-center min-h-screen p-4 sm:p-8 bg-[url('/blk.png')] bg-cover bg-center">
        <img
          className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover mb-6"
          src="/one.png"
          alt="AI ONE"
        />

        <h2 className="text-2xl sm:text-3xl font-bold">AI ONE</h2>

        {/* SERVICES */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full">
          {["AI Automation", "Chatbots", "Agentic AI"].map((title, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl border border-gray-700 hover:border-indigo-500 transition"
            >
              <h3 className="text-lg font-semibold text-indigo-400 mb-2">
                {title}
              </h3>
              <p className="text-gray-400 text-sm">
                {title === "AI Automation" && "Smart workflows to save time."}
                {title === "Chatbots" && "Modern chatbots for businesses."}
                {title === "Agentic AI" && "AI agents that think and act."}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="py-16 sm:py-20" id="features">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-red-600">
            Powerful Features
          </h2>

          <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-12">
            {features.map((item, i) => (
              <div key={i} className="p-6 border border-gray-700 rounded-xl">
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="text-lg sm:text-xl font-semibold text-green-400">
                  {item.title}
                </h3>
                <p className="text-green-300 mt-2 text-sm sm:text-base">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PRICING ================= */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-center">
            Simple Pricing
          </h2>

          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-12">
            {pricingPlans.map((plan, i) => (
              <div
                key={i}
                className="p-8 rounded-xl border border-gray-800 relative max-w-sm mx-auto w-full"
              >
                {plan.popular && (
                  <span className="absolute top-4 right-4 bg-white text-black px-3 py-1 text-xs rounded-full">
                    Most Popular
                  </span>
                )}

                <h3 className="text-xl sm:text-2xl font-semibold">
                  {plan.name}
                </h3>

                <div className="text-3xl sm:text-4xl font-bold mt-6">
                  {plan.price}
                </div>

                <ul className="mt-6 space-y-2 text-gray-400 text-sm sm:text-base">
                  {plan.features.map((f, j) => (
                    <li key={j}>✓ {f}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="py-16 sm:py-20" id="faq">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-red-600">
            FAQs
          </h2>

          <div className="mt-10 space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-gray-700 rounded-lg">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex justify-between px-4 sm:px-6 py-4 text-sm sm:text-base text-green-400"
                >
                  {faq.question}
                  <span>{openIndex === i ? "−" : "+"}</span>
                </button>

                {openIndex === i && (
                  <div className="px-4 sm:px-6 py-4 text-green-300 bg-gray-900 text-sm sm:text-base">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-black text-green-400 py-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col gap-6 sm:flex-row sm:justify-between sm:items-center">
          <div>
            <h3 className="text-red-600 font-bold text-xl mb-2">MyPlatform</h3>
            <p className="text-sm">
              Build modern AI & SaaS interfaces with ease.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#features" className="hover:text-green-300">Features</a>
            <a href="#faq" className="hover:text-green-300">FAQ</a>
            <a href="#" className="hover:text-green-300">Contact</a>
            <a href="#" className="hover:text-green-300">Privacy Policy</a>
          </div>

          <div className="flex gap-4 text-lg">
            <span>🐦</span>
            <span>💼</span>
            <span>📸</span>
          </div>
        </div>

        <div className="mt-8 text-center text-green-500 text-sm border-t border-gray-700 pt-4">
          &copy; {new Date().getFullYear()} MyPlatform. All rights reserved.
        </div>
      </footer>

    </main>
  )
}

export default Page
