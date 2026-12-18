"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Compass, MapPinned, Sparkles } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { useGame } from "@/lib/game-context";
import { DEFAULT_NAME } from "@/lib/storage";
import { levelInfoForXp } from "@/lib/scoring";

export default function LandingPage() {
  const { profile, hydrated, setName } = useGame();
  const [draft, setDraft] = useState("");
  const router = useRouter();

  const isNew = !hydrated || profile.name === DEFAULT_NAME;
  const level = levelInfoForXp(hydrated ? profile.xp : 0);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (draft.trim()) setName(draft);
    router.push("/dashboard");
  };

  return (
    <div className="relative overflow-hidden">
      <section className="relative">
        <img
          src="/images/paper-contour.jpg"
          alt=""
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-60"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-paper/70 via-paper/85 to-paper" />
        <div className="paper-grid pointer-events-none absolute inset-0" aria-hidden />

        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="text-ink">
                <Logo size={34} />
              </span>
              <div>
                <p className="font-display text-base font-800 leading-none tracking-tight text-ink">
                  GeoPharma Quest
                </p>
                <p className="label-cap mt-1 text-[0.55rem] text-sea">
                  Edukasi farmasi · berbasis lokasi
                </p>
              </div>
            </div>

            <h1 className="mt-7 font-display text-[clamp(2.4rem,7vw,4.5rem)] font-800 leading-[0.98] tracking-[-0.03em] text-ink">
              Jelajahi peta.
              <br />
              Selesaikan misi.
              <br />
              <span className="text-stamp">Pahami obat.</span>
            </h1>

            <p className="mt-5 max-w-xl text-[0.95rem] leading-[1.8] text-mute">
              Gim edukasi serius yang menghubungkan konteks geografis dengan situasi farmasi
              nyata: penyimpanan obat di rumah, penggunaan obat yang rasional, kesadaran antibiotik,
              swamedikasi, dan literasi informasi obat — semuanya di sekitar Jember, Jawa Timur.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/map"
                className="group flex items-center gap-2.5 rounded-md bg-stamp px-6 py-4 text-sm font-700 text-white shadow-[0_12px_30px_rgba(232,106,51,0.28)] transition hover:brightness-105"
              >
                <Compass size={18} />
                Mulai Eksplorasi
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/about"
                className="flex items-center gap-2.5 rounded-md border border-ink/25 bg-white px-6 py-4 text-sm font-600 text-ink transition hover:bg-paper-2"
              >
                <Sparkles size={16} className="text-sea" />
                Tentang aplikasi
              </Link>
            </div>
          </div>

          {/* kartu pengenalan nama */}
          <div className="lg:col-span-5">
            <div className="card-sheet overflow-hidden shadow-[0_20px_50px_rgba(11,37,69,0.12)]">
              <div className="flex items-center gap-2 bg-ink px-4 py-3 text-paper">
                <MapPinned size={14} className="text-sea-light" />
                <span className="label-cap text-[0.55rem] text-sea-light">Kartu pemain</span>
                <span className="label-cap ml-auto text-[0.55rem] text-paper/70">Langkah 01</span>
              </div>

              <div className="px-5 py-5">
                {isNew ? (
                  <>
                    <h2 className="font-display text-xl font-800 leading-tight text-ink">
                      Masukkan nama tampilan
                    </h2>
                    <p className="mt-2 text-[0.85rem] leading-relaxed text-mute">
                      Nama ini hanya disimpan pada peramban Anda dan dapat diubah kapan saja. Bila
                      dilewati, profil <span className="font-600 text-ink">{DEFAULT_NAME}</span>{" "}
                      akan digunakan.
                    </p>

                    <form onSubmit={submit} className="mt-5">
                      <label
                        htmlFor="player-name"
                        className="label-cap block text-[0.55rem] text-mute"
                      >
                        Nama tampilan
                      </label>
                      <input
                        id="player-name"
                        value={draft}
                        maxLength={40}
                        onChange={(e) => setDraft(e.target.value)}
                        placeholder="mis. Naya Apoteker"
                        className="mt-1.5 w-full rounded-md border border-rule bg-white px-3.5 py-3 text-[0.95rem] text-ink outline-none transition focus:border-sea"
                      />
                      <button
                        type="submit"
                        className="mt-3 flex w-full items-center justify-center gap-2 rounded-md bg-ink px-4 py-3.5 text-sm font-700 text-paper transition hover:bg-ink-mid"
                      >
                        {draft.trim() ? "Simpan & lanjutkan" : "Lanjutkan sebagai tamu"}
                        <ArrowRight size={15} />
                      </button>
                    </form>
                  </>
                ) : (
                  <>
                    <h2 className="font-display text-xl font-800 leading-tight text-ink">
                      Selamat datang kembali
                    </h2>
                    <p className="mt-2 text-[0.85rem] leading-relaxed text-mute">
                      Progres Anda tersimpan di peramban ini dan akan dilanjutkan.
                    </p>

                    <dl className="mt-5 divide-y divide-rule border-y border-rule">
                      <div className="flex items-center justify-between py-3">
                        <dt className="text-[0.85rem] text-mute">Pemain</dt>
                        <dd className="font-mono text-[0.85rem] font-600 text-ink">
                          {profile.name}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between py-3">
                        <dt className="text-[0.85rem] text-mute">Total XP</dt>
                        <dd className="font-mono text-[0.85rem] font-600 tnum text-stamp">
                          {profile.xp}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between py-3">
                        <dt className="text-[0.85rem] text-mute">Level</dt>
                        <dd className="font-mono text-[0.85rem] font-600 tnum text-ink">
                          {level.level} · {level.label.split("—")[1]?.trim()}
                        </dd>
                      </div>
                    </dl>

                    <Link
                      href="/dashboard"
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-md bg-stamp px-4 py-3.5 text-sm font-700 text-white transition hover:brightness-105"
                    >
                      Masuk ke dashboard <ArrowRight size={15} />
                    </Link>
                    <button
                      onClick={() => setName(DEFAULT_NAME)}
                      className="mt-3 w-full text-center text-[0.78rem] font-600 text-mute transition hover:text-ink"
                    >
                      Mulai dari awal dengan nama tamu
                    </button>
                  </>
                )}
              </div>
            </div>

            <p className="mt-3 px-1 text-[0.74rem] leading-relaxed text-mute">
              Simulasi pendidikan. Tidak menggantikan konsultasi medis atau farmasis profesional.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
