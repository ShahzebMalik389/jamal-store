# Jamal Store: Live Site par Products Dikhane ki Guide

## Masla kya tha?

Website backend ko `http://localhost:5001` par dhoond rahi thi. `localhost` ka matlab hai "yehi computer". Aap ke computer par backend chal raha tha, is liye products dikhte the. Kisi aur ke phone ya computer par woh backend hota hi nahi.

Code theek kar diya gaya hai. Ab website backend ka address `NEXT_PUBLIC_API_BASE_URL` setting se leti hai. Lekin **backend ko online karna aur yeh address Vercel mein dena aap ka kaam hai.**

## Step 1: PR merge karein

GitHub par PR ka link kholein aur **Merge pull request** dabayein.

## Step 2: Database check karein

`server/.env` file kholein aur `MONGO_URI` dekhein.

- Agar `mongodb+srv://` se shuru hota hai, to database ghaliban pehle se online hai (MongoDB Atlas).
- Agar us mein `localhost` ya `127.0.0.1` hai, to database sirf aap ke computer par hai. MongoDB Atlas par free database banayein, uska link `MONGO_URI` mein dalein, aur products wahan dobara add karein (ya purana data copy karein).

## Step 3: Atlas mein connection allow karein

MongoDB Atlas mein **Network Access** → **Add IP Address** → `0.0.0.0/0` add karein.

Is se koi bhi address connect karne ki koshish kar sakta hai, is liye database ka password mazboot rakhein.

## Step 4: Backend ko Vercel par deploy karein

1. Vercel mein **Add New → Project** dabayein.
2. Wahi GitHub repo select karein.
3. **Root Directory** mein `server` select karein.
4. **Environment Variables** mein yeh add karein (values apni `server/.env` se lein):
   - `MONGO_URI`
   - `JWT_SECRET`
   - `EMAIL_USER`
   - `EMAIL_PASS`
5. **Deploy** dabayein.
6. Jo address mile usay copy karein, jaise `https://aap-ka-server.vercel.app`.

**Check:** yeh address browser mein kholein. `Jamal Store Backend is Running!` likha aana chahiye. Phir address ke aage `/api/products` laga kar kholein. Products ki list aani chahiye.

## Step 5: Website ko backend ka address dein

**Website wale** Vercel project mein (backend wale mein nahi):

1. **Settings → Environment Variables** kholein.
2. Yeh add karein:
   - Name: `NEXT_PUBLIC_API_BASE_URL`
   - Value: Step 4 wala address, **aakhir mein `/` ke baghair**

## Step 6: Website redeploy karein

**Deployments** mein jayein, sab se upar wali deployment ke menu (`...`) se **Redeploy** dabayein.

Yeh step zaroori hai. Naya address sirf nayi deployment mein lagta hai.

## Step 7: Test karein

Live website apne phone par kholein aur check karein:

- Products page par products aa rahe hain
- Register aur login ho raha hai
- Order place ho raha hai

## Agar phir bhi masla ho

| Kya dikh raha hai | Kya check karein |
|---|---|
| "Unable to Load Products" | Step 5 ka address sahi hai? Step 6 kiya? |
| Backend ka address error deta hai | Backend project ke **Logs** dekhein. `MONGO_URI` aur Step 3 check karein. |
| List khali hai | Is database mein products nahi hain. Admin panel se add karein. |
| Login nahi ho raha | `JWT_SECRET` set hai? Naye database mein dobara register karna hoga. |

## Do zaroori baatein

- `.env` file kabhi GitHub par push na karein. Us mein aap ke passwords hote hain.
- `server/server.js` mein `/test-email` wala route koi bhi khol kar aap ko email bhijwa sakta hai. Live karne se pehle usay hata dein.

## Apne computer par chalana ho

```bash
# Terminal 1
cd server
npm install
node server.js

# Terminal 2 (main folder se)
npm install
npm run dev
```
