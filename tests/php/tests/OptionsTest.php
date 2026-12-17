<?php
/**
 * ctbOptions: defaults, the one-time copy of ctb_options, the two Settings saves and uninstall.php.
 *
 * @package CTB
 */

/**
 * Everything the plugin stores is in ctbOptions (\CTB\Options).
 */
class OptionsTest extends WP_Ajax_UnitTestCase {

	/**
	 * Starts with no stored options.
	 */
	public function set_up() {
		parent::set_up();

		remove_action( 'admin_init', '_maybe_update_core' );
		remove_action( 'admin_init', '_maybe_update_plugins' );
		remove_action( 'admin_init', '_maybe_update_themes' );
		delete_option( 'ctb_options' );
		delete_option( 'ctbOptions' );
	}

	/**
	 * Sends one admin-ajax request.
	 *
	 * @param string $action The ajax action.
	 * @param array  $post   Posted values.
	 * @return array|null Decoded JSON, or null when the request died before answering.
	 */
	private function call( $action, $post ) {
		$_POST                = $post;
		$_REQUEST             = $_POST;
		$this->_last_response = '';

		try {
			$this->_handleAjax( $action );
		} catch ( WPAjaxDieContinueException $e ) {
			unset( $e );
		} catch ( WPAjaxDieStopException $e ) {
			unset( $e );
		}

		return json_decode( $this->_last_response, true );
	}

	/**
	 * Google Fonts and deleting data on uninstall are both off until an administrator turns them on.
	 */
	public function test_defaults_are_off() {
		$options = \CTB\Options::getOptions();

		$this->assertFalse( $options['deleteDataOnUninstall'] );
		$this->assertFalse( $options['googleFonts'] );
		$this->assertSame( [ 'deleteDataOnUninstall', 'googleFonts' ], array_keys( $options ) );
		$this->assertFalse( \CTB\Options::googleFonts() );
		$this->assertFalse( \CTB\Options::deleteDataOnUninstall() );
	}

	/**
	 * ctb_options is copied into ctbOptions once, with camelCase keys, and kept for one more release.
	 */
	public function test_migrates_the_old_option_once() {
		update_option( 'ctb_options', [
			'delete_data_on_uninstall' => true,
			'bfcm_2026_dismissed'      => [ 3, '7', 3 ],
		] );

		$options = \CTB\Options::getOptions();

		$this->assertTrue( $options['deleteDataOnUninstall'] );
		$this->assertFalse( $options['googleFonts'] );
		$this->assertArrayNotHasKey( 'bfcmDismissed', $options, 'The removed sale banner\'s dismissals are not carried over' );
		$this->assertIsArray( get_option( 'ctb_options' ), 'The old option is kept for an older copy of the other edition' );
		$this->assertIsArray( get_option( 'ctbOptions' ), 'ctbOptions is saved' );

		// A later ctb_options (e.g. an old copy of the plugin) doesn't overwrite ctbOptions
		update_option( 'ctb_options', [ 'delete_data_on_uninstall' => false ] );
		$this->assertTrue( \CTB\Options::getOptions()['deleteDataOnUninstall'] );
	}

	/**
	 * Each Settings save needs its own nonce and manage_options.
	 */
	public function test_saves_need_nonce_and_manage_options() {
		foreach ( [ 'ctbSaveGoogleFonts' => 'googleFonts', 'ctbSaveUninstallOption' => 'deleteDataOnUninstall' ] as $action => $key ) {
			wp_set_current_user( self::factory()->user->create( [ 'role' => 'administrator' ] ) );
			$this->assertNull( $this->call( $action, [ 'enabled' => 'true' ] ), "$action without a nonce" );
			$this->assertNull( $this->call( $action, [ 'enabled' => 'true', 'nonce' => wp_create_nonce( 'ctbCreatePage' ) ] ), "$action with another nonce" );

			wp_set_current_user( self::factory()->user->create( [ 'role' => 'editor' ] ) );
			$answer = $this->call( $action, [ 'enabled' => 'true', 'nonce' => wp_create_nonce( $action ) ] );
			$this->assertFalse( $answer['success'], "$action as an editor" );

			$this->assertFalse( \CTB\Options::getOptions()[ $key ], "$action stored nothing" );
		}

		$this->assertFalse( has_action( 'wp_ajax_nopriv_ctbSaveGoogleFonts' ) );
		$this->assertFalse( has_action( 'wp_ajax_nopriv_ctbSaveUninstallOption' ) );
	}

	/**
	 * An administrator turns each setting on and off.
	 */
	public function test_administrator_saves_each_setting() {
		wp_set_current_user( self::factory()->user->create( [ 'role' => 'administrator' ] ) );

		foreach ( [ 'ctbSaveGoogleFonts' => 'googleFonts', 'ctbSaveUninstallOption' => 'deleteDataOnUninstall' ] as $action => $key ) {
			$answer = $this->call( $action, [ 'enabled' => 'true', 'nonce' => wp_create_nonce( $action ) ] );
			$this->assertTrue( $answer['success'] );
			$this->assertTrue( $answer['data']['enabled'] );
			$this->assertTrue( get_option( 'ctbOptions' )[ $key ], "$action on" );

			$answer = $this->call( $action, [ 'enabled' => 'false', 'nonce' => wp_create_nonce( $action ) ] );
			$this->assertFalse( $answer['data']['enabled'] );
			$this->assertFalse( get_option( 'ctbOptions' )[ $key ], "$action off" );
		}
	}

	/**
	 * The editor and view scripts get the Google Fonts setting, and the dashboard gets each value with its nonce.
	 */
	public function test_values_reach_the_scripts_and_dashboard() {
		wp_set_current_user( self::factory()->user->create( [ 'role' => 'administrator' ] ) );
		\CTB\Options::updateOptions( [ 'googleFonts' => true, 'deleteDataOnUninstall' => true ] );

		ob_start();
		CTBPlugin::renderDashboard();
		$html = ob_get_clean();

		$this->assertSame( 1, preg_match( "/data-info='([^']*)'/", $html, $m ) );
		$info = json_decode( html_entity_decode( $m[1], ENT_QUOTES ), true );

		$this->assertTrue( $info['googleFonts'] );
		$this->assertTrue( $info['deleteDataOnUninstall'] );
		$this->assertSame( 1, wp_verify_nonce( $info['googleFontsNonce'], 'ctbSaveGoogleFonts' ) );
		$this->assertSame( 1, wp_verify_nonce( $info['uninstallNonce'], 'ctbSaveUninstallOption' ) );
	}

	/**
	 * Uninstalling deletes ctbOptions and ctb_options only when "Delete data on uninstall" is on and the other edition
	 * isn't installed. Free does it in uninstall.php. Pro has no uninstall.php (it would stop Freemius reporting the
	 * uninstall) and does it in CTB\Uninstall::run() on Freemius's after_uninstall; only Pro deletes the saved timers
	 * (the ctb post type), whenever it is uninstalled with the setting on.
	 */
	public function test_uninstall() {
		$is_pro = file_exists( CTB_DIR_PATH . 'vendor/freemius/start.php' );
		if ( $is_pro ) {
			$this->assertFileDoesNotExist( CTB_DIR_PATH . 'uninstall.php', 'Pro uninstalls through Freemius, not uninstall.php' );
			require_once CTB_DIR_PATH . 'includes/Uninstall.php';
			$uninstall = [ '\\CTB\\Uninstall', 'run' ];
		} else {
			if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
				define( 'WP_UNINSTALL_PLUGIN', 'countdown-time/plugin.php' );
			}
			$uninstall = function () { include CTB_DIR_PATH . 'uninstall.php'; };
		}
		$timer = self::factory()->post->create( [ 'post_type' => 'ctb', 'post_status' => 'publish' ] );

		// Off: everything stays
		\CTB\Options::updateOptions( [ 'deleteDataOnUninstall' => false, 'googleFonts' => true ] );
		call_user_func( $uninstall );
		$this->assertIsArray( get_option( 'ctbOptions' ), 'Kept while the setting is off' );
		$this->assertNotNull( get_post( $timer ), 'Timers kept while the setting is off' );

		// On, the other edition still installed: the shared options stay; Pro still deletes its saved timers
		\CTB\Options::updateOptions( [ 'deleteDataOnUninstall' => true ] );
		wp_cache_set( 'plugins', [ '' => [ 'countdown-time-other/plugin.php' => [ 'Name' => 'Countdown Timer', 'TextDomain' => 'countdown-time' ] ] ], 'plugins' );
		call_user_func( $uninstall );
		wp_cache_delete( 'plugins', 'plugins' );

		$this->assertIsArray( get_option( 'ctbOptions' ), 'Kept while the other edition is installed' );
		if ( $is_pro ) {
			$this->assertNull( get_post( $timer ), 'Pro deletes its ctb posts even while the free plugin stays' );
		} else {
			$this->assertNotNull( get_post( $timer ), 'The free plugin never deletes ctb posts' );
		}

		// On, alone: the options go
		wp_cache_set( 'plugins', [ '' => [] ], 'plugins' ); // get_plugins(): no other edition installed
		call_user_func( $uninstall );
		wp_cache_delete( 'plugins', 'plugins' );

		$this->assertFalse( get_option( 'ctbOptions' ), 'ctbOptions deleted' );
		$this->assertFalse( get_option( 'ctb_options' ), 'ctb_options deleted' );
		if ( ! $is_pro ) {
			$this->assertNotNull( get_post( $timer ), 'The ctb posts stay' );
		}
	}
}
