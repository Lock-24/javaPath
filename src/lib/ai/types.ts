export type AiEngineSource = "GEMINI" | "LOCAL_AI" | "KNOWLEDGE_ASSISTANT";

export type AiEngineStatus =
  | "Gemini Online"
  | "Gemini Unavailable"
  | "Local AI Ready"
  | "Downloading Local AI"
  | "Loading Local AI"
  | "Offline Knowledge Assistant"
  | "No AI Engine Available";

export type AiSelectionMode = "AUTO" | "GEMINI" | "LOCAL_AI" | "KNOWLEDGE_ASSISTANT";

export interface LocalModelOption {
  id: string;
  label: string;
  sizeLabel: string;
  sizeBytesApprox: number;
  description: string;
  minRamGb: number;
}

export interface AiSettings {
  geminiEnabled: boolean;
  localAiEnabled: boolean;
  selectionMode: AiSelectionMode;
  selectedLocalModelId: string;
  downloadedModels: string[];
}

export interface AiChatMessage {
  role: "user" | "assistant";
  content: string;
  source?: AiEngineSource;
  isFallback?: boolean;
  fallbackReason?: string;
  recommendedLessonId?: string;
  recommendedLessonTitle?: string;
  timestamp: string;
}

export type TutorAction =
  | "CHAT"
  | "EXPLAIN_CONCEPT"
  | "EXPLAIN_ERROR"
  | "LINE_BY_LINE"
  | "HINT"
  | "ALTERNATIVE"
  | "SIMILAR_QUESTION";

export interface HybridTutorRequest {
  mode: "GENERAL" | "QUESTION_HELP";
  message: string;
  history?: { role: "user" | "assistant"; content: string }[];
  questionId?: string;
  topicId?: string;
  moduleId?: string;
  userCode?: string;
  compilerError?: string;
  action?: TutorAction;
}

export interface HybridTutorResult {
  reply: string;
  source: AiEngineSource;
  modelName?: string;
  isFallback: boolean;
  fallbackReason?: string;
  recommendedLessonId?: string;
  recommendedLessonTitle?: string;
}
