# AENNOEPHISYNTEK — Changelog

Every game update receives a visible version number and an entry here and in the in-game version history. Patch releases fix or refine existing features; minor releases add puzzles or functionality; major releases mark substantial milestones. Preserve existing puzzle IDs, output keys and compatible saves whenever possible.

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
