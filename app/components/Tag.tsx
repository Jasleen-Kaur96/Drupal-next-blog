"use client";

import { useRouter } from "next/navigation";

function Tag({ tag }: any) {
    const router = useRouter();
    const navigateToTag = () => {
      router.push(`/tag/${tag.name}`)
  }
  return (
    <span
      key={tag.id}
      className="rounded-full bg-gradient-to-r from-purple-100 to-blue-100 px-3 py-1 text-xs font-medium text-purple-700 hover:text-blue-500 transition"
    onClick={navigateToTag}
    >
      
        {tag.name}
    </span>
  );
}

export default Tag;
