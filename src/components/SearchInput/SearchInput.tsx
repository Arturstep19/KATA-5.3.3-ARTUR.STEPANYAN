import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import { TextInput, ActionIcon } from '@mantine/core';
import { IconSearch } from '@tabler/icons-react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setSearchText } from '../../store/slices/vacanciesSlice';

export const SearchInput = () => {
  const dispatch = useAppDispatch();
  const { searchParams } = useAppSelector((state) => state.vacancies);
  const [inputValue, setInputValue] = useState(searchParams.text || '');

  const handleSearch = () => {
    dispatch(setSearchText(inputValue));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSearch();
    }
  };

  return (
    <TextInput
      placeholder="Поиск по названию вакансии или компании"
      value={inputValue}
      onChange={(e) => setInputValue(e.currentTarget.value)}
      onKeyDown={handleKeyDown}
      style={{ flex: 1 }}
      rightSection={
        <ActionIcon onClick={handleSearch} color="blue">
          <IconSearch size={16} />
        </ActionIcon>
      }
    />
  );
};