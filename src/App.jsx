import { HashRouter, Routes, Route } from 'react-router-dom';
import FirstPage from "./FirstPage";
import SharePage from "./SharePage";
import { DateProvider } from './contexts/DateContext';
import { DebugDatePicker } from './components/DebugDatePicker';

function App() {
  return (
    <DateProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<FirstPage />} />
          <Route path="/share" element={<SharePage />} />
        </Routes>
        <DebugDatePicker />
      </HashRouter>
    </DateProvider>
  );
}

export default App;
