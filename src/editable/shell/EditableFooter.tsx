'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { globalContent } from '@/editable/content/global.content'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'

export function EditableFooter() {
  const taskLinks = SITE_CONFIG.tasks.filter((task) => task.enabled)
  const year = new Date().getFullYear()
  const { session, logout } = useEditableLocalAuthSession()

  return (
    <footer className="border-t border-gray-200 bg-[#f9f9f9] text-gray-700">
      <div className="mx-auto grid max-w-[var(--editable-container)] gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1fr_1.2fr] lg:px-8">
        <div>
          <h3 className="text-[10px] font-semibold uppercase tracking-[0.26em] text-gray-500">Services</h3>
          <div className="mt-4 grid gap-2">
            {taskLinks.map((task) => (
              <Link key={task.key} href={task.route} className="inline-flex items-center gap-2 text-sm font-medium text-[#666] transition hover:text-[#0077C8]">
                {task.label} <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-[10px] font-semibold uppercase tracking-[0.26em] text-gray-500">Contact</h3>
          <div className="mt-4 grid gap-2">
            {[
              ['About', '/about'],
              ['Contact', '/contact'],
            ].map(([label, href]) => (
              <Link key={href} href={href} className="text-sm font-medium text-[#666] transition hover:text-[#0077C8]">{label}</Link>
            ))}
          </div>
          <h3 className="mt-8 text-[10px] font-semibold uppercase tracking-[0.26em] text-gray-500">Company</h3>
          <div className="mt-4 grid gap-2">
            {(session
              ? [['Create', '/create']]
              : [['Login', '/login'], ['Sign up', '/signup']]
            ).map(([label, href]) => (
              <Link key={href} href={href} className="text-sm font-medium text-[#666] transition hover:text-[#0077C8]">{label}</Link>
            ))}
            {session ? <button type="button" onClick={logout} className="text-left text-sm font-medium text-[#666] transition hover:text-[#0077C8]">Logout</button> : null}
          </div>
        </div>

        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded bg-gray-100">
              <img src="/favicon.png?v=20260413" alt={SITE_CONFIG.name} className="h-8 w-8 object-contain" />
            </span>
            <span className="editable-display text-xl font-bold tracking-wide text-gray-900">{SITE_CONFIG.name}</span>
          </Link>
          <p className="mt-4 max-w-md text-sm leading-7 text-[#666]">{globalContent.footer?.description || SITE_CONFIG.description}</p>
        </div>
      </div>
      <div className="border-t border-gray-200 bg-white px-4 py-5 text-center text-xs font-medium tracking-[0.12em] text-gray-500">
        &copy; {year} {SITE_CONFIG.name}. All rights reserved.
      </div>
    </footer>
  )
}
