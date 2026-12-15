export default function PrayerTime({ name, time, theme }) {
  return (
    <div
      className={`flex justify-between px-6 py-3 rounded-md w-full items-center border transition-all duration-300 ${
        theme === "dark"
          ? "bg-black/30 border-white/10"
          : "bg-white/30 border-black/10 "
      }`}
    >
      <p>{name}</p>
      <p>{time}</p>
    </div>
  );
}
