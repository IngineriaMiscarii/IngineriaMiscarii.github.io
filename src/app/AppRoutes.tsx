import { Route, Routes } from 'react-router-dom';
import { AppShell } from './AppShell';
import { HomePage } from '../pages/HomePage';
import { GuidePage } from '../pages/GuidePage';
import { SourcesPage } from '../pages/SourcesPage';
import { ReviewPage } from '../pages/ReviewPage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { PlaceholderPage } from '../pages/PlaceholderPage';
import { BonesPage } from '../features/bones/BonesPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route path="ghid" element={<GuidePage />} />
        <Route path="surse" element={<SourcesPage />} />
        <Route path="recapitulare" element={<ReviewPage />} />
        <Route path="oase" element={<BonesPage />} />
        <Route path="oase/schelet" element={<PlaceholderPage moduleName="Construiește scheletul" />} />
        <Route path="oase/etichete" element={<PlaceholderPage moduleName="Numește oasele" />} />
        <Route path="oase/structura" element={<PlaceholderPage moduleName="Structura osului" />} />
        <Route path="muschi/*" element={<PlaceholderPage moduleName="Mușchi" />} />
        <Route path="igiena/*" element={<PlaceholderPage moduleName="Igienă" />} />
        <Route path="adaptari/*" element={<PlaceholderPage moduleName="Adaptări" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
