import { getStore } from "@netlify/blobs";
export default async (req) => {
  const text = await req.text();
  if (text.length > 900000) return new Response("{}", { status: 413 });
  let d; try { d = JSON.parse(text); } catch { return new Response("{}", { status: 400 }); }
  const id = crypto.randomUUID().replace(/-/g, "").slice(0, 10);
  const clean = {};
  for (const k of ["occ","item","to","from","msg","q","a","photo"]) clean[k] = String(d[k] || "").slice(0, k==="photo" ? 850000 : 1000);
  if (clean.photo && !clean.photo.startsWith("data:image/")) clean.photo = "";
  await getStore("gifts").setJSON(id, clean);
  return Response.json({ id });
};
export const config = { path: "/api/save" };
