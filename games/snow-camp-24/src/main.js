import '../../../shared/playable/adapter.js';
import { startCamp } from '../../snow-camp/src/start.js';
import { goldMine } from './view.js';
import { mining } from './mining.js';

startCamp({rules:mining,decorate:goldMine});
