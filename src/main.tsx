import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import MotomotoApp from "./MotomotoApp.tsx";
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <MotomotoApp/>
  </StrictMode>,
)
