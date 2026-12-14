import { registerBlockType, updateCategory } from '@wordpress/blocks';
import { InnerBlocks } from '@wordpress/block-editor';

import { setGoogleFonts } from '../../bpl-tools/utils/googleFonts';

import './editor.scss';
import metadata from './block.json';
import Edit from './Components/Backend/Edit';
import { countdownIcon } from './utils/icons';
import { getGoogleFonts } from './utils/data';

// No Google Fonts request (and a note instead of the "Load Google Font" toggle) until an administrator turned them on
setGoogleFonts(getGoogleFonts());

// Update Block Category Icon
updateCategory('CTBlock', { icon: countdownIcon(20) });

registerBlockType(metadata, {
	icon: countdownIcon(),

	// Build in Functions
	edit: Edit,

	save: () => <InnerBlocks.Content />
});