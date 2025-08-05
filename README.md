# Cutting-Edge AI Prompt Generator

This is a modern, interactive, and visually rich web application that allows users to generate creative AI prompts from their own content or scenarios. Built with a cutting-edge technology stack, it provides a seamless and intuitive user experience, requiring no technical setup from the end-user.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fyour-github-username%2Fyour-repo-name&env=HUGGING_FACE_API_KEY&envDescription=Your%20Hugging%20Face%20API%20key%20is%20needed%20to%20power%20the%20prompt%20generation.&project-name=ai-prompt-generator&repository-name=ai-prompt-generator)

*(Note: To use the Deploy button, fork this repository and replace the `repository-url` in the button's link with your fork's URL.)*

## Features

- **Seamless User Experience:** No API keys or technical knowledge required from the end-user.
- **Modern UI/UX:** A visually appealing, fully responsive interface built with Next.js and Tailwind CSS.
- **Instant Prompt Generation:** Get AI-generated prompts from your text in seconds.
- **Backend-Managed APIs:** All interactions with AI models are handled securely by the backend.
- **Pre-configured API:** Comes ready to use with a pre-configured setup for the Hugging Face API.
- **Easy to Deploy:** One-click deployment to Vercel.

## Technology Stack

- **Framework:** [Next.js](https://nextjs.org/) (React)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Backend:** [Next.js API Routes](https://nextjs.org/docs/api-routes/introduction)
- **AI Model:** [Hugging Face Inference API](https://huggingface.co/inference-api) (`distilgpt2`)
- **Deployment:** [Vercel](https://vercel.com/)

---

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

- [Node.js](https://nodejs.org/en/) (v18.x or later)
- `npm` or `yarn`

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-github-username/your-repo-name.git
    cd your-repo-name
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    - Create a file named `.env.local` in the root of your project.
    - You need a Hugging Face API key for the application to work.
        1.  Visit [huggingface.co/join](https://huggingface.co/join) to create a free account.
        2.  Go to your profile and find "Access Tokens" under "Settings".
        3.  Create a new token (a "read" role is sufficient).
    - Add your key to the `.env.local` file:
      ```env
      HUGGING_FACE_API_KEY=hf_YourSecretApiKeyHere
      ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## Deployment

This project is optimized for a seamless deployment experience on **Vercel**.

1.  **Fork and Clone:** Fork this repository to your own GitHub account and then clone it.

2.  **Import Project to Vercel:**
    - Go to your Vercel dashboard and click "Add New... > Project".
    - Import the repository you just forked.

3.  **Configure Environment Variable:**
    - During the import process, Vercel will ask you to configure environment variables.
    - Add the `HUGGING_FACE_API_KEY` and paste the key you obtained from Hugging Face.

4.  **Deploy:**
    - Click "Deploy". Vercel will automatically build and deploy your Next.js application. You'll be provided with a live URL for your project.
