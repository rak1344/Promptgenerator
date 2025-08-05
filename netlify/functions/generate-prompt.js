exports.handler = async function(event) {
    // 1. Only accept POST requests
    if (event.httpMethod !== 'POST') {
        return {
            statusCode: 405,
            body: JSON.stringify({ error: 'Method Not Allowed' }),
        };
    }

    try {
        // 2. Parse the incoming data
        const { scenario, apiKey: userApiKey } = JSON.parse(event.body);
        const serverApiKey = process.env.HUGGING_FACE_API_KEY;

        // 3. Determine which API key to use
        const apiKey = userApiKey || serverApiKey;

        // 4. Validate inputs
        if (!scenario) {
            return { statusCode: 400, body: JSON.stringify({ error: 'Scenario is required.' }) };
        }

        if (!apiKey) {
            return {
                statusCode: 401,
                body: JSON.stringify({ error: 'API key is missing. Please add your Hugging Face API key in the Settings section.' }),
            };
        }

        // 5. Call the Hugging Face Inference API
        const model = 'distilgpt2';
        const hfApiUrl = `https://api-inference.huggingface.co/models/${model}`;

        const input_text = `A creative and interesting prompt for a story based on the following scenario: ${scenario}`;

        const response = await fetch(hfApiUrl, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                inputs: input_text,
                parameters: {
                    max_new_tokens: 60, // Control the length of the generated prompt
                    num_return_sequences: 1,
                    temperature: 0.8, // Add some creativity
                    top_p: 0.95,
                },
                options: {
                    wait_for_model: true, // Ensures the model is loaded before timeout
                }
            }),
        });

        // 6. Handle API response errors
        if (!response.ok) {
            const errorBody = await response.json();
            console.error('Hugging Face API Error:', errorBody);
            if (response.status === 401) {
                return { statusCode: 401, body: JSON.stringify({ error: 'The provided API Key is invalid or unauthorized.' }) };
            }
            const errorMessage = errorBody.error || `API returned status ${response.status}`;
            return { statusCode: 500, body: JSON.stringify({ error: `Failed to generate prompt: ${errorMessage}` }) };
        }

        // 7. Process the successful response
        const result = await response.json();
        const generatedText = result[0]?.generated_text;

        if (!generatedText) {
            console.error('Unexpected API response structure:', result);
            return { statusCode: 500, body: JSON.stringify({ error: 'Could not parse the response from the AI model.' }) };
        }

        // Clean the response to remove the input text, which the model often includes.
        const cleanPrompt = generatedText.replace(input_text, "").trim();

        // 8. Return the final prompt
        return {
            statusCode: 200,
            body: JSON.stringify({ prompt: cleanPrompt || "The model returned an empty response. Try a different scenario." }),
        };

    } catch (error) {
        console.error('Serverless function error:', error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: `An internal server error occurred.` }),
        };
    }
};
