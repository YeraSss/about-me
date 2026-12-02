// All page text lives here, in both languages, so the components stay language-agnostic.
// Every fact below comes from my CV; nothing is invented for the page.

export const links = {
  email: "yerassyl.saparbekov@gmail.com",
  linkedin: "https://www.linkedin.com/in/yerassyl-saparbekov",
  github: "https://github.com/YeraSss",
  paper: "https://doi.org/10.3390/info17040351",
  nebular: "https://nebular.live/about",
};

export const content = {
  en: {
    langLabel: "Русский",
    role: "AI/ML Engineer · LLMs, RAG, NLP & Computer Vision",
    location: "Astana, Kazakhstan",
    intro:
      "I build machine-learning systems and then explain them well enough that others can build on them. My work moves between research (LLM fine-tuning, RAG, evaluation) and teaching (an AI/ML programme used by 150+ engineers). I speak Kazakh, Russian and English.",
    sections: {
      interests: "What I'm interested in",
      projects: "Projects",
      experience: "Experience",
      education: "Education",
      learn: "What I want to learn next",
      built: "How this page was built",
    },
    interests: [
      "Making LLMs measurably better: evaluations that tell you whether a change actually helped.",
      "Small, fine-tuned open models that beat larger ones on a specific task.",
      "Retrieval and grounding: answers you can trace back to a source.",
      "Teaching: turning complex ML into something a beginner can use.",
    ],
    projects: [
      {
        title: "MSc thesis: vision-language models for structured captions",
        meta: "Nazarbayev University, 2026 · LoRA, Gemma-3, Qwen2.5-VL, Qwen3-VL, Swin, SegFormer",
        text: "Fine-tuned Gemma-3-4B with LoRA and benchmarked it against recent vision-language models; the fine-tuned 4B model reached the best BLEU-4 (0.4494). A two-stage pipeline that feeds classifier predictions into the LLM improved METEOR by 26.1%. Swin Transformer reached 81.69% accuracy with statistically significant attention (p = 0.013).",
      },
      {
        title: "Evidence-grounded LLM summarization (published)",
        meta: "Information, 2026 · RAG, embeddings, clustering",
        text: "A RAG system that turns large volumes of student feedback into summaries where every claim traces back to its source. 83.0% accuracy and 0.829 Macro-F1 on the primary dataset.",
        link: { label: "Read the paper", key: "paper" },
      },
      {
        title: "Nebular (team product)",
        meta: "Alem.ai developer team · MCP",
        text: "A learning layer any AI agent (Claude, ChatGPT, Gemini, Claude Code) can plug into over MCP: the agent reads the learner's state, picks the next lesson and records evidence of skills. I contributed to development, testing and rollout.",
        link: { label: "nebular.live", key: "nebular" },
      },
      {
        title: "Chest X-ray visual question answering",
        meta: "ResNet50, BioClinicalBERT, Vision Transformer",
        text: "Prepared the NIH Chest X-Ray dataset (115k+ question–answer pairs) and reached 86% accuracy with transformer-based models.",
      },
    ],
    experience: [
      { title: "Data Analyst (AI/ML Engineering), Alem.ai Foundation", meta: "Mar 2026 – present · Astana", text: "Reference ML systems (computer vision, recommenders, LLM/RAG), an infrastructure-first AI/ML programme with MLOps (Triton, TensorRT, Docker, Prometheus/Grafana) for 150+ learners, and a 12-week AI/ML course for ~60 beginners. Presented Kazakhstan's AI ecosystem to 50+ international delegations." },
      { title: "ML Engineer, Nazarbayev University", meta: "Jan 2025 – Jan 2026 · Astana", text: "Student-feedback analysis with embedding ensembles (up to 82% accuracy), clustering and RAG." },
      { title: "Front-End Developer, KMG Kumkol", meta: "Apr 2023 – Jul 2023 · Astana", text: "A real-estate website with interactive 3D floor plans (Three.js, Vue.js, Node.js)." },
    ],
    education: [
      { title: "MSc in Computer Science", meta: "Nazarbayev University · 2024 – 2026" },
      { title: "BSc in Software Engineering, with Honors (GPA 3.63/4.0)", meta: "Astana IT University · 2021 – 2024" },
    ],
    learn: [
      "Shipping real product features end to end, from first commit to users.",
      "The modern product stack: Next.js, Vercel, Firebase, Stripe and background jobs with Trigger.dev.",
      "Building AI features that real users depend on, and measuring whether they work after launch.",
      "Working in a multilingual product used in 20+ languages.",
    ],
    builtText:
      "I built this page with Claude Code in a single session: Next.js (App Router), plain CSS, no UI libraries, deployed on Vercel. The Russian/English switch keeps all text in one content file, so adding a third language means adding one object, not touching the components.",
    contact: "Get in touch",
  },
  ru: {
    langLabel: "English",
    role: "AI/ML-инженер · LLM, RAG, NLP и компьютерное зрение",
    location: "Астана, Казахстан",
    intro:
      "Я создаю системы машинного обучения и объясняю их так, чтобы другие могли на них опираться. Моя работа сочетает исследования (дообучение LLM, RAG, оценка качества) и преподавание (AI/ML-программа, по которой учатся 150+ инженеров). Говорю на казахском, русском и английском.",
    sections: {
      interests: "Что мне интересно",
      projects: "Проекты",
      experience: "Опыт",
      education: "Образование",
      learn: "Чему хочу научиться",
      built: "Как сделана эта страница",
    },
    interests: [
      "Измеримо улучшать LLM: оценки, которые показывают, помогло ли изменение на самом деле.",
      "Небольшие дообученные открытые модели, которые обходят более крупные на конкретной задаче.",
      "Поиск и обоснованность ответов: каждое утверждение можно проследить до источника.",
      "Преподавание: превращать сложное ML в то, чем может пользоваться новичок.",
    ],
    projects: [
      {
        title: "Магистерская диссертация: VLM для структурированных описаний",
        meta: "Назарбаев Университет, 2026 · LoRA, Gemma-3, Qwen2.5-VL, Qwen3-VL, Swin, SegFormer",
        text: "Дообучил Gemma-3-4B через LoRA и сравнил с современными мультимодальными моделями; дообученная 4B-модель показала лучший BLEU-4 (0.4494). Двухэтапный пайплайн, передающий предсказания классификатора в LLM, улучшил METEOR на 26.1%. Swin Transformer достиг точности 81.69% со статистически значимым вниманием (p = 0.013).",
      },
      {
        title: "Суммаризация LLM с опорой на источники (опубликовано)",
        meta: "Information, 2026 · RAG, эмбеддинги, кластеризация",
        text: "RAG-система, которая превращает большие объёмы отзывов студентов в сводки, где каждое утверждение прослеживается до источника. Точность 83.0% и Macro-F1 0.829 на основном датасете.",
        link: { label: "Читать статью", key: "paper" },
      },
      {
        title: "Nebular (продукт команды)",
        meta: "Команда разработки Alem.ai · MCP",
        text: "Слой обучения, к которому любой AI-агент (Claude, ChatGPT, Gemini, Claude Code) подключается через MCP: агент читает состояние учащегося, выбирает следующий урок и записывает подтверждения навыков. Участвовал в разработке, тестировании и запуске.",
        link: { label: "nebular.live", key: "nebular" },
      },
      {
        title: "Визуальные ответы на вопросы по рентгенам грудной клетки",
        meta: "ResNet50, BioClinicalBERT, Vision Transformer",
        text: "Подготовил датасет NIH Chest X-Ray (115k+ пар вопрос–ответ) и достиг точности 86% на трансформерных моделях.",
      },
    ],
    experience: [
      { title: "Data Analyst (AI/ML Engineering), Alem.ai Foundation", meta: "Март 2026 – сейчас · Астана", text: "Эталонные ML-системы (компьютерное зрение, рекомендательные системы, LLM/RAG), AI/ML-программа с MLOps (Triton, TensorRT, Docker, Prometheus/Grafana) для 150+ учащихся и 12-недельный курс по AI/ML для ~60 новичков. Презентовал AI-экосистему Казахстана 50+ международным делегациям." },
      { title: "ML Engineer, Назарбаев Университет", meta: "Янв 2025 – янв 2026 · Астана", text: "Анализ отзывов студентов: ансамбли эмбеддингов (до 82% точности), кластеризация и RAG." },
      { title: "Front-End Developer, KMG Kumkol", meta: "Апр 2023 – июл 2023 · Астана", text: "Сайт недвижимости с интерактивными 3D-планировками (Three.js, Vue.js, Node.js)." },
    ],
    education: [
      { title: "Магистр компьютерных наук", meta: "Назарбаев Университет · 2024 – 2026" },
      { title: "Бакалавр программной инженерии, диплом с отличием (GPA 3.63/4.0)", meta: "Astana IT University · 2021 – 2024" },
    ],
    learn: [
      "Выпускать реальные продуктовые функции целиком: от первого коммита до пользователей.",
      "Современный продуктовый стек: Next.js, Vercel, Firebase, Stripe и фоновые задачи на Trigger.dev.",
      "Создавать AI-функции, на которые опираются реальные пользователи, и измерять, работают ли они после запуска.",
      "Работать над многоязычным продуктом, доступным на 20+ языках.",
    ],
    builtText:
      "Я сделал эту страницу с помощью Claude Code за одну сессию: Next.js (App Router), чистый CSS без UI-библиотек, деплой на Vercel. Переключатель русский/английский хранит весь текст в одном файле, поэтому добавить третий язык — значит добавить один объект, не трогая компоненты.",
    contact: "Связаться",
  },
};
