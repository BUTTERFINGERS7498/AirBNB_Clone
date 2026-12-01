"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { accountForRole, writeSession, type SessionRole, type SessionUser } from "@/lib/session";

export type { SessionUser };
export { readSession, writeSession } from "@/lib/session";

export default function AuthModal({
  onClose,
  onSuccess,
}: {
  onClose: () => void;
  onSuccess: (user: SessionUser) => void;
}) {
  const titleId = useId();
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState<"identify" | "role">("identify");
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    setMounted(true);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCloseRef.current();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  function finish(role: SessionRole) {
    const known = value.trim().toLowerCase();
    const user =
      known === "priya.host@example.com"
        ? accountForRole("host")
        : known === "ananya.guest@example.com"
          ? accountForRole("guest")
          : accountForRole(role, value.trim());
    writeSession(user);
    onSuccess(user);
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const next = value.trim();
    if (!next) {
      setError("Enter a phone number or email.");
      return;
    }
    if (next.toLowerCase() === "priya.host@example.com") {
      finish("host");
      return;
    }
    if (next.toLowerCase() === "ananya.guest@example.com") {
      finish("guest");
      return;
    }
    setStep("role");
  }

  if (!mounted) return null;

  return createPortal(
    <div className="auth-overlay" onMouseDown={onClose}>
      <div
        className="auth-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button type="button" className="auth-close" aria-label="Close" onClick={onClose}>
          <svg viewBox="0 0 32 32" width="16" height="16" aria-hidden="true">
            <path d="M6 6 L26 26 M26 6 L6 26" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          </svg>
        </button>
        <div className="auth-mark" aria-hidden="true">
          <svg viewBox="0 0 1006 1080" width="40" height="40">
            <path
              fill="#FF385C"
              d="M948.912 666.715C875.618 506.859 795.308 344.664 713.438 184.809C698.623 155.177 670.554 98.2527 645.603 67.8412C609.736 24.1733 556.715 0.779785 502.915 0.779785C449.115 0.779785 396.094 24.1733 360.227 67.8412C335.277 98.2527 307.207 155.177 292.392 184.809C210.522 344.664 130.212 506.859 56.9187 666.715C47.5621 687.769 24.9504 737.675 16.3736 760.289C6.2373 787.581 0.779297 817.213 0.779297 846.845C0.779297 975.509 101.362 1079.22 235.473 1079.22C346.193 1079.22 434.3 1008.26 502.915 934.18C571.53 1008.26 659.638 1079.22 770.357 1079.22C904.468 1079.22 1005.83 975.509 1005.83 846.845C1005.83 817.213 999.593 787.581 989.457 760.289C980.88 737.675 958.268 687.769 948.912 666.715ZM502.915 810.195C447.555 738.455 396.094 649.56 396.094 577.819C396.094 506.079 446.776 470.209 502.915 470.209C559.055 470.209 610.516 508.419 610.516 577.819C610.516 647.22 558.275 738.455 502.915 810.195ZM770.357 998.902C688.362 998.902 618.032 941.557 555.741 872.656C619.966 792.541 690.826 679.121 690.826 577.819C690.826 458.513 598.04 389.892 502.915 389.892C407.79 389.892 315.784 458.513 315.784 577.819C315.784 679.098 386.145 792.478 450.144 872.593C387.845 941.526 317.491 998.902 235.473 998.902C146.586 998.902 81.0898 931.061 81.0898 846.845C81.0898 826.57 84.2087 807.856 91.2261 788.361C98.2436 770.426 120.855 720.52 130.212 701.025C203.505 541.17 282.256 380.534 364.126 220.679C378.941 191.047 403.891 141.921 422.605 119.307C442.877 94.3538 470.947 81.0975 502.915 81.0975C534.883 81.0975 562.953 94.3538 583.226 119.307C601.939 141.921 626.89 191.047 641.704 220.679C723.574 380.534 802.325 541.17 875.618 701.025C884.975 720.52 907.587 770.426 914.604 788.361C921.622 807.856 925.52 826.57 925.52 846.845C925.52 931.061 859.244 998.902 770.357 998.902Z"
            />
          </svg>
        </div>
        <h1 id={titleId}>{step === "role" ? "Continue as" : "Log in or sign up"}</h1>
        {step === "role" ? (
          <div className="auth-roles">
            <button type="button" className="auth-continue" onClick={() => finish("guest")}>
              Guest
            </button>
            <button type="button" className="auth-role-host" onClick={() => finish("host")}>
              Host
            </button>
            <p className="auth-role-note">Guest is Ananya Shah. Host opens Priya Nair’s listings.</p>
          </div>
        ) : (
        <>
        <form onSubmit={submit}>
          <label className={`auth-field ${error ? "is-error" : ""}`}>
            <span className={value ? "is-floated" : ""}>Phone number or email</span>
            <input
              autoFocus
              value={value}
              aria-invalid={error ? true : undefined}
              onChange={(event) => {
                setValue(event.target.value);
                if (error) setError("");
              }}
            />
          </label>
          {error ? <p className="auth-error">{error}</p> : null}
          <button type="submit" className="auth-continue">
            Continue
          </button>
        </form>
        <div className="auth-or" aria-hidden="true">
          <span />
          <em>or</em>
          <span />
        </div>
        <div className="auth-social">
          <button type="button" aria-label="Continue with Google" onClick={() => setStep("role")}>
            <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
              <path fill="#4285F4" d="M19.6 10.23c0-.68-.06-1.36-.18-2H10v3.79h5.4a4.62 4.62 0 0 1-2 3.03v2.5h3.24c1.9-1.75 3-4.33 3-7.32Z" />
              <path fill="#34A853" d="M10 20c2.7 0 4.97-.9 6.63-2.45l-3.24-2.5c-.9.6-2.05.96-3.39.96-2.6 0-4.8-1.76-5.59-4.12H1.06v2.58A10 10 0 0 0 10 20Z" />
              <path fill="#FBBC05" d="M4.41 11.89A6.01 6.01 0 0 1 4.1 10c0-.66.11-1.29.31-1.89V5.53H1.06A10 10 0 0 0 0 10c0 1.61.39 3.14 1.06 4.47l3.35-2.58Z" />
              <path fill="#EA4335" d="M10 3.96c1.47 0 2.79.5 3.83 1.5l2.87-2.87C14.96.99 12.7 0 10 0A10 10 0 0 0 1.06 5.53l3.35 2.58C5.2 5.72 7.4 3.96 10 3.96Z" />
            </svg>
          </button>
          <button type="button" aria-label="Continue with Apple" onClick={() => setStep("role")}>
            <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
              <path
                fill="#222"
                d="M14.9 10.6c0-2.1 1.7-3.1 1.8-3.2-1-1.4-2.5-1.6-3-1.6-1.3-.1-2.5.7-3.1.7s-1.6-.7-2.7-.7c-1.4 0-2.7.8-3.4 2.1-1.5 2.5-.4 6.3 1 8.4.7 1 1.5 2.2 2.6 2.1 1 0 1.4-.7 2.7-.7s1.6.7 2.7.7 1.8-1 2.5-2c.8-1.1 1.1-2.2 1.1-2.3-.1 0-2.2-.8-2.2-3.5Zm-2-6.4c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.6.6-1.1 1.6-.9 2.6 1 .1 1.9-.5 2.5-1.2Z"
              />
            </svg>
          </button>
        </div>
        </>
        )}
      </div>
    </div>,
    document.body,
  );
}
