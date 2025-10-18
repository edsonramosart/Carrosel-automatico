import { GoogleGenAI, Type } from "@google/genai";
import type { GeneratedCarouselData } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const schema = {
  type: Type.OBJECT,
  properties: {
    title: {
      type: Type.STRING,
      description: "Um título curto, cativante e envolvente para todo o carrossel, com no máximo 10 palavras.",
    },
    slides: {
      type: Type.ARRAY,
      description: "Uma matriz de 4 objetos, para os slides 2 a 5.",
      items: {
        type: Type.OBJECT,
        properties: {
          heading: {
            type: Type.STRING,
            description: "Um título conciso para o slide (máximo de 7 palavras).",
          },
          summary: {
            type: Type.STRING,
            description: "Um resumo de um ponto-chave do artigo, com no máximo 3 frases. Mantenha-o fácil de ler e envolvente.",
          },
        },
        required: ["heading", "summary"],
      },
    },
  },
  required: ["title", "slides"],
};

export const generateCarouselContent = async (articleUrl: string): Promise<GeneratedCarouselData> => {
  try {
    // Step 1: Summarize the article from the URL using Google Search grounding
    const summaryPrompt = `
      Forneça um resumo conciso e detalhado do conteúdo encontrado na seguinte URL.
      Extraia os pontos-chave e as informações mais importantes.

      URL: ${articleUrl}
    `;

    const summaryResponse = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: summaryPrompt,
        config: {
            tools: [{googleSearch: {}}],
        },
    });

    const articleSummary = summaryResponse.text;
    
    if (!articleSummary) {
        throw new Error("Não foi possível obter um resumo do link fornecido.");
    }

    // Step 2: Generate the structured carousel content from the summary
    const carouselPrompt = `
      Com base no resumo do artigo a seguir, gere conteúdo para um carrossel de mídia social de 5 slides.
      A saída deve ser um objeto JSON que corresponda ao esquema fornecido.

      Resumo do Artigo:
      ---
      ${articleSummary}
      ---
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: carouselPrompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
      },
    });

    const jsonText = response.text.trim();
    const parsedData = JSON.parse(jsonText) as GeneratedCarouselData;

    if (!parsedData.title || !Array.isArray(parsedData.slides) || parsedData.slides.length === 0) {
        throw new Error("A resposta da IA não está no formato esperado.");
    }

    return parsedData;

  } catch (error)
  {
    console.error("Erro ao chamar a API Gemini:", error);
    if (error instanceof Error) {
        throw new Error(`Não foi possível gerar conteúdo do carrossel: ${error.message}`);
    }
    throw new Error("Não foi possível gerar conteúdo do carrossel. Verifique o console para mais detalhes.");
  }
};
