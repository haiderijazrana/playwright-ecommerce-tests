import type { Locator, Page } from '@playwright/test';

export interface Customer {
  firstName: string;
  lastName: string;
  postalCode: string;
}

/** Covers the cart, the customer form and the order overview. */
export class CheckoutPage {
  readonly cartItems: Locator;
  readonly error: Locator;
  readonly confirmation: Locator;

  constructor(private readonly page: Page) {
    this.cartItems = page.getByTestId('inventory-item-name');
    this.error = page.getByTestId('error');
    this.confirmation = page.getByTestId('complete-header');
  }

  async start() {
    await this.page.getByTestId('checkout').click();
  }

  async fillCustomer(customer: Customer) {
    await this.page.getByTestId('firstName').fill(customer.firstName);
    await this.page.getByTestId('lastName').fill(customer.lastName);
    await this.page.getByTestId('postalCode').fill(customer.postalCode);
    await this.page.getByTestId('continue').click();
  }

  async totals() {
    const read = async (id: string) => {
      const text = await this.page.getByTestId(id).innerText();
      return Number(text.replace(/[^0-9.]/g, ''));
    };
    return {
      subtotal: await read('subtotal-label'),
      tax: await read('tax-label'),
      total: await read('total-label'),
    };
  }

  async finish() {
    await this.page.getByTestId('finish').click();
  }
}
