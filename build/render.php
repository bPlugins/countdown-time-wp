<?php
/**
 * Block rendering template.
 *
 * @var array		$attributes	Block attributes.
 * @var string		$content	Block inner content.
 * @var WP_Block	$block		Block registration object.
 *
 * @package CTB
 */

if ( !defined( 'ABSPATH' ) ) { exit; }

$ctb_block_id = wp_unique_id( 'ctbCountdownTime-' );

// The date picker saves the site's local time without a timezone (a date with a timezone keeps its own): turn it into one
// moment, so the countdown ends at the same time for every visitor, whatever their timezone.
$ctb_dest_date = isset( $attributes['destDate'] ) && is_string( $attributes['destDate'] ) ? $attributes['destDate'] : '';
$ctb_dest_time = '' !== $ctb_dest_date ? date_create_immutable( $ctb_dest_date, wp_timezone() ) : false;
if ( $ctb_dest_time ) {
	$attributes['destTime'] = $ctb_dest_time->getTimestamp() * 1000;
}
?>
<div
	<?php // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- get_block_wrapper_attributes() is properly escaped ?>
	<?php echo get_block_wrapper_attributes(); ?>
	id='<?php echo esc_attr( $ctb_block_id ); ?>'
	data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ?? [], JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT ) ); ?>'
></div>