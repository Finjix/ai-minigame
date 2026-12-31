import '../../../shared/playable/adapter.js';
import { startCamp } from '../../snow-camp/src/start.js';
import { caravan } from './rules.js';
import { oasis } from './view.js';

startCamp({rules:caravan,decorate:oasis});
