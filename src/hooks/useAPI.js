import { useEffect, useState } from "react";

export function useAPI() {
  const [prayerTimes, setPrayerTimes] = useState(null);
  const [date, setDate] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchPrayerTimes = async () => {
      try {
        setLoading(true);
        const params = new URLSearchParams({
          city: "Padova",
          country: "Italy",
          method: "3",
        });
        const response = await fetch(
          `https://api.aladhan.com/v1/timingsByCity?${params}`
        );
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const json = await response.json();

        setPrayerTimes(json.data.timings);
        setDate(json.data.date.gregorian.date);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPrayerTimes();
  }, []);

  return { prayerTimes, date, error, loading };
}

export default useAPI;