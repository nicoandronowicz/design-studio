// The parts of the proposal that are data. The scope board, the scope table, the counts and the roadmap read from here,
// so a date or an item changes in one place.
window.DECK = {
  // when: label and date for each group, in order. The board colors follow the same order.
  when: ['First release, [date]', 'Final launch, [date]', 'After launch, same price'],
  // icon, name, what it includes, size (S, M, L), group (0, 1, 2)
  scope: [
    ['search', 'Court search', 'By place, time, surface and level', 'L', 0],
    ['message-square-quote', 'Ask for a match', 'Questions in plain language, by text or voice', 'L', 0],
    ['sparkles', 'Partner matching', 'One headline reason and up to three more', 'L', 0],
    ['bell', 'Push notifications', 'Matches, weather and reminders, with preferences', 'M', 0],
    ['calendar', 'Bookings', 'Book, move and cancel, synced with the club', 'M', 0],
    ['shield-check', 'Consent and data rights', 'Consent, access, correction and deletion', 'M', 0],
    ['users', 'Player profile', 'Level, availability and last matches', 'S', 0],
    ['wallet', 'Payments', 'Cards and club credit, with receipts', 'L', 1],
    ['messages-square', 'Group chat', 'One chat per match, closed after a week', 'M', 1],
    ['star', 'Ratings', 'Rate the court and the match in one tap', 'S', 1],
    ['mic', 'Voice onboarding', 'A short call that completes the profile', 'L', 2],
    ['globe', 'Second language', 'All screens and notifications', 'M', 2],
  ],
  roadmap: {
    start: '2027-01-18', // a Monday. Week labels are computed from it
    phases: [['Foundation', 1, 'ink'], ['Core Build', 6, 'ink'], ['Pre-release', 2, 'accent2'], ['Launch', 3, 'or']], // name, weeks, color
    rows: [ // icon, label, bars: [from week, to week, text, kind]
      ['pen-tool', 'Design', [[0, 1, 'Direction', 'd'], [1, 6, 'New flows and screens', 'd'], [6, 12, 'Refinement', 'd']]],
      ['code', 'Development', [[0, 1, 'Setup'], [1, 6, 'Core features'], [6, 9, 'Fixes and launch items'], [9, 12, 'Launch fixes']]],
      ['clipboard-check', 'QA and approval', [[1, 6, 'Item by item, every week', 'qa'], [6, 7, 'Full QA', 'qa'], [7, 9, 'Release checks', 'qa'], [9, 10, 'Final QA', 'qa'], [10, 12, 'Release approval', 'qa']]],
      ['store', 'Release', [[7, 9, 'Store approval', 'gr'], [9, 10, 'Live test', 'o'], [10, 12, 'Store approval', 'gr']]],
    ],
  },
};
