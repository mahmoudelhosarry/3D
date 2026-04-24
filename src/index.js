import { createRoot } from 'react-dom/client'
import './styles.css'
import { App } from './App'
const pexel = 'https://dareshraqa.com/%D8%A7%D9%84%D9%85%D8%B3%D8%AA%D9%88%D9%8A-%D8%A7%D9%84%D8%AB%D8%A7%D9%84%D8%AB'
const images = [
  // Front
  { position: [0, 0, 1.5], rotation: [0, 0, 0], url: pexel },
  // Back
  { position: [-0.8, 0, -0.6], rotation: [0, 0, 0], url: pexel },
  { position: [0.8, 0, -0.6], rotation: [0, 0, 0], url: pexel },
  // Left
  { position: [-1.75, 0, 0.25], rotation: [0, Math.PI / 2.5, 0], url: pexel },
  { position: [-2.15, 0, 1.5], rotation: [0, Math.PI / 2.5, 0], url: pexel },
  { position: [-2, 0, 2.75], rotation: [0, Math.PI / 2.5, 0], url: pexel },
  // Right
  { position: [1.75, 0, 0.25], rotation: [0, -Math.PI / 2.5, 0], url: pexel },
  { position: [2.15, 0, 1.5], rotation: [0, -Math.PI / 2.5, 0], url: pexel },
  { position: [2, 0, 2.75], rotation: [0, -Math.PI / 2.5, 0], url: pexel }
]

createRoot(document.getElementById('root')).render(<App images={images} />)
