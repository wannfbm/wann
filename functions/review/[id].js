// wann.ca/review/<id>: the page where a client watches a WannCuts edit and leaves comments.
import { PAGE } from "../../review-lib/page.js";

export function onRequestGet({ params }) {
  if (!/^[A-Za-z0-9_-]{6,40}$/.test(params.id || "")) return new Response("Not found", { status: 404 });
  return new Response(PAGE, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
      "x-robots-tag": "noindex, nofollow",
      "referrer-policy": "no-referrer",
    },
  });
}
