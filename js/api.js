export async function fetchNextHoliday(countryCode) {
  const url = `https://date.nager.at/api/v3/NextPublicHolidays/${countryCode}`;
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error("Nepodařilo se načíst data z API.");
  }

  const data = await res.json();
  return data[0];
}
