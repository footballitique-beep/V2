import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface AxisData {
  left: number;
  right: number;
  neutral: number;
}

interface QuizResults {
  "1": AxisData;
  "2": AxisData;
  "3": AxisData;
  "4": AxisData;
  "5": AxisData;
}

function calculatePercentage(axis: AxisData, side: 'left' | 'right'): number {
  const total = axis.left + axis.right + axis.neutral;
  if (total === 0) return 0;
  return Math.round((axis[side] / total) * 100);
}

function generateSVG(results: QuizResults): string {
  const axes = [
    { name: "Style de jeu", key: "1" as keyof QuizResults, color: "#3B82F6" },
    { name: "Éthique", key: "2" as keyof QuizResults, color: "#10B981" },
    { name: "Supportérisme", key: "3" as keyof QuizResults, color: "#F59E0B" },
    { name: "Modernité", key: "4" as keyof QuizResults, color: "#EF4444" },
    { name: "Régulation", key: "5" as keyof QuizResults, color: "#8B5CF6" },
  ];

  const width = 1200;
  const height = 630;
  const padding = 60;
  const barHeight = 50;
  const barSpacing = 20;
  const maxBarWidth = width - 2 * padding - 200;

  let yOffset = 150;

  const bars = axes.map((axis) => {
    const axisData = results[axis.key];
    const leftPercent = calculatePercentage(axisData, 'left');
    const rightPercent = calculatePercentage(axisData, 'right');
    const dominantPercent = Math.max(leftPercent, rightPercent);
    const barWidth = (dominantPercent / 100) * maxBarWidth;

    const bar = `
      <g>
        <text x="${padding}" y="${yOffset}" font-family="Inter, sans-serif" font-size="24" font-weight="600" fill="#1F2937">${axis.name}</text>
        <rect x="${padding + 150}" y="${yOffset - 30}" width="${maxBarWidth}" height="${barHeight}" rx="8" fill="#E5E7EB"/>
        <rect x="${padding + 150}" y="${yOffset - 30}" width="${barWidth}" height="${barHeight}" rx="8" fill="${axis.color}"/>
        <text x="${padding + 150 + maxBarWidth + 20}" y="${yOffset}" font-family="Inter, sans-serif" font-size="24" font-weight="700" fill="#1F2937">${dominantPercent}%</text>
      </g>
    `;

    yOffset += barHeight + barSpacing;
    return bar;
  }).join("");

  return `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${width}" height="${height}" fill="#F9FAFB"/>

      <text x="${width / 2}" y="80" font-family="Inter, sans-serif" font-size="48" font-weight="900" fill="#111827" text-anchor="middle">Footballitique</text>
      <text x="${width / 2}" y="115" font-family="Inter, sans-serif" font-size="20" fill="#6B7280" text-anchor="middle">Mes résultats du quiz</text>

      ${bars}

      <text x="${width / 2}" y="${height - 30}" font-family="Inter, sans-serif" font-size="18" fill="#9CA3AF" text-anchor="middle">footballitique.fr</text>
    </svg>
  `;
}

async function svgToPng(svg: string): Promise<Uint8Array> {
  const encoder = new TextEncoder();
  return encoder.encode(svg);
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const url = new URL(req.url);
    const resultsParam = url.searchParams.get("results");

    if (!resultsParam) {
      return new Response("Missing results parameter", {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "text/plain" },
      });
    }

    const results: QuizResults = JSON.parse(decodeURIComponent(resultsParam));

    const svg = generateSVG(results);

    return new Response(svg, {
      headers: {
        ...corsHeaders,
        "Content-Type": "image/svg+xml; charset=utf-8",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (error) {
    console.error("Error generating OG image:", error);
    return new Response("Error generating image", {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "text/plain" },
    });
  }
});
