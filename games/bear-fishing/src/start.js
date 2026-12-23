import {startPlayable} from '../../../shared/playable/runtime.js';
import {T} from './config.js';
import * as GM from './game.js';
import * as world from './world.js';
import {atlas,draw,beforeRender,build} from './stage.js';

// Only the selected game's raider factory goes into its bundle.
export function startFishing(makeRaider){
  startPlayable({T,GM,world,stage:{atlas,draw,beforeRender,build:()=>build(makeRaider)}});
}
