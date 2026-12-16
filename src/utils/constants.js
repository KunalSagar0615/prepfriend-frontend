export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://localhost:8080").replace(/\/+$/, "");
export const TOKEN_KEY = "prepfriend_token";
export const ROLE_KEY = "prepfriend_role";
export const USER_KEY = "prepfriend_user";
export const THEME_KEY = "prepfriend_theme";

export const ROLES = {
  USER: "USER",
  ADMIN: "ADMIN",
};

export const SESSION_MODES = {
  FRIEND: "FRIEND",
  ENGLISH_COACH: "ENGLISH_COACH",
  INTERVIEW: "INTERVIEW",
};

export const MODES = [SESSION_MODES.FRIEND, SESSION_MODES.ENGLISH_COACH, SESSION_MODES.INTERVIEW];
export const COMMUNICATION_TYPES = ["CHAT", "VOICE"];
export const DIFFICULTY_LEVELS = ["BEGINNER", "INTERMEDIATE", "ADVANCED"];

export const SESSION_MODE_LABELS = {
  FRIEND: "AI Friend",
  ENGLISH_COACH: "AI Teacher",
  INTERVIEW: "AI Interviewer",
};

export const DIFFICULTY_LABELS = {
  BEGINNER: "Beginner",
  INTERMEDIATE: "Intermediate",
  ADVANCED: "Advanced",
};

export const TOPIC_SUGGESTIONS_BY_MODE = {
  FRIEND: ["Daily Conversation", "Travel", "Movies", "Friends", "Hobbies", "Life Goals"],
  ENGLISH_COACH: [
    "English Speaking",
    "Grammar Practice",
    "Vocabulary Building",
    "Pronunciation",
    "Daily English",
  ],
  INTERVIEW: ["HR Interview", "Java Interview", "Spring Boot", "React Interview", "SQL Interview"],
};

import identity from "../assets/identity.jpg";
export const FOUNDER_PROFILE_IMAGE = identity;

export const formatMode = (mode) => SESSION_MODE_LABELS[mode] || mode;
export const formatDifficulty = (level) => DIFFICULTY_LABELS[level] || level;
