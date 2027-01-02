// SPDX-License-Identifier: Apache-2.0

import TutoringSessionRequest from '../components/TutoringSessionRequest';

export default function AboutPage() {
  return (
    <>
      <div className="page-intro">
        <p className="eyebrow">About</p>
        <h1>
          Math <span className="brand-accent">Pinata</span>
        </h1>
        <p>Math Pinata turns coordinate-plane practice into games you want to play.</p>
      </div>

      <div className="about-layout">
        <section className="about-card" aria-labelledby="about-math-pinata-heading">
          <h2 id="about-math-pinata-heading">Making math feel like play</h2>
          <p>
            Math Pinata is a small arcade of coordinate-plane games and practice
            sets. Each activity asks you to read coordinates, spot
            transformations, and check your thinking step by step.
          </p>
          <p>
            Coordinate Darts, Transformation Wizard and the 30m Transformations
            Practice Set share the same board and save progress on this device.
            They are built for classrooms, tutoring sessions, and curious
            learners who want to build confidence without worksheets.
          </p>
          <p>
            Math Pinata is free and open source under the Apache License 2.0 —
            copy it, remix it, and extend it for your own students.
          </p>
        </section>

        <TutoringSessionRequest
          description="Math Pinata was built by a private Geometry tutor who is available for hire. Tutoring is one-to-one and tailored to the learner's level and goals, whether that means plotting points, coordinate geometry, proofs, or preparing for an upcoming test."
        />
      </div>
    </>
  );
}
