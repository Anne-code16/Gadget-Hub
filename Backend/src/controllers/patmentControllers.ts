import { Request, Response } from "express";
import Stripe from "stripe";

// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: "2023-08-16"  as string});
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2023-08-16" as unknown as "2026-02-25.clover",
});

export const processPayment = async (req: Request, res: Response) => {
  const { name, email, card, expiry, cvv, cart } = req.body;

  if (!name || !email || !card || !expiry || !cvv || !Array.isArray(cart) || !cart.length) {
    return res.status(400).json({ message: "Invalid payment details" });
  }

  try {
    // Convert MM/YY to month & year
    const [expMonth, expYear] = expiry.split("/").map((x: string) => parseInt(x));

    // Create a payment method
    const paymentMethod = await stripe.paymentMethods.create({
      type: "card",
      card: {
        number: card,
        exp_month: expMonth,
        exp_year: 2000 + expYear, // e.g., "26" => 2026
        cvc: cvv,
      },
      billing_details: {
        name,
        email,
      },
    });

    // Calculate total in cents
    const amount = Math.round(
      cart.reduce((sum: number, item: any) => sum + parseFloat(item.price.replace("$", "")) * item.quantity, 0) * 100
    );

    // Create PaymentIntent
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: "usd",
      payment_method: paymentMethod.id,
      confirm: true, // immediately confirm
      receipt_email: email,
      description: `GadgetHub order for ${name}`,
    });

    return res.json({
      success: true,
      message: "Payment processed successfully",
      orderId: `ORDER-${Math.floor(100000 + Math.random() * 900000)}`,
      paymentId: paymentIntent.id,
    });
  } catch (error: any) {
    console.error("Stripe payment error:", error);
    return res.status(400).json({ success: false, message: error.message });
  }
};