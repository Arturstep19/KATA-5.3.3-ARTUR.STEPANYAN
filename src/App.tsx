import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MantineProvider, Loader } from '@mantine/core';
import { Provider } from 'react-redux';
import { store } from './store';
import { Layout } from './components/Layout';

const VacanciesLayout = lazy(() => import('./components/VacanciesLayout'));
const VacancyList = lazy(() => import('./pages/VacancyList'));
const VacancyPage = lazy(() => import('./pages/VacancyPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <MantineProvider>
          <Layout />
          <Suspense fallback={<Loader size="lg" />}>
            <Routes>
              <Route path="/" element={<Navigate to="/vacancies/moscow" replace />} />
              
              <Route path="/vacancies" element={<VacanciesLayout />}>
                <Route path="moscow" element={<VacancyList city="Москва" />} />
                <Route path="petersburg" element={<VacancyList city="Санкт-Петербург" />} />
                <Route path=":id" element={<VacancyPage />} />
              </Route>
              
              <Route path="/about" element={<AboutPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </MantineProvider>
      </BrowserRouter>
    </Provider>
  );
}

export default App;