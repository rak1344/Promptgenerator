import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    // 1. Get the user's scenario from the request body
    const { scenario } = await req.json();

    if (!scenario) {
      return NextResponse.json({ error: 'Scenario is required.' }, { status: 400 });
    }

    // 2. Get the pre-configured API key from environment variables
    const apiKey = process.env.HUGGING_FACE_API_KEY;

    if (!apiKey) {
      // This is a server-side error, so we don't want to expose the details to the client.
      console.error('HUGGING_FACE_API_KEY is not set on the server.');
      return NextResponse.json({ error: 'Server configuration error. The administrator has not set up the API key.' }, { status: 500 });
    }

    const model = 'distilgpt2';
    const hfApiUrl = `https://api-inference.huggingface.co/models/${model}`;

    // 3. Call the Hugging Face API
    const response = await fetch(hfApiUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        inputs: scenario,
        parameters: { max_new_tokens: 75, temperature: 0.7 },
        options: { wait_for_model: true },
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error('Hugging Face API Error:', errorBody);
      return NextResponse.json({ error: `Failed to generate prompt from external API. Status: ${response.status}` }, { status: response.status });
    }

    const result = await response.json();
    const generatedText = result[0]?.generated_text;

    if (!generatedText) {
      console.error('Invalid response structure from Hugging Face API', result);
      throw new Error('Invalid response structure from Hugging Face API');
    }

    // 4. Return the successful response
    return NextResponse.json({ prompt: generatedText });

  } catch (error) {
    console.error('API Route Error:', error);
    return NextResponse.json({ error: 'An internal server error occurred.' }, { status: 500 });
  }
}
