export type Job = {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  skills: string[];
  description: string;
  responsibilities: string[];
  posted: string;
};

export const jobs: Job[] = [];
