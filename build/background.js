/* global chrome */

const API_URL =
  "https://api.aladhan.com/v1/timingsByCity?city=Padova&country=Italy&method=3";

const PRAYERS = [
  { key: "Fajr", ar: "الفجر" },
  { key: "Dhuhr", ar: "الظهر" },
  { key: "Asr", ar: "العصر" },
  { key: "Maghrib", ar: "المغرب" },
  { key: "Isha", ar: "العشاء" },
];

function toDate(dateStr, time) {
  const [dd, mm, yyyy] = dateStr.split("-").map(Number);
  const h = parseInt(time.split(":")[0], 10);
  const m = parseInt(time.split(":")[1], 10);
  return new Date(yyyy, mm - 1, dd, h, m, 0);
}

async function scheduleToday() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const { data } = await res.json();
    const dateStr = data.date.gregorian.date;

    await chrome.alarms.clearAll();

    const now = Date.now();
    for (const p of PRAYERS) {
      const when = toDate(dateStr, data.timings[p.key]).getTime();
      if (when > now) chrome.alarms.create("prayer:" + p.key, { when });
    }

    // تحديث المواقيت بعد منتصف الليل
    const t = new Date();
    t.setDate(t.getDate() + 1);
    t.setHours(0, 10, 0, 0);
    chrome.alarms.create("refresh", { when: t.getTime() });
  } catch (err) {
    console.error(err);
    chrome.alarms.create("refresh", { delayInMinutes: 10 }); // إعادة المحاولة
  }
}

async function hasOffscreen() {
  const contexts = await chrome.runtime.getContexts({
    contextTypes: ["OFFSCREEN_DOCUMENT"],
  });
  return contexts.length > 0;
}

async function stopAdhan() {
  if (await hasOffscreen()) await chrome.offscreen.closeDocument();
  chrome.notifications.clear("adhan");
}

async function playAdhan() {
  await stopAdhan(); // لو فيه أذان شغال، نبدأ من الأول
  await chrome.offscreen.createDocument({
    url: "offscreen.html",
    reasons: ["AUDIO_PLAYBACK"],
    justification: "تشغيل صوت الأذان عند دخول وقت الصلاة",
  });
}

chrome.runtime.onInstalled.addListener(scheduleToday);
chrome.runtime.onStartup.addListener(scheduleToday);

chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === "refresh") return scheduleToday();

  if (alarm.name.startsWith("prayer:")) {
    const key = alarm.name.split(":")[1];
    const prayer = PRAYERS.find((p) => p.key === key);

    chrome.notifications.create("adhan", {
      type: "basic",
      iconUrl: "icons/icon128.png",
      title: `حان الآن موعد صلاة ${prayer.ar}`,
      message: "بادوفا",
      priority: 2,
      requireInteraction: true,
      buttons: [{ title: "إيقاف الأذان" }],
    });

    await playAdhan();
  }
});

chrome.notifications.onButtonClicked.addListener(stopAdhan);
chrome.notifications.onClicked.addListener(stopAdhan);
chrome.notifications.onClosed.addListener(stopAdhan);