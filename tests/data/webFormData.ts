import path from 'path';

export const WEB_FORM_URL = '/selenium/web/web-form.html';

export const formInputs = {
  textInput: 'Entro QA',
  password: 'P@ssw0rd!',
  textarea: 'This is a test textarea input.',
  readonlyOriginalValue: 'Readonly input',
  selectOption: 'One',
  datalistOption: 'Chicago',
  colorValue: '#ff0000',
  dateValue: '2026-02-14',
  imagePath: path.join(__dirname, 'test-image.png'),
};

export const expectedResults = {
  pageTitle: 'Form submitted',
  disabledPlaceholder: 'Disabled input',
};
