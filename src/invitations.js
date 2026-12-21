export const editions = {
  both: { path: "/", label: "Thiệp chung" },
  groom: { path: "/nha-trai", label: "Nhà trai" },
  bride: { path: "/nha-gai", label: "Nhà gái" },
};

export function inviteUrl({ name, kind, side = "both" }, origin) {
  const url = new URL(editions[side].path, origin);
  url.searchParams.set(kind, name);
  return url.href;
}

export function invitationFor(wedding, pathname) {
  const path = pathname.replace(/\/+$/, "");
  const host = wedding.families.find(family => editions[family.id].path === path);
  const hosts = host ? [host] : wedding.families;
  const families = host ? [host, ...wedding.families.filter(f => f !== host)] : hosts;
  const names = families.map(family => wedding[family.id]);
  const location = host ? `${host.label} · ${host.province}` : wedding.location;
  const events = wedding.events.flatMap(event => hosts.map(family => {
    const time = event.times[family.id];
    return {
      ...event, family, time,
      start: Date.parse(`${event.date}T${time}:00+07:00`),
    };
  })).sort((a, b) => a.start - b.start);
  return { host, hosts, families, names, location, events };
}

export const fmtTime = time => time.replace(":", "h");
export const fmtDay = date => date.split("-").reverse().join(".");
export const fmtDate = date => {
  const weekday = new Intl.DateTimeFormat("vi-VN", {
    weekday: "long", timeZone: "UTC",
  }).format(new Date(date));
  return `${weekday}, ${fmtDay(date)}`;
};

export function calendarData(events, names) {
  const esc = text => text.replace(/[\\,;]/g, "\\$&").replace(/\n/g, "\\n");
  const utc = date => date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const stamp = utc(new Date());
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Wedding//VI",
    ...events.flatMap(({ family, date, start, title, lunarDate, time }) => [
      "BEGIN:VEVENT",
      `UID:wedding-${date.replaceAll("-", "")}-${family.id}@local`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${utc(new Date(start))}`,
      `SUMMARY:${esc(`${title} · ${names.join(" & ")} — ${family.label}`)}`,
      `LOCATION:${esc(`Tư gia ${family.label.toLowerCase()} · ${family.address}`)}`,
      `URL:${family.mapLink}`,
      `DESCRIPTION:${esc(`${lunarDate}. ${fmtTime(time)} (giờ Việt Nam).`)}`,
      "END:VEVENT",
    ]),
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}
