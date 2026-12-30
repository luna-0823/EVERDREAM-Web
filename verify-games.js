const fs = require("fs");
const app = fs.readFileSync("app.js", "utf8");
const games = fs.readFileSync("games.js", "utf8");
const ids = [...app.matchAll(/\["([a-z0-9-]+)","[^"]+","[^"]+","(?:party|puzzle|simulation|adventure|creative|mystery|strategy|arcade|word|music)"/g)].map(m => m[1]);
const missing = ids.filter(id => !games.includes('"'+id+'":') && !games.includes('id==="'+id+'"'));
if (ids.length !== 13) throw new Error("Expected 13 catalogue games, found " + ids.length);
if (missing.length) throw new Error("Missing game implementations: " + missing.join(", "));
if (!fs.readFileSync("game.html", "utf8").includes('src="./games.js"')) throw new Error("game.html does not load games.js");
console.log("Verified " + ids.length + " catalogue games and shared game runner.");
