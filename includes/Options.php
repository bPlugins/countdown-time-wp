<?php
namespace CTB;

if ( !defined( 'ABSPATH' ) ) { exit; }

/**
 * Options class
 * Everything the plugin stores lives in one option, ctbOptions, and is read and written here.
 * The same file ships in Countdown Timer and Countdown Timer Pro.
 *
 * @package CTB
 */
class Options {
	/**
	 * The option that holds all the plugin's settings.
	 */
	const OPTION = 'ctbOptions';

	/**
	 * Options of earlier versions. ctb_options held delete_data_on_uninstall (Pro) and bfcm_2026_dismissed (free, for a
	 * sale banner that is gone). The setting is copied into ctbOptions once. The old option stays for one more release,
	 * so an older copy of the other edition still finds its setting; uninstall.php deletes it with ctbOptions.
	 */
	const LEGACY_OPTIONS = [ 'ctb_options' ];

	/**
	 * Constructor.
	 * Registers options-related hooks.
	 */
	public function __construct() {
		add_action( 'wp_ajax_ctbSaveUninstallOption', [ $this, 'saveUninstallOption' ] );
		add_action( 'wp_ajax_ctbSaveGoogleFonts', [ $this, 'saveGoogleFonts' ] );
	}

	/**
	 * Default values.
	 *
	 * @return array
	 */
	public static function defaults() {
		return [
			'deleteDataOnUninstall'	=> false,
			// Whether a font chosen in the Digit or Label Typography loads from Google Fonts. Off until an administrator turns it on.
			'googleFonts'			=> false,
		];
	}

	/**
	 * Retrieves all plugin options, merged with defaults.
	 *
	 * @return array The plugin options.
	 */
	public static function getOptions() {
		$options = get_option( self::OPTION, false );

		if ( false === $options ) {
			$options = self::migrate();
		}

		return wp_parse_args( is_array( $options ) ? $options : [], self::defaults() );
	}

	/**
	 * Updates plugin options.
	 *
	 * @param array $new_options The options to update.
	 * @return bool True on success, false on failure.
	 */
	public static function updateOptions( $new_options ) {
		$options = self::getOptions();
		$updated_options = array_merge( $options, $new_options );
		return update_option( self::OPTION, $updated_options );
	}

	/**
	 * Copies the options of earlier versions into ctbOptions. It runs once: it always saves ctbOptions, also when
	 * there was nothing to copy. The old option is left in place (see LEGACY_OPTIONS).
	 *
	 * @return array The saved options.
	 */
	private static function migrate() {
		$options	= self::defaults();
		$old		= get_option( 'ctb_options', [] );
		$old		= is_array( $old ) ? $old : [];

		if ( isset( $old['delete_data_on_uninstall'] ) ) {
			$options['deleteDataOnUninstall'] = (bool) $old['delete_data_on_uninstall'];
		}
		if ( isset( $old['google_fonts'] ) ) {
			$options['googleFonts'] = (bool) $old['google_fonts'];
		}

		update_option( self::OPTION, $options );

		return $options;
	}

	/**
	 * Whether data is deleted when the plugin is uninstalled ("Delete data on uninstall" on the Settings page).
	 *
	 * @return bool
	 */
	public static function deleteDataOnUninstall() {
		return (bool) self::getOptions()['deleteDataOnUninstall'];
	}

	/**
	 * Whether an administrator allowed fonts to load from Google Fonts ("Load Google Fonts" on the Settings page).
	 *
	 * @return bool
	 */
	public static function googleFonts() {
		return (bool) self::getOptions()['googleFonts'];
	}

	/**
	 * Saves the "delete data on uninstall" option via AJAX.
	 *
	 * @return void
	 */
	public function saveUninstallOption() {
		check_ajax_referer( 'ctbSaveUninstallOption', 'nonce' );

		if ( ! current_user_can( 'manage_options' ) ) {
			wp_send_json_error( __( 'Permission denied.', 'countdown-time' ), 403 );
		}

		$enabled = isset( $_POST['enabled'] ) && 'true' === sanitize_text_field( wp_unslash( $_POST['enabled'] ) );

		self::updateOptions( [ 'deleteDataOnUninstall' => $enabled ] );

		wp_send_json_success( [
			'enabled' => $enabled,
			'message' => $enabled
				? __( 'All plugin data will be deleted when uninstalled.', 'countdown-time' )
				: __( 'Plugin data will be preserved when uninstalled.', 'countdown-time' )
		] );
	}

	/**
	 * Saves the "Load Google Fonts" option via AJAX.
	 *
	 * @return void
	 */
	public function saveGoogleFonts() {
		check_ajax_referer( 'ctbSaveGoogleFonts', 'nonce' );

		if ( ! current_user_can( 'manage_options' ) ) {
			wp_send_json_error( __( 'Permission denied.', 'countdown-time' ), 403 );
		}

		$enabled = isset( $_POST['enabled'] ) && 'true' === sanitize_text_field( wp_unslash( $_POST['enabled'] ) );

		self::updateOptions( [ 'googleFonts' => $enabled ] );

		wp_send_json_success( [
			'enabled' => $enabled,
			'message' => $enabled
				? __( 'Google Fonts are on. Fonts chosen in the countdown timers now load from Google.', 'countdown-time' )
				: __( 'Google Fonts are off. Nothing is loaded from Google.', 'countdown-time' )
		] );
	}
}
new Options();
