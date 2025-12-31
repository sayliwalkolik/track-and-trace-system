const { GoogleGenerativeAI } = require("@google/generative-ai");
const { GoogleGenerativeAIEmbeddings } = require("@langchain/google-genai");
const { Pinecone } = require("@pinecone-database/pinecone");

const PINECONE_API_KEY =
  "pcsk_YM81S_8L6HNUciLt1WK6uUjLcsvECzYAhmAZXkiyNKAU55u7R37LMnUs2mk2P8BjjJstW";
const GENAI_API_KEY = "AIzaSyDayouvV-_UoTOc_0PVi4tuZ0m1OEF89PQ";
const genAI = new GoogleGenerativeAI(GENAI_API_KEY);

const pc = new Pinecone({ apiKey: PINECONE_API_KEY });
const index = pc.index("sample-movies"); // create this in Pinecone dashboard
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

const embedder = new GoogleGenerativeAIEmbeddings({
  model: "text-embedding-004", // lightweight embedding model
  apiKey: GENAI_API_KEY,
});

// async function chatbotLogic(userMessage) {
//   try {
//     // 1️⃣ Convert query → embedding
//     const queryEmbedding = await getEmbedding(userMessage);

//     // 2️⃣ Search Pinecone
//     const searchResults = await index.query({
//       vector: queryEmbedding,
//       topK: 5,
//       includeMetadata: true,
//     });

//     // 3️⃣ Extract context
//     const context = searchResults.matches
//       .map((match) => match.metadata.text)
//       .join("\n");

//     // 4️⃣ Ask Gemini with context
//     const prompt = `
//     You are a helpful chatbot for my webapp.
//     Use the following context to answer the user query.

//     Context:
//     ${context}

//     User Question:
//     ${userMessage}
//     `;

//     const result = await model.generateContent(prompt);
//     console.log(result.response.text());

//     return result.response.text();
//   } catch (err) {
//     console.error("Chatbot Error:", err);
//     return "⚠️ Sorry, I cannot answer that right now.";
//   }
// }

async function chatbotAi(message) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(message);
    return result.response.text();
  } catch (err) {
    console.error("Gemini Error:", err);
    return "⚠️ Sorry, I'm having trouble responding right now.";
  }
}

async function chatbotLogic(userMessage) {
  try {
    const queryEmbedding = await getEmbedding(userMessage);

    const searchResults = await index.query({
      vector: queryEmbedding,
      topK: 5,
      includeMetadata: true,
    });

    if (!searchResults.matches.length || searchResults.matches[0].score < 0.75) {
      console.warn("Low similarity score, skipping RAG");
      return null;
    }

    const context = searchResults.matches
      .map((match) => match.metadata.text)
      .join("\n");

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `
      You are a helpful chatbot for my webapp.
      Use the following context to answer the user query.

      Context:
      ${context}

      User Question:
      ${userMessage}
    `;

    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (err) {
    console.error("ChatbotLogic Error:", err);
    return null;
  }
}

async function getChatbotResponse(userMessage) {
  let answer = await chatbotLogic(userMessage);

  // Check if answer is missing, too short, or irrelevant
  if (
    !answer ||
    answer.trim().length < 5 ||
    /sorry, i don't|i cannot|i'm limited/i.test(answer)
  ) {
    console.warn("Fallback triggered: weak or irrelevant RAG response");
    answer = await chatbotAi(userMessage);
  }

  return answer;
}

async function getEmbedding(text) {
  const embedModel = genAI.getGenerativeModel({ model: "embedding-001" });
  const res = await embedModel.embedContent(text);
  return res.embedding.values;
}

module.exports = {
  chatbotLogic,
  getEmbedding,
  getChatbotResponse
};
