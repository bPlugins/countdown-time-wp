import { sanitizeCSSValue } from '../../../../bpl-tools/utils/common';
import { getBackgroundCSS, getBorderCSS, getShadowCSS, getSpaceCSS, getTypoCSS } from '../../../../bpl-tools/utils/getCSS';

import { prefix } from '../../utils/data';

// Attribute values reach a <style> element, so each one is checked first (WordPress.org: no CSS injection). A value that
// isn't valid falls back to the default here; the saved attribute stays as it is.
const css = value => sanitizeCSSValue(value);
const oneOf = (value, allowed, fallback) => allowed.includes(value) ? value : fallback;
const flexValues = ['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly', 'start', 'end', 'left', 'right'];
const sepContent = value => String(value ?? '').replace(/['"\\<>{};]/g, '').slice(0, 10);
// bpl-tools prints the font category unquoted after the font family, so a stray quote there could open a string that
// swallows the rules after it. Only a generic family name (letters and hyphens) is kept.
const cleanTypo = typo => typo && 'object' === typeof typo && undefined !== typo.fontCategory ? { ...typo, fontCategory: String(typo.fontCategory).replace(/[^a-z-]/gi, '') } : typo;
const typoCSS = (selector, typo) => getTypoCSS(selector, cleanTypo(typo));
const sepFontSize = value => Number.isFinite(Number(value)) ? Number(value) : 30;

const Style = ({ attributes, id }) => {
	const { boxPosition, width, background, padding, shadow, alignment, boxBG, boxWidth, boxHeight, boxSpace, boxBorder, boxShadow, digitTypo, digitColor, labelTypo, labelColor, sepType, sepSize, sepColor } = attributes;

	// The id comes from the page and could be typed by hand: escaped, it can only ever select that one element
	const mainSl = `#${CSS.escape(String(id ?? ''))}`;
	const itemsSl = `${mainSl} .ctbCountdownItems`;
	const itemSl = `${itemsSl} .ctbCountdownItem`;
	const timeSl = `${mainSl} .${prefix}`;

	return <style dangerouslySetInnerHTML={{
		__html: `
		${typoCSS('', digitTypo)?.googleFontLink}
		${typoCSS('', labelTypo)?.googleFontLink}
		${typoCSS(`${itemSl} .ctbDigit`, digitTypo)?.styles}
		${typoCSS(`${itemSl} .ctbLabel`, labelTypo)?.styles}

		${mainSl}{
			align-items: ${oneOf(alignment, flexValues, 'center')};
			justify-content: ${oneOf(alignment, flexValues, 'center')};
		}
		${timeSl}{
			justify-content: center;
			width: ${['0px', '0%', '0em'].includes(width) ? 'auto' : css(width)};
			${getBackgroundCSS(background)}
			padding: ${css(getSpaceCSS(padding))};
			box-shadow: ${css(getShadowCSS(shadow))};
		}
		${itemsSl}{
			justify-content: ${oneOf(boxPosition, flexValues, 'center')};
			gap: ${css(boxSpace)};
			margin: 0
		}
		${itemSl}{
			${getBackgroundCSS(boxBG)}
			width: ${css(boxWidth)};
			height: ${css(boxHeight)};
			${getBorderCSS(boxBorder)}
			box-shadow: ${css(getShadowCSS(boxShadow))};
		}
		${itemSl} .ctbDigit{
			color: ${css(digitColor)};
		}
		${itemSl} .ctbLabel{
			color: ${css(labelColor)};
		}

		${itemsSl} .ctbSeparator::before{
			content: '${sepContent(sepType)}';
			font-size: ${sepFontSize(sepSize)}px;
			color: ${css(sepColor)};
		}
		`.replace(/\s+/g, ' ')
	}} />
}
export default Style;