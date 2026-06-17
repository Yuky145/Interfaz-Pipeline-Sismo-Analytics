export interface Region {
  id: string;
  name: string;
  params: Record<string, string | number>;
}

export const REGIONS: Region[] = [
  {
    id: 'global',
    name: 'Mundial',
    params: {},
  },
  {
    id: 'ecuador',
    name: 'Ecuador',
    params: { minlatitude: -5.5, maxlatitude: 1.5, minlongitude: -92.0, maxlongitude: -75.0 },
  },
  {
    id: 'california',
    name: 'California',
    params: { minlatitude: 32.0, maxlatitude: 42.0, minlongitude: -125.0, maxlongitude: -114.0 },
  },
  {
    id: 'japan',
    name: 'Japón',
    params: { minlatitude: 24.0, maxlatitude: 46.0, minlongitude: 122.0, maxlongitude: 150.0 },
  },
  {
    id: 'chile',
    name: 'Chile',
    params: { minlatitude: -56.0, maxlatitude: -17.5, minlongitude: -76.0, maxlongitude: -66.0 },
  },
  {
    id: 'mexico',
    name: 'México',
    params: { minlatitude: 14.0, maxlatitude: 33.0, minlongitude: -118.0, maxlongitude: -86.0 },
  },
  {
    id: 'indonesia',
    name: 'Indonesia',
    params: { minlatitude: -11.0, maxlatitude: 6.0, minlongitude: 95.0, maxlongitude: 141.0 },
  },
  {
    id: 'turkey',
    name: 'Turquía',
    params: { minlatitude: 36.0, maxlatitude: 42.0, minlongitude: 26.0, maxlongitude: 45.0 },
  },
];

export const USGS_BASE_URL = 'https://earthquake.usgs.gov/fdsnws/event/1/query';
