import { Group, Text, Badge } from '@mantine/core';

export const Header = () => {
  return (
    <Group 
      justify="space-between" 
      p="md" 
      style={{ 
        borderBottom: '1px solid #eee',
        position: 'sticky',
        top: 0,
        backgroundColor: 'white',
        zIndex: 100
      }}
    >
      <Group gap="xs">
        <Text fw={700} size="xl">
          JobSearch
        </Text>
        <Badge color="blue" size="lg">
          FE
        </Badge>
      </Group>
      
      <Text fw={500} c="blue">
        Вакансии FE
      </Text>
    </Group>
  );
};