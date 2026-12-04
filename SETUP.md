# Holiday Quest: setup guide

Total time is about 30 minutes, plus 5 minutes per iPad or phone.

You'll set up three things:
- **GitHub Pages** hosts the app for free.
- **Firebase** syncs the data for free, so you and Amanda can see and change plans from your phones.
- **Home-screen install** on each device, so it opens like a normal app. You don't need to send any links through Messenger Kids.

---

## A. Put the app online with GitHub Pages (about 10 min)

1. Go to **github.com** and sign in as **JWildWalton**.
2. Click **+** (top right), then **New repository**.
   - Name: `holiday-quest`
   - Visibility: **Public**. Free GitHub Pages needs a public repo. The code has no surnames, school or personal data. The kids' answers and progress live in Firebase, which is locked to your login.
   - Click **Create repository**.
3. On the new repo page, click **uploading an existing file**.
4. Unzip `holiday-quest.zip` on your laptop. Drag **all the files inside the folder** (not the folder itself) into the upload box, then click **Commit changes**.
5. Go to **Settings**, then **Pages**.
   - Under **Build and deployment**, set Source to **Deploy from a branch**.
   - Set Branch to **main** and the folder to **/ (root)**, then click **Save**.
6. Wait about 1 minute. Your app is live at **https://jwildwalton.github.io/holiday-quest/**

You can test it now. Until step B is done, it saves data on each device only.

---

## B. Turn on sync with Firebase (about 15 min)

1. Go to **console.firebase.google.com** and sign in with a Google account.
2. Click **Create a project**.
   - Name: `holiday-quest`
   - Turn **Google Analytics off**.
   - Click **Create**.
3. **Create the family login.** This is one shared account used on all devices.
   1. In the left menu, go to **Build**, then **Authentication**, then **Get started**.
   2. Choose **Email/Password**, switch it on, and click **Save**.
   3. Open the **Users** tab and click **Add user**.
   4. Enter a family email and a strong password. You'll type these once on each device.
4. **Create the database.**
   1. Go to **Build**, then **Firestore Database**, then **Create database**.
   2. Location: **australia-southeast1 (Sydney)**.
   3. Choose **Start in production mode**, then **Create**.
   4. Open the **Rules** tab. Delete everything there and paste in the contents of `firestore.rules` from the zip.
   5. Click **Publish**.
5. **Get the app's connection settings.**
   1. Click the gear icon next to **Project Overview**, then **Project settings**.
   2. Scroll to **Your apps** and click the **</>** (Web) icon.
   3. Nickname: `holiday-quest`. Leave Hosting unticked. Click **Register app**.
   4. Copy the `firebaseConfig = { … }` block.
6. **Paste the settings into the app.**
   1. In GitHub, open `config.js` and click the **pencil icon** to edit it.
   2. Replace `window.HQ_FIREBASE_CONFIG = null;` with this, using your copied values:
      ```js
      window.HQ_FIREBASE_CONFIG = {
        apiKey: "…",
        authDomain: "…",
        projectId: "…",
        storageBucket: "…",
        messagingSenderId: "…",
        appId: "…"
      };
      ```
   3. Click **Commit changes**.
7. In Firebase, go to **Authentication**, then **Settings**, then **Authorized domains**. Click **Add domain** and enter `jwildwalton.github.io`.

This all runs on Firebase's free Spark plan. Your usage will be a tiny fraction of the free limits.

---

## C. Install on each iPad and phone (about 5 min each)

1. Open **Safari**. It must be Safari, not Chrome.
2. Go to **jwildwalton.github.io/holiday-quest**.
3. Tap **Share**, then **Add to Home Screen**, then **Add**.
4. **Open it from the new home-screen icon.** The home-screen app keeps its own storage, separate from Safari, so you have to sign in inside the app itself.
5. Sign in with the family email and password from step B3.
6. **First device only:** create the parent PIN (you and Amanda share it), then confirm the dates in **Parent mode**, then **Calendar**.
7. Hand the iPad to Oscar or Ruby. They tap their avatar and do onboarding (about 10 min), which ends with them choosing their own PIN.
8. Repeat on your phone and Amanda's phone, and use the ⚙️ button for parent mode.

Once an iPad has opened the app, it keeps working offline, including in the car and around Corryong. Ticks sync once the iPad has signal again.

---

## D. Before Mon 7 Dec: custom quests

1. After both kids finish onboarding, go to **Parent mode**, then **Today**, then **Copy answers**.
2. Paste the answers to Claude. Claude will send back a new `content.js` with quests built around their answers.
3. In GitHub, open `content.js` and use **…**, then **Upload files** (or edit), to replace it, then **Commit**.
4. The iPads pick up the new version the next time the app opens with internet.

---

## Using parent mode

| What you want | Where |
|---|---|
| Change a day to a play date or vacation care day | Calendar: set the day to **Light** |
| Trip days | Calendar: set to **Away** or **Drive** |
| Add the zoo, a play date or an outing | Calendar, then **Edit**, then **+ Add event**. Clashing quests are removed and a journal quest is added |
| Movie afternoon | Calendar: tick 🎬 for the day |
| Different plans for each kid | Calendar, then **Edit**, then tick **Different plan for each kid** |
| Unlock iPad time early | Today, then **Unlock** |
| Check progress | Today, then **See [name]'s plan**. You can tick paper tasks for them |
| Weekly prize and star target | Kids tab |
| Times, meal times, block lengths | Settings tab |
| Kid forgot their PIN | Kids, then **Reset PIN**. The parent PIN also opens any kid's profile |

**iPad time:** the app shows when iPad time is earned and runs a 45-minute timer. It can't control the iPad's Screen Time, so you or Amanda need to enforce the limit.
