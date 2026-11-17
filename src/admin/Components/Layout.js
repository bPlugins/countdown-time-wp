import { __ } from '@wordpress/i18n';
import { Outlet, Link, useLocation } from 'react-router-dom';

import Header from '../../../../bpl-tools/Admin/Header';
import BFCMBanner from '../../../../bpl-tools/Admin/BFCMBanner';

const navigation = [
	{ name: __('Welcome', 'countdown-time'), href: '/welcome' },
	{ name: __('Demos', 'countdown-time'), href: '/demos' },
	{ name: __('Pricing', 'countdown-time'), href: '/pricing' },
	{ name: __('Feature Comparison', 'countdown-time'), href: '/feature-comparison' },
	{ name: __('License Activation', 'countdown-time'), href: '/activation' }
];

const Layout = (props) => {
	const { isPremium, hasPro, bfcmBanner, isBFCMDismissed, dismissNonce } = props;

	const location = useLocation();

	const handleDismiss = () => {
		if (dismissNonce && window.ajaxurl) {
			const data = new FormData();
			data.append('action', 'ctb_dismiss_bfcm_banner');
			data.append('nonce', dismissNonce);
			fetch(window.ajaxurl, {
				method: 'POST',
				body: data,
			}).catch(() => {
				// ignore network error
			});
		}
	};

	return <div className='bPlDashboard'>
		{bfcmBanner && (
			<BFCMBanner
				{...bfcmBanner}
				isPremium={isPremium}
				isDismissed={isBFCMDismissed}
				onDismiss={handleDismiss}
			/>
		)}

		<Header {...props}>
			<nav className='bPlDashboardNav'>
				{navigation
					?.filter(item => item.href !== '/activation' || hasPro) // Hide activation link for non-pro users
					?.filter(item => !isPremium || !['/purchase', '/pricing', '/feature-comparison'].includes(item.href)) // Hide link for premium users
					?.map((item, index) => <Link
						key={index}
						to={item.href}
						className={`navLink ${location.pathname === item.href ? 'active' : ''}`}
					>
						{item.name}
					</Link>)}
			</nav>
		</Header>

		<main className='bPlDashboardMain'>
			<Outlet />
		</main>
	</div>
}
export default Layout;