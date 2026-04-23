import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Projects from './pages/Projects';
import './App.css';

/*
  HashRouter vs BrowserRouter:
  - BrowserRouter uses clean URLs like /projects
  - HashRouter uses /#/projects (with a # symbol)
  - GitHub Pages NEEDS HashRouter because it can't handle
    direct URL visits to sub-pages — only the # version works.
*/

function App() {
  return (
    <HashRouter>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            {/* Route = "when URL matches this path, show this component" */}
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
}

export default App;
