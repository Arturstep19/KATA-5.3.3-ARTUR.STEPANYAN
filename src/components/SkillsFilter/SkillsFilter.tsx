import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Group, Pill, TextInput, ActionIcon, Stack, Text } from '@mantine/core';
import { IconPlus } from '@tabler/icons-react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { addSkill, removeSkill } from '../../store/slices/vacanciesSlice';

export const SkillsFilter = () => {
  const dispatch = useAppDispatch();
  const { searchParams, availableSkills } = useAppSelector((state) => state.vacancies);
  const [inputValue, setInputValue] = useState('');

  const selectedSkills = searchParams.skill_set || [];

  const handleAddSkill = () => {
    if (inputValue.trim() && !selectedSkills.includes(inputValue.trim())) {
      dispatch(addSkill(inputValue.trim()));
      setInputValue('');
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddSkill();
    }
  };

  const handleRemoveSkill = (skill: string) => {
    dispatch(removeSkill(skill));
  };

  return (
    <Stack gap="xs">
      <Text fw={500} size="sm">Ключевые навыки</Text>
      
      {}
      <Group gap="xs" mb="xs">
        {selectedSkills.map((skill) => (
          <Pill
            key={skill}
            withRemoveButton
            onRemove={() => handleRemoveSkill(skill)}
            style={{ cursor: 'pointer' }}
          >
            {skill}
          </Pill>
        ))}
      </Group>

      {}
      <Group gap="xs">
        {availableSkills
          .filter(skill => !selectedSkills.includes(skill))
          .map((skill) => (
            <Pill
              key={skill}
              style={{ cursor: 'pointer', opacity: 0.7 }}
              onClick={() => dispatch(addSkill(skill))}
            >
              {skill}
            </Pill>
          ))}
      </Group>

      {}
      <Group gap="xs" mt="xs">
        <TextInput
          placeholder="Введите навык"
          value={inputValue}
          onChange={(e) => setInputValue(e.currentTarget.value)}
          onKeyDown={handleKeyDown}
          size="xs"
          style={{ flex: 1 }}
        />
        <ActionIcon 
          color="blue" 
          onClick={handleAddSkill}
          disabled={!inputValue.trim()}
        >
          <IconPlus size={16} />
        </ActionIcon>
      </Group>
    </Stack>
  );
};