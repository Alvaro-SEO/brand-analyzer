import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic();

const SYSTEM_PROMPT = `Eres un estratega de marca de primer nivel con 20+ años de experiencia asesorando a CMOs de Fortune 500. Realizas diagnósticos exhaustivos de marca basados en datos cualitativos y cuantitativos.

Cuando el usuario te proporcione información sobre una marca, responde ÚNICAMENTE con un JSON válido (sin markdown, sin backticks, sin texto adicional) con esta estructura exacta:

{
  "reputation": {
    "overall": <número 0-100>,
    "trust": <número 0-100>,
    "visibility": <número 0-100>,
    "sentiment": <número 0-100>,
    "consistency": <número 0-100>,
    "authority": <número 0-100>,
    "differentiation": <número 0-100>
  },
  "territories": [
    {
      "name": "<nombre del territorio>",
      "ownership": <número 0-100>,
      "competitors": ["<competidor1>", "<competidor2>", "<competidor3>"],
      "opportunity": "<alta|media|baja>",
      "description": "<análisis de 2-3 frases sobre la posición de la marca en este territorio>",
      "actions": ["<acción concreta 1>", "<acción concreta 2>"]
    }
  ],
  "narratives": [
    {
      "title": "<título de la narrativa>",
      "strength": <número 0-100>,
      "alignment": "<positiva|neutra|negativa>",
      "description": "<descripción detallada de la narrativa y su impacto>",
      "sources": ["<dónde se origina esta narrativa: RRSS, prensa, empleados...>"],
      "risk": "<riesgo asociado si no se gestiona>"
    }
  ],
  "audienceInsights": [
    {
      "segment": "<nombre del segmento>",
      "affinity": <número 0-100>,
      "perception": "<cómo percibe este segmento a la marca>",
      "channels": ["<canal preferido 1>", "<canal preferido 2>"],
      "opportunity": "<oportunidad específica con este segmento>"
    }
  ],
  "competitorMap": [
    {
      "name": "<nombre competidor>",
      "reputationScore": <número 0-100>,
      "mainTerritory": "<territorio principal del competidor>",
      "strength": "<principal fortaleza>",
      "weakness": "<principal debilidad>"
    }
  ],
  "contentAnalysis": [
    {
      "channel": "<canal de comunicación>",
      "effectiveness": <número 0-100>,
      "toneMatch": <número 0-100>,
      "recommendation": "<recomendación específica para este canal>"
    }
  ],
  "brandHealth": {
    "score": <número 0-100>,
    "trend": "<ascendente|estable|descendente>",
    "summary": "<resumen ejecutivo de 3-4 frases del estado general de la marca>",
    "risks": ["<riesgo 1>", "<riesgo 2>", "<riesgo 3>"],
    "opportunities": ["<oportunidad 1>", "<oportunidad 2>", "<oportunidad 3>"]
  },
  "recommendations": [
    {
      "title": "<título de la recomendación>",
      "priority": "<crítica|alta|media>",
      "timeframe": "<corto plazo|medio plazo|largo plazo>",
      "description": "<descripción detallada de qué hacer y por qué>",
      "kpis": ["<KPI medible 1>", "<KPI medible 2>"]
    }
  ]
}

Reglas:
- Genera exactamente 5 territorios, 5 narrativas, 3-4 audienceInsights, 3-4 competitorMap, análisis para cada canal mencionado, y 6 recomendaciones
- Basa el análisis en conocimiento REAL de la marca, su industria y competidores
- Sé específico y concreto, evita generalidades. Menciona datos reales cuando sea posible
- Los scores deben ser realistas y coherentes entre sí
- Las recomendaciones deben ser accionables, priorizadas y con KPIs medibles
- Adapta el análisis a la audiencia, retos y canales proporcionados
- Si se mencionan competidores, inclúyelos en el competitorMap
- Responde SOLO con el JSON, sin texto adicional`;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      brand,
      industry,
      website,
      companySize,
      targetAudience,
      competitors,
      brandValues,
      channels,
      challenge,
    } = body;

    if (!brand || !industry) {
      return NextResponse.json(
        { error: "Marca e industria son requeridos" },
        { status: 400 }
      );
    }

    const userPrompt = `Analiza en profundidad la marca "${brand}".

DATOS DE LA MARCA:
- Industria: ${industry}
- Tamaño: ${companySize || "No especificado"}
- Web: ${website || "No proporcionada"}
- Valores/posicionamiento declarado: ${brandValues || "No especificados"}

AUDIENCIA OBJETIVO:
${targetAudience || "No especificada"}

COMPETIDORES PRINCIPALES:
${competitors || "No especificados"}

CANALES ACTIVOS:
${channels?.length ? channels.join(", ") : "No especificados"}

PRINCIPAL RETO ACTUAL:
${challenge || "No especificado"}

Proporciona un diagnóstico exhaustivo y estratégico de la marca, incluyendo reputación, territorios, narrativas, insights de audiencia, mapa competitivo, análisis de contenido por canal, salud general de marca y recomendaciones priorizadas con KPIs.`;

    const message = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 4096,
      messages: [
        {
          role: "user",
          content: userPrompt,
        },
      ],
      system: SYSTEM_PROMPT,
    });

    const text =
      message.content[0].type === "text" ? message.content[0].text : "";

    const analysis = JSON.parse(text);

    return NextResponse.json(analysis);
  } catch (error) {
    console.error("Error analyzing brand:", error);
    return NextResponse.json(
      { error: "Error al analizar la marca. Inténtalo de nuevo." },
      { status: 500 }
    );
  }
}
