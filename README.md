# AI Prompt Generator

A modern, interactive website that serves as an advanced AI prompt generator. It allows users to input any scenario or subject and generate creative prompts using the Hugging Face Inference API. The application is built with vanilla HTML, CSS, and JavaScript, with a serverless function backend, making it lightweight, fast, and easy to deploy.

## Features

- **Dynamic Prompt Generation:** Generates creative prompts from any user-provided scenario using the `distilgpt2` model.
- **API Key Management:** Users can input their own Hugging Face API key, which is securely stored in the browser's local storage.
- **Save & History:** Save your favorite prompts and view them anytime in the "Saved Prompts" history section.
- **Client-Side Storage:** Prompt history is persisted in the browser, requiring no database or user accounts.
- **Copy & Manage:** Easily copy prompts to your clipboard, delete individual saved prompts, or clear the entire history.
- **Responsive Design:** A clean, user-friendly interface that works on both desktop and mobile devices.
- **Serverless Backend:** All API requests are proxied through a Netlify serverless function, keeping your API key secure.

## Technology Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Backend:** Netlify Serverless Functions (Node.js)
- **AI Model:** Hugging Face Inference API (`distilgpt2`)

---

## How to Use

1.  **Get a Hugging Face API Key:**
    - Go to [huggingface.co/join](https://huggingface.co/join) to create a free account.
    - After signing in, go to your profile settings: `Settings` > `Access Tokens`.
    - Create a new token with the "read" role.
    - Copy the generated token.

2.  **Add Your API Key to the App:**
    - Open the AI Prompt Generator website.
    - Click on the "Settings & Instructions" dropdown.
    - Paste your API key into the input field and click "Save Key". The key is now saved in your browser for all future sessions.

3.  **Generate Prompts:**
    - Type a scenario or subject into the text area (e.g., "A post-apocalyptic world where plants have taken over").
    - Click "Generate Prompts". The result from the AI will appear below.

---

## Local Development

To run this project on your local machine, you will need to use the Netlify CLI to properly simulate the serverless function environment.

1.  **Clone the Repository:**
    ```bash
    git clone <repository_url>
    cd <repository_directory>
    ```

2.  **Install Netlify CLI:**
    ```bash
    npm install -g netlify-cli
    ```

3.  **Create an Environment File:**
    - Create a new file named `.env` in the root of the project.
    - Add your Hugging Face API key to this file like so:
      ```
      HUGGING_FACE_API_KEY=hf_YourSecretApiKeyHere
      ```
    - The `.gitignore` file is already configured to prevent this file from being committed.

4.  **Run the Development Server:**
    ```bash
    netlify dev
    ```
    This command will start a local server, typically at `http://localhost:8888`, which will host the static files and run the serverless function.

---

## Deployment

This project is optimized for easy deployment on **Netlify**.

### One-Click Deploy (Recommended for Beginners)

Once you have forked or created your own public GitHub repository with this code, you can use the button below for a seamless deployment experience.

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=YOUR_GITHUB_REPO_URL_HERE)

*Note: You will need to replace `YOUR_GITHUB_REPO_URL_HERE` with the URL of your public GitHub repository.*

### Manual Deployment Steps

1.  **Push to a Git Provider:**
    - Create a new repository on GitHub, GitLab, or Bitbucket.
    - Push the project code to your new repository.

2.  **Create a New Site on Netlify:**
    - Log in to your Netlify account and click "Add new site" > "Import an existing project".
    - Connect to your Git provider and select the repository.

3.  **Configure Build Settings:**
    - Netlify will likely auto-detect that you have a `netlify/functions` directory. The build settings can usually be left at their default values.
    - **Base directory:** (leave blank)
    - **Build command:** (leave blank)
    - **Publish directory:** `.` (or the root of your site)
    - **Functions directory:** `netlify/functions`

4.  **Add Environment Variable:**
    - This is the most important step for the deployed site to work.
    - Go to your new site's settings in Netlify: `Site settings` > `Build & deploy` > `Environment`.
    - Click "Edit variables" and add a new variable:
      - **Key:** `HUGGING_FACE_API_KEY`
      - **Value:** `hf_YourSecretApiKeyHere` (paste your actual key here)
    - Click "Save".

5.  **Deploy:**
    - Go to the "Deploys" tab and trigger a new deploy if one hasn't started automatically.
    - Once the deploy is finished, your AI Prompt Generator will be live!
