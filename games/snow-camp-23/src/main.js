import '../../../shared/playable/adapter.js';
import { startCamp } from '../../snow-camp/src/start.js';
import { rescue } from './rules.js';
import { expedition } from './view.js';

startCamp({rules:rescue,decorate:expedition});
