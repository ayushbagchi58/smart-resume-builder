import { useState, useEffect } from "react";
import "./App.css";
import Routing from "./Routing/Routing";
import LoadingScreen from "./Components/LoadingScreen"; 
import { ToastContainer } from "react-toastify";
function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      {loading ? <LoadingScreen /> : <Routing />}
    </>
  );
}

export default App;
