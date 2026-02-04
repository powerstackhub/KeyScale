# Lyrics and Roles Implementation Guide

## Overview

This implementation adds:
1. **Timeline Mode** - Switch between Chord and Lyrical views in Song Player
2. **User Roles** - USER, CREATOR, ADMIN roles with different permissions
3. **Creator Dashboard** - For adding/editing lyrics and chords to songs
4. **Admin Dashboard** - For managing users and viewing contact messages
5. **Lyrical Timeline** - Display lyrics synchronized with song playback

## Database Changes

### Migration File Created
`supabase/migrations/20250116000000_add_roles_and_lyrics.sql`

**Changes:**
- Added `role` column to `profiles` table (USER, CREATOR, ADMIN)
- Added `lyrics` column to `songs` table (JSONB)
- Added `lyrics_chords` column to `songs` table (JSONB)
- Created `contact_messages` table for admin dashboard
- Added RLS policies for creators and admins

**To Apply:**
```bash
supabase db push
# Or apply manually in Supabase dashboard
```

## New Components Created

### 1. LyricalTimeline Component
**Location:** `src/components/Search/LyricalTimeline.tsx`
- Displays lyrics with timing
- Shows chords under each lyric line
- Auto-scrolls to active lyric
- Supports Pallavi/Charanam sections

### 2. Creator Dashboard
**Location:** `src/components/Creator/CreatorDashboard.tsx`
- View all songs
- Paste lyrics and distribute across timeline
- Edit lyric timing (start/end times)
- Add chords to lyric lines
- Mark sections (Pallavi/Charanam)
- Save lyrics to database

### 3. Admin Dashboard
**Location:** `src/components/Admin/AdminDashboard.tsx`
- View all users
- Change user roles
- View contact messages
- Mark messages as read/replied

## Updated Components

### SongPlayer
**Location:** `src/components/Search/SongPlayer.tsx`
- Added Timeline Mode setting (Chord/Lyrical toggle)
- Conditionally renders Chord Timeline or Lyrical Timeline
- Settings popup now includes Timeline Mode selector

### ProfileSidebar
**Location:** `src/components/Profile/ProfileSidebar.tsx`
- Shows "Creator Dashboard" link for CREATOR/ADMIN roles
- Shows "Admin Dashboard" link for ADMIN role only

### App.tsx
**Location:** `src/App.tsx`
- Added routes for `/creator` and `/admin`
- Added navigation handlers for creator and admin sections

## Type Updates

### music.ts
- Added `LyricLine` interface
- Updated `Song` interface with `lyrics` and `lyrics_chords` fields

### social.ts
- Added `UserRole` type
- Updated `ExtendedProfile` with `role` field

## How to Use

### For Regular Users
1. Open any song in Song Player
2. Click Settings icon
3. Select "Timeline Mode" → Choose "Chord" or "Lyrical"
4. View lyrics synchronized with playback (if lyrics exist)

### For Creators
1. Log in with CREATOR role
2. Open Profile menu → Click "Creator Dashboard"
3. Select a song from the list
4. Paste lyrics (one line per lyric)
5. Click "Distribute Lyrics to Timeline"
6. Adjust timing by editing start/end times
7. Press "Enter" on each line to move to next
8. Add chords using "Add Chord" button
9. Mark sections (Pallavi/Charanam)
10. Click "Save Lyrics"

### For Admins
1. Log in with ADMIN role
2. Open Profile menu → Click "Admin Dashboard"
3. **Users Tab:**
   - View all users
   - Change user roles (USER/CREATOR/ADMIN)
4. **Messages Tab:**
   - View all contact form messages
   - Mark as read/replied

## Setting User Roles

### Via Admin Dashboard
1. Log in as ADMIN
2. Go to Admin Dashboard → Users tab
3. Use dropdown to change any user's role

### Via Database (Direct)
```sql
UPDATE profiles SET role = 'CREATOR' WHERE id = 'user-id';
UPDATE profiles SET role = 'ADMIN' WHERE id = 'user-id';
```

## Data Structure

### Lyrics Format (JSONB in songs table)
```json
[
  {
    "text": "Lyric line text",
    "startTime": 0.0,
    "endTime": 5.5,
    "section": "pallavi",
    "chords": ["C", "Am", "F", "G"]
  },
  ...
]
```

### Sections
- `pallavi` - Main verse/chorus
- `charanam` - Secondary verse
- `other` - Other sections

## Features

### Timeline Mode Switching
- Users can switch between Chord and Lyrical views
- Setting persists during session
- Lyrical view shows lyrics with chords underneath

### Creator Features
- Paste lyrics from any source
- Automatic distribution across timeline
- Manual timing adjustment
- Chord assignment per lyric line
- Section marking (Pallavi/Charanam)
- Real-time preview

### Admin Features
- User management
- Role assignment
- Contact message management
- Message status tracking

## Security

- RLS policies ensure only creators/admins can edit songs
- Only admins can view contact messages
- Only admins can change user roles
- All operations require authentication

## Next Steps

1. **Run Migration:**
   ```bash
   supabase db push
   ```

2. **Set Initial Admin:**
   - Set your user role to ADMIN in database
   - Or use Admin Dashboard (if you're already admin)

3. **Test Features:**
   - Test Timeline Mode switching
   - Test Creator Dashboard with a song
   - Test Admin Dashboard user management

4. **Assign Creator Roles:**
   - Use Admin Dashboard to assign CREATOR role to users who will add lyrics

## Notes

- Lyrics are stored as JSONB for flexibility
- Timeline distribution is even by default (can be adjusted manually)
- Chords can be added from existing song chords or manually
- All changes are saved to database immediately
- No disruption to existing functionality

