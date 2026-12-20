import type { LinkItem } from "@/data/profile";

// /go/[id]는 Route Handler라서 <Link>가 아닌 <a>를 사용한다.
// (<Link>의 프리페치가 클릭으로 집계되는 것도 막는다.)
export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={`/go/${link.id}`}
      target="_blank"
      rel="noopener nofollow"
      className="flex min-h-14 w-full items-center justify-center rounded-2xl border border-border bg-card px-5 py-4 text-center font-medium transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {link.title}
    </a>
  );
}
