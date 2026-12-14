import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface ZerobounceResponse {
  address: string;
  status: string;
  sub_status: string;
  free_email: boolean;
  did_you_mean: string | null;
  account: string;
  domain: string;
  domain_age_days: string;
  smtp_provider: string;
  mx_found: string;
  mx_record: string;
  firstname: string;
  lastname: string;
  gender: string;
  country: string;
  region: string;
  city: string;
  zipcode: string;
  processed_at: string;
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { email } = await req.json();

    if (!email) {
      return new Response(
        JSON.stringify({ error: 'Email is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const apiKey = Deno.env.get('ZEROBOUNCE_API_KEY');
    
    if (!apiKey) {
      console.error('ZEROBOUNCE_API_KEY not configured');
      return new Response(
        JSON.stringify({ error: 'Email validation service not configured' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log(`Validating email: ${email}`);

    // Call Zerobounce API
    const zerobounceUrl = `https://api.zerobounce.net/v2/validate?api_key=${apiKey}&email=${encodeURIComponent(email)}`;
    const response = await fetch(zerobounceUrl);

    if (!response.ok) {
      console.error(`Zerobounce API error: ${response.status} ${response.statusText}`);
      return new Response(
        JSON.stringify({ error: 'Email validation service error' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const data: ZerobounceResponse = await response.json();
    console.log(`Validation result for ${email}: ${data.status}`);

    // Determine if email is valid
    // Valid statuses: valid, catch-all
    // Invalid statuses: invalid, disposable, spamtrap, abuse, do_not_mail
    const isValid = data.status === 'valid' || data.status === 'catch-all';
    const isFreeEmail = data.free_email;
    const suggestion = data.did_you_mean;

    return new Response(
      JSON.stringify({
        valid: isValid,
        status: data.status,
        sub_status: data.sub_status,
        free_email: isFreeEmail,
        suggestion: suggestion,
        message: getValidationMessage(data.status, suggestion)
      }),
      { 
        status: 200, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );

  } catch (error) {
    console.error('Error in validate-email function:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});

function getValidationMessage(status: string, suggestion: string | null): string {
  switch (status) {
    case 'valid':
      return 'Email is valid';
    case 'invalid':
      return suggestion 
        ? `Email appears invalid. Did you mean ${suggestion}?`
        : 'Email address is invalid';
    case 'catch-all':
      return 'Email is valid (catch-all domain)';
    case 'disposable':
      return 'Disposable email addresses are not allowed';
    case 'spamtrap':
      return 'This email is flagged as a spam trap';
    case 'abuse':
      return 'This email is flagged for abuse';
    case 'do_not_mail':
      return 'This email is on a do-not-mail list';
    case 'unknown':
      return 'Email validation status is unknown';
    default:
      return 'Unable to validate email';
  }
}
