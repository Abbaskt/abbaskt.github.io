---
title: On Account Matcher
order: 6
summary: Suggests which bills a receipt entered On Account in Tally was paying.
status: For offices that enter receipts On Account
cover: ../../assets/work/matcher.webp
card: ../../assets/work/matcher-card.webp
coverAlt: A list of sample receipts and the bills suggested for one of them.
coverNote: Made-up data.
problem: A customer pays one amount for several bills and it is entered On Account. Someone then has to work out by hand which bills it cleared.
built: A tool that reads the ledger from TallyPrime, suggests the bills behind each receipt and says what to change in Tally. It never writes to Tally.
features:
  - Exact matches, including several bills added together
  - Payments made after deducting TDS
  - Part payments, and oldest bills first
  - A matched list you can download as CSV
result: The adding up is done for you. You check each suggestion and confirm it.
stack: [Python, TallyPrime, JavaScript]
enquiry: "Hi Abbas, I saw the On Account Matcher. I have a similar matching job: "
todo:
  - A measured result, such as how long matching takes now compared with before.
---
