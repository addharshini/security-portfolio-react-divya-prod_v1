import { Shield, Linkedin, FileDown } from 'lucide-react'
import { site } from '@content/site'
import ThemeToggle from '@components/ThemeToggle'

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-background/60 backdrop-blur border-b">
      <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield className="w-6 h-6 text-primary" />
          <span className="font-semibold">{site.name}</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#bio" className="hover:text-primary transition">Bio</a>
          <a href="#skills" className="hover:text-primary transition">Skills</a>
          <a href="#experience" className="hover:text-primary transition">Experience</a>
          <a href="#projects" className="hover:text-primary transition">Projects</a>
          <a href="#certifications" className="hover:text-primary transition">Certifications</a>
          <a href="#education" className="hover:text-primary transition">Education</a>
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={site.socials.find(s => s.label === 'LinkedIn')?.href || '#'}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm shadow-soft hover:scale-105 transition flex items-center gap-3"
          >
            <Linkedin className="w-4 h-4" /> LinkedIn
          </a>
          {/* <a
            href="/resume.pdf"
            download
            className="px-4 py-2 rounded-xl bg-card border text-sm hover:scale-105 transition flex items-center gap-2"
          >
            <FileDown className="w-4 h-4" /> Resume
          </a> */}
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
