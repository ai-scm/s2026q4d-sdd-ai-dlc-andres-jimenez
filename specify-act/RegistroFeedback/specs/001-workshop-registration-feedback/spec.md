# Feature Specification: Workshop Registration and Feedback

**Feature Branch**: `001-workshop-registration-feedback`

**Created**: 2026-12-10

**Status**: Draft

**Input**: User description: "App de registro y feedback para un taller. Historia 1: se registra con su nombre (email y rol opcionales). Historia 2: califica el taller 1-5 y deja un comentario opcional. No construyan login, edición/borrado, ni relación entre feedback y asistente."

## Clarifications

### Session 2026-12-10

- Q: What maximum length should the optional feedback comment allow? → A: 1,000 Unicode code points.
- Q: Should the optional attendee role be free text or chosen from a predefined list? → A: Chosen
  from a predefined list.
- Q: Which role labels should attendees be able to select? → A: Participant, Instructor,
  Organizer, Other.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Register Workshop Attendees (Priority: P1)

A workshop participant opens the app, enters a name, and may optionally enter an email address and
choose a role from a predefined list. After confirming the registration, the participant sees
confirmation that the record was accepted.

**Why this priority**: Registration is the foundation for collecting workshop participation and
is the first required user journey.

**Independent Test**: A participant can submit a name, with and without optional email and role
fields, and receives a successful confirmation for each valid submission.

**Acceptance Scenarios**:

1. **Given** the registration form is open, **When** the participant enters a name and submits,
   **Then** the registration is accepted.
2. **Given** the registration form is open, **When** the participant enters a name, email, and role
   from the predefined options and submits, **Then** all provided values are accepted with the name.
3. **Given** the registration form is open, **When** the participant submits without a name,
   **Then** the participant receives a clear validation message and no registration is accepted.
4. **Given** the registration form is open, **When** the participant provides a role, **Then** the
   role is one of Participant, Instructor, Organizer, or Other.

---

### User Story 2 - Submit Workshop Feedback (Priority: P2)

A workshop participant selects a rating from 1 to 5 and may optionally enter a comment. After
submitting, the participant sees confirmation that the feedback was accepted.

**Why this priority**: Feedback captures the workshop outcome and is independently useful without
requiring attendee registration data.

**Independent Test**: A participant can submit ratings 1 through 5, with and without a comment,
and receives confirmation for each valid submission.

**Acceptance Scenarios**:

1. **Given** the feedback form is open, **When** the participant selects a rating and submits,
   **Then** the feedback is accepted.
2. **Given** the feedback form is open, **When** the participant selects a rating and enters a
   comment, **Then** both values are accepted.
3. **Given** the feedback form is open, **When** the participant submits without selecting a
   rating, **Then** the participant receives a clear validation message and no feedback is accepted.

---

### Edge Cases

- What happens when a required name or rating contains only whitespace? The submission is rejected
  with a clear validation message.
- How does the app handle an email that is malformed? The submission is rejected with a
  clear validation message while the email field remains optional.
- How does the app handle two participants with the same name? Both registrations are accepted
  independently because participants are not required to be unique.
- How does the app handle a role outside the predefined options? The registration is rejected with
  a clear validation message.
- What happens when a comment or optional field is omitted? The submission is accepted with that
  field left empty.
- How does the app handle a rating outside 1 through 5? The submission is rejected.
- How are comments longer than 1,000 Unicode code points handled? The submission is rejected with a clear
  validation message.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST allow an attendee to submit a non-empty name.
- **FR-002**: The system MUST allow an attendee to omit email and role during registration.
- **FR-003**: The system MUST accept a valid email when provided and reject malformed email values.
- **FR-004**: The system MUST allow registration information to be submitted without account
  creation or sign-in.
- **FR-005**: The system MUST allow an attendee to submit a workshop rating with a whole-number
  value from 1 through 5.
- **FR-006**: The system MUST allow a feedback comment to be omitted.
- **FR-007**: The system MUST reject feedback submissions that do not include a rating.
- **FR-008**: The system MUST confirm successful registration and successful feedback submission
  to the participant.
- **FR-009**: The system MUST reject submissions that contain only whitespace in a required text
  field.
- **FR-010**: The system MUST accept multiple registrations and feedback submissions independently.
- **FR-011**: The system MUST NOT provide login or authentication behavior.
- **FR-012**: The system MUST NOT provide editing or deletion behavior for registrations or
  feedback.
- **FR-013**: The system MUST NOT associate a feedback submission with a specific attendee
  registration.
- **FR-014**: The system MUST preserve each accepted registration and feedback submission as a
  separate record.
- **FR-015**: The system MUST reject feedback comments longer than 1,000 Unicode code points and show a
  clear validation message.
- **FR-016**: The system MUST allow an attendee to optionally select one of these roles:
  Participant, Instructor, Organizer, or Other.
- **FR-017**: The system MUST reject a provided role that is not one of the predefined options.

### Key Entities *(include if feature involves data)*

- **AttendeeRegistration**: A submitted workshop registration containing a name and optional email
  and role selected from Participant, Instructor, Organizer, or Other.
- **WorkshopFeedback**: An independent submitted workshop rating and optional comment.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: At least 95% of participants can complete a valid registration on the first attempt.
- **SC-002**: At least 95% of participants can complete valid feedback with a rating on the first
  attempt.
- **SC-003**: 100% of submissions with a missing name or rating are prevented from being accepted
  and receive a visible validation message.
- **SC-004**: 100% of accepted ratings are whole-number values between 1 and 5.
- **SC-005**: 100% of valid submissions with optional fields omitted are accepted successfully.
- **SC-006**: Participants receive confirmation of acceptance within 2 seconds under normal
  workshop network conditions.
- **SC-007**: 100% of comments longer than 1,000 Unicode code points are prevented from being accepted and
  receive a visible validation message.
- **SC-008**: 100% of accepted registrations with a role contain one of the four predefined role
  labels: Participant, Instructor, Organizer, or Other.

## Assumptions

- Workshop attendees submit one registration and may submit one or more feedback entries.
- An email format check is expected when an email is provided.
- The app is used at a workshop through an accessible device and does not require account access.
