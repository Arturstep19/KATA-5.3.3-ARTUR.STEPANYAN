import { Outlet, useLocation } from 'react-router-dom';
import { Tabs } from '@mantine/core';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const VacanciesLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<string | null>('moscow');

  const isListPage = location.pathname === '/vacancies/moscow' || 
                     location.pathname === '/vacancies/petersburg';

  const handleTabChange = (value: string | null) => {
    setActiveTab(value);
    if (value === 'moscow') {
      navigate('/vacancies/moscow');
    } else if (value === 'petersburg') {
      navigate('/vacancies/petersburg');
    }
  };

  return (
    <>
      {isListPage && (
        <Tabs value={activeTab} onChange={handleTabChange}>
          <Tabs.List>
            <Tabs.Tab value="moscow">Москва</Tabs.Tab>
            <Tabs.Tab value="petersburg">Санкт-Петербург</Tabs.Tab>
          </Tabs.List>
        </Tabs>
      )}
      
      <div style={{ marginTop: isListPage ? '20px' : '0' }}>
        <Outlet />
      </div>
    </>
  );
};

export default VacanciesLayout;