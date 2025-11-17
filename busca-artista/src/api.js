const BASE_URL = "https://www.theaudiodb.com/api/v1/json";
const API_KEY = "2"; // chave pública gratuita da API

export async function searchArtists(artistName) {
  const url = `${BASE_URL}/${API_KEY}/search.php?s=${encodeURIComponent(artistName)}`;
  console.log("Buscando:", url); // 🔍 DEBUG

  const response = await fetch(url);
  const data = await response.json();

  console.log("Retorno da API:", data); // 🔍 DEBUG


  // Caso nenhum artista seja encontrado
  if (!data.artists) {
    return [];
  }

  // Mapeia só os dados úteis
  return data.artists.map(artist => ({
    id: artist.idArtist,
    name: artist.strArtist,
    thumb: artist.strArtistThumb,
    website: artist.strWebsite,
    facebook: artist.strFacebook,
    twitter: artist.strTwitter,
    country: artist.strCountry,
    genre: artist.strGenre,
    biography: artist.strBiographyEN
  }));
}
