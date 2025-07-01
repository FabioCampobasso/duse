import { BrowserRouter, Routes, Route } from 'react-router-dom';
import FirstPage from "./FirstPage";
import SharePage from "./SharePage";
import { DateProvider } from './contexts/DateContext';
import { DebugDatePicker } from './components/DebugDatePicker';

function App() {
  return (
    <DateProvider>
      <BrowserRouter basename={`/${import.meta.env.VITE_BASE_PATH}`}>
        <Routes>
          <Route path="/" element={<FirstPage />} />
          <Route path="/share" element={<SharePage />} />
        </Routes>
        <DebugDatePicker />
      </BrowserRouter>
    </DateProvider>
  );
}

export default App;
