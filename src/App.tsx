import { useEffect } from 'react';
import { Container, Title, Grid, Paper, Stack, Loader, Text, Pagination } from '@mantine/core';
import { useAppDispatch, useAppSelector } from './store/hooks';
import { getVacancies, setPage } from './store/slices/vacanciesSlice';
import { Header } from './components/Header/Header';
import { VacancyCard } from './components/VacancyCard/VacancyCard';
import { SkillsFilter } from './components/SkillsFilter/SkillsFilter';
import { CitySelect } from './components/CitySelect/CitySelect';
import { SearchInput } from './components/SearchInput/SearchInput';

function App() {
  const dispatch = useAppDispatch();
  const { vacancies, loading, error, searchParams, totalPages, currentPage } = useAppSelector((state) => state.vacancies);

  useEffect(() => {
    dispatch(getVacancies({ ...searchParams, page: currentPage }));
  }, [dispatch, searchParams, currentPage]);

  const handlePageChange = (page: number) => {
    dispatch(setPage(page - 1)); 
  };

  return (
    <>
      <Header />
      
      <Container size="lg" py="xl">
        <Title order={1} mb="lg">
          Список вакансий по профессии Frontend-разработчик
        </Title>

        {}
        <Paper shadow="xs" p="md" withBorder mb="lg">
          <SearchInput />
        </Paper>

        <Grid>
          {}
          <Grid.Col span={{ base: 12, md: 3 }}>
            <Paper shadow="xs" p="md" withBorder>
              <Stack gap="lg">
                <Text fw={500} size="lg">Фильтры</Text>
                <SkillsFilter />
                <CitySelect />
              </Stack>
            </Paper>
          </Grid.Col>

          {}
          <Grid.Col span={{ base: 12, md: 9 }}>
            <Stack gap="md">
              {loading && <Loader size="lg" />}
              
              {error && (
                <Text c="red" ta="center">
                  Ошибка: {error}
                </Text>
              )}

              {!loading && !error && vacancies.length === 0 && (
                <Text ta="center" c="dimmed">
                  Вакансии не найдены
                </Text>
              )}

              {!loading && !error && vacancies.map((vacancy) => (
                <VacancyCard key={vacancy.id} vacancy={vacancy} />
              ))}

              {}
              {!loading && !error && totalPages > 1 && (
                <Pagination
                  total={totalPages}
                  value={currentPage + 1}
                  onChange={handlePageChange}
                  mt="xl"
                  style={{ display: 'flex', justifyContent: 'center' }}
                />
              )}
            </Stack>
          </Grid.Col>
        </Grid>
      </Container>
    </>
  );
}

export default App;