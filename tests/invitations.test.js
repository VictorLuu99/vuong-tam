import test from "node:test";
import assert from "node:assert/strict";
import { wedding } from "../src/content.js";
import { calendarData, invitationFor, inviteUrl } from "../src/invitations.js";

const paths = { both: "/", groom: "/nha-trai", bride: "/nha-gai" };
const dates = {
  both: ["16T090000", "16T093000", "17T020000", "17T040000"],
  groom: ["16T090000", "17T040000"],
  bride: ["16T093000", "17T020000"],
};

for (const [side, path] of Object.entries(paths)) {
  test(`${path} retains both families and exports just the invited events`, () => {
    const { families, hosts, names, events } = invitationFor(wedding, path + "/");
    assert.deepEqual(families.map(f => f.id).sort(), ["bride", "groom"]);
    assert.deepEqual(hosts.map(f => f.id), side === "both" ? ["groom", "bride"] : [side]);
    assert.equal(names[0], wedding[hosts[0].id]);
    const calendar = calendarData(events, names);
    assert.deepEqual(calendar.match(/DTSTART:.+/g), dates[side].map(d => `DTSTART:202701${d}Z`));
    assert.equal(new Set(calendar.match(/UID:.+/g)).size, events.length);
    for (const family of families) {
      assert.equal(calendar.includes(family.mapLink), hosts.includes(family));
    }
  });

  test(`${path} encodes personal and group links`, () => {
    for (const kind of ["friend", "group"]) {
      const name = "Anh Bình & bạn + 1";
      const url = new URL(inviteUrl({ name, kind, side }, "https://example.org"));
      assert.equal(url.pathname, path);
      assert.deepEqual([...url.searchParams], [[kind, name]]);
    }
  });
}

test("older invitations keep the common link", () => {
  const link = inviteUrl({ kind: "friend", name: "Anh Minh" }, "https://example.org");
  assert.equal(link, "https://example.org/?friend=Anh+Minh");
});
