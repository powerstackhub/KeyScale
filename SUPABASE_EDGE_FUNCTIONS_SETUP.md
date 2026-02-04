# Supabase Edge Functions Setup Guide

This guide explains how to set up and configure the Supabase Edge Functions for payment processing with Razorpay.

## Overview

The payment flow has been migrated from a backend API to Supabase Edge Functions:
- **create-payment-order**: Creates a Razorpay order and stores it in the database
- **verify-payment**: Verifies the payment signature and activates the subscription

## Prerequisites

1. Supabase CLI installed (`npm install -g supabase`)
2. Supabase project created
3. Razorpay account with API keys
4. Environment variables configured

## Step 1: Install Supabase CLI

If you haven't already, install the Supabase CLI:

```bash
npm install -g supabase
```

## Step 2: Login to Supabase

```bash
supabase login
```

## Step 3: Link Your Project

Navigate to your project directory and link it to your Supabase project:

```bash
supabase link --project-ref your-project-ref
```

You can find your project ref in your Supabase dashboard URL: `https://app.supabase.com/project/your-project-ref`

## Step 4: Set Environment Variables

You need to set the following secrets in your Supabase project for the Edge Functions:

### Using Supabase Dashboard:

1. Go to your Supabase project dashboard
2. Navigate to **Project Settings** → **Edge Functions** → **Secrets**
3. Add the following secrets:

```
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

### Using Supabase CLI:

```bash
# Set Razorpay Key ID
supabase secrets set RAZORPAY_KEY_ID=your_razorpay_key_id

# Set Razorpay Key Secret
supabase secrets set RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

**Important**: Never commit these secrets to version control. They are automatically available to Edge Functions at runtime.

## Step 5: Deploy Edge Functions

Deploy both edge functions to Supabase:

```bash
# Deploy create-payment-order function
supabase functions deploy create-payment-order

# Deploy verify-payment function
supabase functions deploy verify-payment
```

## Step 6: Verify Deployment

After deployment, you can test the functions:

1. Go to **Edge Functions** in your Supabase dashboard
2. You should see both functions listed:
   - `create-payment-order`
   - `verify-payment`

## Step 7: Update RLS Policies (if needed)

Ensure your `payment_transactions` table has the correct RLS policies. The migration file `20250209_forgotpwd_subscrption.sql` should have already set these up, but verify:

```sql
-- Users can view own transactions
CREATE POLICY "Users can view own transactions" 
  ON payment_transactions 
  FOR SELECT 
  TO authenticated 
  USING (auth.uid() = user_id);

-- Users can insert own transactions
CREATE POLICY "Users can insert own transactions" 
  ON payment_transactions 
  FOR INSERT 
  TO authenticated 
  WITH CHECK (auth.uid() = user_id);
```

You may also need an UPDATE policy for the verify-payment function:

```sql
-- Users can update own transactions
CREATE POLICY "Users can update own transactions" 
  ON payment_transactions 
  FOR UPDATE 
  TO authenticated 
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);
```

## Step 8: Test the Integration

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Navigate to the premium/subscription page
3. Click "Get Started Now" on a plan
4. Complete the Razorpay payment flow
5. Verify that:
   - Payment order is created successfully
   - Payment verification works
   - User profile is updated to 'PAID'
   - Subscription dates are set correctly

## Environment Variables Reference

### Frontend (.env file)
These should already be configured:
```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id (for Razorpay checkout widget)
```

### Supabase Edge Functions (set via secrets)
These are set in Supabase and automatically available to Edge Functions:
```
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
SUPABASE_URL=your_supabase_project_url (automatically available)
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key (automatically available)
```

## Troubleshooting

### Function Not Found Error
- Ensure functions are deployed: `supabase functions list`
- Check function names match exactly: `create-payment-order` and `verify-payment`

### Authentication Errors
- Verify the user is logged in before calling the functions
- Check that the session token is being passed correctly in the Authorization header

### Razorpay API Errors
- Verify your Razorpay keys are correct
- Check that the keys are set as secrets in Supabase
- Ensure you're using the correct environment (test vs production keys)

### Database Errors
- Verify RLS policies allow the operations
- Check that the `payment_transactions` table exists
- Ensure the `profiles` table has the required columns

### Signature Verification Fails
- This could indicate a mismatch in the Razorpay secret key
- Verify the secret key matches the key ID being used
- Check that the signature is being passed correctly from Razorpay

## Local Development

To test Edge Functions locally:

```bash
# Start Supabase locally (if using local development)
supabase start

# Serve functions locally
supabase functions serve create-payment-order --env-file .env.local
supabase functions serve verify-payment --env-file .env.local
```

## Production Deployment

When deploying to production:

1. Ensure all secrets are set in your production Supabase project
2. Deploy functions to production:
   ```bash
   supabase functions deploy create-payment-order --project-ref your-prod-project-ref
   supabase functions deploy verify-payment --project-ref your-prod-project-ref
   ```
3. Update your frontend environment variables to point to production Supabase URL
4. Test the complete payment flow in production

## Security Notes

1. **Never expose Razorpay secrets** in frontend code - they are only used in Edge Functions
2. **Service Role Key** is automatically available to Edge Functions - never use it in frontend
3. **RLS Policies** ensure users can only access their own transactions
4. **Signature Verification** prevents payment tampering

## Support

If you encounter issues:
1. Check the Supabase Edge Functions logs in the dashboard
2. Verify all environment variables are set correctly
3. Test the Razorpay API directly to ensure credentials work
4. Review the function code for any errors

