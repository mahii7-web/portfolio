/* ============================================================
   EDIT THIS FILE to change anything on your website.
   Save, refresh the page, done. No other file needs touching.
   ============================================================ */
window.SITE = {
  name: "Mahilesh S",
  role: "Full Stack Developer and AI & Data Science undergraduate.",
  intro: "I build web applications and machine learning tools, and I deploy them so people can actually use them.",
  about: "I’m an Artificial Intelligence and Data Science undergraduate at SNS College of Engineering with a strong interest in full stack development and software engineering. I work in Python, Java, JavaScript and databases, and I enjoy solving problems, building practical solutions and learning new technologies.",
  facts: [
    ["Studying", "B.Tech, Artificial Intelligence and Data Science, graduating 2028"],
    ["College", "SNS College of Engineering"],
    ["Based in", "Coimbatore, Tamil Nadu"]
  ],
  email: "mahilesh001@gmail.com",
  phone: "+919597372394",
  phoneLabel: "+91 95973 72394",
  github: "https://github.com/mahii7-web",
  linkedin: "https://www.linkedin.com/in/mahileshs",

  /* Add a project by copying one block. "live" is optional: paste a URL to show a Live demo button. */
  projects: [
    {
      name: "ResistanceIQ",
      role: "Full Stack Developer",
      summary: "A research platform that forecasts pesticide resistance in arthropod pests from a compound’s structure, with confidence intervals.",
      details: [
        "Python FastAPI backend with RDKit cheminformatics and scikit-learn models, and a React and Vite frontend.",
        "Flags new chemistries that fall outside the training data and ranks candidate compounds for lab testing.",
        "Includes role-based login, OTP password reset, PDF/CSV/JSON report export and a Pytest suite.",
        "Frontend deployed on Vercel, backend on Render, with PostgreSQL as the database.",
        "Built for research and validation. Its predictions are not approved for agricultural advice."
      ],
      tags: ["Python", "FastAPI", "React", "Machine Learning", "PostgreSQL", "Vercel", "Render"],
      repo: "https://github.com/mahii7-web/ResistanceIQ",
      live: ""
    },
    {
      name: "AgriSense AI",
      role: "AI/ML Developer",
      summary: "Recommends suitable crops for a field from 8 soil and weather conditions, with a plain-language explanation.",
      details: [
        "Uses K-Means clustering to group 22 crops into agronomic zones, then ranks crops by a suitability score.",
        "Streamlit dashboard with PCA cluster maps, radar charts, an elbow curve and a correlation heatmap built in Plotly.",
        "Uses a dataset of 220 records generated from agronomic reference profiles, and includes a Pytest suite."
      ],
      tags: ["Python", "Streamlit", "Machine Learning"],
      repo: "https://github.com/mahii7-web/agrisense-ai",
      live: ""
    },
    {
      name: "VaraVaakku",
      role: "Developer",
      summary: "A multilingual fake news detector that checks Tamil, Hindi and English text and explains its verdict.",
      details: [
        "Shows a confidence score and highlights flagged phrases such as ALL-CAPS words, repeated punctuation and sensational terms.",
        "Detects the language with xlm-roberta, then classifies the text with mDeBERTa-v3 using Hugging Face Transformers.",
        "Flask API with /classify and /samples endpoints, a web dashboard and unit tests. Built for problem statement AI-03.",
        "It flags misleading language patterns. It does not verify facts against live news sources."
      ],
      tags: ["Python", "Flask", "Machine Learning"],
      repo: "https://github.com/mahii7-web/Fake-News-Detector",
      live: ""
    },
    {
      name: "API Documentation and SDK Generator",
      role: "Developer",
      summary: "Generates an OpenAPI spec and Python and JavaScript client SDKs straight from your FastAPI backend code.",
      details: [
        "Parses routes, models and docstrings, then uses a local LLM (llama3 through Ollama) to write the OpenAPI 3.0.3 spec.",
        "Watch mode regenerates everything automatically when your files change. SDKs are built with openapi-generator-cli."
      ],
      tags: ["Python", "FastAPI", "Ollama"],
      repo: "https://github.com/mahii7-web/API-doc-generator",
      live: ""
    }
  ],

  skills: [
    ["Languages", ["Python", "Java", "JavaScript", "HTML", "CSS"]],
    ["Tools and platforms", ["Git and GitHub", "Visual Studio Code", "FastAPI", "Flask", "React", "Streamlit", "Hugging Face Transformers", "Ollama", "PostgreSQL", "Vercel", "Render"]],
    ["Core knowledge", ["Full stack development", "Machine learning", "Data structures and algorithms", "Database management systems", "Object-oriented programming", "Operating systems", "Computer networks"]],
    ["Working style", ["Communication", "Problem-solving", "Teamwork", "Adaptability", "Quick learning"]]
  ]
};
