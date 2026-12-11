import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import React, { Suspense} from 'react';
import Navigation from './nav';
import Footer from './footer';

import Squad from './pages/squad';
import Fixtures from './pages/fixtures';
import Legacy from './pages/legacy';
import Clubs from './pages/clubs';
import News from './pages/news';
import Gallery from './pages/gallery';

/*
const Collections = lazy(() => import('./pages/collections'));
const MapPage = lazy(() => import('./pages/map'));
const HistoryPage = lazy(() => import('./pages/history'));
const Contact = lazy(() => import('./pages/contact'));
const Visit = lazy(() => import('./pages/visit'));
*/

const root = ReactDOM.createRoot(
  document.getElementById('root')
);

root.render(
  <React.StrictMode>
    <BrowserRouter>
    <Navigation/>
    <Suspense>
      <Routes>
        <Route path="/" element={<App/>}/>
        <Route path="squad" element={<Squad/>}/>
        <Route path="fixtures" element={<Fixtures/>}/>
        <Route path="legacy" element={<Legacy/>}/>
        <Route path="clubs" element={<Clubs/>}/>
        <Route path="news" element={<News/>}/>
        <Route path="gallery" element={<Gallery/>}/>
      </Routes>
    </Suspense>
    <Footer/>
    </BrowserRouter>
    </React.StrictMode>
);
