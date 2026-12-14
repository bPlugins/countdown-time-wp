<?php
/**
 * Plugin bootstrap: constants, version, block category, the plugin-list link and the Pro hand-off.
 *
 * @package CTB
 */

/**
 * Loads the plugin the way WordPress does and checks what it hooks in.
 */
class PluginTest extends WP_UnitTestCase {

	/**
	 * The constants and files every other part relies on.
	 */
	public function test_constants() {
		$this->assertTrue( defined( 'CTB_VERSION' ) );
		$this->assertTrue( defined( 'CTB_DIR_URL' ) );
		$this->assertTrue( defined( 'CTB_DIR_PATH' ) );
		$this->assertTrue( class_exists( 'CTBPlugin' ) );
		$this->assertFileExists( CTB_DIR_PATH . 'plugin.php' );
		$this->assertFileExists( CTB_DIR_PATH . 'build/block.json' );
		$this->assertFileExists( CTB_DIR_PATH . 'build/render.php' );
	}

	/**
	 * The plugin list reads the header, WordPress.org reads the readme, and the CTB_VERSION define
	 * cache-busts the assets: all three carry the same version.
	 */
	public function test_version_header_define_and_stable_tag_agree() {
		$header = get_file_data( CTB_DIR_PATH . 'plugin.php', [ 'Version' => 'Version' ] )['Version'];
		$main   = file_get_contents( CTB_DIR_PATH . 'plugin.php' ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents
		$readme = file_get_contents( CTB_DIR_PATH . 'readme.txt' ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents

		$this->assertMatchesRegularExpression( '/^\d+\.\d+\.\d+$/', $header );
		$this->assertSame( 1, preg_match( "/define\(\s*'CTB_VERSION'[^;]*'(\d+\.\d+\.\d+)'/", $main, $define ) );
		$this->assertSame( $header, $define[1], 'CTB_VERSION define' );
		$this->assertSame( 1, preg_match( '/^Stable tag:\s*(\S+)/mi', $readme, $stable ) );
		$this->assertSame( $header, $stable[1], 'readme.txt Stable tag' );
	}

	/**
	 * The block's own inserter category comes first, and the core ones stay.
	 */
	public function test_block_category() {
		$categories = apply_filters( 'block_categories_all', [ [ 'slug' => 'text', 'title' => 'Text' ] ], null );

		$this->assertSame( 'CTBlock', $categories[0]['slug'] );
		$this->assertContains( 'text', array_column( $categories, 'slug' ), 'Core categories are kept' );
	}

	/**
	 * "Help & Demos" is added to this plugin's row only.
	 */
	public function test_plugin_action_link() {
		$basename = plugin_basename( CTB_DIR_PATH . 'plugin.php' );
		$links    = apply_filters( 'plugin_action_links', [], $basename );

		$this->assertArrayHasKey( 'help-and-demos', $links );
		$this->assertStringContainsString( 'page=countdown-time', $links['help-and-demos'] );
		$this->assertSame( [], apply_filters( 'plugin_action_links', [], 'other/other.php' ), 'Only this plugin gets the link' );
	}

	/**
	 * When ctb_fs() already exists (Pro, or another copy, loaded first), the main file only hands its
	 * basename to it and defines nothing: loading it again is harmless.
	 */
	public function test_second_copy_stays_idle() {
		$this->assertTrue( function_exists( 'ctb_fs' ) );

		$dir     = CTB_DIR_PATH;
		$classes = count( get_declared_classes() );
		$init    = has_action( 'init' );

		require CTB_DIR_PATH . 'plugin.php';

		$this->assertSame( $dir, CTB_DIR_PATH );
		$this->assertSame( $classes, count( get_declared_classes() ), 'No class is declared twice' );
		$this->assertSame( $init, has_action( 'init' ) );
	}

	/**
	 * The dashboard's "start" link pre-fills a new page's title and content only with a valid nonce,
	 * and the content goes through wp_kses_post.
	 */
	public function test_new_page_prefill_needs_a_nonce() {
		$page = self::factory()->post->create_and_get( [ 'post_type' => 'page' ] );
		$post = self::factory()->post->create_and_get( [ 'post_type' => 'post' ] );

		$_GET = [
			'title'   => 'Countdown <b>now</b>',
			'content' => '<!-- wp:ctb/countdown-time /--><script>alert(1)</script>',
			'nonce'   => 'not-a-nonce',
		];
		$this->assertSame( 'Original', apply_filters( 'default_title', 'Original', $page ) );
		$this->assertSame( '', apply_filters( 'default_content', '', $page ) );

		$_GET['nonce'] = wp_create_nonce( 'ctbCreatePage' );
		$this->assertSame( 'Countdown now', apply_filters( 'default_title', 'Original', $page ) );
		$content = apply_filters( 'default_content', '', $page );
		$this->assertStringContainsString( '<!-- wp:ctb/countdown-time /-->', $content );
		$this->assertStringNotContainsString( '<script', $content );
		$this->assertSame( 'Original', apply_filters( 'default_title', 'Original', $post ), 'Pages only' );

		$_GET = [];
	}

	/**
	 * The dashboard sits under Tools for administrators only.
	 */
	public function test_dashboard_menu_needs_manage_options() {
		global $submenu;
		require_once ABSPATH . 'wp-admin/includes/plugin.php';

		$menu = new CTB\Admin\SubMenu();

		wp_set_current_user( self::factory()->user->create( [ 'role' => 'subscriber' ] ) );
		$submenu = [];
		$menu->adminMenu();
		$this->assertEmpty( $submenu['tools.php'] ?? [], 'A subscriber gets no menu item' );

		wp_set_current_user( self::factory()->user->create( [ 'role' => 'administrator' ] ) );
		$submenu = [];
		$menu->adminMenu();
		$this->assertContains( 'countdown-time', array_column( $submenu['tools.php'] ?? [], 2 ) );
		$this->assertSame( 'manage_options', $submenu['tools.php'][0][1] );
	}
}
