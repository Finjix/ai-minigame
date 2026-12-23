import '../../../shared/playable/adapter.js';
import './config.js';
import {startFishing} from '../../bear-fishing/src/start.js';
import {drawLandCroc} from './land-croc.js';

startFishing(drawLandCroc);
