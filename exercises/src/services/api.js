const API_KEY = "API KEY VALUE HERE";
const BASE_URL = "BASE ENDPOINT URL HERE";

export const getYourSearchResults = async () => {
    const response = await fetch(`${BASE_URL}/YourSearchParametersHere?api_key=${API_KEY}`);
    const data = await response.json()
    return data.results
};

export const searchYourApi = async (query) => {
    const response = await fetch(`${BASE_URL}/YourSearchParametersHere?api_key=${API_KEY}&query=${encodeURIComponent(query)}`);
    const data = await response.json()
    return data.results
};