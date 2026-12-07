import { Page, Locator, expect } from '@playwright/test';

export class PaymentPage {
  readonly page: Page;
  readonly pageHeading: Locator;
  readonly paymentAmountBox: Locator;
  readonly orderSummaryTitle: Locator;
  readonly detailToggleButton: Locator;
  readonly orderDetailContent: Locator;
  readonly cancelOrderButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageHeading = page.getByRole('heading', { name: 'ชำระเงิน' });
    this.paymentAmountBox = page.locator('[data-testid="payment-amount"]');
    this.orderSummaryTitle = page.getByText('สรุปคำสั่งซื้อ');
    this.detailToggleButton = page.getByRole('button', { name: 'รายละเอียด' });
    this.orderDetailContent = page.locator('[data-testid="order-detail-content"]');
    this.cancelOrderButton = page.getByRole('button', { name: 'ยกเลิกการทำรายการ' });
  }

  async expectOrderSummaryMatches(expectedAmount: string) {
    await expect(this.pageHeading).toBeVisible();
    await expect(this.orderSummaryTitle).toBeVisible();
    await expect(this.paymentAmountBox).toHaveText(`${expectedAmount} บาท`);
    await this.detailToggleButton.click();
    await expect(this.orderDetailContent).toContainText(`${expectedAmount} แคช`);
  }
}

