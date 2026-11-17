import { __ } from '@wordpress/i18n';

import { gutenbergTabIcon } from './icons';

const slug = 'countdown-time';

export const bfcmBannerInfo = {
	pluginName: 'Countdown Timer',
	slug,
	brandName: 'COUNTDOWN TIMER',
	logo: `https://ps.w.org/${slug}/assets/icon-256x256.png`,
	badgeText: __('Save 45%', 'countdown-time'),
	heading: __('Black Friday Sale: Upgrade to Countdown Timer Pro', 'countdown-time'),
	description: __('Get 45% off on Countdown Timer Pro this Black Friday!<br />Unlock expired content display, hide-at-zero, prefix & suffix buttons, and shortcodes.', 'countdown-time'),
	features: [
		__('Expired Content Display', 'countdown-time'),
		__('Hide at Zero', 'countdown-time'),
		__('Prefix Text & Suffix Button', 'countdown-time'),
		__('Shortcode Integration', 'countdown-time')
	],
	ctaText: __('Unlock PRO Features →', 'countdown-time'),
	ctaUrl: `https://bplugins.com/products/${slug}/pricing/?utm_source=admin&utm_medium=dashboard&utm_campaign=bfcm2026`,
	endDate: '2026-12-05T23:59:59',
	colors: {
		brandBg: 'linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%)',
		brandBorder: '#ddd6fe',
		brandColor: '#5b21b6',
		badgeBg: '#f3e8ff',
		badgeColor: '#6d28d9',
		buttonBg: '#7c3aed',
		buttonColor: '#ffffff'
	}
};

export const dashboardInfo = (info) => {
	const { version, isPremium, isBFCMDismissed = false, dismissNonce = '', hasPro, licenseActiveNonce, startUrl, adminUrl = '', currentUser = null } = info;

	const proSuffix = isPremium ? ' Pro' : '';

	return {
		name: `Countdown Timer${proSuffix}`,
		displayName: `Countdown Timer${proSuffix} - ${__('Animated Countdown for Events or Launches', 'countdown-time')}`,
		description: __('Professionally showcase your countdown timer. This plugin adds a new block in the Block Editor by which you can create a professional-looking countdown timer block!', 'countdown-time'),
		slug,
		version,
		isPremium,
		isBFCMDismissed,
		dismissNonce,
		bfcmBanner: bfcmBannerInfo,
		hasPro,
		adminUrl,
		currentUser,
		displayOurPlugins: true,
		media: {
			logo: `https://ps.w.org/${slug}/assets/icon-128x128.png`,
			banner: `https://ps.w.org/${slug}/assets/banner-772x250.png`,
			thumbnail: `https://bplugins.com/wp-content/themes/b-technologies/assets/images/products/${slug}.png`,
			// proThumbnail: `https://bplugins.com/wp-content/themes/b-technologies/assets/images/products/${slug}-pro.png`,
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
		licenseActiveNonce,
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
		__('Advanced typography and color styling options', 'countdown-time'),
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
	logo: `https://ps.w.org/${slug}/assets/icon-128x128.png`, // Optional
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