import { Card, Group, Text, Badge, Button, Stack } from '@mantine/core';
import { Link } from 'react-router-dom';
import type { Vacancy } from '../../types/vacancy';

interface VacancyCardProps {
  vacancy: Vacancy;
}

export const VacancyCard = ({ vacancy }: VacancyCardProps) => {
  const formatSalary = () => {
    if (!vacancy.salary) return 'Зарплата не указана';
    
    const { from, to, currency } = vacancy.salary;
    if (from && to) return `${from} – ${to} ${currency}`;
    if (from) return `от ${from} ${currency}`;
    if (to) return `до ${to} ${currency}`;
    return 'Зарплата не указана';
  };

  const getScheduleTag = () => {
    switch (vacancy.schedule.id) {
      case 'remote':
        return <Badge color="green">МОЖНО УДАЛЁННО</Badge>;
      case 'hybrid':
        return <Badge color="yellow">ГИБРИД</Badge>;
      default:
        return <Badge color="gray">ОФИС</Badge>;
    }
  };

  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Stack gap="xs">
        <Text fw={700} size="lg">{vacancy.name}</Text>
        
        <Group gap="xs">
          <Text fw={600} c="blue">{formatSalary()}</Text>
          <Text size="sm" c="dimmed">•</Text>
          <Text size="sm">{vacancy.experience.name}</Text>
        </Group>

        {getScheduleTag()}

        <Group justify="space-between" mt="md">
          <Stack gap={4}>
            <Text fw={500}>{vacancy.employer.name}</Text>
            <Text size="sm" c="dimmed">{vacancy.area.name}</Text>
          </Stack>
          
          <Group gap="sm">
            <Button 
              component={Link} 
              to={`/vacancies/${vacancy.id}`} 
              variant="outline" 
              color="blue"
            >
              Смотреть вакансию
            </Button>
            <Button 
              component="a" 
              href={vacancy.alternate_url} 
              target="_blank"
              color="blue"
            >
              Откликнуться
            </Button>
          </Group>
        </Group>
      </Stack>
    </Card>
  );
};