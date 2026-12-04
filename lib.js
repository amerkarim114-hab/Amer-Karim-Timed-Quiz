// Amer Karim Timed Quiz: practice for timed single-attempt competitions. Parse questions, run one attempt, score it.
(function (root) {
  // Format, one question per block, blocks separated by a blank line:
  // Question text
  // *correct choice
  // wrong choice
  // wrong choice
  function parse(text) {
    var blocks = String(text).replace(/\r/g, '').split(/\n\s*\n/).map(function (b) { return b.split('\n').map(function (l) { return l.trim(); }).filter(Boolean); }).filter(function (b) { return b.length; });
    return blocks.map(function (b, i) {
      if (b.length < 3) throw new Error('Question ' + (i + 1) + ' needs a text and at least 2 choices');
      var choices = b.slice(1), ans = -1;
      choices = choices.map(function (c, j) { if (c[0] === '*') { if (ans !== -1) throw new Error('Question ' + (i + 1) + ' has more than one correct choice'); ans = j; return c.slice(1).trim(); } return c; });
      if (ans === -1) throw new Error('Question ' + (i + 1) + ' has no correct choice (start it with *)');
      if (choices.some(function (c) { return !c; })) throw new Error('Question ' + (i + 1) + ' has an empty choice');
      return { q: b[0], choices: choices, answer: ans };
    });
  }
  // Seeded shuffle so each attempt order can be reproduced in tests.
  function shuffle(arr, rnd) { var a = arr.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function prepare(questions, rnd) { return shuffle(questions, rnd).map(function (q) { var idx = shuffle(q.choices.map(function (_, i) { return i; }), rnd); return { q: q.q, choices: idx.map(function (i) { return q.choices[i]; }), answer: idx.indexOf(q.answer) }; }); }
  // answers[i] = chosen index or null/undefined (skipped). Wrong = -0 penalty by default; negative marking optional.
  function score(questions, answers, penalty) {
    penalty = penalty || 0; var right = 0, wrong = 0, skipped = 0;
    questions.forEach(function (q, i) { var a = answers[i]; if (a === null || a === undefined) skipped++; else if (a === q.answer) right++; else wrong++; });
    var points = right - wrong * penalty;
    return { right: right, wrong: wrong, skipped: skipped, points: Math.round(points * 100) / 100, percent: questions.length ? Math.round(right / questions.length * 1000) / 10 : 0 };
  }
  function remaining(startMs, limitSec, nowMs) { return Math.max(0, Math.ceil(limitSec - (nowMs - startMs) / 1000)); }
  var api = { parse: parse, prepare: prepare, score: score, remaining: remaining, shuffle: shuffle };
  if (typeof module !== 'undefined') module.exports = api; else root.Quiz = api;
})(this);
