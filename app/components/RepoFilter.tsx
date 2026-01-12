"use client";

import { useState } from "react";

export default function RepoFilter() {
  const [show, setShow] = useState(true);

  return (
    <div>
      <button onClick={() => setShow((v) => !v)}>
        {show ? "Hide Repos" : "Show Repos"}
      </button>

      <p>(This button is CSR — repo data is still server-rendered)</p>
    </div>
  );
}
