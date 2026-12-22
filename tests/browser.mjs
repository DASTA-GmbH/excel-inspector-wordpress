// SPDX-License-Identifier: GPL-3.0-or-later
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import assert from 'node:assert/strict'
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright')
const fixtures = process.argv[2]
if (!fixtures) throw new Error('Pass the folder with example.xlsx and values.xlsx')
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM })
try {
    for (const lang of ['en_US', 'de_DE']) {
        const html = execFileSync(process.env.PHP_BIN || 'php', ['tests/render.php', lang])
        const page = await browser.newPage()
        page.setDefaultTimeout(5000)
        const extra = []
        const errors = []
        const origin = 'https://editor.example'
        const scripts = new Set(['/js/check.js', '/js/core/index.js', '/js/preflight.js'])
        let ready = false
        page.on('pageerror', e => errors.push(e.message))
        await page.route('**/*', route => {
            const req = route.request()
            const url = new URL(req.url())
            if (!ready && req.method() === 'GET' && url.origin === origin) {
                if (url.pathname === '/') return route.fulfill({ contentType: 'text/html; charset=utf-8', body: html })
                if (scripts.has(url.pathname)) {
                    return route.fulfill({ contentType: 'text/javascript', body: readFileSync('.' + url.pathname) })
                }
            }
            extra.push([req.method(), req.url()])
            return route.abort()
        })
        await page.goto(origin)
        ready = true
        const file = page.locator('#dasta-file')
        const start = page.locator('#dasta-check')
        const clear = page.locator('#dasta-clear')
        const status = page.locator('#dasta-status')
        const rows = page.locator('#dasta-findings li')
        const de = lang === 'de_DE'
        assert.equal(await page.locator('form,a').count(), 0)
        assert.equal(await start.textContent(), de ? 'Lokal prüfen' : 'Check locally')
        assert.ok(await start.isDisabled())
        for (const [sample, count] of [['example', 4], ['values', 0], ['bad', -1]]) {
            await file.setInputFiles(sample === 'bad'
                ? { name: 'broken.xlsx', mimeType: 'text/plain', buffer: Buffer.from('broken') }
                : join(fixtures, sample + '.xlsx'))
            assert.equal(await rows.count(), 0)
            assert.ok(await start.isEnabled())
            await start.click()
            await page.waitForFunction(() => !document.getElementById('dasta-check').disabled)
            const message = await status.textContent()
            if (count < 0) assert.ok(message.startsWith(de ? 'Nicht geprüft.' : 'Not checked.'))
            else assert.ok(message.endsWith((de ? 'Fundstellen ' : 'Findings ') + count))
            assert.equal(await rows.count(), Math.max(count, 0))
            if (count === 4) {
                assert.deepEqual((await rows.allTextContents()).map(x => x.split(' ').pop()).sort(),
                    ['4', 'B2', 'C:C', 'veryHidden'])
            }
        }
        await file.setInputFiles({ name: 'oversize.xlsx', mimeType: 'text/plain', buffer: Buffer.alloc(10485761) })
        assert.ok(await start.isDisabled())
        await file.setInputFiles(join(fixtures, 'example.xlsx'))
        await page.evaluate(() => {
            const input = document.getElementById('dasta-file')
            const original = input.files[0].arrayBuffer.bind(input.files[0])
            input.files[0].arrayBuffer = () => new Promise(resolve => {
                window.finishReading = () => resolve(original())
            })
        })
        await start.click()
        await clear.click()
        await page.evaluate(() => window.finishReading())
        await page.waitForTimeout(100)
        assert.ok(await start.isDisabled())
        assert.equal(await file.inputValue(), '')
        assert.equal(await rows.count(), 0)
        assert.deepEqual(extra, [])
        assert.deepEqual(errors, [])
        console.log(lang, browser.version(), 'preflight and reset passed, zero requests after load')
        await page.close()
    }
} finally {
    await browser.close()
}
