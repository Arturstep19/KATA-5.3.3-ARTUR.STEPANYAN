import { Tabs } from '@mantine/core';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Container } from '@mantine/core';

export const VacanciesLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const getActiveTab = () => {
    if (location.pathname.includes('/moscow')) return 'moscow';
    if (location.pathname.includes('/petersburg')) return 'petersburg';
    return 'moscow'; 
  };

  const handleTabChange = (value: string | null) => {
    if (value === 'moscow') {
      navigate('/vacancies/moscow');
    } else if (value === 'petersburg') {
      navigate('/vacancies/petersburg');
    }
  };

  return (
    <Container size="lg" py="xl">
      <Tabs value={getActiveTab()} onChange={handleTabChange}>
        <Tabs.List>
          <Tabs.Tab value="moscow">Москва</Tabs.Tab>
          <Tabs.Tab value="petersburg">Санкт-Петербург</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="moscow" pt="xl">
          <Outlet />
        </Tabs.Panel>

        <Tabs.Panel value="petersburg" pt="xl">
          <Outlet />
        </Tabs.Panel>
      </Tabs>
    </Container>
  );
};