<?php
/**
 * The Black Friday sale page and banner are gone.
 *
 * @package CTB
 */

/**
 * Nothing of the removed sale remains: no dismiss action, no sale page, no Plugins-screen link.
 */
class AjaxTest extends WP_UnitTestCase {

	/**
	 * Neither logged-in users nor visitors have the banner's dismiss action.
	 */
	public function test_no_banner_dismiss_action() {
		$this->assertFalse( has_action( 'wp_ajax_ctb_dismiss_bfcm_banner' ) );
		$this->assertFalse( has_action( 'wp_ajax_nopriv_ctb_dismiss_bfcm_banner' ) );
		$this->assertFalse( class_exists( 'CTB\Admin\Deal' ) );
	}

	/**
	 * The dashboard gets no sale data, and the Plugins screen shows no sale link.
	 */
	public function test_no_sale_data_or_link() {
		wp_set_current_user( self::factory()->user->create( [ 'role' => 'administrator' ] ) );

		ob_start();
		CTBPlugin::renderDashboard();
		$html = ob_get_clean();

		$this->assertSame( 1, preg_match( "/data-info='([^']*)'/", $html, $m ) );
		$info = json_decode( html_entity_decode( $m[1], ENT_QUOTES ), true );

		foreach ( [ 'isBFCMDismissed', 'dismissNonce', 'dealEndTime', 'dealUrl', 'dealOffText' ] as $key ) {
			$this->assertArrayNotHasKey( $key, $info, $key );
		}

		$links = apply_filters( 'plugin_action_links', [], plugin_basename( CTB_DIR_PATH . 'plugin.php' ) );
		$this->assertArrayNotHasKey( 'bfcm-deal', $links );
	}
}
