// Payment page, from content-raw/payment.json (+ PayPal form on the live page).
// The source lists no bank account details — only PayPal online and balance on arrival.

export const payment = {
  title: "Online Payment Options",
  intro:
    "Reserve your seat with a USD 270 advance (USD 250 fee + USD 20 PayPal/bank charges). Pay the balance on arrival.",
  methods: [
    {
      name: "PayPal",
      details: [
        { label: "Advance fee", value: "USD 270 per person" },
        { label: "Breakdown", value: "250 USD + 20 USD (PayPal charge)" },
        { label: "Courses", value: "100, 200, 300 and 500 Hour YTT" },
      ],
      note: "Send us your payment receipt to receive your booking confirmation letter.",
    },
    {
      name: "Balance on arrival",
      details: [
        { label: "Pay by", value: "Bank Transfer / Cash / Card" },
        { label: "Service fee", value: "Additional 7% for Bank Transfer or PayPal" },
        { label: "Currencies", value: "EUR, AUD, USD, GBP, CAD, INR" },
      ],
      note: "The full course fee cannot be paid online. Contact us for help.",
    },
  ] as { name: string; details: { label: string; value: string }[]; note?: string }[],
  policy: [
    "The advance course fee is non-refundable.",
    "In an emergency, you can move to another date with at least 10 days' notice.",
    "Cancellations within 10 days are not accepted; the deposit is forfeited.",
    "Cancelling after joining or not showing up forfeits the deposit; a fresh application is needed.",
  ],
};

/** The live site's PayPal "Pay Now" form (posts to PayPal Standard). */
export const paypalForm = {
  action: "https://www.paypal.com/cgi-bin/webscr",
  fields: {
    cmd: "_xclick",
    business: "lightinyogaom@gmail.com",
    lc: "EN_US",
    item_name: "Teacher Training Course - Advance Fee",
    amount: "270",
    currency_code: "USD",
    return: "https://www.baliyogaashram.com/thanks.php",
  },
};
