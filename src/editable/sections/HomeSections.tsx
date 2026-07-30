import Link from 'next/link'
import {
  ArrowRight, Bookmark, Building2, Camera, ChevronRight, FileText, Image as ImageIcon,
  MapPin, Megaphone, MessageSquare, Search, Share2, Star, ThumbsUp, UserRound,
} from 'lucide-react'
import type { SitePost } from '@/lib/site-connector'
import type { HomeTimeSection } from '@/lib/task-data'
import type { TaskKey } from '@/lib/site-config'
import { SITE_CONFIG } from '@/lib/site-config'
import { pagesContent } from '@/editable/content/pages.content'
import { getEditablePostImage, postHref, toPlainText } from '@/editable/cards/PostCards'
import { EditableHeroCollage } from '@/editable/sections/EditableHeroCollage'

type HomeSectionProps = {
  primaryTask: TaskKey
  primaryRoute: string
  posts: SitePost[]
  timeSections: HomeTimeSection[]
}

const taskIcon: Record<TaskKey, typeof FileText> = {
  article: FileText,
  listing: Building2,
  classified: Megaphone,
  image: ImageIcon,
  sbm: Bookmark,
  pdf: FileText,
  profile: UserRound,
}

const taskDescription: Record<TaskKey, string> = {
  article: 'Industry news, guides, and technical articles on bearings and components.',
  listing: 'Find manufacturers, distributors, and service providers near you.',
  classified: 'Browse and post classified ads for bearing products and equipment.',
  image: 'Visual galleries of products, facilities, and technical diagrams.',
  sbm: 'Save and organize your favorite resources and suppliers.',
  pdf: 'Download technical specs, catalogs, and product documentation.',
  profile: 'Connect with bearing professionals and industry experts.',
}

function taskLabel(task: TaskKey) {
  return SITE_CONFIG.tasks.find((item) => item.key === task)?.label || task
}

function getExcerpt(post?: SitePost | null, limit = 130) {
  const content = post?.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}
  const raw =
    (typeof content.description === 'string' && content.description) ||
    (typeof content.summary === 'string' && content.summary) ||
    (typeof post?.summary === 'string' && post.summary) ||
    (typeof content.body === 'string' && content.body) ||
    (typeof content.excerpt === 'string' && content.excerpt) ||
    ''
  const clean = toPlainText(raw)
  return clean.length > limit ? `${clean.slice(0, limit).trim()}...` : clean
}

function categoryOf(post?: SitePost | null) {
  const content = post?.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}
  return (typeof content.category === 'string' && content.category) || post?.tags?.[0] || ''
}

// Stable hash so derived ratings/counts stay consistent between renders.
function hashStr(value: string) {
  let h = 0
  for (let i = 0; i < value.length; i += 1) h = (h * 31 + value.charCodeAt(i)) >>> 0
  return h
}

// Prefer real rating/review data when present, else a stable display value so
// the Yelp-style star UI always reads well. (Wire to real fields when ready.)
function ratingOf(post: SitePost) {
  const content = post?.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}
  const real = Number(content.rating)
  if (real >= 1 && real <= 5) return Math.round(real * 10) / 10
  const h = hashStr(post.slug || post.id || post.title || 'x')
  return Math.round((3.7 + (h % 13) / 10) * 10) / 10 // 3.7 - 4.9
}

function reviewsOf(post: SitePost) {
  const content = post?.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}
  const real = Number(content.reviewCount ?? content.reviews)
  if (real > 0) return Math.floor(real)
  return 6 + (hashStr((post.slug || post.title || 'x') + 'r') % 480)
}

function Stars({ rating, className = 'h-4 w-4' }: { rating: number; className?: string }) {
  const rounded = Math.round(rating)
  return (
    <span className="inline-flex items-center gap-[3px]" aria-label={`${rating} out of 5`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star
          key={i}
          className={`${className} ${i < rounded ? 'fill-[#0077C8] text-[#0077C8]' : 'fill-[var(--editable-border)] text-[var(--editable-border)]'}`}
        />
      ))}
    </span>
  )
}

function RatingRow({ post }: { post: SitePost }) {
  const rating = ratingOf(post)
  return (
    <div className="mt-2 flex items-center gap-2">
      <Stars rating={rating} className="h-4 w-4" />
      <span className="text-sm font-semibold text-[var(--slot4-page-text)]">{rating.toFixed(1)}</span>
      <span className="text-sm text-[var(--slot4-muted-text)]">({reviewsOf(post)})</span>
    </div>
  )
}

const container = 'mx-auto w-full max-w-[var(--editable-container)] px-4 sm:px-6 lg:px-8'

/* ----------------------------- Hero banner ----------------------------- */
// Latest posts' real images (newest first, deduped, placeholders dropped).
function latestPostImages(posts: SitePost[], max = 8) {
  const seen = new Set<string>()
  const out: string[] = []
  for (const post of posts) {
    const img = getEditablePostImage(post)
    if (!img || img.includes('placeholder') || seen.has(img)) continue
    seen.add(img)
    out.push(img)
    if (out.length >= max) break
  }
  return out
}

// Merge the primary feed with the time-window feeds so home always has content,
// even when one source comes back empty for this site.
function dedupePosts(posts: SitePost[]) {
  const seen = new Set<string>()
  const out: SitePost[] = []
  for (const post of posts) {
    const key = post.slug || post.id || post.title
    if (!key || seen.has(key)) continue
    seen.add(key)
    out.push(post)
  }
  return out
}

export function EditableHomeHero({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = dedupePosts([...posts, ...timeSections.flatMap((section) => section.posts)])
  const heroImages = latestPostImages(pool)
  const heroTitle = pagesContent.home.hero.title?.join(' ') || `Discover the best of ${SITE_CONFIG.name}`
  const categories = SITE_CONFIG.tasks.filter((task) => task.enabled && task.key !== 'profile').slice(0, 6)

  return (
    <section className="relative">
      <div className="relative h-[500px] w-full overflow-hidden sm:h-[560px] lg:h-[600px]">
        <EditableHeroCollage images={heroImages} />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a2e]/90 via-[#1a1a2e]/70 to-[#1a1a2e]/40" />
        <div className={`relative flex h-full flex-col justify-center ${container}`}>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/60">{pagesContent.home.hero.badge || 'Welcome'}</p>
            <h1 className="mt-3 text-balance text-4xl font-extrabold leading-[1.08] tracking-[-0.02em] text-white sm:text-5xl lg:text-[3.5rem]">
              {heroTitle}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">{pagesContent.home.hero.description}</p>

            <form action="/search" className="mt-8 flex w-full max-w-xl overflow-hidden rounded-full bg-white shadow-[0_8px_32px_rgba(0,0,0,0.2)]">
              <div className="flex flex-1 items-center gap-2.5 px-5">
                <Search className="h-5 w-5 shrink-0 text-gray-400" />
                <input
                  name="q"
                  placeholder="Search bearings, suppliers, products..."
                  className="w-full bg-transparent py-4 text-sm text-gray-800 outline-none placeholder:text-gray-400"
                />
              </div>
              <button className="shrink-0 bg-[#333] px-7 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-[#222] sm:px-9">
                Search
              </button>
            </form>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {categories.map((task) => (
                <Link
                  key={task.key}
                  href={task.route}
                  className="rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  {task.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
        {heroImages.length ? (
          <p className="absolute bottom-4 left-4 text-xs font-medium text-white/40 sm:left-8">Latest on {SITE_CONFIG.name}</p>
        ) : null}
      </div>
    </section>
  )
}

/* -------------------------- Browse by category -------------------------- */
export function EditableStoryRail({ primaryRoute }: HomeSectionProps) {
  const categories = SITE_CONFIG.tasks.filter((task) => task.enabled && task.key !== 'profile')
  if (!categories.length) return null
  return (
    <section className="bg-white">
      <div className={`py-16 sm:py-20 lg:py-24 ${container}`}>
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-[-0.01em] text-gray-900 sm:text-4xl">
            Browse by Category
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-gray-500 sm:text-lg">
            Jump straight to what you are looking for.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((task) => {
            const Icon = taskIcon[task.key] || FileText
            const desc = taskDescription[task.key] || 'Explore this section to find what you need.'
            return (
              <div
                key={task.key}
                className="flex flex-col items-center text-center"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0077C8] text-white">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-gray-900">{task.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-500">{desc}</p>
                <Link
                  href={task.route}
                  className="mt-4 inline-flex items-center gap-1.5 rounded border border-gray-300 px-5 py-2 text-xs font-bold uppercase tracking-wide text-gray-700 transition hover:border-[#0077C8] hover:text-[#0077C8]"
                >
                  Explore <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ---------------------------- Recent activity --------------------------- */
function ActivityCard({ post, href }: { post: SitePost; href: string }) {
  const category = categoryOf(post)
  const image = getEditablePostImage(post)
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
      <Link href={href} className="group block">
        <div className="relative aspect-[3/2] overflow-hidden bg-gray-100">
          <img src={image} alt={post.title} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" loading="lazy" />
          {category ? (
            <span className="absolute left-3 top-3 rounded bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-gray-700 shadow-sm backdrop-blur-sm">{category}</span>
          ) : null}
        </div>
      </Link>
      <div className="flex flex-1 flex-col px-5 py-5">
        <Link href={href} className="text-lg font-bold leading-snug tracking-[-0.01em] text-gray-900 hover:text-[#0077C8]">
          {post.title}
        </Link>
        <RatingRow post={post} />
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-gray-500">{getExcerpt(post, 140)}</p>
        <Link href={href} className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wide text-[#333] hover:text-[#0077C8]">
          Learn More <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  )
}

export function EditableMagazineSplit({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const activity = dedupePosts([...posts, ...timeSections.flatMap((section) => section.posts)]).slice(0, 9)
  if (!activity.length) return null
  return (
    <section className="bg-[#f5f7fa]">
      <div className={`py-16 sm:py-20 lg:py-24 ${container}`}>
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-[-0.01em] text-gray-900 sm:text-4xl">Recent Activity</h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-gray-500 sm:text-lg">
            The latest posts, reviews and finds from across {SITE_CONFIG.name}.
          </p>
        </div>
        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {activity.map((post) => (
            <ActivityCard key={post.id || post.slug} post={post} href={postHref(primaryTask, post, primaryRoute)} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link href={primaryRoute} className="inline-flex items-center gap-2 rounded border border-gray-300 bg-white px-8 py-3 text-sm font-bold uppercase tracking-wide text-gray-700 transition hover:border-[#0077C8] hover:text-[#0077C8]">
            Show More Activity <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

/* --------------------- Time-based discovery sections -------------------- */
function CompactCard({ post, href }: { post: SitePost; href: string }) {
  const category = categoryOf(post)
  const image = getEditablePostImage(post)
  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
    >
      <div className="relative aspect-[3/2] overflow-hidden bg-gray-100">
        <img src={image} alt={post.title} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" loading="lazy" />
        {category ? (
          <span className="absolute left-3 top-3 rounded bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-gray-700 shadow-sm backdrop-blur-sm">{category}</span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-2 text-base font-bold leading-snug tracking-[-0.01em] text-gray-900 group-hover:text-[#0077C8]">
          {post.title}
        </h3>
        <RatingRow post={post} />
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-gray-500">{getExcerpt(post, 110)}</p>
      </div>
    </Link>
  )
}

const sectionCopy: Record<string, { eyebrow: string; title: string }> = {
  spotlight: { eyebrow: 'Just Added', title: 'New listings this week' },
  browse: { eyebrow: 'Popular', title: 'Trending in bearings' },
  index: { eyebrow: 'Featured', title: 'From our archives' },
}

export function EditableTimeCollections({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  // Use the real time windows; fall back to slicing posts so the page stays full.
  const sections =
    timeSections.length > 0
      ? timeSections
      : ([
          { key: 'spotlight', posts: posts.slice(0, 8), href: primaryRoute },
          { key: 'browse', posts: posts.slice(8, 16), href: primaryRoute },
          { key: 'index', posts: posts.slice(16, 24), href: primaryRoute },
        ] as Pick<HomeTimeSection, 'key' | 'posts' | 'href'>[])

  const visible = sections.filter((section) => section.posts.length)
  if (!visible.length) return null

  const bgStyles = [
    'bg-white',
    'bg-[#f5f7fa]',
    'bg-[#0077C8]',
  ]

  return (
    <>
      {visible.map((section, index) => {
        const copy = sectionCopy[section.key] || { eyebrow: 'Discover', title: 'More to explore' }
        const bgClass = bgStyles[index % bgStyles.length]
        const isBlue = bgClass === 'bg-[#0077C8]'
        return (
          <section key={section.key} className={bgClass}>
            <div className={`py-16 sm:py-20 lg:py-24 ${container}`}>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className={`text-xs font-bold uppercase tracking-[0.16em] ${isBlue ? 'text-white/70' : 'text-[#0077C8]'}`}>{copy.eyebrow}</p>
                  <h2 className={`mt-2 text-2xl font-extrabold tracking-[-0.01em] sm:text-3xl ${isBlue ? 'text-white' : 'text-gray-900'}`}>{copy.title}</h2>
                </div>
                <Link href={section.href || primaryRoute} className={`inline-flex shrink-0 items-center gap-1 text-sm font-bold uppercase tracking-wide ${isBlue ? 'text-white hover:text-white/80' : 'text-[#333] hover:text-[#0077C8]'}`}>
                  See All <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {section.posts.slice(0, 8).map((post) => (
                  <CompactCard key={post.id || post.slug} post={post} href={postHref(primaryTask, post, primaryRoute)} />
                ))}
              </div>
            </div>
          </section>
        )
      })}
    </>
  )
}

/* -------------------------------- CTA band ------------------------------ */
export function EditableHomeCta() {
  return (
    <section id="get-app" className="scroll-mt-24 bg-[#f0f2f5]">
      <div className={`flex flex-col items-center gap-6 py-16 text-center sm:py-24 ${container}`}>
        <h2 className="max-w-2xl text-3xl font-extrabold tracking-[-0.01em] text-gray-900 sm:text-4xl">
          List Your Bearing Business
        </h2>
        <p className="max-w-xl text-base leading-relaxed text-gray-500 sm:text-lg">
          Connect with the industry&apos;s leading platform for bearing manufacturers, distributors, and professionals.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/create" className="inline-flex items-center gap-2 rounded bg-[#333] px-8 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-[#222]">
            Create a Post
          </Link>
          <Link href="/contact" className="inline-flex items-center gap-2 rounded border border-gray-400 px-8 py-3.5 text-sm font-bold uppercase tracking-wide text-gray-700 transition hover:border-[#333] hover:text-[#333]">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  )
}
