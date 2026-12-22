// SPDX-License-Identifier: GPL-3.0-or-later
import test from 'node:test'
import assert from 'node:assert/strict'
import { check, eligible } from '../js/check.js'

test('One XLSX up to 10 MiB', () => {
    assert.equal(eligible({ name: 'Prices.XLSX', size: 10 * 1024 * 1024 }), true)
    assert.equal(eligible(null), false)
    for (const size of [0, -1, 0.1, null, 10 * 1024 * 1024 + 1]) {
        assert.equal(eligible({ name: 'Prices.xlsx', size }), false)
    }
})

test('Not a workbook or too large, no read', async () => {
    let calls = 0
    const arrayBuffer = () => { calls++ }
    for (const [name, size] of [['old.xls', 1], ['new.xlsx.exe', 1], ['large.xlsx', 10485761]]) {
        await assert.rejects(check({ name, size, arrayBuffer }), /Unsupported file/)
    }
    assert.equal(calls, 0)
})

test('Fail closed on unreadable, incomplete and malformed files', async () => {
    const file = { name: 'data.xlsx', size: 3 }
    await assert.rejects(check({ ...file, arrayBuffer: async () => { throw Error('unreadable') } }), /unreadable/)
    await assert.rejects(check({ ...file, arrayBuffer: () => new ArrayBuffer(2) }), /Incomplete file/)
    await assert.rejects(check({ ...file, arrayBuffer: () => new ArrayBuffer(3) }), /Unsupported/)
})
