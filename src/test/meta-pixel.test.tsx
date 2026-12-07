import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, expect, it } from "vitest";
import { Analytics, CookieSettingsButton } from "@/components/landing/Analytics";
import { META_PIXEL_ID } from "@/config/site";
import { readChoice } from "@/lib/consent";

type Fbq = ((...args: unknown[]) => void) & { queue: unknown[][] };

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  (window as Window & { consentAskEverywhere?: boolean }).consentAskEverywhere = true;
});

it("usa exactamente el píxel proporcionado por la propietaria", () => {
  expect(META_PIXEL_ID).toBe("1648508270359317");
});

it("no carga Meta antes de aceptar y revoca el permiso publicitario al retirarlo", async () => {
  render(<><Analytics /><CookieSettingsButton /></>);
  expect((window as Window & { fbq?: Fbq }).fbq).toBeUndefined();
  expect(await screen.findByRole("dialog")).toBeVisible();
  expect((window as Window & { fbq?: Fbq }).fbq).toBeUndefined();

  fireEvent.click(screen.getByRole("button", { name: "Rechazar todas" }));
  expect(readChoice("advertising")).toBe("denied");
  expect((window as Window & { fbq?: Fbq }).fbq).toBeUndefined();

  fireEvent.click(screen.getByRole("button", { name: "Configuración de cookies" }));
  fireEvent.click(screen.getByRole("switch", { name: "Publicidad, proporcionada por Meta" }));
  fireEvent.click(screen.getByRole("button", { name: "Guardar preferencias" }));
  await waitFor(() => expect((window as Window & { fbq?: Fbq }).fbq).toBeDefined());
  const fbq = (window as Window & { fbq?: Fbq }).fbq!;
  expect(fbq.queue).toContainEqual(["init", "1648508270359317", {}, { agent: "lovable" }]);
  expect(fbq.queue).toContainEqual(["track", "PageView"]);
  expect(document.getElementById("meta-pixel")).not.toBeNull();

  fireEvent.click(screen.getByRole("button", { name: "Configuración de cookies" }));
  fireEvent.click(screen.getByRole("switch", { name: "Publicidad, proporcionada por Meta" }));
  fireEvent.click(screen.getByRole("button", { name: "Guardar preferencias" }));

  await waitFor(() => expect(readChoice("advertising")).toBe("denied"));
  expect(fbq.queue.at(-1)).toEqual(["consent", "revoke"]);
});
