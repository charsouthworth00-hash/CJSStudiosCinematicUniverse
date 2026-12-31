export async function onRequestPost({ request }) {
  const allowedOrigin = "https://cosmicfuturemovies-cosmicfuture.pages.dev";
  if (request.headers.get("Origin") !== allowedOrigin) {
    return Response.json({ error: "origin_not_allowed" }, { status: 403 });
  }

  const form = await request.formData();
  const clientId = form.get("client_id");
  if (clientId !== "Ov23liXiaKdmlwfy7l4Z") {
    return Response.json({ error: "invalid_client_id" }, { status: 400 });
  }

  const upstream = await fetch("https://github.com/login/device/code", {
    method: "POST",
    headers: { "Accept": "application/json", "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ client_id: clientId, scope: "public_repo" })
  });

  const body = await upstream.text();
  return new Response(body, {
    status: upstream.status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
  });
}
