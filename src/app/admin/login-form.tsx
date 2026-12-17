"use client";

import { useActionState } from "react";
import { login } from "./actions";

export function LoginForm() {
  const [error, action, pending] = useActionState(login, null);
  return (
    <form action={action} className="max-w-sm space-y-4">
      <div>
        <label htmlFor="admin-pw" className="label">Admin password</label>
        <input id="admin-pw" name="password" type="password" className="field" required autoComplete="current-password" />
      </div>
      {error && <p role="alert" className="border-l-4 border-ink bg-mist px-3 py-2 font-semibold">{error}</p>}
      <button type="submit" className="btn btn-primary" disabled={pending}>
        {pending ? "Checking..." : "Sign in"}
      </button>
    </form>
  );
}
