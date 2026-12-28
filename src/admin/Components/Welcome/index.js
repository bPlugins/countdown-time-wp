import { __ } from '@wordpress/i18n';

// The parts of the bpl-tools 3.2.0 Welcome page, put together here, so the "Upgrade to Pro" link shows a rising arrow
// instead of the bpl-tools crown (WordPress.org: no Pro badges in a free plugin)
import OverviewBase from '../../../../../bpl-tools/Admin/Welcome/Overview/Base';
import GettingStarted from '../../../../../bpl-tools/Admin/Welcome/GettingStarted';
import Changelog from '../../../../../bpl-tools/Admin/Welcome/Changelog';
import Info from '../../../../../bpl-tools/Admin/Welcome/Info';
import { arrowRightIcon } from '../../../../../bpl-tools/Admin/utils/icons';
import '../../../../../bpl-tools/Admin/Welcome/style.scss';

import { upgradeIcon } from '../../utils/icons';
import './style.scss';

const Welcome = (props) => {
	const { gettingStarted, pages, changelogsLimit, changelogsReadMoreLabel } = props;
	const hasTabs = gettingStarted?.tabs?.length > 0;

	return <div className='bPlDashboardWelcome'>
		<div className={`heroRow ${hasTabs ? '' : 'singleCol'}`}>
			<OverviewBase
				{...props}
				planBadge={<span className='planBadge isFree'>{__('Free Plan', 'countdown-time')}</span>}
				upgradeLink={<a className='ghostBtn ctbUpgradeLink' href='#pricing'>
					{upgradeIcon}
					{__('Upgrade to Pro', 'countdown-time')}
					{arrowRightIcon}
				</a>}
			/>

			{hasTabs && <GettingStarted {...gettingStarted} pages={pages} />}
		</div>

		<div className='contentRow'>
			<Changelog {...props} limit={changelogsLimit} loadMoreLabel={changelogsReadMoreLabel} />

			<Info {...props} />
		</div>
	</div>;
};
export default Welcome;
