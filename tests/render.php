<?php
// SPDX-License-Identifier: GPL-3.0-or-later
// CLI only. Simulate the WordPress hooks used by the plugin.
if ( PHP_SAPI !== 'cli' ) {
    exit;
}
define( 'ABSPATH', __DIR__ );
$catalog = require __DIR__ . '/../languages/dasta-xlsx-inspector-de_DE.l10n.php';
$de = 'de_DE' === ( $argv[1] ?? '' );
$allowed = true;
$actions = array();
$enqueued = array();

function verify( $ok ) {
    if ( ! $ok ) {
        throw new RuntimeException( 'Unexpected plugin behavior.' );
    }
}
function add_action( $name, $callable ) {
    $GLOBALS['actions'][ $name ] = $callable;
}
function plugin_basename( $file ) { return basename( $file ); }
function load_plugin_textdomain() {}
function __( $key, $domain ) {
    verify( 'dasta-xlsx-inspector' === $domain );
    verify( isset( $GLOBALS['catalog']['messages'][ $key ] ) );
    return $GLOBALS['de'] ? $GLOBALS['catalog']['messages'][ $key ] : $key;
}
function esc_attr( $value ) { return htmlspecialchars( $value, ENT_QUOTES, 'UTF-8' ); }
function esc_html__( $key, $domain ) { return esc_attr( __( $key, $domain ) ); }
function esc_html_e( $key, $domain ) { echo esc_html__( $key, $domain ); }
function wp_json_encode( $value ) { return json_encode( $value ); }
function wp_die( $message, $title, $args ) { throw new RuntimeException( $message, $args['response'] ); }
function current_user_can( $cap ) { return $GLOBALS['allowed'] && 'upload_files' === $cap; }
function add_media_page( $title, $menu, $cap, $slug, $callback ) {
    verify( 'upload_files' === $cap && 'dasta-xlsx-inspector' === $slug );
    $GLOBALS['render'] = $callback;
    return 'media_page_' . $slug;
}
function plugins_url( $path ) { return '/' . $path; }
function wp_enqueue_script_module( $id, $url ) { $GLOBALS['enqueued'][] = $url; }

require __DIR__ . '/../dasta-xlsx-inspector.php';
verify( array_keys( $actions ) === array( 'admin_menu' ) );
$actions['admin_menu']();
$enqueue = $actions['admin_enqueue_scripts'];
$enqueue( 'upload.php' );
$allowed = false;
$enqueue( 'media_page_dasta-xlsx-inspector' );
verify( empty( $enqueued ) );
try {
    $render();
    throw new RuntimeException( 'Permission check missing.' );
} catch ( RuntimeException $error ) {
    verify( 403 === $error->getCode() );
}
$allowed = true;
$enqueue( 'media_page_dasta-xlsx-inspector' );
verify( array( '/js/preflight.js' ) === $enqueued );
$render();
echo '<script type="module" src="/js/preflight.js"></script>';
