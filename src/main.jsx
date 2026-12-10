import React from 'react';import {createRoot} from 'react-dom/client';import {BrowserRouter,Routes,Route} from 'react-router-dom';
import './index.css';import Layout from './components/Layout';import Home from './pages/Home';import About from './pages/About';import Services from './pages/Services';import Contact from './pages/Contact';import Privacy from './pages/Privacy';import NotFound from './pages/NotFound';
createRoot(document.getElementById('root')).render(<BrowserRouter><Routes><Route element={<Layout/>}>
<Route index element={<Home/>}/><Route path="about" element={<About/>}/><Route path="services" element={<Services/>}/><Route path="contact" element={<Contact/>}/><Route path="privacy" element={<Privacy/>}/><Route path="*" element={<NotFound/>}/></Route></Routes></BrowserRouter>);
