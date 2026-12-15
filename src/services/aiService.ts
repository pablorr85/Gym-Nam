/**
 * AI Service for Food Recognition and Scale OCR.
 * 
 * Instructions:
 * Set your API keys in your environment variables (.env):
 * EXPO_PUBLIC_GEMINI_API_KEY="your-gemini-key"
 * or
 * EXPO_PUBLIC_OPENAI_API_KEY="your-openai-key"
 * 
 * Or paste your key directly into the constants below.
 */

import { env } from '@/config/env';

export const GEMINI_API_KEY = env.geminiApiKey;
export const OPENAI_API_KEY = env.openAiApiKey;

export interface FoodAnalysisResult {
  title: string;
  items: {
    name: string;
    grams: number;
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
  }[];
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFats: number;
  confidenceNotes: string;
}

export interface ScaleAnalysisResult {
  weight: number;
  bmr: number;
  bodyFat?: number;
  muscleMass?: number;
  notes?: string;
}

/**
 * Analyzes a food picture to estimate ingredients and nutritional macros.
 */
export async function analyzeFoodPhoto(
  imageUri: string,
  base64Data?: string
): Promise<FoodAnalysisResult> {
  // If user has provided a Gemini API Key, execute the real API call
  if (GEMINI_API_KEY) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `Analiza esta comida. Devuelve EXCLUSIVAMENTE un JSON con este formato:
{
  "title": "Nombre del plato",
  "items": [
    {"name": "Ingrediente", "grams": 150, "calories": 200, "protein": 30, "carbs": 5, "fats": 4}
  ],
  "totalCalories": 450,
  "totalProtein": 40,
  "totalCarbs": 25,
  "totalFats": 12,
  "confidenceNotes": "Estimación aproximada basada en la imagen"
}`
                  },
                  base64Data ? {
                    inline_data: {
                      mime_type: 'image/jpeg',
                      data: base64Data
                    }
                  } : null
                ].filter(Boolean)
              }
            ]
          })
        }
      );

      const data = await response.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (rawText) {
        const jsonMatch = rawText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          return JSON.parse(jsonMatch[0]);
        }
      }
    } catch (error) {
      console.warn('Error llamando a Gemini API, usando respuesta estimada de fallback:', error);
    }
  }

  // If user has provided an OpenAI API Key
  if (OPENAI_API_KEY) {
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            {
              role: 'user',
              content: [
                {
                  type: 'text',
                  text: 'Analiza este plato y devuelve solo un JSON con title, items (name, grams, calories, protein, carbs, fats), totalCalories, totalProtein, totalCarbs, totalFats.'
                },
                base64Data
                  ? {
                      type: 'image_url',
                      image_url: { url: `data:image/jpeg;base64,${base64Data}` }
                    }
                  : null
              ].filter(Boolean)
            }
          ],
          response_format: { type: 'json_object' }
        })
      });

      const data = await response.json();
      const content = data?.choices?.[0]?.message?.content;
      if (content) {
        return JSON.parse(content);
      }
    } catch (error) {
      console.warn('Error llamando a OpenAI API:', error);
    }
  }

  // Fallback demo result (allows testing immediately without an API key configured)
  await new Promise((resolve) => setTimeout(resolve, 1200)); // Simulated processing delay

  return {
    title: 'Plato Saludable (Simulación IA)',
    items: [
      { name: 'Pechuga de Pollo a la Plancha', grams: 180, calories: 297, protein: 55, carbs: 0, fats: 6 },
      { name: 'Arroz Integral Cocido', grams: 150, calories: 165, protein: 4, carbs: 35, fats: 1.5 },
      { name: 'Aguacate', grams: 50, calories: 80, protein: 1, carbs: 4, fats: 7.5 },
      { name: 'Aceite de Oliva (1 cda)', grams: 10, calories: 90, protein: 0, carbs: 0, fats: 10 }
    ],
    totalCalories: 632,
    totalProtein: 60,
    totalCarbs: 39,
    totalFats: 25,
    confidenceNotes: 'Estimado con fallback inteligente. Configura EXPO_PUBLIC_GEMINI_API_KEY para análisis en vivo.'
  };
}

/**
 * Analyzes a scale screenshot or photo to extract weight, BMR, body fat and muscle mass via OCR.
 */
export async function analyzeScalePhoto(
  imageUri: string,
  base64Data?: string
): Promise<ScaleAnalysisResult> {
  // If Gemini API is configured
  if (GEMINI_API_KEY) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `Extrae los datos numéricos de esta pantalla de báscula de bioimpedancia o app de peso.
Devuelve EXCLUSIVAMENTE este JSON:
{
  "weight": 75.4,
  "bmr": 1780,
  "bodyFat": 14.2,
  "muscleMass": 61.5,
  "notes": "Lectura automática de báscula"
}`
                  },
                  base64Data ? {
                    inline_data: {
                      mime_type: 'image/jpeg',
                      data: base64Data
                    }
                  } : null
                ].filter(Boolean)
              }
            ]
          })
        }
      );

      const data = await response.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (rawText) {
        const jsonMatch = rawText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          return JSON.parse(jsonMatch[0]);
        }
      }
    } catch (error) {
      console.warn('Error en OCR de báscula con Gemini:', error);
    }
  }

  // Fallback demo result
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return {
    weight: 76.8,
    bmr: 1785,
    bodyFat: 15.4,
    muscleMass: 61.2,
    notes: 'Datos extraídos mediante simulación OCR. Configura tu API key en aiService.ts para OCR real.'
  };
}
