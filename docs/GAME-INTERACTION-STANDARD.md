# EVERDREAM Game Interaction Standard

## Principle
Use one clear primary action per turn. Avoid making players click multiple redundant buttons for the same action. Keep necessary strategic choices, but automate deterministic steps.

## Dice and turn-based games
- One shared die/action control is placed in the central play area.
- The current player's color/name is shown on the control.
- A single tap starts a visible roll animation and then displays the final value.
- The control is disabled while rolling and after a roll until the next legal turn.
- If only one legal piece/action exists, perform it automatically.
- If several legal moves exist, highlight them and ask the player to choose; this is a meaningful strategic decision.
- AI turns run automatically and use the same visible animation/action feedback.
- Do not repeat roll buttons on every player panel when one shared die is clearer.

## Other game genres
- Puzzle games: one tap/click should select or place the chosen item; avoid extra confirmation screens for ordinary moves. Keep undo/hint as optional actions.
- Strategy/board games: highlight legal moves; one tap selects a piece and one tap selects its destination. Auto-pass only when no legal move exists.
- Reaction/arcade games: start with one clear action, then accept direct keyboard/touch input without repeated modal confirmations.
- Word/quiz games: one submit action per answer; preserve answer input and provide immediate feedback.
- Simulation/adventure/creative games: use direct contextual actions and compact panels; don't force a generic dice mechanic.
- Party games: provide clear player hand-off/next-round controls and automatic countdown/round transitions where appropriate.

## Responsive presentation
- Primary board and main action remain visible in the available viewport.
- Use responsive scaling and compact controls before allowing outer-page scrolling.
- Never shrink essential touch targets below comfortable size; if all content cannot fit, use an internal panel/scroll region only for secondary information, not for the primary board/action.
