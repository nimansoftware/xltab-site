export const powerSections = [
  {
    id: 'power-tools',
    eyebrow: 'Power tools',
    title: 'Power tools',
    description: 'Commercial-grade batch operations with explicit scope, preview, cancellation, and conservative overwrite behavior.',
    topics: [
      {
        slug: 'power-tools', kind: 'Overview', minutes: '8 min read',
        title: 'Power tools overview',
        summary: 'Understand tool scopes, the configure → preview → apply workflow, progress/cancel behavior, output files, and destructive-action safeguards.',
        related: ['workbook-inventory-export', 'sheet-manager', 'data-cleanup'],
        body: `
<p class="doc-intro">Power tools are controlled batch operations. They are built around a consistent contract: choose a tool, choose its scope, configure options, preview what will happen, then apply with visible progress and a clear result summary.</p>
<figure class="doc-media frame"><img src="../assets/p/power-tools.webp" width="1400" height="757" loading="lazy" decoding="async" alt="XLTab Tools dialog showing searchable power-tool list and scope selection" /><figcaption>The Tools dialog is searchable and always shows the operation scope before preview.</figcaption></figure>
<p>The tool list is ordered by common workflow: Search across files, Compare columns, Duplicate rows, Export sheets as CSV, Sheet manager, and Data cleanup appear first; the remaining specialized tools follow. The search field remains the fastest way to jump directly to any tool. When a tool offers sheet checkboxes, XLTab remembers those selections if you close and reopen Tools before quitting XLTab; they are not persisted after the app closes. Where range gestures are offered, drag from a checkbox to paint adjacent rows or click one checkbox and Shift-click another to apply the same setting to the inclusive range.</p>
<h2 id="workflow">The standard workflow</h2>
<ol class="steps">
<li>Open <b>Tools</b> from the titlebar.</li>
<li>Choose an operation from the list or search for it by name.</li>
<li>Review the operation description and its destructive/non-destructive label.</li>
<li>Choose the available scope: active workbook, all open workbooks, selected range, current sheet, or folder workspace depending on the tool.</li>
<li>Configure options and choose <b>Preview</b>.</li>
<li>Inspect the preview summary and affected files/sheets/ranges.</li>
<li>Apply only when the preview matches your intent.</li>
</ol>
<h2 id="preview">Why preview matters</h2>
<p>Preview is not a decorative step. It calculates the operation plan before writes occur. Use it to catch wrong scopes, missing selections, incompatible worksheets, unexpected counts, or output naming problems. If preview cannot produce a meaningful plan, XLTab reports validation or capability errors instead of applying partial guesses.</p>
<h2 id="scope">Scopes</h2>
<table class="doc-table"><thead><tr><th>Scope</th><th>Meaning</th><th>Typical tools</th></tr></thead><tbody>
<tr><td>Selected range</td><td>The current selection in the active sheet.</td><td>Data cleanup, export selected range, advanced selection follow-up.</td></tr>
<tr><td>Current sheet</td><td>The populated range of the active worksheet.</td><td>Data cleanup, formula tools, merge rows.</td></tr>
<tr><td>Active workbook</td><td>All relevant sheets in the currently active workbook.</td><td>Inventory, export, sheet manager, formula scan.</td></tr>
<tr><td>All open workbooks</td><td>The explicit batch of open workbook tabs; sheet checkboxes can narrow participating sheets where the tool exposes them.</td><td>Sheet manager, data cleanup, formula scan, and combine operations.</td></tr>
<tr><td>Folder workspace</td><td>Files in the currently opened folder workspace.</td><td>Batch conversion and combine-oriented workflows.</td></tr>
<tr><td>Open workbook comparison</td><td>Two independent workbook, sheet, and column selections chosen inside the tool.</td><td>Compare columns.</td></tr>
</tbody></table>
<h2 id="safety">Safety model</h2>
<ul class="check-list">
<li>Batch outputs never overwrite source files. If output files already exist, the optional overwrite checkbox applies only to those outputs — never to inputs.</li>
<li>Tools declare whether they are destructive or non-destructive.</li>
<li>Row and worksheet deletion-style operations show a stronger confirmation treatment.</li>
<li>Progress remains visible for batch operations and cancellation is honored promptly.</li>
<li>Large workbook changes are applied in manageable batches so typing, scrolling, tab switching, and cancellation controls stay available while the tool works.</li>
<li>Cancellation rolls back completed change batches where XLTab can do so reliably; when complete rollback is not guaranteed, the result message says what happened instead of implying the operation was atomic.</li>
<li>Result summaries surface successes, warnings, skips, and failures rather than reporting a blanket success.</li>
</ul>
<figure class="doc-media frame"><img src="../assets/p/power-tools-detail.webp" width="1400" height="859" loading="lazy" decoding="async" alt="Detailed power tool configuration with scope and operation options" /><figcaption>Each tool exposes only relevant options and explains what the selected action will do.</figcaption></figure>
<h2 id="outputs">Output behavior</h2>
<p>Operations that produce files create new outputs with explicit names rather than replacing inputs. CSV-oriented operations write values; they do not preserve workbook-only structure such as formatting, comments, multiple sheets in one file, or embedded images. Operations that edit the active workbook use the current workbook as the target and remain subject to the normal save/dirty-tab workflow.</p>
<h2 id="tool-index">Tool index</h2>
<table class="doc-table"><thead><tr><th>Tool</th><th>Use it for</th><th>Guide</th></tr></thead><tbody>
<tr><td>Workbook inventory</td><td>Read-only audit of sheets, usage, formulas, merges, and hidden state.</td><td><a href="workbook-inventory-export.html">Inventory & export</a></td></tr>
<tr><td>Export selected range</td><td>CSV values or a new xlsx containing just the selection.</td><td><a href="workbook-inventory-export.html">Inventory & export</a></td></tr>
<tr><td>Compare columns</td><td>Review overlap and extras across sheets or open workbooks with per-side statistics.</td><td><a href="compare-columns.html">Compare columns</a></td></tr>
<tr><td>Export sheets as CSV</td><td>One CSV per worksheet in the active workbook.</td><td><a href="workbook-inventory-export.html">Inventory & export</a></td></tr>
<tr><td>Batch convert files</td><td>Convert folder workspace files to xlsx or CSV without overwriting sources.</td><td><a href="workbook-inventory-export.html">Inventory & export</a></td></tr>
<tr><td>Combine workbooks</td><td>Copy sheets or append compatible rows into a combined output.</td><td><a href="combine-split.html">Combine & split</a></td></tr>
<tr><td>Split workbook</td><td>One file/sheet per sheet or split rows by key.</td><td><a href="combine-split.html">Combine & split</a></td></tr>
<tr><td>Sheet manager</td><td>Inventory, sort, rename, copy, hide, delete blank/hidden sheets, freeze, index.</td><td><a href="sheet-manager.html">Sheet manager</a></td></tr>
<tr><td>Data cleanup</td><td>Trim, case, affixes, extraction, conversion, fill, split, signs, rounding.</td><td><a href="data-cleanup.html">Data cleanup</a></td></tr>
<tr><td>Merge/combine rows</td><td>Merge cell text or group rows by keys using aggregations.</td><td><a href="merge-advanced-selection.html">Merge & selection</a></td></tr>
<tr><td>Advanced selection/filter</td><td>Select or isolate rows by content, type, dates, formatting, or visible cells.</td><td><a href="merge-advanced-selection.html">Merge & selection</a></td></tr>
<tr><td>Formula productivity</td><td>Scan errors/dependencies, exact-copy formulas, convert formulas/text, visible-only calculations.</td><td><a href="formula-tools.html">Formula productivity</a></td></tr>
</tbody></table>`
      },
      {
        slug: 'workbook-inventory-export', kind: 'Tool guide', minutes: '8 min read',
        title: 'Inventory, export, and batch conversion',
        summary: 'Audit workbooks read-only, export selected ranges or sheets, and convert folder-workspace files without overwriting sources.',
        related: ['power-tools', 'combine-split', 'workspace-search'],
        body: `
<p class="doc-intro">Inventory and export tools answer two common needs: “what is inside these files?” and “how do I get a safe, focused copy of the data out?”</p>
<h2 id="inventory">Workbook inventory</h2>
<p><b>Use it when:</b> you need a read-only report of workbook structure before cleanup, migration, combining, or review.</p>
<ol class="steps">
<li>Open <b>Tools → Workbook inventory</b>.</li>
<li>Choose <b>Active workbook</b> or <b>Folder workspace</b> scope.</li>
<li>Preview the report. For an active workbook, applying opens the inventory report in a new tab. For a folder workspace, closed files remain read-only and inventory workbooks are written to the selected output folder.</li>
</ol>
<p>The inventory summarizes sheets, usage, formulas, merges, and hidden state in a purpose-built inventory workbook. It is non-destructive and does not modify source workbooks. Folder-scope output filenames are disambiguated when duplicate workbook basenames would collide.</p>
<h2 id="selected-range">Export selected range</h2>
<p><b>Use it when:</b> a small table or region needs to leave the workbook without copying an entire sheet manually.</p>
<table class="doc-table"><thead><tr><th>Option</th><th>Behavior</th></tr></thead><tbody>
<tr><td>CSV values</td><td>Writes plain values suitable for exchange with other tools. Formatting and workbook-only metadata are intentionally not represented.</td></tr>
<tr><td>New xlsx</td><td>Creates a workbook containing the selected range, preserving more workbook structure where possible.</td></tr>
</tbody></table>
<div class="callout"><b>Prerequisite.</b> Make a real cell/range selection before preview. If the selection is missing or unusable, validation explains that instead of exporting the wrong region.</div>
<h2 id="csv-sheets">Export sheets as CSV</h2>
<p><b>Use it when:</b> downstream systems need one flat file per worksheet. XLTab writes each worksheet in the active workbook to a separate CSV output. Hidden rows and columns are included. CSV contains no formatting; use the <b>Formula export</b> choice to write cached/display values or literal formula text such as <code>=SUM(A1:A3)</code>.</p>
<h2 id="batch-convert">Batch convert files</h2>
<p><b>Use it when:</b> a folder workspace contains files that need standardized <code>.xlsx</code> or CSV outputs.</p>
<ol class="steps">
<li>Open the folder workspace containing the input files.</li>
<li>Open <b>Tools → Batch convert files</b>.</li>
<li>Choose <b>CSV</b> or <b>XLSX</b>, plus whether formula export uses values or formula text.</li>
<li>Choose the required output folder. Existing output files are skipped unless you explicitly enable output overwrite.</li>
<li>Preview the file list, conflicts, and conversion capability.</li>
<li>Apply and monitor progress. Source files are never overwritten.</li>
</ol>
<h2 id="edge-cases">Edge cases</h2>
<ul class="check-list">
<li>CSV is a flat value format; multiple sheets cannot be represented in one CSV.</li>
<li>Legacy or unsupported workbook structures may be skipped or reported rather than guessed.</li>
<li>Output filename collisions are handled conservatively rather than silently replacing existing files.</li>
<li>Use <a href="workspace-search.html">Search across files</a> first when you do not yet know which files in a large folder matter.</li>
</ul>`
      },
      {
        slug: 'compare-columns', kind: 'Tool guide', minutes: '7 min read',
        title: 'Compare columns across sheets and workbooks',
        summary: 'Find overlap and extra values between two columns using real header dropdowns, rich preview statistics, sample values, and a non-destructive report workbook.',
        related: ['power-tools', 'workbook-diff', 'data-cleanup'],
        body: `
<p class="doc-intro">Compare columns answers the common spreadsheet question normally handled with XLOOKUP, MATCH, or COUNTIF: which values exist in both columns, which exist only on the left, and which exist only on the right?</p>
<h2 id="when">When to use it</h2>
<ul class="check-list">
<li>Compare customer, employee, invoice, SKU, or email lists across two exports.</li>
<li>Check whether records in one sheet are present in another sheet.</li>
<li>Identify missing or extra values before migration, reconciliation, or audit review.</li>
<li>Compare two sheets in one workbook or sheets in two different open workbooks.</li>
</ul>
<h2 id="configure">Configure the comparison</h2>
<ol class="steps">
<li>Open the workbook or workbooks containing the columns.</li>
<li>Open <b>Tools → Compare columns</b>.</li>
<li>Choose the left workbook and sheet, then pick the column from a dropdown populated with the sheet's real used columns and row-1 headers.</li>
<li>Choose the right workbook, sheet, and column the same way. They may point to the same workbook but not to the exact same sheet and column.</li>
<li>Review the matching rules, then choose <b>Preview</b>.</li>
</ol>
<h2 id="matching">Matching rules</h2>
<table class="doc-table"><thead><tr><th>Rule</th><th>Default</th><th>Behavior</th></tr></thead><tbody>
<tr><td>Treat first row as headers</td><td>On</td><td>Row 1 is skipped on both sides. Turn it off when row 1 is real data.</td></tr>
<tr><td>Trim leading/trailing whitespace</td><td>On</td><td>Leading and trailing whitespace does not prevent otherwise equal text from matching.</td></tr>
<tr><td>Case-sensitive comparison</td><td>Off</td><td>Text matching is case-insensitive unless you enable this option.</td></tr>
<tr><td>Type-aware values</td><td>Always</td><td>Text, numbers, and booleans remain distinct types; text <code>001</code> is not automatically equal to number <code>1</code>.</td></tr>
<tr><td>Blank cells</td><td>Ignored</td><td>Blanks are counted in the summary but never match each other as values.</td></tr>
<tr><td>Formula cells</td><td>Cached values</td><td>Cached/displayed results are compared where available. Formula cells without cached results are counted and disclosed rather than silently treated as blank matches.</td></tr>
</tbody></table>
<h2 id="preview">Preview overlap, extras, and column quality</h2>
<p>Preview analyzes each selected column once and summarizes overlap size, distinct extra values in the left column, and distinct extra values in the right column, with sample values for both extra groups. Per-side cards report rows examined, distinct values, single-occurrence values, blanks ignored, uncached formula cells, and text/number/boolean composition. Repeated occurrences are grouped rather than expanded into pairwise output. Changing either side or a matching option requires a fresh preview.</p>
<h2 id="report">Open the report</h2>
<p><b>Open report</b> creates a new unsaved report workbook with four sheets:</p>
<table class="doc-table"><thead><tr><th>Sheet</th><th>Contents</th></tr></thead><tbody>
<tr><td><b>Summary</b></td><td>Compared columns, rows examined, blanks ignored, headers skipped, occurrence and distinct-value counts, duplicate occurrence counts, matching rules, warnings, and truncation state.</td></tr>
<tr><td><b>Matches</b></td><td>Distinct values present on both sides, with left/right counts and row references.</td></tr>
<tr><td><b>Left only</b></td><td>Distinct values present only in the left column.</td></tr>
<tr><td><b>Right only</b></td><td>Distinct values present only in the right column.</td></tr>
</tbody></table>
<p>Report detail is limited to 10,000 distinct values per category so very large comparisons remain readable and responsive. Summary counts remain exact even when detail rows are truncated. Row references are compacted when a value occurs many times.</p>
<h2 id="safety">Safety and freshness</h2>
<ul class="check-list">
<li>The operation is non-destructive. It does not edit or mark either source workbook dirty.</li>
<li>Before opening the report, XLTab verifies that the exact compared column data still matches the preview. If either compared column changed, closed, or became unavailable, XLTab asks for a fresh preview instead of opening stale results.</li>
<li>Hidden rows and columns are included in comparison data; the MVP report does not annotate hiddenness per matched value.</li>
</ul>
<h2 id="limitations">Current limitations</h2>
<p>The first version intentionally does not provide fuzzy matching, multi-column composite keys, loose numeric-text coercion, closed-file folder comparison, or source-row highlighting. Those are possible follow-up workflows, but the current tool prioritizes accurate matching, manageable output, and responsive cancellation.</p>`
      },
      {
        slug: 'combine-split', kind: 'Tool guide', minutes: '8 min read',
        title: 'Combine and split workbooks',
        summary: 'Combine open workbooks by copying sheets or appending rows, and split one workbook by sheet or key values into safe new outputs.',
        related: ['power-tools', 'workbook-inventory-export', 'sheet-manager'],
        body: `
<p class="doc-intro">Combine and split operations restructure workbook data at scale. They are ideal for monthly files, regional exports, department worksheets, and audit packet preparation.</p>
<h2 id="combine">Combine workbooks</h2>
<p><b>Use it when:</b> several workbooks need to become one consolidated output.</p>
<figure class="doc-media frame"><img src="../assets/p/tools-combine.webp" width="1400" height="900" loading="lazy" decoding="async" alt="Combine workbooks tool showing all-open-workbooks scope and three combine modes" /><figcaption>Combine runs across the explicit open-workbook batch, with sheet-level selection available before preview.</figcaption></figure>
<table class="doc-table"><thead><tr><th>Mode</th><th>Behavior</th><th>Best for</th></tr></thead><tbody>
<tr><td><b>Preserve one sheet per source sheet</b></td><td>Copies each selected worksheet into a combined workbook.</td><td>Keeping source sheets distinct.</td></tr>
<tr><td><b>Append same-named sheets</b></td><td>Vertically appends sheets grouped by the same worksheet name.</td><td>Monthly or regional exports with consistent sheet names.</td></tr>
<tr><td><b>Append all sheets vertically</b></td><td>Appends all selected sheets into one combined sheet.</td><td>Creating one table from matching column layouts.</td></tr>
</tbody></table>
<p>For append modes, optional <b>source file/sheet columns</b> identify where rows came from. Use provenance for auditability whenever the combined output will be reviewed or shared. The <b>Sheets to combine</b> disclosure lets you exclude individual worksheets before preview.</p>
<p>Combined output opens as a new unsaved tab. Append modes adjust local relative formula references for their appended position; cross-sheet and cross-workbook references are copied unchanged and may need review. Charts, tables, pivot artifacts, external links, embedded images, and other floating objects are not copied by combine operations.</p>
<ol class="steps">
<li>Open the source workbooks as tabs. Combine works on the explicit <b>All open workbooks</b> scope, not on closed folder-workspace files.</li>
<li>Open <b>Tools → Combine workbooks</b>.</li>
<li>Choose the combine mode and provenance behavior.</li>
<li>Preview sheet matches, incompatible layouts, and output naming.</li>
<li>Apply and inspect the new output. Inputs remain unchanged.</li>
</ol>
<h2 id="split">Split workbook</h2>
<p><b>Use it when:</b> one workbook needs to become multiple files/sheets, or one large table needs to be partitioned by a key.</p>
<figure class="doc-media frame"><img src="../assets/p/tools-split.webp" width="1400" height="900" loading="lazy" decoding="async" alt="Split workbook tool showing split modes filename pattern and output folder options" /><figcaption>Split modes expose output naming and overwrite behavior before preview.</figcaption></figure>
<table class="doc-table"><thead><tr><th>Mode</th><th>Behavior</th></tr></thead><tbody>
<tr><td><b>One xlsx file per worksheet</b></td><td>Creates separate output workbooks in the selected output folder.</td></tr>
<tr><td><b>Split rows by key into sheets</b></td><td>Groups rows by a key column and opens a new split workbook with one sheet per key.</td></tr>
<tr><td><b>Split rows by key into xlsx files</b></td><td>Groups rows by a key column and writes one output workbook per key.</td></tr>
</tbody></table>
<h2 id="keys">Choose split keys carefully</h2>
<p>Use stable values such as region, owner, department, customer, or project code. Enter the key as a column letter such as <code>A</code>. You can mark whether the first row is a header and restrict the input to the selected range. Filename patterns support <code>{workbook}</code>, <code>{sheet}</code>, and <code>{key}</code> tokens. Blank keys and invalid sheet-name characters are handled consistently; inspect the preview before applying. Very high-cardinality keys can create many outputs and are usually a sign that the operation should be narrowed first.</p>
<h2 id="safety">Safety and limitations</h2>
<ul class="check-list">
<li>Source files are not overwritten.</li>
<li>Only artifacts represented by the split operation are written; macros, external links, charts, embedded images, tables, and pivot artifacts are not copied.</li>
<li>Cross-sheet formulas in one-sheet output files are copied unchanged and may reference sheets absent from that split file.</li>
<li>Column mismatches are surfaced in preview or results rather than hidden.</li>
<li>Preview is especially important for high-output operations because a small key mistake can create many files.</li>
</ul>`
      },
      {
        slug: 'sheet-manager', kind: 'Tool guide', minutes: '8 min read',
        title: 'Sheet manager',
        summary: 'Inventory, sort, rename, copy, hide/unhide, delete blank or hidden sheets, freeze/unfreeze, and create a worksheet index.',
        related: ['power-tools', 'combine-split', 'data-cleanup'],
        body: `
<p class="doc-intro">Sheet manager is the control center for workbooks with too many worksheets. It combines inventory with batch sheet operations so structural cleanup does not require repetitive manual work.</p>
<figure class="doc-media frame"><img src="../assets/p/tools-sheet-manager.webp" width="1400" height="900" loading="lazy" decoding="async" alt="Sheet manager tool configured for batch rename with sheets in scope" /><figcaption>Batch rename exposes prefix, suffix, find/replace, numbering, and the exact sheets in scope.</figcaption></figure>
<h2 id="inventory">Start with inventory</h2>
<ol class="steps">
<li>Open <b>Tools → Sheet manager</b>.</li>
<li>Review the sheet inventory for the selected workbook scope.</li>
<li>Use visible metadata — usage, hidden state, blank state, formulas, merges — to decide which operation is appropriate.</li>
</ol>
<h2 id="operations">Available operations</h2>
<table class="doc-table"><thead><tr><th>Operation label</th><th>What it does</th><th>Safety note</th></tr></thead><tbody>
<tr><td><b>Inspect sheet inventory</b></td><td>Builds the structural inventory used to choose follow-up actions.</td><td>Non-destructive.</td></tr>
<tr><td><b>Sort sheets A→Z / Z→A</b></td><td>Orders all sheets in each workbook in scope; individual sheet checkboxes are disabled for sorting.</td><td>Changes workbook order; preview first.</td></tr>
<tr><td><b>Batch rename sheets</b></td><td>Applies prefix, suffix, find/replace, and optional numbering starting at a chosen number.</td><td>Invalid characters, length, and duplicate outcomes must be resolved in the plan.</td></tr>
<tr><td><b>Copy sheets within workbook</b></td><td>Copies selected sheets inside their source workbook.</td><td>Creates copies rather than moving silently.</td></tr>
<tr><td><b>Copy sheets to another open workbook</b></td><td>Copies selected sheets into a chosen target workbook.</td><td>Use All open workbooks scope so source and target are explicit.</td></tr>
<tr><td><b>Hide / Unhide selected sheets</b></td><td>Changes worksheet visibility in batch.</td><td>Hidden sheets still exist; hiding is not deletion.</td></tr>
<tr><td><b>Delete blank sheets</b></td><td>Removes sheets determined to be blank.</td><td>Destructive; requires the explicit deletion acknowledgement after preview.</td></tr>
<tr><td><b>Delete hidden sheets</b></td><td>Removes hidden sheets.</td><td>Strongly destructive; requires the explicit deletion acknowledgement after preview.</td></tr>
<tr><td><b>Freeze panes</b></td><td>Applies a configurable number of frozen rows and columns.</td><td>Non-destructive to data but changes worksheet viewing structure.</td></tr>
<tr><td><b>Unfreeze panes</b></td><td>Removes freeze state in selected sheets.</td><td>Non-destructive to data.</td></tr>
<tr><td><b>Create index sheet</b></td><td>Adds a worksheet index/navigation sheet.</td><td>Adds a sheet; inspect naming conflicts in preview.</td></tr>
</tbody></table>
<h2 id="delete">Destructive operations</h2>
<p>Deleting worksheets can remove information that is hard to recover. For both deletion actions, the UI requires the acknowledgement <b>“I understand matching sheets will be deleted after preview”</b>. The tool still cannot know business meaning. Before applying:</p>
<ul class="check-list">
<li>Use workbook inventory to understand formulas and usage.</li>
<li>Save a backup copy of important workbooks outside the operation.</li>
<li>Confirm blank sheets are truly blank, including hidden content or formulas that produce empty displayed values.</li>
<li>Prefer hide/unhide for reversible organization when you are unsure.</li>
</ul>
<h2 id="index">Create a useful index</h2>
<p>The index operation is useful for large workbooks because it creates a stable entry point for navigation. Run it after sorting/renaming so the index reflects final sheet names. If a sheet named like the intended index already exists, resolve the conflict before applying.</p>
<h2 id="workflow">Recommended sheet-cleanup workflow</h2>
<ol class="steps">
<li>Run Workbook inventory or Sheet manager inventory.</li>
<li>Rename sheets into a consistent naming scheme.</li>
<li>Sort sheets into review order.</li>
<li>Create an index sheet.</li>
<li>Only then consider blank/hidden sheet deletion.</li>
</ol>`
      },
      {
        slug: 'data-cleanup', kind: 'Tool guide', minutes: '10 min read',
        title: 'Data cleanup',
        summary: 'Trim whitespace, change case, add or remove text, convert values, fill blanks, split delimited cells, remove leading zeros, change sign, and round numbers.',
        related: ['power-tools', 'merge-advanced-selection', 'formula-tools'],
        body: `
<p class="doc-intro">Data cleanup applies controlled transformations to a selected range, current sheet, workbook scope, or the last advanced selection. It is designed for practical normalization work that normally takes dozens of repetitive spreadsheet steps.</p>
<figure class="doc-media frame"><img src="../assets/p/tools-data-cleanup.webp" width="1400" height="900" loading="lazy" decoding="async" alt="Data cleanup tool configured for remove characters with current-sheet scope" /><figcaption>The cleanup form exposes exact action-specific controls and conservative formula handling before preview.</figcaption></figure>
<h2 id="scope">Choose scope deliberately</h2>
<p>The safest default is usually <b>Selected range</b>. Current-sheet and workbook scopes are powerful but broader. The “Last advanced selection” scope can reuse the exact cells/rows isolated by the advanced selection tool; use it when cleanup should apply only to a filtered subset.</p>
<h2 id="actions">Cleanup action matrix</h2>
<table class="doc-table"><thead><tr><th>Action label</th><th>Exact options</th><th>Important behavior</th></tr></thead><tbody>
<tr><td><b>Trim whitespace</b></td><td>No additional options.</td><td>Trims leading/trailing whitespace and collapses repeated internal whitespace, including common non-breaking Unicode spaces.</td></tr>
<tr><td><b>Change case</b></td><td>UPPERCASE, lowercase, Proper/Title Case, Sentence case.</td><td>Applies to text values; choose the exact case mode before preview.</td></tr>
<tr><td><b>Add prefix/suffix</b></td><td>Prefix and suffix text fields.</td><td>Test on a sample range; repeated application can duplicate affixes.</td></tr>
<tr><td><b>Remove characters</b></td><td>By character type (whitespace, letters, numbers, symbols/punctuation), by position (count from start/end), or by regex pattern.</td><td>Invalid regex and unexpected skip counts are surfaced in preview.</td></tr>
<tr><td><b>Extract text</b></td><td>First number, email address, or regex match/capture.</td><td>Regex capture is precise but unforgiving; validate examples before broad application.</td></tr>
<tr><td><b>Convert text to numbers</b></td><td>No additional options.</td><td>Conversion handles ordinary numeric text, grouping, and currency/percent forms where recognized; leading-zero identifiers are not converted.</td></tr>
<tr><td><b>Convert text to dates</b></td><td>ISO + unambiguous dates only, slash/dot dates as month/day/year, or slash/dot dates as day/month/year.</td><td>Ambiguous dates are skipped rather than guessed unless you explicitly choose MDY or DMY interpretation.</td></tr>
<tr><td><b>Fill blank cells</b></td><td>Fill from above, fill from below, or a fixed value.</td><td>Direction/source semantics matter; preview before applying.</td></tr>
<tr><td><b>Split delimited text</b></td><td>Delimiter (use <code>\\t</code> for tab), split into columns or rows, and an explicit checkbox to allow overwrite of previewed nonblank adjacent cells.</td><td>Can overwrite adjacent output cells only after explicit confirmation; otherwise conflicts are skipped/reported.</td></tr>
<tr><td><b>Remove leading zeros</b></td><td>No additional options.</td><td>Dangerous for IDs where leading zeros are meaningful.</td></tr>
<tr><td><b>Change numeric sign</b></td><td>No additional options.</td><td>Applies only to numeric cells in the intended scope.</td></tr>
<tr><td><b>Round numbers</b></td><td>Decimal places.</td><td>Rounding modifies stored values, not just display formatting.</td></tr>
</tbody></table>
<h3>Formula cells, merged cells, and rich text</h3>
<p>By default, formula cells are not simply overwritten as text. Enable <b>Replace formula cells with cached results before transforming</b> only when converting formula output into static values is intended. Merged and rich-text cells are skipped. Type conversion is conservative; ambiguous values appear in the preview skip summary rather than being guessed.</p>
<h2 id="workflow">Recommended procedure</h2>
<ol class="steps">
<li>Make a backup copy for high-value or irreversible cleanup work.</li>
<li>Use advanced selection first if only a subset should be transformed.</li>
<li>Open <b>Tools → Data cleanup</b>.</li>
<li>Select the narrowest correct scope.</li>
<li>Configure one cleanup action at a time.</li>
<li>Preview and inspect the affected-cell count plus examples.</li>
<li>Apply, spot-check the workbook, then save deliberately.</li>
</ol>
<h2 id="edge-cases">Edge cases and judgment calls</h2>
<div class="callout warning"><b>Identifiers are not always numbers.</b> Removing leading zeros can destroy account numbers, SKUs, postal codes, and employee IDs. If an identifier is text by business meaning, do not normalize it as a number.</div>
<ul class="check-list">
<li>Whitespace cleanup can alter values that look identical but are not byte-identical.</li>
<li>Date conversion is risky with ambiguous formats such as 01/02/2026.</li>
<li>Rounding and sign changes affect stored values and downstream formulas.</li>
<li>Split operations need enough empty adjacent space in the output area.</li>
<li>Repeated cleanup is not automatically idempotent; prefixes/suffixes are a common example.</li>
</ul>
<h2 id="advanced-selection">Use advanced selection as a targeting step</h2>
<p>For subset cleanup — for example, trim only text cells in rows where status is “active” — run <a href="merge-advanced-selection.html">Advanced selection/filter</a> first. Then choose the cleanup scope tied to the last advanced selection. This is safer than applying cleanup to the entire sheet and trying to reverse unrelated changes later.</p>`
      },
      {
        slug: 'merge-advanced-selection', kind: 'Tool guide', minutes: '10 min read',
        title: 'Merge rows and advanced selection',
        summary: 'Merge cell text without losing content, aggregate rows by keys, and target cells/rows by content, type, date, formatting, or visibility.',
        related: ['power-tools', 'data-cleanup', 'spreadsheet-editing'],
        body: `
<p class="doc-intro">These tools solve the hardest spreadsheet-editing problem: changing only the right rows or cells while preserving enough evidence to trust the result.</p>
<figure class="doc-media frame"><img src="../assets/p/tools-merge-combine.webp" width="1400" height="900" loading="lazy" decoding="async" alt="Merge combine tool configured for advanced combine rows" /><figcaption>Combine-rows configuration makes keys, aggregation defaults, overrides, delimiter, and header handling explicit.</figcaption></figure>
<h2 id="merge-cells">Merge cells without losing text</h2>
<p>Normal spreadsheet merge behavior often keeps only one value. XLTab's merge/combine rows tools can concatenate cell text using a delimiter so content is preserved. Use this for notes, address fragments, multi-part names, or audit comments.</p>
<table class="doc-table"><thead><tr><th>Option</th><th>Choices</th></tr></thead><tbody>
<tr><td>Merge direction</td><td>Merge columns within each row, merge rows within each column, or merge the entire rectangular range.</td></tr>
<tr><td>Delimiter</td><td>Text inserted between preserved values.</td></tr>
<tr><td>Values to keep</td><td>All values, unique values only, or first nonblank value.</td></tr>
<tr><td>Blank cells</td><td>Skip blank cells or include blank positions.</td></tr>
</tbody></table>
<p>Existing merged regions, formulas, and rich text are skipped. Formatting is kept from the top-left or first formatted nonblank cell. Merging cells is a destructive edit to the selected range even though text is preserved in the merged output.</p>
<h2 id="group-rows">Group rows by keys</h2>
<p><b>Use it when:</b> several rows represent the same entity and should become one consolidated row.</p>
<ol class="steps">
<li>Choose one or more key columns as letters, such as <code>A</code> or <code>A,B</code>.</li>
<li>Choose the default aggregation for non-key columns; use column overrides such as <code>B=sum, C=max</code> for exceptions.</li>
<li>Set the concat delimiter and whether the first row is a header.</li>
<li>Preview groups, aggregate counts, and conflicts.</li>
<li>Apply only after confirming that the key really identifies the same entity.</li>
</ol>
<table class="doc-table"><thead><tr><th>Aggregation</th><th>Meaning</th><th>Typical use</th></tr></thead><tbody>
<tr><td>Concatenate</td><td>Joins text using the selected delimiter.</td><td>Notes, labels, categories.</td></tr>
<tr><td>First</td><td>Keeps the first encountered value.</td><td>Stable descriptive fields.</td></tr>
<tr><td>Last</td><td>Keeps the last encountered value.</td><td>Latest status or updated field.</td></tr>
<tr><td>Count</td><td>Counts values/rows as configured.</td><td>Frequency or evidence counts.</td></tr>
<tr><td>Sum</td><td>Adds numeric values.</td><td>Amounts, quantities.</td></tr>
<tr><td>Min / Max</td><td>Keeps smallest/largest value.</td><td>Dates, thresholds, ranges.</td></tr>
</tbody></table>
<p>Combine rows writes a new sheet; source rows are not modified. Key columns are output first, followed by source column order. This makes the operation safer than in-place row reduction, but the output still requires review.</p>
<div class="callout warning"><b>Key choice is a business decision.</b> A wrong key can merge distinct customers, invoices, or projects. Validate with a small sample before broad application.</div>
<h2 id="advanced-selection">Advanced selection/filter</h2>
<figure class="doc-media frame"><img src="../assets/p/tools-advanced-selection.webp" width="1400" height="900" loading="lazy" decoding="async" alt="Advanced selection tool configured to isolate matching rows" /><figcaption>Isolation uses explicit row hiding and exposes visibility/header controls before preview.</figcaption></figure>
<p>Advanced selection is a targeting tool. It can select cells or rows by content and characteristics rather than requiring manual filtering and visual scanning.</p>
<table class="doc-table"><thead><tr><th>Action label</th><th>Behavior</th></tr></thead><tbody>
<tr><td><b>Select matching cells</b></td><td>Selects cells matching criteria such as blank/nonblank, formula, error, merged, max/min, every Nth row/column, font/background color, bold, italic, or strikethrough.</td></tr>
<tr><td><b>Select matching rows</b></td><td>Selects rows matching value/formula/error, direct formatting, text-length, weekday/weekend, or specific-date criteria.</td></tr>
<tr><td><b>Isolate matching rows by hiding others</b></td><td>Uses explicit row hiding, not native AutoFilter. Existing AutoFilter state is left unchanged; already hidden rows remain hidden. Optional header row stays visible.</td></tr>
<tr><td><b>Copy visible cells only</b></td><td>Copies visible rows and columns to the clipboard as tab-separated text; formatting and formulas are not copied.</td></tr>
<tr><td><b>Unhide rows in range</b></td><td>Reveals every hidden row in the input range, including rows hidden before this tool was used.</td></tr>
</tbody></table>
<p>For matching actions, <b>Restrict matching to visible rows/columns</b> prevents hidden structure from being selected unintentionally. Formatting criteria use direct cell formatting only, not conditional-formatting results.</p>
<table class="doc-table"><thead><tr><th>Targeting dimension</th><th>Examples</th></tr></thead><tbody>
<tr><td>Content</td><td>Contains text, exact match, blank/non-blank, regex-style matching where supported.</td></tr>
<tr><td>Type</td><td>Text, numeric, date, formula, error-like values.</td></tr>
<tr><td>Dates</td><td>Before/after or date-range-oriented conditions.</td></tr>
<tr><td>Formatting</td><td>Cell formatting characteristics where exposed by the workbook model.</td></tr>
<tr><td>Visibility</td><td>Visible cells only or row isolation behavior.</td></tr>
</tbody></table>
<h2 id="isolate">Isolate rows and copy visible cells</h2>
<p>Row isolation narrows the worksheet view to matching rows so you can inspect a subset in context. Copy-visible-cells behavior avoids carrying hidden rows into downstream paste/export workflows. This is especially useful after filters or advanced selection operations.</p>
<h2 id="cleanup-integration">Use selection as input to cleanup</h2>
<p>The “Last advanced selection” scope in Data cleanup is the key integration. It lets you target a cleanup transformation to the subset you just selected instead of broad sheet-wide application.</p>
<ol class="steps">
<li>Run advanced selection using the business rule that defines the target rows.</li>
<li>Inspect the selected/isolated result.</li>
<li>Open Data cleanup and choose the last advanced selection scope.</li>
<li>Preview and apply the transformation.</li>
</ol>`
      },
      {
        slug: 'formula-tools', kind: 'Tool guide', minutes: '9 min read',
        title: 'Formula productivity',
        summary: 'Scan formula errors and dependencies, exact-copy formulas, convert formulas to or from text, and calculate visible cells only.',
        related: ['power-tools', 'spreadsheet-editing', 'data-cleanup'],
        body: `
<p class="doc-intro">Formula productivity tools help you understand and manipulate formula-heavy workbooks without pretending that every spreadsheet structure is simple.</p>
<figure class="doc-media frame"><img src="../assets/p/tools-formula.webp" width="1400" height="900" loading="lazy" decoding="async" alt="Formula productivity tool configured to scan formulas across open workbooks" /><figcaption>Formula scan can cover the explicit open-workbook batch and produces a copyable evidence report.</figcaption></figure>
<h2 id="scan-errors">Scan errors and broken references</h2>
<p><b>Use it when:</b> a workbook shows inconsistent results, broken links, or formulas that may reference moved/deleted cells.</p>
<ol class="steps">
<li>Open <b>Tools → Formula productivity</b>.</li>
<li>Choose the scan action and scope.</li>
<li>Preview errors, broken references, and formula locations.</li>
<li>Navigate to relevant cells and correct them deliberately.</li>
</ol>
<p>The scan is non-destructive. Preview entries jump to the problem cell, and <b>Copy result</b> writes a tab-separated report to the clipboard. It reports evidence; it does not guess business-correct replacement formulas.</p>
<h2 id="dependencies">Inspect dependencies</h2>
<p>Dependency inspection helps answer “what does this formula use?” and “where is this value feeding into?” Select exactly one formula cell. XLTab shows direct precedents/dependents and a readable multi-line formula; unsupported constructs are reported, not guessed. Use it before deleting sheets, renaming ranges, or restructuring data. Complex workbook features can limit perfect dependency inference, so treat the result as a powerful navigation aid rather than a formal proof.</p>
<h2 id="exact-copy">Exact-copy formulas</h2>
<p>Normal relative copy behavior adjusts references. Exact-copy preserves formula text when that is what you need — for example, when moving a formula template or comparing formulas across sheets. Configure the target start cell and, only when necessary, enable <b>Allow overwriting populated target cells after preview</b>. Only formula text is copied exactly; target formatting is preserved, and source/target ranges may not overlap. Use it deliberately; preserving exact references can be wrong if you intended normal relative adjustment.</p>
<h2 id="convert">Convert formulas and text</h2>
<table class="doc-table"><thead><tr><th>Conversion</th><th>Use case</th><th>Risk</th></tr></thead><tbody>
<tr><td>Formula → text</td><td>Document formulas as literal text or freeze evidence of formula structure.</td><td>Cells stop calculating as formulas.</td></tr>
<tr><td>Text → formula</td><td>Turn formula-like text into live formulas.</td><td>Invalid or unintended text can produce errors.</td></tr>
</tbody></table>
<div class="callout warning"><b>Conversion is structural.</b> Converting formulas to text or text to formulas changes workbook behavior. Preview and test on a narrow range before applying broadly.</div>
<h2 id="visible-only">Calculate visible cells only</h2>
<p>Visible-only calculations use cached formula results and exclude hidden rows/columns. This is useful after filtering or hiding rows, when a normal whole-column subtotal would include rows you intentionally excluded. <b>Copy result</b> writes the calculation summary to the clipboard for paste into notes, review documentation, or another workbook.</p>
<div class="callout"><b>Mixed safety labels.</b> Formula productivity is marked destructive because exact-copy and conversion actions can mutate cells. Scan errors, inspect dependencies, and visible-only calculation are non-destructive actions that use the Copy result workflow.</div>
<h2 id="limitations">Practical limits</h2>
<ul class="check-list">
<li>XLTab does not execute macros/VBA.</li>
<li>External links and volatile or unsupported formula behavior can limit interpretation.</li>
<li>Power Query results, pivot-table behavior, and chart behavior are not represented as ordinary formula dependencies.</li>
<li>Use Excel for final validation when a workbook depends on highly specialized calculation features.</li>
</ul>`
      }
    ]
  }
]
