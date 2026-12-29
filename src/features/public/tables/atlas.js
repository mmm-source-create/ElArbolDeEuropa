// The Atlas uses these three lists whole, so its shared components read them without another request.
import arms from './arms.js';
import equivalents from './equivalents.js';
import portraits from './portraits.js';
import {provideTable} from '../../../utils/pageTables.js';

provideTable('arms', arms);
provideTable('equivalents', equivalents);
provideTable('portraits', portraits);
