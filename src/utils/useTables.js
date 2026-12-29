import {useSyncExternalStore} from 'react';
import {subscribeTables, tablesVersion} from './pageTables.js';

const initial = () => 0;
// Draws the component again when a complete table arrives (pageTables.js).
export function useTables() { return useSyncExternalStore(subscribeTables, tablesVersion, initial); }
