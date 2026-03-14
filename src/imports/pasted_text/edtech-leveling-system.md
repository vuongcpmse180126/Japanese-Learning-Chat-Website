ou are an expert edtech system designer and backend architect.

Design a leveling system for a Japanese learning website that mixes gaming and chat community features.

The platform has three main roles:

admin

moderator

learner

The system must classify learners into JLPT levels:

N5 (beginner)

N4 (elementary)

N3 (intermediate)

The leveling system must follow a HYBRID approach with these stages:

User registration
When a new learner registers, they start with a temporary role: "learner_unranked".

Placement Test
The system automatically gives the learner a placement test consisting of 10–20 questions.

The questions should include:

vocabulary

grammar

sentence comprehension

simple reading

Difficulty distribution:

N5 questions

N4 questions

N3 questions

Scoring Logic
After the test, the system calculates the score and assigns the level automatically.

Example rule:

0–40% → N5

41–70% → N4

71–100% → N3

Automatic Role Assignment
The learner is automatically assigned a role:

learner_n5
learner_n4
learner_n3

and joins the corresponding chat room:

n5-room

n4-room

n3-room

Moderator Adjustment
Moderators can manually change the learner level if the system assigned the wrong level.

Moderator permissions:

change learner level

move learner to another chat room

reset placement test

Gamification Layer
Each learner has XP and rank progression inside their JLPT level.

Example ranks:
N5:

beginner

bronze

silver

gold

XP is gained from:

chatting in Japanese

completing quizzes

helping other learners

mini learning games

Database Design
Suggest a clean schema including:

users
placement_tests
placement_results
roles
xp_progress
chat_rooms

API endpoints
Design REST or GraphQL endpoints for:

start placement test

submit answers

calculate level

assign role

moderator change level

UX flow
Design the onboarding flow:

register → placement test → level assigned → join chat → start learning

Scalability
Make sure the system works when the platform has:

10 users

10,000 users

1 million users

Provide:

system architecture

database schema

API design

user flow

role permission logic