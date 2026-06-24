# InterviewAI

> AI-powered mock interviews with real-time feedback, voice interaction, performance analytics, and personalized coaching.

![React](https://img.shields.io/badge/React-18-blue)
![Groq](https://img.shields.io/badge/Groq-Llama_3.3-green)
![License](https://img.shields.io/badge/License-MIT-orange)

## Overview

InterviewAI helps candidates prepare for technical and non-technical interviews through realistic AI-driven interview sessions. The platform generates role-specific questions, evaluates responses, provides detailed feedback, and tracks performance over time.

Built using React and Groq's ultra-fast LLM inference.

---

## Features

### AI Interview Sessions

* Dynamic interview generation
* Multiple difficulty levels
* Role-specific questions
* Context-aware follow-up questions

### Voice Interaction

* Speech-to-text answer submission
* Hands-free interview experience
* Browser-native speech recognition

### Performance Evaluation

* Overall interview score
* Communication assessment
* Technical competency analysis
* Problem-solving evaluation
* Actionable improvement suggestions

### Analytics Dashboard

* Progress tracking
* Historical performance trends
* Skill breakdown analysis
* Best and average score metrics

### Session History

* Complete interview records
* Feedback review
* Performance comparison

---

## Supported Roles

| Category             | Roles                                                    |
| -------------------- | -------------------------------------------------------- |
| Software Engineering | Software Engineer, Backend Engineer, Full Stack Engineer |
| Frontend             | Frontend Developer                                       |
| Data                 | Data Analyst                                             |
| AI & ML              | Machine Learning Engineer                                |
| Infrastructure       | DevOps Engineer                                          |
| Product              | Product Manager                                          |

---

## Tech Stack

* React 18
* Groq API
* Llama 3.3 70B
* React Router
* Web Speech API
* Local Storage

---

## Quick Start

### Clone Repository

```bash
git clone https://github.com/your-username/interviewai.git
cd interviewai
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file:

```env
REACT_APP_GROQ_API_KEY=your_api_key_here
```

### Run Development Server

```bash
npm start
```

Application will be available at:

```text
http://localhost:3000
```

---

## Project Architecture

```text
src/
├── components/
├── pages/
├── utils/
├── App.jsx
├── constants.js
└── index.js
```

---

## Deployment

### Vercel

```bash
npm run build
```

1. Push repository to GitHub
2. Import project into Vercel
3. Add environment variable:

```env
REACT_APP_GROQ_API_KEY
```

4. Deploy

---

## Security

* API keys stored through environment variables
* No backend required
* User data stored locally
* No database dependencies

---

## Roadmap

* AI voice interviewer
* Video interview mode
* Resume analysis
* ATS scoring
* Multi-language support
* Team hiring dashboard

---

## License

MIT License

---

Built with React and Groq AI.
