"""Build the installable plugin ZIP with no network or PHP dependencies."""
# SPDX-License-Identifier: GPL-3.0-or-later
import argparse
import re
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument(
    '--directory-paket', action='store_true',
    help='Prepare the WordPress.org review ZIP without the GitHub Update URI.',
)
args = parser.parse_args()
root = Path(__file__).resolve().parent
slug = 'dasta-xlsx-inspector'
entry = slug + '.php'
version = re.search(r'Version: (\d+\.\d+\.\d+)', (root / entry).read_text()).group(1)
files = [
    entry, 'js/core/LICENSE', 'js/core/index.js', 'js/check.js', 'js/preflight.js',
    'languages/dasta-xlsx-inspector-de_DE.l10n.php', 'LICENSE', 'readme.txt',
]
if not args.directory_paket:
    files.extend(['README.md', 'README.de.md'])
variant = '-directory' if args.directory_paket else ''
dest = root / 'dist' / f'{slug}{variant}-{version}.zip'
dest.parent.mkdir(exist_ok=True)
with ZipFile(dest, 'w') as archive:
    for name in files:
        item = ZipInfo(f'{slug}/{name}')
        item.external_attr = 0o100644 << 16
        content = (root / name).read_bytes()
        if args.directory_paket and name == entry:
            content, count = re.subn(rb'(?m)^ \* Update URI: [^\r\n]+\r?\n', b'', content)
            if count != 1:
                raise ValueError('Expected exactly one Update URI header')
        archive.writestr(item, content, compress_type=ZIP_DEFLATED)
with ZipFile(dest) as archive:
    assert archive.testzip() is None
    assert len(archive.namelist()) == len(files)
print(dest.name)
