import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={profile.image}
        alt={`${profile.name} 프로필 사진`}
        width={128}
        height={128}
        priority
        className="size-28 rounded-full border-4 border-photo-ring object-cover shadow-photo sm:size-32"
      />
      <h1 className="mt-6 text-2xl font-bold tracking-tight">{profile.name}</h1>
      <p className="mt-2.5 text-[15px] leading-relaxed text-balance break-keep text-muted">{profile.bio}</p>
    </header>
  );
}
