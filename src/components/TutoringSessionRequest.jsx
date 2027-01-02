// SPDX-License-Identifier: Apache-2.0

import { useId } from 'react';

// The tutor's contact address lives here so it is easy to change in one place.
const TUTOR_EMAIL = 'sahnunhm@gmail.com';
const TUTOR_SESSION_REQUEST_SUBJECT = 'Free 30-minute geometry intro & diagnostic session';
const TUTOR_SESSION_REQUEST_BODY = [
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

const TUTOR_SESSION_REQUEST_MAILTO = `mailto:${TUTOR_EMAIL}?subject=${encodeURIComponent(
  TUTOR_SESSION_REQUEST_SUBJECT,
)}&body=${encodeURIComponent(TUTOR_SESSION_REQUEST_BODY)}`;

/** Tutoring offer card with a pre-filled email requesting a free intro session. */
export default function TutoringSessionRequest({ description }) {
  const headingId = `tutoring-session-request-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;

  return (
    <section className="about-card about-card-tutor" aria-labelledby={headingId}>
      <p className="eyebrow">Private Geometry tutoring</p>
      <h2 id={headingId}>Learn with the developer</h2>
      <p>{description}</p>
      <a className="button button-primary about-cta" href={TUTOR_SESSION_REQUEST_MAILTO}>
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
  );
}
