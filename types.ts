export interface GeneratedFiles {
  main_py: string;
  requirements_txt: string;
  procfile: string;
  readme_md: string;
}

export interface DeploymentState {
  status: 'idle' | 'generating' | 'success' | 'error';
  error?: string;
}

export enum Tab {
  INPUT = 'INPUT',
  FILES = 'FILES',
  GUIDE = 'GUIDE'
}