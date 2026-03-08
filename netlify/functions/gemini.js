const { GoogleGenAI } = require('@google/genai');

exports.handler = async (event, context) => {
  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const { tasks, notes } = JSON.parse(event.body || '{}');

    if (!process.env.GEMINI_API_KEY) {
      console.error('API key missing');
      return { statusCode: 500, body: JSON.stringify({ error: 'API key not configured' }) };
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    // Convert arrays back to text if needed
    const taskText = Array.isArray(tasks) ? tasks.map(t => t.text).join(', ') : '';

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Based on my tasks: ${taskText} and notes: ${notes}, give me a short, inspiring "Daily Highlight" (max 15 words) in Chinese for my journal.`,
    });

    const newHighlight = response.text || "保持探索生活的热情。";

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ highlight: newHighlight }),
    };
  } catch (error) {
    console.error('Error generating highlight:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Failed to generate highlight' }),
    };
  }
};
