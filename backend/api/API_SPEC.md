# Grosser API Specification

**Version**: 1.0.0 (MVP)
**Base URL**: `https://api.grosser.app/v1`
**Authentication**: Bearer Token (JWT)

---

## Table of Contents

1. [Authentication](#authentication)
2. [Users](#users)
3. [Shopping Items](#shopping-items)
4. [Purchase History](#purchase-history)
5. [Family Groups](#family-groups)
6. [Notifications](#notifications)
7. [AI Predictions](#ai-predictions)
8. [Error Handling](#error-handling)

---

## Authentication

### POST /auth/signup

Create a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123!",
  "firstName": "John",
  "lastName": "Doe",
  "phoneNumber": "+1234567890"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe"
    },
    "token": "jwt_token_here",
    "expiresAt": "2025-01-26T12:00:00Z"
  }
}
```

---

### POST /auth/login

Login with email and password.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123!",
  "deviceInfo": {
    "platform": "ios",
    "version": "1.0.0"
  }
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "defaultShoppingDay": 6
    },
    "token": "jwt_token_here",
    "expiresAt": "2025-01-26T12:00:00Z"
  }
}
```

---

### POST /auth/google

Login with Google OAuth.

**Request Body:**
```json
{
  "googleIdToken": "google_id_token",
  "deviceInfo": {
    "platform": "android",
    "version": "1.0.0"
  }
}
```

**Response:** `200 OK` (same as /auth/login)

---

### POST /auth/logout

Logout and invalidate session.

**Headers:** `Authorization: Bearer {token}`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "message": "Logged out successfully"
  }
}
```

---

### POST /auth/refresh

Refresh authentication token.

**Headers:** `Authorization: Bearer {token}`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "token": "new_jwt_token",
    "expiresAt": "2025-01-27T12:00:00Z"
  }
}
```

---

## Users

### GET /users/me

Get current user profile.

**Headers:** `Authorization: Bearer {token}`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "phoneNumber": "+1234567890",
    "defaultShoppingDay": 6,
    "timezone": "America/New_York",
    "createdAt": "2025-01-01T00:00:00Z"
  }
}
```

---

### PATCH /users/me

Update current user profile.

**Headers:** `Authorization: Bearer {token}`

**Request Body:**
```json
{
  "firstName": "Jane",
  "defaultShoppingDay": 5,
  "timezone": "America/Los_Angeles"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    "firstName": "Jane",
    "defaultShoppingDay": 5
  }
}
```

---

### DELETE /users/me

Delete user account and all associated data.

**Headers:** `Authorization: Bearer {token}`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "message": "Account deleted successfully"
  }
}
```

---

## Shopping Items

### GET /items

Get all shopping items (personal or family).

**Headers:** `Authorization: Bearer {token}`

**Query Parameters:**
- `familyGroupId` (optional): Filter by family group
- `isPending` (optional): Filter by pending status (default: true)
- `category` (optional): Filter by category

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "name": "Milk",
      "category": "grocery",
      "quantity": "2 bottles",
      "isPurchased": false,
      "isPending": true,
      "addedBy": "uuid",
      "addedByName": "John Doe",
      "familyGroupId": "uuid",
      "createdAt": "2025-01-15T10:00:00Z"
    }
  ]
}
```

---

### POST /items

Create a new shopping item.

**Headers:** `Authorization: Bearer {token}`

**Request Body:**
```json
{
  "name": "Shampoo",
  "category": "cosmetics",
  "quantity": "1 bottle",
  "familyGroupId": "uuid"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "name": "Shampoo",
    "category": "cosmetics",
    "quantity": "1 bottle",
    "isPurchased": false,
    "isPending": true,
    "addedBy": "uuid",
    "familyGroupId": "uuid",
    "createdAt": "2025-01-20T14:30:00Z"
  }
}
```

---

### PATCH /items/:id

Update a shopping item.

**Headers:** `Authorization: Bearer {token}`

**Request Body:**
```json
{
  "isPurchased": true,
  "quantity": "2 bottles"
}
```

**Response:** `200 OK`

---

### DELETE /items/:id

Delete a shopping item.

**Headers:** `Authorization: Bearer {token}`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "message": "Item deleted"
  }
}
```

---

### POST /items/finish-shopping

Mark shopping session as complete. Purchased items → history, unpurchased → back to pending.

**Headers:** `Authorization: Bearer {token}`

**Request Body:**
```json
{
  "purchasedItemIds": ["uuid1", "uuid2"],
  "unpurchasedItemIds": ["uuid3"]
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "purchasedCount": 2,
    "message": "Shopping completed"
  }
}
```

---

## Purchase History

### GET /history

Get purchase history.

**Headers:** `Authorization: Bearer {token}`

**Query Parameters:**
- `familyGroupId` (optional): Filter by family group
- `limit` (optional): Number of results (default: 50)
- `offset` (optional): Pagination offset

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "itemName": "Milk",
      "category": "grocery",
      "quantity": "2 bottles",
      "purchasedBy": "uuid",
      "purchasedByName": "John Doe",
      "purchasedAt": "2025-01-20T15:00:00Z",
      "lastPurchaseIntervalDays": 7
    }
  ],
  "pagination": {
    "limit": 50,
    "offset": 0,
    "total": 150
  }
}
```

---

## Family Groups

### POST /family-groups

Create a family group.

**Headers:** `Authorization: Bearer {token}`

**Request Body:**
```json
{
  "name": "Smith Family"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "name": "Smith Family",
    "createdBy": "uuid",
    "createdAt": "2025-01-10T08:00:00Z"
  }
}
```

---

### GET /family-groups

Get all family groups the user is a member of.

**Headers:** `Authorization: Bearer {token}`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "name": "Smith Family",
      "role": "admin",
      "memberCount": 4,
      "joinedAt": "2025-01-10T08:00:00Z"
    }
  ]
}
```

---

### GET /family-groups/:id/members

Get members of a family group.

**Headers:** `Authorization: Bearer {token}`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "userId": "uuid",
      "firstName": "John",
      "lastName": "Doe",
      "role": "admin",
      "joinedAt": "2025-01-10T08:00:00Z"
    }
  ]
}
```

---

### POST /family-groups/:id/invite

Invite a member via phone number.

**Headers:** `Authorization: Bearer {token}`

**Request Body:**
```json
{
  "phoneNumber": "+1234567890",
  "role": "member"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "inviteId": "uuid",
    "inviteLink": "https://grosser.app/invite/token123",
    "expiresAt": "2025-01-27T08:00:00Z"
  }
}
```

---

### POST /family-groups/accept-invite/:token

Accept a family group invitation.

**Headers:** `Authorization: Bearer {token}`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "familyGroup": {
      "id": "uuid",
      "name": "Smith Family"
    },
    "role": "member"
  }
}
```

---

### DELETE /family-groups/:id/members/:userId

Remove a member from a family group (admin only).

**Headers:** `Authorization: Bearer {token}`

**Response:** `200 OK`

---

### DELETE /family-groups/:id/leave

Leave a family group.

**Headers:** `Authorization: Bearer {token}`

**Response:** `200 OK`

---

## Notifications

### GET /notifications

Get user notifications.

**Headers:** `Authorization: Bearer {token}`

**Query Parameters:**
- `isRead` (optional): Filter by read status
- `limit` (optional): Number of results (default: 20)

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "type": "shopping_day",
      "title": "Shopping Day Tomorrow",
      "body": "Your shopping day is scheduled for tomorrow (Saturday)",
      "isRead": false,
      "createdAt": "2025-01-19T18:00:00Z",
      "data": {
        "shoppingDay": 6
      }
    }
  ]
}
```

---

### PATCH /notifications/:id/read

Mark notification as read.

**Headers:** `Authorization: Bearer {token}`

**Response:** `200 OK`

---

### GET /notifications/preferences

Get notification preferences.

**Headers:** `Authorization: Bearer {token}`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "notificationsEnabled": true,
    "preShoppingEnabled": true,
    "shoppingDayEnabled": true,
    "itemPredictionEnabled": true,
    "missedShoppingEnabled": true,
    "frequency": "always",
    "quietHoursEnabled": true,
    "quietHoursStart": "22:00:00",
    "quietHoursEnd": "08:00:00"
  }
}
```

---

### PATCH /notifications/preferences

Update notification preferences.

**Headers:** `Authorization: Bearer {token}`

**Request Body:**
```json
{
  "itemPredictionEnabled": false,
  "quietHoursEnabled": true,
  "quietHoursStart": "23:00:00"
}
```

**Response:** `200 OK`

---

### POST /notifications/device-token

Register device token for push notifications.

**Headers:** `Authorization: Bearer {token}`

**Request Body:**
```json
{
  "token": "fcm_device_token_here",
  "platform": "ios"
}
```

**Response:** `200 OK`

---

## AI Predictions

### GET /predictions

Get active AI predictions.

**Headers:** `Authorization: Bearer {token}`

**Query Parameters:**
- `familyGroupId` (optional): Filter by family group

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "itemName": "Shampoo",
      "category": "cosmetics",
      "averageIntervalDays": 28,
      "lastPurchaseDate": "2024-12-20",
      "predictedRunOutDate": "2025-01-17",
      "confidenceScore": 0.85,
      "isActive": true
    }
  ]
}
```

---

### POST /predictions/:id/action

Mark prediction as actioned (user added item to list).

**Headers:** `Authorization: Bearer {token}`

**Response:** `200 OK`

---

## Error Handling

All errors follow this format:

**Response:** `4xx` or `5xx`
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid email format",
    "details": {
      "field": "email"
    }
  },
  "meta": {
    "timestamp": "2025-01-20T15:30:00Z",
    "requestId": "req_abc123"
  }
}
```

### Error Codes

- `VALIDATION_ERROR` - Invalid input data
- `AUTHENTICATION_ERROR` - Invalid or expired token
- `AUTHORIZATION_ERROR` - Insufficient permissions
- `NOT_FOUND` - Resource not found
- `CONFLICT` - Resource already exists
- `RATE_LIMIT_EXCEEDED` - Too many requests
- `INTERNAL_SERVER_ERROR` - Server error

---

## Rate Limiting

- **Authenticated requests**: 1000 requests per hour
- **Unauthenticated requests** (signup/login): 100 requests per hour

Rate limit headers:
```
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1706630400
```

---

## Pagination

For paginated endpoints:

**Query Parameters:**
- `limit` - Number of results (max 100, default 20)
- `offset` - Skip N results

**Response includes:**
```json
{
  "pagination": {
    "limit": 20,
    "offset": 0,
    "total": 150,
    "hasNext": true,
    "hasPrev": false
  }
}
```

---

## Webhooks (Future)

Not implemented in MVP.

---

## Changelog

**v1.0.0** (2025-01-20)
- Initial API release for MVP
- Authentication, users, items, history, family groups, notifications, predictions
