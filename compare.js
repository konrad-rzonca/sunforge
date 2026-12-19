// The pair whose names a reader guesses at first (compare.css): the names hide under a question, and the press of its
// button shows them and moves the focus to them. A reader without the script has the names and no question.
for (const pair of document.querySelectorAll('.pair')) {
  const ask = pair.querySelector('.ask');
  ask.hidden = false;
  pair.classList.add('asks');
  ask.querySelector('button').addEventListener('click', () => {
    pair.classList.remove('asks');
    pair.querySelector('.names').focus({ preventScroll: true });
  });
}
