import { Route, Routes } from "react-router-dom";
import { AppShell } from "./AppShell";
import { HomePage } from "../pages/HomePage";
import { GuidePage } from "../pages/GuidePage";
import { SourcesPage } from "../pages/SourcesPage";
import { ReviewPage } from "../pages/ReviewPage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { AdaptationsPage } from "../features/adaptations/AdaptationsPage";
import { EnvironmentPage } from "../features/adaptations/EnvironmentPage";
import { AdaptationGame } from "../features/adaptations/AdaptationGame";
import { BonesPage } from "../features/bones/BonesPage";
import { SkeletonGame } from "../features/bones/SkeletonGame";
import { LabelGame } from "../features/bones/LabelGame";
import { BoneStructurePage } from "../features/bones/BoneStructurePage";
import { MusclesPage } from "../features/muscles/MusclesPage";
import { SimulatorPage } from "../features/muscles/SimulatorPage";
import { CoordinationPage } from "../features/muscles/CoordinationPage";
import { HygienePage } from "../features/hygiene/HygienePage";
import { BackpackPage } from "../features/hygiene/BackpackPage";
import { SpinePage } from "../features/hygiene/SpinePage";
import { TraumaPage } from "../features/hygiene/TraumaPage";
import { FirstAidPage } from "../features/hygiene/FirstAidPage";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route path="ghid" element={<GuidePage />} />
        <Route path="surse" element={<SourcesPage />} />
        <Route path="recapitulare" element={<ReviewPage />} />
        <Route path="oase" element={<BonesPage />} />
        <Route path="oase/schelet" element={<SkeletonGame />} />
        <Route path="oase/etichete" element={<LabelGame />} />
        <Route path="oase/structura" element={<BoneStructurePage />} />
        <Route path="muschi" element={<MusclesPage />} />
        <Route path="muschi/simulator" element={<SimulatorPage />} />
        <Route path="muschi/coordonare" element={<CoordinationPage />} />
        <Route path="igiena" element={<HygienePage />} />
        <Route path="igiena/rucsac" element={<BackpackPage />} />
        <Route path="igiena/coloana" element={<SpinePage />} />
        <Route path="igiena/traumatisme" element={<TraumaPage />} />
        <Route path="igiena/trusa" element={<FirstAidPage />} />
        <Route path="adaptari" element={<AdaptationsPage />} />
        <Route path="adaptari/:mediu" element={<EnvironmentPage />} />
        <Route path="adaptari/:mediu/joc" element={<AdaptationGame />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
