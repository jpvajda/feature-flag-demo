# Flags4Sale Demo App

A React demo application showcasing LaunchDarkly feature flag capabilities.

## Features

- Single-page marketing site for "Flags4Sale" SAAS service
- Header with navigation links (Products, Docs, About Us, Careers)
- Main content area with hero section and feature cards
- Sign-up form controlled by LaunchDarkly feature flag `sign_up_flag_2` (accessed as `signUpFlag2` in code)

## Tech Stack

- React 19.2
- LaunchDarkly React Client SDK
- Vite (build tool)
- Plain CSS (no frameworks)
- pnpm (package manager)


![screenshot](./src/images/screenshot.png)

## Launch Darkly Setup

To set up a feature flag in Launch Darkly check out their [documentation](https://launchdarkly.com/docs/guides/flags) on Feature Flags.

## Quickstart

1. Install dependencies:
```bash
pnpm install
```

2. Create a `.env` file in the demo directory:
```bash
touch .env
```

3. Add your LaunchDarkly Client-side ID to `.env`:
```
VITE_LAUNCHDARKLY_CLIENT_SIDE_ID=your-client-side-id-here
```

> You can find your Client-side ID in your LaunchDarkly portal under Account settings / Projects.

4. Create the feature flag in LaunchDarkly:
   - Flag key: `sign_up_flag_2` or use whatever name you want, but the code will need to change to accommodate a new flag name.
   - Flag type: Release Flag
   - Make sure to check "Make this flag available to client-side SDKs" in the flag settings

5. Run the development server:
```bash
pnpm dev
```

The app will open at `http://localhost:3000`

## Feature Flag

The sign-up form is controlled by the `sign_up_flag_2` feature flag. When the flag is:
- **ON**: The sign-up form is visible
- **OFF**: The sign-up form is hidden

You can control this flag in your LaunchDarkly dashboard to test different user experiences.

### Important: Flag Key Naming Convention

**The LaunchDarkly React SDK automatically converts flag keys to camelCase.**

When you create a flag in LaunchDarkly with a key like `sign_up_flag_2` (snake_case) or `sign-up-flag-2` (kebab-case), the SDK converts it to camelCase when you access it in your React code:

- **Flag key in LaunchDarkly:** `sign_up_flag_2`
- **Access in code:** `flags.signUpFlag2` ✅

**Example:**
```javascript
const flags = useFlags();
// ✅ Correct - use camelCase
const flagValue = flags.signUpFlag2;

// ❌ Wrong - this will be undefined
const flagValue = flags.sign_up_flag_2;
```

If you're not seeing your flag value, check the browser console - the SDK logs all available flags, which will show you the camelCase version of your flag keys.

## Testing Percentage Rollouts (50/50 Split)

When your flag is configured with a percentage rollout (e.g., 50% Available, 50% Unavailable), LaunchDarkly uses the user's key to deterministically assign them to a variation. This means:

- The same user key always gets the same variation
- Different user keys will be distributed across the percentage split
- You can test this by simulating different users

### Methods to Test Different Users:

**1. Using the Debug Panel (Easiest)**
- Scroll to the debug panel at the bottom of the page
- Enter a new user key (e.g., `demo-user-2`, `demo-user-3`)
- Click "Switch User" or use "🎲 Random User" for a random key
- The page will reload with the new user context
- Observe whether the sign-up form appears or disappears

**2. Using URL Parameters**
- Add `?user=demo-user-5` to your URL
- Example: `http://localhost:3000/?user=demo-user-5`
- Refresh the page
- Each unique user key will get a consistent flag value

**3. Using Different Browsers**
- Open the app in Chrome, Firefox, Safari, etc.
- Each browser's localStorage is separate, so they act as different users
- You'll see different flag values for each browser

**4. Using Incognito/Private Mode**
- Open an incognito/private window
- Navigate to `http://localhost:3000`
- This creates a fresh user context (no localStorage)
- Compare with your regular browser window

**5. Clearing localStorage**
- Open browser DevTools (F12)
- Go to Application/Storage → Local Storage
- Delete the `ld-demo-user-key` entry
- Refresh the page to get a new user context

### Expected Behavior:

With a 50/50 rollout:
- Approximately 50% of unique user keys will see the sign-up form (flag = true/"Available")
- Approximately 50% of unique user keys will NOT see the sign-up form (flag = false/"Unavailable")
- The same user key will always get the same result (deterministic)

Try switching between `demo-user-1`, `demo-user-2`, `demo-user-3`, etc. to see the distribution!