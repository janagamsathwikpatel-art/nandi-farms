"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Pencil, UserRound } from "lucide-react";
import NandiHeader from "@/components/NandiHeader";
import { nandiFarmFonts } from "@/components/nandiFarmFonts";
import { emptyProfile, hasDeliveryDetails, readCustomerProfile, saveCustomerProfile, type CustomerProfile } from "@/lib/customerProfile";
import "./profile.css";

export default function ProfilePage() {
  const [profile, setProfile] = useState<CustomerProfile>(emptyProfile);
  const [draft, setDraft] = useState<CustomerProfile>(emptyProfile);
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const current = readCustomerProfile();
      setProfile(current);
      setDraft(current);
      setEditing(!hasDeliveryDetails(current));
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const update = (field: keyof CustomerProfile, value: string) => setDraft((current) => ({ ...current, [field]: value }));
  const save = (event: React.FormEvent) => {
    event.preventDefault();
    const next = {
      name: draft.name.trim(),
      phone: draft.phone.trim(),
      email: draft.email.trim(),
      address: draft.address.trim(),
    };
    saveCustomerProfile(next);
    setProfile(next);
    setDraft(next);
    setEditing(false);
    setSaved(true);
  };

  return <main className={`profile-page ${nandiFarmFonts}`}>
    <NandiHeader />
    <div className="profile-content">
      <Link className="profile-back" href="/checkout"><ArrowLeft size={17} /> Basket</Link>
      <div className="profile-title"><span>MY ACCOUNT</span><h1>Customer details</h1><p>Your contact and delivery details stay ready for your basket.</p></div>
      <section className="profile-card" aria-label="Customer details">
        <div className="profile-card-heading"><div className="profile-avatar"><UserRound size={25} /></div><div><h2>My details</h2><p>Contact and delivery address</p></div>{!editing && <button type="button" onClick={() => { setEditing(true); setSaved(false); }}><Pencil size={16} /> Edit</button>}</div>
        {editing ? <form className="profile-form" onSubmit={save}>
          <label>Full name<input value={draft.name} onChange={(event) => update("name", event.target.value)} autoComplete="name" required /></label>
          <label>Mobile number<input value={draft.phone} onChange={(event) => update("phone", event.target.value)} type="tel" inputMode="tel" pattern="[0-9+()\-\s]{8,20}" autoComplete="tel" required /></label>
          <label>Email address <span>(optional)</span><input value={draft.email} onChange={(event) => update("email", event.target.value)} type="email" autoComplete="email" /></label>
          <label>Delivery address<textarea value={draft.address} onChange={(event) => update("address", event.target.value)} autoComplete="street-address" placeholder="House / Flat No., Street, Area, City – Pincode" required /></label>
          <div className="profile-form-actions"><button className="profile-save" type="submit">Save details <ArrowRight size={17} /></button>{hasDeliveryDetails(profile) && <button className="profile-cancel" type="button" onClick={() => { setDraft(profile); setEditing(false); }}>Cancel</button>}</div>
        </form> : <dl className="profile-info"><div><dt>Full name</dt><dd>{profile.name}</dd></div><div><dt>Mobile number</dt><dd>{profile.phone}</dd></div><div><dt>Email address</dt><dd>{profile.email || "Not added"}</dd></div><div><dt>Delivery address</dt><dd>{profile.address}</dd></div></dl>}
      </section>
      {saved && <p className="profile-saved" role="status">Your details have been saved on this device.</p>}
      <Link className="profile-basket-link" href="/checkout">View your basket <ArrowRight size={18} /></Link>
    </div>
  </main>;
}
