# Google Profile Picture Fix for Native Apps

## Issue: Google Profile Pictures Not Showing in Native App

### Root Cause:
Google OAuth returns profile pictures in different metadata fields depending on the authentication flow. Native apps may receive different field names than web apps.

### Solution Applied:

#### 1. **Enhanced Metadata Handling**
Updated profile picture fetching to check multiple possible fields:
```javascript
const googleAvatar = session.user.user_metadata?.avatar_url || 
                   session.user.user_metadata?.picture ||
                   session.user.user_metadata?.profile_picture ||
                   session.user.user_metadata?.photo_url;
```

#### 2. **Debug Google OAuth Response**
To debug what fields Google returns, add this temporarily:
```javascript
console.log('Google user metadata:', session.user.user_metadata);
```

#### 3. **Fallback Strategy**
If Google profile picture still doesn't work:
1. Check if `user_metadata` contains the image URL in a different field
2. Verify Google OAuth scopes include profile picture access
3. Ensure Supabase Google OAuth is configured correctly

### Testing:
1. Sign out and sign in again with Google
2. Check browser console for user metadata
3. Verify profile picture appears in native app

### Alternative Solutions:
If the issue persists, we can:
1. Store profile pictures in Supabase Storage
2. Allow users to upload custom profile pictures
3. Use initials-based avatars as fallback

The fix should resolve the issue for most Google OAuth flows.