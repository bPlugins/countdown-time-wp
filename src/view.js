import { createRoot } from 'react-dom/client';

import { sanitizeHTML } from '../../bpl-tools/utils/common';
import { setGoogleFonts } from '../../bpl-tools/utils/googleFonts';

import './style.scss';
import Style from './Components/Common/Style';
import Countdown from './Components/Common/Countdown';
import { closeIcon } from './utils/icons';
import { getGoogleFonts } from './utils/data';

// The Typography fonts' Google Fonts link only after an administrator turned Google Fonts on (var ctbgooglefonts)
setGoogleFonts(getGoogleFonts());

// Script optimisers (delay JS, load on interaction) can run this file after DOMContentLoaded: then start straight away
const initCountdowns = () => {
	const countdownEls = document.querySelectorAll('.wp-block-ctb-countdown-time[data-attributes]');
	countdownEls.forEach(countdownEl => {
		const attributes = JSON.parse(countdownEl.dataset.attributes);

		const closeEl = <span onClick={() => {
			countdownEl.classList.add('transformHidden');

			setTimeout(() => {
				countdownEl.style.display = 'none';
			}, 450);
		}}>{closeIcon}</span>

		createRoot(countdownEl).render(<>
			<Style attributes={attributes} id={countdownEl.id} />

			<Countdown attributes={attributes} Box={Box} closeEl={closeEl} />
		</>);

		countdownEl?.removeAttribute('data-attributes');
	});
};

const Box = (props) => {
	const { is, boxClass, digit, isLabels, label } = props;

	return is && <div className={`countdownItem ${boxClass}`}>
		<span className='digit'>{digit}</span>
		{(isLabels && label) && <label className='label' dangerouslySetInnerHTML={{ __html: sanitizeHTML(label) }} />}
	</div>;
};

// Last, so Box and everything above exist when the countdowns start
'loading' === document.readyState ? document.addEventListener('DOMContentLoaded', initCountdowns) : initCountdowns();
