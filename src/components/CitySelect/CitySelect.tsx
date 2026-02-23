import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Select } from '@mantine/core';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setCity } from '../../store/slices/vacanciesSlice';

export const CitySelect = () => {
  const dispatch = useAppDispatch();
  const { cities, searchParams } = useAppSelector((state) => state.vacancies);
  const [inputValue, setInputValue] = useState('');

  // Преобразуем все города в строки
  const citiesAsStrings = cities.map(city => String(city));
  
  // Преобразуем currentCity в строку (или null)
  const currentCity = searchParams.area ? String(searchParams.area) : 'Все';

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
    }
  };

  const handleChange = (value: string | null) => {
    dispatch(setCity(value || 'Все'));
  };

  return (
    <Select
      label="Город"
      placeholder="Выберите город"
      data={citiesAsStrings}
      value={currentCity}
      onChange={handleChange}
      searchable
      clearable={false}
      onSearchChange={setInputValue}
      searchValue={inputValue}
      onKeyDown={handleKeyDown}
    />
  );
};