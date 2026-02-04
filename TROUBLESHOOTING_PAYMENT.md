# Payment Integration Troubleshooting Guide

## Quick Checklist

### ✅ Step 1: Verify Environment Variables

Check your `.env` file (or `.env.local`) has these variables:

```env
VITE_SUPABASE_URL=https://nooohonqjxqbwaxdmgpq.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

**Important**: 
- Make sure there are no trailing slashes in `VITE_SUPABASE_URL`
- Restart your dev server after changing `.env` file: `npm run dev`

### ✅ Step 2: Set Supabase Edge Function Secrets

You MUST set these secrets in your Supabase dashboard:

1. Go to **Project Settings** → **Edge Functions** → **Secrets**
2. Add these two secrets:
   - `RAZORPAY_KEY_ID` = Your Razorpay Key ID
   - `RAZORPAY_KEY_SECRET` = Your Razorpay Key Secret

**Without these secrets, the edge functions will fail!**

### ✅ Step 3: Verify Edge Functions Are Deployed

1. Go to **Edge Functions** in Supabase dashboard
2. You should see:
   - `create-payment-order` ✅
   - `verify-payment` ✅

### ✅ Step 4: Check Browser Console

Open browser DevTools (F12) and check the Console tab when clicking "Get Started Now". You should see:
- `Creating payment order via: https://nooohonqjxqbwaxdmgpq.supabase.co/functions/v1/create-payment-order`
- `Order created: { id: "...", ... }` (on success)
- Or error messages (on failure)

### ✅ Step 5: Check Supabase Edge Function Logs

1. Go to **Edge Functions** → Click on `create-payment-order`
2. Click on **Logs** tab
3. Look for any error messages

## Common Errors and Solutions

### Error: "Razorpay SDK failed to load"

**Possible Causes:**
1. **Network/Internet issue** - Check your internet connection
2. **Ad blocker** - Disable ad blockers that might block Razorpay scripts
3. **Firewall/CORS** - Check if your network blocks external scripts

**Solution:**
- The code now loads Razorpay SDK AFTER creating the order, so if you see this error, it means the order was created successfully but Razorpay script failed to load
- Try in incognito mode to rule out extensions
- Check browser console for network errors

### Error: "Failed to create order" or "No active session"

**Possible Causes:**
1. User not logged in
2. Session expired
3. Supabase URL not configured correctly

**Solution:**
- Make sure user is logged in
- Check `VITE_SUPABASE_URL` in `.env` matches your Supabase project URL
- Restart dev server after changing `.env`

### Error: "Razorpay credentials not configured"

**Cause:** Secrets not set in Supabase Edge Functions

**Solution:**
1. Go to Supabase Dashboard → **Project Settings** → **Edge Functions** → **Secrets**
2. Add `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`
3. The functions will automatically pick up the secrets (no redeploy needed)

### Error: "Unauthorized" or 401 Error

**Possible Causes:**
1. Session token expired
2. Wrong Supabase anon key
3. CORS issue

**Solution:**
- Make sure user is logged in
- Check `VITE_SUPABASE_ANON_KEY` is correct
- Check browser console for CORS errors

### Error: "Payment verification failed"

**Possible Causes:**
1. Razorpay secret key mismatch
2. Payment actually failed in Razorpay
3. Signature verification failed

**Solution:**
- Check Supabase Edge Function logs for detailed error
- Verify `RAZORPAY_KEY_SECRET` matches your `RAZORPAY_KEY_ID`
- Check Razorpay dashboard to see payment status

## Testing Steps

1. **Open browser console** (F12)
2. **Navigate to premium/subscription page**
3. **Click "Get Started Now"**
4. **Watch console for:**
   - `Creating payment order via: ...` ✅
   - `Order created: ...` ✅
   - Any error messages ❌

5. **If order creation succeeds:**
   - Razorpay checkout should open
   - Complete test payment
   - Check console for: `Verifying payment via: ...` ✅
   - Check console for: `Payment verification result: ...` ✅

## Debugging Tips

### Check Edge Function Logs

1. Supabase Dashboard → **Edge Functions** → Select function → **Logs**
2. Look for:
   - Request received ✅
   - Any error messages ❌
   - Razorpay API responses

### Test Edge Function Directly

You can test the edge function directly using curl or Postman:

```bash
curl -X POST https://nooohonqjxqbwaxdmgpq.supabase.co/functions/v1/create-payment-order \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "apikey: YOUR_ANON_KEY" \
  -d '{
    "plan_id": "monthly",
    "amount": 99,
    "currency": "INR"
  }'
```

Replace:
- `YOUR_ACCESS_TOKEN` - Get from browser console after logging in (check Supabase client)
- `YOUR_ANON_KEY` - Your `VITE_SUPABASE_ANON_KEY` from `.env`

### Verify Database

Check if transactions are being created:

1. Supabase Dashboard → **Table Editor** → `payment_transactions`
2. You should see a new row when order is created (status: 'pending')
3. After payment, status should update to 'completed'

## Still Having Issues?

1. **Check all checkboxes above** ✅
2. **Review browser console** for specific error messages
3. **Check Supabase Edge Function logs** for server-side errors
4. **Verify secrets are set** in Supabase dashboard
5. **Test in incognito mode** to rule out extensions

## Quick Test

Run this in browser console (on your app page, after logging in):

```javascript
// Get your session
const { data: { session } } = await supabase.auth.getSession();
console.log('Session:', session);

// Test edge function call
const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/create-payment-order`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${session.access_token}`,
    'apikey': import.meta.env.VITE_SUPABASE_ANON_KEY
  },
  body: JSON.stringify({
    plan_id: 'monthly',
    amount: 99,
    currency: 'INR'
  }),
});

const result = await response.json();
console.log('Response:', result);
```

This will help you see exactly what error you're getting.


