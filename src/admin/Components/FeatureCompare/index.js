import { useEffect, useState } from 'react';
import { __, _n, sprintf } from '@wordpress/i18n';
import { createInterpolateElement } from '@wordpress/element';

import Button from '../../../../../bpl-tools/Components/Button/Button';
import SafeHTML from '../../../../../bpl-tools/Components/SafeHTML/SafeHTML';
import { checkoutLinkProps } from '../../../../../bpl-tools/Admin/utils/checkout';
import './style.scss';

import { checkCircleIcon, closeIcon, searchIcon } from '../../../../../bpl-tools/Admin/utils/icons';

/**
 * Free vs Pro feature comparison table for plan data the plugin bundles (it requests nothing):
 * plan price cards, a searchable feature breakdown table, and a Pro CTA banner.
 *
 * @param {object}	props.product				- The product's plan data, the same shape api.bplugins.com/wp-json/bpl/v1/products/{id} returns: {id, plans: [{id, name, title, description, pricing, features: [{title}]}]}
 *
 * @param {string[]} props.plans				- Plan names to compare, e.g. ['free', 'pro']
 * @param {object}	props.freemius				- {product_id} — spread from dashboardInfo via props. Buy buttons open the Freemius hosted checkout in a new tab
 * @param {object}	[props.hero]				- Override hero: {eyebrow?, title?, description?}
 * @param {object}	[props.ctaBanner]			- Override CTA banner: {title?, description?, ctaLabel?}
 * @param {object}	[props.planDescriptions]	- Override plan taglines: {free?, pro?}
 */
const FeatureCompare = ({ plans: planNames = ['free', 'pro'], freemius, hero: heroProp, ctaBanner: ctaBannerProp, planDescriptions, product = {} }) => {
	const { product_id } = freemius || {};

	const [cycles, setCycles] = useState([]);
	const [cycle, setCycle] = useState('');
	const [query, setQuery] = useState('');

	useEffect(() => {
		if (!product?.id) return;
		const visiblePlans = product?.plans?.filter(p => planNames.includes(p.name)) || [];
		const proPlan = visiblePlans.find(p => p.name !== 'free') || visiblePlans[0] || {};
		const singlePrices = proPlan?.pricing?.[0];

		if (singlePrices && typeof singlePrices === 'object') {
			const c = [];
			if (singlePrices.monthly !== undefined) c.push({ name: 'monthly', label: __('Monthly', 'countdown-time'), short: __('/mo · billed monthly', 'countdown-time') });
			if (singlePrices.annual !== undefined) c.push({ name: 'annual', label: __('Yearly', 'countdown-time'), short: __('/yr · billed yearly', 'countdown-time'), isDefault: true });
			if (singlePrices.lifetime !== undefined) c.push({ name: 'lifetime', label: __('Lifetime', 'countdown-time'), short: __('one-time', 'countdown-time') });
			setCycles(c);
			setCycle(c.find(cc => cc.isDefault)?.name || c[0]?.name || '');
		} else {
			setCycles([]);
			setCycle('');
		}
	}, [product]);

	if (!product?.id) return null;

	const visiblePlans = product?.plans?.filter(p => planNames.includes(p.name)) || [];
	const proPlan = visiblePlans.find(p => p.name !== 'free');

	const baseFeatures = visiblePlans[visiblePlans.length - 1]?.features || [];
	const features = baseFeatures.map(bf => {
		const presentIn = visiblePlans
			.filter(p => p.features.some(f => f.title === bf.title))
			.map(p => p.id);
		return { ...bf, plans: presentIn };
	});
	visiblePlans.forEach(p => {
		p.features.forEach(f => {
			if (!features.some(x => x.title === f.title)) {
				features.push({ ...f, plans: [p.id] });
			}
		});
	});

	const freePlan = visiblePlans.find(p => p.name === 'free');
	features.sort((a, b) => {
		const aInFree = freePlan ? a.plans?.includes(freePlan.id) : false;
		const bInFree = freePlan ? b.plans?.includes(freePlan.id) : false;
		if (aInFree === bInFree) return 0;
		return aInFree ? -1 : 1;
	});

	let annualSavingsPct = 0;
	const samplePricing = proPlan?.pricing?.find(p => parseInt(p.licenses) === 1);
	if (samplePricing?.monthly && samplePricing?.annual) {
		const full = parseFloat(samplePricing.monthly) * 12;
		const annual = parseFloat(samplePricing.annual);
		if (full > 0) annualSavingsPct = Math.round(((full - annual) / full) * 100);
	}

	const proOnlyCount = features.filter(f => f.plans.length === 1 && proPlan && f.plans[0] === proPlan.id).length;

	const q = query.trim().toLowerCase();
	const filteredFeatures = q ? features.filter(f => f.title.replace(/<[^>]+>/g, '').toLowerCase().includes(q)) : features;

	const hero = {
		eyebrow: heroProp?.eyebrow ?? __('Compare', 'countdown-time'),
		title: heroProp?.title ?? __('Free vs Pro at a glance', 'countdown-time'),
	};

	const ctaBanner = {
		title: ctaBannerProp?.title ?? __('Want the Pro features?', 'countdown-time'),
		description: ctaBannerProp?.description ?? __('Upgrade to Pro and get every feature, future updates, and priority support — backed by a 14 days money-back guarantee.', 'countdown-time'),
		ctaLabel: ctaBannerProp?.ctaLabel ?? __('Get Pro now →', 'countdown-time'),
	};

	const currentCycle = cycles.find(c => c.name === cycle);

	return <div className='bPlDashboardFeatureCompare'>
		<header className='fcHero'>
			<span className='fcEyebrow'>{hero.eyebrow}</span>
			<h1>{hero.title}</h1>
			<p>
				{heroProp?.description
					? heroProp.description
					: <>{__('See what Pro adds to the free plugin.', 'countdown-time')}{' '}{createInterpolateElement(
						sprintf(
							/* translators: %d: Number of Pro-only features. */
							_n('<strong>%d</strong> feature is exclusive to Pro.', '<strong>%d</strong> features are exclusive to Pro.', proOnlyCount, 'countdown-time'),
							proOnlyCount
						),
						{ strong: <strong /> }
					)}</>
				}
			</p>
		</header>

		{cycles.length > 1 && <div className='fcCycleWrap'>
			<div className='fcCycle' role='tablist'>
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
						{c.name === 'annual' && annualSavingsPct > 0 && <span className='fcSave'>{sprintf(
							/* translators: %d: Annual savings percentage. */
							__('Save %d%%', 'countdown-time'),
							annualSavingsPct
						)}</span>}
					</button>
				))}
			</div>
		</div>}

		<div className='fcPlans'>
			{visiblePlans.map(plan => {
				const isFree = plan.name === 'free';
				const price = Array.isArray(plan.pricing) ? plan.pricing.find(p => parseInt(p.licenses) === 1)?.[cycle] : '0';
				const cycleText = currentCycle?.short || '';
				const freeDesc = planDescriptions?.free ?? __('Free forever — all the essentials to get started.', 'countdown-time');
				const proDesc = planDescriptions?.pro ?? __('Everything in Free, plus advanced features and priority support.', 'countdown-time');

				return <div key={plan.id} className={`fcPlan fcPlan${plan.name.charAt(0).toUpperCase() + plan.name.slice(1)}`}>
					<div className='fcPlanHead'>
						<div className='fcPlanTag'>{plan.title}</div>
						<h3>{plan.title}</h3>
						<p>{isFree ? freeDesc : proDesc}</p>
					</div>

					<div className='fcPlanPrice'>
						<span className='fcCurr'>$</span>
						<span className='fcAmt'>{isFree ? '0' : (price || '—')}</span>
						<span className='fcCyc'>
							{isFree
								? __('forever', 'countdown-time')
								: cycleText
							}
						</span>
					</div>

					{isFree
						? <div className='fcPlanCtaHave' aria-disabled='true'>
							{checkCircleIcon}
							{__('You Already Have It', 'countdown-time')}
						</div>
						: <Button
							className='fcPlanCta'
							{...checkoutLinkProps(product_id, plan.id, { licenses: 1, billing_cycle: cycle })}
						>
							{__('Get Pro →', 'countdown-time')}
						</Button>
					}
				</div>;
			})}
		</div>

		<div className='fcTableWrap'>
			<div className='fcTableHead'>
				<h2>{__('Feature breakdown', 'countdown-time')}</h2>

				<div className='fcSearchBox'>
					{searchIcon}
					<input
						type='text'
						placeholder={__('Filter features…', 'countdown-time')}
						value={query}
						onChange={e => setQuery(e.target.value)}
					/>
					{query && <button type='button' onClick={() => setQuery('')} aria-label={__('Clear filter', 'countdown-time')}>×</button>}
				</div>
			</div>

			<div className='fcTableScroll'>
				<table className='fcTable'>
					<thead>
						<tr>
							<th>{__('Feature', 'countdown-time')}</th>
							{visiblePlans.map(p => (
								<th key={p.id} className={p.name === 'free' ? 'isFreeCol' : 'isProCol'}>
									{p.name === 'free' ? __('Free', 'countdown-time') : __('Pro', 'countdown-time')}
								</th>
							))}
						</tr>
					</thead>
					<tbody>
						{filteredFeatures.length === 0
							? <tr>
								<td colSpan={visiblePlans.length + 1} className='fcEmpty'>
									{__('No features match your search.', 'countdown-time')}
								</td>
							</tr>
							: filteredFeatures.map((feature, i) => {
								return <tr key={i}>
									<td>
										{/* Feature names come from api.bplugins.com: rendered as React elements, never as raw HTML */}
										<SafeHTML html={feature.title} />
									</td>
									{visiblePlans.map(plan => {
										const has = feature.plans?.includes(plan.id);
										return <td key={plan.id} className={plan.name === 'free' ? 'isFreeCol' : 'isProCol'}>
											<span className={`fcCell ${has ? 'isCheck' : 'isCross'}`} aria-label={has ? __('Included', 'countdown-time') : __('Not included', 'countdown-time')}>
												{has ? checkCircleIcon : closeIcon}
											</span>
										</td>;
									})}
								</tr>;
							})
						}
					</tbody>
				</table>
			</div>
		</div>

		{proPlan && <section className='fcCtaBanner'>
			<div>
				<h2>{ctaBanner.title}</h2>
				<p>{ctaBanner.description}</p>
			</div>

			<Button
				className='fcPlanCta'
				{...checkoutLinkProps(product_id, proPlan.id, { licenses: 1, billing_cycle: cycle })}
			>
				{ctaBanner.ctaLabel}
			</Button>
		</section>}
	</div>;
};
export default FeatureCompare;
