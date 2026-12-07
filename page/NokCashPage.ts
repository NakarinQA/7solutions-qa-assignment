import { Page, Locator, expect } from "@playwright/test";

export class NokCashPage {
  readonly page: Page;
  readonly amountInput: Locator;
  readonly clearInputButton: Locator;
  readonly totalPaymentText: Locator;
  readonly topupSubmitButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.amountInput = page.getByPlaceholder("กรอกจำนวนแคชที่ต้องการเติม");
    this.clearInputButton = page.locator('[data-testid="clear-amount"]');
    this.totalPaymentText = page.locator('[data-testid="total-payment"]');
    this.topupSubmitButton = page.getByRole("button", { name: "เติมนกแคช" });
  }

  async selectPresetAmount(amount: string) {
    await this.page
      .getByRole("button", { name: `+${amount}`, exact: true })
      .click();
  }
  async enterCustomAmount(amount: string) {
    await this.amountInput.fill(amount);
  }

  async clearAmount() {
    await this.clearInputButton.click();
  }

  async expectTotalPayment(expectedAmount: string) {
    await expect(this.totalPaymentText).toHaveText(`${expectedAmount} บาท`);
  }

  async expectSubmitEnabled(enabled: boolean) {
    if (enabled) {
      await expect(this.topupSubmitButton).toBeEnabled();
    } else {
      await expect(this.topupSubmitButton).toBeDisabled();
    }
  }

  async proceedToPayment() {
    await this.topupSubmitButton.click();
  }
}
