import { __ } from '@wordpress/i18n';

import { gutenbergTabIcon } from './icons';

// Bundled with the plugin, so the dashboard loads no image from another server
import logo from '../images/icon.png';
import thumbnail from '../images/thumbnail.png';

const slug = 'countdown-time';

export const dashboardInfo = (info) => {
	const { version, startUrl, adminUrl = '', currentUser = null, deleteDataOnUninstall = false, uninstallNonce = '', googleFonts = false, googleFontsNonce = '' } = info;

	return {
		name: 'Countdown Timer',
		displayName: `Countdown Timer - ${__('Build urgency for events and launches', 'countdown-time')}`,
		description: __('Professionally showcase your countdown timer. This plugin adds a new block in the Block Editor by which you can create a professional-looking countdown timer block!', 'countdown-time'),
		slug,
		version,
		adminUrl,
		currentUser,
		// Settings page: the saved values and the nonces of their AJAX saves
		deleteDataOnUninstall,
		uninstallNonce,
		googleFonts,
		googleFontsNonce,
		displayOurPlugins: true,
		media: {
			logo,
			thumbnail,
			video: '',
			isYoutube: true
		},
		pages: {
			org: `https://wordpress.org/plugins/${slug}/`,
			// landing: `https://bplugins.com/products/${slug}/`,
			docs: `https://ctb.bplugins.com/docs/`,
			pricing: `https://bplugins.com/products/${slug}/pricing/`,
		},
		freemius: {
			product_id: 14562,
			plan_id: 24324,
			public_key: 'pk_7f62446a2a53154c56c36346db2fa'
		},
		startButton: {
			label: __('Start Now', 'countdown-time'),
			url: startUrl
		}
	}
}

export const welcomeInfo = (adminUrl) => ({
	keywords: [__('Countdown', 'countdown-time'), __('Timer', 'countdown-time'), __('Responsive', 'countdown-time'), __('Layout', 'countdown-time')],
	keywordsLabel: __('Features', 'countdown-time'),
	gettingStarted: {
		tabs: [
			{
				key: 'gutenberg',
				label: 'Gutenberg',
				icon: gutenbergTabIcon,
				steps: [
					{
						num: 1,
						title: __('Add the Countdown Timer Block', 'countdown-time'),
						body: __('Open the block editor on any page or post. Click the <strong>+</strong> icon in the top-left corner or type <strong>/Countdown</strong> to find and insert the Countdown Timer block.', 'countdown-time'),
						link: { url: `${adminUrl}post-new.php?post_type=page`, label: __('Open Editor', 'countdown-time') }
					},
					{
						num: 2,
						title: __('Configure Date & Time', 'countdown-time'),
						body: __('Select the block to open settings in the sidebar. Set the target <strong>date and time</strong> for your event. Customize layout template, separator style, and colors.', 'countdown-time')
					},
					{
						num: 3,
						title: __('Style Elements & Publish', 'countdown-time'),
						body: __('Use style settings to customize typography sizes, weights, and colors for digits and labels. Publish when ready.', 'countdown-time')
					}
				]
			}
		]
	},
	changelogs: [
		{
			version: '1.4.1 - 30 Dec 2026',
			type: 'security',
			list: [
				'<strong>Security:</strong> A block\'s ID can no longer add CSS to the rest of the page, and block settings stay text when the page reads them.',
				'<strong>Fix:</strong> The "confirm your email" notice of the usage-tracking opt-in can be closed.',
				'<strong>Fix:</strong> One countdown with broken settings no longer stops the others on the page.',
				'<strong>Improvement:</strong> A rising-arrow icon replaces the crown on the notes about Countdown Timer Pro, and Feature Comparison rows carry no Pro tags.',
				'<strong>Improvement:</strong> The Pricing and Feature Comparison pages are part of the plugin, with their plan data bundled.',
				'<strong>Improvement:</strong> Freemius Lite SDK 2.3.5: deleting the plugin also removes the opt-in data it stored.',
				'<strong>Improvement:</strong> The countdown\'s CSS classes carry the plugin\'s ctb prefix. The old names stay, so custom CSS written for them keeps working.',
				'<strong>Improvement:</strong> The plugin checks for Countdown Timer Pro once all plugins have loaded.',
				'<strong>Improvement:</strong> The translation template lists only strings the plugin shows.',
				'<strong>Improvement:</strong> Immer 11.2.26, and package-lock.json pins every build tool, so the build can be reproduced.',
				'<strong>Improvement:</strong> The readme names bpl-tools 3.2.1 and each bundled library\'s version, and says who sees the documentation links.',
				'<strong>Improvement:</strong> The readme names api.freemius.com, used when another plugin\'s full Freemius SDK takes over usage tracking, and the Pro lists no longer sell custom classes, animation, or options WordPress gives every block; Pro demos are marked.'
			]
		},
		{
			version: '1.4.0 - 19 Dec 2026',
			type: 'security',
			list: [
				'<strong>Privacy:</strong> Nothing loads from other servers until you allow it. Google Fonts are off by default, and the dashboard and Pricing pages use bundled data.',
				'<strong>New:</strong> Settings page with <strong>Load Google Fonts</strong> and <strong>Delete data on uninstall</strong>, both off by default.',
				'<strong>Security:</strong> Block style values are checked and the Plugins-screen links are escaped.',
				'<strong>Fix:</strong> The countdown ends at the same moment for every visitor, using the site\'s timezone.',
				'<strong>Fix:</strong> The countdown starts even when a speed plugin loads scripts late.',
				'<strong>Fix:</strong> Separator Size resets to its default, 52.',
				'<strong>Improvement:</strong> All settings live in one option, and existing settings move over automatically.',
				'<strong>Improvement:</strong> The free plugin pauses itself while Countdown Timer Pro is active.',
				'<strong>Improvement:</strong> Uninstalling deletes data only when Delete data on uninstall is on, and never removes Pro\'s timers.',
				'<strong>Improvement:</strong> Removed the Pro teasers and the Black Friday sale page, banner and link.',
				'<strong>Improvement:</strong> Versioned scripts and styles, translation template only, and an updated readme.'
			]
		},
		{
			version: '1.3.5 - 02 Dec 2026',
			type: 'update',
			list: [
				'<strong>Improvement:</strong> Admin dashboard and plugin page links updated.',
				'<strong>Improvement:</strong> Fix minor issues.'
			]
		},
		{
			version: '1.3.4 - 17 Nov 2026',
			type: 'new',
			list: [
				'<strong>Improvement:</strong> Fix minor issues.'
			]
		},
		{
			version: '1.3.3 - 09 Jun 2026',
			type: 'update',
			list: [
				'Update: SDK',
				'Update: Performance Improvement'
			]
		},
		{
			version: '1.3.2 - 04 Mar 2026',
			type: 'update',
			list: [
				'Update: Admin Dashboard - Improved UI with better navigation and clearer feature organization.'
			]
		},
		{
			version: '1.3.1 - 29 Nov 2025',
			type: 'update',
			list: [
				'Performance Improvement'
			]
		},
		{
			version: '1.3.0 - 20 Sep 2025',
			type: 'new',
			list: [
				'Add Admin Dashboard',
				'Update SDK',
				'Reduce Code for Performance'
			]
		},
		{
			version: '1.2.8 - 5 May 2025',
			type: 'fix',
			list: [
				'Fix textdomain issue.'
			]
		},
		{
			version: '1.2.7 - 17 Feb 2025',
			type: 'fix',
			list: [
				'Improve security'
			]
		}
	],
	changelogsLimit: 5,
	changelogsReadMoreLabel: __('View More Changelogs', 'countdown-time')
})

export const demoInfo = {
	allInOneLabel: __('See All Demos', 'countdown-time'),
	// allInOneLink: '',
	demos: [
		{
			title: __('Layout', 'countdown-time'),
			children: [
				{
					title: __('Default', 'countdown-time'),
					type: 'iframe',
					url: 'https://ctb.bplugins.com/demo/default/'
				},
				{
					title: __('Layout 1', 'countdown-time'),
					type: 'iframe',
					url: 'https://ctb.bplugins.com/demo/layout-1/'
				},
				{
					title: __('Layout 2', 'countdown-time'),
					type: 'iframe',
					url: 'https://ctb.bplugins.com/demo/layout-2/'
				},
				{
					title: __('Layout 3', 'countdown-time'),
					type: 'iframe',
					url: 'https://ctb.bplugins.com/demo/layout-3/'
				}
			]
		},

		{
			title: __('Design', 'countdown-time'),
			children: [
				{
					title: __('Design 1 (Pro)', 'countdown-time'),
					type: 'iframe',
					url: 'https://ctb.bplugins.com/demo/design-1/'
				},
				{
					title: __('Design 2', 'countdown-time'),
					type: 'iframe',
					url: 'https://ctb.bplugins.com/demo/design-2/'
				},
				{
					title: __('Design 3', 'countdown-time'),
					type: 'iframe',
					url: 'https://ctb.bplugins.com/demo/design-3/'
				},
				{
					title: __('Design 4', 'countdown-time'),
					type: 'iframe',
					url: 'https://ctb.bplugins.com/demo/design-4/'
				},
				{
					title: __('Design 5', 'countdown-time'),
					type: 'iframe',
					url: 'https://ctb.bplugins.com/demo/design-5/'
				}
			]
		},
		{
			title: __('Call to Action (CTA)', 'countdown-time'),
			children: [
				{
					title: __('Call to Action 1 (Pro)', 'countdown-time'),
					type: 'iframe',
					url: 'https://ctb.bplugins.com/demo/call-to-action-1/'
				},
				{
					title: __('Call to Action 2 (Pro)', 'countdown-time'),
					type: 'iframe',
					url: 'https://ctb.bplugins.com/demo/call-to-action-2/'
				},
				{
					title: __('Call to Action 3 (Pro)', 'countdown-time'),
					type: 'iframe',
					url: 'https://ctb.bplugins.com/demo/call-to-action-3/'
				},
				{
					title: __('Call to Action 4 (Pro)', 'countdown-time'),
					type: 'iframe',
					url: 'https://ctb.bplugins.com/demo/call-to-action-4/'
				},
				{
					title: __('Call to Action 5 (Pro)', 'countdown-time'),
					type: 'iframe',
					url: 'https://ctb.bplugins.com/demo/call-to-action-5/'
				}
			]
		}
	]
}

export const pricingInfo = {
	logo, // Optional
	pluginId: 14562,
	planId: 24324,
	licenses: [
		1,
		3,
		null
	],
	button: {
		label: __('Buy Now ➜', 'countdown-time')
	},
	featured: {
		selected: 3, // choose from licenses item
		text: __('Best Value', 'countdown-time')
	}
}

// The plans and prices, bundled so the Pricing and Feature Comparison pages request nothing (WordPress.org guidelines 7 and 9).
// Same shape as the bPlugins products API returns for product 14562; the feature lists follow readme.txt (Features / Pro Features).
export const productInfo = {
	id: 14562,
	plans: [
		{
			id: 24323,
			name: 'free',
			title: 'Free',
			description: null,
			features: [
				{ title: __('Choose from 4 distinct templates for different presentations', 'countdown-time') },
				{ title: __('Responsive for the mobile devices', 'countdown-time') },
				{ title: __('Toggle the visibility of labels, days, hours, minutes, and seconds', 'countdown-time') },
				{ title: __('Configure width, background, padding, and shadow for the countdown wrapper', 'countdown-time') },
				{ title: __('Define background, width, height, border, and shadow settings for the countdown boxes', 'countdown-time') },
				{ title: __('Adjust typography and color for the digit and label elements', 'countdown-time') },
				{ title: __('Display separators and configure type, size, and color settings', 'countdown-time') },
				{ title: __('Predefined patterns for expanding the variety of styles', 'countdown-time') }
			]
		},
		{
			id: 24324,
			name: 'pro',
			title: 'Pro',
			description: null,
			pricing: [
				{ licenses: 1, lifetime: 29.99 },
				{ licenses: 3, lifetime: 79.99 },
				{ licenses: null, lifetime: 199.99 }
			],
			features: [
				{ title: __('Choose from 4 distinct templates for different presentations', 'countdown-time') },
				{ title: __('Responsive for the mobile devices', 'countdown-time') },
				{ title: __('Hide on tablet or mobile from the block settings, also on WordPress 6.5 to 6.9', 'countdown-time') },
				{ title: __('Toggle the visibility of labels, days, hours, minutes, and seconds', 'countdown-time') },
				{ title: __('Configure width, background, padding, and shadow for the countdown wrapper', 'countdown-time') },
				{ title: __('Define background, width, height, border, and shadow settings for the countdown boxes', 'countdown-time') },
				{ title: __('Apply different background, digit and label colors to each box', 'countdown-time') },
				{ title: __('Adjust typography and color for the digit and label elements', 'countdown-time') },
				{ title: __('Display separators and configure type, size, and color settings', 'countdown-time') },
				{ title: __('Predefined patterns for expanding the variety of styles', 'countdown-time') },
				{ title: __('Additional patterns for expanding the variety of countdown styles', 'countdown-time') },
				{ title: __('Show content after the countdown timer has elapsed', 'countdown-time') },
				{ title: __('Conceal the box when the countdown timer reaches 0', 'countdown-time') },
				{ title: __('Display text before the countdown timer', 'countdown-time') },
				{ title: __('Typography and color for the prefix text', 'countdown-time') },
				{ title: __('Show a button after the countdown timer', 'countdown-time') },
				{ title: __('Typography, text and background colors, and padding for the suffix button', 'countdown-time') },
				{ title: __('Show the prefix and suffix content in a row or a column', 'countdown-time') },
				{ title: __('A button to dismiss/hide the countdown timer', 'countdown-time') },
				{ title: __('Shortcode for flexible use across various locations', 'countdown-time') }
			]
		}
	]
};

export const settingsInfo = {
	ajaxAction: 'ctbSaveUninstallOption',
	cleanupItems: [
		__('Plugin settings, including Load Google Fonts', 'countdown-time')
	]
}
