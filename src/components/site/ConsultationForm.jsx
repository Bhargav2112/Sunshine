import React, { useState } from "react";
import { MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "./siteData";

const initialForm = { name: "", phone: "", age: "", gender: "", concern: "", mode: "", notes: "" };

export default function ConsultationForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "નામ જરૂરી છે";
    if (!/^\d{10}$/.test(form.phone.trim())) nextErrors.phone = "10 અંકનો ફોન નંબર લખો";
    if (!form.concern.trim()) nextErrors.concern = "હેલ્થ કન્સર્ન જરૂરી છે";
    if (!form.mode) nextErrors.mode = "કન્સલ્ટેશન મોડ પસંદ કરો";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSuccess(true);
      setForm(initialForm);
    }
  };

  const inputClass = "w-full border-0 border-b border-primary/20 bg-transparent px-0 py-4 text-lg text-primary placeholder:text-foreground/45 focus-visible:border-accent focus-visible:outline-none";

  return (
    <section id="booking" className="px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] border border-accent/20 bg-white shadow-[0_30px_100px_rgba(19,73,42,0.15)] lg:grid-cols-[0.85fr_1.15fr]">
        <div className="bg-primary p-8 text-primary-foreground md:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-accent">Book Consultation</p>
          <h2 className="mt-5 font-heading text-4xl leading-tight md:text-5xl">આજે જ આયુર્વેદિક સલાહ શરૂ કરો</h2>
          <p className="mt-6 text-lg leading-8 text-primary-foreground/75">તમારી સમસ્યા, ઉંમર અને જીવનશૈલી મુજબ યોગ્ય માર્ગદર્શન મેળવવા માટે ફોર્મ ભરો.</p>
          <a href={whatsappLink} target="_blank" rel="noreferrer" className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-accent px-6 font-bold text-primary shadow-xl transition hover:scale-105">
            <MessageCircle className="h-5 w-5" /> WhatsApp CTA
          </a>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-5 p-6 md:grid-cols-2 md:p-12" noValidate>
          <div>
            <input className={inputClass} placeholder="Name" value={form.name} onChange={(e) => updateField("name", e.target.value)} aria-label="Name" />
            {errors.name && <p className="mt-2 text-sm text-destructive">{errors.name}</p>}
          </div>
          <div>
            <input className={inputClass} placeholder="Phone" value={form.phone} onChange={(e) => updateField("phone", e.target.value)} aria-label="Phone" inputMode="numeric" />
            {errors.phone && <p className="mt-2 text-sm text-destructive">{errors.phone}</p>}
          </div>
          <input className={inputClass} placeholder="Age" value={form.age} onChange={(e) => updateField("age", e.target.value)} aria-label="Age" inputMode="numeric" />
          <select className={inputClass} value={form.gender} onChange={(e) => updateField("gender", e.target.value)} aria-label="Gender">
            <option value="">Gender</option><option>Female</option><option>Male</option><option>Other</option>
          </select>
          <div>
            <input className={inputClass} placeholder="Health Concern" value={form.concern} onChange={(e) => updateField("concern", e.target.value)} aria-label="Health Concern" />
            {errors.concern && <p className="mt-2 text-sm text-destructive">{errors.concern}</p>}
          </div>
          <div>
            <select className={inputClass} value={form.mode} onChange={(e) => updateField("mode", e.target.value)} aria-label="Preferred Consultation Mode">
              <option value="">Preferred Consultation Mode</option><option>Online</option><option>Offline</option>
            </select>
            {errors.mode && <p className="mt-2 text-sm text-destructive">{errors.mode}</p>}
          </div>
          <textarea className={`${inputClass} md:col-span-2`} rows="4" placeholder="Additional Notes" value={form.notes} onChange={(e) => updateField("notes", e.target.value)} aria-label="Additional Notes" />
          {success && <p className="rounded-2xl bg-secondary p-4 text-lg font-semibold text-primary md:col-span-2">આભાર! તમારી વિનંતી મળી ગઈ છે. અમારી ટીમ જલ્દી સંપર્ક કરશે.</p>}
          <Button type="submit" className="h-14 rounded-full bg-primary text-lg text-primary-foreground shadow-xl shadow-primary/20 hover:bg-primary/90 md:col-span-2">
            <Send className="mr-2 h-5 w-5" /> Submit Consultation Request
          </Button>
        </form>
      </div>
    </section>
  );
}