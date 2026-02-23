export interface Salary {
  from: number | null;
  to: number | null;
  currency: string;
}

export interface Employer {
  name: string;
  logo_urls?: {
    original: string;
  };
}

export interface Area {
  name: string;
}

export interface Experience {
  id: string;
  name: string;
}

export interface Schedule {
  id: string;
  name: string;
}

export interface Vacancy {
  id: string;
  name: string;
  salary?: Salary;
  employer: Employer;
  area: Area;
  experience: Experience;
  schedule: Schedule;
  alternate_url: string;
}

export interface VacanciesResponse {
  items: Vacancy[];
  found: number;
  pages: number;
  page: number;
  per_page: number;
}

export interface SearchParams {
  text?: string;
  area?: string | number;
  skill_set?: string[];
  page?: number;
}