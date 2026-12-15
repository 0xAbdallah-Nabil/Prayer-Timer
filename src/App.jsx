import "./App.css";
import img1 from "./assets/3.jpg";
import PrayerTime from "./components/PrayerTime";
import { useAPI } from "./hooks/useAPI.js";
import { useEffect, useState } from "react";

const PRAYERS = [
  { key: "Fajr", ar: "الفجر" },
  { key: "Dhuhr", ar: "الظهر" },
  { key: "Asr", ar: "العصر" },
  { key: "Maghrib", ar: "المغرب" },
  { key: "Isha", ar: "العشاء" },
];

function handlePmAndAm(time) {
  if (!time) return "";
  const [hourStr, minuteStr] = time.split(":");
  const hour = parseInt(hourStr, 10);
  const minute = minuteStr ? minuteStr.slice(0, 2) : "00";
  const amOrPm = hour >= 12 ? "PM" : "AM";
  const formattedHour = hour % 12 || 12;
  return `${formattedHour}:${minute} ${amOrPm}`;
}

const pad = (n) => n.toString().padStart(2, "0");

function App() {
  const { prayerTimes, date, error, loading } = useAPI();
  const [remainingTime, setRemainingTime] = useState("");
  const [nextPrayer, setNextPrayer] = useState("");

  useEffect(() => {
    if (!prayerTimes || !date) return;

    const today = date.split("-").reverse().join("-"); // 15-12-2026 -> 2026-12-15

    const times = PRAYERS.map((p) => {
      const [h, m] = prayerTimes[p.key].split(":");
      return {
        ar: p.ar,
        date: new Date(`${today}T${pad(h)}:${m.slice(0, 2)}:00`),
      };
    });

    const getNextPrayer = () => {
      const now = new Date();
      const next = times.find((t) => t.date > now);
      if (next) return next;
      // بعد العشاء: الفجر بتاع بكرة
      return {
        ar: times[0].ar,
        date: new Date(times[0].date.getTime() + 24 * 60 * 60 * 1000),
      };
    };

    const updateRemaining = () => {
      const next = getNextPrayer();
      const diffMs = next.date - new Date();
      setNextPrayer(next.ar);

      if (diffMs <= 0) return setRemainingTime("00:00:00");

      const hours = Math.floor(diffMs / 3600000);
      const minutes = Math.floor((diffMs % 3600000) / 60000);
      const seconds = Math.floor((diffMs % 60000) / 1000);
      setRemainingTime(`${pad(hours)}:${pad(minutes)}:${pad(seconds)}`);
    };

    updateRemaining();
    const timer = setInterval(updateRemaining, 1000);
    return () => clearInterval(timer);
  }, [prayerTimes, date]);

  return (
    <main
      dir="rtl"
      className="relative w-[380px] min-h-[560px] flex items-center justify-center bg-center bg-cover text-white"
      style={{ backgroundImage: `url(${img1})` }}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>

      {loading ? (
        <p className="relative z-10 text-2xl">Loading...</p>
      ) : error ? (
        <p className="relative z-10 text-2xl">Error: {error}</p>
      ) : (
        <div className="z-10 w-[92%] p-5 flex flex-col items-center rounded-2xl border shadow-2xl bg-white/10 border-white/20">
          <div className="flex justify-between items-center w-full">
            <div className="flex flex-col items-center gap-2">
              <h1 className="text-xl font-semibold">المدينة</h1>
              <p className="px-4 py-2 rounded-md border bg-black/30 border-white/20">
                بادوفا 🇮🇹
              </p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <h1 className="text-xl font-semibold">اليوم</h1>
              <p className="px-4 py-2 rounded-md border bg-black/30 border-white/20">
                {date}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-2 my-4">
            <h2 className="text-lg text-white font-semibold">
              متبقي على صلاة <span className="text-yellow-400">{nextPrayer || "..."}</span>
            </h2>
            <p className="text-3xl font-bold px-6 py-2 rounded-lg border shadow-lg bg-black/40 border-white/20">
              {remainingTime || "--:--:--"}
            </p>
          </div>

          <div className="flex flex-col gap-3 text-center text-2xl font-bold w-full">
            <PrayerTime name="الفجر" time={handlePmAndAm(prayerTimes?.Fajr)} />
            <PrayerTime name="الظهر" time={handlePmAndAm(prayerTimes?.Dhuhr)} />
            <PrayerTime name="العصر" time={handlePmAndAm(prayerTimes?.Asr)} />
            <PrayerTime name="المغرب" time={handlePmAndAm(prayerTimes?.Maghrib)} />
            <PrayerTime name="العشاء" time={handlePmAndAm(prayerTimes?.Isha)} />
          </div>
        </div>
      )}
    </main>
  );
}

export default App;