// Checks when a finished session counts as seen (black) instead of done (green).
import assert from "node:assert/strict";
import { SeenTracker } from "../src/agentdeck.js";

const seen = new SeenTracker();
const status = (s) => seen.apply([{ id: "a", status: "done", viewers: 0, waitingSince: "t1", ...s }])[0].status;

assert.equal(status({}), "done", "finished, nobody looking");
assert.equal(status({ viewers: 1 }), "idle", "a terminal shows it");
assert.equal(status({}), "idle", "still seen after leaving");
assert.equal(status({ status: "working", waitingSince: "" }), "working");
assert.equal(status({ waitingSince: "t2" }), "done", "a new turn is unseen");
assert.equal(status({ status: "blocked", viewers: 1 }), "blocked", "viewing doesn't answer a question");
console.log("seen OK");
