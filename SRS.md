# Software Requirements Specification (SRS)
## Project Name: Papel
**Tagline:** Paperwork, minus the guesswork.
**Target Audience:** Gen-Z / First-Time Jobseekers in the Philippines (specifically optimized for Metro Manila/Quezon City to start).
**Tech Stack Framework:** Frontend (React/Next.js or HTML/Tailwind), Backend (Firebase Auth, Cloud Firestore/Vector Search), AI (LLM API for Generation and Embeddings).

### 1. Project Overview
Papel is an AI-powered, gamified web application that helps young adults navigate the confusing process of acquiring Philippine government IDs and pre-employment documents. It uses AI agents to generate personalized roadmaps, translate bureaucratic jargon into simple checklists, crowdsource real-time tips, and answer edge-case questions via a RAG-powered chatbot.

### 2. Core Features & Nomenclature

#### Feature 1: "Adulting Audit" (Onboarding & Inventory)
* **Description:** A gamified onboarding flow where users select which government documents they already possess and select their current employment status.
* **Function:** Serves as the initial data-gathering step to establish the user's state in the database.

#### Feature 2: "Diskarte Roadmap" (Agentic Progression Tree)
* **Description:** An AI-generated, locked/unlocked visual roadmap showing the exact sequence of documents the user needs to get. 
* **Business Logic:** MUST enforce the **Republic Act 11261 (First Time Jobseekers Assistance Act)**. If a user is a first-time job seeker, the first mandatory, unlocked step is getting the "First Time Jobseeker Barangay Certificate." 

#### Feature 3: "Dala-Dala List" (The Actionable Checklist)
* **Description:** When a user clicks an unlocked ID on their roadmap, an AI agent dynamically generates a "Dala-Dala" (Things to bring) checklist. 
* **Function:** Translates complex government requirements into a simple, foolproof checklist.

#### Feature 4: "Chika sa Pila" (Community Bayanihan Board)
* **Description:** A location-based, crowd-sourced tip board. 
* **Function:** Users can leave and upvote hyper-local tips for specific branches. The AI summarizes these tips into a daily briefing.

#### Feature 5: "Tita AI" (RAG Chatbot for Edge Cases)
* **Description:** A persistent chat interface where users can ask specific, situational questions (e.g., "What if I lost my voter's cert but need a valid ID today?").
* **Function:** Uses RAG to pull factual answers from official government FAQs and top-rated community tips, delivering advice in a reassuring, conversational tone.

### 3. Database Schema (Firebase Cloud Firestore)

Antigravity must provision the following Firestore Collections:
1.  **`users`**: 
    * `uid` (String, Auth ID)
    * `status` (String, e.g., "First-Time Job Seeker")
    * `inventory` (Array of Strings, IDs they own)
    * `current_quest` (String, ID they are currently working on)
2.  **`checklists`**:
    * `user_id` (String)
    * `document_type` (String)
    * `items` (Array of Objects: `{task: string, completed: boolean}`)
3.  **`chika_tips`**:
    * `document_type` (String)
    * `branch_location` (String)
    * `tip_text` (String)
    * `upvotes` (Number)
4.  **`knowledge_base`** (For RAG):
    * `doc_title` (String, e.g., "PSA Correction of Entry FAQ")
    * `content` (String, the actual text/rules)
    * `embedding` (Vector array, if native vector search is implemented, otherwise searchable text blocks)

### 4. AI Agent Workflow (The 4-Step Ecosystem)

* **Agent 1 (The Strategist):** Triggered upon completion of the *Adulting Audit*. Reads the user's `inventory` and generates the *Diskarte Roadmap*, determining the exact next ID they should apply for based on prerequisite logic.
* **Agent 2 (The Translator):** Triggered when the user selects their next ID. Generates the *Dala-Dala List* and writes the specific checklist items to the `checklists` collection.
* **Agent 3 (The Broadcaster):** Triggered when the user opens their checklist. Queries the `chika_tips` collection for the top 5 most upvoted tips related to that specific ID/Location, summarizing them into a 2-sentence "Insider Briefing."
* **Agent 4 (The Oracle / RAG Bot):** Triggered when the user submits a question in the *Tita AI* chat. Embeds the user's query, retrieves the most relevant semantic chunks from the `knowledge_base` and `chika_tips` collections, and generates a factual, highly contextual answer grounded only in the retrieved documents.