const path = require('path');
const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');

const plugins = defaultConfig.plugins.filter(p => {
	if (Object.values(p).length === 2 && Object.values(p)?.[1]['filename'] && Object.values(p)?.[1]['filename'] === '[name]-rtl.css') {
		return false;
	}
	return true;
});

module.exports = {
	...defaultConfig,
	entry: {
		...defaultConfig.entry(),
		'admin/dashboard': './src/admin/dashboard.js'
	},
	resolve: {
		...defaultConfig.resolve,
		alias: {
			...defaultConfig.resolve?.alias,
			// One copy, the version in this plugin's package-lock.json: bpl-tools imports Immer too and has its own node_modules
			immer: path.join(__dirname, 'node_modules', 'immer')
		}
	},
	plugins: [
		...plugins,
		new ESLintPlugin()
	],
	module: {
		...defaultConfig.module,
		rules: [
			...defaultConfig.module.rules,
			// The free plugin shows a rising arrow, not the bpl-tools crown, wherever a bpl-tools icon would be a crown
			{
				test: /bpl-tools[\\/](Admin[\\/])?utils[\\/]icons\.js$/,
				enforce: 'pre',
				use: [path.resolve(__dirname, 'src/build-tools/upgrade-icon-loader.js')]
			}
		]
	},
	optimization: {}
};