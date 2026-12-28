import { useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import { getDate } from '@wordpress/date';
import { RichText, useBlockProps } from '@wordpress/block-editor';
import { Tooltip } from '@wordpress/components';

import useIframeAssetSync from '../../../../bpl-tools/hooks/useIframeAssetSync';

import Settings from './Settings/Settings';
import Style from '../Common/Style';
import Countdown from '../Common/Countdown';
import { closeIcon } from '../../utils/icons';

// One array for every render: a new one each second (the timer re-renders) would copy the styles again each time
const iframeStyles = ['ctb-countdown-time-editor-style-css', 'ctb-countdown-time-style-css'];

const Edit = props => {
	const { attributes, setAttributes } = props;
	const { destDate } = attributes;
	// The date picker saves the site's local time without a timezone: preview it in the site's timezone, as render.php does
	const destTime = destDate ? getDate(destDate).getTime() : NaN;
	const blockProps = useBlockProps();

	useIframeAssetSync(iframeStyles);

	useEffect(() => {
		'' === destDate && setAttributes({
			destDate: new Date(new Date().setDate(new Date().getDate() + 2))
		});
	}, [destDate]); // Set Initial Date

	return <>
		<Settings attributes={attributes} setAttributes={setAttributes} />

		<div {...blockProps} id={blockProps.id}>
			<Style attributes={attributes} id={blockProps.id} />

			<Countdown attributes={{ ...attributes, destTime }} Box={Box} closeEl={<Tooltip text={__('Hide will only work in frontend', 'countdown-time')} placement='top' position='top'>{closeIcon}</Tooltip>} isBackend={true} custom={{ setAttributes }} />
		</div>
	</>;
};
export default Edit;

const Box = (props) => {
	const { is, boxClass, digit, isLabels, label, onChange } = props;

	return is && <div className={`ctbCountdownItem countdownItem ${boxClass}`}>
		<span className='ctbDigit digit'>{digit}</span>
		{isLabels && <RichText className='ctbLabel label' tagName='span' value={label} onChange={val => onChange(val)} placeholder={__('Label', 'countdown-time')} />}
	</div>;
};