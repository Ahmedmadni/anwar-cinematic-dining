import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Calendar, Users, Phone, User } from "lucide-react";
import { reservationRequestLink, type ReservationRequest } from "@/lib/request-handoff";

export const Route = createFileRoute("/reservation")({
  head: () => ({
    meta: [
      { title: "احجز طاولتك | أنوار المدينة" },
      { name: "description", content: "احجز طاولتك في أنوار المدينة — تجربة عشاء مصرية فاخرة." },
      { property: "og:title", content: "احجز طاولتك | أنوار المدينة" },
      { property: "og:description", content: "احجز طاولتك في أنوار المدينة — تجربة عشاء مصرية فاخرة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ReservationPage,
});

function ReservationPage() {
  const [request, setRequest] = useState<ReservationRequest | null>(null);
  const [error, setError] = useState("");
  const [preview, setPreview] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const draft = {
      name: String(data.get("name") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      dateTime: String(data.get("dateTime") || ""),
      guests: Number(data.get("guests")),
      branch: String(data.get("branch") || ""),
      notes: String(data.get("notes") || "").trim(),
    };
    if (!draft.name || !draft.phone || !draft.branch || !Number.isInteger(draft.guests) || draft.guests < 1 || draft.guests > 20 || !Number.isFinite(Date.parse(draft.dateTime)) || Date.parse(draft.dateTime) <= Date.now()) {
      setError("راجع بيانات الطلب واختر موعدًا مستقبليًا صحيحًا.");
      return;
    }
    setError("");
    setRequest(draft);
    setPreview(true);
  }

  return (
    <main className="pt-28 pb-24 px-5 md:px-8 min-h-screen">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <div className="text-[11px] tracking-[0.4em] text-[var(--gold)] mb-3">حجز طاولة</div>
          <h1 className="font-poster text-4xl md:text-5xl">تجربة عشاء كاملة</h1>
          <p className="text-muted-foreground mt-4">اختر موعدك وأرسل طلب الحجز للمطعم؛ الحجز حسب التوافر وبعد تأكيد الفرع.</p>
        </div>

        {preview && request ? (
          <div className="glass-strong rounded-3xl p-10 text-center">
            <h2 className="font-poster text-3xl mb-2">طلب الحجز جاهز للمراجعة</h2>
            <p className="text-muted-foreground mb-6">لم يتم إرسال الطلب أو تأكيد الحجز بعد. عند المتابعة ستُفتح رسالة واتساب تحتوي على البيانات التي أدخلتها؛ أرسلها بنفسك وانتظر تأكيد المطعم.</p>
            <p className="mb-6">{request.branch} — {request.dateTime.replace("T", " ")} — {request.guests} أشخاص</p>
            <a href={reservationRequestLink(request)} target="_blank" rel="noopener noreferrer" className="block w-full py-4 rounded-xl bg-gradient-gold text-[oklch(0.1_0.012_40)] font-bold shadow-gold">
              متابعة طلب الحجز عبر واتساب
            </a>
            <button type="button" onClick={() => setPreview(false)} className="mt-4 underline">تعديل الطلب</button>
          </div>
        ) : (
          <form method="post" onSubmit={submit} className="glass-strong rounded-3xl p-6 md:p-8 space-y-4">
            <Field icon={User} label="الاسم">
              <input required name="name" defaultValue={request?.name} maxLength={100} type="text" className="form-input" placeholder="اسمك الكريم" />
            </Field>
            <Field icon={Phone} label="رقم الهاتف">
              <input required name="phone" defaultValue={request?.phone} maxLength={30} type="tel" className="form-input" placeholder="01x xxxx xxxx" />
            </Field>
            <div className="grid md:grid-cols-2 gap-4">
              <Field icon={Calendar} label="التاريخ والوقت">
                <input required name="dateTime" defaultValue={request?.dateTime} type="datetime-local" className="form-input" />
              </Field>
              <Field icon={Users} label="عدد الأشخاص">
                <input required name="guests" type="number" min={1} max={20} defaultValue={request?.guests ?? 2} className="form-input" />
              </Field>
            </div>
            <Field icon={User} label="الفرع المفضل">
              <select required name="branch" defaultValue={request?.branch} className="form-input">
                <option>الفرع الرئيسي — شارع الجمهورية</option>
                <option>كورنيش النيل</option>
                <option>السوق</option>
                <option>المحطة</option>
              </select>
            </Field>
            <Field icon={User} label="ملاحظات (اختياري)">
              <textarea name="notes" defaultValue={request?.notes} maxLength={500} rows={3} className="form-input resize-none" placeholder="مكان تفضله، مناسبة خاصة..." />
            </Field>
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            <button type="submit" disabled={!ready} className="w-full py-4 disabled:opacity-60 rounded-xl bg-gradient-gold text-[oklch(0.1_0.012_40)] font-bold shadow-gold hover:scale-[1.02] transition-transform">
              مراجعة طلب الحجز
            </button>
          </form>
        )}
      </div>

      <style>{`
        .form-input {
          width: 100%;
          background: color-mix(in oklab, var(--background) 60%, transparent);
          border: 1px solid var(--border);
          border-radius: 0.75rem;
          padding: 0.85rem 1rem;
          color: var(--foreground);
          font-family: var(--font-body);
          text-align: start;
          outline: none;
          transition: border-color .2s, box-shadow .2s;
        }
        .form-input:focus { border-color: var(--ring); box-shadow: 0 0 0 3px color-mix(in oklab, var(--ring) 25%, transparent); }
        .form-input::placeholder { color: var(--muted-foreground); opacity: 0.8; }
        /* Force LTR for numeric/phone inputs so digits and separators render correctly, but keep visual alignment at line-start */
        input[type="tel"].form-input,
        input[type="number"].form-input,
        input[type="datetime-local"].form-input { direction: ltr; text-align: start; }
        [dir="rtl"] input[type="tel"].form-input,
        [dir="rtl"] input[type="number"].form-input,
        [dir="rtl"] input[type="datetime-local"].form-input { text-align: right; }
      `}</style>
    </main>
  );
}

function Field({ icon: Icon, label, children }: { icon: React.ComponentType<{ className?: string }>; label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="inline-flex items-center gap-2 text-xs tracking-[0.2em] text-[var(--gold)] mb-2">
        <Icon className="h-3.5 w-3.5" /> {label}
      </span>
      {children}
    </label>
  );
}