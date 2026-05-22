# EverPaid Privacy Policy Service

This folder contains a standalone Node web service that serves the EverPaid privacy policy.

## Local run

```bash
cd privacy-policy-service
npm start
```

Open:

- `http://localhost:3000/`
- `http://localhost:3000/privacy`
- `http://localhost:3000/privacy-policy`

## Render deployment

1. Create a new **Web Service** on Render.
2. Set the **Root Directory** to `privacy-policy-service`.
3. Use these commands:
   - **Build Command**: leave blank or use `npm install`
   - **Start Command**: `npm start`
4. Set the environment variable `PORT` only if your Render setup requires it. Otherwise Render will provide it automatically.
5. Use the service URL in your Google Cloud OAuth consent screen as the privacy policy URL.
