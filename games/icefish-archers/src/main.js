import '../../../shared/playable/adapter.js';
import { startPlayable } from '../../../shared/playable/runtime.js';
import { T } from './config.js';
import * as GM from './game.js';
import * as world from './world.js';
import * as stage from './stage.js';

startPlayable({ T, GM, world, stage });
