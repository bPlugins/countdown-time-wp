/**
	* Pricing Component: the pricing page for plan data the plugin bundles. It requests nothing.
	*
	* @props product (required): the product's plan data, the same shape api.bplugins.com/wp-json/bpl/v1/products/{id} returns: {id, plans: [{id, name, title, description, pricing, features: [{title}]}]} (Object)
	* @props pricingInfo (required): {pluginId, planId, licenses, cycles?, button, featured, hero?, included?, trustBadges?, faqs?} plan config (Object). A `logo` is no longer used: the hosted checkout shows the product's own icon, and a logo on the site would tell Freemius the site's address. cycles: which billing cycle tabs to show, e.g. ['monthly', 'annual', 'lifetime'] (default all)
	* @props options (optional): extra Freemius checkout options added to the checkout URL, e.g. { coupon: 'SAVE20', hide_coupon: true } (Object). Callbacks can't be passed in a URL and are ignored.
	*
	* Each plan's button opens the Freemius hosted checkout in a new tab:
	* https://checkout.freemius.com/product/{pluginId}/plan/{planId}/?billing_cycle={cycle}&licenses={licenses}
	* See https://freemius.com/help/documentation/checkout/integration/freemius-checkout-buy-button/
	*/

import { useEffect, useState } from 'react';
import { __, _n, sprintf } from '@wordpress/i18n';

import Button from '../../../../../bpl-tools/Components/Button/Button';
import SafeHTML from '../../../../../bpl-tools/Components/SafeHTML/SafeHTML';
import { getCheckoutUrl } from '../../../../../bpl-tools/Admin/utils/checkout';
import '../../../../../bpl-tools/Admin/Pricing/style.scss';

import { checkCircleIcon, chevronDownIcon, moneyBackIcon, refreshIcon, chatIcon, lockIcon } from '../../../../../bpl-tools/Admin/utils/icons';

export const getFeatures = (plans, planId) => {
	const freeFeatures = plans.find(p => p.name === 'free')?.features?.map(f => f.title);
	const proFeatures = plans.find(p => p.name === 'pro')?.features?.filter(f => !freeFeatures.includes(f.title)).map(f => f.title);

	const features = {
		'free': freeFeatures,
		'pro': proFeatures
	};

	const planName = plans.find(p => parseInt(p.id) === parseInt(planId))?.name;
	const planFeatures = features[planName] || plans.find(p => parseInt(p.id) === parseInt(planId))?.features?.map(f => f.title);

	return planFeatures || [];
};

const getCycleMeta = () => ({
	monthly: { suffix: __('/mo', 'countdown-time') },
	annual: { suffix: __('/yr', 'countdown-time') },
	lifetime: { suffix: '' }
});

// Kept here too: plugins import getCheckoutUrl from Admin/Pricing
export { getCheckoutUrl };

const formatPrice = (amount) => {
	const num = typeof amount === 'string' ? parseFloat(amount) : amount;
	if (isNaN(num)) return '—';
	return Number.isInteger(num) ? String(num) : num.toFixed(2);
};

const Pricing = ({ pricingInfo, options, product = {} }) => {
	const {
		pluginId, planId, licenses, cycles: enabledCycles = ['monthly', 'annual', 'lifetime'], button, featured,
		hero: heroProp,
		included: includedProp,
		trustBadges: customTrustBadges,
		faqs: customFaqs,
	} = pricingInfo;

	const [cycles, setCycles] = useState([]);
	const [cycle, setCycle] = useState('');
	const [openFaq, setOpenFaq] = useState(0);

	useEffect(() => {
		if (!product?.id || !planId) return;
		const { plans } = product;
		const plan = plans?.find(p => parseInt(p.id) === parseInt(planId)) || plans?.[0] || {};
		const singlePrices = plan?.pricing?.[0];

		if (singlePrices && typeof singlePrices === 'object') {
			const all = [];
			if (singlePrices.monthly !== undefined) all.push({ name: 'monthly', label: __('Monthly', 'countdown-time') });
			if (singlePrices.annual !== undefined) all.push({ name: 'annual', label: __('Yearly', 'countdown-time'), isDefault: true });
			if (singlePrices.lifetime !== undefined) all.push({ name: 'lifetime', label: __('Lifetime', 'countdown-time') });

			const filtered = all.filter(cc => enabledCycles.includes(cc.name));
			const c = filtered.length ? filtered : all; // fall back to all if config filters everything out
			setCycles(c);
			setCycle(c.find(cc => cc.isDefault)?.name || c[0]?.name || '');
		} else {
			setCycles([]);
			setCycle('');
		}
	}, [product, planId]);

	if (!product?.id) return null;

	const { plans } = product;
	const plan = plans?.find(p => parseInt(p.id) === parseInt(planId)) || plans?.[0] || {};
	const pricing = plan?.pricing || [];
	const visiblePricing = licenses?.length > 0 ? pricing.filter(p => licenses.includes(p?.licenses ?? null)) : pricing;

	const samplePrice = visiblePricing[0];
	let annualSavingsPct = 0;
	if (samplePrice?.monthly && samplePrice?.annual) {
		const fullYear = parseFloat(samplePrice.monthly) * 12;
		const annual = parseFloat(samplePrice.annual);
		if (fullYear > 0) annualSavingsPct = Math.round(((fullYear - annual) / fullYear) * 100);
	}

	const sharedFeatures = getFeatures(plans, planId);
	const annualSavingsLabel = annualSavingsPct > 0 ? sprintf(
		/* translators: %d: Annual savings percentage. */
		__('Save %d%%', 'countdown-time'),
		annualSavingsPct
	) : '';

	const isLifetimeOnly = cycles.length === 1 && cycles[0]?.name === 'lifetime';

	const hero = {
		eyebrow: heroProp?.eyebrow ?? __('Pricing', 'countdown-time'),
		title: heroProp?.title ?? __('Pick the plan that fits your project', 'countdown-time'),
		description: heroProp?.description ?? __('Same powerful features on every plan — just choose how many sites you need. Upgrade or downgrade any time.', 'countdown-time'),
	};

	const included = {
		tag: includedProp?.tag ?? __('Same on every plan', 'countdown-time'),
		title: includedProp?.title ?? __('Everything you get, on every license', 'countdown-time'),
		description: includedProp?.description ?? __('Every feature is available on every license tier. The only difference is how many sites you can activate the plugin on.', 'countdown-time'),
	};

	const trustBadges = customTrustBadges || [
		{ title: __('14 days money back', 'countdown-time'), body: __('Risk-free purchase', 'countdown-time'), icon: moneyBackIcon },
		{ title: isLifetimeOnly ? __('Lifetime updates', 'countdown-time') : __('Plugins updates', 'countdown-time'), body: __('On every plan', 'countdown-time'), icon: refreshIcon },
		{ title: __('Priority support', 'countdown-time'), body: __('Get help when you need it', 'countdown-time'), icon: chatIcon },
		{ title: __('Secure checkout', 'countdown-time'), body: __('Powered by Freemius', 'countdown-time'), icon: lockIcon }
	];

	const faqs = customFaqs || [
		{
			q: __('Can I upgrade my plan later?', 'countdown-time'),
			a: __('Yes - you can upgrade any time from your account. We prorate the difference automatically.', 'countdown-time')
		},
		isLifetimeOnly ? {
			q: __('Will I receive updates if I purchase a lifetime license?', 'countdown-time'),
			a: __('Yes, a lifetime license holds lifetime updates and never expires, ensuring you always have access to the latest features and bug fixes without recurring fees.', 'countdown-time')
		} : {
			q: __('What happens after my license expires?', 'countdown-time'),
			a: __('The plugin keeps working forever. You only lose access to premium features, updates and premium support unless you renew.', 'countdown-time')
		},
		{
			q: __('Do you offer refunds?', 'countdown-time'),
			a: __('Absolutely. Every plan is backed by a 14 days no-questions-asked money-back guarantee.', 'countdown-time')
		}
	];

	return <div className='bPlDashboardPricing'>
		<header className='pricingHero'>
			<span className='pricingEyebrow'>{hero.eyebrow}</span>
			<h1>{hero.title}</h1>
			<p>{hero.description}</p>
		</header>

		{cycles.length > 1 && <div className='pricingCycleWrap'>
			<div className='pricingCycle' role='tablist'>
				{cycles.map(c => (
					<button
						key={c.name}
						type='button'
						role='tab'
						aria-selected={c.name === cycle}
						className={c.name === cycle ? 'isActive' : ''}
						onClick={() => setCycle(c.name)}
					>
						{c.label}
						{c.name === 'annual' && annualSavingsLabel && <span className='pricingSave'>{annualSavingsLabel}</span>}
					</button>
				))}
			</div>
		</div>}

		<div className='pricingPlans'>
			{visiblePricing.length ? visiblePricing.map((price, index) => {
				const licensesCount = price?.licenses;
				const isFeatured = featured?.selected === (licensesCount || 'null');
				const amount = price?.[cycle];
				const cycleInfo = getCycleMeta()[cycle] || { suffix: '' };
				const numericAmount = parseFloat(amount);
				const monthlyEquivalent = cycle === 'annual' && price?.annual ? (parseFloat(price.annual) / 12) : null;
				const perSite = licensesCount && !isNaN(numericAmount) ? (numericAmount / licensesCount) : null;

				const planLabel = !licensesCount
					? __('Unlimited Sites', 'countdown-time')
					: (licensesCount === 1 ? __('Single Site', 'countdown-time') : sprintf(
						/* translators: %d: Number of sites. */
						_n('%d Site', '%d Sites', licensesCount, 'countdown-time'),
						licensesCount
					));
				const planTagline = !licensesCount
					? __('For agencies & enterprise', 'countdown-time')
					: (licensesCount === 1 ? __('For solo creators', 'countdown-time') : __('For freelancers', 'countdown-time'));

				return <div key={index} className={`pricingPlan ${isFeatured ? 'isFeatured' : ''}`}>
					{isFeatured && <div className='pricingBadge'>{featured?.text || __('Most Popular', 'countdown-time')}</div>}

					<div className='pricingPlanHead'>
						<h3>{planLabel}</h3>
						<p>{planTagline}</p>
					</div>

					<div className='pricingPriceWrap'>
						<div className='pricingPrice'>
							<span className='pricingCurrency'>$</span>
							<span className='pricingAmount'>{formatPrice(amount)}</span>
							{cycleInfo.suffix && <span className='pricingSuffix'>{cycleInfo.suffix}</span>}
						</div>

						{perSite !== null && <p className='pricingEquiv'>{sprintf(
							/* translators: %s: Price per site. */
							__('≈ $%s per site', 'countdown-time'),
							formatPrice(perSite)
						)}</p>}
						{!licensesCount && <p className='pricingEquiv'>{__('Use on every site you build.', 'countdown-time')}</p>}
						{monthlyEquivalent !== null && cycle === 'annual' && <p className='pricingEquiv'>
							{sprintf(
								/* translators: %s: Monthly equivalent price. */
								__('Billed yearly · $%s/mo', 'countdown-time'),
								formatPrice(monthlyEquivalent)
							)}
						</p>}
						{cycle === 'lifetime' && <p className='pricingEquiv'>{__('One-time payment, pay once forever.', 'countdown-time')}</p>}
						{cycle === 'monthly' && <p className='pricingEquiv'>{__('Billed monthly, cancel anytime.', 'countdown-time')}</p>}
					</div>

					<Button
						className='pricingCta'
						href={getCheckoutUrl(product.id || pluginId, planId, {
							licenses: licensesCount,
							billing_cycle: cycle,
							...options
						})}
						target='_blank'
						rel='noopener noreferrer'
					>
						{button.label}
					</Button>
				</div>;
			}) : <p className='pricingEmpty'>{__('No plans available right now.', 'countdown-time')}</p>}
		</div>

		{sharedFeatures.length > 0 && <section className='pricingIncluded'>
			<header className='pricingIncludedHead'>
				<span className='pricingIncludedTag'>{included.tag}</span>
				<h2>{included.title}</h2>
				<p>{included.description}</p>
			</header>

			<ul className='pricingIncludedGrid'>
				{sharedFeatures.map((f, i) => (
					<li key={i}>
						<span className='pricingIncludedCheck'>{checkCircleIcon}</span>
						{/* Feature names come from api.bplugins.com: rendered as React elements, never as raw HTML */}
						<SafeHTML html={f} />
					</li>
				))}
			</ul>
		</section>}

		<section className='pricingTrust'>
			{trustBadges.map((b, i) => (
				<div key={i} className='pricingTrustItem'>
					<span className='pricingTrustIcon'>{b.icon}</span>
					<div>
						<strong>{b.title}</strong>
						<span>{b.body}</span>
					</div>
				</div>
			))}
		</section>

		<section className='pricingFaq'>
			<h2>{__('Frequently asked questions', 'countdown-time')}</h2>
			<div className='pricingFaqList'>
				{faqs.map((f, i) => (
					<div key={i} className={`pricingFaqItem ${openFaq === i ? 'isOpen' : ''}`}>
						<button
							type='button'
							className='pricingFaqQ'
							aria-expanded={openFaq === i}
							onClick={() => setOpenFaq(openFaq === i ? null : i)}
						>
							<span>{f.q}</span>
							{chevronDownIcon}
						</button>
						{openFaq === i && <div className='pricingFaqA'>{f.a}</div>}
					</div>
				))}
			</div>
		</section>
	</div>;
};
export default Pricing;