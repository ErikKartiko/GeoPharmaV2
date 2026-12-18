"use client";

import Link from "next/link";
import {
  Compass,
  Database,
  FlaskConical,
  GitBranch,
  Layers,
  MapPinned,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { LOCATIONS } from "@/data/locations";
import { MISSIONS } from "@/data/missions";
import { formatCoord } from "@/lib/game-engine";

const STEPS = [
  {
    t: "Eksplorasi geografis",
    d: "Pemain memilih titik pada peta interaktif dan membaca konteks lokasi simulasi.",
  },
  {
    t: "Skenario kontekstual",
    d: "Situasi farmasi realistis dijelaskan beserta tujuan dan langkah misi.",
  },
  {
    t: "Pengambilan keputusan",
    d: "Pemain menjawab tiga soal pilihan ganda — jawaban terkunci setelah dipilih.",
  },
  {
    t: "Umpan balik",
    d: "Koreksi, jawaban benar, dan penjelasan edukatif tampil langsung.",
  },
  {
    t: "Refleksi belajar",
    d: "Ringkasan dan pertanyaan refleksi menutup setiap misi.",
  },
];

export default function AboutPage() {
  return (
    <div className="px-4 py-5 sm:px-6 sm:py-6">
      {/* hero */}
      <section className="relative overflow-hidden rounded-lg border border-ink/30 bg-ink text-paper">
        <img
          src="/images/field-desk.jpg"
          alt="Meja kerja lapangan: peta lipat, kaca pembesar, blister obat, dan buku catatan"
          className="absolute inset-0 h-full w-full object-cover object-right opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/92 to-ink/45" />
        <div className="rule-grid-dark absolute inset-0" aria-hidden />

        <div className="relative max-w-2xl px-5 py-9 sm:px-8 sm:py-12">
          <span className="label-cap rounded-sm bg-stamp px-2 py-1 text-[0.55rem] text-white">
            Bagian 06 · Tentang
          </span>
          <h1 className="mt-4 font-display text-3xl font-800 leading-[1.08] tracking-tight sm:text-4xl">
            GeoPharma Quest
          </h1>
          <p className="label-cap mt-3 text-[0.55rem] text-sea-light">
            Gim edukasi farmasi berbasis lokasi · prototipe penelitian
          </p>
          <p className="mt-4 text-sm leading-[1.75] text-paper/80">
            GeoPharma Quest menggabungkan Sistem Informasi Geografis, pembelajaran kontekstual,
            dan gamifikasi ke dalam satu alur permainan. Mahasiswa farmasi menjelajahi peta,
            menghadapi situasi pengobatan nyata, mengambil keputusan, lalu menerima penjelasan
            edukatif atas setiap jawaban.
          </p>
        </div>
      </section>

      <div className="mt-5 grid gap-4 lg:grid-cols-12">
        {/* alur pembelajaran */}
        <section className="lg:col-span-7">
          <div className="mb-3 flex items-center gap-3">
            <h2 className="font-display text-lg font-800 tracking-tight text-ink">
              Rancangan urutan belajar
            </h2>
            <span className="h-px flex-1 bg-rule" />
          </div>
          <ol className="card-sheet overflow-hidden">
            {STEPS.map((s, i) => (
              <li
                key={s.t}
                className="flex gap-4 border-b border-rule px-4 py-4 last:border-0"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-sm bg-ink font-mono text-[0.75rem] font-600 text-paper tnum">
                  {i + 1}
                </span>
                <div>
                  <p className="font-display text-[0.98rem] font-700 text-ink">{s.t}</p>
                  <p className="mt-1 text-[0.84rem] leading-relaxed text-mute">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="card-sheet mt-4 px-4 py-4">
            <p className="flex items-center gap-2 label-cap text-[0.55rem] text-sea">
              <FlaskConical size={13} /> Akurasi konten
            </p>
            <p className="mt-2 text-[0.86rem] leading-[1.75] text-ink">
              Seluruh materi ditulis dalam bahasa Indonesia yang dapat diakses oleh mahasiswa
              farmasi tingkat sarjana dan bertumpu pada prinsip penggunaan obat yang rasional,
              penggunaan antibiotik yang bertanggung jawab, dan literasi informasi kesehatan.
              Aplikasi ini <strong className="font-600">tidak memberikan diagnosis atau
              rekomendasi terapi pribadi</strong>.
            </p>
          </div>
        </section>

        {/* teknologi + disclaimer */}
        <aside className="space-y-4 lg:col-span-5">
          <div className="card-sheet overflow-hidden">
            <div className="flex items-center gap-2 bg-ink px-4 py-2.5 text-paper">
              <Layers size={13} className="text-sea-light" />
              <span className="label-cap text-[0.55rem] text-sea-light">Rancangan teknis</span>
            </div>
            <ul className="divide-y divide-rule">
              {[
                ["Next.js App Router + TypeScript", "halaman statis, siap Vercel"],
                ["Leaflet + React Leaflet + OSM", "peta dimuat dinamis tanpa SSR"],
                ["LocalStorage", "progres tersimpan di peramban"],
                ["Tanpa API key & tanpa backend", "seluruh permainan berjalan di klien"],
                ["Tailwind CSS + Lucide", "antarmuka responsif dan aksesibel"],
              ].map(([a, b]) => (
                <li key={a} className="flex items-start gap-3 px-4 py-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sea" />
                  <span>
                    <span className="block text-[0.85rem] font-600 text-ink">{a}</span>
                    <span className="label-cap block text-[0.5rem] text-mute">{b}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-stamp/45 bg-[#fff7f2] px-4 py-4">
            <p className="flex items-center gap-2 label-cap text-[0.55rem] text-stamp">
              <ShieldAlert size={13} /> Penafian penting
            </p>
            <p className="mt-2 text-[0.84rem] leading-[1.75] text-ink">
              Aplikasi ini adalah <strong className="font-600">simulasi pendidikan</strong> dan
              tidak menggantikan konsultasi medis atau farmasis profesional. Seluruh lokasi pada
              peta adalah titik simulasi fiktif di sekitar Jember dan bukan fasilitas nyata.
            </p>
          </div>

          <div className="rounded-lg border border-rule bg-white px-4 py-4">
            <p className="flex items-center gap-2 label-cap text-[0.55rem] text-mute">
              <GitBranch size={13} /> Progres & data
            </p>
            <p className="mt-2 text-[0.84rem] leading-[1.75] text-mute">
              Nama, XP, status misi, skor, dan lencana disimpan pada LocalStorage peramban.
              Gunakan tombol <span className="font-600 text-ink">reset</span> di bilah atas untuk
              menghapus seluruh progres.
            </p>
          </div>
        </aside>
      </div>

      {/* daftar titik simulasi */}
      <section className="mt-6">
        <div className="mb-3 flex items-center gap-3">
          <h2 className="font-display text-lg font-800 tracking-tight text-ink">
            Titik simulasi & misi
          </h2>
          <span className="h-px flex-1 bg-rule" />
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {LOCATIONS.map((l, i) => (
            <Link
              key={l.id}
              href={`/missions/${MISSIONS[i].id}`}
              className="card-sheet px-4 py-4 transition hover:-translate-y-0.5 hover:border-ink/30 hover:shadow-[0_8px_20px_rgba(11,37,69,0.10)]"
            >
              <div className="flex items-center gap-2">
                <span className="label-cap text-[0.55rem] text-stamp">{l.code}</span>
                <span className="label-cap ml-auto text-[0.5rem] text-mute">Simulasi</span>
              </div>
              <p className="mt-2 font-display text-[0.96rem] font-700 leading-snug text-ink">
                {l.name}
              </p>
              <p className="label-cap mt-1 text-[0.52rem] text-sea">{l.categoryLabel}</p>
              <p className="mt-2 font-mono text-[0.68rem] tnum text-mute">
                {formatCoord(l.coordinates)}
              </p>
            </Link>
          ))}

          <div className="flex flex-col justify-center rounded-lg border border-dashed border-rule bg-paper-2/50 px-4 py-5 text-center">
            <Sparkles size={18} className="mx-auto text-stamp" />
            <p className="mt-2 text-[0.82rem] leading-relaxed text-mute">
              Lima misi · 15 soal · maksimum 250 XP.
            </p>
            <Link
              href="/map"
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-md bg-ink px-4 py-2.5 text-[0.8rem] font-600 text-paper transition hover:bg-ink-mid"
            >
              <MapPinned size={14} /> Buka peta
            </Link>
          </div>
        </div>
      </section>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 rounded-md border border-rule bg-white px-5 py-3 text-sm font-600 text-ink transition hover:bg-paper-2"
        >
          <Compass size={16} /> Kembali ke dashboard
        </Link>
        <span className="label-cap flex items-center px-1 text-[0.55rem] text-mute">
          <Database size={12} className="mr-1.5" /> Data disimpan lokal · tanpa server
        </span>
      </div>
    </div>
  );
}
