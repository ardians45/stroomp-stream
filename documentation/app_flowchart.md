```mermaid
flowchart TD
  Start[Landing Page]
  SignUpPage[Sign Up Page]
  SignInPage[Sign In Page]
  AuthAPI[Authentication API Endpoint]
  DashboardPage[Dashboard Page]
  StreamsPage[Live Streams Page]
  StreamPage[Stream View Page]
  ProfilePage[User Profile Page]
  SettingsPage[Settings Page]
  
  Start -->|Select Sign Up| SignUpPage
  Start -->|Select Sign In| SignInPage
  SignUpPage -->|Submit Credentials| AuthAPI
  SignInPage -->|Submit Credentials| AuthAPI
  AuthAPI -->|Success| DashboardPage
  AuthAPI -->|Error| SignUpPage
  AuthAPI -->|Error| SignInPage
  
  DashboardPage -->|Browse Streams| StreamsPage
  DashboardPage -->|View Profile| ProfilePage
  DashboardPage -->|Settings| SettingsPage
  
  StreamsPage -->|Select Stream| StreamPage
  StreamPage -->|Watch Live Stream| StreamPage
  StreamPage -->|Send Chat Message| StreamPage
  StreamPage -->|Make Donation| StreamPage
  
  ProfilePage -->|Edit Profile| ProfilePage
  SettingsPage -->|Update Settings| SettingsPage
  
  DashboardPage -->|Click Logout| Start
  StreamsPage -->|Click Logout| Start
  StreamPage -->|Click Logout| Start
  ProfilePage -->|Click Logout| Start
  SettingsPage -->|Click Logout| Start
```