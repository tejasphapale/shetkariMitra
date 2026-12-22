import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import { AppProvider } from './contexts/AppContext';
import { MainLayout } from './layouts/MainLayout';
import { Home } from './pages/Home';
import { Dashboard } from './pages/Dashboard';
import { AIAssistant } from './pages/AIAssistant';
import { CropGuide } from './pages/CropGuide';
import { CropDetails } from './pages/CropDetails';
import { Weather } from './pages/Weather';
import { Market } from './pages/Market';
import { Schemes } from './pages/Schemes';
import { Calculator } from './pages/Calculator';
import { LearningHub } from './pages/LearningHub';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Notifications } from './pages/Notifications';

export default function App() {
  return (
    <LanguageProvider>
      <AppProvider>
        <BrowserRouter basename={import.meta.env.PROD ? '/shetkariMitra' : '/'}>
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/assistant" element={<AIAssistant />} />
              <Route path="/crops" element={<CropGuide />} />
              <Route path="/crops/:id" element={<CropDetails />} />
              <Route path="/weather" element={<Weather />} />
              <Route path="/market" element={<Market />} />
              <Route path="/schemes" element={<Schemes />} />
              <Route path="/calculator" element={<Calculator />} />
              <Route path="/learning" element={<LearningHub />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="*" element={<Home />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </LanguageProvider>
  );
}
