/**
 * App Image Assets
 * Centralized location for all image requirements (local and remote).
 */
export const IMAGES = {
  // Local Assets
  LOGO: require('../../assets/icon.png'),
  SPLASH: require('../../assets/splash-icon.png'),
  FAVICON: require('../../assets/favicon.png'),

  // Remote / Placeholders
  PLACEHOLDERS: {
    AVATAR: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
    COVER: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=800&q=80',
  },
};

/**
 * Image Helper for require() typing if needed
 */
export type AppImage = string | number;
