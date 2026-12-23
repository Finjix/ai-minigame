import {T,lake,area,trail} from '../../bear-fishing/src/config.js';
import {createCroc} from './croc.js';
import {drawCroc} from './croc-view.js';
import {raidMouth,spearTarget} from './land-croc.js';

// Remove four fir rows from the straight stretch. Leave the gate, turn,
// cutting station and every payment tile in their original places.
const cut=4*1.105;
lake[1]-=cut;
area[3]-=cut;
T.beltLength-=cut;
Object.assign(trail,{
  cut,spawn:[lake[0],lake[1]-4.36],castRadius:.81,
  raids:[[10.94,8.56],[10.94,9.56,7.45],[10.94,10.08,8.82,7.45]],
  towerWave:8.23,guardDelay:.95,raidSide:1,raidGap:.31,spawnZ:z=>Math.max(6.72,z-1.74),
  lookouts:[[-1.66,9.02],[2.39,9.02],[.03,7.15]],createCroc,drawCroc,raidMouth,spearTarget
});
