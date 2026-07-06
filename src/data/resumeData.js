export const roles = ['AI ENGINEER', 'MLOPS ENGINEER', 'FULL-STACK AI ENGINEER',];

export const techStack = [
  'Python', 'PyTorch', 'TensorFlow', 'LangChain', 'LlamaIndex', 'OpenAI API',
  'Hugging Face', 'RAG', 'FAISS', 'Pinecone', 'FastAPI', 'React', 'Next.js',
  'BERT', 'PennyLane', 'Docker', 'Azure', 'Kubernetes', 'Scikit-learn', 'Git'
];

export const certifications = [
  { title: 'AI Engineering Professional Certificate', org: 'IBM' },
  { title: 'Building RAG Agents with LLMs', org: 'NVIDIA' },
  { title: 'Machine Learning', org: 'IBM' },
  { title: 'Deep Learning & Neural Networks with Keras', org: 'IBM' },
  { title: 'LLM Deployment', org: 'NVIDIA' },
  { title: 'Gen AI Agents', org: 'Google' }
];

export const skills = [
  { name: 'PyTorch', value: 90 },
  { name: 'TensorFlow', value: 88 },
  { name: 'LangChain / RAG', value: 87 },
  { name: 'Hugging Face', value: 84 },
  { name: 'FastAPI', value: 88 },
  { name: 'Vector DBs', value: 82 },
  { name: 'Docker/Azure/K8s', value: 78 }
];

export const experience = [
  {
    year: '2025',
    role: 'AI Developer',
    company:
      'Hexler Tech · Islamabad — voice/language LLM apps, prompt engineering & context management, fine-tuned models shipped to production with CI/CD.'
  },
  {
    year: '2023–27',
    role: 'BS Computer Science',
    company: 'National University of Technology · Islamabad'
  }
];

export const contact = {
  email: 'muhammadmaaz1230@gmail.com',
  phone: '+92 320 6063795',
  github: 'github.com/muhammadmaaz77',
  linkedin: 'linkedin.com/in/maaz-v7'
};

export const projects = [
  {
    id: 1,
    tag: 'PROJECT 01 / 07',
    name: 'ModelGuard AI',
    titleParts: ['Model', 'Guard AI'],
    subtitle: 'FULL-STACK ML OBSERVABILITY & DRIFT DETECTION PLATFORM',
    overview:
      'A full-stack ML observability platform built to monitor production ML models in real time. Detects data drift using Kolmogorov–Smirnov (KS) test and Population Stability Index (PSI), fires instant Telegram alerts when drift thresholds are breached. Model-agnostic architecture with dynamic model uploads, deployed on Azure with Docker and CI/CD, backed by a live React dashboard.',
    features: [
      'Real-time drift detection using KS test & PSI statistical methods',
      'Telegram bot integration for instant production alerts',
      'Live React dashboard with model health metrics & drift visualizations',
      'FastAPI async backend for high-throughput monitoring',
      'Model-agnostic REST API with dynamic model uploads',
      'Azure cloud deployment, Dockerized with CI/CD pipeline'
    ],
    metrics: [
      { val: 'KS+PSI', lbl: 'DRIFT METHODS' },
      { val: 'Live', lbl: 'DASHBOARD' },
      { val: 'Azure', lbl: 'DEPLOYED ON' }
    ],
    stack: ['FastAPI', 'React', 'Azure'],
    stackDim: ['Supabase', 'Telegram API', 'Docker'],
    cardDesc:
      'Full-stack ML observability platform — drift detection via KS test & PSI, Telegram alerts, live React dashboard, deployed on Azure.',
    cardTags: ['FastAPI', 'React']
  },
  {
    id: 2,
    tag: 'PROJECT 02 / 07',
    name: 'Quantum-Classical NN',
    titleParts: ['Quantum', '-Classical NN'],
    subtitle: 'HYBRID QUANTUM-CLASSICAL NEURAL NETWORK',
    overview:
      'Research-grade implementation combining quantum circuits with classical neural networks for classification. Uses differentiable quantum layers via PennyLane integrated with PyTorch autograd — end-to-end gradient-based training across both quantum and classical components. Applied to the Iris dataset as proof-of-concept for hybrid quantum ML.',
    features: [
      'Differentiable quantum layers integrated with PyTorch autograd',
      'Variational quantum circuits with trainable rotation gates',
      'End-to-end gradient backpropagation through quantum layers',
      'Benchmarked against purely classical baseline models',
      'Scikit-learn preprocessing pipeline for quantum-ready data'
    ],
    metrics: [
      { val: 'Hybrid', lbl: 'ARCHITECTURE' },
      { val: 'VQC', lbl: 'QUANTUM LAYER' },
      { val: 'E2E', lbl: 'TRAINING' }
    ],
    stack: ['PennyLane', 'PyTorch', 'Scikit-learn'],
    stackDim: ['NumPy', 'Matplotlib', 'Python'],
    cardDesc: 'Quantum circuits + classical neural nets for Iris classification using differentiable quantum layers.',
    cardTags: ['PennyLane', 'PyTorch']
  },
  {
    id: 3,
    tag: 'PROJECT 03 / 07',
    name: 'Voice AI System',
    titleParts: ['Voice', ' AI System'],
    subtitle: 'REAL-TIME MULTILINGUAL VOICE ASSISTANT',
    overview:
      'A production-grade real-time voice assistant with end-to-end speech recognition, translation, and multilingual conversation. Engineered for low-latency performance — achieved a 25% reduction in response latency via optimized prompt/context management and streamed audio processing pipelines. Powered by OpenAI APIs for STT, language understanding, and TTS.',
    features: [
      'Real-time speech recognition with streaming audio chunks',
      'Multilingual translation and natural language conversation',
      '25% lower latency via optimized LLM API integration',
      'OpenAI Whisper for high-accuracy transcription',
      'Multi-turn context management for coherent conversation',
      'FastAPI-based real-time audio processing pipeline'
    ],
    metrics: [
      { val: '25%', lbl: 'LATENCY REDUCED' },
      { val: 'Real-time', lbl: 'PROCESSING' },
      { val: 'Multi-lang', lbl: 'SUPPORT' }
    ],
    stack: ['FastAPI', 'OpenAI API', 'Whisper'],
    stackDim: ['WebSocket', 'asyncio', 'Python'],
    cardDesc: 'Real-time voice assistant — speech recognition, translation, multilingual conversation. 25% lower latency.',
    cardTags: ['FastAPI', 'OpenAI API']
  },
  {
    id: 4,
    tag: 'PROJECT 04 / 07',
    name: 'Agentic Crypto Trading Bot',
    titleParts: ['Agentic', ' Crypto Trading Bot'],
    subtitle: 'AUTONOMOUS FUTURES TRADING AGENT',
    overview:
      'An autonomous AI trading agent for cryptocurrency futures markets, built with an event-driven architecture that reacts to market triggers. Combines real-time news sentiment analysis, on-chain whale wallet tracking, technical indicators, and an LSTM price prediction model into a unified decision engine. Implements tool use & function calling patterns for external API orchestration, with multi-layer risk management — stop-loss, position sizing, drawdown limits — to protect capital in volatile markets.',
    features: [
      'Autonomous buy/sell/hold decisions via multi-signal fusion',
      'Event-driven agent architecture responding to market triggers',
      'Real-time news sentiment for market-moving event detection',
      'On-chain whale wallet tracking for smart money signals',
      'LSTM model for short-term price movement prediction',
      'Risk management: dynamic stop-loss & max drawdown limits'
    ],
    metrics: [
      { val: 'Autonomous', lbl: 'EXECUTION' },
      { val: 'Multi-sig', lbl: 'FUSION' },
      { val: 'LSTM', lbl: 'PREDICTION' }
    ],
    stack: ['LSTM', 'Binance API', 'CCXT'],
    stackDim: ['OpenAI API', 'BeautifulSoup', 'Python'],
    cardDesc:
      'Autonomous futures trading bot using real-time news, whale tracking, technical analysis & risk management.',
    cardTags: ['LSTM', 'Binance API']
  },
  {
    id: 5,
    tag: 'PROJECT 05 / 07',
    name: 'Crypto Sentiment Analyzer',
    titleParts: ['Crypto', ' Sentiment Analyzer'],
    subtitle: 'RAG-BASED NLP SENTIMENT + PRICE CORRELATION ENGINE',
    overview:
      'A RAG-based NLP pipeline aggregating signals from Twitter, Reddit, and financial news, correlated with cryptocurrency price movements. Uses a FAISS vector store for semantic news retrieval alongside BERT for general sentiment and FinBERT (finance-domain fine-tuned) for market-specific language. Achieves 85% accuracy on predicting short-term market direction from sentiment shifts.',
    features: [
      'RAG pipeline with FAISS vector store for semantic news retrieval',
      'Multi-source scraping: Twitter, Reddit, financial news',
      'FinBERT fine-tuned on crypto-specific financial language',
      'LSTM temporal model for sentiment trend prediction',
      '85% accuracy on short-term market direction prediction',
      'Real-time sentiment dashboard with price correlation view'
    ],
    metrics: [
      { val: '85%', lbl: 'ACCURACY' },
      { val: '3 Sources', lbl: 'DATA INPUTS' },
      { val: 'FAISS', lbl: 'VECTOR STORE' }
    ],
    stack: ['BERT', 'FinBERT', 'FAISS'],
    stackDim: ['LSTM', 'HuggingFace', 'PyTorch'],
    cardDesc:
      'RAG + FAISS sentiment engine on Twitter/Reddit/news with price correlation. 85% accuracy on market prediction.',
    cardTags: ['BERT', 'FAISS']
  },
  {
    id: 6,
    tag: 'PROJECT 06 / 07',
    name: 'ASL Sign Recognition',
    titleParts: ['ASL', ' Sign Recognition'],
    subtitle: 'CNN-BASED SIGN LANGUAGE RECOGNITION SYSTEM',
    overview:
      'A CNN-based deep learning model for recognizing American Sign Language gestures from images. Uses transfer learning and a data augmentation pipeline (rotation, flip, scaling) to generalize well across a broad gesture vocabulary, achieving 92% accuracy on the held-out test set.',
    features: [
      'CNN architecture trained on an ASL gesture image dataset',
      'Transfer learning from pretrained vision backbones',
      'Data augmentation pipeline for improved generalization',
      '92% classification accuracy on test dataset',
      'OpenCV-based preprocessing for real-time frame capture',
      'Modular pipeline supporting new gesture classes'
    ],
    metrics: [
      { val: '92%', lbl: 'ACCURACY' },
      { val: 'CNN', lbl: 'ARCHITECTURE' },
      { val: 'Transfer', lbl: 'LEARNING' }
    ],
    stack: ['TensorFlow', 'Keras', 'OpenCV'],
    stackDim: ['CNNs', 'NumPy', 'Python'],
    cardDesc: 'CNN-based deep learning model recognizing ASL gestures. 92% accuracy via transfer learning.',
    cardTags: ['TensorFlow', 'OpenCV']
  },
  {
    id: 7,
    tag: 'PROJECT 07 / 07',
    name: 'Smart Soil Monitoring',
    titleParts: ['Smart', ' Soil Monitor'],
    subtitle: 'IOT + ML AGRICULTURAL INTELLIGENCE SYSTEM',
    overview:
      'An IoT-powered agricultural intelligence system combining hardware sensors with ML for precision farming. Arduino-based moisture and temperature sensors feed data into an ML pipeline that analyzes soil health and predicts optimal irrigation windows — bridging embedded hardware and AI-driven agriculture for smallholder farmers.',
    features: [
      'Arduino-based soil moisture and temperature sensing hardware',
      'ML model for soil health classification and irrigation prediction',
      'Real-time sensor data ingestion with anomaly detection',
      'Crop-specific recommendations based on sensor profiles',
      'Low-cost hardware design targeting smallholder farmers'
    ],
    metrics: [
      { val: 'IoT', lbl: 'HARDWARE' },
      { val: 'ML', lbl: 'DRIVEN' },
      { val: 'Real-time', lbl: 'MONITORING' }
    ],
    stack: ['Arduino', 'IoT Sensors', 'Scikit-learn'],
    stackDim: ['Python', 'MQTT', 'NumPy'],
    cardDesc: 'IoT system with ML-driven analysis for agricultural decisions via moisture & temp sensors.',
    cardTags: ['Arduino', 'IoT']
  }
];
