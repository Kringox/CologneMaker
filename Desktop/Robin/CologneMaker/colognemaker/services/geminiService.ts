
import { GoogleGenAI, Type } from "@google/genai";
import { Oil, NoteType, Recipe, Concentration, UserProfile } from "../types";

// Always use the process.env.API_KEY directly as a named parameter.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeInventory = async (oils: Oil[]) => {
  const oilList = oils.map(o => `${o.name} (${o.type})`).join(', ');
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze my perfume oil inventory: ${oilList}. Suggest 3 oils I should buy next to complete a standard palette, 1 unique dupe I can almost make, and a current seasonal trend recommendation.`,
    config: {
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
  // Use .text property directly
  return JSON.parse(response.text);
};

export const generateDupeRecipe = async (perfumeName: string, availableOils: Oil[]) => {
  const oilNames = availableOils.map(o => o.name).join(', ');
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `The user wants to create a dupe for "${perfumeName}". 
    The available oils are: ${oilNames}.
    1. Identify the key notes of ${perfumeName}.
    2. Create a recipe using ONLY available oils if possible, or suggest the most critical missing ones.
    3. Provide percentages adding up to 100% (fragrance concentrate part).`,
    config: {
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
          description: { type: Type.STRING }
        }
      }
    }
  });
  // Use .text property directly
  return JSON.parse(response.text);
};

export const generateScentFromText = async (description: string, availableOils: Oil[], profile: UserProfile) => {
  const oilNames = availableOils.map(o => o.name).join(', ');
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Create a perfume recipe based on this description: "${description}".
    User style: ${profile.style}, Goal: ${profile.goal}, Complexity: ${profile.complexityLevel}.
    Available oils: ${oilNames}.
    Provide a balanced formula with Top, Heart, and Base notes.`,
    config: {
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
  // Use .text property directly
  return JSON.parse(response.text);
};

export const analyzeRecipeBalance = async (recipe: any, allOils: Oil[]) => {
  const details = recipe.ingredients.map((i: any) => {
    const oil = allOils.find(o => o.id === i.oilId || o.name === i.oilName);
    return `${oil?.name || i.oilName} (${oil?.type || 'Unknown'}): ${i.percentage}%`;
  }).join(', ');

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Analyze the balance of this perfume formula: ${details}. Check for overdoses, note distribution (Top/Heart/Base), and overall longevity expectations. Suggest improvements.`,
    config: {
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
  // Use .text property directly
  return JSON.parse(response.text);
};
