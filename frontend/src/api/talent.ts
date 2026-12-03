import axios from 'axios';
import { apiClient } from './client';

export type TalentRole = { id: string; family: string; title_fa: string; title_en: string; short_desc_fa: string; entry_level_friendly: boolean };
export type TalentConfig = { stages: Array<{ id: number; title_fa: string }>; intro_fa: string; info_notice_fa: string; roles: TalentRole[] };
export type PublicItem = { id: string; instrument: string; dimension: string; text_fa: string; type: string; options: Array<{ id: string; text_fa: string }>; reverse: boolean; version: string };
export type CandidateApplication = { role_choices?: string[]; first_name: string; last_name: string; phone: string; email: string; city?: string; age_range?: string; education_level?: string; field_of_study?: string; experience_level?: string; weekly_hours?: number; links?: Record<string, string>; motivation_text?: string; info_notice_accepted: boolean; form_duration_s?: number; website?: string };
export type CandidateStatus = { valid: boolean; status: string; first_name: string; last_name: string; next_stage: number; has_roles: boolean };

export const talentApi = {
  config: async (lang = 'fa') => (await apiClient.get<TalentConfig>('/api/v1/talent/config/', { params: { v: 2, lang } })).data,
  status: async (token: string) => (await apiClient.get<CandidateStatus>('/api/v1/talent/status/', { params: { token } })).data,
  resume: async (token: string) => (await apiClient.post<{ ok: boolean; next_stage: number; status?: string }>('/api/v1/talent/resume/', { token })).data,
  apply: async (payload: CandidateApplication) => (await apiClient.post<{ resume_token: string }>('/api/v1/talent/apply/', payload)).data,
  roles: async (token: string, role_choices: string[]) => (await apiClient.post('/api/v1/talent/roles/', { token, role_choices })).data,
  stage: async (stage: number, token: string, lang = 'fa') => (await apiClient.get<{ stage: number; items: PublicItem[] }>(`/api/v1/talent/stage/${stage}/`, { params: { token, lang } })).data,
  answers: async (stage: number, token: string, answers: Array<{ item_id: string; value: unknown; time_ms: number }>, duration_s: number) => (await apiClient.post(`/api/v1/talent/stage/${stage}/answers/`, { token, answers, duration_s })).data,
  submit: async (token: string, final_feedback = "") => (await apiClient.post<{ ok: boolean; message: string }>('/api/v1/talent/submit/', { token, final_feedback })).data,
  uploadResume: async (token: string, file: File) => {
    const body = new FormData();
    body.append("token", token);
    body.append("file", file);
    // Use a bare axios call so the browser sets the multipart boundary itself;
    // the shared client defaults to application/json.
    const response = await axios.post<{ ok: boolean; filename: string }>(
      `${apiClient.defaults.baseURL ?? ""}/api/v1/talent/resume-upload/`,
      body,
      { timeout: 60_000 },
    );
    return response.data;
  },
};
