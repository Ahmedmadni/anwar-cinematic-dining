const WHATSAPP = "https://wa.me/201120016502";

function messageLink(text: string) {
  return `${WHATSAPP}?text=${encodeURIComponent(text)}`;
}

export function orderRequestLink(rows: ReadonlyArray<{ name: string; qty: number }>, type: "delivery" | "pickup", estimatedTotal: number) {
  return messageLink([
    "طلب جديد من موقع أنوار المدينة (في انتظار التأكيد):",
    ...rows.map((row) => `- ${row.name} × ${row.qty}`),
    `الاستلام: ${type === "delivery" ? "توصيل منزلي" : "استلام من الفرع"}`,
    `الإجمالي التقديري: ${estimatedTotal} ج.م`,
    "يرجى تأكيد التوافر والسعر وتفاصيل الطلب.",
  ].join("\n"));
}

export type ReservationRequest = {
  name: string; phone: string; dateTime: string; guests: number; branch: string; notes: string;
};

export function reservationRequestLink(request: ReservationRequest) {
  return messageLink([
    "طلب حجز طاولة في أنوار المدينة (في انتظار التأكيد):",
    `الاسم: ${request.name}`,
    `رقم الهاتف: ${request.phone}`,
    `الموعد المطلوب: ${request.dateTime.replace("T", " ")}`,
    `عدد الأشخاص: ${request.guests}`,
    `الفرع: ${request.branch}`,
    ...(request.notes ? [`ملاحظات: ${request.notes}`] : []),
    "يرجى تأكيد التوافر والحجز.",
  ].join("\n"));
}
