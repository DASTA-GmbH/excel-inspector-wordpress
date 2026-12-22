=== DASTA XLSX Inspector ===
Tags: xlsx, spreadsheet, media, privacy
Requires at least: 6.9
Tested up to: 6.9
Requires PHP: 7.4
Stable tag: 0.1.0
License: GPLv3 or later
License URI: https://www.gnu.org/licenses/gpl-3.0.html

Check a local XLSX for hidden sheets, rows, columns and cell notes before uploading it separately.

== Description ==

Before publishing a spreadsheet, open Media → Check XLSX before upload. Select one workbook from your device and click Check locally. Your browser lists the locations of explicitly hidden sheets, rows, column ranges and classic cell notes.

The plugin does not upload, change or log your workbook. It adds no links to the public site. It does not intercept other upload paths. If you decide to publish, upload the reviewed copy separately. Check again after edits.

English and German (de_DE) are included. A current browser supporting JavaScript modules and DecompressionStream with deflate-raw is required.

== Installation ==

1. Install the plugin ZIP under Plugins → Add Plugin → Upload Plugin and activate it.
2. Open Media → Check XLSX before upload with an account that can upload files.

== Frequently Asked Questions ==

= Does this check every file added to the Media Library? =

No. The check runs only on the separate Media page, before you use an upload screen.

= What does an empty report mean? =

No findings in the four supported categories. Review cell contents, formulas, links, metadata and embedded objects separately. This check cannot decide whether a workbook is safe to publish.

= What if the file cannot be checked? =

Use an unencrypted XLSX up to 10 MiB. The inspector supports standard worksheets in transitional OOXML. Macros, threaded comments and unsupported formats can prevent a complete check. Review the file manually if the check fails.

== Changelog ==

= 0.1.0 =
* Initial browser-only check for a single local workbook.
