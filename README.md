# Ai-text-Summerizer


Perfect! Based on the code you shared, I can generate a **detailed tech stack summary** for your project’s README. Here’s a polished version:

---

# 📝 AI Text Summarizer

A web application that summarizes any text using **Google Generative AI (Gemini)** models via **LangChain**, with a **Node.js + Express backend** and a **React.js frontend**.

---

## 🔧 Tech Stack Overview

### **Frontend**

* **React.js** – Handles the user interface and interactive components.
* **useState & Hooks** – Manages state for text input, summaries, loading, and errors.
* **Fetch API** – Communicates with the backend `/summarize` endpoint.
* **CSS** – Simple, inline styling for layout and UI elements.

**Key Features in Frontend:**

* Text input area for user content.
* Submit button to send text to backend.
* Loading indicator while AI processes text.
* Error handling for invalid inputs or network issues.
* Summary display panel with clean styling.

---

### **Backend**

* **Node.js** – Server-side JavaScript runtime.
* **Express.js** – Handles API routes (`/summarize`) and JSON request parsing.
* **dotenv** – Loads environment variables like `GEMINI_API_KEY` for security.
* **LangChain** – Provides a structured interface for calling Google Generative AI models.
* **Google Generative AI (Gemini 2.5)** – AI model used for summarization and sentiment analysis.
* **Zod** – Schema validation for structured AI responses (summary, sentiment, key topics, pros/cons).

**Key Features in Backend:**

* Structured output using `z.object()` schema to enforce consistent AI responses.
* Integration with Google Chat Model via `ChatGoogleGenerativeAI`.
* Optional handling of pros and cons in the summary.
* Clean separation of model logic and Express route handling.

---

### **AI & NLP**

* **ChatGoogleGenerativeAI (LangChain)** – Facilitates text summarization with structured output.
* **Structured Output Schema** – Ensures:

  * `summary` (brief text summary)
  * `sentiment` (positive/negative)
  * `key_topics` (array of main points)
  * Optional `pros` and `cons`

---

### **Development & Tools**

* **Node Package Manager (npm)** – Dependency management for backend and frontend.
* **ESLint / Prettier** – Code formatting and linting.
* **Git & GitHub** – Version control and repository management.
* **Postman / Insomnia** – Optional for API testing.

---

### **Project Flow**

1. User pastes text into the React frontend.
2. Frontend sends POST request to `/summarize` endpoint.
3. Backend uses **LangChain + Google Generative AI** to generate structured summary.
4. Response returned to frontend and displayed to user.

---

### **Environment Setup**

**Backend `.env` file:**

```
GEMINI_API_KEY=your_google_generative_api_key
PORT=5000
```

**Run Backend:**

```bash
cd backend
npm install
npm run dev
```

**Run Frontend:**

```bash
cd frontend
npm install
npm start
```

---

If you want, I can also make a **compact, visually appealing GitHub README** with **badges, demo screenshot, and “Try it now” instructions**, perfect for showing this project to recruiters or on your portfolio.

Do you want me to create that version too?
