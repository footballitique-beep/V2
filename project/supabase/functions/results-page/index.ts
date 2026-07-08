import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const url = new URL(req.url);
    const pathParts = url.pathname.split("/");
    const resultId = pathParts[pathParts.length - 1];

    if (!resultId) {
      return new Response("Missing result ID", {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "text/plain" },
      });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_ANON_KEY") ?? ""
    );

    const { data, error } = await supabase
      .from("quiz_results")
      .select("results_data")
      .eq("id", resultId)
      .maybeSingle();

    if (error || !data) {
      return new Response("Result not found", {
        status: 404,
        headers: { ...corsHeaders, "Content-Type": "text/plain" },
      });
    }

    await supabase
      .from("quiz_results")
      .update({ view_count: supabase.rpc("increment", { row_id: resultId }) })
      .eq("id", resultId);

    const resultsData = data.results_data;
    const encodedResults = encodeURIComponent(JSON.stringify(resultsData));

    const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
    const ogImageUrl = `${supabaseUrl}/functions/v1/generate-og-image?results=${encodedResults}`;
    const shareUrl = `https://footballitique.fr/?r=${resultId}`;

    const html = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8" />
  <title>Mes résultats Footballitique - Découvrez ma vision du football</title>
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="description" content="Découvrez mes résultats du quiz Footballitique sur ma vision du football à travers 5 axes : Style de jeu, Éthique, Supportérisme, Modernité et Régulation." />

  <meta property="og:type" content="website" />
  <meta property="og:title" content="Mes résultats Footballitique" />
  <meta property="og:description" content="Découvrez ma vision du football à travers 5 axes : Style de jeu, Éthique, Supportérisme, Modernité et Régulation." />
  <meta property="og:image" content="${ogImageUrl}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:url" content="${shareUrl}" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Mes résultats Footballitique" />
  <meta name="twitter:description" content="Découvrez ma vision du football à travers 5 axes : Style de jeu, Éthique, Supportérisme, Modernité et Régulation." />
  <meta name="twitter:image" content="${ogImageUrl}" />

  <meta http-equiv="refresh" content="0;url=https://footballitique.fr/?r=${resultId}" />
  <script>
    window.location.href = "https://footballitique.fr/?r=${resultId}";
  </script>
</head>
<body>
  <p>Redirection vers vos résultats...</p>
  <p>Si vous n'êtes pas redirigé automatiquement, <a href="https://footballitique.fr/?r=${resultId}">cliquez ici</a>.</p>
</body>
</html>`;

    return new Response(html, {
      headers: {
        ...corsHeaders,
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch (error) {
    console.error("Error serving results page:", error);
    return new Response("Error loading results", {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "text/plain" },
    });
  }
});
