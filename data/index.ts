export const personal = {
  name: "Yasi Mo",
  initials: "YM",
  title: "Data Scientist | AI & Automation",
  tagline: "Turning complex data into decisions that matter.",
  description:
    "I started as an engineer. Then data stole my heart. Turns out the hardest problems need both.",
  email: "y4si.mo@gmail.com",
  linkedin: "https://www.linkedin.com/in/yasi-mo/",
  github: "https://github.com/JYasimo",
  location: "Brisbane, Australia",
};

export const about = {
  headline: "Not your typical data story.",
  body: [
    "I'm Yasi. Engineer by origin, data scientist by a happy accident.",
    "I started out studying materials engineering — the kind where you think about how things are built, why they fail, and what makes them last. Somewhere along the way I stumbled into data science, and something just clicked. I enrolled in a Master's at UTS almost on a whim, ended up graduating with a 6.94/7 GPA, and haven't looked back since.",
    "These days I spend my time building things that help people see clearly — automated pipelines that surface problems before anyone noticed they existed, ML models that assist real clinical decisions, dashboards that turn noise into something you can actually act on.",
    "The engineering brain never switched off. It just found better problems to chew on. Coming from a different background isn't a detour — it's the whole point.",
  ],
  highlights: [
    { label: "First Prize AI Research Project", value: "🏆" },
    { label: "GPA 6.94 / 7", value: "🎓" },
    { label: "End-to-End Automated ML Pipelines", value: "⚙️" },
    { label: "Data Storytelling & Analytics", value: "📊" },
  ],
};

export type Project = {
  id: string;
  title: string;
  category: string;
  categoryColor: string;
  problem: string;
  approach: string;
  tools: string[];
  outcome: string;
  highlight: string;
  featured: boolean;
  image?: string;
  award?: string;
};

export const projects: Project[] = [
  {
    id: "skin-cancer",
    title: "Sun Screen App — Deep Learning for Early Skin Cancer Detection",
    category: "Machine Learning",
    categoryColor: "blue",
    problem:
      "Skin cancer is one of the fastest-growing health challenges globally, but access to dermatological care is limited for rural and underserved communities, leading to delayed diagnoses.",
    approach:
      "Built \"Sun Screen\" — an end-to-end multimodal ML application that preprocesses skin lesion images (hair removal, lesion isolation, cropping), runs predictions through six custom Convolutional Neural Networks (CNNs), and combines image predictions with tabular patient metadata through a secondary fusion model for a final classification.",
    tools: [
      "Python",
      "TensorFlow / Keras",
      "CNN architectures",
      "Multimodal fusion modelling",
      "ISIC database",
      "Image preprocessing pipelines",
    ],
    outcome:
      "Won 1st Place at the MDSi Innovation Lab Showcase 2024, hosted by the UTS Transdisciplinary School. Awarded for excellence in Innovation & Creativity, Data Analysis & Methodology, Impact & Relevance, Presentation Quality, and Teamwork & Collaboration. Full project title: \"Deep Learning for Early Detection: A Multi-Modal Approach to Identifying Malignant Lesions Using Dermoscopic and Non-Dermoscopic Images.\"",
    highlight: "🏆 1st Place — MDSi iLab Showcase 2024",
    featured: true,
    image: "/images/project-skinscreen.jpg",
    award: "🏆 1st Place — iLab Showcase 2024",
  },
  {
    id: "reporting-automation",
    title: "Automated Operational Reporting System",
    category: "Automation & Analytics",
    categoryColor: "green",
    problem:
      "An operations team was spending 15–20 hours per week manually compiling performance reports from disparate data sources across internal databases, SharePoint, and third-party platforms. The process was error-prone and left no time for analysis.",
    approach:
      "Designed an end-to-end automation pipeline using Python and Power Automate to extract, validate, and transform data from multiple sources. Built dynamic Power BI dashboards with automated distribution via SharePoint, replacing manual Excel workflows entirely.",
    tools: ["Python", "Power BI", "Power Automate", "SharePoint", "SQL", "DAX"],
    outcome:
      "Reduced weekly reporting effort by over 80%, compressing a 2-day manual process to under 2 hours of automated delivery. Analysts redirected time from data wrangling to strategic insight generation.",
    highlight: "80% reduction in manual reporting time",
    featured: true,
  },
  {
    id: "ai-literacy",
    title: "AI Across Disciplines — Embedding GenAI Literacy at UTS",
    category: "AI Education",
    categoryColor: "purple",
    problem:
      "Teams across the organisation were underutilising AI tools. The gap wasn't technical — it was conceptual. People didn't know how to frame problems for AI or apply tools like LLMs to their actual workflows.",
    approach:
      "Designed and facilitated a multi-session AI literacy curriculum covering AI fundamentals, responsible use, prompt engineering techniques, and practical integration exercises. Sessions were tailored to non-technical staff with hands-on group activities.",
    tools: ["Curriculum Design", "Prompt Engineering", "LLMs", "Facilitation", "Evaluation Design"],
    outcome:
      "Delivered workshops to 50+ team members across multiple departments. Post-program survey showed 78% of participants reported measurable improvement in confidence using AI tools in their daily work.",
    highlight: "78% uplift in AI tool confidence · 50+ staff",
    featured: true,
  },
  {
    id: "housing-analytics",
    title: "Housing Sector Analytics — Statistical Modelling & Insights",
    category: "Data Analytics",
    categoryColor: "orange",
    problem:
      "A not-for-profit housing industry body needed data-driven insights from their internal database to support informed decision-making and optimise community housing outcomes.",
    approach:
      "Accessed and integrated datasets using SQL Server Manager. Performed extensive feature engineering to create comparable metrics across organisational levels. Conducted EDA using p-values, scatter plots with trendlines, and Pearson correlation to identify feature-target relationships. Implemented a feature selection loop using RMSE benchmarking and ran iterative ML experiments to identify the most statistically significant predictors. Analysed multicollinearity and interaction effects between features.",
    tools: ["SQL Server", "Python", "scikit-learn", "Statistical Modelling"],
    outcome:
      "Delivered data-driven insights that enabled the housing body to identify key performance drivers and make more informed decisions around community housing outcomes. Statistical analysis surfaced significant predictors previously hidden in siloed organisational data.",
    highlight: "Statistical insights · Community housing impact",
    featured: false,
  },
  {
    id: "portfolio-itself",
    title: "The Portfolio Itself",
    category: "Side Project",
    categoryColor: "blue",
    problem: "",
    approach: "",
    tools: ["Claude Code", "Next.js", "Tailwind CSS", "Framer Motion", "Vercel"],
    outcome: "",
    highlight: "Built with Claude Code",
    featured: false,
  },
];

export type ExperienceItem = {
  title: string;
  company: string;
  period: string;
  description: string;
  tags: string[];
  type: "work" | "education" | "other";
  current?: boolean;
  link?: string;
  linkText?: string;
};

export const experience: ExperienceItem[] = [
  {
    title: "Technical Data Analyst — Operations & Engineering Analytics",
    company: "Urban Utilities",
    period: "Mar 2025 – Present",
    description: "",
    tags: ["Power BI", "Python", "ML", "NLP", "Automation", "SQL", "Azure DevOps", "Jira"],
    type: "work",
    current: true,
  },
  {
    title: "Tutor & Marker — Machine Learning Algorithms and Applications",
    company: "University of Technology Sydney",
    period: "Aug 2024 – Present",
    description: "",
    tags: ["ML Teaching", "Python", "Model Evaluation"],
    type: "work",
    current: true,
  },
  {
    title: "Master of Data Science and Innovation",
    company: "University of Technology Sydney",
    period: "2023 – 2024",
    description: "GPA 6.94/7 · High Distinction",
    tags: ["Machine Learning", "Deep Learning", "Python", "Research", "Statistics"],
    type: "education",
    link: "https://www.uts.edu.au/case-studies/what-you-can-do-with-a-master-of-data-science-yasis-story",
    linkText: "Read my UTS case study",
  },
  {
    title: "Data Analyst (Internship)",
    company: "CHIA NSW",
    period: "Jul 2024 – Dec 2024",
    description: "",
    tags: ["SQL Server", "Python", "Statistical Analysis", "Feature Engineering"],
    type: "work",
  },
  {
    title: "Educational Data Analyst — AI Across Disciplines",
    company: "University of Technology Sydney",
    period: "Jul 2024 – Dec 2024",
    description: "",
    tags: ["AI Education", "Curriculum Design", "Facilitation"],
    type: "work",
    link: "https://educationexpress.uts.edu.au/blog/2024/11/22/students-as-partners-on-course-to-empowering-uts-students-with-genai-literacy/",
    linkText: "Read the UTS article",
  },
  {
    title: "Bachelor of Materials Engineering",
    company: "",
    period: "2017 – 2021",
    description: "",
    tags: [],
    type: "education",
  },
];

export const skills: Record<string, string[]> = {
  "Machine Learning & AI": [
    "Deep Learning (CNN, RNN)",
    "Transformers & LLMs",
    "Transfer Learning",
    "scikit-learn",
    "TensorFlow / Keras",
    "Model Interpretability",
  ],
  "Data Analytics": [
    "Exploratory Data Analysis",
    "Statistical Modelling",
    "SQL",
    "pandas / NumPy",
    "Time Series Analysis",
    "A/B Testing",
  ],
  Visualisation: [
    "Power BI",
    "Tableau",
    "Matplotlib / Seaborn",
    "Plotly",
    "Dashboard Design",
    "DAX",
  ],
  "Automation & Tools": [
    "Power Automate",
    "SharePoint",
    "ETL Pipelines",
    "Python Scripting",
    "Git / GitHub",
    "Jupyter",
  ],
  Programming: ["Python", "SQL", "R", "Bash", "HTML / CSS"],
};
