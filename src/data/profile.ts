export type Profile = {
  name: string;
  bio: string;
  /** public/ 아래의 이미지 경로 */
  image: string;
};

export type LinkIconName = "github" | "naver" | "writing";

export type LinkItem = {
  /** 클릭 수를 저장하는 키. 한 번 정하면 바꾸지 않는다. */
  id: string;
  title: string;
  icon: LinkIconName;
  url: string;
};

export const profile: Profile = {
  name: "김개발",
  bio: "풀스택 개발자|요즘에는 AI 개발에 관심이 많아요",
  image: "/profile.jpg",
};

export const links: LinkItem[] = [
  {
    id: "github",
    title: "깃허브",
    icon: "github",
    url: "https://github.com/hrmsky-cloud/linknamu",
  },
  {
    id: "blog",
    title: "블로그",
    icon: "naver",
    url: "https://blog.naver.com/hrmsky",
  },
  {
    id: "email",
    title: "이메일",
    icon: "writing",
    url: "mailto:hrmsky@naver.com",
  },
];
