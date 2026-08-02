# GrowSphere 🌱

## Your Idea. Your Language. Your AI Business Co-Founder.

GrowSphere is an AI-powered, voice-first and multilingual business guidance platform designed to help aspiring entrepreneurs transform a simple business idea into a structured and actionable business direction.

Instead of navigating complicated forms or searching through overwhelming business resources, users can describe their business idea through natural conversation. GrowSphere understands the conversation, identifies missing information, asks relevant follow-up questions, and gradually builds a structured business profile.

> **GrowSphere is not just designed to answer questions. It is designed to understand, ask, analyze, and guide.**

---

## 🚀 Overview

Starting a business often begins with a simple idea, but many aspiring entrepreneurs struggle to understand what to do next.

GrowSphere addresses this gap by providing an AI-powered conversational experience that guides users through the early stages of business discovery.

Users can:

- Describe their business idea through text or voice
- Interact using their preferred language
- Have natural, context-aware conversations
- Receive dynamically generated follow-up questions
- Build a structured business profile from their conversation
- Receive personalized guidance based on their requirements

### Core Concept

```text
Simple Business Idea
        ↓
Natural Conversation
        ↓
AI Understanding
        ↓
Dynamic Follow-up Questions
        ↓
Requirement Analysis
        ↓
Structured Business Profile
        ↓
Personalized Business Guidance
```

---

## 🎯 Problem Statement

Many aspiring entrepreneurs have promising business ideas but lack the guidance needed to take the first step.

They often face challenges such as:

- Lack of personalized business guidance
- Complex forms and traditional business planning processes
- Language and accessibility barriers
- Difficulty expressing ideas through text
- Information overload from generic online resources
- Uncertainty about what information is needed to start a business

### The Core Problem

> **People don't lack ideas. They lack personalized guidance to understand what to do next.**

GrowSphere aims to bridge this gap by turning business discovery into a simple and natural conversation.

---

## 💡 Proposed Solution

GrowSphere transforms business planning into an intelligent conversation with an AI Business Co-Founder.

A user can start with a simple statement such as:

> "I want to start a bakery in Chennai."

Instead of asking the user to fill out a long questionnaire, GrowSphere understands the user's initial idea and identifies the information that is still missing.

The AI then dynamically asks relevant follow-up questions.

### Example

```text
User:
I want to start a bakery in Chennai.

AI:
That's a great idea! What is your approximate investment budget?

User:
Around ₹2 lakhs.

AI:
Who are your target customers?
```

As the conversation progresses, GrowSphere extracts and organizes important business information into a structured profile.

The goal is to help users move from:

> **"I have an idea."**

to:

> **"I understand what I should do next."**

---

# ✨ Key Features

### 🤖 AI-Powered Business Guidance

Uses the **Anthropic Claude API** to analyze the user's conversation and provide context-aware business guidance.

### 🎙️ Voice-First Interaction

Allows users to interact naturally through voice, reducing dependence on traditional text-based input.

### 🌐 Multilingual Interaction

Enables users to communicate using their preferred language for a more accessible and inclusive experience.

### 🧠 Context-Aware Conversations

Maintains conversation context so the AI understands what the user has already shared.

### ❓ Dynamic Follow-up Questions

Instead of following a rigid questionnaire, the AI identifies missing business requirements and generates relevant follow-up questions.

### 📋 Structured Business Profile

Gradually extracts key information from the conversation, including:

- Business Idea
- Product or Service
- Target Customers
- Location
- Budget
- Customer Problem
- Unique Selling Proposition (USP)
- Business Goals
- Scale
- Marketing Preferences

### 🔄 Session Management

Maintains user sessions and conversation context throughout the business discovery process.

### 💬 Conversation History

Stores conversation flow within a session to support context-aware AI responses.

---

# 🏗️ System Architecture

```text
                         USER
                           │
                    Voice / Text Input
                           │
                           ▼
                ┌─────────────────────┐
                │   React Frontend    │
                │                     │
                │  Chat Interface     │
                │  Voice Interaction  │
                │  Language Selection │
                └──────────┬──────────┘
                           │
                        REST API
                           │
                           ▼
                ┌─────────────────────┐
                │   FastAPI Backend   │
                │                     │
                │ Session Management  │
                │ Conversation Logic  │
                │ Language Management │
                │ Business Profile    │
                └──────────┬──────────┘
                           │
                           ▼
                ┌─────────────────────┐
                │ Anthropic Claude API│
                │                     │
                │ Context Analysis    │
                │ AI Responses        │
                │ Follow-up Questions │
                └──────────┬──────────┘
                           │
                           ▼
                ┌─────────────────────┐
                │ Structured Business │
                │      Profile        │
                │                     │
                │ Business Idea       │
                │ Product / Service   │
                │ Target Customers    │
                │ Location            │
                │ Budget              │
                │ USP                 │
                │ Goals               │
                └──────────┬──────────┘
                           │
                           ▼
                         USER
```

---

# 🔄 Application Flow

```text
1. User selects a preferred language
                ↓
2. User shares a business idea
                ↓
3. React frontend sends the message to FastAPI
                ↓
4. Backend stores the conversation
                ↓
5. Conversation context is sent to Claude AI
                ↓
6. Claude analyzes the available information
                ↓
7. AI identifies missing business requirements
                ↓
8. AI generates the next relevant question
                ↓
9. Backend updates the business profile
                ↓
10. Response is returned to the frontend
                ↓
11. User continues the conversation
```

---

# 🛠️ Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React | Interactive user interface |
| Styling | Tailwind CSS | Responsive and modern UI |
| Animations | Framer Motion | Smooth user interactions |
| Icons | Lucide React | UI iconography |
| Backend | Python | Backend application development |
| API Framework | FastAPI | REST API and application logic |
| Data Validation | Pydantic | Request and response validation |
| AI Layer | Anthropic Claude API | Conversational intelligence and business analysis |
| Communication | REST APIs | Frontend-backend communication |
| Voice | Browser Speech APIs / Voice Services | Voice-based interaction |
| Version Control | Git + GitHub | Source control and team collaboration |

---

# 📁 Project Structure

```text
GrowSphere/
│
├── backend/
│   ├── main.py
│   │
│   ├── models/
│   │   └── schemas.py
│   │
│   ├── services/
│   │   ├── claude_service.py
│   │   ├── conversation_service.py
│   │   └── language_service.py
│   │
│   ├── requirements.txt
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── ...
│   │
│   ├── package.json
│   └── .env
│
└── README.md
```

> **Note:** Update the structure above if your actual repository contains different filenames or folders.

---

# ⚙️ Getting Started

## Prerequisites

Make sure the following are installed:

- Python 3.10+
- Node.js and npm
- Git
- Anthropic Claude API Key

---

## 🔙 Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a Python virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment on Windows:

```bash
venv\Scripts\activate
```

Install the required dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file inside the `backend` directory.

Add your Claude API key:

```env
ANTHROPIC_API_KEY=your_api_key_here
```

Start the FastAPI server:

```bash
python -m uvicorn main:app --reload
```

The backend will be available at:

```text
http://127.0.0.1:8000
```

FastAPI interactive API documentation:

```text
http://127.0.0.1:8000/docs
```

---

## 🎨 Frontend Setup

Open a separate terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend will typically be available at:

```text
http://localhost:5173
```

---

# 🔐 Environment Variables

Sensitive API keys must never be committed to the GitHub repository.

The `.env` file should remain local.

### Backend

```env
ANTHROPIC_API_KEY=your_api_key_here
```

### Frontend

If the frontend requires the backend API URL, configure it according to the frontend implementation:

```env
VITE_API_URL=http://127.0.0.1:8000
```

### Recommended `.gitignore`

```gitignore
# Environment variables
.env
.env.*
!.env.example

# Python
__pycache__/
*.py[cod]
*.pyo
*.pyd

# Virtual environments
venv/
.venv/
env/

# Node
node_modules/
dist/
build/

# IDE
.vscode/
.idea/

# OS
.DS_Store
Thumbs.db
```

---

# 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend status |
| GET | `/api/health` | Health check |
| POST | `/api/chat` | Process user message and generate AI response |
| POST | `/api/language` | Update preferred language |
| GET | `/api/business/{session_id}` | Retrieve business profile |
| GET | `/api/history/{session_id}` | Retrieve conversation history |
| DELETE | `/api/session/{session_id}` | Reset user session |

> Update this table to match the actual routes implemented in `main.py`.

---

# 📡 Example API Flow

### Chat Request

```http
POST /api/chat
```

The frontend sends:

```json
{
  "session_id": "user-session-001",
  "message": "I want to start a bakery in Chennai",
  "language": "English"
}
```

The backend processes the request and communicates with the Claude API.

A response can contain:

```json
{
  "success": true,
  "reply": "That's a great idea! What is your approximate investment budget?",
  "language": "English",
  "is_complete": false,
  "business_profile": {
    "business_idea": "Bakery",
    "product_or_service": "",
    "target_customers": "",
    "location": "Chennai",
    "budget": "",
    "customer_problem": "",
    "usp": "",
    "goals": "",
    "scale": "",
    "marketing_preference": ""
  }
}
```

> Update the request and response examples to match your actual backend schemas.

---

# ✅ Feasibility

## Technical Feasibility

GrowSphere is technically feasible because it uses established technologies such as React, FastAPI, and the Anthropic Claude API.

The modular architecture allows individual components to be upgraded without rebuilding the entire application.

The system can support:

- AI model upgrades
- Additional languages
- New business tools
- External APIs
- Independent frontend and backend deployment

---

## Operational Feasibility

GrowSphere is designed to be simple for non-technical users.

Users do not need prior business knowledge or technical expertise. They can interact naturally through voice or text and receive guidance through a conversational interface.

The system reduces the need for:

- Complex forms
- Technical business terminology
- Manual information organization
- Searching through multiple resources

---

## Economic Feasibility

The prototype uses an API-based AI model instead of training a large AI model from scratch.

This reduces:

- Development costs
- Infrastructure requirements
- Model training expenses
- Time required for deployment

Production costs can be optimized using:

- Response caching
- API usage limits
- Request optimization
- Model selection based on task complexity
- Scalable cloud infrastructure

---

# 📈 Scalability

GrowSphere is designed with a modular architecture that can scale from a hackathon prototype into a larger platform.

### Scalability Roadmap

```text
Hackathon Prototype
        ↓
Cloud Deployment
        ↓
Database Integration
        ↓
User Authentication
        ↓
Multiple AI Models
        ↓
Specialized AI Agents
        ↓
AI Business Operating System
```

Future scalability can include:

- Large numbers of concurrent users
- Persistent user profiles
- Multiple AI models
- Additional regional languages
- Domain-specific AI agents
- Business analytics
- External data integrations

---

# 📊 Performance and Success Metrics

The effectiveness of GrowSphere can be evaluated using the following metrics:

| Metric | Description |
|---|---|
| Response Time | Time taken to generate an AI response |
| Conversation Completion Rate | Percentage of users completing the business discovery process |
| Profile Completion Rate | Percentage of required business fields successfully collected |
| Question Relevance | Relevance of AI-generated follow-up questions |
| Language Accuracy | Quality of multilingual interaction |
| Voice Recognition Accuracy | Accuracy of converting speech into usable input |
| User Engagement | Number of interactions per session |
| User Satisfaction | Feedback collected from users |

### Primary Success Metric

> **How effectively can GrowSphere transform an unstructured business idea into a structured and actionable business profile?**

---

# 🌍 Impact

GrowSphere aims to reduce the accessibility gap between people and AI-powered business guidance.

### Expected Impact

- Makes business guidance more accessible
- Helps first-time entrepreneurs get started
- Reduces language barriers
- Enables voice-first interaction
- Simplifies business idea discovery
- Reduces dependence on complex forms
- Provides personalized conversational guidance

### Social Impact

The platform can particularly benefit users who:

- Prefer regional languages
- Have limited digital literacy
- Are uncomfortable with text-heavy applications
- Are exploring entrepreneurship for the first time

---

# 🔒 Security and Privacy

User trust is an important part of the GrowSphere platform.

A production-ready implementation can include:

- Secure API key management
- Environment-based secrets
- HTTPS communication
- User authentication
- Data encryption
- Consent-based data storage
- Data retention policies
- Access control

API keys and sensitive environment variables are never committed to the public repository.

---

# ⚠️ Risks and Mitigation

| Risk | Mitigation |
|---|---|
| AI-generated inaccurate responses | Verified data sources and validation mechanisms |
| External AI API failure | Fallback AI models and graceful error handling |
| High API costs | Caching and model optimization |
| Voice recognition errors | Transcript correction and improved speech models |
| Language limitations | Continuous addition of regional language support |
| Data privacy concerns | Encryption, consent, and secure data handling |

---

# 🏆 Competitive Advantage

### Traditional Approach

```text
User
  ↓
Search Online
  ↓
Read Multiple Resources
  ↓
Fill Forms
  ↓
Figure Out What to Do Next
```

### GrowSphere

```text
User
  ↓
Share an Idea
  ↓
AI Understands
  ↓
AI Identifies Missing Information
  ↓
AI Asks Relevant Questions
  ↓
AI Organizes Requirements
  ↓
AI Guides the User
```

### Our Differentiator

> **GrowSphere does not simply provide answers. It identifies what the user may not know yet and guides them by asking the right questions.**

---

# 🛣️ Future Roadmap

## Phase 1 — Current Prototype

- AI conversational business guidance
- Voice interaction
- Multilingual support
- Dynamic follow-up questions
- Business profile generation

## Phase 2 — Intelligent Business Planning

- Personalized business roadmaps
- Market research
- Competitor analysis
- Financial planning
- Business model recommendations

## Phase 3 — Business Launch Assistance

- Funding discovery
- Loan and scheme recommendations
- Business registration guidance
- Marketing strategy
- Customer acquisition planning

## Phase 4 — AI Business Operating System

- Specialized AI business agents
- Automated business workflows
- Real-time business analytics
- Personalized growth recommendations
- End-to-end entrepreneur support

---

# 🎯 Project Highlights

```text
✓ AI-Powered Conversational Guidance
✓ Voice-First User Experience
✓ Multilingual Interaction
✓ Context-Aware AI Conversations
✓ Dynamic Follow-up Questions
✓ Structured Business Profile Generation
✓ FastAPI Backend
✓ React Frontend
✓ Anthropic Claude API Integration
✓ Modular and Scalable Architecture
```

---

# 👥 Team

## Marine_Matrix

| Member | Role |
|---|---|
| **Elfreeda Jesusha J** | Team Lead |
| **Sriranjani M** | Team Member |
| **Kanusha Sree S** | Team Member |
| **Ramya S** | Team Member |

---

# 🔮 Vision

> **Every successful business starts with an idea. GrowSphere helps you take the next step.**

Our long-term vision is to evolve GrowSphere into an **AI-powered Business Operating System** that supports entrepreneurs from their first idea through business growth.

## GrowSphere

### Your Idea. Your Language. Your AI Business Co-Founder.

---

# 📄 License

This project was developed as a hackathon project by **Team Marine_Matrix**.
