import { site } from '@content/site'

export default function Footer() {
  return (
    <footer className="mt-16 border-t">
      <div className="mx-auto max-w-5xl px-4 py-6 text-sm text-muted flex flex-col md:flex-row items-center justify-between gap-2">
        <div>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</div>
        <div className="flex gap-3">
          <a href={`mailto:${site.email}`} className="link">Email</a>
        </div>
      </div>
    </footer>
  )
}
