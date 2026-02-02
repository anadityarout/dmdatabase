import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Topbar from "./components/Topbar";
import WordView from "./components/WordView";
import PdfView from "./components/PdfView";

const App: React.FC = () => {
  return (
    <Router>
      <Topbar />

      <div style={{ paddingTop: 60 }}>
        <Routes>
          <Route path="/" element={<WordView />} />
          <Route path="/word-view" element={<WordView />} />
          <Route path="/pdf" element={<PdfView />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
