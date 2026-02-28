import type { VacanciesResponse, SearchParams } from '../types/vacancy';

const BASE_URL = 'https://api.hh.ru';

export const fetchVacancies = async (params: SearchParams): Promise<VacanciesResponse> => {
  const searchParams = new URLSearchParams({
    professional_role: '96',
    industry: '7',
    per_page: '10',
    page: String(params.page || 0),
  });

  if (params.text) {
    searchParams.append('text', params.text);
    searchParams.append('search_field', 'name');
  }

  if (params.area) {
    let areaCode = '';
    if (params.area === 'Москва') areaCode = '1';
    if (params.area === 'Санкт-Петербург') areaCode = '2';
    if (areaCode) {
      searchParams.append('area', areaCode);
    }
  }

  if (params.skill_set && params.skill_set.length > 0) {
    params.skill_set.forEach(skill => {
      searchParams.append('skill_set', skill);
    });
  }

  const response = await fetch(`${BASE_URL}/vacancies?${searchParams}`);
  
  if (!response.ok) {
    throw new Error(`Ошибка загрузки вакансий: ${response.status}`);
  }

  return response.json();
};

export const fetchVacancyById = async (id: string) => {
  const response = await fetch(`${BASE_URL}/vacancies/${id}`);
  
  if (!response.ok) {
    throw new Error(`Ошибка загрузки вакансии: ${response.status}`);
  }

  return response.json();
};