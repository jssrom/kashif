// Compiled by `npm run typecheck` (never run): shows the engine's types work for someone using the package.
import * as Kashif from "../../types/kashif";
import type { Result, Level, Reason } from "../../types/kashif";

const r: Result = Kashif.check("Your card is blocked. Verify: bank-verify.top", { source: "text" });
const level: Level = r.level;
const first: Reason | undefined = r.reasons[0];
const why: string = first ? first.reason : "";
const real: string[] = r.links.map((l) => l.real);
const official: (string | null)[] = r.links.map((l) => l.official);
const fromChat: number = r.chat ? r.chat.messages : 0;
const masked: string = Kashif.maskPersonal("Dear Ahmed, call 99123456");
const warn: string = Kashif.warningText("scam text", "https://jssrom.github.io/kashif/?lang=en");
const chat = Kashif.parseChat("…");
const who: string | undefined = chat ? chat.messages[0].who : undefined;
const brand: string | null = Kashif.lookalikeOf("bankmuskat");
const v: string = Kashif.version;
// @ts-expect-error: a level that does not exist
const wrong: Level = "safe";
export { level, why, real, official, fromChat, masked, warn, who, brand, v, wrong };
