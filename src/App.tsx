import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MantineProvider } from '@mantine/core';
import { Provider } from 'react-redux';
import { store } from './store';
import { VacanciesLayout } from './components/VacanciesLayout';
import { VacancyList } from './pages/VacancyList';
import { VacancyPage } from './pages/VacancyPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { Header } from './components/Header/Header';

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <MantineProvider>
          <Header />
          <Routes>
            {/* Главная страница - редирект на Москву */}
            <Route path="/" element={<Navigate to="/vacancies/moscow" replace />} />
            
            {/* Вложенные роуты для вакансий с табами */}
            <Route path="/vacancies" element={<VacanciesLayout />}>
              <Route path="moscow" element={<VacancyList city="Москва" />} />
              <Route path="petersburg" element={<VacancyList city="Санкт-Петербург" />} />
            </Route>
            
            {/* Страница отдельной вакансии */}
            <Route path="/vacancies/:id" element={<VacancyPage />} />
            
            {/* Обработка 404 - все неизвестные пути */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </MantineProvider>
      </BrowserRouter>
    </Provider>
  );
}

export default App;