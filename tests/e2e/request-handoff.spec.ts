import { test, expect } from "@playwright/test";

test("cart keeps items and renders pending WhatsApp order only", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("aam.lang", "ar");
    localStorage.setItem("anwar-cart-v1", JSON.stringify([{id:"k1",qty:2}]));
  });
  await page.goto("/cart");
  const handoff = page.getByRole("link", { name: "متابعة الطلب عبر واتساب" });
  await expect(handoff).toBeVisible();
  const link = new URL((await handoff.getAttribute("href"))!);
  expect(link.origin).toBe("https://wa.me");
  expect(link.searchParams.get("text")).toContain("× 2");
  expect(link.searchParams.get("text")).toContain("في انتظار التأكيد");
  await expect(page.getByText("لم يُرسل الطلب بعد.", {exact:false})).toBeVisible();
  await page.getByRole("button", {name:"استلام من الفرع"}).click();
  await expect(handoff).toHaveAttribute("href", /wa\.me/);
  const pickup = new URL((await handoff.getAttribute("href"))!);
  expect(pickup.searchParams.get("text")).toContain("استلام من الفرع");
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("anwar-cart-v1") || "[]"))).toEqual([{id:"k1",qty:2}]);
  await expect(page.getByText("تم استلام طلبك")).toHaveCount(0);
});

test("reservation prepares editable pending request with no external navigation", async ({ page }) => {
  await page.goto("/reservation");
  await expect(page.getByRole("button",{name:"مراجعة طلب الحجز"})).toBeEnabled();
  await page.getByLabel("الاسم", {exact:true}).fill("زائر اختبار");
  await page.getByLabel("رقم الهاتف").fill("0000000000");
  await page.getByLabel("التاريخ والوقت").fill("2099-12-30T18:00");
  await page.getByLabel("عدد الأشخاص").fill("3");
  await page.getByLabel("الفرع المفضل").selectOption({label:"السوق"});
  await page.getByLabel("ملاحظات (اختياري)").fill("ملاحظة اختبار");
  await expect(page.getByLabel("التاريخ والوقت")).toHaveValue("2099-12-30T18:00");
  await expect(page.getByLabel("الاسم", {exact:true})).toHaveValue("زائر اختبار");
  await page.getByRole("button",{name:"مراجعة طلب الحجز"}).click();
  await expect(page.getByText("طلب الحجز جاهز للمراجعة")).toBeVisible();
  await expect(page.getByText("تم الحجز بنجاح")).toHaveCount(0);
  const link = new URL((await page.getByRole("link",{name:"متابعة طلب الحجز عبر واتساب"}).getAttribute("href"))!);
  for(const value of ["زائر اختبار","3","السوق","ملاحظة اختبار","في انتظار التأكيد"]) expect(link.searchParams.get("text")).toContain(value);
  expect(page.url()).toContain("/reservation");
  await page.getByRole("button",{name:"تعديل الطلب"}).click();
  await expect(page.getByLabel("الاسم", {exact:true})).toHaveValue("زائر اختبار");
});
