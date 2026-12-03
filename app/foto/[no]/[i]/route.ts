import { getDoc } from "@/lib/fsRest";

/** İlan fotoğrafı: Firestore "ilanlar/{no}/foto/{i}" belgesindeki sıkıştırılmış JPEG'i sunar */
export async function GET(_req: Request, ctx: { params: Promise<{ no: string; i: string }> }) {
  const { no, i } = await ctx.params;
  if (!/^\d{1,12}$/.test(no) || !/^\d{1,2}$/.test(i)) return new Response("Bulunamadı", { status: 404 });
  const d = await getDoc<{ data?: string }>(`ilanlar/${no}/foto/${i}`, 3600);
  const m = d?.data?.match(/^data:image\/jpeg;base64,(.+)$/);
  if (!m) return Response.redirect(new URL("/ilan/fotograf-yok.jpg", _req.url), 302);
  const buf = Buffer.from(m[1], "base64");
  return new Response(buf, {
    headers: {
      "Content-Type": "image/jpeg",
      "Content-Length": String(buf.length),
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
