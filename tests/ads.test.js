import test from 'node:test';
import assert from 'node:assert/strict';
import {wanted} from '../public/ads.js';
const back={seen:1,games:{7:{end:'won'}}};
test('the ad after Play is only for returning players, once a day, before they play',()=>{
 assert.equal(wanted(back,8,null,''),true);
 assert.equal(wanted(back,8,'7',''),true);
 assert.equal(wanted(back,8,'8',''),false,'already shown today');
 assert.equal(wanted(back,7,null,''),false,'already finished today');
 assert.equal(wanted(null,8,null,''),false,'first visit');
 assert.equal(wanted({games:{}},8,null,''),false,'first visit');
 assert.equal(wanted(back,8,null,'?f=abcdef0123'),false,'from a friend');
});
