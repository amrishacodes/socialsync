import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    console.log('Chat API called');
    const { message, conversation } = await request.json();
    console.log('Received message:', message);

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    // Get Gemini API key from environment variables
    const geminiApiKey = process.env.GEMINI_API_KEY;
    console.log('API Key exists:', !!geminiApiKey);
    
    if (!geminiApiKey) {
      console.error('Gemini API key not found');
      return NextResponse.json({ 
        error: 'Gemini API key not configured' 
      }, { status: 500 });
    }

    // Prepare the conversation context for Gemini
    const systemPrompt = `You are SocialSync's AI assistant, a social media marketing agency. 
    You help potential clients understand our services and answer questions about:
    - Social media management
    - Content creation
    - Paid advertising campaigns
    - Influencer marketing
    - Brand strategy and consultation
    - Analytics and reporting
    
    Be helpful, professional, and encouraging. If someone asks about pricing or specific services, 
    suggest they contact us directly for a personalized consultation. Keep responses concise but informative.`;

    // Format conversation for Gemini API
    const contents = [
      {
        role: 'user',
        parts: [{ text: `${systemPrompt}\n\nConversation history: ${conversation.map((msg: { role: string; content: string }) => `${msg.role}: ${msg.content}`).join('\n')}\n\nCurrent message: ${message}` }]
      }
    ];

    // Try different Gemini models in order of preference
    const models = ['gemini-1.5-flash-latest', 'gemini-1.5-pro-latest'];
    let lastError = null;
    
    for (const model of models) {
      try {
        console.log(`Trying model: ${model}`);
        // Use v1beta which supports current Gemini 1.5 models
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${geminiApiKey}`;
        console.log('API URL:', apiUrl.replace(geminiApiKey, 'API_KEY_HIDDEN'));
        
        const geminiResponse = await fetch(apiUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: contents,
            generationConfig: {
              maxOutputTokens: 500,
              temperature: 0.7,
            }
          }),
        });

        console.log('Gemini API response status:', geminiResponse.status);

        const textBody = await geminiResponse.text();
        let geminiData: { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }> } | null = null;
        try { geminiData = textBody ? JSON.parse(textBody) : null; } catch {}

        if (geminiResponse.ok) {
          console.log('Gemini API response:', textBody);
          
          const aiResponse = geminiData?.candidates?.[0]?.content?.parts?.[0]?.text || 
            "I'm sorry, I couldn't process your request right now. Please try again.";
          
          console.log('Extracted response:', aiResponse);
          return NextResponse.json({ response: aiResponse });
        } else {
          console.error(`Model ${model} failed:`, textBody || geminiResponse.statusText);
          lastError = textBody || geminiResponse.statusText;
        }
      } catch (error) {
        console.error(`Error with model ${model}:`, error);
        lastError = error;
      }
    }

    // If all models failed, return error
    console.error('All Gemini models failed');
    return NextResponse.json({ 
      error: `Failed to get response from AI service. Last error: ${lastError}` 
    }, { status: 500 });

  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json({ 
      error: 'Internal server error' 
    }, { status: 500 });
  }
}
