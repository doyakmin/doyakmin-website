import type { Metadata } from 'next'
import Link from 'next/link'
import { allNewsPosts } from '@/content/news'
import TranslatedText from '@/components/translated_text'
import { createSeoMetadata } from '@/lib/seo'

export const metadata: Metadata = createSeoMetadata({
    title: '소식 | 도약민',
    description: '한국지와 도약민의 업데이트, 이벤트, 공지사항을 확인할 수 있는 공식 소식 페이지입니다.',
    path: '/news',
    keywords: ['도약민 소식', '한국지 공지', '한국지 이벤트', '한국지 업데이트'],
})

// 정책 문서는 푸터와 기존 URL에서 계속 볼 수 있습니다.
const footerDocumentSlugs = new Set([
    'terms-of-service',
    'privacy-policy',
    'location-based-service-terms',
    'operation-policy',
])

const visiblePosts = allNewsPosts.filter((post) => !footerDocumentSlugs.has(post.slug))
const years = Array.from(new Set(visiblePosts.map((post) => post.date.slice(0, 4))))
const cleanTitle = (title: string) => title.replaceAll(String.fromCharCode(92) + 'n', ' ')

export default function NewsPage() {
    return (
        <main className="bg-[#f4f7fb] text-[#111827]">
            <section className="bg-[#07111f] py-20 text-white md:py-24">
                <div className="game-container">
                    <p className="game-eyebrow">News Room</p>
                    <h1 className="game-title mt-5">
                        <TranslatedText ko="소식" en="News" ja="ニュース" />
                    </h1>
                    <p className="game-readable mt-6 text-xl font-semibold leading-relaxed text-white/78">
                        <TranslatedText
                            ko="한국지와 도약민의 업데이트, 이벤트, 공지를 확인하세요."
                            en="Check updates, events, and notices from Hankookji and doyakmin Inc."
                            ja="ハングクジとドヤクミンのアップデート、イベント、お知らせをご覧ください。"
                        />
                    </p>
                </div>
            </section>

            <div className="game-container space-y-16 py-16 md:space-y-20 md:py-20">
                {years.map((year) => (
                    <section key={year} aria-label={year}>
                        <div className="mb-7 flex items-center gap-4 md:mb-9 md:gap-6">
                            <span className="rounded-full border border-[#0c7a90]/20 bg-white px-5 py-2 text-2xl font-black tracking-tight text-[#0c7a90] shadow-sm">
                                {year}
                            </span>
                            <div className="h-px flex-1 bg-gradient-to-r from-[#0c7a90]/45 to-[#0c7a90]/5" aria-hidden="true" />
                            <span className="text-xs font-bold tracking-[0.12em] text-[#718096] sm:text-sm">
                                {year === '2026' ? (
                                    <TranslatedText ko="최근 소식" en="LATEST" ja="最新のお知らせ" />
                                ) : (
                                    <TranslatedText ko="지난 소식" en="ARCHIVE" ja="過去のお知らせ" />
                                )}
                            </span>
                        </div>

                        <div className="grid gap-5">
                            {visiblePosts.filter((post) => post.date.startsWith(year)).map((post) => {
                                const isEvent = post.slug === 'hankookji-building-score-ranking-2026'
                                const isRelease = post.slug === 'hankookji-official-release-2026'

                                return (
                                    <Link key={post.slug} href={`/news/${post.slug}`} className="group block rounded-[26px] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#0c7a90]">
                                        <article className={[
                                            'flex h-full items-start justify-between gap-5 rounded-[26px] border-2 bg-white p-6 shadow-sm transition-all duration-200 group-hover:-translate-y-1 group-hover:shadow-xl md:p-8',
                                            isEvent ? 'border-[#0c7a90] shadow-[#0c7a90]/10' : isRelease ? 'border-[#d6a52e] shadow-[#d6a52e]/10' : 'border-[#dce5ed] group-hover:border-[#0c7a90]/45',
                                        ].join(' ')}>
                                            <div className="min-w-0">
                                                <div className="flex flex-wrap items-center gap-3">
                                                    {(isEvent || isRelease) && (
                                                        <span className={[
                                                            'rounded-full px-3 py-1 text-xs font-black tracking-wide',
                                                            isEvent ? 'bg-[#dff7fa] text-[#08677a]' : 'bg-[#fff1c8] text-[#79530b]',
                                                        ].join(' ')}>
                                                            {isEvent ? (
                                                                <TranslatedText ko="이벤트" en="EVENT" ja="イベント" />
                                                            ) : (
                                                                <TranslatedText ko="정식 출시" en="OFFICIAL RELEASE" ja="正式リリース" />
                                                            )}
                                                        </span>
                                                    )}
                                                    <p className="text-sm font-bold tracking-wide text-[#64748b]">{post.date} · {post.author}</p>
                                                </div>
                                                <h2 className="balanced-copy mt-3 text-2xl font-black leading-tight tracking-tight md:text-3xl">
                                                    <TranslatedText ko={cleanTitle(post.title)} en={cleanTitle(post.titleEn)} ja={cleanTitle(post.titleJa)} />
                                                </h2>
                                                <p className="game-readable mt-3 max-w-3xl text-sm font-semibold leading-relaxed text-[#526071] md:text-base">
                                                    <TranslatedText ko={post.summary} en={post.summaryEn} ja={post.summaryJa} />
                                                </p>
                                            </div>
                                            <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#eef5f7] text-xl font-bold text-[#0c7a90] transition-colors group-hover:bg-[#0c7a90] group-hover:text-white">↗</span>
                                        </article>
                                    </Link>
                                )
                            })}
                        </div>
                    </section>
                ))}
            </div>
        </main>
    )
}
