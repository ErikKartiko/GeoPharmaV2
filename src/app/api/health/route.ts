/**
 * Endpoint kesehatan untuk deployment (Vercel / platform preview).
 * GeoPharma Quest tidak membutuhkan database — seluruh progres disimpan di LocalStorage.
 */
export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json({
    ok: true,
    app: "geopharma-quest",
    storage: "localStorage",
    timestamp: new Date().toISOString(),
  });
}
