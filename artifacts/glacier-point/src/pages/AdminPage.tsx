import { useState, useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { getGetSiteSettingsQueryKey } from "@workspace/api-client-react";

interface Settings {
  ceo_name: string;
  ceo_image: string | null;
  address_ny: string;
  address_ak: string;
  phone: string;
}

const API = (path: string) => `/api${path}`;

async function apiFetch(path: string, options?: RequestInit) {
  const res = await fetch(API(path), {
    credentials: "include",
    headers: { "Content-Type": "application/json", ...options?.headers },
    ...options,
  });
  return res;
}

export default function AdminPage() {
  const [loggedIn, setLoggedIn] = useState<boolean | null>(null);

  useEffect(() => {
    apiFetch("/admin/me")
      .then((r) => r.json())
      .then((d) => setLoggedIn(d.loggedIn))
      .catch(() => setLoggedIn(false));
  }, []);

  if (loggedIn === null) {
    return (
      <div className="min-h-screen bg-[#00263E] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#0097A9] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!loggedIn) return <LoginForm onSuccess={() => setLoggedIn(true)} />;
  return <AdminDashboard onLogout={() => setLoggedIn(false)} />;
}

function LoginForm({ onSuccess }: { onSuccess: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await apiFetch("/admin/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        onSuccess();
      } else {
        setError(data.error ?? "Login failed.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#00263E] flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-md p-10 shadow-2xl">
        <div className="mb-8">
          <p className="text-[#0097A9] font-bold uppercase tracking-widest text-xs mb-2">Admin Portal</p>
          <h1 className="text-[#00263E] font-serif text-3xl font-bold">Glacier Point</h1>
          <div className="h-1 w-12 bg-[#0097A9] mt-3" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-[#00263E] font-bold uppercase text-xs tracking-wider mb-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:border-[#0097A9]"
              placeholder="admin@example.com"
            />
          </div>
          <div>
            <label className="block text-[#00263E] font-bold uppercase text-xs tracking-wider mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:border-[#0097A9]"
              placeholder="••••••••"
            />
          </div>
          {error && (
            <p className="text-red-600 text-sm">{error}</p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#00263E] hover:bg-[#0097A9] text-white py-3 font-bold uppercase tracking-widest text-sm transition-colors disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}

function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const queryClient = useQueryClient();
  const [settings, setSettings] = useState<Settings | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    apiFetch("/admin/settings")
      .then((r) => r.json())
      .then((d) => {
        setSettings(d);
        setImagePreview(d.ceo_image ? `/api/storage${d.ceo_image}` : null);
      })
      .catch(() => {});
  }, []);

  async function handleImageSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setSaveMsg("");
    try {
      const urlRes = await apiFetch("/storage/uploads/request-url", {
        method: "POST",
        body: JSON.stringify({ name: file.name, size: file.size, contentType: file.type }),
      });
      if (!urlRes.ok) throw new Error("Failed to get upload URL");
      const { uploadURL, objectPath } = await urlRes.json();

      const uploadRes = await fetch(uploadURL, {
        method: "PUT",
        headers: { "Content-Type": file.type },
        body: file,
      });
      if (!uploadRes.ok) throw new Error("Upload failed");

      setSettings((prev) => prev ? { ...prev, ceo_image: objectPath } : prev);
      setImagePreview(`/api/storage${objectPath}`);
      setSaveMsg("Image uploaded — click 'Update Site' to save.");
    } catch (err: any) {
      setSaveMsg("Image upload failed: " + (err.message ?? "Unknown error"));
    } finally {
      setUploading(false);
    }
  }

  async function handleSave() {
    if (!settings) return;
    setSaving(true);
    setSaveMsg("");
    try {
      const res = await apiFetch("/admin/settings", {
        method: "PUT",
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (res.ok) {
        setSettings(data);
        queryClient.invalidateQueries({ queryKey: getGetSiteSettingsQueryKey() });
        setSaveMsg("✓ Site updated successfully.");
      } else {
        setSaveMsg(data.error ?? "Save failed.");
      }
    } catch {
      setSaveMsg("Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    await apiFetch("/admin/logout", { method: "POST" });
    onLogout();
  }

  if (!settings) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#0097A9] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <header className="bg-[#00263E] px-6 md:px-12 py-5 flex items-center justify-between">
        <div>
          <p className="text-[#0097A9] font-bold uppercase tracking-widest text-xs">Admin Portal</p>
          <h1 className="text-white font-serif text-xl font-bold mt-0.5">Glacier Point Engineering</h1>
        </div>
        <button
          onClick={handleLogout}
          className="text-gray-300 hover:text-white text-sm font-bold uppercase tracking-wider transition-colors"
        >
          Sign Out
        </button>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h2 className="text-[#00263E] font-serif text-3xl font-bold mb-2">Site Settings</h2>
          <div className="h-1 w-16 bg-[#0097A9]" />
          <p className="text-gray-500 mt-3 text-sm">Changes take effect immediately on the site once you click Update Site.</p>
        </div>

        <div className="bg-white border border-gray-100 shadow-sm p-8 space-y-8">

          {/* CEO Photo */}
          <div>
            <label className="block text-[#00263E] font-bold uppercase text-xs tracking-wider mb-4">
              CEO Photo
            </label>
            <div className="flex items-start gap-6">
              <div className="w-24 h-24 bg-[#00263E]/10 flex-shrink-0 overflow-hidden border border-gray-200">
                {imagePreview ? (
                  <img src={imagePreview} alt="CEO" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <img src="/team-marcus.png" alt="CEO (default)" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageSelect}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="bg-[#00263E] hover:bg-[#0097A9] text-white px-5 py-2.5 text-sm font-bold uppercase tracking-wider transition-colors disabled:opacity-60"
                >
                  {uploading ? "Uploading..." : "Choose Photo"}
                </button>
                <p className="text-gray-400 text-xs mt-2">JPG, PNG, or WebP. Recommended: square, at least 300×300px.</p>
              </div>
            </div>
          </div>

          {/* CEO Name */}
          <div>
            <label className="block text-[#00263E] font-bold uppercase text-xs tracking-wider mb-2">
              CEO Name
            </label>
            <input
              type="text"
              value={settings.ceo_name}
              onChange={(e) => setSettings({ ...settings, ceo_name: e.target.value })}
              className="w-full border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:border-[#0097A9]"
              placeholder="Full name"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-[#00263E] font-bold uppercase text-xs tracking-wider mb-2">
              Phone Number
            </label>
            <input
              type="text"
              value={settings.phone}
              onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
              className="w-full border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:border-[#0097A9]"
              placeholder="e.g. (555) 000-0000"
            />
          </div>

          {/* NY Address */}
          <div>
            <label className="block text-[#00263E] font-bold uppercase text-xs tracking-wider mb-2">
              New York Hub Address
            </label>
            <textarea
              value={settings.address_ny}
              onChange={(e) => setSettings({ ...settings, address_ny: e.target.value })}
              rows={2}
              className="w-full border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:border-[#0097A9] resize-none"
              placeholder={"2 Broadway\nNew York, NY 10004"}
            />
          </div>

          {/* AK Address */}
          <div>
            <label className="block text-[#00263E] font-bold uppercase text-xs tracking-wider mb-2">
              Alaska Hub Address
            </label>
            <textarea
              value={settings.address_ak}
              onChange={(e) => setSettings({ ...settings, address_ak: e.target.value })}
              rows={2}
              className="w-full border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:border-[#0097A9] resize-none"
            />
          </div>
        </div>

        {saveMsg && (
          <p className={`mt-4 text-sm font-medium ${saveMsg.startsWith("✓") ? "text-green-600" : "text-red-600"}`}>
            {saveMsg}
          </p>
        )}

        <button
          onClick={handleSave}
          disabled={saving}
          className="mt-6 bg-[#0097A9] hover:bg-[#007A8A] text-white px-10 py-4 font-bold uppercase tracking-widest text-sm transition-colors disabled:opacity-60 w-full"
        >
          {saving ? "Saving..." : "Update Site"}
        </button>
      </main>
    </div>
  );
}
