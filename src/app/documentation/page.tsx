'use client'

import React from 'react'

export default function DocumentationPage() {
  return (
    <main className="bg-black text-green-400 min-h-screen px-6 py-16">

      {/* ================= HEADER ================= */}
      <section className="max-w-5xl mx-auto text-center mb-16">
        <h1 className="text-5xl font-bold text-red-600 mb-4">
          AI ONE Documentation
        </h1>
        <p className="text-green-400 text-lg">
          Complete guide to structure, design, and scalability
        </p>
      </section>

      {/* ================= OVERVIEW ================= */}
      <section className="max-w-5xl mx-auto mb-12 border border-gray-700 rounded-xl p-8">
        <h2 className="text-3xl font-semibold text-red-600 mb-4">
          Overview
        </h2>
        <p>
          <span className="text-white font-semibold">AI ONE</span> ek modern AI & SaaS
          landing page hai jo <span className="text-white">Next.js</span> aur
          <span className="text-white"> Tailwind CSS</span> par based hai.
        </p>
      </section>

      {/* ================= DESIGN SYSTEM ================= */}
      <section className="max-w-5xl mx-auto mb-12 border border-gray-700 rounded-xl p-8">
        <h2 className="text-3xl font-semibold text-red-600 mb-6">
          Design System
        </h2>

        <ul className="space-y-3">
          <li>🖤 Background: Black</li>
          <li>🔴 Headings: Red</li>
          <li>🟢 Text: Green</li>
          <li>⚪ Structure: White / Gray Borders</li>
        </ul>
      </section>

      {/* ================= TECH STACK ================= */}
      <section className="max-w-5xl mx-auto mb-12 border border-gray-700 rounded-xl p-8">
        <h2 className="text-3xl font-semibold text-red-600 mb-6">
          Tech Stack
        </h2>

        <ul className="list-disc list-inside space-y-2">
          <li>Next.js (App Router)</li>
          <li>React (Client Components)</li>
          <li>Tailwind CSS</li>
          <li>TypeScript</li>
        </ul>
      </section>

      {/* ================= PAGE STRUCTURE ================= */}
      <section className="max-w-5xl mx-auto mb-12 border border-gray-700 rounded-xl p-8">
        <h2 className="text-3xl font-semibold text-red-600 mb-6">
          Page Structure
        </h2>

        <div className="space-y-4">
          <div className="border border-gray-600 p-4 rounded-lg">
            <h3 className="text-white font-semibold">Hero Section</h3>
            <p>Brand image, title, and intro content</p>
          </div>

          <div className="border border-gray-600 p-4 rounded-lg">
            <h3 className="text-white font-semibold">Services (3 Cards)</h3>
            <p>AI Automation, Chatbots, Agentic AI</p>
          </div>

          <div className="border border-gray-600 p-4 rounded-lg">
            <h3 className="text-white font-semibold">Features</h3>
            <p>Responsive grid with feature highlights</p>
          </div>

          <div className="border border-gray-600 p-4 rounded-lg">
            <h3 className="text-white font-semibold">Pricing</h3>
            <p>Starter, Pro, Enterprise plans</p>
          </div>

          <div className="border border-gray-600 p-4 rounded-lg">
            <h3 className="text-white font-semibold">FAQs</h3>
            <p>Accordion based FAQ system</p>
          </div>

          <div className="border border-gray-600 p-4 rounded-lg">
            <h3 className="text-white font-semibold">Footer</h3>
            <p>Links, branding, and social icons</p>
          </div>
        </div>
      </section>

      {/* ================= UI PRINCIPLES ================= */}
      <section className="max-w-5xl mx-auto mb-12 border border-gray-700 rounded-xl p-8">
        <h2 className="text-3xl font-semibold text-red-600 mb-6">
          UI Principles
        </h2>

        <ul className="list-disc list-inside space-y-2">
          <li>Minimal & clean layout</li>
          <li>High contrast for readability</li>
          <li>Fully responsive design</li>
          <li>Reusable components</li>
        </ul>
      </section>

      {/* ================= FUTURE SCOPE ================= */}
      <section className="max-w-5xl mx-auto border border-gray-700 rounded-xl p-8">
        <h2 className="text-3xl font-semibold text-red-600 mb-6">
          Future Scope
        </h2>

        <ul className="space-y-2">
          <li>🔐 Authentication (Login / Register)</li>
          <li>📊 Dashboard</li>
          <li>🤖 AI Tool Integration</li>
          <li>🌍 Multi-page Expansion</li>
        </ul>
      </section>

      {/* ================= FOOTER NOTE ================= */}
      <div className="text-center mt-16 text-sm text-green-500">
        © {new Date().getFullYear()} AI ONE Documentation
      </div>

    </main>
  )
}
