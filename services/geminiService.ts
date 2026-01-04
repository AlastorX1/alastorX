
import { GoogleGenAI, Type } from "@google/genai";
import { Product } from "../types";

export class GeminiService {
  private static ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

  static async searchSuppliers(query: string): Promise<Product[]> {
    const prompt = `Act as a global dropshipping supplier database. Search for products related to: "${query}". 
    Return a list of 6 high-potential products. 
    For each product, include realistic supplier names, costs, selling prices, and an estimated delivery time (e.g. "5-8 business days").`;

    const response = await this.ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              description: { type: Type.STRING },
              price: { type: Type.NUMBER },
              cost: { type: Type.NUMBER },
              category: { type: Type.STRING },
              supplier: { type: Type.STRING },
              estimatedDelivery: { type: Type.STRING }
            },
            required: ["name", "description", "price", "cost", "category", "supplier", "estimatedDelivery"]
          }
        }
      }
    });

    const products: any[] = JSON.parse(response.text || "[]");
    return products.map((p, index) => ({
      ...p,
      id: `prod-${Date.now()}-${index}`,
      imageUrl: `https://picsum.photos/seed/${encodeURIComponent(p.name)}/400/300`,
      stockStatus: 'In Stock'
    }));
  }

  static async generateProductImage(productName: string): Promise<string | null> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: `High-quality professional studio photography of ${productName}, clean white background, commercial lighting, 4k` }]
        },
        config: { imageConfig: { aspectRatio: "1:1" } }
      });

      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
      return null;
    } catch (error) {
      console.error("AI Image error", error);
      return null;
    }
  }

  static async getStrategicInsights(salesData: any): Promise<string> {
    const response = await this.ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyse ces données de vente : ${JSON.stringify(salesData)}. Donne 2 conseils courts et percutants pour un vendeur en dropshipping (en français).`
    });
    return response.text || "Continuez vos efforts, les ventes sont stables.";
  }

  static async generateMarketingCopy(productName: string, features: string): Promise<string> {
    const response = await this.ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Crée une légende publicitaire courte et vendeuse pour ce produit : ${productName}. Points clés : ${features}.`
    });
    return response.text || "Découvrez notre nouveau produit exceptionnel !";
  }
}
