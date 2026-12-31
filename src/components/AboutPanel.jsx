// SPDX-License-Identifier: Apache-2.0

// The tutor's contact address lives here so it is easy to change in one place.
const TUTOR_EMAIL = 'sahnunhm@gmail.com';
const SESSION_SUBJECT = 'Free 30-minute geometry intro & diagnostic session';
const SESSION_BODY = [
  'Hi,',
  '',
  'I would like to request a free 30-minute introductory and diagnostic geometry session.',
  '',
  "Student's grade or level: ",
  'Topics or goals: ',
  'Best days and times to meet: ',
  'Preferred format (online / in person): ',
  '',
  'Thank you!',
].join('\n');

const introMailto = `mailto:${TUTOR_EMAIL}?subject=${encodeURIComponent(
  SESSION_SUBJECT,
)}&body=${encodeURIComponent(SESSION_BODY)}`;

/** About tab: the game's purpose, open-source license and tutoring offer. */
export default function AboutPanel() {
  return (
    <>
      <section className="about-card" aria-labelledby="about-goal-heading">
        <p className="eyebrow">About</p>
        <h2 id="about-goal-heading">Making math fun, one balloon at a time</h2>
        <p>
          Coordinate Darts is a small game with a big goal: make math feel like
          play. Every throw asks you to read an ordered pair, find that point on
          the grid, and test your answer. It is built for classrooms, tutoring
          sessions, and curious learners who want to build coordinate confidence
          without worksheets.
        </p>
        <p>
          The game is free and open source under the Apache License 2.0 — copy
          it, remix it, and extend it for your own students.
        </p>
      </section>

      <section className="about-card about-card--tutor" aria-labelledby="about-tutor-heading">
        <p className="eyebrow">Private Geometry tutoring</p>
        <h2 id="about-tutor-heading">Learn with the game's developer</h2>
        <p>
          Coordinate Darts was built by a private Geometry tutor who is
          available for hire. Tutoring is one-to-one and tailored to the
          learner's level and goals, whether that means plotting points,
          coordinate geometry, proofs, or preparing for an upcoming test.
        </p>
        <a className="button button--primary about-cta" href={introMailto}>
          Request a free 30-minute intro &amp; diagnostic session
        </a>
        <p className="about-contact">
          Prefer to write directly?{' '}
          <a href={`mailto:${TUTOR_EMAIL}`}>{TUTOR_EMAIL}</a>
        </p>
        <p className="about-note">
          The free session is a short conversation about the student's goals,
          strengths, and the kind of support that would help most.
        </p>
      </section>
    </>
  );
}
