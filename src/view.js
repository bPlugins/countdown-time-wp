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

// One block with broken attributes must not stop the other countdowns on the page
const parseAttributes = el => {
	try {
		const attributes = JSON.parse(el.dataset.attributes);
		return attributes && 'object' === typeof attributes ? attributes : null;
	} catch {
		return null;
	}
};

// Script optimisers (delay JS, load on interaction) can run this file after DOMContentLoaded: then start straight away
const initCountdowns = () => {
	const countdownEls = document.querySelectorAll('.wp-block-ctb-countdown-time[data-attributes]');
	countdownEls.forEach(countdownEl => {
		const attributes = parseAttributes(countdownEl);
		if (!attributes) return;

		// The block's styles are scoped to its id: one typed by hand without an id gets its own, never a bare "#" selector
		if (!countdownEl.id) {
			countdownEl.id = `ctbCountdown-${Math.random().toString(36).slice(2, 10)}`;
		}

		const closeEl = <span onClick={() => {
			countdownEl.classList.add('ctbTransformHidden', 'transformHidden');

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

	return is && <div className={`ctbCountdownItem countdownItem ${boxClass}`}>
		<span className='ctbDigit digit'>{digit}</span>
		{(isLabels && label) && <label className='ctbLabel label' dangerouslySetInnerHTML={{ __html: sanitizeHTML(label) }} />}
	</div>;
};

// Last, so Box and everything above exist when the countdowns start
'loading' === document.readyState ? document.addEventListener('DOMContentLoaded', initCountdowns) : initCountdowns();
