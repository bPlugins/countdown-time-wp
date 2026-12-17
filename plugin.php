<?php
/**
 * Plugin Name: Countdown Timer
 * Description: Display your events date into a timer to your visitor with countdown time block
 * Version: 1.4.0
 * Author: bPlugins
 * Author URI: https://bplugins.com
 * Plugin URI: https://bplugins.com/products/countdown-time/
 * License: GPLv3 or later
 * License URI: https://www.gnu.org/licenses/gpl-3.0.txt
 * Text Domain: countdown-time
 * Requires at least: 6.5
 * Requires PHP: 7.4
 */

// ABS PATH
if ( !defined( 'ABSPATH' ) ) { exit; }

/*
 * Countdown Timer Pro contains everything this plugin does. While Pro is active this plugin stays idle,
 * so the block and its settings are never loaded twice. It never deactivates Pro, or itself: the
 * administrator decides which plugin to keep. Pro usually loads first and defines ctb_fs(); the
 * active-plugins check covers the cases where this plugin loads first (for example when it is
 * network-activated). The check is a function without a name, so a second copy can never clash.
 */
$ctb_pro_is_active = static function () {
	$plugins = (array) get_option( 'active_plugins', [] );
	if ( is_multisite() ) {
		$plugins = array_merge( $plugins, array_keys( (array) get_site_option( 'active_sitewide_plugins', [] ) ) );
	}

	foreach ( $plugins as $plugin ) {
		// Only a Pro that is still installed counts: a deleted one can stay in the list until the Plugins screen loads
		if ( is_string( $plugin ) && preg_match( '#^countdown-time-(pro|premium)/#', $plugin ) && file_exists( dirname( plugin_dir_path( __FILE__ ) ) . '/' . $plugin ) ) {
			return true;
		}
	}

	return false;
};

if ( function_exists( 'ctb_fs' ) || $ctb_pro_is_active() ) {
	// Pause only: this plugin doesn't hand itself to Pro's Freemius instance (set_basename), so Pro never treats it as
	// its own premium file and nothing here changes which plugins are active.
	add_action( 'admin_notices', static function () {
		global $pagenow;
		if ( 'plugins.php' !== $pagenow || ! current_user_can( 'activate_plugins' ) ) {
			return;
		}
		printf(
			'<div class="notice notice-info is-dismissible"><p>%s</p></div>',
			esc_html__( 'Countdown Timer Pro is active, so the free Countdown Timer plugin is paused. Pro includes everything it does, so you can deactivate the free plugin.', 'countdown-time' )
		);
	} );
}else{
	define( 'CTB_VERSION', '1.4.0' ); // A fixed version, so browsers cache the assets until the plugin is updated
	define( 'CTB_DIR_URL', plugin_dir_url( __FILE__ ) );
	define( 'CTB_DIR_PATH', plugin_dir_path( __FILE__ ) );

	require_once CTB_DIR_PATH . 'includes/fs-lite.php';
	require_once CTB_DIR_PATH . 'includes/Options.php';
	require_once CTB_DIR_PATH . 'includes/admin/SubMenu.php';
	require_once CTB_DIR_PATH . 'includes/Patterns.php';

	if( !class_exists( 'CTBPlugin' ) ){
		/**
		 * Main plugin class for Countdown Timer.
		 */
		class CTBPlugin{
			/**
			 * Constructor. Sets up action and filter hooks.
			 */
			public function __construct(){
				add_action( 'init', [ $this, 'onInit' ] );
				add_filter( 'block_categories_all', [$this, 'blockCategories'] );
				add_action( 'admin_enqueue_scripts', [$this, 'adminEnqueueScripts'] );
				add_action( 'enqueue_block_editor_assets', [$this, 'enqueueBlockEditorAssets'] );

				add_filter( 'plugin_action_links', [$this, 'pluginActionLinks'], 10, 2 );
				add_filter( 'default_title', [$this, 'defaultTitle'], 10, 2 );
				add_filter( 'default_content', [$this, 'defaultContent'], 10, 2 );
			}
			
			/**
			 * Filter the default title for newly created pages.
			 *
			 * @param string	$title	Default page title.
			 * @param \WP_Post	$post	Post object.
			 * @return string	Filtered page title.
			 */
			public function defaultTitle( $title, $post ) {
				if ( 'page' === $post->post_type && isset( $_GET['title'] ) ) {
					$nonce = isset( $_GET['nonce'] ) ? sanitize_text_field( wp_unslash( $_GET['nonce'] ) ) : '';

					if ( wp_verify_nonce( $nonce, 'ctbCreatePage' ) ) {
						return sanitize_text_field( wp_unslash( $_GET['title'] ) );
					}
				}
				return $title;
			}

			/**
			 * Filter the default content for newly created pages.
			 *
			 * @param string	$content	Default page content.
			 * @param \WP_Post	$post		Post object.
			 * @return string	Filtered page content.
			 */
			public function defaultContent( $content, $post ) {
				if ( 'page' === $post->post_type && isset( $_GET['content'] ) ) {
					$nonce = isset( $_GET['nonce'] ) ? sanitize_text_field( wp_unslash( $_GET['nonce'] ) ) : '';

					if ( wp_verify_nonce( $nonce, 'ctbCreatePage' ) ) {
						return wp_kses_post( wp_unslash( $_GET['content'] ) ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized
					}
				}
				return $content;
			}

			/**
			 * Add custom links to the plugin action links on the plugins page.
			 *
			 * @param array		$links	Action links array.
			 * @param string	$file	Plugin filename relative to plugins directory.
			 * @return array	Modified action links.
			 */
			public function pluginActionLinks( $links, $file ) {
				if( plugin_basename( __FILE__ ) === $file ) {
					$helpDemosLink = admin_url( 'tools.php?page=countdown-time#/welcome' );

					$links['help-and-demos'] = sprintf( '<a href="%s" style="%s">%s</a>', esc_url( $helpDemosLink ), 'color:#FF7A00;font-weight:bold', esc_html__( 'Help & Demos', 'countdown-time' ) );
				}
	
				return $links;
			}

			/**
			 * Initialize the block and register block type.
			 *
			 * @return void
			 */
			public function onInit(){
				register_block_type( __DIR__ . '/build' );

				// Core registers block.json scripts without a path, so local JSONs need this explicitly
				wp_set_script_translations( 'ctb-countdown-time-editor-script', 'countdown-time', CTB_DIR_PATH . 'languages' );
				wp_set_script_translations( 'ctb-countdown-time-view-script', 'countdown-time', CTB_DIR_PATH . 'languages' );

				// Whether a font chosen in the Digit or Label Typography may load from Google Fonts: off until an administrator
				// turns on "Load Google Fonts" (Settings page). `var`, so a page that loads both scripts doesn't declare it twice.
				$data = 'var ctbgooglefonts = ' . wp_json_encode( \CTB\Options::googleFonts() ) . ';';
				wp_add_inline_script( 'ctb-countdown-time-editor-script', $data, 'before' );
				wp_add_inline_script( 'ctb-countdown-time-view-script', $data, 'before' );
			}

			/**
			 * Add custom block category for Countdown Time.
			 *
			 * @param array $categories Current block categories.
			 * @return array Modified block categories.
			 */
			public function blockCategories( $categories ){
				return array_merge( [ [
					'slug'	=> 'CTBlock',
					'title'	=> __( 'Countdown Time', 'countdown-time' )
				] ], $categories );
			}

			/**
			 * Enqueue stylesheets and scripts in the admin dashboard page.
			 *
			 * @param string $hook The current admin page hook.
			 * @return void
			 */
			public function adminEnqueueScripts( $hook ) {
				if ( 'tools_page_countdown-time' === $hook ) { // Only the plugin's own dashboard (Tools > Countdown Timer)
					wp_enqueue_style( 'ctb-admin-dashboard', CTB_DIR_URL . 'build/admin/dashboard.css', [], CTB_VERSION );

					$asset_file = include CTB_DIR_PATH . 'build/admin/dashboard.asset.php';
					wp_enqueue_script( 'ctb-admin-dashboard', CTB_DIR_URL . 'build/admin/dashboard.js', array_merge( $asset_file['dependencies'], [ 'wp-util' ] ), CTB_VERSION, true );
					wp_set_script_translations( 'ctb-admin-dashboard', 'countdown-time', CTB_DIR_PATH . 'languages' );
				}
			}

			/**
			 * Add inline script for the block editor.
			 *
			 * @return void
			 */
			public function enqueueBlockEditorAssets(){
				wp_add_inline_script( 'ctb-countdown-time-editor-script', 'const ctbpricingurl = ' . wp_json_encode( admin_url( 'tools.php?page=countdown-time#/pricing' ) ) . ';', 'before' );

				// Where an administrator can turn Google Fonts on, shown by the Typography control while they are off
				$fonts_url = ! \CTB\Options::googleFonts() && current_user_can( 'manage_options' ) ? admin_url( 'tools.php?page=countdown-time#/settings' ) : '';
				wp_add_inline_script( 'ctb-countdown-time-editor-script', 'var ctbgooglefontsurl = ' . wp_json_encode( $fonts_url ) . ';', 'before' );
			}

			/**
			 * Render the admin dashboard wrapper div.
			 *
			 * @return void
			 */
			public static function renderDashboard(){ ?>
				<div
					id='ctbDashboard'
					data-info='<?php echo esc_attr( wp_json_encode( [
						'version' => CTB_VERSION,
						'adminUrl' => admin_url(),
						'currentUser' => [
							'name' => wp_get_current_user()->display_name,
						],
						'startUrl' => admin_url( 'post-new.php?post_type=page&title=Countdown&content=' . rawurlencode( '<!-- wp:ctb/countdown-time /-->' ) . '&nonce=' . wp_create_nonce( 'ctbCreatePage' ) ),
						// Settings page: the saved values and the nonces of their AJAX saves
						'deleteDataOnUninstall' => \CTB\Options::deleteDataOnUninstall(),
						'uninstallNonce' => wp_create_nonce( 'ctbSaveUninstallOption' ),
						'googleFonts' => \CTB\Options::googleFonts(),
						'googleFontsNonce' => wp_create_nonce( 'ctbSaveGoogleFonts' ),
					] ) ); ?>'
				></div>
			<?php }
		}
		new CTBPlugin;
	}
}
unset( $ctb_pro_is_active ); // Only needed while this file loads
