import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MISSIONS, getMissionById } from "@/data/missions";
import { MissionDetail } from "@/components/missions/MissionDetail";

/** Prerender seluruh misi agar deployment statis di Vercel tanpa fungsi serverless. */
export function generateStaticParams() {
  return MISSIONS.map((m) => ({ id: m.id }));
}

export default async function MissionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const mission = getMissionById(id);

  if (!mission) {
    return (
      <div className="px-6 py-16 text-center">
        <p className="label-cap text-[0.6rem] text-stamp">404 · Misi tidak ditemukan</p>
        <h1 className="mt-3 font-display text-2xl font-800 text-ink">
          Misi dengan kode tersebut tidak ada
        </h1>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-mute">
          Kode misi mungkin sudah berubah. Kembali ke daftar misi untuk memilih misi lainnya.
        </p>
        <Link
          href="/missions"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-ink px-5 py-3 text-sm font-600 text-paper transition hover:bg-ink-mid"
        >
          <ArrowLeft size={15} /> Ke daftar misi
        </Link>
      </div>
    );
  }

  return <MissionDetail mission={mission} />;
}
