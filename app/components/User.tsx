"use client";

import Link from "next/link";
function User({ author }: any) {
  return (
    <p className="text-sm text-gray-500">
      By{" "}
      <Link
        href="/author"
        className="font-medium text-purple-600 hover:text-blue-500 transition"
        onClick={(e) => e.stopPropagation()}
      >
        {author}
      </Link>
    </p>
  );
}

export default User;
