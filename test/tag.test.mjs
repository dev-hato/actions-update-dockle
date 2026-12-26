import assert from "node:assert/strict";
import test from "node:test";
import { script } from "../dist/get_latest_dockle_version.js";

for (const [tag, version] of [
  ["v0.4.15", "0.4.15"],
  ["0.4.15", "0.4.15"],
  ["v1.2.3-preview", "1.2.3-preview"],
  ["1.2.3-preview", "1.2.3-preview"],
]) {
  test(`extracts the version from ${tag}`, async () => {
    const repos = {
      async getLatestRelease(params) {
        assert.deepEqual(params, { owner: "goodwithtech", repo: "dockle" });
        return { data: { tag_name: tag } };
      },
    };
    assert.equal(await script({ rest: { repos } }), version);
  });
}
