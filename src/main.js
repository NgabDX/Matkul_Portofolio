import './style.css';
import { WebGLApp } from './webgl/WebGLApp';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize WebGL 3D Canvas App
  const canvas = document.querySelector('#webgl-canvas');
  if (canvas) {
    const app = new WebGLApp(canvas);
    app.start();
  }

  // 2. Interactive CV Modal Controls
  const cvModal = document.getElementById('cv-modal');
  const btnNavCv = document.getElementById('nav-btn-cv');
  const btnHeroCv = document.getElementById('hero-btn-cv');
  const btnModalClose = document.getElementById('modal-close');

  function openCvModal() {
    if (cvModal) {
      cvModal.classList.add('active');
      document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
  }

  function closeCvModal() {
    if (cvModal) {
      cvModal.classList.remove('active');
      document.body.style.overflow = ''; // Restore background scrolling
    }
  }

  // Event Listeners for opening modal
  if (btnNavCv) btnNavCv.addEventListener('click', openCvModal);
  if (btnHeroCv) btnHeroCv.addEventListener('click', openCvModal);

  // Event Listeners for closing modal
  if (btnModalClose) btnModalClose.addEventListener('click', closeCvModal);
  
  if (cvModal) {
    cvModal.addEventListener('click', (e) => {
      if (e.target === cvModal) {
        closeCvModal();
      }
    });
  }

  // Close modal on Escape key press
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && cvModal && cvModal.classList.contains('active')) {
      closeCvModal();
    }
  });
});
