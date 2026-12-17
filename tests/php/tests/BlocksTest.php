<?php
/**
 * Block registration, the server-rendered wrapper and the block patterns.
 *
 * @package CTB
 */

/**
 * The countdown is drawn by view.js; the server prints the wrapper with the attributes the script
 * reads. That output is what gets escaped, so it is pinned here.
 */
class BlocksTest extends WP_UnitTestCase {

	/**
	 * Renders one countdown block and returns its HTML.
	 *
	 * @param array $attrs Block attributes.
	 * @return string
	 */
	private function render( $attrs = [] ) {
		// An empty array would serialise as "[]", which is not valid block markup.
		$json = $attrs ? serialize_block_attributes( $attrs ) . ' ' : '';

		return do_blocks( '<!-- wp:ctb/countdown-time ' . $json . '/-->' );
	}

	/**
	 * Reads a JSON data attribute printed with single quotes.
	 *
	 * @param string $html HTML.
	 * @param string $name Attribute name.
	 * @return mixed
	 */
	private function dataAttr( $html, $name ) {
		$this->assertSame( 1, preg_match( "/$name='([^']*)'/", $html, $m ), "$name is printed" );
		return json_decode( html_entity_decode( $m[1], ENT_QUOTES ), true );
	}

	/**
	 * One dynamic block, rendered by render.php, with the attributes block.json declares.
	 */
	public function test_block_is_registered() {
		$block = WP_Block_Type_Registry::get_instance()->get_registered( 'ctb/countdown-time' );

		$this->assertInstanceOf( WP_Block_Type::class, $block );
		$this->assertTrue( $block->is_dynamic(), 'ctb/countdown-time renders through render.php' );
		$this->assertSame( 'CTBlock', $block->category );
		$this->assertArrayHasKey( 'destDate', $block->attributes );
		$this->assertSame( 'default', $block->attributes['layout']['default'] );
		$this->assertContains( 'ctb-countdown-time-view-script', $block->view_script_handles );
	}

	/**
	 * With default attributes the wrapper carries the block class, a unique id and the attributes.
	 */
	public function test_renders_with_default_attributes() {
		$html = $this->render();

		$this->assertStringContainsString( 'wp-block-ctb-countdown-time', $html );
		$this->assertMatchesRegularExpression( "/id='ctbCountdownTime-\d+'/", $html );

		$attributes = $this->dataAttr( $html, 'data-attributes' );
		$this->assertSame( 'default', $attributes['layout'] );
		$this->assertTrue( $attributes['isDays'] );
		$this->assertStringNotContainsString( 'data-content', $html, 'Expired content is a Pro feature' );
	}

	/**
	 * Rendering the block enqueues the script that draws it.
	 */
	public function test_render_enqueues_view_script() {
		wp_dequeue_script( 'ctb-countdown-time-view-script' );
		$this->render();

		$this->assertTrue( wp_script_is( 'ctb-countdown-time-view-script', 'enqueued' ) );
		$this->assertStringContainsString( 'build/view.js', wp_scripts()->registered['ctb-countdown-time-view-script']->src );
	}

	/**
	 * The date picker saves the site's local time without a timezone. render.php turns it into one moment
	 * (destTime, in ms) in the site's timezone, so every visitor counts down to the same time; a date with
	 * its own timezone keeps it.
	 */
	public function test_end_time_uses_the_site_timezone() {
		update_option( 'timezone_string', 'America/New_York' );

		$local = $this->dataAttr( $this->render( [ 'destDate' => '2026-12-25T20:00:00' ] ), 'data-attributes' );
		$utc   = $this->dataAttr( $this->render( [ 'destDate' => '2026-12-25T20:00:00.000Z' ] ), 'data-attributes' );
		$none  = $this->dataAttr( $this->render( [ 'destDate' => '' ] ), 'data-attributes' );

		update_option( 'timezone_string', '' );

		$this->assertSame( strtotime( '2026-12-26T01:00:00Z' ) * 1000, $local['destTime'], '20:00 in New York is 01:00 UTC' );
		$this->assertSame( strtotime( '2026-12-25T20:00:00Z' ) * 1000, $utc['destTime'] );
		$this->assertArrayNotHasKey( 'destTime', $none, 'No date, no end time' );
	}

	/**
	 * Two blocks on one page never share an id.
	 */
	public function test_ids_are_unique() {
		preg_match_all( "/id='(ctbCountdownTime-\d+)'/", $this->render() . $this->render(), $m );

		$this->assertCount( 2, $m[1] );
		$this->assertNotSame( $m[1][0], $m[1][1] );
	}

	/**
	 * A Contributor can save any attribute value. Nothing in the JSON can close the attribute or open
	 * a tag: the values stay data for view.js, which sanitizes what it prints.
	 */
	public function test_attributes_are_escaped() {
		$payload = "'\"><script>alert(1)</script>";
		$html    = $this->render(
			[
				'prefixText' => $payload,
				'daysLabel'  => '<img src=x onerror=alert(2)>',
				'addClass'   => "x' onmouseover='alert(3)",
			]
		);

		$this->assertStringNotContainsString( '<script', $html );
		$this->assertStringNotContainsString( '<img', $html );
		$this->assertStringNotContainsString( "' onmouseover", $html );

		$attributes = $this->dataAttr( $html, 'data-attributes' );
		$this->assertSame( $payload, $attributes['prefixText'], 'The value survives as data' );
		$this->assertSame( "x' onmouseover='alert(3)", $attributes['addClass'] );
	}

	/**
	 * The patterns in includes/pattern.json are registered for the block, in the plugin's category.
	 */
	public function test_patterns_are_registered() {
		$names = json_decode( file_get_contents( CTB_DIR_PATH . 'includes/pattern.json' ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents
		$this->assertNotEmpty( $names );

		$registry = WP_Block_Patterns_Registry::get_instance();
		foreach ( wp_list_pluck( $names, 'name' ) as $name ) {
			$this->assertTrue( $registry->is_registered( $name ), $name );
			$pattern = $registry->get_registered( $name );
			$this->assertSame( [ 'ctbPattern' ], $pattern['categories'] );
			$this->assertContains( 'ctb/countdown-time', $pattern['blockTypes'] );
			$this->assertStringContainsString( '<!-- wp:ctb/countdown-time', $pattern['content'] );
		}
		$this->assertTrue( WP_Block_Pattern_Categories_Registry::get_instance()->is_registered( 'ctbPattern' ) );
	}
}
