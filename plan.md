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

### 5. UI/UX Screen Requirements

Antigravity must generate the following screens with a mobile-first, clean, and Gen-Z-friendly UI (e.g., clean cards, bold typography, simple buttons).

#### Screen 1: The Landing & Login Screen
* **Header:** "Papel" Logo and Tagline (*Paperwork, minus the guesswork.*)
* **Hero Section:** A brief, punchy explanation of the app (e.g., "Get your government IDs without the headache. Powered by AI and community diskarte.")
* **Authentication:** Firebase Auth integration featuring a prominent "Sign in with Google" button and a standard Email/Password login option.

#### Screen 2: The "Adulting Audit" (Onboarding Flow)
* **Trigger:** Shows only on the first login.
* **Greeting:** "Welcome to adulthood. Let's see what we're working with."
* **Status Selector:** A dropdown or toggle asking, "What is your current status?" (Options: Student, First-Time Job Seeker, Employed, Freelancer).
* **Document Inventory:** A multi-select checklist of common starting documents (e.g., School ID, Old Barangay Clearance, none of the above).
* **Call-to-Action (CTA):** "Generate My Roadmap" button (Triggers Agent 1).

#### Screen 3: The Dashboard ("Diskarte Roadmap")
* **Header:** User's Name + "Current Quest."
* **The Roadmap UI:** A vertical timeline or progression tree. 
    * **Unlocked/Active Node:** The immediate next document they need to get (e.g., *First-Time Job Seeker Barangay Certificate*).
    * **Locked Nodes:** Future documents grayed out with a padlock icon (e.g., *PSA Birth Certificate, NBI Clearance*), visually demonstrating prerequisite logic.
* **Navigation:** A bottom navigation bar linking to: Roadmap, Community (Chika sa Pila), and Help (Tita AI).

#### Screen 4: The Quest Detail ("Dala-Dala List")
* **Trigger:** Opens when a user clicks their active node on the Roadmap.
* **Header:** The name of the document being applied for (e.g., "How to get your NBI Clearance").
* **Insider Briefing Alert:** A highlighted box at the top showing Agent 3's 2-sentence summary of the latest community tips for this document.
* **The Checklist:** Agent 2's generated checklist with interactive checkboxes. Broken down into:
    * *What to bring (Documents)*
    * *What to bring (Physical items like pen, water, exact change)*
    * *What to wear*
* **CTA:** A big "Mark as Done!" button that updates their inventory in Firestore and unlocks the next node on their roadmap.

#### Screen 5: The "Chika sa Pila" (Community Board)
* **Header:** "Crowdsourced Diskarte."
* **Filters:** Dropdowns to filter tips by Document Type (e.g., PhilHealth) and Branch Location (e.g., QC City Hall).
* **Tip Feed:** Cards displaying user-submitted tips. Each card must have:
    * The tip text.
    * Timestamp (e.g., "Posted 2 hours ago").
    * Upvote/Downvote arrows with a live counter.
* **Input Section:** A text box at the bottom prompting "At the branch right now? Drop a tip for the next person." with a Submit button.

#### Screen 6: "Tita AI" (RAG Chatbot Interface)
* **Header:** "Ask Tita AI."
* **Chat Window:** Standard messaging UI (user messages on the right, Tita AI on the left). 
* **Welcome Message:** "Hello anak! Got a weird situation with your paperwork? Ask me anything."
* **Suggested Prompts:** Quick-tap chips above the keyboard for common edge cases (e.g., "Mali spelling sa birth cert", "Wala akong valid ID at all", "How long is a Barangay cert valid?").
* **Input field:** Chat text box with a send icon.