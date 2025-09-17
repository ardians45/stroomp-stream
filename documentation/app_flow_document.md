# App Flow Document: Stroomp Livestreaming Platform

---

## 1. Purpose

This document explains, step by step, how users move through the **Stroomp Livestreaming Platform**—from first visit to ongoing usage. It covers both the viewer and streamer experiences, detailing what happens when a user signs up, logs in, streams content, watches streams, and interacts with the platform.

---

## 2. Onboarding and Sign-In/Sign-Up

When a new visitor arrives at the application's root URL, they land on a welcome page that offers clear buttons or links to either create an account or sign in. Clicking on the "Sign Up" link takes the visitor to a registration page where they enter their email address and choose a password. Once they submit the form, the application sends a POST request to the authentication API endpoint, which handles password hashing and user creation. If registration succeeds, the new user is automatically signed in and redirected to the dashboard. If there are validation errors, such as a password that is too short or an email already in use, the form reappears with inline messages explaining what must be corrected.

For returning users, clicking the "Sign In" link from the welcome page or from a persistent header link opens the login form. They input their email and password, and upon submission the app sends a request to the same authentication API with login credentials. A successful login leads directly to the dashboard. If the credentials are invalid, the page reloads with a clear error message prompting the user to try again.

Signing out is available from within the dashboard via a logout button in the main navigation or header. When clicked, the application clears the user's session or token, and then navigates back to the welcome page. Currently, there is no built-in password recovery or reset flow in this version, so users who forget their password are prompted to contact support for assistance.

---

## 3. Main Dashboard or Home Page

After authentication, users land on the main dashboard, which serves as the central hub for the platform. The dashboard is wrapped in a layout that displays a header bar and a sidebar navigation tailored for logged-in users. The header bar typically shows the application's logo on the left and a Logout link on the right. The sidebar sits on the left side of the screen and contains links to different sections of the platform.

For streamers, the dashboard provides comprehensive analytics including:
- Current live streams
- Viewer counts
- Donation history
- Stream statistics

For viewers, the dashboard shows:
- Followed streamers
- Recently watched streams
- Upcoming live streams

All styling for this section comes from a dedicated theme stylesheet to keep the look consistent.

---

## 4. Streaming Experience

Streamers can start broadcasting by navigating to their streamer dashboard where they can:
1. Create a new stream with a title and description
2. Get their unique stream key for their broadcasting software
3. Start their stream, which makes it visible to viewers
4. Monitor real-time viewer counts and chat
5. Receive and view donation notifications

Viewers can browse live streams from the "Live Streams" section, which shows all currently active broadcasts. When they select a stream, they're taken to the stream view page where they can:
1. Watch the live video
2. Participate in real-time chat
3. Send crypto donations to the streamer
4. View streamer information and statistics

---

## 5. User Profiles

Users can view and edit their profiles, which include:
- Display name
- Bio
- Avatar
- Social media links
- Stream history (for streamers)
- Followed streamers (for viewers)

Profiles are accessible from the main navigation and provide a centralized location for user information and activity.

---

## 6. Detailed Feature Flows and Page Transitions

When a visitor lands on the root page, JavaScript on the client reads the route and displays either the welcome interface or automatically redirects them to the dashboard if a valid session exists. For new user registration, the user clicks the Sign Up link and is taken to the sign-up page. The sign-up form collects email and password fields, and on submission it triggers a client-side POST to the API route. Once the API responds with success, the client redirects the user to the dashboard page.

Returning users choose the Sign In link and arrive at the sign-in page, which offers the same fields as the sign-up page but is wired to authenticate rather than create a new account. On form submit, the user sees a loading indication until the API confirms valid credentials. If successful, the client pushes the dashboard route and loads the dashboard layout and content.

All authenticated pages reside under the `/dashboard` path. When the user attempts to navigate directly to `/dashboard` without a valid session, server-side redirection logic intercepts the request and sends the user back to the sign-in page. This ensures that protected content never shows to unauthorized visitors.

Signing out happens entirely on the client side by calling an API or clearing a cookie, then navigating back to the welcome page. The client code listens for the logout action, invalidates the current session, and then reloads or reroutes the application state to the landing interface.

---

## 7. Settings and Account Management

Users can manage their account settings from a dedicated settings page, where they can:
- Update personal information
- Change password
- Configure notification preferences
- Manage connected accounts (social media, crypto wallets)
- View account activity and security information

For streamers, additional settings include:
- Streaming preferences
- Donation settings
- Chat moderation tools
- Customization options for their profile and streams

---

## 8. Error States and Alternate Paths

If a user types an incorrect email or password on the sign-in page, the authentication API responds with an error status and a message. The form then displays an inline alert near the input fields explaining the issue, such as "Invalid email or password," allowing the user to correct and resubmit. During sign up, validation errors like a missing field or weak password appear immediately under the relevant input.

Network failures trigger a generic error notification at the top of the form, informing the user that the request could not be completed and advising them to check their connection. If the dashboard content fails to load due to a broken or missing data, a fallback message appears in the main panel stating that data could not be loaded and suggesting a page refresh. Trying to access a protected route without a session sends the user to the sign-in page automatically, making it clear that authentication is required.

---

## 9. Conclusion and Overall App Journey

A typical user journey starts with visiting the application's root URL, signing up with an email and password, then being welcomed in the dashboard area. Returning users go directly through the sign-in page to the dashboard. Throughout each step, clear messages guide the user in case of errors or invalid input. The layout remains consistent, with a header and navigation ensuring that users always know where they are and can sign out at any time.

For streamers, the journey continues with setting up their streaming software, creating streams, and engaging with their audience through chat and donations. For viewers, the journey involves discovering streams, participating in communities, and supporting their favorite content creators.

This flow lays the foundation for a full-featured livestreaming platform, with opportunities to add more advanced features like video on demand, community features, and enhanced analytics in future releases.