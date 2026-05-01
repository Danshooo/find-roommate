import { krishaSeedApartments } from './krishaSeedApartments.js';

// The apartment database now uses only Krisha.kz-based seed records.
// No generic fake apartments are mixed into the map/analyzer demo.
export const baseMockApartments = [];
export const mockApartments = krishaSeedApartments;
