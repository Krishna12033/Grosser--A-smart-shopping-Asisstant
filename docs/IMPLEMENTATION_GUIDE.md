# Grosser - Implementation Guide

This guide will help you build the complete Grosser app from the provided specifications.

---

## Table of Contents

1. [Project Setup](#project-setup)
2. [Backend Implementation](#backend-implementation)
3. [Frontend Implementation](#frontend-implementation)
4. [AI/ML Implementation](#aiml-implementation)
5. [Notifications](#notifications)
6. [Testing](#testing)
7. [Deployment](#deployment)

---

## Project Setup

### Prerequisites

```bash
# Required software
- Node.js >= 18.x
- npm >= 9.x
- React Native CLI
- Xcode (for iOS)
- Android Studio (for Android)
```

### Initialize React Native Project

```bash
# Install dependencies
npm install

# iOS setup
cd ios && pod install && cd ..

# Run on iOS
npx react-native run-ios

# Run on Android
npx react-native run-android
```

---

## Backend Implementation

### Option 1: Firebase/Firestore

**Pros:**
- Quick setup
- Built-in authentication
- Real-time sync
- Push notifications included

**Setup:**

```bash
npm install @react-native-firebase/app
npm install @react-native-firebase/auth
npm install @react-native-firebase/firestore
npm install @react-native-firebase/messaging
```

**Firestore Collections:**

```javascript
// users
{
  uid: string,
  email: string,
  firstName: string,
  lastName: string,
  defaultShoppingDay: number,
  createdAt: timestamp
}

// familyGroups
{
  id: string,
  name: string,
  createdBy: string,
  members: [
    {userId: string, role: 'admin' | 'member' | 'viewer'}
  ]
}

// shoppingItems
{
  id: string,
  name: string,
  category: string,
  userId: string?, // null if family item
  familyGroupId: string?, // null if personal
  isPurchased: boolean,
  addedBy: string,
  createdAt: timestamp
}

// purchaseHistory
{
  id: string,
  itemName: string,
  category: string,
  purchasedBy: string,
  purchasedAt: timestamp,
  userId: string?,
  familyGroupId: string?
}
```

### Option 2: Supabase (PostgreSQL)

**Pros:**
- SQL database
- Row-level security
- Real-time subscriptions
- Open source

**Setup:**

```bash
npm install @supabase/supabase-js
npm install react-native-url-polyfill
```

**Use the provided schema:**
- See `backend/models/schema.sql`

**Initialize Supabase:**

```typescript
import {createClient} from '@supabase/supabase-js';

const supabaseUrl = 'YOUR_SUPABASE_URL';
const supabaseKey = 'YOUR_SUPABASE_KEY';

export const supabase = createClient(supabaseUrl, supabaseKey);
```

### Option 3: Custom Node.js Backend

**Setup:**

```bash
mkdir server && cd server
npm init -y
npm install express pg jsonwebtoken bcrypt
```

**Use the provided API spec:**
- See `backend/api/API_SPEC.md`

---

## Frontend Implementation

### 1. Set Up Navigation

**Install dependencies:**

```bash
npm install @react-navigation/native
npm install @react-navigation/bottom-tabs
npm install react-native-screens react-native-safe-area-context
```

**Use provided navigator:**
- See `src/navigation/AppNavigator.tsx`

### 2. Implement Screens

All screens are provided in `src/screens/`:

- ✅ HomeScreen.tsx
- ✅ ShoppingListScreen.tsx
- ✅ AddItemScreen.tsx
- ✅ HistoryScreen.tsx
- ✅ ProfileScreen.tsx
- ✅ LoginScreen.tsx
- ✅ SignupScreen.tsx

**Next steps:**

1. Connect screens to backend API
2. Add state management (Context API or Redux)
3. Implement authentication flow
4. Add error handling

### 3. State Management

**Option A: React Context (Recommended for MVP)**

```typescript
// src/context/AuthContext.tsx
import React, {createContext, useContext, useState} from 'react';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  signup: (data: SignupDTO) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC = ({children}) => {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string) => {
    // Call API
    const response = await api.post('/auth/login', {email, password});
    setUser(response.data.user);
  };

  // ... other methods

  return (
    <AuthContext.Provider value={{user, login, logout, signup}}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
```

**Similar contexts needed:**
- ShoppingContext (items, add, update, delete)
- FamilyContext (groups, members, invites)
- NotificationContext (preferences, notifications)

**Option B: Redux Toolkit**

```bash
npm install @reduxjs/toolkit react-redux
```

### 4. API Integration

**Create API client:**

```typescript
// src/services/api.ts
import axios from 'axios';

const API_BASE_URL = 'https://api.grosser.app/v1';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use(config => {
  const token = getStoredToken(); // From AsyncStorage
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle errors
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      // Logout user
    }
    return Promise.reject(error);
  }
);
```

---

## AI/ML Implementation

### Simple Rule-Based Predictions (MVP)

**Algorithm:**

```typescript
// src/services/aiPredictions.ts
interface PurchaseRecord {
  itemName: string;
  purchasedAt: Date;
}

export const calculatePrediction = (
  itemName: string,
  history: PurchaseRecord[]
): AIPrediction | null => {
  // Filter purchases for this item
  const itemPurchases = history
    .filter(p => p.itemName.toLowerCase() === itemName.toLowerCase())
    .sort((a, b) => b.purchasedAt.getTime() - a.purchasedAt.getTime());

  if (itemPurchases.length < 2) return null;

  // Calculate intervals
  const intervals: number[] = [];
  for (let i = 0; i < itemPurchases.length - 1; i++) {
    const diff = Math.floor(
      (itemPurchases[i].purchasedAt.getTime() -
        itemPurchases[i + 1].purchasedAt.getTime()) /
        (1000 * 60 * 60 * 24)
    );
    intervals.push(diff);
  }

  // Average interval
  const avgInterval =
    intervals.reduce((a, b) => a + b, 0) / intervals.length;

  // Predicted run-out date
  const lastPurchase = itemPurchases[0].purchasedAt;
  const predictedDate = new Date(
    lastPurchase.getTime() + avgInterval * 24 * 60 * 60 * 1000
  );

  // Confidence (based on consistency)
  const variance =
    intervals.reduce((sum, interval) => {
      return sum + Math.pow(interval - avgInterval, 2);
    }, 0) / intervals.length;
  const stdDev = Math.sqrt(variance);
  const confidence = Math.max(0, 1 - stdDev / avgInterval);

  return {
    itemName,
    averageIntervalDays: Math.round(avgInterval),
    lastPurchaseDate: lastPurchase,
    predictedRunOutDate: predictedDate,
    confidenceScore: Math.round(confidence * 100) / 100,
  };
};
```

**Usage:**

```typescript
// Run predictions daily (via cron job or cloud function)
const runPredictions = async (userId: string) => {
  const history = await getPurchaseHistory(userId);
  const uniqueItems = [...new Set(history.map(h => h.itemName))];

  const predictions = uniqueItems
    .map(item => calculatePrediction(item, history))
    .filter(p => p !== null && p.confidenceScore > 0.5);

  // Save predictions to database
  await savePredictions(userId, predictions);
};
```

---

## Notifications

### Push Notifications Setup

**Option 1: Firebase Cloud Messaging**

```bash
npm install @react-native-firebase/messaging
```

**Request permission:**

```typescript
import messaging from '@react-native-firebase/messaging';

export const requestNotificationPermission = async () => {
  const authStatus = await messaging().requestPermission();
  return (
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL
  );
};

export const getDeviceToken = async () => {
  return await messaging().getToken();
};
```

**Handle notifications:**

```typescript
// Foreground notifications
messaging().onMessage(async remoteMessage => {
  console.log('Notification received:', remoteMessage);
  // Show in-app notification
});

// Background/Quit notifications
messaging().setBackgroundMessageHandler(async remoteMessage => {
  console.log('Background notification:', remoteMessage);
});
```

**Option 2: OneSignal**

```bash
npm install react-native-onesignal
```

### Notification Types

**Pre-Shopping Reminder:**
- Schedule: Evening before shopping day
- Title: "Shopping Day Tomorrow"
- Body: "Your shopping day is scheduled for [Day]. Don't forget to check your list!"

**Shopping Day Reminder:**
- Schedule: Morning of shopping day
- Title: "Time to Shop"
- Body: "You have [N] items on your list"

**AI Prediction:**
- Schedule: 2 days before predicted run-out
- Title: "Items Running Low"
- Body: "[Item] may run out soon. Usually purchased every [N] days."

**Missed Shopping:**
- Schedule: Day after shopping day (if not completed)
- Title: "Did you go shopping?"
- Body: "Tap to mark items as purchased or reschedule"

---

## Testing

### Unit Tests

```bash
npm install --save-dev @testing-library/react-native jest
```

**Example test:**

```typescript
// src/services/__tests__/aiPredictions.test.ts
import {calculatePrediction} from '../aiPredictions';

describe('AI Predictions', () => {
  it('calculates average interval correctly', () => {
    const history = [
      {itemName: 'Milk', purchasedAt: new Date('2025-01-15')},
      {itemName: 'Milk', purchasedAt: new Date('2025-01-08')},
      {itemName: 'Milk', purchasedAt: new Date('2025-01-01')},
    ];

    const prediction = calculatePrediction('Milk', history);
    expect(prediction?.averageIntervalDays).toBe(7);
  });
});
```

### E2E Tests

```bash
npm install --save-dev detox
```

---

## Deployment

### iOS App Store

1. **Prepare assets:**
   - App icon (1024x1024)
   - Screenshots (see APP_STORE_LISTING.md)
   - App preview video

2. **Build:**
   ```bash
   cd ios
   xcodebuild archive -workspace Grosser.xcworkspace -scheme Grosser
   ```

3. **Submit via Xcode or App Store Connect**

### Google Play Store

1. **Prepare assets:**
   - App icon (512x512)
   - Feature graphic (1024x500)
   - Screenshots

2. **Build:**
   ```bash
   cd android
   ./gradlew bundleRelease
   ```

3. **Upload to Play Console**

---

## Environment Variables

Create `.env` file:

```bash
# API
API_BASE_URL=https://api.grosser.app/v1

# Firebase (if using)
FIREBASE_API_KEY=your_api_key
FIREBASE_AUTH_DOMAIN=your_auth_domain
FIREBASE_PROJECT_ID=your_project_id

# Supabase (if using)
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_anon_key

# OneSignal (if using)
ONESIGNAL_APP_ID=your_app_id
```

---

## MVP Checklist

- [ ] User authentication (email + Google)
- [ ] Shopping list CRUD
- [ ] Family group creation + invites
- [ ] Purchase history tracking
- [ ] AI predictions (basic)
- [ ] Push notifications
- [ ] Onboarding flow
- [ ] Settings/Profile
- [ ] Privacy Policy + Terms
- [ ] iOS build
- [ ] Android build
- [ ] App Store submission
- [ ] Play Store submission

---

## Future Enhancements (Post-MVP)

- Barcode scanning
- Receipt parsing
- Store integrations
- Advanced ML models
- Recipe suggestions
- Price tracking
- Multi-language support

---

## Support

For questions or issues:
- Email: support@grosser.app
- GitHub: (if open source)

---

**Built with ❤️ for smarter shopping**
