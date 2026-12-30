/**
 * Webpack pre-loader for bpl-tools' utils/icons.js and Admin/utils/icons.js.
 *
 * The free plugin marks Pro features with a rising-arrow icon instead of the bpl-tools `trendIcon`. This
 * rewrites the `export const trendIcon = <svg>…</svg>` declaration in those two files to the
 * upgradeIcon markup from src/utils/icons.js, keeping the export name, so every bpl-tools import
 * (inspector notices, template library, dashboard Welcome page) gets the new icon while bpl-tools
 * itself, and every other plugin built from it, keeps its own drawing.
 *
 * It throws when either declaration is missing, so a change in bpl-tools can't bring its icon back
 * unnoticed.
 */
const fs = require('fs');
const path = require('path');

const ICONS = path.resolve(__dirname, '../utils/icons.js');
const TREND = /export const trendIcon\s*=\s*<svg[\s\S]*?<\/svg>;?/;
const UPGRADE = /export const upgradeIcon\s*=\s*(<svg[\s\S]*?<\/svg>);/;

module.exports = function upgradeIconLoader(source) {
	this.addDependency(ICONS);

	const arrow = fs.readFileSync(ICONS, 'utf8').match(UPGRADE);
	if (!arrow) {
		throw new Error(`upgrade-icon-loader: no \`export const upgradeIcon = <svg>…</svg>;\` in ${ICONS}`);
	}

	if (!TREND.test(source)) {
		throw new Error(`upgrade-icon-loader: no \`export const trendIcon = <svg>…</svg>\` in ${this.resourcePath}; update the loader for the new bpl-tools icons file`);
	}

	return source.replace(TREND, () => `export const trendIcon = ${arrow[1]};`);
};
