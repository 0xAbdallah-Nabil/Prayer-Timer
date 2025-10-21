function PrayerTime({ name, time }) {
  return (
    <div className="flex justify-evenly w-full bg-amber-700/40 rounded-md p-2 border-white/10 hover:bg-black/50 transition">
      <p>{name}</p>
      <p>{time}</p>
    </div>
  );
}

export default PrayerTime;
