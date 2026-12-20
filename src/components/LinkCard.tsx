import LinkIcon from "@/components/LinkIcon";
import type { LinkItem } from "@/data/profile";

// /go/[id]는 Route Handler라서 <Link>가 아닌 <a>를 사용한다.
// (<Link>의 프리페치가 클릭으로 집계되는 것도 막는다.)
export default function LinkCard({ link }: { link: LinkItem }) {
  // 메일 링크를 새 탭으로 열면 빈 탭이 남으므로 현재 탭에서 연다.
  const isMail = link.url.startsWith("mailto:");

  return (
    <a
      href={`/go/${link.id}`}
      target={isMail ? undefined : "_blank"}
      rel="noopener nofollow"
      className="flex min-h-16 w-full items-center justify-center gap-3 rounded-3xl border border-glass-border bg-glass px-5 py-4 text-center font-semibold shadow-glass backdrop-blur-xl transition duration-200 hover:bg-glass-hover motion-safe:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <LinkIcon name={link.icon} />
      {link.title}
    </a>
  );
}
