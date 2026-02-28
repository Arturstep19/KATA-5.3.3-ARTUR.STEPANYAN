import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Title, Text, Paper, Group, Badge, Button, Loader, Stack } from '@mantine/core';
import { fetchVacancyById } from '../api/hhApi';
import { Header } from '../components/Header/Header';

interface Vacancy {
  id: string;
  name: string;
  salary?: { from: number; to: number; currency: string };
  experience: { name: string };
  employer: { name: string };
  area: { name: string };
  schedule: { id: string; name: string };
  snippet: { 
    requirement: string | null; 
    responsibility: string | null 
  };
  alternate_url: string;
}

export const VacancyPage = () => {
  const { id } = useParams<{ id: string }>();
  const [vacancy, setVacancy] = useState<Vacancy | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      fetchVacancyById(id)
        .then(data => setVacancy(data))
        .catch(err => setError(err.message))
        .finally(() => setLoading(false));
    }
  }, [id]);

  const formatSalary = () => {
    if (!vacancy?.salary) return 'Зарплата не указана';
    const { from, to, currency } = vacancy.salary;
    if (from && to) return `${from} – ${to} ${currency}`;
    if (from) return `от ${from} ${currency}`;
    if (to) return `до ${to} ${currency}`;
    return 'Зарплата не указана';
  };

  const getScheduleTag = () => {
    switch (vacancy?.schedule.id) {
      case 'remote':
        return <Badge color="green">МОЖНО УДАЛЁННО</Badge>;
      case 'hybrid':
        return <Badge color="yellow">ГИБРИД</Badge>;
      default:
        return <Badge color="gray">ОФИС</Badge>;
    }
  };

  if (loading) return <Loader size="lg" />;
  if (error) return <Text c="red">Ошибка: {error}</Text>;
  if (!vacancy) return <Text>Вакансия не найдена</Text>;

  const hasDescription = vacancy.snippet?.requirement || vacancy.snippet?.responsibility;

  return (
    <>
      <Header />
      <Container size="lg" py="xl">
        <Paper shadow="xs" p="xl" withBorder>
          <Stack gap="lg">
            <Title order={1}>{vacancy.name}</Title>
            
            <Group>
              <Text fw={600} size="lg" c="blue">{formatSalary()}</Text>
              <Text size="sm" c="dimmed">•</Text>
              <Text size="sm">{vacancy.experience.name}</Text>
            </Group>

            {getScheduleTag()}

            <Group justify="space-between">
              <Stack gap={4}>
                <Text fw={500}>{vacancy.employer.name}</Text>
                <Text size="sm" c="dimmed">{vacancy.area.name}</Text>
              </Stack>
            </Group>

            <Stack gap="md">
              <Title order={3}>Компания</Title>
              <Text>{vacancy.employer.name}</Text>
            </Stack>

            <Stack gap="md">
              <Title order={3}>Описание вакансии</Title>
              
              {!hasDescription && (
                <Text c="dimmed" fs="italic">
                  Описание отсутствует
                </Text>
              )}
              
              {vacancy.snippet?.requirement && (
                <>
                  <Text fw={500}>Требования:</Text>
                  <div dangerouslySetInnerHTML={{ __html: vacancy.snippet.requirement }} />
                </>
              )}
              
              {vacancy.snippet?.responsibility && (
                <>
                  <Text fw={500} mt="md">Обязанности:</Text>
                  <div dangerouslySetInnerHTML={{ __html: vacancy.snippet.responsibility }} />
                </>
              )}
            </Stack>

            <Button 
              component="a" 
              href={vacancy.alternate_url} 
              target="_blank"
              color="blue"
              size="lg"
              fullWidth
            >
              Откликнуться на hh.ru
            </Button>

            <Link to="/">← Вернуться к списку вакансий</Link>
          </Stack>
        </Paper>
      </Container>
    </>
  );
};