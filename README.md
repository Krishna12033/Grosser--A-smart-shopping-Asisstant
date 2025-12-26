# Grosser - Smart Shopping Assistant

A production-ready mobile application that helps individuals and families manage recurring household purchases with AI-assisted reminders.

## Overview

Grosser is a smart shopping reminder app designed with **Uber-inspired simplicity** that removes the mental load from household shopping. It features intelligent reminders, family sharing, and AI-powered consumption predictions.

## Project Structure

```
├── docs/                      # Documentation
│   ├── APP_STORE_LISTING.md  # App Store & Play Store marketing materials
│   ├── PRIVACY_POLICY.md     # Privacy Policy
│   └── TERMS_OF_SERVICE.md   # Terms of Service
├── backend/                   # Backend data models and API
│   ├── models/               # Data schemas
│   └── api/                  # API documentation
├── src/                      # React Native source code
│   ├── screens/              # Screen components
│   ├── components/           # Reusable UI components
│   ├── navigation/           # Navigation configuration
│   ├── services/             # Business logic & AI
│   ├── hooks/                # Custom React hooks
│   └── theme/                # Design system (Uber-inspired)
└── assets/                   # Images, icons, fonts
```

## Key Features

### Core Functionality
- ✅ Smart shopping reminders
- ✅ Recurring item tracking
- ✅ AI-powered consumption predictions
- ✅ Shopping day management
- ✅ Purchase history tracking

### Family Features
- ✅ Family group sharing
- ✅ Phone number-based invites
- ✅ Real-time list synchronization
- ✅ Role-based permissions (Admin, Member, Viewer)
- ✅ Privacy-first design

### Notifications
- ✅ Pre-shopping reminders
- ✅ Shopping day alerts
- ✅ Smart item predictions
- ✅ Missed shopping follow-ups
- ✅ Granular notification controls

### Authentication
- ✅ Email/Password signup & login
- ✅ Google OAuth integration
- ✅ Secure session management

## Design Philosophy

### Uber-Inspired Design System
- **Colors**: Black (#000000), White (#FFFFFF), Green (#1DBF73)
- **Typography**: Inter / SF Pro with clear hierarchy
- **UI Style**: Minimal, flat, card-based layouts
- **Interaction**: Large touch targets, smooth transitions

### Principles
- Speed and reliability over features
- Clarity over cleverness
- Privacy by design
- Frictionless user experience

## Tech Stack

- **Frontend**: React Native (iOS & Android)
- **Backend**: Node.js / Firebase / Supabase
- **Database**: PostgreSQL / Firestore
- **Auth**: Firebase Auth / Supabase Auth
- **Notifications**: Firebase Cloud Messaging / OneSignal
- **AI/ML**: Simple rule-based predictions (MVP)

## MVP Constraints

**Included:**
- Core shopping list management
- Smart reminders
- Family sharing
- Purchase history
- Basic AI predictions

**Not Included (Future):**
- Ads or monetization
- Store integrations
- Advanced analytics dashboards
- Barcode scanning
- Receipt parsing

## Getting Started

### Prerequisites
```bash
node >= 18.x
npm >= 9.x
react-native-cli
```

### Installation
```bash
# Install dependencies
npm install

# iOS
cd ios && pod install && cd ..
npx react-native run-ios

# Android
npx react-native run-android
```

## Privacy & Legal

- **Privacy Policy**: [docs/PRIVACY_POLICY.md](docs/PRIVACY_POLICY.md)
- **Terms of Service**: [docs/TERMS_OF_SERVICE.md](docs/TERMS_OF_SERVICE.md)

We collect only necessary data and never sell user information. Users have full control over their data with options to leave groups, delete accounts, and remove all stored data.

## Development Status

**Current Phase**: MVP Development

- [x] Requirements & PRD
- [x] Design system definition
- [x] Data model design
- [ ] React Native implementation
- [ ] Backend API development
- [ ] Testing & QA
- [ ] App Store submission

## Contributing

This is a production application. For contribution guidelines, please contact the development team.

## License

Proprietary - All rights reserved

---

**Grosser** - Your quiet, intelligent shopping assistant
