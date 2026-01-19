import { Routes, Route, Navigate } from 'react-router-dom';
import Home from "./Pages/Home"; 
import TripsList from "./Pages/TripList"; 
import ExpenseTracker from "./Pages/ExpenseTracker";
import CheckList from "./Pages/CheckList"; 
import MemoriesGallery from './pages/MemoriesGallery';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/trips" element={<TripsList />} />
      <Route path="/expenses/:id" element={<ExpenseTracker />} />
      <Route path="/checklist/:id" element={<CheckList />} />
      <Route path="/memories/:id" element={<MemoriesGallery />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;