import { startPlayable } from '../../../shared/playable/runtime.js';
import { play } from '../../../shared/playable/audio.js';
import { report, vibrate, query } from '../../../shared/playable/platform.js';
import { T } from './config.js';
import { createGame } from './game.js';
import * as world from './world.js';
import { createStage } from './stage.js';

// 入口只导入本版本的规则和场景部件，纯换皮直接沿用默认规则。
export function startCamp({rules,decorate}={}) {
  const GM=createGame({play,report,vibrate,log:query.log==='1',rules});
  startPlayable({T,GM,world,stage:createStage(GM,decorate)});
}
