const BASE_URL = import.meta.env.VITE_BASE_URL;

// City mit 3 Bildern erstellen
export const createCityApi = async (formData) => {
  try {
    const response = await fetch(BASE_URL, {
      method: "POST",
      body: formData,
    });
    const data = await response.json();
    if (response.ok) {
      return data.city;
    }
    throw new Error(data.msg || "error by creating ");
  } catch (error) {
    console.log(error);
    throw error;
  }
};

// Alle Cities abrufen
export const getAllCitiesApi = async () => {
  try {
    const response = await fetch(BASE_URL);
    const data = await response.json();

    if (response.ok) {
      console.log("cities loaded", data.count);
      return data.cities;
    }
    throw new Error("error by loading");
  } catch (error) {
    console.log(error);
    throw error;
  }
};

// Einzelnes Bild löschen
export const deleteImageApi = async (cityId, publicId) => {};

// Ganze City löschen
export const deleteCityApi = async (cityId) => {};
