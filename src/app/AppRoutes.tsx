import { Route, Routes } from 'react-router-dom';
import { AppShell } from './AppShell';
import { HomePage } from '../pages/HomePage';
import { GuidePage } from '../pages/GuidePage';
import { SourcesPage } from '../pages/SourcesPage';
import { ReviewPage } from '../pages/ReviewPage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { PlaceholderPage } from '../pages/PlaceholderPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route path="ghid" element={<GuidePage />} />
        <Route path="surse" element={<SourcesPage />} />
        <Route path="recapitulare" element={<ReviewPage />} />
        <Route path="oase/*" element={<PlaceholderPage moduleName="Oase" />} />
        <Route path="muschi/*" element={<PlaceholderPage moduleName="Mușchi" />} />
        <Route path="igiena/*" element={<PlaceholderPage moduleName="Igienă" />} />
        <Route path="adaptari/*" element={<PlaceholderPage moduleName="Adaptări" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
