function showMessage(messageElement, message, state) {
  messageElement.textContent = message;
  messageElement.dataset.state = state;
}

async function submitForm(form, endpoint, getPayload, successMessage) {
  const messageElement = form.querySelector('.form-message');
  const submitButton = form.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  showMessage(messageElement, '', '');

  let response;
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(getPayload(new FormData(form))),
    });
  } catch {
    showMessage(messageElement, 'Unable to reach the server. Please try again.', 'error');
    submitButton.disabled = false;
    return;
  }

  let result;
  try {
    result = await response.json();
  } catch {
    showMessage(messageElement, 'The server returned an unreadable response.', 'error');
    submitButton.disabled = false;
    return;
  }

  if (!response.ok) {
    showMessage(messageElement, result.error || 'Please check your information and try again.', 'error');
    submitButton.disabled = false;
    return;
  }

  form.reset();
  showMessage(messageElement, successMessage, 'success');
  submitButton.disabled = false;
}

const registrationForm = document.querySelector('#registrationForm');
registrationForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!registrationForm.reportValidity()) {
    return;
  }

  submitForm(
    registrationForm,
    '/api/registrations',
    (formData) => ({
      name: formData.get('name'),
      email: formData.get('email'),
      role: formData.get('role'),
    }),
    'Your registration has been accepted.',
  );
});

const feedbackForm = document.querySelector('#feedbackForm');
feedbackForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!feedbackForm.reportValidity()) {
    return;
  }

  const formData = new FormData(feedbackForm);
  const comment = formData.get('comment');
  if ([...comment].length > 1000) {
    showMessage(
      feedbackForm.querySelector('.form-message'),
      'Comment must not exceed 1,000 characters.',
      'error',
    );
    feedbackForm.querySelector('#comment').focus();
    return;
  }

  submitForm(
    feedbackForm,
    '/api/feedback',
    (values) => ({
      rating: Number(values.get('rating')),
      comment: values.get('comment'),
    }),
    'Your feedback has been accepted.',
  );
});
