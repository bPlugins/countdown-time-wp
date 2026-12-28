import { __ } from '@wordpress/i18n';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Demos from '../../../../bpl-tools/Admin/Demos';
import OurPlugins from '../../../../bpl-tools/Admin/OurPlugins';
import Settings from '../../../../bpl-tools/Admin/Settings';

// Welcome, Pricing and Feature Comparison are the plugin's own: no crown and no "Pro only" tags in the free plugin
// (WordPress.org guideline 5). The plan data is bundled in utils/data.js, so these pages request nothing (guidelines 7 and 9).
import Welcome from './Welcome';
import Pricing from './Pricing';
import FeatureCompare from './FeatureCompare';
import Layout from './Layout';
import GoogleFontsSetting from './GoogleFontsSetting';
import { demoInfo, pricingInfo, productInfo, settingsInfo, welcomeInfo } from '../utils/data';

// Plain wording instead of the bpl-tools defaults, translated with the plugin
const featureCompareHero = { description: __('See what Countdown Timer Pro adds to the free plugin.', 'countdown-time') };
const featureCompareCta = { title: __('Want the Pro features?', 'countdown-time') };

const App = (props) => {
	const { adminUrl } = props;

	return <Router>
		<Routes>
			<Route path='/' element={<Layout {...props} />}>
				<Route index element={<Welcome {...props} {...welcomeInfo(adminUrl)} />} />

				<Route path='welcome' element={<Welcome {...props} {...welcomeInfo(adminUrl)} />} />

				<Route path='demos' element={<Demos demoInfo={demoInfo} {...props} />} />

				<Route path='pricing' element={<Pricing pricingInfo={pricingInfo} options={{}} {...props} product={productInfo} />} />

				<Route path='feature-comparison' element={<FeatureCompare plans={['free', 'pro']} {...props} product={productInfo} hero={featureCompareHero} ctaBanner={featureCompareCta} />} />

				<Route path='settings' element={<Settings {...props} {...settingsInfo}>
					<GoogleFontsSetting {...props} />
				</Settings>} />

				<Route path='our-plugins' element={<OurPlugins {...props} />} />

				<Route path='*' element={<Navigate to='/welcome' replace />} />
			</Route>
		</Routes>
	</Router>
}
export default App;