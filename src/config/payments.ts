/**
 * Payment switches.
 * Card and PayPal ship disabled. Flip a flag to turn that method on.
 * PayPal also needs NEXT_PUBLIC_PAYPAL_CLIENT_ID in .env.local.
 * Card payments reveal a Stripe mount point — see CardPaymentSlot.
 * Rakuten Pay is a checkout notice only. It does not charge a Rakuten account.
 */
export const ENABLE_CARD_PAYMENTS = false;
export const ENABLE_PAYPAL_PAYMENTS = false;
export const SHOW_RAKUTEN_PAY = true;
