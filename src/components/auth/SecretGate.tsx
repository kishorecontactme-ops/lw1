"use client";
import React, { useEffect, useState } from "react";
import { getCookie, setCookie } from "../../lib/secretAuth";
import "./SecretGate.css";

export default function SecretGate() {
  const [verified, setVerified] = useState<boolean>(false);
  // show overlay immediately to avoid background flash
  const [show, setShow] = useState<boolean>(true);
  const [input, setInput] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const v = getCookie("site_secret_verified");
      if (v === "1") {
        setVerified(true);
      } else {
        setShow(true);
      }
    } catch (e) {
      setShow(true);
    }
  }, []);

  if (verified) return null;
  if (!show) return null;

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const expected = process.env.NEXT_PUBLIC_SITE_SECRET || "";
    if (!expected) {
      setError("No secret configured. Contact the site owner.");
      return;
    }
    if (input === expected) {
      setCookie("site_secret_verified", "1", 7);
      setVerified(true);
      setShow(false);
    } else {
      setError("Incorrect secret");
    }
  };

  return (
    <div className="sg-overlay" role="dialog" aria-modal="true">
      <div className="sg-modal">
        <h2 className="sg-title">Enter site access key</h2>
        <form onSubmit={submit} className="sg-form">
          <input
            className="sg-input"
            type="password"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Secret key"
            autoFocus
            aria-label="Secret key"
          />
          <div className="sg-actions">
            <button type="submit" className="sg-button">
              Unlock
            </button>
          </div>
          {error && <div className="sg-error">{error}</div>}
        </form>
      </div>
    </div>
  );
}
