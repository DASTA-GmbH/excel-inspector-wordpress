<?php
/**
 * Plugin Name: DASTA XLSX Inspector
 * Plugin URI: https://github.com/DASTA-GmbH/excel-inspector-wordpress
 * Description: Check a local XLSX for hidden sheets, rows, columns and cell notes before uploading it separately.
 * Version: 0.1.0
 * Requires at least: 6.9
 * Requires PHP: 7.4
 * Author: DASTA GmbH
 * License: GPL v3 or later
 * License URI: https://www.gnu.org/licenses/gpl-3.0.html
 * Update URI: https://github.com/DASTA-GmbH/excel-inspector-wordpress
 * Text Domain: dasta-xlsx-inspector
 * Domain Path: /languages
 *
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

namespace Dasta\XlsxInspector;

defined( 'ABSPATH' ) || exit;

add_action( 'admin_menu', __NAMESPACE__ . '\\register_page' );

function register_page() {
    $title = __( 'Check XLSX before upload', 'dasta-xlsx-inspector' );
    $hook  = add_media_page( $title, $title, 'upload_files', 'dasta-xlsx-inspector', __NAMESPACE__ . '\\render_page' );
    if ( ! $hook ) {
        return;
    }
    add_action(
        'admin_enqueue_scripts',
        static function ( $page ) use ( $hook ) {
            if ( $hook === $page && current_user_can( 'upload_files' ) ) {
                wp_enqueue_script_module(
                    'dasta-xlsx-inspector',
                    plugins_url( 'js/preflight.js', __FILE__ ),
                    array(),
                    '0.1.0'
                );
            }
        }
    );
}

function render_page() {
    if ( ! current_user_can( 'upload_files' ) ) {
        wp_die( esc_html__( 'You cannot upload files.', 'dasta-xlsx-inspector' ), '', array( 'response' => 403 ) );
    }
    $messages = array(
        'ready'   => __( 'Choose one XLSX from your device.', 'dasta-xlsx-inspector' ),
        'pending' => __( 'Ready for a local check. No file has been uploaded.', 'dasta-xlsx-inspector' ),
        'busy'    => __( 'Checking the selected workbook…', 'dasta-xlsx-inspector' ),
        'invalid' => __( 'Not checked. Select one nonempty XLSX up to 10 MiB.', 'dasta-xlsx-inspector' ),
        'failed'  => __( 'Not checked. The workbook is unreadable, unsupported or exceeds a check limit.', 'dasta-xlsx-inspector' ),
        'sheets'  => __( 'Sheets', 'dasta-xlsx-inspector' ),
        'total'   => __( 'Findings', 'dasta-xlsx-inspector' ),
        'number'  => __( 'Sheet', 'dasta-xlsx-inspector' ),
        'sheet'   => __( 'Hidden sheet', 'dasta-xlsx-inspector' ),
        'row'     => __( 'Hidden row', 'dasta-xlsx-inspector' ),
        'columns' => __( 'Hidden columns', 'dasta-xlsx-inspector' ),
        'note'    => __( 'Cell note', 'dasta-xlsx-inspector' ),
    );
    ?>
    <div class="wrap" id="dasta-xlsx" data-messages="<?php echo esc_attr( wp_json_encode( $messages ) ); ?>">
        <h1><?php esc_html_e( 'Check XLSX before upload', 'dasta-xlsx-inspector' ); ?></h1>
        <div class="card">
            <p><?php esc_html_e( 'This page checks a local copy in your browser. It never uploads the file. Other upload paths run independently.', 'dasta-xlsx-inspector' ); ?></p>
            <p id="dasta-scope"><?php esc_html_e( 'Checks hidden sheets, rows, columns and classic cell notes. Sheet numbers include hidden sheets.', 'dasta-xlsx-inspector' ); ?></p>
            <p><label for="dasta-file"><strong><?php esc_html_e( 'XLSX file (up to 10 MiB)', 'dasta-xlsx-inspector' ); ?></strong></label></p>
            <input id="dasta-file" type="file" accept=".xlsx" aria-describedby="dasta-scope" disabled>
            <p>
                <button id="dasta-check" class="button button-primary" type="button" disabled><?php esc_html_e( 'Check locally', 'dasta-xlsx-inspector' ); ?></button>
                <button id="dasta-clear" class="button" type="button" disabled><?php esc_html_e( 'Clear', 'dasta-xlsx-inspector' ); ?></button>
            </p>
            <p id="dasta-status" role="status"><?php esc_html_e( 'Not checked. A current browser with JavaScript is required.', 'dasta-xlsx-inspector' ); ?></p>
            <ul id="dasta-findings" class="ul-disc"></ul>
            <p><?php esc_html_e( 'An empty report does not establish that publishing is safe. Review all contents, check again after edits and upload the reviewed copy separately if appropriate.', 'dasta-xlsx-inspector' ); ?></p>
        </div>
    </div>
    <?php
}
