// api.js
export const getCatImage = async (text, color) => {
  try {
    const response = await fetch(`https://cataas.com/cat/says/${text}?fontColor=${color}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.blob();
  } catch (error) {
    console.error('Error fetching cat image:', error);
    throw error;
  }
};
