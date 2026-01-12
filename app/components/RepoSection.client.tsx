"use client";

import { useState } from "react";

export default function RepoSection({
  children,
}: {
  children: React.ReactNode;
}) {
  const [show, setShow] = useState(true);

  return (
    <div className="mt-4">
      <button
        onClick={() => setShow((v) => !v)}
        className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500"
      >
        {show ? "Hide Repos" : "Show Repos"}
      </button>

      {show && <div className="mt-4">{children}</div>}
    </div>
  );
}
