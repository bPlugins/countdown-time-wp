export const prefix = 'ctbCountdownTime';
export const pluginSlug = 'countdown-time';

export const pricingUrl = typeof ctbpricingurl !== 'undefined' ? ctbpricingurl : 'https://bplugins.com/products/countdown-time/pricing/';

// A font picked in the Digit or Label Typography loads from Google Fonts only after an administrator turned that on. plugin.php prints var ctbgooglefonts (true/false)
// before the editor and view scripts, and var ctbgooglefontsurl (where that setting is, for administrators while it is off) before the editor script. Off when they are missing.
// Passed to bpl-tools' setGoogleFonts() in index.js (editor) and view.js (frontend)
export const getGoogleFonts = () => ({
	enabled: 'undefined' !== typeof ctbgooglefonts && true === ctbgooglefonts, // eslint-disable-line no-undef
	settingsUrl: 'undefined' !== typeof ctbgooglefontsurl && 'string' === typeof ctbgooglefontsurl ? ctbgooglefontsurl : '' // eslint-disable-line no-undef
});
