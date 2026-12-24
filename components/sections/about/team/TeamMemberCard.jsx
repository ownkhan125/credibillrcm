import Image from "next/image";
import Card from "@/components/ui/Card";
import Text from "@/components/ui/Text";
import { cn } from "@/lib/cn";

/*
  One team member: portrait photo in a pressed-in frame (styles/cards.css),
  name, role and a short bio.

  Usage: <TeamMemberCard photo="/images/team/hanzallah-abdullah.jpg" name="Hanzallah Abdullah" role="Director of Business Development" bio="..." />
*/
export default function TeamMemberCard({ photo, name, role, bio, className }) {
  return (
    <Card as="article" className={cn("flex flex-col gap-6 sm:p-8", className)} data-build="card">
      <div className="flex items-center gap-5 sm:gap-6">
        <span className="team-photo neu-inset-sm" data-build="pop">
          <Image src={photo} alt={name} fill sizes="(min-width: 640px) 160px, 128px" className="team-photo-image" />
        </span>
        <div className="flex flex-col gap-2">
          <h3 className="heading-4">{name}</h3>
          <p className="eyebrow">{role}</p>
        </div>
      </div>
      <Text className="max-w-3xl" data-build="text">{bio}</Text>
    </Card>
  );
}
