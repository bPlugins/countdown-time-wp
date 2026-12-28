<?php
/**
 * Uninstall handler for Countdown Timer.
 *
 * Cleans up plugin data when the plugin is deleted from the admin.
 * Only runs if the user has opted in via the "Delete data on uninstall" setting.
 *
 * @package countdown-time
 */

// Exit if not called by WordPress.
if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

// Freemius Lite: remove the opt-in data it stored for this plugin (whatever the setting below). Nothing is sent anywhere.
if ( file_exists( __DIR__ . '/vendor/freemius-lite/inc/Uninstall.php' ) ) {
	require_once __DIR__ . '/vendor/freemius-lite/inc/Uninstall.php';
	fs_lite_uninstall( 'countdown-time' );
}

// Everything the plugin stores is in ctbOptions. Earlier versions kept the uninstall choice in ctb_options.
$ctb_options = get_option( 'ctbOptions', false );
if ( is_array( $ctb_options ) ) {
	$ctb_delete_data = ! empty( $ctb_options['deleteDataOnUninstall'] );
} else {
	$ctb_legacy      = get_option( 'ctb_options', [] );
	$ctb_delete_data = is_array( $ctb_legacy ) && ! empty( $ctb_legacy['delete_data_on_uninstall'] );
}

if ( ! $ctb_delete_data ) {
	return;
}

// The other edition of Countdown Timer uses the same options: keep the data while it is installed.
// Both editions share the text domain.
if ( ! function_exists( 'get_plugins' ) ) {
	require_once ABSPATH . 'wp-admin/includes/plugin.php';
}
$ctb_this_plugin = plugin_basename( __DIR__ . '/plugin.php' );
foreach ( get_plugins() as $ctb_plugin_file => $ctb_plugin_data ) {
	if ( $ctb_plugin_file !== $ctb_this_plugin && 'countdown-time' === ( $ctb_plugin_data['TextDomain'] ?? '' ) ) {
		return;
	}
}

// Saved countdown timers (the 'ctb' post type and its shortcode) belong to Countdown Timer Pro; this plugin has neither,
// so it leaves them alone. Pro deletes them when it is uninstalled.

// Delete the plugin's options: ctbOptions (the settings) and the one of earlier versions.
// The plugin keeps no transients.
foreach ( [ 'ctbOptions', 'ctb_options' ] as $ctb_option ) {
	delete_option( $ctb_option );
}
