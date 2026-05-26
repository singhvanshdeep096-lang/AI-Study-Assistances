import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const chatService = {
  sendMessage: (message) => api.post('/chat/', { message }),
};

export const notesService = {
  uploadFile: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/notes/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  summarize: (content) => api.post('/notes/summarize', { content }),
};

export const quizService = {
  generate: (topic, numQuestions = 5, difficulty = 'medium') => 
    api.post('/quiz/generate', { topic, num_questions: numQuestions, difficulty }),
};

export const studyService = {
  createPlan: (data) => api.post('/study/planner', data),
};

export const codeService = {
  analyze: (code) => api.post('/code/analyze', { code }),
};

export default api;
