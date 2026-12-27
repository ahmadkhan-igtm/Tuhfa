import { getStore } from "@netlify/blobs";
export default async (req) => {
  const id = new URL(req.url).searchParams.get("id") || "";
  if (!/^[a-f0-9]{10}$/.test(id)) return new Response("{}", { status: 404 });
  const d = await getStore("gifts").get(id, { type: "json" });
  if (!d) return new Response("{}", { status: 404 });
  return Response.json(d);
};
export const config = { path: "/api/get" };
