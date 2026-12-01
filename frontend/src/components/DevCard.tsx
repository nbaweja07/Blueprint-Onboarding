import { useState } from "react";

type Member = {
  id: string;
  name: string;
  role: string;
  bio: string;
  github: string;
  linkedin: string;
  avatarUrl: string;
};

export default function DevCard({ member }: { member: Member }) {
  const [imageFailed, setImageFailed] = useState(false);

  const initials = member.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2);

  const github = member.github.trim().replace(/^@/, "");

  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-blue-100 text-2xl font-bold text-blue-800">
        {member.avatarUrl && !imageFailed ? (
          <img
            src={member.avatarUrl}
            alt={`${member.name}'s avatar`}
            className="h-full w-full object-cover"
            onError={() => setImageFailed(true)}
          />
        ) : (
          initials
        )}
      </div>

      <h3 className="text-2xl font-semibold">{member.name}</h3>

      <p className="mt-2 self-start rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-800">
        {member.role}
      </p>

      <p className="mt-4 flex-1 leading-relaxed text-slate-600">
        {member.bio}
      </p>

      <div className="mt-6 flex flex-wrap gap-4 border-t border-slate-100 pt-4 text-sm">
        {github ? (
          <a
            href={`https://github.com/${encodeURIComponent(github)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-blue-700 hover:underline"
          >
            @{github}
          </a>
        ) : (
          <span className="text-slate-500">Github</span>
        )}

        {member.linkedin.startsWith("https://") ? (
          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-blue-700 hover:underline"
          >
            LinkedIn
          </a>
        ) : (
          <span className="text-slate-500">LinkedIn</span>
        )}
      </div>
    </article>
  );
}