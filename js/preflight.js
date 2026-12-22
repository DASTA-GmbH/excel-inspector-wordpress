// SPDX-License-Identifier: GPL-3.0-or-later
import { check, eligible } from './check.js'

const panel = document.getElementById('dasta-xlsx')
const t = JSON.parse(panel.dataset.messages)
const file = panel.querySelector('#dasta-file')
const start = panel.querySelector('#dasta-check')
const clear = panel.querySelector('#dasta-clear')
const status = panel.querySelector('#dasta-status')
const findings = panel.querySelector('#dasta-findings')
let revision = 0

function update() {
    revision++
    findings.replaceChildren()
    const selected = file.files.length > 0
    start.disabled = file.files.length !== 1 || !eligible(file.files[0])
    clear.disabled = !selected
    status.textContent = !selected ? t.ready : start.disabled ? t.invalid : t.pending
}

function reset() {
    file.value = ''
    update()
}

file.addEventListener('change', update)
clear.addEventListener('click', () => {
    reset()
    file.focus()
})
window.addEventListener('pagehide', reset)
start.addEventListener('click', async () => {
    const current = ++revision
    start.disabled = true
    status.textContent = t.busy
    findings.replaceChildren()
    try {
        const result = await check(file.files[0])
        // A subsequent selection or reset invalidates the previous result.
        if (current !== revision) return
        const rows = document.createDocumentFragment()
        for (const { sheet, location, kind } of result.findings) {
            const row = document.createElement('li')
            row.textContent = t.number + ' ' + sheet + ' · ' + t[kind] + ' ' + location
            rows.append(row)
        }
        findings.append(rows)
        status.textContent = t.sheets + ' ' + result.sheets + ' · ' + t.total + ' ' + result.findings.length
    } catch {
        if (current === revision) status.textContent = t.failed
    } finally {
        if (current === revision) start.disabled = false
    }
})

reset()
file.disabled = false
