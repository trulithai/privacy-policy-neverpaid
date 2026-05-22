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
- `http://localhost:3000/terms-of-service`
- `http://localhost:3000/privacy-policy`

## Render deployment

1. Create a new **Web Service** on Render.
2. Set the **Root Directory** to `privacy-policy-service`.
3. Use these commands:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
4. Render will provide the `PORT` env var automatically.
5. Use the service URL in your Google Cloud OAuth consent screen as the privacy policy URL.

## Updating the policy under source control

1. Edit `privacy-policy.html` for privacy text changes.
2. Edit `terms-of-service.html` for terms text changes.
3. If you want the root page to change, edit `index.html`.
4. Commit your changes in this repo:

```bash
git add privacy-policy.html terms-of-service.html index.html README.md
git commit -m "Update policies"
git push
```

5. If Render is connected to this GitHub repo, it will redeploy automatically after the push.

If you change the legal entity name, support email, or mailing address, update the matching text inside both policy files before you push.
