import "./App.css";
import img1 from "./assets/3.jpg";
import PrayerTime from "./components/PrayerTime";

function App() {
  const x = "5:30 AM";

  return (
    <main
      dir="rtl"
      className="relative min-h-screen w-full flex items-center justify-center bg-center bg-cover"
      style={{ backgroundImage: `url(${img1})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>

      {/* Content Box */}
      <div className="z-10 w-[90%] max-w-[550px] bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl rounded-2xl p-6 flex flex-col items-center gap-6 text-white">
        {/* Header */}
        <div className="flex justify-between items-center w-full">
          {/* City */}
          <div className="flex flex-col items-center gap-2">
            <h1 className="text-xl font-semibold">المدينة</h1>
            <select
              name="city"
              id="city"
              className="bg-black/30 text-white p-2 rounded-md text-center outline-none border border-white/20 hover:bg-black/50 transition"
            >
              <option value="cairo">القاهرة</option>
              <option value="alex">الإسكندرية</option>
              <option value="giza">الجيزة</option>
            </select>
          </div>

          {/* Date */}
          <div className="flex flex-col items-center gap-2">
            <h1 className="text-xl font-semibold">اليوم</h1>
            <p className="bg-black/30 text-white px-4 py-2 rounded-md border border-white/20">
              20 / 10 / 2025
            </p>
          </div>
        </div>

        {/* Timer */}
        <div className="flex flex-col items-center gap-2 remainning-time">
          <h2 className="text-lg text-gray-200">الوقت المتبقي</h2>
          <p className="text-3xl font-bold bg-black/40 px-6 py-2 rounded-lg border border-white/20 shadow-lg">
            01:15:30
          </p>
        </div>

        {/* Prayer Times */}
        <div className="flex flex-col gap-3 text-center text-2xl font-bold w-full">
          <PrayerTime name="الفجر" time={x} />
          <PrayerTime name="الظهر" time={x} />
          <PrayerTime name="العصر" time={x} />
          <PrayerTime name="المغرب" time={x} />
          <PrayerTime name="العشاء" time={x} />
        </div>
      </div>
    </main>
  );
}

export default App;
