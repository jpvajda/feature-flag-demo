## Instructions
- Build a simple single page demo app that shows a landing page for a fake SAAS service call "Flags4Sale"
- Provide a header and footer
  - Have links to Products / Docs / About Us / Careers pages
  - note: we don't need to make these sub pages as it's just a simple demo
- Provide a main content area
- Give it a polished look and feel like a real marketing site.
- Use the @react-client-sdk from Launch Darkly to setup a feature flag in code
- The feature flag should toggle on a sign up box that let's a user enter their email and password to signup for our new service
- We want to use the feature flag to control which users have access to this sign up box as we don't want to show it to 100% of our users.
- See the reference Docs below

## Flag Type
- Release Flag
- https://launchdarkly.com/docs/guides/flags/creating-flags#release-flags
- name: sign_up_flag_2


## Tech Stack
- React 19.2
- HTML
- JavaScript
- CSS in styles.css
- Vite for builds
- DO NOT use any frameworks besides REACT
- Use pnpm only (no yarn or npm)

## Style Guidelines
- Uses black, white, and silver tones, make it look metallic in nature
- make an svg logo that uses the company title, Flags4Sale and put that in the upper left
- use a thinner header
- use a wider footer

## Docs References
- https://github.com/launchdarkly/react-client-sdk
- https://launchdarkly.com/docs/sdk/client-side/react/react-web
- https://launchdarkly.com/docs/guides/flags