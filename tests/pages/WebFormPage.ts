import { Page, Locator, expect } from '@playwright/test';
import { WEB_FORM_URL } from '../data/webFormData';

export class WebFormPage {
  readonly page: Page;

  // Form field locators
  readonly textInput: Locator;
  readonly passwordInput: Locator;
  readonly textarea: Locator;
  readonly disabledInput: Locator;
  readonly readonlyInput: Locator;
  readonly selectDropdown: Locator;
  readonly datalistInput: Locator;
  readonly fileInput: Locator;
  readonly checkedCheckbox: Locator;
  readonly defaultCheckbox: Locator;
  readonly checkedRadio: Locator;
  readonly defaultRadio: Locator;
  readonly colorPicker: Locator;
  readonly datePicker: Locator;
  readonly rangeSlider: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.textInput = page.locator('#my-text-id');
    this.passwordInput = page.locator('input[name="my-password"]');
    this.textarea = page.locator('textarea[name="my-textarea"]');
    this.disabledInput = page.locator('input[name="my-disabled"]');
    this.readonlyInput = page.locator('input[name="my-readonly"]');
    this.selectDropdown = page.locator('select[name="my-select"]');
    this.datalistInput = page.locator('input[name="my-datalist"]');
    this.fileInput = page.locator('input[name="my-file"]');
    this.checkedCheckbox = page.locator('#my-check-1');
    this.defaultCheckbox = page.locator('#my-check-2');
    this.checkedRadio = page.locator('#my-radio-1');
    this.defaultRadio = page.locator('#my-radio-2');
    this.colorPicker = page.locator('input[name="my-colors"]');
    this.datePicker = page.locator('input[name="my-date"]');
    this.rangeSlider = page.locator('input[name="my-range"]');
    this.submitButton = page.locator('button[type="submit"]');
  }

  async navigate(): Promise<void> {
    await this.page.goto(WEB_FORM_URL);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async fillTextInput(value: string): Promise<void> {
    await this.textInput.fill(value);
  }

  async fillPassword(value: string): Promise<void> {
    await this.passwordInput.fill(value);
  }

  async fillTextarea(value: string): Promise<void> {
    await this.textarea.fill(value);
  }

  async verifyDisabledInput(): Promise<void> {
    await expect(this.disabledInput).toBeDisabled();
  }

  async verifyReadonlyInput(originalValue: string): Promise<void> {
    await expect(this.readonlyInput).toHaveAttribute('readonly', '');
    // Attempt to change via keyboard — fill() refuses readonly fields by design,
    // so we use keyboard.type() to simulate a real user typing
    await this.readonlyInput.click();
    await this.page.keyboard.press('Control+a');
    await this.page.keyboard.type('Try to change');
    await expect(this.readonlyInput).toHaveValue(originalValue);
  }

  async selectFromDropdown(optionLabel: string): Promise<void> {
    await this.selectDropdown.selectOption({ label: optionLabel });
  }

  async fillDatalist(value: string): Promise<void> {
    await this.datalistInput.fill(value);
    // Dismiss the suggestion list with Escape to avoid accidentally submitting the form
    await this.page.keyboard.press('Escape');
  }

  async uploadFile(filePath: string): Promise<void> {
    await this.fileInput.setInputFiles(filePath);
  }

  async uncheckCheckedCheckbox(): Promise<void> {
    if (await this.checkedCheckbox.isChecked()) {
      await this.checkedCheckbox.uncheck();
    }
    await expect(this.checkedCheckbox).not.toBeChecked();
  }

  async checkDefaultCheckbox(): Promise<void> {
    if (!(await this.defaultCheckbox.isChecked())) {
      await this.defaultCheckbox.check();
    }
    await expect(this.defaultCheckbox).toBeChecked();
  }

  async selectDefaultRadio(): Promise<void> {
    await this.defaultRadio.check();
    await expect(this.defaultRadio).toBeChecked();
  }

  async setColorPicker(hexColor: string): Promise<void> {
    // Use evaluate to set value and dispatch events because the native
    // OS color dialog cannot be driven by keyboard in headless/headed mode
    await this.page.evaluate((color) => {
      const input = document.querySelector('input[name="my-colors"]') as HTMLInputElement;
      input.value = color;
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
    }, hexColor);
    await expect(this.colorPicker).toHaveValue(hexColor);
  }

  async setDatePicker(dateValue: string): Promise<void> {
    // dateValue must be in YYYY-MM-DD format
    await this.datePicker.fill(dateValue);
    await expect(this.datePicker).toHaveValue(dateValue);
  }

  async setRangeToMax(): Promise<void> {
    const max = await this.rangeSlider.evaluate((el) => (el as HTMLInputElement).max || '10');
    await this.page.evaluate((maxVal) => {
      const slider = document.querySelector('input[name="my-range"]') as HTMLInputElement;
      slider.value = maxVal;
      slider.dispatchEvent(new Event('input', { bubbles: true }));
      slider.dispatchEvent(new Event('change', { bubbles: true }));
    }, max);
    await expect(this.rangeSlider).toHaveValue(max);
  }

  async captureScreenshot(name: string): Promise<Buffer> {
    return await this.page.screenshot({
      path: `test-results/screenshots/${name}.png`,
      fullPage: true,
    });
  }

  async clickSubmit(): Promise<void> {
    await this.submitButton.click();
  }

  async verifyFormSubmitted(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
    await expect(this.page.locator('h1')).toContainText('Form submitted');
  }
}
