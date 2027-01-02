// SPDX-License-Identifier: Apache-2.0

import TutoringSessionRequest from './TutoringSessionRequest';

/** Coordinate Darts game-specific About tab content. Hidden behind SHOW_ABOUT. */
export default function AboutPanel() {
  return (
    <div className="about-layout">
      <section className="about-card" aria-labelledby="about-darts-goal-heading">
        <p className="eyebrow">About Coordinate Darts</p>
        <h2 id="about-darts-goal-heading">Making math fun, one balloon at a time</h2>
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

      <TutoringSessionRequest
        description="Coordinate Darts was built by a private Geometry tutor who is available for hire. Tutoring is one-to-one and tailored to the learner's level and goals, whether that means plotting points, coordinate geometry, proofs, or preparing for an upcoming test."
      />
    </div>
  );
}
