import assert from "node:assert/strict";
import {AGE_STAGES,WORLD_COUNTRIES,WORLD_CLUBS,WORLD_COMPETITIONS,stageForAge} from "../js/world.js";
import {CLUBS,COUNTRIES} from "../js/data.js";

assert.equal(AGE_STAGES[0].label,"U7");
assert.ok(AGE_STAGES.some(x=>x.label==="U20"));
assert.ok(AGE_STAGES.some(x=>x.label==="Профессионалы"));
assert.equal(stageForAge(7).label,"U7");
assert.equal(stageForAge(8).label,"U9");
assert.equal(stageForAge(18).label,"U18");
assert.ok(WORLD_COUNTRIES.length>=COUNTRIES.length);
assert.ok(WORLD_CLUBS.length===CLUBS.length);
assert.ok(WORLD_CLUBS.every(x=>x.id&&x.region&&x.budget>=0&&x.academyLevel>=1));
assert.ok(WORLD_COMPETITIONS.length>=10);
console.log("World data checks passed:",WORLD_COUNTRIES.length,"countries,",WORLD_CLUBS.length,"clubs,",AGE_STAGES.length,"age stages.");
