import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MantineProvider } from '@mantine/core';
import { Provider } from 'react-redux';
import { store } from './store';
import { Layout } from './components/Layout';
import { VacanciesLayout } from './components/VacanciesLayout';
import { VacancyList } from './pages/VacancyList';
import { VacancyPage } from './pages/VacancyPage';
import { AboutPage } from './pages/AboutPage';
import { NotFoundPage } from './pages/NotFoundPage';

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <MantineProvider>
          <Layout />  {}
          <Routes>
            {}
            <Route path="/" element={<Navigate to="/vacancies/moscow" replace />} />
            
            {}
            <Route path="/vacancies" element={<VacanciesLayout />}>
              <Route path="moscow" element={<VacancyList city="Москва" />} />
              <Route path="petersburg" element={<VacancyList city="Санкт-Петербург" />} />
            </Route>
            
            {}
            <Route path="/vacancies/:id" element={<VacancyPage />} />
            
            {}
            <Route path="/about" element={<AboutPage />} />
            
            {}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </MantineProvider>
      </BrowserRouter>
    </Provider>
  );
}

export default App;