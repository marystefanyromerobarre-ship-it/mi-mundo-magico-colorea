import { afterEach, expect, it } from "vitest";
import { buildCheckoutUrl } from "@/lib/checkout";

afterEach(() => sessionStorage.clear());

it("uses the confirmed Hotmart offer and checkout mode while preserving tracking", () => {
  sessionStorage.setItem("mmc_tracking", JSON.stringify({ utm_source: "instagram" }));
  const url = new URL(buildCheckoutUrl());
  expect(url.origin + url.pathname).toBe("https://pay.hotmart.com/Q108805769H");
  expect(url.searchParams.get("off")).toBe("7vvk8uqi");
  expect(url.searchParams.get("checkoutMode")).toBe("10");
  expect(url.searchParams.get("utm_source")).toBe("instagram");
});