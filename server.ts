/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import dotenv from "dotenv";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

// Enable JSON parse with healthy limit for file payloads
app.use(express.json({ limit: "15mb" }));
app.use(express.urlencoded({ extended: true, limit: "15mb" }));

// Lazy initializer for Gemini SDK to prevent crashes on startup when key is empty
let aiClient: GoogleGenAI | null = null;

function getAIClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY tidak dijumpai. Sila tetapkan kunci API anda di Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// REST Route for AI-Powered Slide Generator (Lecturer Access)
app.post("/api/generate-slides", async (req, res) => {
  try {
    const { text, file } = req.body;

    if (!text && (!file || !file.base64)) {
      res.status(400).json({ error: "Sila berikan gumpalan teks atau hantar fail PDF untuk dianalisis oleh AI." });
      return;
    }

    const ai = getAIClient();

    // Prepare contents array
    const contents: any[] = [];

    // If PDF file is uploaded
    if (file && file.base64 && file.mimeType) {
      contents.push({
        inlineData: {
          data: file.base64,
          mimeType: file.mimeType
        }
      });
    }

    // Build user guide prompt
    const userPrompt = `
Sila analisis dokumen atau kandungan teks berikut dan jana satu slaid/infografik pembelajaran digital yang premium, menarik, dan berstruktur dalam Bahasa Melayu akademik bagi modul GAPD1032 (Asas Pembelajaran Digital).

KANDUNGAN TEKS PENGGUNA (Jika ada):
${text || "Sila rujuk dokumen PDF yang dilampirkan secara eksklusif."}

PANDUAN PENJANAAN:
1. Tajuk (title): Mestilah pendek kencang, relevan, menarik, dan profesional (Bahasa Melayu, maksimum 8 perkataan).
2. Sub-tajuk (subtitle): Huraian satu baris yang berimpak tinggi yang menjelaskan kepentingan topik ini.
3. Badge: Badge pendek status slaid (contoh: "AI & PEDAGOGI", "DIAGRAM SAMR", "REKA BENTUK PdP", "AKTIVITI DIGITAL", "MEDIA INTEGRASI").
4. visualType: Pilih secara pintar daripada salah satu jenis berikut:
   - 'compare': sekiranya terdapat elemen perbandingan antara kaedah tradisional (tradisinya) vs kaedah sains/teknologi digital masa kini.
   - 'diagram': sekiranya terdapat aliran proses bertahap, fasa, evolusi pembelajaran (cth: tahap 1, tahap 2, tahap 3...).
   - 'grid' atau 'list': sekiranya melibatkan senarai ciri-ciri, dimensi, prinsip asas, atau strategi utama.
5. visualData:
   - Jika visualType ialah 'compare': bekalkan array 'headers' (cth: ['Elemen', 'Luar Talian', 'Awan Pintar']) dan array 'rows' bertingkat (array of arrays).
   - Jika visualType ialah 'grid', 'diagram', atau 'list': bekalkan senarai 'items'. Setiap item ada 'title' (tajuk pendek), 'desc' (penerangan ringkas), 'icon' (nama kelas ikon Lucide standard seperti Sparkles, Globe, Laptop, Lightbulb, GraduationCap, Shield, Share2, Workflow, Compass, Cpu, LineChart, FileText, Settings, Rocket, HelpCircle), dan 'highlight' (boolean).
6. explanation: Penerangan teks berbentuk naratif profesional (Bahasa Melayu) panjang sederhana, menerangkan kandungan slaid ini untuk dibentang oleh pensyarah.
7. takeaway: Satu baris ayat intisari minda utama (mesej kunci berimpak tinggi) yang mengandungi nilai murni pedagogi bijak.

SILA JANAKAN SEBAGAI RESPONSE JSON MENGIKUT SCHEMA YANG DITETAPKAN. SILA PATUHI STRUKTUR SCHEMA DENGAN TEPAT.
`;

    contents.push(userPrompt);

    // Call Gemini 3.5 Flash server-side
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: "Anda adalah pakar pakar teknologi pendidikan IPG Malaysia dan pensyarah kanan dalam kursus GAPD1032 (Asas Pembelajaran Digital). Hasilkan rekaan draf slide pembelajaran yang mantap, berkualiti tinggi, dan berstruktur dalam Bahasa Melayu bertaraf tinggi.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "Tajuk slaid yang menarik (BM)" },
            badge: { type: Type.STRING, description: "Badge slaid cth 'TEKNOLOGI BARU'" },
            subtitle: { type: Type.STRING, description: "Sub-tajuk slaid yang memperkayakan tajuk" },
            visualType: { 
              type: Type.STRING, 
              enum: ['grid', 'diagram', 'compare', 'list'],
              description: "Jenis layout visual: 'grid', 'diagram', 'compare', 'list'"
            },
            items: {
              type: Type.ARRAY,
              description: "Senarai poin visual (digunakan sekiranya visualType adalah 'grid', 'diagram' atau 'list')",
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING, description: "Tajuk poin (pendek)" },
                  desc: { type: Type.STRING, description: "Penerangan poin" },
                  icon: { type: Type.STRING, description: "Nama ikon Lucide standard cth Laptop, Globe, Sparkles dll" },
                  highlight: { type: Type.BOOLEAN, description: "Set true jika penting" }
                },
                required: ["title", "desc", "icon"]
              }
            },
            headers: {
              type: Type.ARRAY,
              description: "Header jadual (digunakan sekiranya visualType adalah 'compare')",
              items: { type: Type.STRING }
            },
            rows: {
              type: Type.ARRAY,
              description: "Kandungan barisan jadual (digunakan sekiranya visualType adalah 'compare')",
              items: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            explanation: { type: Type.STRING, description: "Huraian naratif ilmiah dalam BM" },
            takeaway: { type: Type.STRING, description: "Takeaway sebaris yang padu" }
          },
          required: ["title", "badge", "subtitle", "visualType", "explanation", "takeaway"]
        }
      }
    });

    const outputText = response.text;
    if (!outputText) {
      throw new Error("Gagal memperoleh respons berstruktur daripada model AI.");
    }

    const compiledData = JSON.parse(outputText.trim());
    res.json({ success: true, data: compiledData });

  } catch (error: any) {
    console.error("Express Gemini generation error:", error);
    res.status(500).json({ 
      success: false, 
      error: error.message || "Ralat berlaku semasa memproses dokumen menggunakan kecerdasan buatan Gemini." 
    });
  }
});

// REST Route for updating course, slides, and config data in real-time (CMS Sync)
app.post("/api/save-data", async (req, res) => {
  try {
    const { type, content } = req.body;

    if (!type || !content) {
      res.status(400).json({ success: false, error: "Data 'type' dan 'content' diperlukan." });
      return;
    }

    if (type === "courseData") {
      const fileContent = `/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TopicData } from '../types';

export const courseInfo = ${JSON.stringify(content.courseInfo, null, 2)};

export const topicsData: TopicData[] = ${JSON.stringify(content.topicsData, null, 2)};

export const downloadResources = ${JSON.stringify(content.downloadResources, null, 2)};

export const academicReferences = ${JSON.stringify(content.academicReferences, null, 2)};
`;
      const targetPath = path.join(process.cwd(), "src/data/courseData.ts");
      await fs.promises.writeFile(targetPath, fileContent, "utf8");
      console.log("Updated courseData.ts successfully on server.");
      res.json({ success: true, message: "Kandungan fail 'src/data/courseData.ts' berjaya disimpan dan diselaraskan secara auto!" });
      return;
    }

    if (type === "slidesData") {
      const fileContent = `/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SlideContent {
  id: number;
  title: string;
  badge: string;
  subtitle: string;
  visualType: 'grid' | 'diagram' | 'compare' | 'list' | 'takeaway';
  visualData: {
    title?: string;
    items?: { title: string; desc: string; icon: string; highlight?: boolean }[];
    headers?: string[];
    rows?: string[][]; // for comparisons
    imageUrl?: string;
    points?: string[];
  };
  explanation: string;
  takeaway: string;
}

export interface TopicSlides {
  topicId: number;
  slides: SlideContent[];
}

export const topicsSlidesData: Record<number, SlideContent[]> = ${JSON.stringify(content.topicsSlidesData, null, 2)};
`;
      const targetPath = path.join(process.cwd(), "src/data/slidesData.ts");
      await fs.promises.writeFile(targetPath, fileContent, "utf8");
      console.log("Updated slidesData.ts successfully on server.");
      res.json({ success: true, message: "Kandungan fail 'src/data/slidesData.ts' berjaya disimpan dan diselaraskan secara auto!" });
      return;
    }

    res.status(400).json({ success: false, error: "Jenis data tidak disokong." });
  } catch (error: any) {
    console.error("Express CMS save ralat:", error);
    res.status(500).json({ success: false, error: error.message || "Gagal menyimpan fail data." });
  }
});

// Vite Middleware & SPA serving
async function initializeViteAndListen() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting in development mode with Vite HMR middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving built static assets in Production mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express custom server running successfully at http://0.0.0.0:${PORT}`);
  });
}

initializeViteAndListen().catch((err) => {
  console.error("Failed to boot Express Custom Server:", err);
});
