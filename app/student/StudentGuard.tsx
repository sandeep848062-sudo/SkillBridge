"use client";

import { ReactNode, useEffect, useState } from "react";

export default function StudentGuard({
  children,
}: {
  children: ReactNode;
}) {
  const [checking, setChecking] = useState(true);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const loggedIn =
      sessionStorage.getItem("skillbridge_logged_in") === "true";

    const remembered =
      localStorage.getItem("skillbridge_remember_me") === "true";

    if (loggedIn || remembered) {
      setAllowed(true);
    } else {
      window.location.href = "/login";
    }

    setChecking(false);
  }, []);

  if (checking) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-slate-900" />

          <p className="mt-4 text-sm text-slate-500">
            Checking your session...
          </p>
        </div>
      </main>
    );
  }

  if (!allowed) {
    return null;
  }

  return <>{children}</>;
}
