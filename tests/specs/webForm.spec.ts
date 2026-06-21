import { test, expect } from '../fixtures';
import { formInputs, expectedResults } from '../data/webFormData';
import { ensureScreenshotDir, dataPath } from '../utils/helpers';

test.describe('Web Form - Selenium Demo', () => {
  test.beforeAll(() => {
    ensureScreenshotDir();
  });

  test.beforeEach(async ({ webFormPage }) => {
    await webFormPage.navigate();
  });

  test('should complete and submit the web form correctly', async ({
    webFormPage,
    page,
  }) => {
    // ── 1. Text input ─────────────────────────────────────────────────────────
    await test.step('1. Fill text input with "Entro QA"', async () => {
      await webFormPage.fillTextInput(formInputs.textInput);
      await expect(webFormPage.textInput).toHaveValue(formInputs.textInput);
    });

    // ── 2. Password ───────────────────────────────────────────────────────────
    await test.step('2. Fill password input with "P@ssw0rd!"', async () => {
      await webFormPage.fillPassword(formInputs.password);
      await expect(webFormPage.passwordInput).toHaveValue(formInputs.password);
    });

    // ── 3. Textarea ───────────────────────────────────────────────────────────
    await test.step('3. Fill textarea with test text', async () => {
      await webFormPage.fillTextarea(formInputs.textarea);
      await expect(webFormPage.textarea).toHaveValue(formInputs.textarea);
    });

    // ── 4. Disabled input ─────────────────────────────────────────────────────
    await test.step('4. Verify disabled input is disabled and uneditable', async () => {
      await webFormPage.verifyDisabledInput();
    });

    // ── 5. Readonly input ─────────────────────────────────────────────────────
    await test.step('5. Verify readonly input cannot be changed', async () => {
      await webFormPage.verifyReadonlyInput(formInputs.readonlyOriginalValue);
    });

    // ── 6. Dropdown (select) ──────────────────────────────────────────────────
    await test.step('6. Select "One" from dropdown', async () => {
      await webFormPage.selectFromDropdown(formInputs.selectOption);
      await expect(webFormPage.selectDropdown).toHaveValue('1');
    });

    // ── 7. Dropdown (datalist) ────────────────────────────────────────────────
    await test.step('7. Type "Chicago" in datalist input', async () => {
      await webFormPage.fillDatalist(formInputs.datalistOption);
      await expect(webFormPage.datalistInput).toHaveValue(formInputs.datalistOption);
    });

    // ── 8. File input ─────────────────────────────────────────────────────────
    await test.step('8. Upload test image file', async () => {
      const imagePath = dataPath('test-image.png');
      await webFormPage.uploadFile(imagePath);
      const fileInputElement = webFormPage.fileInput;
      // Verify file was attached by checking input is no longer empty
      const fileValue = await fileInputElement.inputValue();
      expect(fileValue).toBeTruthy();
    });

    // ── 9. Checkboxes ─────────────────────────────────────────────────────────
    await test.step('9. Uncheck "Checked checkbox" and check "Default checkbox"', async () => {
      await webFormPage.uncheckCheckedCheckbox();
      await webFormPage.checkDefaultCheckbox();
    });

    // ── 10. Radio buttons ─────────────────────────────────────────────────────
    await test.step('10. Select "Default radio"', async () => {
      await webFormPage.selectDefaultRadio();
    });

    // ── 11. Color picker ──────────────────────────────────────────────────────
    await test.step('11. Set color picker to red (#ff0000)', async () => {
      await webFormPage.setColorPicker(formInputs.colorValue);
    });

    // ── 12. Date picker ───────────────────────────────────────────────────────
    await test.step('12. Set date picker to 14/02/2026', async () => {
      await webFormPage.setDatePicker(formInputs.dateValue);
    });

    // ── 13. Range slider ──────────────────────────────────────────────────────
    await test.step('13. Move range slider to maximum (rightmost)', async () => {
      await webFormPage.setRangeToMax();
    });

    // ── 14. Screenshot before Submit ──────────────────────────────────────────
    await test.step('14. Capture screenshot before submitting the form', async () => {
      await page.screenshot({
        path: 'test-results/screenshots/before-submit.png',
        fullPage: true,
      });
    });

    // ── 14. Click Submit ──────────────────────────────────────────────────────
    await test.step('14. Click Submit button', async () => {
      await webFormPage.clickSubmit();
    });

    // ── 15. Verify Form Submitted page ────────────────────────────────────────
    await test.step('15. Verify navigation to "Form submitted" page and capture screenshot', async () => {
      await webFormPage.verifyFormSubmitted();
      await page.screenshot({
        path: 'test-results/screenshots/after-submit.png',
        fullPage: true,
      });
      await expect(page).toHaveTitle(/Web form/i);
    });
  });

  // ── Isolated unit-style verifications ───────────────────────────────────────

  test('should verify disabled input is not editable', async ({ webFormPage }) => {
    await webFormPage.verifyDisabledInput();
  });

  test('should verify readonly input value does not change', async ({ webFormPage }) => {
    await webFormPage.verifyReadonlyInput(formInputs.readonlyOriginalValue);
  });
});
