import "./App.css";
import SharedLayout from "./layouts/SharedLayout";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import SpeciesByCategory from "./pages/CategoryPage";
import SpeciesDetails from "./pages/SpeciesDetails";
import SpeciesOccurrenceMap from "./pages/OccurenceMap";
import Journal from "./pages/Journal";
import About from "./pages/About";
import { useState } from "react";

function App() {
  const [journalList, setJournalList] = useState(
    JSON.parse(localStorage.getItem("bioquest-journal")) || [],
  );

  return (
    <Routes>
      <Route path="/" element={<SharedLayout />}>
        <Route index element={<Home />} />
        <Route path="home" element={<Home />} />
        <Route path="explore" element={<Explore />} />
        <Route path="explore/:category" element={<SpeciesByCategory />} />
        <Route
          path="species/:key"
          element={<SpeciesDetails setJournalList={setJournalList} />}
        />
        <Route
          path="my-journal"
          element={
            <Journal
              speciesList={journalList}
              setJournalList={setJournalList}
            />
          }
        />
        <Route path="about" element={<About />} />
        <Route path="details" element={<SpeciesOccurrenceMap />} />
      </Route>
    </Routes>
  );
}

export default App;
