// SPDX-License-Identifier: GPL-3.0-or-later
import { inspect } from './core/index.js'

export function eligible(file) {
    return Boolean(file) && /\.xlsx$/i.test(file.name)
        && Number.isSafeInteger(file.size) && file.size > 0 && file.size <= 10 * 1024 * 1024
}

export async function check(file) {
    if (!eligible(file)) throw new Error('Unsupported file')
    const bytes = await file.arrayBuffer()
    if (bytes.byteLength !== file.size) throw new Error('Incomplete file')
    return inspect(bytes)
}
