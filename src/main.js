import './style.css';
import { WebGLApp } from './webgl/WebGLApp';

document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.querySelector('#webgl-canvas');
  const app = new WebGLApp(canvas);
  
  // Start the render loop
  app.start();
});
