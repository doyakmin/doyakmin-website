import Link from "next/link";
import type { ReactNode } from "react";

export const email = "jmy@doyakmin.com";
export const retention = "전자상거래법 시행령 제6조가 적용되는 기록 중 계약·청약철회와 대금결제·재화 공급 기록은 5년, 소비자 불만·분쟁처리 기록은 3년, 표시·광고 기록은 6개월간 별도로 보관합니다.";

export function Guide({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <main lang="ko" className="min-h-screen bg-[#f7f8f4] px-5 pb-24 pt-32 text-[#171c26]">
      <article className="mx-auto max-w-3xl break-keep">
        <p className="mb-6 inline-block rounded-full bg-[#b7ff2a] px-4 py-2 text-sm font-bold">방치 뼈다귀 · Idle Skull</p>
        <h1 className="text-3xl font-black tracking-tight sm:text-5xl">{title}</h1>
        <p className="mb-8 mt-5 leading-7">{intro}</p>
        <div className="space-y-5">{children}</div>
        <nav aria-label="방치 뼈다귀 이용 안내" className="mt-10 flex flex-wrap gap-5 text-sm font-bold underline underline-offset-4">
          <Link href="/idle-skull/privacy">개인정보 처리방침</Link>
          <Link href="/idle-skull/delete-account">계정 삭제 요청</Link>
          <a href={"mailto:" + email}>{email}</a>
        </nav>
      </article>
    </main>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
      <h2 className="mb-4 text-xl font-extrabold">{title}</h2>
      <div className="space-y-3 leading-7 text-slate-700">{children}</div>
    </section>
  );
}
