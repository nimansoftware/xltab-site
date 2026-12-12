export const coreSections = [
  {
    id: 'getting-started',
    eyebrow: 'Start',
    title: 'Getting started',
    description: 'Install, open your first workbook, understand the workspace, and learn what XLTab preserves.',
    topics: [
      {
        slug: 'getting-started', kind: 'Start here', minutes: '6 min read',
        title: 'Get started with XLTab',
        summary: 'Install XLTab, open or create a workbook, save safely, and understand the offline spreadsheet model.',
        related: ['workbook-workspace', 'spreadsheet-editing', 'reference-troubleshooting'],
        body: `
<p class="doc-intro">XLTab is a tabbed spreadsheet workspace for Windows. It opens standard workbook files locally, lets you search across many files, and adds batch tools that Excel does not provide in one place. It is free, offline, and does not require an account.</p>
<figure class="doc-media frame"><img src="../assets/p/hero.png" width="1920" height="1080" loading="lazy" decoding="async" alt="XLTab main window with workbook tabs, ribbon controls, formula bar and spreadsheet data" /><figcaption>The main workspace: file commands on the left, analysis tools in the middle, and open-workbook search on the right.</figcaption></figure>
<h2 id="install">1. Install XLTab</h2>
<ol class="steps">
<li>Open the <a href="https://apps.microsoft.com/detail/9N1TDMMXJTDV">Microsoft Store listing</a> and install XLTab.</li>
<li>Launch XLTab from Start. The app runs locally; no sign-in is required.</li>
<li>Optional: use Windows file associations to open supported spreadsheet files directly in XLTab.</li>
</ol>
<div class="callout"><b>Platform.</b> XLTab is distributed for Windows on x64 and ARM64. Windows can open <code>.xlsx</code>, <code>.xlsm</code>, <code>.xls</code>, and <code>.csv</code> files directly in XLTab.</div>
<h2 id="first-workbook">2. Open or create your first workbook</h2>
<ol class="steps">
<li>Choose <b>Open</b> for one or more existing files, or <b>New</b> for a blank workbook.</li>
<li>Each workbook appears as a tab. The active tab is the workbook currently being viewed or edited.</li>
<li>Edit cells normally. XLTab displays formulas, formatting, merged cells, filters, embedded images, and threaded comments where supported.</li>
<li>Use <b>Ctrl+S</b> or the <b>Save</b> command to save the active workbook.</li>
</ol>
<h2 id="workspace-model">3. Understand the workspace model</h2>
<p>XLTab separates two ideas that are easy to confuse:</p>
<table class="doc-table"><thead><tr><th>Concept</th><th>What it means</th><th>Best use</th></tr></thead><tbody>
<tr><td>Open workbook tabs</td><td>Files currently loaded in the center workspace.</td><td>Editing, comparing, searching across a small working set.</td></tr>
<tr><td>Folder workspace</td><td>A browsable folder of spreadsheet files in the left sidebar.</td><td>Organizing many files and running supported batch operations.</td></tr>
<tr><td>Search across files</td><td>A scan of unopened files under a root path.</td><td>Finding the right file before opening anything.</td></tr>
</tbody></table>
<h2 id="saving">4. Save and close safely</h2>
<p>Modified workbooks show a dirty indicator on their tab. Closing a dirty tab or the window triggers a close guard so unsaved work is not silently discarded. Use the tab context menu for targeted close actions such as closing tabs to the right, other tabs, or all tabs.</p>
<h2 id="offline">5. Offline and file-format expectations</h2>
<p>XLTab is fully offline: files stay on your machine, and there is no account, sync service, or telemetry pipeline. It is best for workbooks built from data, formulas, formatting, comments, images, filters, and merged cells. Pivot tables, charts, macros/VBA, Power Query, printing, and dependable legacy binary <code>.xls</code> editing are explicit limits. Search across files can scan legacy content, but convert old files to <code>.xlsx</code> when you need to edit them.</p>
<div class="callout success"><b>Recommended first workflow.</b> Open a folder workspace, run a root-folder search for a customer or project name, preview the hits, and open only the workbook that matters. Continue with <a href="workspace-search.html">Search across files</a>.</div>`
      },
      {
        slug: 'workbook-workspace', kind: 'Guide', minutes: '7 min read',
        title: 'Workbook tabs and folder workspaces',
        summary: 'Use tabs, overflow filtering, close actions, optional session restore, folder workspaces, filename filtering, and collapse rails to manage many spreadsheets.',
        related: ['getting-started', 'spreadsheet-editing', 'workspace-search'],
        body: `
<p class="doc-intro">XLTab is designed for people who work across many spreadsheets at once. Tabs keep open files in one window; folder workspaces keep a larger file set visible without opening every workbook.</p>
<h2 id="tabs">Workbook tabs</h2>
<p>Every opened workbook gets a tab. The tab strip scrolls when space runs out and exposes an overflow menu when not all tabs fit. The overflow menu lists every tab, including those scrolled out of view, and includes a quick filter when many tabs are open.</p>
<ol class="steps">
<li>Open the overflow menu from the tab-strip arrow.</li>
<li>Type part of a workbook name to narrow the list.</li>
<li>Press <b>Enter</b> to activate the first match, or use the menu keyboard navigation.</li>
<li>Press <b>Escape</b> to clear or dismiss the filter/menu.</li>
</ol>
<p>Duplicate filenames receive folder context so similarly named workbooks remain distinguishable. Long filenames also expose the full path through the fast tooltip.</p>
<h2 id="close-actions">Close actions and dirty-tab protection</h2>
<p>The tab context menu supports closing the selected tab, tabs to the right, other tabs, or all tabs. If a workbook has unsaved changes, XLTab shows a dirty indicator and protects it behind an explicit close confirmation. Read-only search evidence tabs are treated separately from normal editable tabs.</p>
<h2 id="folder-workspace">Folder workspaces</h2>
<p>Choose <b>Open Folder</b> to browse a folder as a spreadsheet workspace. The left sidebar shows the file tree and lets you open selected files without leaving the current window. <b>Open all as tabs</b> and folder subtree <b>Open</b> actions start immediately; files appear as placeholders in a stable order and finish opening while you continue working. When Search across files has results, a <b>Folder / Results</b> switch at the top of the same sidebar lets you flip between the file tree and the search results without losing either view.</p>
<p>If several open operations run close together, XLTab aggregates them into one progress row instead of stacking one row per batch. The row shows combined file/byte progress, offers <b>Cancel all</b> while opening, and offers <b>Dismiss all</b> when attention is needed. Fully successful batches dismiss themselves after a few seconds; failures and cancellations remain visible.</p>
<figure class="doc-media frame"><img src="../assets/p/folder.png" width="2800" height="1718" loading="lazy" decoding="async" alt="XLTab folder workspace sidebar with a spreadsheet file tree" /><figcaption>A folder workspace keeps many files available without opening every workbook.</figcaption></figure>
<h3>Filter files in a folder workspace</h3>
<ol class="steps">
<li>Use the filter input in the folder panel header.</li>
<li>Matching files remain in the folder tree with their parent context preserved, so deeply nested files stay easy to distinguish.</li>
<li>Press <b>Escape</b> to clear the filter. A no-match state is shown when nothing matches.</li>
</ol>
<div class="callout"><b>Scope note.</b> The folder filename filter only filters filenames and paths. It does not search cell contents. Use <a href="workspace-search.html">Search across files</a> for content search.</div>
<h2 id="session-restore">Optional session restore</h2>
<p>The <b>Session</b> menu includes <b>Remember workspace on close</b>. It is off unless you enable it. When enabled, closing XLTab records one temporary workspace description; the next launch asks whether you want to restore it or dismiss it. Restoring reopens workbook tabs already saved on disk in their previous order, restores the folder workspace and filename filter, prepares search inputs, and recreates comparisons when both source workbooks can be reopened from their original files.</p>
<p>Session restore is deliberately conservative. It does not save workbook contents, unsaved changes, or a permanent workspace library. Search settings are restored without starting a new scan, and files that no longer exist are reported individually while the rest of the workspace continues opening.</p>
<h2 id="collapse-rails">Collapse and restore sidebars</h2>
<p>Both workspace and search sidebars can collapse to slim rails. The seam strip preserves what you were doing: collapsing a search sidebar hides the panel but does not discard results. Use the same strip or rail again to restore the panel. Sidebar width can also be adjusted by dragging the resize handle, focus mode maximizes the workbook or comparison content area, and the Ribbon control or Ctrl+F1 collapses the ribbon across workbook tabs when you need more vertical space. Ribbon collapse lasts only for the current app session; it does not change workbook content. These controls are keyboard-focusable and expose their action through accessible names and fast tooltips.</p>
<h2 id="good-workflow">Recommended working-set workflow</h2>
<ol class="steps">
<li>Open a folder that represents a project or audit area.</li>
<li>Use filename filtering to narrow obvious candidates.</li>
<li>Use Search across files when you need cell contents rather than filenames.</li>
<li>Open only the files you need as tabs.</li>
<li>Use tab overflow filtering when the working set grows.</li>
</ol>`
      },
      {
        slug: 'spreadsheet-editing', kind: 'Guide', minutes: '8 min read',
        title: 'Spreadsheet editing and workbook fidelity',
        summary: 'What XLTab displays and preserves: formulas, formatting, filters, freeze panes, comments, images, merges, hidden rows, and save behavior.',
        related: ['getting-started', 'formula-tools', 'reference-troubleshooting'],
        body: `
<p class="doc-intro">XLTab is not a full Excel replacement, but it is a high-fidelity workspace for everyday data work. Understanding exactly what is supported helps you choose the right tool for each workbook.</p>
<h2 id="supported">Supported everyday workbook features</h2>
<table class="doc-table"><thead><tr><th>Area</th><th>What you can expect</th></tr></thead><tbody>
<tr><td>Cells and styles</td><td>Values, number formats, fonts, fills, borders, alignment, merged cells, and common worksheet layout fidelity.</td></tr>
<tr><td>Formulas</td><td>Formula display and cached results for normal workbook use. Formula productivity tools can scan and inspect many formulas.</td></tr>
<tr><td>Filters and sorting</td><td>Excel-like filter controls, sorting, validation-oriented worksheet behavior, and hidden-row visibility handling.</td></tr>
<tr><td>Freeze panes</td><td>Freeze rows and columns from the ribbon Freeze menu; batch freeze/unfreeze is also available in Sheet manager.</td></tr>
<tr><td>Comments</td><td>Threaded worksheet comments with author and timestamp context where present in the file.</td></tr>
<tr><td>Images</td><td>Embedded worksheet images appear in place and are preserved when supported workbooks are saved and reopened.</td></tr>
<tr><td>Hidden rows/sheets</td><td>Hidden state is respected; tools that interact with hidden rows or sheets document their exact behavior.</td></tr>
</tbody></table>
<figure class="doc-media frame"><img src="../assets/p/comments.png" width="1920" height="1080" loading="lazy" decoding="async" alt="Workbook with threaded comments visible in XLTab" /><figcaption>Threaded comments retain collaborative context inside supported workbooks.</figcaption></figure>
<h2 id="comments-images">Comments and embedded images</h2>
<p>Modern threaded comments retain authors, timestamps, replies, and resolved state where present in the file. Use the comment panel or cell comment control to add, edit, reply to, resolve, or delete comments in editable workbooks. Legacy notes remain available instead of being dropped silently.</p>
<p>Embedded PNG/JPEG worksheet images appear in place and scroll/zoom with the sheet. They are preserved when supported workbooks are saved and reopened. Images are visual worksheet content, not independently editable objects in XLTab.</p>
<figure class="doc-media frame"><img src="../assets/p/images.png" width="1920" height="1080" loading="lazy" decoding="async" alt="Embedded worksheet image rendered inside XLTab" /><figcaption>Embedded worksheet images remain anchored in the workbook canvas.</figcaption></figure>
<h2 id="create-calculate">Create, edit, and calculate</h2>
<p>Use <b>New</b> or <b>Ctrl+N</b> for a blank workbook. Edit cells directly and use the formula bar for formula entry. Common functions and cross-sheet references recalculate as you edit; formulas are stored as standard Excel formulas in saved xlsx files. Use <b>Ctrl+S</b> to save the active workbook.</p>
<h2 id="editing-model">Editing model</h2>
<p>XLTab edits standard workbook files locally. Use <b>Ctrl+S</b> or the Save command for the active workbook. The titlebar Save command is intentionally scoped to the active file rather than silently writing every open workbook.</p>
<h2 id="filtering">Filtering, sorting, and hidden rows</h2>
<p>Worksheet filter controls follow familiar spreadsheet behavior. When a search or jump targets a row hidden by filtering, XLTab can reveal it where workbook permissions allow. Read-only evidence views do not silently mutate worksheet state.</p>
<h2 id="limits">Important limits</h2>
<p>XLTab does not execute macros/VBA and does not claim perfect pivot table, chart, Power Query, printing, or legacy binary <code>.xls</code> editing parity. Unsupported or risky structures are treated conservatively in power tools rather than guessed.</p>
<div class="callout"><b>Rule of thumb.</b> If the workbook is primarily data, formulas, formatting, comments, and images, XLTab is designed for it. If the workbook depends on pivots, macros, or complex chart behavior, use XLTab alongside Excel for search, comparison, and batch preparation.</div>
<h2 id="next">Where to go next</h2>
<p>Use <a href="formula-tools.html">Formula productivity</a> to inspect formula errors and dependencies, or <a href="data-cleanup.html">Data cleanup</a> for controlled batch edits.</p>`
      }
    ]
  },
  {
    id: 'search-diff',
    eyebrow: 'Find & compare',
    title: 'Search and diff',
    description: 'Find exact cells across open or unopened files, then compare workbook versions with confidence.',
    topics: [
      {
        slug: 'search-open-workbooks', kind: 'Guide', minutes: '6 min read',
        title: 'Search open workbooks',
        summary: 'Search every open workbook with literal or regex matching, case control, formula inclusion, cancellable replace, highlighting, per-file collapse, and fast jump behavior.',
        related: ['workspace-search', 'spreadsheet-editing', 'reference-troubleshooting'],
        body: `
<p class="doc-intro">The top-bar search scans all open workbook tabs. It is best when you already have a working set open and need to jump to a value, formula fragment, or repeated record across sheets and files.</p>
<figure class="doc-media frame"><img src="../assets/p/search.png" width="1400" height="900" loading="lazy" decoding="async" alt="Open workbook search results in the right sidebar" /><figcaption>Open-workbook results use a compact file → sheet → hit hierarchy with visible match highlighting.</figcaption></figure>
<h2 id="run">Run a search</h2>
<ol class="steps">
<li>Type in the top-bar <b>Search open workbooks…</b> field, then press <b>Enter</b>. XLTab waits for that explicit search so typing in the field stays responsive even with large workbooks open.</li>
<li>Results appear progressively in the right sidebar, grouped by workbook and sheet.</li>
<li>Choose a hit to activate its workbook and jump to the exact sheet and cell.</li>
<li>Use the ✕ <b>Close search results</b> control in the results header when finished. Closing clears the active search and top search input immediately. The separate collapse strip only hides the panel and preserves results.</li>
</ol>
<p>The clock icon beside the field opens your recent keywords — only when clicked, never while you type. When recent history exists and the clock has not yet been discovered, a subtle badge and brief pulse mark it without moving focus or opening the menu; reduced-motion users receive the badge without the pulse. After you use the clock, XLTab treats the hint as discovered, and Settings can turn the hint off. Recents are remembered separately per search context, so open-workbook searches and workspace folder searches keep their own histories.</p>
<h2 id="options">Search options</h2>
<table class="doc-table"><thead><tr><th>Option</th><th>Behavior</th></tr></thead><tbody>
<tr><td><b>Aa</b> Match case</td><td>Uppercase and lowercase letters must match exactly.</td></tr>
<tr><td><b>.*</b> Regular expression</td><td>The query is interpreted as a regex. Invalid patterns produce actionable validation instead of a misleading “no matches” state.</td></tr>
<tr><td><b>fx</b> Include formulas</td><td>Searches formula text in addition to displayed values.</td></tr>
</tbody></table>
<h2 id="highlighting">Highlighted, compact results</h2>
<p>Matching text is highlighted inside each result row for literal, case-sensitive, and regex searches. Workbook groups can be collapsed individually while preserving their match count. Very broad searches still count every match, but XLTab keeps the detailed match list to a manageable first set and says so clearly; refine the query when you need exact match locations beyond that point. A new query starts with a clean expansion context rather than inheriting the previous search's collapsed groups. When hits span many workbooks, a result filter bar appears above the groups — narrow them by workbook name or path with a live matching/total count; it clears with Escape and resets with each new search.</p>
<h2 id="replace">Replace across open workbooks</h2>
<ol class="steps">
<li>Reveal the replace input with the replace toggle beside the search field.</li>
<li>Enter replacement text.</li>
<li>Review the visible matches, then use <b>Replace all</b>. If the search is too broad for XLTab to show every match it would change, narrow it before replacing.</li>
<li>While replacement runs, XLTab shows progress and offers <b>Cancel replace</b>. If you cancel, replacements already applied remain visible and undoable instead of being hidden.</li>
</ol>
<div class="callout"><b>Replacement scope.</b> Replace is intentionally tied to the active open-workbook search results. It does not scan unopened files. Use Search across files first when you need to discover which files matter.</div>
<h2 id="hidden">Hidden rows and permissions</h2>
<p>If a target row is hidden by filtering, XLTab may reveal it when the workbook is editable and the operation is permitted. In read-only evidence or protected contexts, XLTab avoids changing the workbook or view in ways that would violate permissions, and reports navigation failures visibly.</p>`
      },
      {
        slug: 'workspace-search', kind: 'Deep dive', minutes: '9 min read',
        title: 'Search across files and folders',
        summary: 'Scan xlsx, xlsm, xls, and csv files under any root path without opening tabs; see results as they are found, preview rows, open exact hits, and export evidence.',
        related: ['search-open-workbooks', 'workbook-workspace', 'reference-troubleshooting'],
        body: `
<p class="doc-intro">Search across files is XLTab's signature workflow: search spreadsheet contents under a root folder before opening any workbook. It is built for audits, migrations, operations folders, downloads directories, and project archives.</p>
<figure class="doc-media frame"><img src="../assets/p/workspace-search.png" width="1400" height="900" loading="lazy" decoding="async" alt="Search across files results grouped by file with inline previews" /><figcaption>Search across files shows grouped results as they are found, supports inline previews, and opens only the selected hit.</figcaption></figure>
<h2 id="start">Start a root-folder search</h2>
<figure class="doc-media frame"><img src="../assets/p/workspace-search-setup.png" width="1400" height="900" loading="lazy" decoding="async" alt="Search across files dialog with root path, query, file pattern, and matching options" /><figcaption>The search dialog keeps root selection, query, file pattern, and matching options together before scanning.</figcaption></figure>
<ol class="steps">
<li>Open <b>Tools</b> and choose <b>Search across files…</b>.</li>
<li>Type or choose a root path. You can search a folder or a supported spreadsheet file path.</li>
<li>Enter text, a value, or a formula fragment. Regex and case options control matching.</li>
<li>Optionally narrow file patterns before starting.</li>
<li>Start the search and watch progress appear in the dialog. While large roots are being discovered, XLTab shows live discovery counts — entries scanned, folders visited, spreadsheet files found, and current directory context — so the scan never looks silently frozen.</li>
</ol>
<h2 id="formats">Searchable formats</h2>
<p>Search across files can scan <code>.xlsx</code>, <code>.xlsm</code>, <code>.xls</code>, and <code>.csv</code> content. Legacy binary <code>.xls</code> scanning is useful for discovery even though dependable editing of that format is not claimed.</p>
<h2 id="results">Understand progressive results</h2>
<figure class="doc-media frame"><img src="../assets/p/workspace-search-results.webp" width="1400" height="900" loading="lazy" decoding="async" alt="Search across files sidebar with collapsible file results, highlighted hits, and an inline row preview" /><figcaption>Grouped results support file collapse, sheet expansion, highlighted hits, and inline row previews.</figcaption></figure>
<p>Results appear as the scan progresses and are grouped by the folder hierarchy beneath the scanned root, then by file and sheet. The sidebar preserves provenance structurally without forcing every file open:</p>
<ul class="check-list">
<li>Folder rows are collapsible, show aggregate descendant context, and keep deep results anchored in the scanned tree.</li>
<li>File groups are collapsible and sticky while scrolling.</li>
<li>Sheet rows show hit counts and can jump directly to that sheet.</li>
<li>Cell-level rows are compact single-line hits with highlighted matching text.</li>
<li>Results can be opened while the scan is still running, so a promising hit does not have to wait for the rest of the folder.</li>
<li>Inline previews show surrounding rows with the hit cell highlighted.</li>
<li>Multiple previews can coexist while comparing candidate hits.</li>
<li>File rows rely on their position in the folder tree rather than repeating path subtitles; full path context remains discoverable.</li>
<li>When results span many files, a result-file filter bar appears — narrow groups by filename or folder path with a live matching/total count; Escape clears it, and it resets with every new search.</li>
</ul>
<p>When a folder workspace is open, the same sidebar can hold either view: use the <b>Folder / Results</b> switch at the top of the panel to flip between the folder tree and search results without losing either one.</p>
<h2 id="open-hit">Open a hit safely</h2>
<p>Choosing a hit opens a separate read-only search evidence view at the exact sheet and cell. This avoids hijacking a workbook you already have open for editing. If the same file is already open independently, XLTab keeps the contexts explicit instead of silently replacing your editable tab. You can copy cell values from the evidence view normally, without a false read-only warning; editing remains blocked. Choose <b>Open editable workbook</b> when you intentionally want a normal editable tab.</p>
<h2 id="cache">Refine faster</h2>
<p>Completed scans can reuse unchanged workbook contents for fast refinement. Narrowing or changing the query may avoid restarting the entire scan, while file changes and missing paths are surfaced rather than hidden.</p>
<h2 id="export">Export evidence</h2>
<p>Use export in the Search across files results to write an <code>.xlsx</code> evidence file with match and context columns. This is useful for audit notes, review handoff, or preserving a search result set outside XLTab.</p>
<h2 id="errors">Errors, cancellation, and stale files</h2>
<table class="doc-table"><thead><tr><th>Situation</th><th>Behavior</th></tr></thead><tbody>
<tr><td>Invalid regex</td><td>Understandable validation is shown before or during search.</td></tr>
<tr><td>Missing root path</td><td>The dialog reports a local validation error.</td></tr>
<tr><td>Cancel while running</td><td>The scan stops promptly, matches already found remain available, and partial results do not claim to be complete.</td></tr>
<tr><td>Deleted or stale file</td><td>Jumping reports a non-destructive error instead of guessing.</td></tr>
<tr><td>Clearing results</td><td>Read-only result tabs are closed while independent editing tabs are preserved.</td></tr>
</tbody></table>`
      },
      {
        slug: 'workbook-diff', kind: 'Deep dive', minutes: '7 min read',
        title: 'Compare workbooks with Diff',
        summary: 'Compare workbook versions in a dedicated diff workspace with key alignment, column visibility/value filters, in-diff search, persistent view setup, and safe copy actions.',
        related: ['workspace-search', 'spreadsheet-editing', 'reference-troubleshooting'],
        body: `
<p class="doc-intro">Workbook diff is for answering “what changed?” between two spreadsheet versions without manually scanning sheets side by side. It opens a dedicated comparison workspace with synchronized grids, sheet-level navigation, key-column alignment, difference filtering, and a detailed cell inspector.</p>
<figure class="doc-media frame"><img src="../assets/p/diff.png" width="1920" height="1080" loading="lazy" decoding="async" alt="XLTab workbook diff workspace comparing two workbook versions" /><figcaption>The diff workspace compares two workbook versions side by side while keeping the source workbooks available as separate tabs.</figcaption></figure>
<h2 id="start">Start a comparison</h2>
<ol class="steps">
<li>Open the workbook or workbooks you want to compare.</li>
<li>Choose <b>Diff</b> in the titlebar.</li>
<li>If two or more workbook tabs are open, XLTab compares the active workbook with another open workbook. If fewer are open, XLTab prompts you to pick comparison files.</li>
<li>Use the left/right workbook selectors in the diff toolbar to change either side, or the swap button to reverse direction. Swapping endpoints preserves the current comparison setup — hidden columns, filters, the active search, key choices, pinned columns, and scroll context — instead of making you rebuild the review. Workbooks open in background tabs are loaded automatically for comparison without forcing you to activate those tabs first.</li>
</ol>
<p>The diff tab keeps the compared versions stable while you inspect them. Selecting a workbook that is open only in a background tab loads its comparison data in the background, with visible preparation status and without opening it in a full editor view just for read-only comparison. Workbooks still opening are prioritized where possible; failed or unavailable files are omitted or explained instead of silently clearing the comparison. Use <b>Refresh</b> to bring in the latest workbook contents after editing either side.</p>
<h2 id="modes">Choose what “different” means</h2>
<table class="doc-table"><thead><tr><th>Control</th><th>Behavior</th></tr></thead><tbody>
<tr><td><b>Values / Formulas</b></td><td>Compare displayed/cached values or formula text. Use formula mode when the expression matters even if the current result is unchanged.</td></tr>
<tr><td><b>Tolerance</b></td><td>Treat numeric differences within the entered tolerance as unimportant rather than important changes.</td></tr>
<tr><td><b>Row display filter</b></td><td>Show all rows, only rows with differences, or only matching rows.</td></tr>
<tr><td><b>Unimportant</b></td><td>Include or hide differences classified as unimportant, such as ignored-column or tolerance-filtered differences.</td></tr>
</tbody></table>
<h2 id="keys">Use key columns deliberately</h2>
<p>Key columns tell the comparison how rows in one workbook correspond to rows in the other. This matters when rows are reordered. XLTab can choose automatic keys where the sheet shape supports them, or you can toggle key columns in the column headers. Current keys appear as removable <b>Auto</b> or <b>Manual</b> chips in the comparison status area, so the alignment decision is visible and can be corrected directly. Use stable identifiers such as invoice number, employee ID, SKU, or project code. Without a reliable key, row insertion or ordering differences can look like content changes; use <b>Reset automatic keys</b> to return to the automatic choice.</p>
<h2 id="ignore">Ignore noisy columns</h2>
<p>Use the header-row mode control to decide how comparisons treat header rows: automatic detection, always the first row, or no header. The mode affects how rows align and how header cells are compared, so choose it to match the files you actually have — automatic fits most sheets, while headerless exports and multi-row banner headers benefit from an explicit choice.</p>
<p>Use the ignore-column control in a column header for values you do not want to drive the comparison, such as timestamps, volatile calculations, or export metadata. Ignoring a column changes comparison classification; it does not edit the source workbook.</p>
<h2 id="navigate">Navigate and inspect differences</h2>
<ul class="check-list">
<li>The sheet rail summarizes compared sheets and lets you switch sheet comparisons.</li>
<li>Synchronized side-by-side scrolling keeps both versions aligned.</li>
<li>The overview strip provides a compact difference map and jump control for large sheets.</li>
<li><b>Next ↓</b> / <b>↑ Prev</b> move through differences. Keyboard users can use F7 or Ctrl/Cmd+Down for next and Shift+F7 or Ctrl/Cmd+Up for previous.</li>
<li>The bottom inspector shows the selected column, state, exact left/right cell references, and compared content.</li>
</ul>
<h2 id="view-state">Filter, focus, and resume inspection</h2>
<ul class="check-list">
<li>Column visibility controls hide noisy columns in the diff view without editing either source workbook. Pin only the evidence columns you need — pinning column D does not implicitly freeze A through C — and unpin them from their headers when the review moves on.</li>
<li>Per-column value filters narrow large comparisons, and the column headers remain available even when a filter hides every row. In filter and column-choice checkbox lists, drag from a checkbox to paint adjacent rows or use click then Shift-click for an inclusive range.</li>
<li>Column focus and in-diff search help isolate one field or locate exact values inside a large comparison. Search highlights matching cells, jumps to the first hit, shows the current position within all matches, and supports previous/next cycling.</li>
<li>Each compared sheet remembers its own scroll position, focus, visibility, pinned columns, key choices, and filter choices when you switch sheets or app tabs and come back before quitting XLTab. The same memory boundary applies when endpoints are swapped; changing to a genuinely different pair of files starts cleanly.</li>
</ul>
<h2 id="copy-actions">Copy cell or row values carefully</h2>
<p>The inspector can copy a selected cell or the intersecting row cells left-to-right or right-to-left when the row/column mapping is unambiguous and the target workbook is live. Formatting is not copied. Row copy is deliberately unavailable for inserted or deleted rows where XLTab cannot write safely.</p>
<div class="callout warning"><b>Diff comparison is read-only; copy actions are not.</b> Simply comparing workbooks does not modify either source. The explicit Cell L→R, Cell R→L, Row L→R, and Row R→L actions do write values/formulas into the selected target workbook and mark it dirty. Treat them as controlled repair actions, not as part of passive inspection.</div>
<h2 id="limitations">Limitations and good practice</h2>
<ul class="check-list">
<li>Use normalized copies where possible; wildly different sheet layouts need human interpretation.</li>
<li>Choose stable keys before treating reordering noise as meaningful differences.</li>
<li>Remember that formatting, formulas, and cached values are different kinds of change. Use Values/Formulas mode and the inspector deliberately.</li>
<li>Very large workbooks may require patience; narrowing sheets, rows, or columns before comparison produces clearer results.</li>
</ul>
<div class="callout success"><b>Recommended workflow.</b> Use Search across files to find the relevant files, open the two versions as tabs, then start Diff. Document the result first; use copy actions only when you intentionally want to reconcile one workbook into the other.</div>`
      }
    ]
  },
  {
    id: 'productivity',
    eyebrow: 'Productivity',
    title: 'Productivity surfaces',
    description: 'Pin your everyday actions to the Favorites bar and jump anywhere in a workbook — including hidden columns — with Navigator.',
    topics: [
      {
        slug: 'favorites', kind: 'Guide', minutes: '6 min read',
        title: 'Favorites bar and customization',
        summary: 'Keep your most-used actions one click away: a persistent Favorites strip with curated defaults, palettes with custom colors, border styles, drag reorder, and a full Customize dialog.',
        related: ['navigate-workbook', 'spreadsheet-editing', 'getting-started'],
        body: `
<p class="doc-intro">Frequent spreadsheet actions normally live scattered across ribbon tabs — Home for formatting, Insert for rows, Data for sort and filter, View for freeze. The Favorites bar collects the actions you actually use into one persistent strip at the top of the workbook area, so everyday edits stay one click away regardless of which ribbon tab is showing.</p>
<figure class="doc-media frame"><img src="../assets/p/favorites-bar.webp" width="2800" height="1718" loading="lazy" decoding="async" alt="XLTab favorites bar below the tab strip showing bold italic filter sort freeze save and power tools actions plus Customize" /><figcaption>The Favorites bar sits under the tab strip — curated defaults on the left, Customize at the right.</figcaption></figure>
<h2 id="defaults">What the bar contains</h2>
<p>The bar ships with a curated default set — bold, italic, underline, filter, sort, freeze first row, save, power tools — plus a <b>✎ Customize</b> button at the end. Fresh installs always start with a useful set; you can remove items until the bar is intentionally empty, and add them back at any time.</p>
<ul class="check-list">
<li>Toggle-style actions such as bold show a pressed state when the current selection is already formatted.</li>
<li>The bar persists your arrangement across sessions and survives restarts.</li>
<li>Actions always apply to the active workbook tab — a favorite never reaches into a background tab.</li>
<li>Read-only evidence tabs do not expose mutating favorites.</li>
</ul>
<h2 id="customize">Add, remove, and reorder favorites</h2>
<ol class="steps">
<li>Choose <b>✎ Customize</b> at the end of the bar.</li>
<li>Browse the curated catalog — formatting, fill and font colors, borders, sort, filter, freeze, and XLTab-specific tools.</li>
<li>Add or remove items; the bar updates immediately.</li>
<li>Reorder at any time by dragging favorites along the bar itself.</li>
</ol>
<figure class="doc-media frame"><img src="../assets/p/favorites-customize.webp" width="2800" height="1718" loading="lazy" decoding="async" alt="Customize favorites dialog with your favorites list on the left and the available actions catalog on the right" /><figcaption>The Customize dialog shows your current favorites beside the full action catalog with add, remove, and reorder controls.</figcaption></figure>
<h2 id="colors">Fill and font colors</h2>
<p>Fill and font color favorites open a palette menu rather than applying a fixed color:</p>
<ul class="check-list">
<li>A curated color ramp covers the common cases.</li>
<li><b>Custom color…</b> opens the native color picker for any exact hex color.</li>
<li>The last-used color is remembered and shown on the favorite, so one click re-applies it.</li>
</ul>
<figure class="doc-media frame"><img src="../assets/p/favorites-palette.webp" width="2800" height="1718" loading="lazy" decoding="async" alt="Fill color palette menu open from the favorites bar showing the curated color swatches and a custom color option" /><figcaption>Color favorites open a palette with a curated ramp plus <b>Custom color…</b> for any exact color.</figcaption></figure>
<div class="callout"><b>Conditional formatting wins.</b> If a cell carries the file's own conditional-format or data-validation styling, that fill draws on top of your manual fill — the same precedence Excel uses. The color is applied; the file's rule simply paints over it.</div>
<h2 id="borders">Borders</h2>
<p>The Borders favorite opens a quick menu instead of a single preset:</p>
<table class="doc-table"><thead><tr><th>Option group</th><th>Choices</th></tr></thead><tbody>
<tr><td>Position</td><td>Outline, all borders, and the other standard presets.</td></tr>
<tr><td>Thickness</td><td>Thin, Medium, Thick.</td></tr>
<tr><td>Line color</td><td>Black, Gray, Red, Blue — shown as swatches.</td></tr>
</tbody></table>
<p>Thickness and color apply immediately and remain the default for the next border you draw, so “pick Thick, then Outline” produces a thick outline in two clicks.</p>
<figure class="doc-media frame"><img src="../assets/p/favorites-borders.webp" width="2800" height="1718" loading="lazy" decoding="async" alt="Borders menu open from the favorites bar showing border position presets a thickness group and a line color group" /><figcaption>The Borders menu groups position presets, thickness, and line color — each pick applies immediately.</figcaption></figure>
<h2 id="behavior">Behavior notes</h2>
<ul class="check-list">
<li>Favorites act on the current selection in the active sheet.</li>
<li>Palette and menu favorites close after applying; the bar itself stays visible.</li>
<li>The strip is hidden in comparison/diff views where workbook editing does not apply.</li>
</ul>`
      },
      {
        slug: 'navigate-workbook', kind: 'Guide', minutes: '6 min read',
        title: 'Navigate workbooks and manage columns',
        summary: 'Ctrl+G opens Navigator: jump anywhere, browse workbook structure, and control column visibility on the active sheet or explicitly selected compatible sheets across open workbooks.',
        related: ['favorites', 'workbook-workspace', 'spreadsheet-editing'],
        body: `
<p class="doc-intro">Navigator is the fastest way to move around a workbook: press <b>Ctrl+G</b> (or choose <b>Navigate</b>) and jump to a sheet, cell, or range by name, browse the workbook's structure, or manage column visibility on sheets with too many columns to scroll.</p>
<h2 id="goto">Go to a sheet, cell, or range</h2>
<ol class="steps">
<li>Press <b>Ctrl+G</b> and type in the <b>Go to sheet, cell, or range</b> field.</li>
<li>Use any of these forms: a sheet name (<code>Sales</code>), a sheet-qualified cell (<code>Sales!B25</code>), or a range (<code>C5:C10</code>).</li>
<li>Press <b>Enter</b>. XLTab activates the target sheet, selects the range, and scrolls it into view.</li>
</ol>
<p>Invalid input — such as a sheet name that does not exist — reports a clear message listing what is available instead of closing the dialog.</p>
<h2 id="structure">Structure tab: sheets, tables, sections</h2>
<p>The <b>Structure</b> tab lists the workbook's geography in three groups:</p>
<table class="doc-table"><thead><tr><th>Group</th><th>Contents</th></tr></thead><tbody>
<tr><td>Sheets</td><td>Every worksheet; choosing one activates it.</td></tr>
<tr><td>Excel tables</td><td>Named tables with their ranges (for example <code>Orders!A1:C3</code>).</td></tr>
<tr><td>Populated sections</td><td>Distinct used regions detected on each sheet — useful for workbooks that hold several tables per sheet.</td></tr>
</tbody></table>
<p>The <b>Filter workbook structure</b> field narrows all three groups at once by name or location.</p>
<figure class="doc-media frame"><img src="../assets/p/navigator-structure.webp" width="2800" height="1718" loading="lazy" decoding="async" alt="Navigator dialog structure tab listing sheets Excel tables and populated sections with a filter field" /><figcaption>The Structure tab groups sheets, Excel tables, and populated sections, with one filter field for all three.</figcaption></figure>
<h2 id="columns">Columns tab: hide and show columns</h2>
<p>The <b>Columns</b> tab lists every used column on the active sheet — its letter (A … Z … AA … BF), the row-1 header label when one exists, and a <b>HIDDEN</b> badge for hidden columns. Sheets with hundreds of columns stay responsive: the list scrolls inside the dialog and remains manageable.</p>
<figure class="doc-media frame"><img src="../assets/p/navigator-columns.webp" width="2800" height="1718" loading="lazy" decoding="async" alt="Navigator columns tab showing column letters header labels hidden badges checkboxes eye toggles bulk actions and the search columns field" /><figcaption>The Columns tab: per-column eye toggles, checkbox bulk actions, a dedicated column search, and a list that scrolls inside the dialog.</figcaption></figure>
<ul class="check-list">
<li><b>Jump to a column</b> — click a row to activate that column on the sheet.</li>
<li><b>Toggle one column</b> — the eye button hides or shows that column and keeps the dialog open for more changes.</li>
<li><b>Select several</b> — checkboxes mark columns for a bulk action; filtered results stay selectable. Drag downward from a checkbox to paint its new setting across adjacent rows, or click one checkbox and Shift-click another to apply that setting to the inclusive range.</li>
<li><b>Search columns</b> — the field beside the actions matches column letters and header names.</li>
<li>Names that fit display in full; an unusually long header scrolls horizontally within its own row.</li>
</ul>
<h2 id="bulk">Bulk actions and what they mean</h2>
<table class="doc-table"><thead><tr><th>Action</th><th>Behavior</th></tr></thead><tbody>
<tr><td><b>Show all</b></td><td>Unhides every hidden column on the sheet.</td></tr>
<tr><td><b>Hide selected</b></td><td>Hides exactly the checked columns.</td></tr>
<tr><td><b>Show selected</b></td><td>Shows the checked columns <em>and hides everything else</em> — “show only these.”</td></tr>
</tbody></table>
<p>By default each action applies to the active sheet, closes the dialog, and returns you to the workbook — so a bulk change is a single deliberate step, not a mode you have to exit. Both selected-column actions enable whenever at least one column is checked; hiding an already-hidden column is a safe no-op.</p>
<h2 id="cross-workbook">Cross-workbook targeting</h2>
<p>When other workbooks are open, the Columns tab can also target their sheets. Sheets with exactly compatible row-1 headers are normally selectable, even when their sheet names differ. Sheets with incompatible headers remain visible but are flagged with the first exact mismatch — for example a case difference or an extra non-empty header — instead of silently disappearing. Target checkbox lists support the same drag-painting and Shift-click range gestures as the column list.</p>
<p>Before any cross-workbook change is applied, XLTab blocks selected incompatible targets and shows a warning naming the first mismatch. You can cancel everything or dismiss the warning and apply only to the current sheet plus compatible targets. Target selections are remembered only for the app session and are never written to disk.</p>
<div class="callout warning"><b>Hidden columns are not deleted.</b> Hiding changes visibility only — formulas, values, and references keep working. There is deliberately no “hide every column” button; hiding a whole sheet's columns leaves a blank grid and is almost never the intent.</div>
<h2 id="read-only">Read-only safety</h2>
<p>Navigator is hidden for diff/no-workbook states, and read-only search-evidence tabs show the Columns list without editing controls — you can still see the structure, but the eye toggles, checkboxes, and bulk buttons do not appear.</p>`
      }
    ]
  }
]
