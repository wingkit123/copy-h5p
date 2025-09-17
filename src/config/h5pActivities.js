// Central definition of H5P activities
export const H5P_ACTIVITIES = [
  {
    slug: 'koha',
    title: 'Estate Planning Awareness – Conventional & Islamic (Malaysia)',
    summary: 'Interactive book on estate planning awareness for Malaysia, covering both conventional and Islamic perspectives.',
    embedType: 'iframe',
    debug: true
  }
];

export const H5P_PLAYER_BASE = import.meta.env.VITE_H5P_PLAYER_BASE || '/assets/h5p-player';
export const H5P_CONTENT_BASE = import.meta.env.VITE_H5P_CONTENT_BASE || '/h5p';