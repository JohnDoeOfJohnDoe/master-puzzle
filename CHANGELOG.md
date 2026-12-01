# AENNOEPHISYNTEK — Changelog

Every game update receives a visible version number and an entry here and in the in-game version history. Patch releases fix or refine existing features; minor releases add puzzles or functionality; major releases mark substantial milestones. Preserve existing puzzle IDs, output keys and compatible saves whenever possible.

## v0.3.1 — Minefield feedback and replay

### Added
- Read-only replay of recorded board states, with previous/next controls, autoplay, pause and a position slider. Up to 240 recent frames are saved; replay does not alter live progress or advance the game timer.
- Game-state indicator for locked, playing, paused, mine hit, cleared and replay states.
- Cell legend and persistent most recent mine-hit feedback.

### Fixed (same version)
- Revealing an unflagged mine immediately ends the current Minesweeper attempt. All mines are exposed, the triggered mine is highlighted, incorrect flags are marked, the timer stops and gameplay is locked until retry.
- Flags protect covered cells from direct reveal and chording. Incorrect flag placement may cause a loss when chording. The loss state survives reload; replay is read-only and cannot reverse a loss.
- Retry restores the same verified field and Sudoku safe cells without resetting earlier puzzles. Existing saves made under the previous recoverable-hit rules are not retroactively marked as lost.
- Tested flag protection, direct and chord-triggered loss, mine exposure, incorrect flags, timer freeze, loss persistence, replay, retry, old-save migration and a successful no-guess completion.

### Preserved
- Existing AENNOEPHISYNTEK styling, layout, responsive sizing, counters, flag mode and hints. Classic loss rules supersede the previous recoverable-hit behavior.
- Deterministic minefield, Sudoku dependency, original fragment map, public URL and compatible saved progress.
- Older saves start their replay history at the restored board; moves made before this release cannot be reconstructed.

### Verified
- JavaScript syntax, HTML references, legacy save migration, mine-hit/flag recording, replay seeking and autoplay, read-only saves, restoration, logic-only completion, navigation and reset passed simulated interaction tests.
- Live deployment and browser visual appearance not independently verified. Puzzle 004 remains planned.

## v0.3.0 — The Fractured Field

### Added
- Puzzle 003: deterministic 9×9 Minesweeper with 12 mines and 69 safe cells, activated by the nine-digit coordinate key from Puzzle 002.
- The nine safe starting coordinates and surrounding empty-cell expansions reveal the initial field. The generator verifies a complete solution using basic local Minesweeper deductions before accepting a board.
- Tap-to-reveal, right-click or F-key flagging, mobile flag mode, numbered-cell chording, three deduction hints, recoverable mine hits, mistake counter, timer, pause/resume and reset.
- Independent autosave, navigation gating, and a fragment map containing the 12 mine coordinates and an 81-cell mask for future Puzzle 004 (Jigsaw).

### Improved
- Responsive compact layout; keyboard arrow navigation and accessible cell labels.
- Earlier puzzle resets temporarily lock downstream progress without deleting its saves.

### Verified
- Published key produces 31 initially revealed safe cells and a board solvable without guessing; simulated UI playthrough passed using only visible clues and flags.
- Tested full three-puzzle progression, wrong-key rejection, safe coordinates, mine-hit recovery, flags, hints, timer/pause, save restoration, completion map, return navigation and prerequisite reset/reunlock.

### Unchanged
- Word Search and Sudoku boards, keys, save formats and public URL. Puzzle 004 remains planned; live deployment and actual browser visual appearance not independently verified.

## v0.2.1 — Sudoku assistance

### Added
- Undo (up to 100 moves per session), erase, pencil notes with automatic removal of resolved candidates, and three hints per attempt.
- Mistake counter with no lockout; timer and pause/resume; remaining-digit counts on a 3×3 keypad.
- Row, column, box and matching-number highlights; distinct colors for clues, player entries and errors.
- Persistent notes, mistakes, hint count and elapsed play time.

### Improved
- Immediate incorrect-entry feedback, including incorrect entries restored from older saves; progress measures correct cells rather than merely filled cells.
- Compact responsive controls, separate reset and existing completion-key export.

### Verified
- Original activated 30-clue Sudoku has one solution; all 51 missing cells are solvable using naked singles alone (no guessing).
- JavaScript syntax and simulated interaction tests passed for activation, wrong entries, undo, notes, erase, hints, timer, pause/resume, save/reload, completion, legacy save migration and prerequisite reset.

### Unchanged
- Original Sudoku grid, Word Search, both progression keys, compatible save schema and public URL. Minesweeper remains planned.
- Live deployment and browser visual appearance not independently verified.

## v0.2.0 — The Numerical Gate

### Added
- Puzzle 002: a 9×9 Sudoku with 25 ordinary clues and five key-activated clues. The activated grid has exactly one solution.
- Puzzle navigation and dependency gating: completing Puzzle 001 unlocks Sudoku, and the earned key supplies five actual Sudoku givens.
- On-screen number pad, keyboard input, conflict checking, independent reset, automatic saving and progression export.
- Puzzle 002 produces a nine-digit coordinate key from the completed Sudoku's main diagonal for Puzzle 003 — Minesweeper. The digit at each position specifies the safe column for that row.

### Improved
- Responsive Sudoku layout with controls beside the board on desktop and a compact stacked layout on mobile.
- Returning players keep existing Word Search progress; resetting Puzzle 001 temporarily locks Sudoku without deleting its progress.

### Verified
- Unique-solution solver, JavaScript syntax, HTML ID references, simulated DOM interaction, key rejection, activation, completion, save restoration and dependency reset/reunlock.

### Unchanged
- Original Word Search grid, validation, numeric key and storage schema; public game URL.
- Puzzle 003 remains planned. Live browser deployment and visual layout have not been independently tested.

## v0.1.3 — Public navigation

### Added
- Prominent Play the Game link at the top of the repository README, pointing to the public GitHub Pages website.
- Instructions for visitors and current release label.

### Unchanged
- Game mechanics, layout and saved progress.

## v0.1.2 — Fit-to-screen layout

### Fixed
- Desktop layout places the word list, completion key, and controls beside the board instead of below it.
- Board size adapts to viewport height as well as width; mobile uses a compact stacked layout.
- Reduced vertical spacing while retaining readable letters and normal page scrolling on very short screens.

### Unchanged
- Puzzle data, validation, progression key and browser save schema.

## v0.1.1 — Layout and release history

### Fixed
- Balanced the game layout with a centered 500px maximum container and 414px maximum board, responsive to smaller screens.
- Reduced excess vertical spacing; compact board on short desktop viewports.

### Added
- Visible current version label and expandable in-game release history.
- Repository changelog and versioning convention.

### Unchanged
- Original 9×9 Word Search, five target words, numerical key, validation and browser save format.
- Puzzle 002 remains planned, not implemented.

## v0.1.0 — The Hidden Key

### Added
- Puzzle 001: playable Word Search with endpoint selection and validation.
- Progress indicator, browser-based saving and progression key export.
- Locked Puzzle 002 placeholder.
