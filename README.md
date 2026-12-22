# DASTA XLSX Inspector for WordPress

[Deutsch](README.de.md) · [Check scope and interactive example](https://www.dasta-gmbh.de/en/insights/excel-inspector/)

A spreadsheet intended for a public download may still contain internal prices on a hidden sheet. Check the local copy **before** sending it to the Media Library.

1. In the dashboard open **Media → Check XLSX before upload**.
2. Select a local XLSX and click **Check locally**. The report lists the locations of hidden sheets, rows, column ranges and classic cell notes. Sheet numbers start at 1 and include hidden sheets.
3. Review what the intended audience should see. Use **Clear** to remove the selection and report. Check again after each edit. If you decide to publish, upload the reviewed copy separately.

This is a manual check on one dedicated screen. The normal Media Library, block editor, drag-and-drop, API and other upload paths remain independent. Files previously uploaded may already be accessible. An empty report cannot establish that publication is safe.

## Try it

Download [the two synthetic workbooks from DASTA GmbH](https://github.com/DASTA-GmbH/excel-inspector/tree/main/examples) to your device. Check `example.xlsx` locally. Expect row 4, column C and a note at B2 on sheet 1, plus sheet 2 marked `veryHidden`. The control `values.xlsx` has one sheet and zero findings. Rename a plain text file to end in `.xlsx` for the **Not checked** case.

## Installation

Target environment: WordPress 6.9, PHP 7.4 or newer and a current browser with JavaScript modules and `DecompressionStream('deflate-raw')`. English and German (`de_DE`) are included.

Build from this checkout with Python 3 or use the installable ZIP.

```sh
python3 build.py
```

In a test site, use **Plugins → Add Plugin → Upload Plugin** to install `dist/dasta-xlsx-inspector-0.1.0.zip`, then activate it. The ZIP contains the unminified browser source. To remove the plugin, deactivate and delete it in Plugins. It creates no settings, records or tables.

For manual updates, check [GitHub Releases](https://github.com/DASTA-GmbH/excel-inspector-wordpress/releases). The default ZIP includes a GitHub `Update URI` to prevent replacement by a similarly named directory plugin. For WordPress.org review, `python3 build.py --directory-paket` creates a second ZIP without that header or the two repository guides. It retains the plugin readme and both languages. Both variants run the same checks.

## Privacy and limits

The [Media submenu](https://developer.wordpress.org/reference/functions/add_media_page/) requires `upload_files`. The plugin [loads its scripts](https://developer.wordpress.org/reference/hooks/admin_enqueue_scripts/) only on that admin screen. It has no upload handler or external service. It sends no workbook data, stores no findings and adds no tracking or public links. WordPress and other software running on the page operate independently. Use a trusted installation.

The inspector reads conventional unencrypted XLSX files with transitional OOXML worksheets. Limits are 10 MiB input, 32 MiB expanded total, 8 MiB per archive part, 1,024 entries, 100 sheets and 5,000 findings. Large files can slow the browser. Macros, modern threaded comments, chart sheets and unsupported containers may prevent a complete check. Review the original manually if the check fails.

Only explicit hidden flags and classic note addresses are reported. Formatting tricks, formulas, names, objects, links, metadata and personal information in cell values are outside the check. The plugin never evaluates formulas, follows workbook links, edits files or removes data.

## Tests and licenses

Run `node --test tests/*.test.mjs` with Node.js 22 or later. With PHP CLI, Playwright and Chromium available, run `node tests/browser.mjs /path/to/examples` against the two workbooks above. The browser test uses simulated admin hooks, exercises both languages and checks for requests after page load. On a real site, separately verify menu access with and without upload permission and inspect the network log.

DASTA GmbH · AI-assisted implementation · [GPL-3.0-or-later](LICENSE). The browser inspector in [js/core](js/core) is Apache-2.0. This independent project is maintained separately from WordPress.
