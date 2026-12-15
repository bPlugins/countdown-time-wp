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
		displayName: `Countdown Timer - ${__('Animated Countdown for Events or Launches', 'countdown-time')}`,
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
	keywords: [__('Countdown', 'countdown-time'), __('Timer', 'countdown-time'), __('Animation', 'countdown-time'), __('Layout', 'countdown-time')],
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
			version: '1.4.1 - 15 Dec 2026',
			type: 'update',
			list: [
				'<strong>Fix:</strong> Only the translation template ships. The empty English translation files are gone, so translations come from translate.wordpress.org.',
				'<strong>Fix:</strong> While Countdown Timer Pro is active, the free plugin only pauses: it no longer registers itself with Pro\'s Freemius SDK, and the notice on the Plugins screen can be dismissed.',
				'<strong>Improvement:</strong> The dashboard\'s scripts load only on the plugin\'s own page.',
				'<strong>Improvement:</strong> The settings option of earlier versions is kept for one more release, so an older Countdown Timer Pro still finds your uninstall choice.',
				'<strong>Improvement:</strong> Readme: the block\'s category name, Pro\'s custom ID, class and CSS, and a secure licence link.'
			]
		},
		{
			version: '1.4.0 - 14 Dec 2026',
			type: 'security',
			list: [
				'<strong>Privacy:</strong> Nothing is loaded from other servers until you allow it. Google Fonts are off by default, the dashboard\'s logo and images are bundled, and the Pricing and Feature Comparison pages use plan data bundled with the plugin.',
				'<strong>New:</strong> Settings page with <strong>Load Google Fonts</strong> and <strong>Delete data on uninstall</strong>, both off by default. Turning on Delete data on uninstall asks you to type DELETE.',
				'<strong>Security:</strong> The block\'s style values are checked before they reach the page\'s CSS, and the links on the Plugins screen are escaped.',
				'<strong>Improvement:</strong> All settings are kept in one place, and your existing settings move over automatically.',
				'<strong>Improvement:</strong> While Countdown Timer Pro is active, the free plugin pauses itself and says so on the Plugins screen, so the block never loads twice.',
				'<strong>Improvement:</strong> Uninstalling keeps your settings unless Delete data on uninstall is on, and never removes Countdown Timer Pro\'s saved timers.',
				'<strong>Improvement:</strong> Pro teaser panels and badges are no longer part of the free plugin, and the Black Friday sale page, banner and Plugins-screen link are removed.',
				'<strong>Improvement:</strong> Scripts and styles carry the plugin\'s version, so browsers cache them until you update, and the bundled patterns no longer list unused Google Fonts addresses.',
				'<strong>Improvement:</strong> The readme lists every external service the plugin can contact and how to build the plugin from its source.'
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
	changelogsReadMoreLabel: __('View More Changelogs', 'countdown-time'),
	proFeatures: [
		__('Show content when the timer expires', 'countdown-time'),
		__('Toggle visibility on mobile and tablet', 'countdown-time'),
		__('Add prefix text and suffix buttons', 'countdown-time'),
		__('Typography and colors for the prefix text and suffix button', 'countdown-time'),
		__('Control layout direction and single styles', 'countdown-time')
	]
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
					title: __('Design 1', 'countdown-time'),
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
					title: __('Call to Action 1', 'countdown-time'),
					type: 'iframe',
					url: 'https://ctb.bplugins.com/demo/call-to-action-1/'
				},
				{
					title: __('Call to Action 2', 'countdown-time'),
					type: 'iframe',
					url: 'https://ctb.bplugins.com/demo/call-to-action-2/'
				},
				{
					title: __('Call to Action 3', 'countdown-time'),
					type: 'iframe',
					url: 'https://ctb.bplugins.com/demo/call-to-action-3/'
				},
				{
					title: __('Call to Action 4', 'countdown-time'),
					type: 'iframe',
					url: 'https://ctb.bplugins.com/demo/call-to-action-4/'
				},
				{
					title: __('Call to Action 5', 'countdown-time'),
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
				{ title: __('Toggle the countdown timer visibility on tablet and mobile devices', 'countdown-time') },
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
