// app.js
import { DEFAULT_TEXT, DEFAULT_COLOR } from './config.js';
import { textInput, colorInput, getImageBtn } from './dom.js';
import { getCatImage } from './api.js';
import { displayCatImage, showLoading, showError } from './ui.js';

const fetchAndDisplayCatImage = async () => {
  showLoading();
  try {
    const text = textInput.value || DEFAULT_TEXT;
    const color = colorInput.value || DEFAULT_COLOR;
    const imageBlob = await getCatImage(text, color);
    const imageUrl = URL.createObjectURL(imageBlob);
    displayCatImage(imageUrl);
  } catch (error) {
    showError('Failed to fetch cat image. Please try again.');
  }
};

const setupEventListeners = () => {
  if (getImageBtn) {
    getImageBtn.addEventListener('click', fetchAndDisplayCatImage);
  }
};

const initialize = () => {
  if (textInput) {
    textInput.value = DEFAULT_TEXT;
  }
  if (colorInput) {
    colorInput.value = DEFAULT_COLOR;
  }
  setupEventListeners();
  fetchAndDisplayCatImage();
};

document.addEventListener('DOMContentLoaded', initialize);
