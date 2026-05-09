# Verified Property Google Sheet Plan

## Goal
Make the Verified Property listing pull from a Google Sheet using a server-side action so the site updates without manual code edits.

## Step 1: Define the exact data fields
- List every field you want to display on the listing and detail pages.
- Mark which fields are required and which are optional.
- Decide the exact format for each field (numbers, currency, dates, tags).

## Step 2: Create the Sheet headers
- Create a header row that matches the fields exactly.
- Keep headers consistent and simple (use lowercase and underscores if possible).
- Example header ideas:
  - id
  - title
  - location
  - price
  - type
  - bedrooms
  - bathrooms
  - area
  - status
  - image_url
  - images
  - description
  - investment_highlights
  - payment_plans

## Step 3: Decide how the Sheet is accessed
Two viable server-side options:
- Google Sheets API (recommended for production):
  - Create a service account.
  - Share the sheet with the service account email.
  - Read data securely using an API key or service account credentials.
- Google Apps Script Web App (simpler start):
  - Create an Apps Script that returns the sheet as JSON.
  - Protect it with a secret token.

## Step 4: Decide how images are stored and linked
Images must resolve to a public, direct URL:
- Google Drive public links (works if file is public and link is converted to a direct image URL).
- Google Cloud Storage or another CDN (more reliable for production).
- Apps Script proxy to convert Drive file IDs to direct URLs.

## Step 5: Build the server-side fetch
- Create a server action / serverless endpoint that fetches the sheet data.
- Convert rows into clean JSON objects.
- Validate required fields and skip bad rows.
- Normalize values (trim strings, parse numbers).
- Cache the result to reduce API calls.

## Step 6: Connect the data to the listing UI
- Replace the current mock data in the Verified Property listing with the server response.
- Map each record to your listing card UI.
- Keep the existing filters and search behavior.
- Add friendly error and empty-state handling.

## Step 7: Handle security and reliability
- Store all API secrets in environment variables only.
- Add server-side logs for failed reads.
- Provide a fallback message if the sheet is unavailable.

## Step 8: Test with real data
- Add a few test rows to the sheet.
- Confirm the listing renders correctly.
- Verify images load and thumbnails display.
- Test search and filters with actual values.

## Step 9: Launch and maintain
- Document how to add new properties to the sheet.
- Keep a simple checklist for content publishing.
- Optionally show a "last updated" timestamp in the UI.

## Notes for the image column
- If using Google Drive links, make sure each file is set to public access.
- Convert Drive sharing links into direct image links so the browser can display them.
- Alternatively, store images in a public CDN and save those URLs directly in the sheet.
