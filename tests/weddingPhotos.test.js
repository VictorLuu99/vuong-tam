import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { storyChapters } from "../src/storyContent.js";
import { createVisitPhotos } from "../src/weddingPhotos.js";

test("each chapter has its own available photos and the slideshow uses the remaining couples", () => {
  const { gallery, chapters, covers } = createVisitPhotos(storyChapters);
  const ids = new Set(gallery.map(({ id }) => id));
  assert.equal(ids.size, 20);
  assert.equal(gallery.length, ids.size);
  for (const photo of gallery) {
    for (const url of [photo.src, photo.thumb]) {
      assert.ok(existsSync(new URL('../public' + url, import.meta.url)), url);
    }
  }

  const candidates = new Set();
  for (const { photoIds, photo } of chapters) {
    assert.ok(photoIds.includes(photo.id));
    for (const id of photoIds) {
      assert.ok(ids.has(id) && !candidates.has(id), id);
      candidates.add(id);
    }
  }
  assert.ok(covers.length > 0);
  const shown = [...chapters.map(({ photo }) => photo), ...covers];
  assert.equal(new Set(shown.map(({ id }) => id)).size, shown.length);
});
