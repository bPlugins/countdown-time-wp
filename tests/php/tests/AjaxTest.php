<?php
/**
 * The admin-ajax action that dismisses the dashboard's sale banner.
 *
 * @package CTB
 */

/**
 * ctb_dismiss_bfcm_banner only runs with the nonce the dashboard prints, and only ever records the
 * current user's own dismissal.
 */
class AjaxTest extends WP_Ajax_UnitTestCase {

	/**
	 * Starts with no stored options.
	 */
	public function set_up() {
		parent::set_up();

		remove_action( 'admin_init', '_maybe_update_core' );
		remove_action( 'admin_init', '_maybe_update_plugins' );
		remove_action( 'admin_init', '_maybe_update_themes' );
		delete_option( 'ctb_options' );
	}

	/**
	 * Sends one ctb_dismiss_bfcm_banner request.
	 *
	 * @param array $post Posted values.
	 * @return array|null Decoded JSON, or null when the request died before answering.
	 */
	private function call( $post ) {
		$_POST                = $post;
		$_REQUEST             = $_POST;
		$this->_last_response = '';

		try {
			$this->_handleAjax( 'ctb_dismiss_bfcm_banner' );
		} catch ( WPAjaxDieContinueException $e ) {
			unset( $e );
		} catch ( WPAjaxDieStopException $e ) {
			unset( $e );
		}

		return json_decode( $this->_last_response, true );
	}

	/**
	 * Without the nonce, or with another action's nonce, nothing is stored.
	 */
	public function test_refused_without_a_valid_nonce() {
		wp_set_current_user( self::factory()->user->create( [ 'role' => 'subscriber' ] ) );

		$this->assertNull( $this->call( [] ) );
		$this->assertNull( $this->call( [ 'nonce' => wp_create_nonce( 'ctbCreatePage' ) ] ) );
		$this->assertFalse( get_option( 'ctb_options' ), 'Nothing was stored' );
		$this->assertFalse( CTBPlugin::isBFCMPromotionDismissed() );
	}

	/**
	 * With its nonce a user dismisses the banner for themselves only.
	 */
	public function test_dismisses_for_the_current_user_only() {
		$other = self::factory()->user->create( [ 'role' => 'administrator' ] );
		$me    = self::factory()->user->create( [ 'role' => 'administrator' ] );
		wp_set_current_user( $me );

		$answer = $this->call( [ 'nonce' => wp_create_nonce( 'ctb_dismiss_bfcm' ) ] );

		$this->assertTrue( $answer['success'] );
		$this->assertTrue( CTBPlugin::isBFCMPromotionDismissed( $me ) );
		$this->assertFalse( CTBPlugin::isBFCMPromotionDismissed( $other ) );
		$this->assertSame( [ $me ], get_option( 'ctb_options' )['bfcm_2026_dismissed'] );
	}

	/**
	 * A logged-out visitor has no admin-ajax action here at all.
	 */
	public function test_no_action_for_visitors() {
		wp_set_current_user( 0 );

		$this->assertFalse( has_action( 'wp_ajax_nopriv_ctb_dismiss_bfcm_banner' ) );
		$this->assertFalse( CTBPlugin::dismissBFCMPromotion( 0 ) );
	}
}
