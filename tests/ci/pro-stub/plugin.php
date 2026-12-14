<?php
/**
 * Plugin Name: Countdown Timer Pro (CI stub)
 * Description: Stands in for the private Pro plugin in tests/ci/coexist.sh: the free plugin must stay idle while a plugin at countdown-time-pro/plugin.php is active.
 * Version: 0.0.0
 *
 * The free plugin detects Pro the way the real Pro announces itself: Pro defines ctb_fs() (its
 * Freemius instance) when it loads, and the free main file then only calls
 * ctb_fs()->set_basename( true, __FILE__ ) and loads nothing else. This stub defines the same
 * function with an object that accepts that call, and registers nothing.
 *
 * @package CTB
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! function_exists( 'ctb_fs' ) ) {
	/**
	 * Stand-in for Pro's Freemius instance.
	 *
	 * @return object
	 */
	function ctb_fs() {
		static $fs = null;
		if ( null === $fs ) {
			$fs = new class() {
				/**
				 * The free plugin hands its basename over; the stub ignores it.
				 *
				 * @param bool   $is_premium Whether the caller is the premium copy.
				 * @param string $file       Caller's main file.
				 */
				public function set_basename( $is_premium, $file ) {} // phpcs:ignore Generic.CodeAnalysis.UnusedFunctionParameter
			};
		}
		return $fs;
	}
}
