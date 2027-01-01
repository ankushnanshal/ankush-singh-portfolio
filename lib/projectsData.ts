export type ProjectData = {
  title: string;
  category: string;
  description: string;
  tech: string[];
  github: string;
  live: string;
  features: string[];
  screenshots: { label: string; image: string }[];
  video: {
    mp4: string;
    webm: string;
    title: string;
    description: string;
  };
};

export const projectsData: Record<string, ProjectData> = {
  'document-searcher': {
    title: 'Document Searcher',
    category: 'AI · Document Retrieval',
    description: 'An AI-powered document retrieval system developed for colleges and universities. It enables students, faculty, and administrators to quickly find academic resources such as notes, question papers, assignments, syllabus, research papers, and notices.',
    tech: ['Node.js', 'MongoDB', 'OCR', 'Hybrid Search', 'Express.js', 'JavaScript'],
    github: 'https://github.com/ankushnanshal/Document-Searcher',
    live: '',
    features: [
      'Role-based user-specific notifications with admin access',
      'Hybrid search with semantic and full-text ranking',
      'OCR-based content search for scanned PDFs and image documents (English and Hindi)',
      'Natural language search with multilingual query understanding',
      'Academic Resource Finder with Google Classroom-style classroom layout',
      'Admin-only vault management',
      'Notification bell functionality and notification page',
      'Modular backend architecture',
    ],
    screenshots: [
      { label: 'Search Interface', image: '' },
      { label: 'Document Viewer', image: '' },
      { label: 'Admin Dashboard', image: '' },
      { label: 'Notification Center', image: '' },
    ],
    video: {
      mp4: '',
      webm: '',
      title: 'Document Searcher Walkthrough',
      description: 'See how the hybrid search and OCR pipeline finds academic resources in seconds.',
    },
  },
  'movie-recommendation': {
    title: 'Movie Recommendation System',
    category: 'Machine Learning · Web App',
    description: 'A web-based movie recommendation system that suggests movies based on user preferences like genre, language, and rating. Built with Flask and vanilla JavaScript.',
    tech: ['Flask', 'SQLite', 'Pandas', 'JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/ankushnanshal/Movie-Recommendation',
    live: '',
    features: [
      'User authentication (login/signup) with password hashing',
      'Session management for secure access',
      'Recommendations based on genre, language, and minimum IMDb rating',
      'Sorting by popularity, rating, or revenue',
      'User history tracking',
      'Profile avatar customization',
      'Account deletion',
      'Responsive design',
      'Gunicorn-ready deployment',
    ],
    screenshots: [
      { label: 'Recommendation Interface', image: '' },
      { label: 'Login Screen', image: '' },
      { label: 'User Profile', image: '' },
      { label: 'Recommendation History', image: '' },
    ],
    video: {
      mp4: '',
      webm: '',
      title: 'Movie Recommendation Walkthrough',
      description: 'See how the recommendation engine filters movies by genre, language, and rating.',
    },
  },
  'human-action-detector': {
    title: 'Human Action Detector',
    category: 'Computer Vision',
    description: 'A machine learning project that detects and classifies human actions in real-time using computer vision and pose estimation techniques.',
    tech: ['Python', 'MediaPipe', 'OpenCV', 'Flask', 'JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/ankushnanshal/Human-Action-Detector',
    live: '',
    features: [
      'Real-time human action detection',
      'Pose landmark estimation using MediaPipe',
      'Live camera feed processing',
      'Web-based interface for action classification',
      'Responsive UI for monitoring results',
      'Webcam integration',
    ],
    screenshots: [
      { label: 'Live Detection', image: '' },
      { label: 'Pose Estimation', image: '' },
      { label: 'Action Classification', image: '' },
      { label: 'Web Interface', image: '' },
    ],
    video: {
      mp4: '',
      webm: '',
      title: 'Human Action Detector Walkthrough',
      description: 'Watch the live pose estimation and action classification in action.',
    },
  },
  'bike-sharing-demand': {
    title: 'Bike Sharing Demand Prediction',
    category: 'Machine Learning',
    description: 'A machine learning project that predicts bike rental demand based on factors like weather, temperature, humidity, season, holidays, and time.',
    tech: ['Python', 'Scikit-learn', 'Pandas', 'Flask', 'SQLite', 'JavaScript'],
    github: 'https://github.com/ankushnanshal/Bike-Sharing-Demand-Prediction',
    live: '',
    features: [
      'Predicts bike rental demand from weather and time features',
      'Login and logout functionality',
      'View prediction search history',
      'Interactive web interface',
      'Historical data analysis with day.csv and hour.csv datasets',
      'Responsive design',
    ],
    screenshots: [
      { label: 'Prediction Form', image: '' },
      { label: 'Dashboard', image: '' },
      { label: 'Search History', image: '' },
      { label: 'Login Screen', image: '' },
    ],
    video: {
      mp4: '',
      webm: '',
      title: 'Bike Sharing Demand Walkthrough',
      description: 'See how the model predicts bike rental demand from weather and time features.',
    },
  },
  'fake-job-posting': {
    title: 'Fake Job Posting Detection',
    category: 'Machine Learning · NLP',
    description: 'A machine learning web application that detects fraudulent job postings using a Random Forest classifier. The system analyzes job descriptions and company profiles to identify potentially scam job listings.',
    tech: ['Python', 'Scikit-learn', 'Flask', 'NLP', 'JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/ankushnanshal/Fake-Job-Posting-Detection',
    live: '',
    features: [
      'Random Forest classifier for fraud detection',
      'Analyzes job descriptions and company profiles',
      'Identifies potentially scam job listings',
      'Web-based input and prediction interface',
      'Real-time classification results',
      'Responsive design',
    ],
    screenshots: [
      { label: 'Input Form', image: '' },
      { label: 'Prediction Result', image: '' },
      { label: 'Analysis View', image: '' },
      { label: 'Web Interface', image: '' },
    ],
    video: {
      mp4: '',
      webm: '',
      title: 'Fake Job Posting Detection Walkthrough',
      description: 'Watch the Random Forest classifier identify scam job listings in real time.',
    },
  },
};