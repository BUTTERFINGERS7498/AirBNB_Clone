"use client";

import { useEffect, useState, type FormEvent } from "react";
import { readIdentity, writeIdentity, type IdentityRecord } from "@/lib/identity";
import { readSession } from "@/lib/session";

const ID_TYPES = ["Aadhaar", "Passport", "Driving licence"];

export default function IdentityClient() {
  const [record, setRecord] = useState<IdentityRecord | null>(null);
  const [ready, setReady] = useState(false);
  const [legalName, setLegalName] = useState("");
  const [idType, setIdType] = useState(ID_TYPES[0]);
  const [fileName, setFileName] = useState("");

  useEffect(() => {
    const saved = readIdentity();
    const session = readSession();
    setRecord(saved);
    setLegalName(saved?.legalName || session?.name || "");
    setReady(true);
  }, []);

  function submit(event: FormEvent) {
    event.preventDefault();
    const name = legalName.trim();
    if (name.length < 2 || !fileName) return;
    const next: IdentityRecord = {
      status: "verified",
      legalName: name,
      idType,
      verifiedAt: new Date().toISOString(),
    };
    writeIdentity(next);
    setRecord(next);
  }

  if (!ready) return null;

  if (record) {
    return (
      <section className="identity-card">
        <p className="identity-badge">Identity verified</p>
        <h1>{record.legalName}</h1>
        <p>
          {record.idType} checked on {new Date(record.verifiedAt).toLocaleDateString("en-IN")}. This demo keeps the
          result in this browser and does not send the document anywhere.
        </p>
        <button
          type="button"
          className="text-btn"
          onClick={() => {
            writeIdentity(null);
            setRecord(null);
            setFileName("");
          }}
        >
          Remove verification
        </button>
      </section>
    );
  }

  return (
    <form className="host-form identity-card" onSubmit={submit}>
      <h1>Verify your identity</h1>
      <p className="muted">
        Airbnb asks for a government ID before you host or, in some places, before you book. This copy of that step
        marks you verified on this device only. The photo never leaves the browser.
      </p>
      <label>
        Legal name
        <input value={legalName} onChange={(event) => setLegalName(event.target.value)} required minLength={2} />
      </label>
      <label>
        ID type
        <select value={idType} onChange={(event) => setIdType(event.target.value)}>
          {ID_TYPES.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </label>
      <label>
        Front of ID
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          required
          onChange={(event) => setFileName(event.target.files?.[0]?.name ?? "")}
        />
      </label>
      <div className="form-actions">
        <button type="submit" className="primary-btn" disabled={!fileName || legalName.trim().length < 2}>
          Submit
        </button>
      </div>
    </form>
  );
}
