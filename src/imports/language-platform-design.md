Design a modern web platform UI in Figma for a Japanese–Vietnamese language learning website.

Platform concept:
A gamified learning platform where users can learn Japanese (Hiragana, Katakana, Vocabulary, Kanji), play learning games, and practice communication through chat.

Target users:
Vietnamese students learning Japanese at beginner to intermediate level (JLPT N5 – N3).

Style:
Modern EdTech platform similar to Duolingo + Discord + Quizlet.

Design style:
- Clean
- Blue / Purple gradient theme
- Friendly illustrations
- Gamified UI
- Rounded cards
- Modern dashboard layout
- Mobile + desktop responsive

--------------------------------

ROLES (RBAC permission system)

1. Guest
Can:
- view landing page
- view pricing
- view preview lessons
- register
- login

2. User / Learner
Can:
- learn hiragana
- learn katakana
- learn vocabulary
- learn kanji
- play learning games
- join chat rooms
- track level & XP
- view leaderboard
- update profile
- change settings

3. Moderator
Can:
- manage chat rooms
- delete messages
- mute or ban users
- review reported content

4. Admin
Full access:
- manage users
- manage content
- manage lessons
- manage vocabulary database
- manage game content
- view analytics dashboard
- manage roles and permissions

--------------------------------

AUTHENTICATION SYSTEM

Design the following pages:

Login page
Register page
Forgot password
Reset password
Email verification

Mock API endpoints:

POST /api/auth/login
POST /api/auth/register
POST /api/auth/logout
POST /api/auth/forgot-password
POST /api/auth/reset-password
GET /api/auth/me

--------------------------------

LANDING PAGE

Sections:

Hero section
Value proposition
Problem statement
Platform features
Gamified learning explanation
Pricing (Freemium / Premium)
Testimonials
Call to action
Footer

--------------------------------

MAIN NAVIGATION

Top navigation bar:

Home
Learn
Games
Chat
Leaderboard
Community
Profile

--------------------------------

LEARNING MODULE

Pages:

Learning dashboard
Hiragana lesson
Katakana lesson
Vocabulary lesson
Kanji lesson

Each lesson contains:
- flashcards
- pronunciation
- quiz
- progress tracker
- XP reward

--------------------------------

GAME SYSTEM

Gamified learning features:

Vocabulary battle
Translate attack game
Kanji memory game
Quiz challenge

Game mechanics:
- XP
- Levels
- Achievements
- Unlock new content

--------------------------------

CHAT SYSTEM

Community communication features:

Chat rooms
Direct messages
Practice conversation rooms
Japanese speaking rooms

Chat features:

Send message
Emoji
Report message
Voice practice rooms (UI only)

--------------------------------

USER DASHBOARD

Components:

Progress overview
Daily streak
Current level
XP progress bar
Recommended lessons
Recent activities
Leaderboard preview

--------------------------------

ADMIN DASHBOARD

Pages:

User management
Role management
Content management
Lesson editor
Vocabulary manager
Chat moderation panel
Reports system
Analytics dashboard

Analytics widgets:

Active users
Daily lessons completed
Game usage
Retention rate

--------------------------------

USER PROFILE

Pages:

Profile page
Learning progress
Achievements
Saved vocabulary
Activity history

--------------------------------

SETTINGS

Account settings
Password change
Notification settings
Language settings
Privacy settings

--------------------------------

PERMISSION LOGIC

Guest:
read-only

User:
learning + chat + games

Moderator:
chat moderation

Admin:
full system control

--------------------------------

UI COMPONENTS

Design reusable components:

Buttons
Cards
Lesson cards
Flashcards
Progress bars
XP indicators
Badges
Leaderboards
Chat bubbles
Modal dialogs
Dropdown menus
Sidebar navigation

--------------------------------

DESIGN DELIVERABLES

Create the following screens:

Landing page
Login page
Register page
Forgot password
User dashboard
Learning page
Lesson page
Game page
Chat page
Leaderboard
Profile page
Settings page
Admin dashboard
User management page
Content management page

--------------------------------

Include design for:

Empty states
Loading states
Error states
Mobile responsive layout