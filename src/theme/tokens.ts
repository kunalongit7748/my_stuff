/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ThemeConfig } from '../types/theme';

export const defaultThemeConfig: ThemeConfig = {
  palette: {
    charcoal: '#15110F',
    nearBlack: '#15110F',
    ivory: '#FBF8F3',
    cream: '#F4ECE1',
    warmBeige: '#E5DACE',
    champagne: '#C9A85D',
    champagneLight: '#DFCA9E',
    rose: '#E91E63',
    mutedText: '#8C827A',
  },
  typography: {
    displaySerif: '"Cormorant Garamond", Georgia, serif',
    bodySans: '"Plus Jakarta Sans", system-ui, sans-serif',
  },
  radii: {
    none: '0px',
    sm: '2px',
    md: '6px',
    lg: '12px',
    full: '9999px',
  },
  heroMode: 'image',
  sectionVisibility: {
    trustBar: true,
    services: true,
    offers: true,
    gallery: true,
    beforeAfter: true,
    story: true,
    team: true,
    reviews: true,
    academy: false, // Optional section: easily enabled when client operates an academy
    location: true,
    floatingWhatsApp: true,
  },
};
