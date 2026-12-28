import { describe, expect, test } from "bun:test";
import { orderRequestLink, reservationRequestLink } from "../../src/lib/request-handoff";
import { assistantRequestSchema } from "../../src/lib/assistant-request";

describe("Explicit restaurant request handoff", () => {
  test("order draft preserves line items, delivery choice and estimated total", () => {
    const url = new URL(orderRequestLink([{name: "كشري", qty: 2}], "delivery", 125));
    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe("/201120016502");
    const msg = url.searchParams.get("text")!;
    expect(msg).toContain("كشري × 2");
    expect(msg).toContain("توصيل منزلي");
    expect(msg).toContain("الإجمالي التقديري: 125");
    expect(msg).toContain("في انتظار التأكيد");
  });
  test("pickup request is distinct from delivery", () => {
    const url = new URL(orderRequestLink([{name: "كشري", qty: 1}], "pickup", 50));
    expect(url.searchParams.get("text")).toContain("استلام من الفرع");
  });
  test("reservation draft preserves entered details without claiming confirmation", () => {
    const url = new URL(reservationRequestLink({name: "زائر اختبار", phone: "0000000000", dateTime:"2099-12-30T18:00", guests:3, branch:"السوق", notes:"A&B"}));
    expect(url.origin).toBe("https://wa.me");
    const msg = url.searchParams.get("text")!;
    for(const value of ["زائر اختبار", "0000000000", "2099-12-30 18:00", "3", "السوق", "A&B", "في انتظار التأكيد"]) expect(msg).toContain(value);
  });
});
describe("Assistant request validation", () => {
  test("valid user/assistant messages are accepted", () => {
    expect(assistantRequestSchema.safeParse({messages:[{role:"assistant", content:"مرحبا"},{role:"user",content:"المنيو"}],lang:"ar"}).success).toBe(true);
  });
  test("client-supplied system role, empty and oversized input is rejected", () => {
    for(const messages of [[{role:"system",content:"test"}],[{role:"user",content:""}],[{role:"user",content:"x".repeat(2001)}],Array.from({length:13},()=>({role:"user",content:"test"}))]) {
      expect(assistantRequestSchema.safeParse({messages}).success).toBe(false);
    }
  });
});
