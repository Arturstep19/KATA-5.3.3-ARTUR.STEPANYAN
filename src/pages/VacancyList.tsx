import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Container, Title, Grid, Paper, Stack, Loader, Text, Pagination } from '@mantine/core';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { getVacancies, setSearchText, setCity, addSkill, setPage } from '../store/slices/vacanciesSlice';
import { VacancyCard } from '../components/VacancyCard/VacancyCard';
import { SkillsFilter } from '../components/SkillsFilter/SkillsFilter';
import { CitySelect } from '../components/CitySelect/CitySelect';
import { SearchInput } from '../components/SearchInput/SearchInput';

export const VacancyList = () => {
  const dispatch = useAppDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const { vacancies, loading, error, searchParams: stateParams, totalPages, currentPage } = 
    useAppSelector((state) => state.vacancies);

  useEffect(() => {
    const urlSearch = searchParams.get('search') || '';
    const urlCity = searchParams.get('city') || '';
    const urlSkills = searchParams.get('skills')?.split(',').filter(Boolean) || [];

    if (urlSearch) dispatch(setSearchText(urlSearch));
    if (urlCity) dispatch(setCity(urlCity));
    
    urlSkills.forEach(skill => {
      if (!stateParams.skill_set?.includes(skill)) {
        dispatch(addSkill(skill));
      }
    });
  }, [dispatch, searchParams, stateParams.skill_set]);

  useEffect(() => {
    const params: Record<string, string> = {};
    
    if (stateParams.text) params.search = String(stateParams.text);
    if (stateParams.area && stateParams.area !== 'Все') params.city = String(stateParams.area);
    if (stateParams.skill_set?.length) params.skills = stateParams.skill_set.join(',');
    
    setSearchParams(params);
  }, [stateParams, setSearchParams]);

  useEffect(() => {
    dispatch(getVacancies({ ...stateParams, page: currentPage }));
  }, [dispatch, stateParams, currentPage]);

  const handlePageChange = (page: number) => {
    dispatch(setPage(page - 1));
  };

  return (
    <Container size="lg" py="xl">
      <Title order={1} mb="lg">
        Список вакансий по профессии Frontend-разработчик
      </Title>

      <Paper shadow="xs" p="md" withBorder mb="lg">
        <SearchInput />
      </Paper>

      <Grid>
        <Grid.Col span={{ base: 12, md: 3 }}>
          <Paper shadow="xs" p="md" withBorder>
            <Stack gap="lg">
              <Text fw={500} size="lg">Фильтры</Text>
              <SkillsFilter />
              <CitySelect />
            </Stack>
          </Paper>
        </Grid.Col>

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
  );
};