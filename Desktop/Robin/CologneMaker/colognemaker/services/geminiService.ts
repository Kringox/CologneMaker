
import { GoogleGenAI, Type } from "@google/genai";
import { Oil, NoteType, Recipe, Concentration, UserProfile } from "../types";

// Note: GoogleGenAI instance is now created within each function to ensure it uses the latest API key from the environment.

const SYSTEM_INSTRUCTION = `Du bist ein weltklasse Parfümeur-KI-Assistent. Dein Wissen umfasst IFRA-Standards, Rohstoff-Chemie und Duft-Ästhetik. Deine Sprache ist elegant, fachkundig und inspirierend. Deine Rezepte sind immer balanciert.`;

export const analyzeInventory = async (oils: Oil[]) => {
  if (!oils || oils.length === 0) {
    return {
      recommendations: ["Bergamotte (Kopf)", "Lavendel (Herz)", "Sandelholz (Basis)"],
      possibleDupe: "Keine Daten",
      seasonalTrend: "Frische, molekulare Düfte sind zeitlos."
    };
  }

  const oilList = oils.map(o => `${o.name} (${o.type})`).join(', ');
  // Always create a new instance before making an API call to ensure the most up-to-date API key is used.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Inventar: ${oilList}. 
    Gib 3 Kaufempfehlungen, ein mögliches Dupe und einen Trend.`,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
          possibleDupe: { type: Type.STRING },
          seasonalTrend: { type: Type.STRING }
        }
      }
    }
  });
  return JSON.parse(response.text);
};

export const generateDupeRecipe = async (perfumeName: string, availableOils: Oil[]) => {
  const oilNames = availableOils.map(o => o.name).join(', ');
  // Always create a new instance before making an API call to ensure the most up-to-date API key is used.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Analysiere "${perfumeName}". Nutze: ${oilNames}.`,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          originalNotes: { type: Type.ARRAY, items: { type: Type.STRING } },
          recipeName: { type: Type.STRING },
          ingredients: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                oilName: { type: Type.STRING },
                percentage: { type: Type.NUMBER },
                isMissing: { type: Type.BOOLEAN }
              }
            }
          },
          matchingScore: { type: Type.NUMBER },
          description: { type: Type.STRING },
          scores: {
             type: Type.OBJECT,
             properties: {
               balance: { type: Type.NUMBER },
               longevity: { type: Type.NUMBER },
               projection: { type: Type.NUMBER }
             }
          }
        }
      }
    }
  });
  return JSON.parse(response.text);
};

export const generateScentFromText = async (description: string, availableOils: Oil[], profile: UserProfile) => {
  const oilNames = availableOils.map(o => o.name).join(', ');
  // Always create a new instance before making an API call to ensure the most up-to-date API key is used.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Vibe: "${description}". Stil: ${profile.style}. Lager: ${oilNames}.`,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          ingredients: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                oilName: { type: Type.STRING },
                percentage: { type: Type.NUMBER }
              }
            }
          },
          description: { type: Type.STRING },
          scores: {
            type: Type.OBJECT,
            properties: {
              balance: { type: Type.NUMBER },
              longevity: { type: Type.NUMBER },
              projection: { type: Type.NUMBER }
            }
          },
          season: { type: Type.STRING },
          tags: { type: Type.ARRAY, items: { type: Type.STRING } }
        }
      }
    }
  });
  return JSON.parse(response.text);
};

export const analyzeRecipeBalance = async (recipe: any, allOils: Oil[]) => {
  const details = recipe.ingredients.map((i: any) => {
    const oil = allOils.find(o => o.id === i.oilId || o.name === i.oilName);
    return `${oil?.name || i.oilName} (${oil?.type || 'Unbekannt'}): ${i.percentage}%`;
  }).join(', ');

  // Always create a new instance before making an API call to ensure the most up-to-date API key is used.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Formel: ${details}. Analysiere Balance, Warnungen und Optimierung.`,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          analysis: { type: Type.STRING },
          warnings: { type: Type.ARRAY, items: { type: Type.STRING } },
          distribution: {
            type: Type.OBJECT,
            properties: {
              top: { type: Type.NUMBER },
              heart: { type: Type.NUMBER },
              base: { type: Type.NUMBER }
            }
          },
          score: { type: Type.NUMBER },
          suggestions: { type: Type.ARRAY, items: { type: Type.STRING } }
        }
      }
    }
  });
  return JSON.parse(response.text);
};
