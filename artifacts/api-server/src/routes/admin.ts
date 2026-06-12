import { Router } from "express";
import { db } from "@workspace/db";
import { siteSettingsTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";
import { requireAdminAuth } from "../middlewares/adminAuth";

const router = Router();

const DEFAULT_SETTINGS = {
  ceo_name: "Marcus J. Haverford",
  ceo_image: null as string | null,
  address_ny: "2 Broadway\nNew York, NY 10004",
  address_ak: "2121 Peger Rd\nFairbanks, AK 99709",
  phone: "",
};

type SettingsKey = keyof typeof DEFAULT_SETTINGS;
const VALID_KEYS = Object.keys(DEFAULT_SETTINGS) as SettingsKey[];

async function getAllSettings(): Promise<typeof DEFAULT_SETTINGS> {
  const rows = await db.select().from(siteSettingsTable);
  const result = { ...DEFAULT_SETTINGS };
  for (const row of rows) {
    if (VALID_KEYS.includes(row.key as SettingsKey)) {
      (result as any)[row.key] = row.value === "__null__" ? null : row.value;
    }
  }
  return result;
}

router.post("/admin/login", async (req, res) => {
  const { email, password } = req.body ?? {};
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminEmail || !adminPassword) {
    return res.status(500).json({ error: "Admin credentials not configured." });
  }

  if (email !== adminEmail || password !== adminPassword) {
    return res.status(401).json({ error: "Invalid email or password." });
  }

  (req.session as any).adminLoggedIn = true;
  return res.json({ success: true });
});

router.post("/admin/logout", (req, res) => {
  req.session.destroy(() => {});
  return res.json({ success: true });
});

router.get("/admin/me", (req, res) => {
  const session = req.session as any;
  if (session?.adminLoggedIn === true) {
    return res.json({ loggedIn: true });
  }
  return res.json({ loggedIn: false });
});

router.get("/admin/settings", requireAdminAuth, async (req, res) => {
  try {
    const settings = await getAllSettings();
    return res.json(settings);
  } catch (err) {
    return res.status(500).json({ error: "Failed to load settings." });
  }
});

router.put("/admin/settings", requireAdminAuth, async (req, res) => {
  try {
    const { ceo_name, ceo_image, address_ny, address_ak, phone } = req.body ?? {};
    const updates: { key: string; value: string }[] = [];

    if (typeof ceo_name === "string") updates.push({ key: "ceo_name", value: ceo_name });
    if (ceo_image === null || typeof ceo_image === "string") {
      updates.push({ key: "ceo_image", value: ceo_image === null ? "__null__" : ceo_image });
    }
    if (typeof address_ny === "string") updates.push({ key: "address_ny", value: address_ny });
    if (typeof address_ak === "string") updates.push({ key: "address_ak", value: address_ak });
    if (typeof phone === "string") updates.push({ key: "phone", value: phone });

    for (const { key, value } of updates) {
      await db
        .insert(siteSettingsTable)
        .values({ key, value, updatedAt: new Date() })
        .onConflictDoUpdate({
          target: siteSettingsTable.key,
          set: { value, updatedAt: new Date() },
        });
    }

    const settings = await getAllSettings();
    return res.json(settings);
  } catch (err) {
    return res.status(500).json({ error: "Failed to save settings." });
  }
});

router.get("/settings", async (req, res) => {
  try {
    const settings = await getAllSettings();
    return res.json(settings);
  } catch (err) {
    return res.status(500).json({ error: "Failed to load settings." });
  }
});

export default router;
