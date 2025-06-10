import React, { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));
const MapPage = lazy(() => import("./pages/MapPage"));
const CountryPage = lazy(() => import("./pages/CountryPage"));

function App() {
  return (
    <Router>
      <Suspense fallback={<div className="loader"></div>}>
        <Routes>
          <Route path="/" element={<MapPage />} />
          <Route path="/country/:id" element={<CountryPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
