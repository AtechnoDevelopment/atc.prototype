# Enrollment form

The **Enroll now** buttons on the site now open a real form at:

```
https://atechnodevelopment.github.io/atc.prototype/#/enroll
```

It is one page of React (`src/components/EnrollPage.jsx` + `src/components/EnrollForm.jsx`)
and it sends submissions by email through [FormSubmit](https://formsubmit.co), so the
static site needs no server or database.

## 1. Activate FormSubmit (one time)

The form posts to:

```
https://formsubmit.co/ajarntc21@gmail.com
```

Defined in `src/data/enroll.js` as `FORM_ENDPOINT`.

**The very first real submission sends an activation email to that inbox.**
Open it and click the activation link. Until that happens, submissions are not delivered.

After activation, every submission arrives as an email with a table of the answers and
the proof-of-payment file attached. FormSubmit keeps a copy of the last 30 days of
submissions in its dashboard.

To send the form somewhere else, change `SITE.email` in `src/data/site.js`, or set
`FORM_ENDPOINT` directly in `src/data/enroll.js`.

## 2. Add the payment QR and GCash details

Open `src/data/enroll.js` and fill in:

```js
export const PAYMENT = {
  gcashName: 'Ajarn Tutorial Center',
  gcashNumber: '09XX XXX XXXX',
  bankName: 'Bank name',
  bankAccount: '0000 0000 0000',
  qrImage: './payment-qr.png',
}
```

Then save your QR screenshot as **`public/payment-qr.png`** (square image, at least
400 × 400 px). Commit and push it. The QR appears in step 4 as soon as the file exists.

Leave any value as `''` to hide that row. If `qrImage` is empty, the page shows a
"Payment QR coming soon" box instead of a broken image.

## 3. What the form collects

| Step | Fields |
| --- | --- |
| 1. Student | full name*, age*, grade level*, school |
| 2. Parent / guardian | name*, relationship*, mobile*, email, Facebook, address* |
| 3. Program | program*, subject/level, onsite or online*, preferred schedule, start date, referral source, goal |
| 4. Payment | method*, GCash/bank reference* and proof upload* (only for online payments) |
| 5. Consent | data privacy*, photo/video (yes/no), emergency consent*, typed signature*, date* |

`*` = required. Validation happens in the browser before anything is sent.

The proof-of-payment upload accepts JPG, PNG, WEBP or PDF up to **8 MB**
(`MAX_UPLOAD_MB` in `src/data/enroll.js`). FormSubmit's own limit is 10 MB per submission.

## 4. After a successful submit

FormSubmit redirects the parent to **`public/thank-you.html`**, which tells them to keep
their reference number and wait for ATC's confirmation. Edit that file to change the
wording.

## 5. Things to keep in mind

- **Never ask for GCash PINs, OTPs or card numbers.** A reference number plus a
  screenshot is enough.
- The file upload needs the form to be sent as `multipart/form-data`; the form already
  sets that. Don't change it.
- The currency and fee are not shown because staff confirm them. Add a `fee` row to
  `PAYMENT` if you ever want to publish fixed prices.
- The form follows the site palette and the exercise-book look. Reuse the `Field`,
  `GroupLabel` and `Step` helpers if you add fields.

## 6. Local testing

```powershell
npm run dev
```

Open `http://127.0.0.1:5173/#/enroll`. Test the required-field errors, the
GCash/bank flow and the cash flow. To test a real send, use test data on the first
submit — FormSubmit will email the submission to the real inbox.

```powershell
npm run build
npm run preview
```

The built site serves the form at `http://127.0.0.1:4173/#/enroll` and the thank-you page
at `http://127.0.0.1:4173/thank-you.html`.
