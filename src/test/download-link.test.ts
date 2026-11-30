import { describe, expect, it } from "vitest";

import appBundle from "@/assets/RemoteSync.apk.asset.json";
import { DOWNLOAD_FILENAME, DOWNLOAD_URL } from "@/lib/i18n";

// The download button must hand visitors the installable Android app, never a placeholder anchor.
describe("Download button", () => {
  it("points at the uploaded installable APK", () => {
    expect(DOWNLOAD_URL).toBe(appBundle.url);
    expect(DOWNLOAD_URL).toMatch(/^\/__l5e\/assets-v1\/[a-z0-9-]+\/RemoteSync\.apk$/);
    expect(DOWNLOAD_FILENAME).toBe("RemoteSync.apk");
    expect(appBundle.content_type).toBe("application/vnd.android.package-archive");
  });

  it("is no longer the old placeholder", () => {
    expect(DOWNLOAD_URL).not.toBe("#download");
    expect(DOWNLOAD_URL).not.toBe("#");
  });
});
