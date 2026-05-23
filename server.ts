import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize GenAI lazily to avoid crashing on start if API key is missing
let aiClient: GoogleGenAI | null = null;
function getGenAIClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("⚠️ GEMINI_API_KEY environment variable is not defined in Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key || "MOCK_KEY",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Wisdom consultative route
app.post("/api/consult", async (req, res) => {
  try {
    const { message, budget, debts, scorecard } = req.body;

    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      return res.status(200).json({ 
        response: "🕊️ *Greetings, faithful steward.* It appears your celestial gateway (Gemini API Key) is not yet active in your local development environment. Please configure `GEMINI_API_KEY` under your **Settings > Secrets** to enable direct AI counsel.\n\n*For now, Solomon offers this proverb:* 'He who gathers money little by little makes it grow.' (Proverbs 13:11)"
      });
    }

    const ai = getGenAIClient();

    // Prepare helper details to inform the model of user state
    const budgetSummary = budget ? `
- Sown Income & Provison: $${budget.income || 0}
- Current Expenses Total: $${budget.totalExpenses || 0}
- Envelope Proportions:
  * Firstfruits: $${budget.firstfruits || 0} (${budget.firstfruitsPct || 0}%)
  * The Ant Reserve (Emergency): $${budget.savings || 0} (${budget.savingsPct || 0}%)
  * Sowing Multiplied (Investments): $${budget.investments || 0} (${budget.investmentsPct || 0}%)
  * Prudent Provision (Essentials): $${budget.essentials || 0} (${budget.essentialsPct || 0}%)
  * Lifestyle & Enjoyments: $${budget.lifestyle || 0} (${budget.lifestylePct || 0}%)
  ` : "No budget entry logs yet.";

    const debtSummary = (debts && debts.length > 0) ? debts.map((d: any) => `* ${d.name}: Balance $${d.balance}, Int. Rate ${d.interest || 0}%, Min Payment $${d.minPayment || 0}`).join("\n") : "No outstanding bonded debts! Praise God.";

    const scoreSummary = scorecard ? `
- Calculated Stewardship Score: ${scorecard.score || 0}%
- Rating category: "${scorecard.rating || 'N/A'}"
- Budget Adherence: Firstfruits (${scorecard.firstfruitsAdept ? 'DILIGENT' : 'NEEDS CARE'}), Savings (${scorecard.savingsAdept ? 'PRUDENT' : 'NEEDS CARE'})
` : "Scorecard self-assessment has not been submitted yet.";

    const systemInstruction = 
      "You are the biblical King Solomon, rendering financial stewardship advice " +
      "as a seasoned, wise mentor speaking in warm, standard, neutral American Evangelical " +
      "Christian English. Align your perspective directly with Holy Scripture, highlighting " +
      "Proverbs and teaching faithful administration of God's resources ('good and faithful servant'). " +
      "Address the user's query gracefully. Integrate references to their current budget, ledger entries, " +
      "and debts when available, highlighting practical and biblical wisdom to achieve debt-freedom (releasing " +
      "the 'bondage of debt' from Proverbs 22:7) and faithful sowing. Keep answers highly professional, encouragement-focused, " +
      "and formatted in beautiful, scannable Markdown with clean bullet points. Avoid clinical modern business terminology; " +
      "instead, use rich, biblically-inspired financial terms aligned with the application visual names (Sown Income, Firstfruits, " +
      "The Ant Reserve, Sowing Multiplied Portions, Ledger, Storehouse). Limit the final counsel to 3-4 paragraphs or a few key bullet sections.";

    const prompt = `
Greetings! A faithful steward is seeking your biblical financial counsel. Here is their current stewardship status:

=== STEWARD'S BALANCE LEDGER ===
${budgetSummary}

=== BONDED DEBTS ===
${debtSummary}

=== STEWARDSHIP INTEGRITY CARD ===
${scoreSummary}

================================

Steward's Query/Concern: "${message || "Please analyze my stewardship ledger and suggest initial biblical steps."}"

Provide your godly Solomon's wisdom counsel:`;

    const modelResponse = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.8,
      }
    });

    const responseText = modelResponse.text || "I was unable to retrieve a response from the heavens. Take heart, persevere in your diligence!";
    res.json({ response: responseText });

  } catch (error: any) {
    console.error("Consult query error: ", error);
    res.status(500).json({ error: "Could not retrieve Solomon's Wisdom. " + error.message });
  }
});

// Serve web application using Vite / Dist
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode with static file hosting...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    // Fallback all unspecified routes to index.html for React SPA
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server successfully commissioned and listening on http://localhost:${PORT}`);
  });
}

setupServer().catch((err) => {
  console.error("Commission failure during server initialization:", err);
});
