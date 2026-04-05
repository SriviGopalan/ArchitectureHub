import { Routes, Route } from 'react-router-dom'
import AppShell from './layouts/AppShell'
import HomePage from './screens/home/HomePage'
import DesignerPage from './screens/designer/DesignerPage'
import GovernancePage from './screens/governance/GovernancePage'
import ApiCatalogPage from './screens/api-catalog/ApiCatalogPage'
import FtCatalogPage from './screens/ft-catalog/FtCatalogPage'
import AdrPage from './screens/adr/AdrPage'
import PatternsPage from './screens/patterns/PatternsPage'
import RefArchPage from './screens/reference-architectures/RefArchPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route path="designer" element={<DesignerPage />} />
        <Route path="governance" element={<GovernancePage />} />
        <Route path="api-catalog" element={<ApiCatalogPage />} />
        <Route path="ft-catalog" element={<FtCatalogPage />} />
        <Route path="adr" element={<AdrPage />} />
        <Route path="patterns" element={<PatternsPage />} />
        <Route path="reference-architectures" element={<RefArchPage />} />
      </Route>
    </Routes>
  )
}