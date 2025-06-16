import { BrowserRouter, Routes, Route } from 'react-router-dom';
import FirstPage from "./FirstPage";
import SharePage from "./SharePage";

function App() {
  return (
    <BrowserRouter basename={`/${import.meta.env.VITE_BASE_PATH}`}>
      <Routes>
        <Route path="/" element={<FirstPage />} />
        <Route path="/share" element={<SharePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
