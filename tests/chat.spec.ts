import { expect, test } from "@playwright/test";

test("chat greets on the home page, sends a message and survives an error", async ({ page }) => {
  let sent: Record<string, string> = {};
  await page.route("**/api/chat", async (route) => {
    const body = route.request().postDataJSON();
    if (body.text === "break") return route.fulfill({ status: 502, json: { ok: false } });
    sent = body;
    return route.fulfill({ json: { ok: true, token: "t1", replies: ["We know brokerages well. What is slow today?"] } });
  });
  await page.goto("/");
  const teaser = page.locator(".chat-teaser");
  await expect(teaser).toBeVisible({ timeout: 15000 });
  await teaser.getByRole("button").first().click();
  await page.getByRole("button", { name: "We are a brokerage" }).click();
  await expect(page.getByText("What is slow today?")).toBeVisible();
  expect(sent.opening).toMatch(/^Good /);
  await page.getByLabel("Your message").fill("break");
  await page.keyboard.press("Enter");
  await expect(page.getByText("Sorry, I cannot answer right now")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.goto("/contact");
  await page.getByRole("button", { name: "Chat with us" }).click();
  await expect(page.getByText("What is slow today?")).toBeVisible();
});

test("the contact form stays on the page after sending", async ({ page, context }) => {
  await page.route("**/api/contact", (route) => route.fulfill({ json: { ok: true, leadId: 1 } }));
  await page.goto("/contact");
  await page.locator("#contact-name").fill("Test Person");
  await page.locator("#contact-email").fill("test@example.com");
  await page.locator("#contact-message").fill("Just a test message");
  await page.getByRole("button", { name: /Send Message/ }).click();
  await expect(page.getByText("Message sent")).toBeVisible();
  expect(page.url()).toContain("/contact");
  expect(context.pages()).toHaveLength(1);
});
