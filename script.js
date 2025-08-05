document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Element Selectors ---
    const apiKeyInput = document.getElementById('api-key-input');
    const saveKeyBtn = document.getElementById('save-key-btn');
    const scenarioInput = document.getElementById('scenario-input');
    const generateBtn = document.getElementById('generate-btn');
    const btnText = document.querySelector('#generate-btn .btn-text');
    const loader = document.querySelector('#generate-btn .loader');
    const promptOutput = document.getElementById('prompt-output');
    const historyOutput = document.getElementById('history-output');
    const clearHistoryBtn = document.getElementById('clear-history-btn');

    const API_KEY_STORAGE_ID = 'HUGGING_FACE_API_KEY';
    const PROMPT_HISTORY_ID = 'PROMPT_HISTORY';

    // --- API Key Management ---
    const getApiKey = () => localStorage.getItem(API_KEY_STORAGE_ID);
    saveKeyBtn.addEventListener('click', () => {
        const apiKey = apiKeyInput.value.trim();
        if (apiKey) {
            localStorage.setItem(API_KEY_STORAGE_ID, apiKey);
            alert('API Key saved successfully!');
            apiKeyInput.value = '';
            apiKeyInput.placeholder = "API Key is already set.";
        } else {
            alert('Please enter a valid API Key.');
        }
    });
    if (getApiKey()) {
        apiKeyInput.placeholder = "API Key is already set.";
    }

    // --- UI State & Display Functions ---
    const setLoadingState = (isLoading) => {
        generateBtn.disabled = isLoading;
        btnText.classList.toggle('hidden', isLoading);
        loader.classList.toggle('hidden', !isLoading);
    };

    const displayPrompt = (promptText) => {
        promptOutput.innerHTML = '';
        const promptCard = document.createElement('div');
        promptCard.className = 'prompt-card';
        const safePrompt = promptText.replace(/</g, "&lt;").replace(/>/g, "&gt;");
        promptCard.innerHTML = `
            <div class="prompt-card-header">
                <h3>Hugging Face (distilgpt2)</h3>
                <div class="prompt-card-actions">
                    <button class="copy-btn" title="Copy to clipboard">Copy</button>
                    <button class="save-btn" title="Save prompt">Save</button>
                </div>
            </div>
            <p class="prompt-text">${safePrompt.replace(/\n/g, '<br>')}</p>`;
        promptOutput.appendChild(promptCard);
    };

    const displayError = (errorMessage) => {
        promptOutput.innerHTML = `<div class="prompt-card error-card"><p><strong>Error:</strong> ${errorMessage}</p></div>`;
    };

    // --- History Management ---
    const getHistory = () => JSON.parse(localStorage.getItem(PROMPT_HISTORY_ID)) || [];
    const saveHistory = (history) => localStorage.setItem(PROMPT_HISTORY_ID, JSON.stringify(history));

    const renderHistory = () => {
        historyOutput.innerHTML = '';
        const history = getHistory();
        if (history.length === 0) {
            historyOutput.innerHTML = '<p class="placeholder">Your saved prompts will appear here...</p>';
            clearHistoryBtn.classList.add('hidden');
            return;
        }
        history.forEach((promptText, index) => {
            const safePrompt = promptText.replace(/</g, "&lt;").replace(/>/g, "&gt;");
            const historyCard = document.createElement('div');
            historyCard.className = 'prompt-card';
            historyCard.innerHTML = `
                <div class="prompt-card-header">
                    <h3>Saved Prompt</h3>
                    <div class="prompt-card-actions">
                        <button class="copy-btn" title="Copy to clipboard">Copy</button>
                        <button class="delete-btn" data-index="${index}" title="Delete prompt">Delete</button>
                    </div>
                </div>
                <p class="prompt-text">${safePrompt.replace(/\n/g, '<br>')}</p>`;
            historyOutput.appendChild(historyCard);
        });
        clearHistoryBtn.classList.remove('hidden');
    };

    clearHistoryBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to clear your entire prompt history?')) {
            localStorage.removeItem(PROMPT_HISTORY_ID);
            renderHistory();
        }
    });

    // --- Event Delegation for Dynamic Buttons ---
    document.body.addEventListener('click', async (event) => {
        const target = event.target;
        // Copy Button
        if (target.classList.contains('copy-btn')) {
            const promptText = target.closest('.prompt-card').querySelector('.prompt-text').innerText;
            try {
                await navigator.clipboard.writeText(promptText);
                target.textContent = 'Copied!';
                setTimeout(() => { target.textContent = 'Copy'; }, 2000);
            } catch (err) {
                alert('Failed to copy text.');
            }
        }
        // Save Button
        if (target.classList.contains('save-btn')) {
            const promptText = target.closest('.prompt-card').querySelector('.prompt-text').innerText;
            const history = getHistory();
            if (!history.includes(promptText)) {
                history.unshift(promptText); // Add to the beginning of the list
                saveHistory(history);
                renderHistory();
                target.textContent = 'Saved!';
                target.disabled = true;
            }
        }
        // Delete Button
        if (target.classList.contains('delete-btn')) {
            const indexToDelete = parseInt(target.dataset.index, 10);
            let history = getHistory();
            history.splice(indexToDelete, 1);
            saveHistory(history);
            renderHistory();
        }
    });

    // --- Main Generator Logic ---
    generateBtn.addEventListener('click', async () => {
        const scenario = scenarioInput.value.trim();
        if (!scenario) {
            alert('Please enter a scenario.');
            return;
        }
        if (!getApiKey()) {
            alert('Hugging Face API Key is not set. Please add it in Settings.');
            return;
        }
        setLoadingState(true);
        try {
            const response = await fetch('/.netlify/functions/generate-prompt', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ scenario, apiKey: getApiKey() }),
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.error || 'An unknown error occurred.');
            displayPrompt(data.prompt);
        } catch (error) {
            console.error('Generation Error:', error);
            displayError(error.message);
        } finally {
            setLoadingState(false);
        }
    });

    // --- Initial Load ---
    renderHistory();
});
