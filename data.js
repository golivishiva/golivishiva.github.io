/**
 * =====================================================================
 *  G. SHIVAJI — PORTFOLIO DATA & LINK CONFIGURATION
 *  Single source of truth for the entire portfolio.
 *
 *  HOW TO ADD YOUR EXACT URLS:
 *  Update the URLs inside `PORTFOLIO_DATA.links` and each project /
 *  certification `repoUrl` below. Every button, modal, command palette
 *  entry, and resume link updates automatically.
 * =====================================================================
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "G. SHIVAJI",
    shortName: "GS",
    headline: "AI/ML Engineer | Data Science",
    availability: "Available full-time from 1 January 2027",
    availabilityShort: "Open to Full-Time · Jan 2027",
    location: "Tirupati, Andhra Pradesh, India",
    email: "shivas35147@gmail.com",
    phone: "+91 8885452700",
    phoneHref: "tel:+918885452700",
    summary:
      "Computer Science undergraduate with hands-on experience in Python, Machine Learning, Generative AI, RAG pipelines, and LLM-based agents. Experienced in developing end-to-end AI applications involving document processing, OCR, semantic retrieval, and computer vision. Seeking entry-level AI/ML Engineer and Data Science opportunities.",
    roles: [
      "AI/ML Engineer",
      "Generative AI & RAG Builder",
      "LLM Agent Developer",
      "Data Science Undergraduate",
      "Computer Vision Practitioner",
    ],
    // Replace these with your exact profile URLs when publishing
    links: {
      linkedin: "https://www.linkedin.com/in/g-shivaji-1bb098325/",
      github: "https://github.com/golivishiva",
      leetcode: "https://leetcode.com/u/shivagolivi/",
      isPlaceholderLinks: false,
    },
  },

  metrics: [
    { value: 50, prefix: "Top ", suffix: "", label: "AI Skill Contest", sub: "Among 7,500+ candidates" },
    { value: 200, prefix: "", suffix: "+", label: "LeetCode Solved", sub: "100 Days Badge" },
    { value: 8.69, decimals: 2, prefix: "", suffix: "", label: "B.Tech CGPA", sub: "Mohan Babu University" },
    { value: 1.5, decimals: 1, prefix: "<", suffix: "s", label: "RAG Latency", sub: "Car Lease Analyzer" },
  ],

  architecturePipeline: [
    {
      id: "ingest",
      step: "01",
      title: "Ingest & OCR",
      tag: "Document Layer",
      tools: ["PyMuPDF", "Tesseract OCR", "OpenCV", "ETL"],
      summary:
        "Extracts clean text and visual signals from multi-page PDFs, scanned lease agreements, medical lab reports, and crop leaf images.",
      projects: ["Car Lease Contract Analyzer", "MediLens", "Crop Leaf Disease Classifier"],
      metric: "PDF + Image + Email inputs",
    },
    {
      id: "embed",
      step: "02",
      title: "Chunk & Embed",
      tag: "Semantic Layer",
      tools: ["Sentence Transformers", "Hugging Face", "GLCM / HSV", "NumPy"],
      summary:
        "Splits unstructured documents into overlapping semantic chunks or extracts structured visual descriptors (RGB/HSV + GLCM texture) for downstream retrieval and classification.",
      projects: ["Car Lease Contract Analyzer", "Crop Leaf Disease Classifier"],
      metric: "Context-preserving chunks",
    },
    {
      id: "retrieve",
      step: "03",
      title: "Vector Search",
      tag: "Memory Layer",
      tools: ["ChromaDB", "Pinecone", "SQLite", "Semantic Search"],
      summary:
        "Indexes dense vector embeddings in ChromaDB/Pinecone for low-latency semantic retrieval while persisting structured state and history in SQLite.",
      projects: ["Car Lease Contract Analyzer", "AI Job Application Tracker", "MediLens"],
      metric: "<1.5s query response",
    },
    {
      id: "reason",
      step: "04",
      title: "LLM & Tool Calling",
      tag: "Agent Layer",
      tools: ["Groq LLM", "LangChain", "AI Agents", "Prompt Engineering"],
      summary:
        "Orchestrates grounded LLM generation, multi-step tool calling, and source-cited Q&A—preventing duplicates and generating tailored outputs.",
      projects: ["AI Job Application Tracker", "MediLens", "Car Lease Contract Analyzer"],
      metric: "3-tool autonomous flow",
    },
    {
      id: "validate",
      step: "05",
      title: "Guardrails & UI",
      tag: "Reliability Layer",
      tools: ["Pydantic", "pytest", "Flask", "Streamlit"],
      summary:
        "Validates every LLM output against strict Pydantic schemas, enforces reference-range checks, backs workflows with 19 automated pytest tests, and ships clean user interfaces.",
      projects: ["AI Job Application Tracker", "MediLens", "Crop Leaf Disease Classifier"],
      metric: "Schema-strict JSON",
    },
  ],

  experience: [
    {
      id: "infosys-intern",
      role: "AI / Software Engineering Virtual Intern",
      company: "Infosys Springboard",
      location: "Remote",
      period: "Nov 2025 – Jan 2026",
      badge: "Team Lead · 5 Members",
      repoUrl: "https://github.com/golivishiva/AI-Car_Contract-Analyser",
      highlights: [
        "Led a 5-member project team, coordinating task assignments, monitoring progress, and delivering a 20-slide project presentation to 3 Infosys representatives and approximately 1,000 interns.",
        "Developed a Python-based OCR and Retrieval-Augmented Generation (RAG) pipeline for an AI-powered Car Lease Contract Analyzer to extract financial clauses, fees, and risk-related terms from PDF lease agreements.",
        "Implemented document chunking, embedding-based semantic retrieval, and ChromaDB vector search with LLM APIs to generate context-aware, source-cited responses.",
        "Optimized and tested query-processing workflows, with reported response times below 1.5 seconds; implemented structured prompting and validation checks for reliable extraction of numerical lease conditions.",
      ],
      stats: [
        { label: "Team Led", value: "5" },
        { label: "Audience", value: "~1,000" },
        { label: "Slides", value: "20" },
        { label: "Latency", value: "<1.5s" },
      ],
      stack: ["Python", "OCR", "RAG", "ChromaDB", "Embeddings", "LLM APIs", "Prompt Engineering"],
    },
  ],

  projects: [
    {
      id: "job-tracker-agent",
      index: "01",
      title: "AI Job Application Tracker & Outreach Agent",
      shortTitle: "Job Tracker & Outreach Agent",
      tagline: "Autonomous tool-calling agent that parses job postings, blocks duplicates, and drafts personalized recruiter outreach.",
      categories: ["genai", "agents"],
      accent: "#38bdf8",
      status: "Flagship Project",
      repoUrl: "https://github.com/golivishiva/job-traker-agent",
      keyMetric: "19 pytest tests",
      keyMetricSub: "Automated test suite",
      stack: ["Python", "AI Agents", "LLM APIs", "Tool Calling", "Pydantic", "SQLite", "Streamlit", "pytest"],
      skillsUsed: ["Python", "AI Agents", "LLM APIs", "Pydantic", "SQLite", "Streamlit", "pytest", "Structured JSON Output", "Prompt Engineering"],
      bullets: [
        "Developed a Python AI agent to extract company names, job roles, deadlines, and required skills from job postings and recruiter emails.",
        "Implemented structured information extraction using LLM APIs and Pydantic validation for consistent, schema-compliant outputs.",
        "Designed a tool-calling workflow with extract_job_details, check_duplicate_application, and save_and_draft_email to automate application processing and prevent duplicate entries.",
        "Stored application records in SQLite with CSV export for Google Sheets, generated personalized outreach and follow-up email drafts from resume details, and added 19 automated pytest tests.",
      ],
      demoType: "agent-simulator",
      demoNote: "Illustrative interactive trace showing the 3-tool pipeline described on the resume.",
      demoScenarios: [
        {
          id: "fresh",
          label: "New Posting",
          input:
            "Hi Shivaji, Acme AI Labs is hiring an AI/ML Engineer Intern (RAG & Python) in Bengaluru. Apply by 15 Jan 2027. Skills: Python, ChromaDB, LangChain, SQL.",
          steps: [
            {
              tool: "extract_job_details()",
              status: "VALIDATED",
              output: `{
  "company": "Acme AI Labs",
  "role": "AI/ML Engineer Intern",
  "deadline": "2027-01-15",
  "required_skills": ["Python", "ChromaDB", "LangChain", "SQL"]
}`,
            },
            {
              tool: "check_duplicate_application()",
              status: "CLEAR",
              output: `{
  "is_duplicate": false,
  "matched_rows": 0,
  "store": "sqlite:///applications.db"
}`,
            },
            {
              tool: "save_and_draft_email()",
              status: "SAVED + DRAFTED",
              output: `Subject: Application — AI/ML Engineer Intern | G. Shivaji

Hi Hiring Team at Acme AI Labs,
I'm a final-year CS undergrad (CGPA 8.69/10) who built OCR + ChromaDB RAG pipelines at Infosys Springboard (<1.5s latency) and Pydantic-validated LLM agents. Available full-time from 1 Jan 2027.

Best,
G. Shivaji · +91 8885452700`,
            },
          ],
        },
        {
          id: "duplicate",
          label: "Duplicate Email",
          input:
            "Reminder: Acme AI Labs — AI/ML Engineer Intern role closes soon (15 Jan 2027). Please confirm your application.",
          steps: [
            {
              tool: "extract_job_details()",
              status: "VALIDATED",
              output: `{
  "company": "Acme AI Labs",
  "role": "AI/ML Engineer Intern",
  "deadline": "2027-01-15",
  "source": "recruiter_email_followup"
}`,
            },
            {
              tool: "check_duplicate_application()",
              status: "BLOCKED",
              output: `{
  "is_duplicate": true,
  "existing_record_id": "APP-042",
  "reason": "Company + role already recorded in SQLite"
}`,
            },
            {
              tool: "save_and_draft_email()",
              status: "FOLLOW-UP MODE",
              output: `Skipped duplicate insert. Generated polite follow-up draft linked to APP-042 instead of creating a redundant row.`,
            },
          ],
        },
      ],
    },
    {
      id: "medilens",
      index: "02",
      title: "MediLens – AI Medical Lab Report Explainer",
      shortTitle: "MediLens Lab Explainer",
      tagline: "Flask + OCR + Groq LLM web app that converts PDF/image lab reports into structured insights, abnormal flags, and report-specific chat.",
      categories: ["genai", "rag"],
      accent: "#2dd4bf",
      status: "Full-Stack AI",
      repoUrl: "https://github.com/golivishiva/MediLens_AI_Full_Project",
      keyMetric: "PDF + Image OCR",
      keyMetricSub: "PyMuPDF + Tesseract",
      stack: ["Python", "Flask", "SQLite", "Groq LLM", "PyMuPDF", "Tesseract OCR", "Pydantic", "HTML", "CSS"],
      skillsUsed: ["Python", "Flask", "SQLite", "LLMs", "Tesseract OCR", "Pydantic", "Structured JSON Output", "REST APIs"],
      bullets: [
        "Developed a Flask web app that processes uploaded lab reports in PDF and image formats using PyMuPDF and Tesseract OCR.",
        "Integrated Groq LLM APIs with Pydantic validation to extract structured medical test information, including test names, values, units, and reference ranges.",
        "Implemented an analysis module to compare extracted test values against reference ranges and flag abnormal or review-required results.",
        "Built user authentication and SQLite storage for separate user accounts, report history, and report-specific AI chat.",
      ],
      demoType: "medilens-simulator",
      demoNote: "Illustrative reference-range comparison preview (sample values for demonstration only, not medical advice).",
      sampleTests: [
        { name: "Hemoglobin", value: 11.2, unit: "g/dL", low: 13.0, high: 17.0, note: "Below reference range — flagged for review." },
        { name: "Fasting Glucose", value: 94, unit: "mg/dL", low: 70, high: 100, note: "Within standard reference interval." },
        { name: "Total Cholesterol", value: 218, unit: "mg/dL", low: 125, high: 200, note: "Above threshold — review recommended." },
        { name: "Vitamin D (25-OH)", value: 38, unit: "ng/mL", low: 30, high: 100, note: "Normal range." },
      ],
    },
    {
      id: "crop-leaf-classifier",
      index: "03",
      title: "Crop Leaf Disease Classifier",
      shortTitle: "Crop Leaf Classifier",
      tagline: "Computer vision pipeline combining RGB/HSV color and GLCM texture features with scaled SVM, Random Forest, and KNN classifiers.",
      categories: ["cv"],
      accent: "#4ade80",
      status: "CV & Classical ML",
      repoUrl: "https://github.com/golivishiva/Crop_Leaf_Disease_Classifier",
      keyMetric: "3 Models Compared",
      keyMetricSub: "SVM · RF · KNN",
      stack: ["Python", "OpenCV", "NumPy", "Scikit-learn", "SVM", "Random Forest", "KNN", "GLCM", "Streamlit"],
      skillsUsed: ["Python", "OpenCV", "NumPy", "Scikit-learn", "SVM", "Random Forest", "KNN", "Classification", "Model Evaluation", "Streamlit"],
      bullets: [
        "Developed an image-based crop disease classifier using OpenCV to preprocess leaf images and extract visual features.",
        "Extracted color features (RGB/HSV) and texture features using Gray-Level Co-occurrence Matrix (GLCM) for disease identification.",
        "Implemented and compared SVM, Random Forest, and KNN classifiers using Scikit-learn, incorporating feature scaling and cross-validation.",
        "Evaluated model performance using accuracy, precision, recall, F1-score, and confusion matrices; developed an interactive Streamlit application displaying predicted disease classes, confidence estimates, and crop-management guidance with low-confidence warnings.",
      ],
      demoType: "cv-explorer",
      demoNote: "Architecture & feature-pipeline explorer based on resume specs (exact benchmark scores are not listed on the resume).",
      models: [
        {
          id: "svm",
          name: "Support Vector Machine (SVM)",
          strength: "Effective on scaled high-dimensional RGB/HSV + GLCM feature vectors with strong decision margins.",
          pipeline: ["OpenCV Preprocess", "StandardScaler", "RBF/Linear Margin", "Cross-Validation"],
          metrics: ["Accuracy", "Precision", "Recall", "F1-Score", "Confusion Matrix"],
          guidance: "Handles compact tabular visual descriptors cleanly; pairs with confidence checks for borderline samples.",
        },
        {
          id: "rf",
          name: "Random Forest Classifier",
          strength: "Ensemble decision trees capture nonlinear interactions between color histograms and texture contrast.",
          pipeline: ["OpenCV Preprocess", "GLCM Extraction", "Ensemble Bagging", "Cross-Validation"],
          metrics: ["Accuracy", "Precision", "Recall", "F1-Score", "Confusion Matrix"],
          guidance: "Naturally robust to noisy leaf backgrounds and provides clear class probability estimates.",
        },
        {
          id: "knn",
          name: "K-Nearest Neighbors (KNN)",
          strength: "Distance-based baseline heavily dependent on consistent feature scaling across HSV and GLCM ranges.",
          pipeline: ["OpenCV Preprocess", "Feature Scaling", "Distance Voting", "Cross-Validation"],
          metrics: ["Accuracy", "Precision", "Recall", "F1-Score", "Confusion Matrix"],
          guidance: "Useful comparative baseline highlighting why scaling and cross-validation matter in classical CV.",
        },
      ],
    },
    {
      id: "car-lease-rag",
      index: "04",
      title: "Car Lease Contract Analyzer (RAG)",
      shortTitle: "Car Lease RAG Analyzer",
      tagline: "Infosys Springboard flagship: OCR + ChromaDB semantic retrieval extracting financial clauses, fees, and risk terms in under 1.5s.",
      categories: ["genai", "rag"],
      accent: "#a78bfa",
      status: "Infosys Internship",
      repoUrl: "https://github.com/golivishiva/AI-Car_Contract-Analyser",
      keyMetric: "<1.5s Latency",
      keyMetricSub: "Source-cited answers",
      stack: ["Python", "OCR", "RAG", "ChromaDB", "Embeddings", "Semantic Search", "LLM APIs", "Prompt Engineering"],
      skillsUsed: ["Python", "RAG", "Embeddings", "Semantic Search", "ChromaDB", "LLMs", "Tesseract OCR", "Prompt Engineering"],
      bullets: [
        "Led a 5-member Infosys Springboard team and presented a 20-slide architecture walkthrough to 3 representatives and ~1,000 interns.",
        "Built a Python OCR and Retrieval-Augmented Generation pipeline to extract financial clauses, fees, and risk-related terms from PDF lease agreements.",
        "Used document chunking, embedding-based semantic retrieval, and ChromaDB vector search with LLM APIs for context-aware, source-cited responses.",
        "Optimized query-processing workflows to reported response times below 1.5 seconds with structured prompting and numerical validation checks.",
      ],
      demoType: "rag-explorer",
      demoNote: "Illustrative RAG query preview demonstrating source-cited clause extraction.",
      queries: [
        {
          prompt: "What early termination fees apply?",
          latency: "1.12s",
          citation: "Section 8.2 · Early Termination (Chunk #14)",
          answer:
            "Extracts remaining payment calculation, disposition fee clause, and purchase-option formula—validated numerically before returning the cited response.",
          snippet:
            "\"Lessee electing early termination prior to month 36 shall remit the unpaid depreciation balance plus a disposition fee as itemized in Schedule B.\"",
        },
        {
          prompt: "Flag excessive mileage penalty terms",
          latency: "0.94s",
          citation: "Section 4.1 · Annual Mileage Cap (Chunk #07)",
          answer:
            "Retrieves annual mileage allowance and per-mile overage clause, comparing extracted numeric figures via validation checks.",
          snippet:
            "\"Annual allowance is capped at 12,000 miles; miles exceeding the cumulative limit accrue overage charges at the Schedule A rate upon turn-in.\"",
        },
        {
          prompt: "Summarize maintenance & wear risks",
          latency: "1.28s",
          citation: "Section 6.3 · Excess Wear & Tear (Chunk #11)",
          answer:
            "Surfaces lessee maintenance obligations, warranty pass-through terms, and end-of-lease inspection risk clauses with inline source references.",
          snippet:
            "\"Lessee shall maintain scheduled factory service intervals and return the vehicle free of structural damage or excessive tire wear beyond guidelines.\"",
        },
      ],
    },
  ],

  skills: [
    {
      category: "Generative AI",
      icon: "sparkles",
      items: [
        "LLMs",
        "Retrieval-Augmented Generation (RAG)",
        "AI Agents",
        "Embeddings",
        "Semantic Search",
        "ChromaDB",
        "Pinecone",
        "Prompt Engineering",
        "Structured JSON Output",
      ],
    },
    {
      category: "Deep Learning & NLP",
      icon: "brain",
      items: [
        "ANN",
        "CNN",
        "NLP",
        "Transformers",
        "Hugging Face",
        "Sentence Transformers",
        "TensorFlow",
        "Keras",
        "PyTorch",
      ],
    },
    {
      category: "Machine Learning",
      icon: "chart",
      items: [
        "Classification",
        "Decision Trees",
        "SVM",
        "Random Forest",
        "KNN",
        "Predictive Modeling",
        "Exploratory Data Analysis",
        "Model Evaluation",
      ],
    },
    {
      category: "Programming Languages",
      icon: "code",
      items: ["Python", "Java", "SQL", "JavaScript"],
    },
    {
      category: "Libraries & Frameworks",
      icon: "layers",
      items: [
        "NumPy",
        "Pandas",
        "Scikit-learn",
        "Matplotlib",
        "OpenCV",
        "LangChain",
        "Flask",
        "Streamlit",
      ],
    },
    {
      category: "Databases & Tools",
      icon: "terminal",
      items: [
        "SQLite",
        "Git",
        "GitHub",
        "GitHub Actions",
        "REST APIs",
        "ETL",
        "Pydantic",
        "pytest",
        "Google Colab",
        "Tesseract OCR",
      ],
    },
  ],

  achievements: [
    {
      id: "ai-contest",
      type: "rank",
      badge: "Top 0.67%",
      title: "AI Skill Contest",
      highlight: "Top 50 / 7,500+",
      description:
        "Ranked in the Top 50 among 7,500+ candidates in a competitive AI Skill Contest, demonstrating applied ML and GenAI problem solving.",
      percent: 99.33,
      repoUrl: "https://github.com/golivishiva",
      linkLabel: "Credential / GitHub",
    },
    {
      id: "infosys-training",
      type: "training",
      badge: "100+ Hours",
      title: "Infosys AI Training",
      highlight: "4 Core Domains",
      description:
        "Completed 100+ hours covering NLP, Generative AI, Prompt Engineering, and Data Science, with hands-on assignments and a final test per topic.",
      domains: ["NLP", "Generative AI", "Prompt Engineering", "Data Science"],
      repoUrl: "https://github.com/golivishiva",
      linkLabel: "Credential / GitHub",
    },
    {
      id: "leetcode",
      type: "dsa",
      badge: "100 Days Badge",
      title: "LeetCode Consistency",
      highlight: "200+ DSA Solved",
      description:
        "Solved 200+ Data Structures & Algorithms problems and earned the 100 Days Badge for consistent daily problem-solving practice.",
      repoUrl: "https://leetcode.com/u/shivagolivi/",
      linkLabel: "LeetCode Profile",
    },
  ],

  education: [
    {
      degree: "B.Tech – Computer Science and Engineering",
      institution: "Mohan Babu University, Tirupati",
      period: "Expected 2027",
      score: "8.69 / 10 CGPA",
      status: "In Progress",
      note: "Focused on AI/ML, Generative AI, RAG pipelines, NLP, and Data Science.",
    },
    {
      degree: "Intermediate – MPC",
      institution: "Narayana Junior College, Tirupati",
      period: "2021 – 2023",
      score: "97%",
      status: "Completed",
      note: "Strong quantitative foundation in Mathematics, Physics, and Chemistry.",
    },
    {
      degree: "SSC – Class 10",
      institution: "Sri Venkateswara Vidyanikethan, Penumuru",
      period: "2020 – 2021",
      score: "99.83% (599/600)",
      status: "Distinction",
      note: "Near-perfect academic score demonstrating analytical rigor and consistency.",
    },
  ],

  // Strictly grounded Q&A knowledge base for the "Ask Shivaji AI" recruiter assistant
  aiAssistant: {
    suggestions: [
      "Why should we hire Shivaji?",
      "Explain his RAG Car Lease project",
      "What AI agent workflows has he built?",
      "Show his competition & LeetCode stats",
      "When can he join full-time?",
      "Summarize his technical stack",
    ],
    intents: [
      {
        keywords: ["hire", "why", "strength", "fit", "recruiter", "stand out", "summary", "about"],
        source: "Summary · Experience · Honors",
        targetSection: "#about",
        answer:
          "G. Shivaji combines production-minded **Generative AI / RAG engineering** with strong **CS fundamentals**: he led a 5-member Infosys Springboard team delivering a **<1.5s OCR + ChromaDB RAG pipeline**, builds **Pydantic-validated LLM agents** backed by automated **pytest tests (19)**, ranked **Top 50 among 7,500+ candidates** in an AI Skill Contest, holds **8.69/10 CGPA**, and has solved **200+ LeetCode problems (100 Days Badge)**. He is ready for entry-level AI/ML Engineer and Data Science roles starting **1 January 2027**.",
      },
      {
        keywords: ["rag", "lease", "infosys", "springboard", "chromadb", "intern", "internship", "team", "contract", "latency", "1.5"],
        source: "Experience · Infosys Springboard",
        targetSection: "#experience",
        answer:
          "During his **AI / Software Engineering Virtual Internship at Infosys Springboard (Nov 2025 – Jan 2026, Remote)**, Shivaji led a **5-member team** and delivered a **20-slide presentation** to 3 Infosys representatives and ~1,000 interns. Technically, he built a **Python OCR + RAG Car Lease Contract Analyzer** using document chunking, embedding-based semantic retrieval, **ChromaDB** vector search, and LLM APIs for source-cited extraction of financial clauses, fees, and risks—achieving **reported response times below 1.5 seconds** with structured prompting and numerical validation.",
      },
      {
        keywords: ["agent", "job", "tracker", "outreach", "tool", "calling", "pytest", "duplicate", "email", "streamlit"],
        source: "Projects · Job Tracker Agent",
        targetSection: "#projects",
        answer:
          "His **AI Job Application Tracker & Outreach Agent** is a Python LLM agent that parses job postings and recruiter emails into **Pydantic-validated JSON**. It orchestrates three tools: `extract_job_details`, `check_duplicate_application`, and `save_and_draft_email` to prevent duplicate entries in **SQLite**, export CSVs for Google Sheets, and draft personalized outreach/follow-up emails—backed by **19 automated pytest tests** and a Streamlit UI.",
      },
      {
        keywords: ["medilens", "medical", "lab", "report", "flask", "groq", "pymupdf", "tesseract", "ocr", "health"],
        source: "Projects · MediLens",
        targetSection: "#projects",
        answer:
          "**MediLens – AI Medical Lab Report Explainer** is a full-stack **Flask + SQLite** web app that accepts lab reports in PDF and image formats via **PyMuPDF and Tesseract OCR**. It pairs **Groq LLM APIs** with **Pydantic validation** to extract test names, values, units, and reference ranges, flags abnormal or review-required values, and provides **separate authenticated accounts**, report history, and **report-specific AI chat**.",
      },
      {
        keywords: ["crop", "leaf", "disease", "vision", "opencv", "svm", "random forest", "knn", "glcm", "hsv"],
        source: "Projects · Crop Leaf Classifier",
        targetSection: "#projects",
        answer:
          "His **Crop Leaf Disease Classifier** uses **OpenCV** preprocessing to extract **RGB/HSV color** and **GLCM texture** features, then compares **SVM, Random Forest, and KNN** in Scikit-learn with feature scaling and cross-validation. Performance is evaluated via accuracy, precision, recall, F1-score, and confusion matrices, surfaced through an interactive **Streamlit** app with confidence estimates, crop-management guidance, and low-confidence warnings.",
      },
      {
        keywords: ["skill", "stack", "tech", "language", "python", "pytorch", "tensorflow", "langchain", "pinecone", "sql", "java"],
        source: "Skills Matrix",
        targetSection: "#skills",
        answer:
          "Core stack across 6 resume categories:\n• **Languages:** Python, Java, SQL, JavaScript\n• **GenAI:** LLMs, RAG, AI Agents, Embeddings, Semantic Search, ChromaDB, Pinecone, Prompt Engineering, Structured JSON Output\n• **DL & NLP:** ANN, CNN, NLP, Transformers, Hugging Face, Sentence Transformers, TensorFlow, Keras, PyTorch\n• **ML:** Classification, Decision Trees, SVM, Random Forest, KNN, Predictive Modeling, EDA, Model Evaluation\n• **Frameworks:** NumPy, Pandas, Scikit-learn, Matplotlib, OpenCV, LangChain, Flask, Streamlit\n• **Tools:** SQLite, Git, GitHub Actions, REST APIs, ETL, Pydantic, pytest, Google Colab, Tesseract OCR",
      },
      {
        keywords: ["contest", "leetcode", "dsa", "badge", "award", "rank", "top 50", "certification", "training", "achievement"],
        source: "Achievements & Certifications",
        targetSection: "#achievements",
        answer:
          "Key highlights:\n• **AI Skill Contest:** Ranked **Top 50 among 7,500+ candidates** (Top 0.67%).\n• **Infosys AI Training:** **100+ hours** covering NLP, Generative AI, Prompt Engineering, and Data Science with assignments & final tests per topic.\n• **LeetCode:** **200+ DSA problems solved** and earned the **100 Days Badge** for consistency.",
      },
      {
        keywords: ["education", "college", "university", "cgpa", "mohan babu", "degree", "btech", "intermediate", "ssc", "marks", "score"],
        source: "Education Timeline",
        targetSection: "#education",
        answer:
          "• **B.Tech CSE** — Mohan Babu University, Tirupati (Expected 2027) · **CGPA: 8.69/10**\n• **Intermediate (MPC)** — Narayana Junior College, Tirupati (2021–2023) · **97%**\n• **SSC (Class 10)** — Sri Venkateswara Vidyanikethan, Penumuru (2020–2021) · **99.83% (599/600)**",
      },
      {
        keywords: ["when", "available", "join", "contact", "email", "phone", "call", "reach", "location", "tirupati", "relocate"],
        source: "Contact & Availability",
        targetSection: "#contact",
        answer:
          "G. Shivaji is **available full-time from 1 January 2027** and is currently based in **Tirupati, Andhra Pradesh, India**.\n• **Email:** `shivas35147@gmail.com`\n• **Phone:** `+91 8885452700`\nClick the contact buttons below to copy details directly or open a pre-filled interview invite.",
      },
    ],
  },
};
