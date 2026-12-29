// The complete tables, for the generators, the tests and the static pages (never for the browser).
import './atlas.js';
import labels from './labels.js';
import {provideTable} from '../../../utils/pageTables.js';

provideTable('labels', labels);
