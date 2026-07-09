export interface SoftwareTemplate {
  id: string;
  name: string;
  description: string;
  created: string;
  owner: string;
  lastUpdated: string;
  origin: string; // e.g., GitHub, GitLab
}

export type ViewState = 'loading' | 'empty' | 'loaded';
