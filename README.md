# Crates

Welcome to our project: **Crates**, the record collection app!

God fornøjelse!

Best regards,
Group 5

---

## How to run the app

**You'll need:** [Node.js](https://nodejs.org/) (version 20 or newer) and npm, which comes with it.

1. **Install the dependencies**

   ```bash
   npm install
   ```

2. **Add the environment variables**

   Create a file called `.env.local` in the project root with our Back4App (Parse) keys. You'll find the values in our report, in the Implementation section.

   ```
   VITE_PARSE_SERVER_URL=...
   VITE_PARSE_APP_ID=...
   VITE_PARSE_JS_KEY=...
   ```

   No Discogs token needed: record search runs through our Cloud Code on the backend, which holds the token.

3. **Start the app**

   ```bash
   npm run dev
   ```

   Then open the app via localhost: the link is shown in the terminal.

That's it, happy crate digging!
