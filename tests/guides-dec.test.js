// The five guides added in December 2026, and the rule fixes they showed were needed
const test = require("node:test");
const assert = require("node:assert");
const K = require("../src/engine.js");

test("blackmail with words between 'your' and 'photos' is caught", () => {
  for (const m of ["I have your private photos and videos. Send 500 USD within 24 hours or I will share them with all your friends and family",
    "We saved all your intimate pictures, pay now or we will leak them to your contacts"]) {
    const r = K.check(m);
    assert.strictEqual(r.level, "danger", m);
    assert.strictEqual(r.reasons[0].id, "blackmail", m);
  }
});

test("a Hajj, holiday or data 'package' is not a parcel; a real parcel still is", () => {
  const ids = (m) => K.check(m).reasons.map((x) => x.id);
  assert.ok(!ids("Special Hajj package for 900 OMR including visa, transfer the deposit: hajj-offer-1448.top").includes("parcel"));
  assert.ok(!ids("Your monthly data package has been renewed. Enjoy 50GB").includes("parcel"));
  assert.ok(!ids("Your holiday package to Salalah is confirmed").includes("parcel"));
  assert.ok(ids("Your package could not be delivered. Pay the redelivery fee: omanpost-track.top").includes("parcel"));
  assert.ok(ids("the package was returned to sender, pay 1 OMR to resend").includes("parcel"));
});

test("each new guide is the one a matching message links to", () => {
  const ctx = {}; require("vm").runInNewContext(require("fs").readFileSync(require("path").join(__dirname, "..", "src", "guides-map.js"), "utf8"), { self: ctx, window: ctx, globalThis: ctx });
  const guides = (ctx.KashifGuides || {}).guides || [];
  for (const [id, slug] of [["charity", "fake-charity"], ["loan", "instant-loan"], ["blackmail", "blackmail"], ["travel-deal", "hajj-umrah-offer"], ["utility", "utility-disconnection"]]) {
    const g = guides.find((x) => x.ids.includes(id));
    assert.ok(g && g.slug === slug, id);
    assert.strictEqual(JSON.stringify(g.langs), JSON.stringify(["ar", "en", "ur", "hi", "tl", "bn"]), slug);
  }
});
