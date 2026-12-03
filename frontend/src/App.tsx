import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { RootLayout } from './layouts/RootLayout';
import { HomePage } from './pages/HomePage';
import { DashboardsPage } from './pages/DashboardsPage';
import { HackathonPage } from './pages/HackathonPage';
import { CollaborationPage } from './pages/CollaborationPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { SurveysPage } from './pages/SurveysPage';
import { SurveyDetailPage } from './pages/SurveyDetailPage';
import { JoinPage } from './pages/JoinPage';
import { AssessmentPage } from './pages/AssessmentPage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/fa" replace />} />

        <Route path="/:lang" element={<RootLayout />}>
          <Route index element={<HomePage />} />
          <Route path="dashboards" element={<DashboardsPage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="projects/:slug" element={<ProjectDetailPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="services/:slug" element={<ServiceDetailPage />} />
          <Route path="surveys" element={<SurveysPage />} />
          <Route path="surveys/:slug" element={<SurveyDetailPage />} />
          <Route path="hackathon" element={<HackathonPage />} />
          <Route path="collaboration" element={<CollaborationPage />} />
          <Route path="join" element={<JoinPage />} />
          <Route path="join/assessment" element={<AssessmentPage />} />
          <Route path="*" element={<Navigate to="/fa" replace />} />
        </Route>

        <Route path="*" element={<Navigate to="/fa" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
