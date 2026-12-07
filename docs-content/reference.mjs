export const referenceSections = [
  {
    id: 'reference',
    eyebrow: 'Reference',
    title: 'Reference and troubleshooting',
    description: 'Keyboard access, safety behavior, support boundaries, and practical fixes for common issues.',
    topics: [
      {
        slug: 'reference-troubleshooting', kind: 'Reference', minutes: '8 min read',
        title: 'Keyboard access, safety, and troubleshooting',
        summary: 'Keyboard interaction expectations, destructive-action behavior, format limitations, and what to do when search or workbook operations do not behave as expected.',
        related: ['getting-started', 'workspace-search', 'power-tools'],
        body: `
<p class="doc-intro">Use this reference when you need exact safety behavior, accessibility expectations, or a practical troubleshooting path.</p>
<h2 id="keyboard">Keyboard and accessibility</h2>
<table class="doc-table"><thead><tr><th>Area</th><th>Behavior</th></tr></thead><tbody>
<tr><td>Workbook tabs</td><td>Tab controls expose accessible names. Overflow filtering supports keyboard focus and Enter activation for the first match.</td></tr>
<tr><td>Collapse strips</td><td>Sidebar collapse/expand strips are real keyboard-focusable controls, not decorative hit areas.</td></tr>
<tr><td>Dialogs and menus</td><td>Escape closes transient UI where appropriate. Menus preserve keyboard navigation and visible focus.</td></tr>
<tr><td>Search results</td><td>Rows are actionable controls; file groups expose expanded/collapsed state through accessible attributes.</td></tr>
<tr><td>Tooltips</td><td>XLTab shows rich tooltips quickly and avoids duplicate tooltips on controls that already provide one.</td></tr>
</tbody></table>
<h2 id="safety-matrix">Safety matrix</h2>
<table class="doc-table"><thead><tr><th>Feature</th><th>Writes to source?</th><th>Safety behavior</th></tr></thead><tbody>
<tr><td>Search across files</td><td>No</td><td>Opens read-only evidence views; source scan is read-only.</td></tr>
<tr><td>Open-workbook search</td><td>No for search; yes only for explicit replace</td><td>Replace is explicit and scoped to open-workbook matches.</td></tr>
<tr><td>Workbook diff</td><td>No</td><td>Dedicated inspection workspace.</td></tr>
<tr><td>Compare columns</td><td>No</td><td>Non-destructive report workbook; source data is rechecked before the report opens.</td></tr>
<tr><td>Batch conversion / combine / split</td><td>No source overwrite</td><td>New output files are created.</td></tr>
<tr><td>Data cleanup</td><td>Yes, in the selected scope</td><td>Configure → preview → apply; narrowest scope recommended.</td></tr>
<tr><td>Sheet deletion</td><td>Yes</td><td>Destructive confirmation; preview carefully and keep backups.</td></tr>
</tbody></table>
<h2 id="formats">Format boundary</h2>
<p>XLTab's dependable editing target is modern spreadsheet content, especially <code>.xlsx</code>/<code>.xlsm</code> data work. CSV is flat values. Legacy binary <code>.xls</code> can be useful for search, but conversion is recommended before editing. Macros/VBA are not executed. Pivot tables, charts, Power Query, printing, and specialized Excel behaviors are not claimed as perfect parity.</p>
<h2 id="troubleshooting">Troubleshooting</h2>
<h3>Search finds nothing</h3>
<ol class="steps">
<li>Check whether you are using open-workbook search or Search across files. Open-workbook search only scans open tabs.</li>
<li>Disable Match case temporarily.</li>
<li>If regex is enabled, test a simple literal query or correct the regex.</li>
<li>For Search across files, verify the root path and file patterns.</li>
<li>Remember that hidden, protected, or unsupported file structures may limit interpretation.</li>
</ol>
<h3>A jump does not reveal the expected cell</h3>
<p>The row may be hidden by filtering, the file may have changed since the scan, or the evidence tab may be read-only. Re-run or refine the search and use an editable workbook when you intentionally need to change worksheet state.</p>
<h3>A cloud-backed workbook stays waiting or fails to open</h3>
<p>Files stored in OneDrive, iCloud, Dropbox, or similar providers may need to be downloaded before any spreadsheet app can read them. XLTab shows when it is waiting for file data. If the file does not become available within a reasonable waiting period, XLTab fails that file with an actionable error instead of stalling the batch forever. Make the file available offline in the cloud provider, or restore sync/sign-in, then retry. You can cancel a waiting file without blocking other files.</p>
<h3>A power tool refuses to preview</h3>
<p>Read the validation message literally. Common causes are missing selections, wrong scope, unavailable folder workspace, incompatible files, invalid regex/pattern input, or output conflicts. Preview refusal is a protective behavior.</p>
<h3>A conversion or export looks incomplete</h3>
<p>Check whether the target format can represent the missing feature. CSV cannot represent multiple sheets, formatting, comments, images, merged structure, or formulas as workbook objects. Use xlsx output where structure matters.</p>
<h2 id="support">Support and feedback</h2>
<p>Use the <a href="https://github.com/nimansoftware/xltab-site/issues">XLTab support issue tracker</a> for defects and feature requests. Include the XLTab version, workbook type, exact operation, expected/actual behavior, and whether the file contains sensitive data. Do not attach confidential workbooks unless you are authorized to share them.</p>
<div class="callout success"><b>Documentation freshness.</b> This documentation was updated for XLTab 1.15.0. Feature pages are aligned with optional session restore, hierarchical file-search results, automatic background-workbook comparison loading, conditional search-result file filtering, folder/results sidebar switching, per-context clock-triggered search recents, user-controlled diff header-row mode, cancellable open-workbook replacement, bounded broad-search evidence, responsive large power-tool changes, remembered Tools sheet selections, per-sheet diff place keeping, rich Compare columns previews, cross-workbook Navigator column targeting, workflow-ordered power tools, resizable sidebars, focus mode, direct folder batch opening, aggregated open progress, and explicit search-results close behavior.</div>`
      }
    ]
  }
]
