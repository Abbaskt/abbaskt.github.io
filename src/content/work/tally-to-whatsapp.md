---
title: Tally to WhatsApp
order: 2
summary: Customer statements and invoices, sent from TallyPrime through Meta’s official API.
status: In daily use
cover: ../../assets/work/whatsapp.webp
card: ../../assets/work/statement-card.webp
featured: true
coverAlt: A sample statement of account beside a WhatsApp message carrying it as a PDF.
coverNote: Made-up data. The statement is the tool’s own output; the chat is an illustration.
problem: Sending a statement or an invoice by hand means exporting a PDF, finding the number and attaching the file, one customer at a time. So it slips.
built: Two tools that read from TallyPrime and send through the official WhatsApp Cloud API.
features:
  - Statements go out on a weekly schedule, with old unpaid bills marked in red
  - Each statement carries a UPI QR code for the amount due
  - Customers with nothing due are skipped, and nobody gets the same statement twice in a day
  - Save a sales invoice in Tally, press Y, and the customer receives it
result: Statements go out on schedule with nobody preparing them. Sending an invoice takes one key press.
stack: [Python, TallyPrime, WhatsApp Cloud API, Cloudflare Workers]
shots:
  - src: ../../assets/work/statement.webp
    alt: A sample statement showing the amount due, a ledger with old bills in red, a UPI QR code and bank details.
    caption: A statement generated from made-up entries.
    phone: true
enquiry: "Hi Abbas, I want statements and invoices sent on WhatsApp from Tally. My business: "
todo:
  - A measured result, such as statements sent each week or how much sooner payments arrive.
---
