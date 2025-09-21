import { motion } from 'framer-motion';
import './App.css';
import Hero from './components/Hero';
import OurGuarantee from './components/OurGuarantee';
import WhyAzerbaijan from './components/WhyAzerbaijan';
import Process from './components/Process';
import AboutUs from './components/AboutUs';
import Confidentiality from './components/Confidentiality';

export default function App() {
  return (
      <div className="font-sans bg-white text-gray-900">
        <Hero/>
        <WhyAzerbaijan/>
        <Process/>
        <OurGuarantee/>
        <Confidentiality/>
        <AboutUs/>
      </div>
  );




}