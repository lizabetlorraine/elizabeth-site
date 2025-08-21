import React from 'react'
import { profile, skills, projects, experience, education } from './data'

const Card = ({children, className=''}) => (
  <div className={`card p-5 ${className}`}>{children}</div>
)

const Section = ({id, title, children}) => (
  <section id={id} className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
    <h2 className="text-xl md:text-2xl font-semibold tracking-tight mb-3">{title}</h2>
    {children}
  </section>
)

export default function App() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b border-slate-200">
        <nav className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <a href="#home" className="font-semibold">Elizabeth L. Jones</a>
          <div className="hidden sm:flex items-center gap-5 text-sm text-slate-600">
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
      </header>

      <section id="home">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-6">
          <div className="grid md:grid-cols-[1.2fr,0.8fr] gap-6 items-center">
            <div>
              <h1 className="text-3xl md:text-5xl font-bold leading-tight">{profile.name}</h1>
              <p className="mt-2 text-slate-600">{profile.title}</p>
              <p className="mt-3 max-w-2xl text-slate-700">{profile.summary}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href="#contact" className="btn btn-primary">Get in touch</a>
                <button className="btn btn-secondary" onClick={() => window.print()}>Download résumé (Print)</button>
              </div>
              <div className="mt-3 flex flex-wrap gap-3 text-sm text-slate-600">
                <span>📍 {profile.location}</span>
                <a href={`mailto:${profile.email}`}>✉︎ {profile.email}</a>
                <a href={`tel:${profile.phone.replace(/[^\d]/g, '')}`}>☎︎ {profile.phone}</a>
                <a href={profile.github} target="_blank" rel="noreferrer">🐙 GitHub</a>
              </div>
            </div>
            <div className="flex justify-center md:justify-end">
              <div className="w-40 h-40 md:w-48 md:h-48 rounded-2xl bg-slate-200 grid place-content-center shadow-sm">
                <span className="text-4xl md:text-5xl font-bold text-slate-600">EJ</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section id="experience" title="Experience">
        <div className="grid md:grid-cols-2 gap-4">
          {experience.map((job, i) => (
            <Card key={i}>
              <h3 className="text-lg font-semibold leading-tight">{job.role}</h3>
              <p className="companyline">{job.company}</p>
              <p className="daterow">{job.location} • {job.dates}</p>
              <ul className="mt-3 list-disc pl-5 space-y-1.5 text-sm">{job.bullets.map((b, idx) => <li key={idx}>{b}</li>)}</ul>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="projects" title="Projects">
        <div className="grid md:grid-cols-2 gap-4">
          {projects.map((p, i) => (
            <a key={i} href={p.link} target="_blank" rel="noreferrer" className="no-underline">
              <Card className="hover:shadow-md transition-shadow">
                <h3 className="text-lg font-semibold leading-tight">{p.title}</h3>
                <ul className="mt-2 list-disc pl-5 space-y-1.5 text-sm">{p.lines.map((t, idx) => <li key={idx}>{t}</li>)}</ul>
              </Card>
            </a>
          ))}
        </div>
      </Section>

      <Section id="skills" title="Skills">
        <div className="grid md:grid-cols-2 gap-4">
          <Card>
            <h3 className="font-semibold">Customer Service & Operations</h3>
            <div className="mt-2 flex flex-wrap gap-2">{skills.operations.map((s, i) => <span key={i} className="chip border-slate-200">{s}</span>)}</div>
          </Card>
          <Card>
            <h3 className="font-semibold">Technical</h3>
            <div className="mt-2 flex flex-wrap gap-2">{skills.technical.map((s, i) => <span key={i} className="chip border-slate-200">{s}</span>)}</div>
          </Card>
        </div>
      </Section>

      <Section id="education" title="Education">
        <div className="grid md:grid-cols-2 gap-4">
          {education.map((e, i) => (
            <Card key={i}>
              <h3 className="text-lg font-semibold leading-tight">{e.school}</h3>
              <p className="companyline">{e.location}</p>
              <ul className="mt-2 space-y-1.5 text-sm">{e.lines.map((l, idx) => <li key={idx}>{l}</li>)}</ul>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="contact" title="Contact">
        <Card>
          <p>Open to roles in operations, customer experience, and analytics.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a href={`mailto:${profile.email}`} className="btn btn-primary">Email me</a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-secondary">GitHub</a>
            <button className="btn btn-secondary" onClick={() => window.print()}>Save as PDF</button>
          </div>
        </Card>
      </Section>

      <footer className="py-8 text-center text-xs text-slate-500">© {new Date().getFullYear()} {profile.name}</footer>
    </div>
  )
}