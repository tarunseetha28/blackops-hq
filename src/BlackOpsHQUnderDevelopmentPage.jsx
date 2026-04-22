// =============================
// BUILD SETUP (VITE + REACT + TAILWIND)
// =============================
// 1. Create project:
// npm create vite@latest blackops-hq -- --template react
// cd blackops-hq
// npm install
//
// 2. Install Tailwind:
// npm install -D tailwindcss postcss autoprefixer
// npx tailwindcss init -p
//
// 3. tailwind.config.js:
// export default {
//   content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
//   theme: { extend: {} },
//   plugins: [],
// }
//
// 4. index.css:
// @tailwind base;
// @tailwind components;
// @tailwind utilities;
//
// 5. main.jsx:
// import React from 'react'
// import ReactDOM from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
//
// ReactDOM.createRoot(document.getElementById('root')).render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// )
//
// 6. App.jsx:
// import BlackOpsHQUnderDevelopmentPage from './BlackOpsHQUnderDevelopmentPage'
// export default function App(){
//   return <BlackOpsHQUnderDevelopmentPage />
// }
//
// 7. Build:
// npm run build
// dist/ folder is your production build
// =============================

export default function BlackOpsHQUnderDevelopmentPage() {
  return (
    <div className="min-h-screen bg-[#081120] text-white">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.20),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(148,163,184,0.18),transparent_24%)]" />
        <div className="absolute top-0 left-0 h-full w-full bg-[linear-gradient(135deg,rgba(255,255,255,0.02),transparent_35%,rgba(255,255,255,0.01))]" />
      </div>

      <header className="relative z-10 border-b border-white/10 bg-[#081120]/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <div>
            <div className="text-2xl font-semibold tracking-[0.24em] text-white">
              BLACKOPS HQ
            </div>
            <div className="mt-1 text-[11px] uppercase tracking-[0.28em] text-slate-400">
              Advisory · Technology · Security Operations
            </div>
          </div>
          <div className="hidden rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-blue-200 md:block">
            Public Platform in Development
          </div>
        </div>
      </header>

      <main className="relative z-10">
        <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1.2fr_0.8fr] lg:px-10 lg:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">
              Controlled Rollout
            </div>

            <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              BlackOps HQ is currently being built for public release.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
              Our digital platform is undergoing structured development to
              deliver a unified, enterprise-grade experience across advisory,
              technology, and security operations.
            </p>

            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-400">
              This interim page is intentionally maintained to preserve brand
              visibility, professional presence, and direct access for inquiries
              while the full website is being completed.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/20 backdrop-blur-sm">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">
                  Core Areas
                </div>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-200">
                  <li>Strategic Advisory & Business Infrastructure</li>
                  <li>Technology Development & Systems Architecture</li>
                  <li>Governance, Risk & Compliance</li>
                  <li>Digital & Physical Security Operations</li>
                </ul>
              </div>

              <div className="rounded-[1.75rem] border border-blue-400/20 bg-gradient-to-br from-blue-600/15 to-slate-700/15 p-6 shadow-2xl shadow-blue-950/20 backdrop-blur-sm">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-200">
                  Platform Direction
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-200">
                  BlackOps HQ is designed as a managed advisory and service
                  delivery platform supporting structured engagements across
                  business, institutional, and cross-border operating
                  environments.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-start">
            <div className="w-full rounded-[2rem] border border-white/10 bg-white/6 p-8 shadow-2xl shadow-black/30 backdrop-blur-xl">
              <div className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">
                Contact & Inquiry
              </div>

              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-white">
                Reach BlackOps HQ directly.
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-300">
                For partnerships, advisory discussions, institutional
                engagement, or general business inquiries, please contact us by
                email while the public platform is under development.
              </p>

              <div className="mt-8 rounded-2xl border border-white/10 bg-black/20 p-5">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                  Main Contact Email
                </div>
                <a
                  href="mailto:info@blackopshq.com"
                  className="mt-2 block text-lg font-semibold text-white underline decoration-slate-500 underline-offset-4 transition hover:text-blue-200"
                >
                  info@blackopshq.com
                </a>
              </div>

              <div className="mt-6 rounded-2xl border border-blue-400/20 bg-blue-500/10 p-5">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-200">
                  Please Include
                </div>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-200">
                  <li>Name / Organization</li>
                  <li>Nature of Inquiry</li>
                  <li>Relevant Service Area</li>
                  <li>Preferred Contact Information</li>
                </ul>
              </div>

              <div className="mt-8">
                <a
                  href="mailto:info@blackopshq.com?subject=BlackOps%20HQ%20Inquiry"
                  className="inline-flex w-full items-center justify-center rounded-2xl bg-white px-6 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#081120] transition hover:-translate-y-0.5 hover:bg-blue-100"
                >
                  Send Inquiry
                </a>
              </div>

              <p className="mt-6 text-xs leading-6 text-slate-400">
                We are selectively engaging with serious inquiries during this
                development phase.
              </p>
            </div>
          </div>
        </section>

        <section className="border-y border-white/10 bg-white/[0.03]">
          <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">
                  Advisory
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Strategic support in business infrastructure, execution
                  structure, governance, planning, and institutional readiness.
                </p>
              </div>

              <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">
                  Technology
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Proprietary platform development, systems design, solution
                  architecture, and workflow-driven digital execution.
                </p>
              </div>

              <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">
                  Security Operations
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Integrated digital and physical security operations structured
                  for enterprise, institutional, and advisory environments.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-slate-400 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div>
            © {new Date().getFullYear()} BlackOps HQ. All Rights Reserved.
          </div>
          <div className="uppercase tracking-[0.18em]">
            Advisory · Technology · Security Operations
          </div>
        </div>
      </footer>
    </div>
  );
}
