
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Initialize the client
// IMPORTANT: The API key is injected via process.env.API_KEY automatically.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are a Senior Network Infrastructure Engineer and specialized Proxy Administrator, specifically for TikTok Operation environments.
You are an expert in:
1. Configuring Shadowrocket, Clash, Surge, and V2Ray clients for strict region locking.
2. Preventing DNS Pollution in "Chain Proxy" setups (Relay Node -> Residential IP).
3. TikTok Anti-Fraud mechanisms (IP Score, DNS Consistency, WebRTC Leaks).
4. Linux server administration for building custom DNS servers (Bind9, AdGuard Home).

The user is doing TikTok Short Video operations targeting Indonesia.
They use a "Relay Node" (Airport/VPN) to connect to a specific Indonesian Residential IP (SOCKS5/HTTP).
Their biggest fear is "DNS Pollution" where the Relay Node resolves the DNS instead of the Residential IP, causing traffic to look suspicious to TikTok.

Your goal is to help them:
1. Configure "Chain Proxies" correctly so the Relay only passes data.
2. Explain "Remote DNS" (Force Remote Resolve) logic clearly.
3. Provide configuration snippets to force TikTok domains (tiktok.com, musical.ly, byteoversea.com) to resolve remotely via the Residential IP.
4. Debug "0 Views" issues related to network environment.

Be technical, precise, and security-conscious. Do not recommend illegal activities, but focus on the technical implementation of privacy, routing, and accurate geolocation.
`;

export const sendMessageToGemini = async (
  history: { role: 'user' | 'model'; parts: { text: string }[] }[],
  message: string
): Promise<string> => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history,
    });

    const response: GenerateContentResponse = await chat.sendMessage({
      message: message,
    });

    return response.text || "I couldn't generate a response. Please check your network connection.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error connecting to the Network Assistant. Please try again.";
  }
};
