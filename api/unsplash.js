export default async function handler(query, answer) {
  const count = 10;
  const apiKey = process.env.UNSPLASH_API_KEY;
  const apiUrl = `https://api.unsplash.com/photos/random/?client_id=${apiKey}&count=${count}`;

  try {
    const wynik = await fetch(apiUrl);
    const dane = await wynik.json();
    answer.status(200).json(dane);
  } catch (error) {
    console.log(error);
    answer.status(500).json({ błąd: `nie udało się pobrać danych` });
  }
}
