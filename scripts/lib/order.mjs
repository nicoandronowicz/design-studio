// Display order for the options of a round. Shuffled so that position says nothing about quality,
// and the same every time, so links, letters and the board never move between builds or after scoring.
import { createHash } from 'node:crypto';

const key = (job, round, opt) => createHash('sha1').update(`${job}/${round}/${opt}`).digest('hex');
export const shuffled = (job, round, opts) => [...opts].sort((a, b) => key(job, round, a).localeCompare(key(job, round, b)));

// Broken options left out of the gate. `killed` is the old name, from when a critic average under 5 did it.
export const isDropped = (o) => o?.status === 'dropped' || o?.status === 'killed';
