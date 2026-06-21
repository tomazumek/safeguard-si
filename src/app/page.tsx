import {
  AlertTriangle,
  Bell,
  Camera,
  Droplets,
  Flame,
  LockKeyhole,
  Radio,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import {
  cameras,
  events,
  galleryImages,
  modules,
  sensorSummary,
} from "@/lib/demo-data";

const statusStyle = {
  online: "border-emerald-200 bg-emerald-50 text-emerald-700",
  warning: "border-orange-200 bg-orange-50 text-orange-700",
  offline: "border-slate-200 bg-slate-100 text-slate-600",
};

export default function Home() {
  const activeCamera = cameras[0];
  const activeEvents = events.filter((event) => event.status !== "zakljuceno");

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-white/10 bg-slate-950/95 px-5 py-6 xl:block">
        <div className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-lg bg-orange-500 text-white">
            <ShieldCheck size={24} />
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.22em] text-orange-300">
              SafeGuard SI
            </p>
            <p className="text-sm text-slate-400">Operativni nadzor</p>
          </div>
        </div>

        <nav className="mt-10 space-y-2 text-sm">
          {["Dashboard", "Kamere", "Dogodki", "Galerija", "Admin"].map(
            (item, index) => (
              <a
                className={`flex items-center rounded-lg px-3 py-3 transition ${
                  index === 0
                    ? "bg-white text-slate-950"
                    : "text-slate-300 hover:bg-white/10"
                }`}
                href={`#${item.toLowerCase()}`}
                key={item}
              >
                {item}
              </a>
            ),
          )}
        </nav>

        <div className="absolute bottom-6 left-5 right-5 rounded-lg border border-orange-400/30 bg-orange-500/10 p-4">
          <p className="text-sm font-semibold text-orange-200">
            Testni nacin RTSP
          </p>
          <p className="mt-2 text-xs leading-5 text-slate-300">
            Prikaz trenutno uporablja demo pretok. Produkcijski RTSP se navadno
            pretvori v HLS/WebRTC prek varnega strežnika.
          </p>
        </div>
      </aside>

      <section className="xl:pl-72">
        <header className="border-b border-white/10 bg-slate-950/90 px-5 py-5 backdrop-blur md:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-orange-300">
                safeguard.tomo.si
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white md:text-4xl">
                Zgodnje zaznavanje pozarov, dima in poplav
              </h1>
            </div>
            <div className="flex flex-wrap gap-3">
              <span className="rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">
                Sistem aktiven
              </span>
              <span className="rounded-lg border border-orange-400/30 bg-orange-400/10 px-4 py-3 text-sm text-orange-100">
                {activeEvents.length} odprta dogodka
              </span>
            </div>
          </div>
        </header>

        <div className="grid gap-6 px-5 py-6 md:px-8 2xl:grid-cols-[1fr_380px]">
          <div className="space-y-6">
            <section
              className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
              id="dashboard"
            >
              <MetricCard
                icon={<Camera size={20} />}
                label="Aktivne kamere"
                value={`${cameras.filter((camera) => camera.status === "online").length}/${cameras.length}`}
                tone="blue"
              />
              <MetricCard
                icon={<Flame size={20} />}
                label="Tveganje pozara"
                value="Srednje"
                tone="orange"
              />
              <MetricCard
                icon={<Droplets size={20} />}
                label="Vodostaji"
                value={`${sensorSummary.normal}/${sensorSummary.total} OK`}
                tone="blue"
              />
              <MetricCard
                icon={<Bell size={20} />}
                label="Obvestila"
                value="Pripravljeno"
                tone="white"
              />
            </section>

            <section className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
              <div className="rounded-lg border border-white/10 bg-white p-4 text-slate-950 shadow-2xl shadow-slate-950/30">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-orange-600">
                      Live pogled
                    </p>
                    <h2 className="text-xl font-semibold">
                      {activeCamera.name}
                    </h2>
                  </div>
                  <span className="w-fit rounded-full bg-slate-950 px-3 py-1 text-xs font-medium text-white">
                    RTSP test
                  </span>
                </div>

                <div className="mt-4 overflow-hidden rounded-lg bg-slate-950">
                  <div className="relative aspect-video">
                    <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(15,23,42,0.35),rgba(249,115,22,0.18)),url('https://images.unsplash.com/photo-1519567770579-c2fc5436bcf9?auto=format&fit=crop&w=1400&q=80')] bg-cover bg-center" />
                    <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-black/55 px-3 py-1 text-xs font-medium text-white">
                      <span className="size-2 rounded-full bg-red-500" />
                      LIVE DEMO
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 rounded-lg bg-black/60 p-4 text-white backdrop-blur">
                      <p className="font-medium">{activeCamera.location}</p>
                      <p className="mt-1 text-sm text-slate-200">
                        {activeCamera.streamUrl}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-white/10 bg-white p-5 text-slate-950">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">Moduli v pripravi</h2>
                  <Radio className="text-orange-600" size={22} />
                </div>
                <div className="mt-5 space-y-3">
                  {modules.map((module) => (
                    <div
                      className="rounded-lg border border-slate-200 p-4"
                      key={module.name}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-medium">{module.name}</p>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                          {module.phase}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {module.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section
              className="grid gap-6 lg:grid-cols-[1fr_1.15fr]"
              id="kamere"
            >
              <div className="rounded-lg border border-white/10 bg-white p-5 text-slate-950">
                <h2 className="text-xl font-semibold">Seznam kamer</h2>
                <div className="mt-5 space-y-3">
                  {cameras.map((camera) => (
                    <div
                      className="rounded-lg border border-slate-200 p-4"
                      key={camera.id}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-medium">{camera.name}</p>
                          <p className="mt-1 text-sm text-slate-600">
                            {camera.location}
                          </p>
                        </div>
                        <span
                          className={`rounded-full border px-3 py-1 text-xs font-medium ${statusStyle[camera.status]}`}
                        >
                          {camera.statusLabel}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="rounded-lg border border-white/10 bg-white p-5 text-slate-950"
                id="dogodki"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">Evidenca dogodkov</h2>
                  <AlertTriangle className="text-orange-600" size={22} />
                </div>
                <div className="mt-5 overflow-hidden rounded-lg border border-slate-200">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-100 text-slate-600">
                      <tr>
                        <th className="px-4 py-3 font-medium">Cas</th>
                        <th className="px-4 py-3 font-medium">Tip</th>
                        <th className="px-4 py-3 font-medium">Lokacija</th>
                        <th className="px-4 py-3 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {events.map((event) => (
                        <tr key={`${event.time}-${event.type}`}>
                          <td className="px-4 py-3 text-slate-600">
                            {event.time}
                          </td>
                          <td className="px-4 py-3 font-medium">
                            {event.type}
                          </td>
                          <td className="px-4 py-3 text-slate-600">
                            {event.location}
                          </td>
                          <td className="px-4 py-3">
                            <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-medium text-orange-700">
                              {event.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          </div>

          <aside className="space-y-6">
            <section
              className="rounded-lg border border-white/10 bg-white p-5 text-slate-950"
              id="galerija"
            >
              <h2 className="text-xl font-semibold">Galerija slik</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 2xl:grid-cols-1">
                {galleryImages.map((image) => (
                  <figure
                    className="overflow-hidden rounded-lg border border-slate-200"
                    key={image.title}
                  >
                    <Image
                      alt={image.title}
                      className="h-40 w-full object-cover"
                      height={320}
                      src={image.url}
                      width={600}
                    />
                    <figcaption className="p-3">
                      <p className="font-medium">{image.title}</p>
                      <p className="mt-1 text-sm text-slate-600">
                        {image.caption}
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>

            <section
              className="rounded-lg border border-white/10 bg-white p-5 text-slate-950"
              id="admin"
            >
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-lg bg-slate-950 text-white">
                  <LockKeyhole size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-semibold">Admin prijava</h2>
                  <p className="text-sm text-slate-600">Supabase Auth ready</p>
                </div>
              </div>
              <form className="mt-5 space-y-4">
                <label className="block text-sm font-medium">
                  E-posta
                  <input
                    className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-3 outline-none ring-orange-500 transition focus:ring-2"
                    placeholder="admin@safeguard.tomo.si"
                    type="email"
                  />
                </label>
                <label className="block text-sm font-medium">
                  Geslo
                  <input
                    className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-3 outline-none ring-orange-500 transition focus:ring-2"
                    placeholder="••••••••"
                    type="password"
                  />
                </label>
                <button
                  className="w-full rounded-lg bg-orange-600 px-4 py-3 font-semibold text-white transition hover:bg-orange-700"
                  type="button"
                >
                  Prijava v nadzorno plosco
                </button>
              </form>
            </section>
          </aside>
        </div>
      </section>
    </main>
  );
}

function MetricCard({
  icon,
  label,
  tone,
  value,
}: {
  icon: ReactNode;
  label: string;
  tone: "blue" | "orange" | "white";
  value: string;
}) {
  const tones = {
    blue: "bg-slate-900 text-white border-white/10",
    orange: "bg-orange-600 text-white border-orange-300/40",
    white: "bg-white text-slate-950 border-white",
  };

  return (
    <div className={`rounded-lg border p-5 ${tones[tone]}`}>
      <div className="flex items-center justify-between">
        <span className="text-current/75">{label}</span>
        {icon}
      </div>
      <p className="mt-5 text-3xl font-semibold tracking-tight">{value}</p>
    </div>
  );
}
