# Multi-User "Lazy" Deployment

You have successfully created a copy of the calendar ready for the clould.

## Step 1: Push this folder to GitHub

Commit the `shared_fork` folder to your GitHub repository.

## Step 2: Deploy on Netlify

1.  Connect your GitHub repo to Netlify.
2.  **Base Directory**: Set this to `shared_fork`.
3.  **Deploy**: Click deploy. It will work immediately using mock data.

## Step 3: Enable Cloud Hosting (The "Lazy" Backend)

To make it sync across devices, we use [JSONBin.io](https://jsonbin.io).

1.  Go to [JSONBin.io](https://jsonbin.io) and Sign Up / Login with Google.
2.  Click **Create Bin**. (Paste `[]` as the content).
3.  Copy the **Bin ID** (e.g., `65a123...`).
4.  Get your **API Key** from the API Keys tab (e.g., `$2b$10...`).

## Step 4: Add Environment Variables in Netlify

Go to your Netlify Project Settings -> Environment Variables and add:

-   `NEXT_PUBLIC_JSONBIN_BIN_ID` = `your_bin_id`
-   `NEXT_PUBLIC_JSONBIN_API_KEY` = `your_api_key`

**Redeploy**. Now your family calendar is live and synchronized!
