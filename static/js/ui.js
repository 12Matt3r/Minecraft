// ui.js
export const displayCatImage = (imageUrl) => {
  const imageContainer = document.getElementById('imageContainer');
  if (imageContainer) {
    imageContainer.innerHTML = `<img src="${imageUrl}" alt="Cat Image">`;
  }
};

export const showLoading = () => {
  const imageContainer = document.getElementById('imageContainer');
  if (imageContainer) {
    imageContainer.innerHTML = '<div class="loader"></div>';
  }
};

export const showError = (message) => {
  const imageContainer = document.getElementById('imageContainer');
  if (imageContainer) {
    imageContainer.innerHTML = `<p class="error">${message}</p>`;
  }
};
