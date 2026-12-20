export type Profile = {
  name: string;
  bio: string;
  /** public/ 아래의 이미지 경로 */
  image: string;
};

export type LinkItem = {
  /** 클릭 수를 저장하는 키. 한 번 정하면 바꾸지 않는다. */
  id: string;
  title: string;
  url: string;
};

export const profile: Profile = {
  name: "김개발자",
  bio: "세계 최강의 바이브코더",
  image: "/profile.svg",
};

// TODO: 실제 내 링크 주소로 교체
export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com" },
  { id: "blog", title: "Blog", url: "https://velog.io" },
];
