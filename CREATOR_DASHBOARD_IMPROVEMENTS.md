# Creator Dashboard Improvements

## Overview
Enhanced Creator Dashboard with improved workflow, search/filters, YouTube player integration, and Enter-based timing capture.

## Database Changes

### Migration File
`supabase/migrations/20250117000000_add_lyrics_updated_column.sql`

**Changes:**
- Added `lyrics_updated` boolean column to `songs` table
- Default: `false`
- Indexed for efficient filtering

**To Apply:**
```bash
supabase db push
```

## New Features

### 1. Search and Filters
- **Search Box**: Search songs by title
- **Key Filter**: Filter by Major or Minor keys separately
- **Lyrics Updated Filter**: Filter songs with/without lyrics

**Location**: Top of Creator Dashboard (song list view)

### 2. YouTube Player Integration
- Embedded YouTube player in editor view
- Play/Pause controls
- Real-time current time display
- Seamless integration with timing capture

### 3. Enter-Based Timing Capture
**Workflow:**
1. Paste lyrics → Click "Distribute Lyrics to Timeline"
2. Click "Ready to Set Timing"
3. Play the video
4. Press **Enter** when each lyric line starts
5. Timing automatically captured from player's current time
6. Much easier than manual time input!

**Features:**
- Visual indicator shows which line is being timed
- Automatic progression to next line
- Last line automatically sets to song duration

### 4. Improved Workflow

#### Step 1: Paste Lyrics
- Paste lyrics (one line per lyric)
- Click "Distribute Lyrics to Timeline"
- Click "Ready to Set Timing"

#### Step 2: Set Timing
- Player appears automatically
- Play video
- Press Enter on each line while playing
- Timing captured automatically
- Click "Mark Lyrics as Set" when done

#### Step 3: Add Chords
- Chords section appears below lyrics
- Shows lyrics with their timings
- **Chord Suggestions** appear based on:
  - Song's existing chords column
  - Timing overlap with lyric line
  - Scale/key information
- Click suggestions to add chords
- Or manually add chords
- Remove chords with × button

#### Step 4: Save
- Click "Save Changes"
- Lyrics and chords locked
- `lyrics_updated` set to `true`
- Can unlock to make changes

### 5. Lock/Unlock System
- After saving, lyrics and chords are locked
- Click "Unlock" to make changes
- Prevents accidental edits
- Visual indicators show locked state

### 6. Chord Suggestions
- Automatically suggests chords from song's `chords` column
- Based on timing overlap with lyric lines
- Easy one-click addition
- Shows suggestions above each lyric line

## UI Improvements

### Song List View
- Search box at top
- Filter dropdowns (Key, Lyrics Updated)
- Song cards show:
  - Title (searchable)
  - Key and BPM
  - Lyrics status (✓ Lyrics Added / No lyrics)
  - Thumbnail

### Editor View
- **Step 1**: Paste lyrics textarea
- **Step 2**: YouTube player + timing editor
- **Step 3**: Chords section with suggestions
- Clear visual progression
- Instructions shown when needed

## Technical Details

### Enter Key Handler
- Listens for Enter key while playing
- Captures current time from YouTube player
- Updates lyric line timing
- Moves to next line automatically
- Prevents default Enter behavior

### Chord Suggestions Algorithm
```typescript
// Finds chords from song.chords that overlap with lyric timing
chord.time >= lyric.startTime && chord.time < lyric.endTime
```

### State Management
- `lyricsSet`: Whether timing is complete
- `isLocked`: Whether editing is locked
- `currentLineIndex`: Which line is being timed
- `currentTime`: Real-time from player

## Usage Example

1. **Search**: Type song title → Filter by Major key → Filter by "No lyrics"
2. **Select Song**: Click on song card
3. **Paste Lyrics**: Paste lyrics, one per line
4. **Distribute**: Click "Distribute Lyrics to Timeline"
5. **Ready**: Click "Ready to Set Timing"
6. **Play & Time**: 
   - Click Play
   - Press Enter when first line starts
   - Press Enter when second line starts
   - Continue for all lines
7. **Mark Complete**: Click "Mark Lyrics as Set"
8. **Add Chords**: 
   - See suggestions above each lyric
   - Click suggestions or add manually
9. **Save**: Click "Save Changes"
10. **Done**: Lyrics locked, song marked as updated

## Benefits

✅ **Easier Timing**: Enter key is much faster than manual time input  
✅ **Visual Feedback**: See which line you're timing  
✅ **Smart Suggestions**: Chords suggested automatically  
✅ **Better Organization**: Clear workflow steps  
✅ **Search & Filter**: Find songs quickly  
✅ **Lock System**: Prevents accidental edits  

## Migration Required

Don't forget to run:
```bash
supabase db push
```

Or apply the migration manually in Supabase dashboard.

