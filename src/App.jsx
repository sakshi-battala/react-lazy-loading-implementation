import { BrowserRouter, Route, Routes } from "react-router";
import Navbar from "./components/Navbar";

import { lazy, Suspense } from "react";
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Products = lazy(() => import("./pages/Products"));
const Contact = lazy(() => import("./pages/Contact"));
const Settings = lazy(() => import("./pages/Settings"));

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route index Component={Home} />
          <Route path="/about" Component={About} />
          <Route path="/products" Component={Products} />
          <Route path="/contact" Component={Contact} />
          <Route path="/settings" Component={Settings} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default App;
