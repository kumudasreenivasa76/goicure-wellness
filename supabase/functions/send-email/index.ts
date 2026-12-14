import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface EmailRequest {
  to: string;
  toName?: string;
  templateType: 'booking_confirmation' | 'inquiry_received' | 'welcome' | 'password_reset' | 'partner_welcome';
  data: Record<string, any>;
}

const emailTemplates = {
  booking_confirmation: (data: any) => ({
    subject: `Booking Confirmed - ${data.retreatTitle}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #0d9488;">Booking Confirmed!</h1>
        <p>Dear ${data.guestName},</p>
        <p>Your booking has been confirmed for <strong>${data.retreatTitle}</strong>.</p>
        <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Check-in:</strong> ${data.checkInDate}</p>
          <p><strong>Check-out:</strong> ${data.checkOutDate}</p>
          <p><strong>Guests:</strong> ${data.numGuests}</p>
          <p><strong>Total:</strong> ${data.currency} ${data.totalAmount}</p>
        </div>
        <p>We look forward to hosting you!</p>
        <p>Best regards,<br>The GoiRetreat Team</p>
      </div>
    `,
  }),
  inquiry_received: (data: any) => ({
    subject: `New Inquiry for ${data.retreatTitle}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #0d9488;">New Inquiry Received</h1>
        <p>You have received a new inquiry from <strong>${data.senderName}</strong>.</p>
        <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>From:</strong> ${data.senderName} (${data.senderEmail})</p>
          <p><strong>Subject:</strong> ${data.subject || 'General Inquiry'}</p>
          <p><strong>Message:</strong></p>
          <p>${data.message}</p>
        </div>
        <p>Please respond promptly to keep potential guests engaged.</p>
      </div>
    `,
  }),
  welcome: (data: any) => ({
    subject: 'Welcome to GoiRetreat!',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #0d9488;">Welcome to GoiRetreat!</h1>
        <p>Dear ${data.name || 'Guest'},</p>
        <p>Thank you for joining GoiRetreat. We're excited to help you discover your perfect wellness retreat.</p>
        <p>Start exploring thousands of retreats worldwide:</p>
        <a href="https://goiretreat.com/wellness" style="display: inline-block; background: #0d9488; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0;">Browse Retreats</a>
        <p>Best regards,<br>The GoiRetreat Team</p>
      </div>
    `,
  }),
  partner_welcome: (data: any) => ({
    subject: 'Welcome to GoiRetreat Partner Program!',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #0d9488;">Welcome, Partner!</h1>
        <p>Dear ${data.name},</p>
        <p>Congratulations! Your partner account has been created successfully.</p>
        <p>You can now:</p>
        <ul>
          <li>List your retreats</li>
          <li>Manage bookings</li>
          <li>Track analytics</li>
          <li>Communicate with guests</li>
        </ul>
        <a href="https://goiretreat.com/partner/dashboard" style="display: inline-block; background: #0d9488; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0;">Go to Dashboard</a>
        <p>Best regards,<br>The GoiRetreat Team</p>
      </div>
    `,
  }),
  password_reset: (data: any) => ({
    subject: 'Reset Your Password',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #0d9488;">Password Reset Request</h1>
        <p>Click the button below to reset your password:</p>
        <a href="${data.resetLink}" style="display: inline-block; background: #0d9488; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0;">Reset Password</a>
        <p>If you didn't request this, please ignore this email.</p>
        <p>Best regards,<br>The GoiRetreat Team</p>
      </div>
    `,
  }),
};

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const { to, toName, templateType, data }: EmailRequest = await req.json();

    if (!to || !templateType) {
      throw new Error("Missing required fields: to, templateType");
    }

    const template = emailTemplates[templateType];
    if (!template) {
      throw new Error(`Unknown template type: ${templateType}`);
    }

    const { subject, html } = template(data);

    // Log the email notification
    const { data: emailLog, error: logError } = await supabase
      .from("email_notifications")
      .insert({
        recipient_email: to,
        recipient_name: toName,
        template_type: templateType,
        subject,
        body: html,
        metadata: data,
        status: "pending",
      })
      .select()
      .single();

    if (logError) {
      console.error("Failed to log email:", logError);
    }

    // Check if Resend API key is configured
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    
    if (resendApiKey) {
      // Send email via Resend
      const { Resend } = await import("npm:resend@2.0.0");
      const resend = new Resend(resendApiKey);

      const emailResponse = await resend.emails.send({
        from: "GoiRetreat <noreply@goiretreat.com>",
        to: [to],
        subject,
        html,
      });

      // Update email log status
      if (emailLog) {
        await supabase
          .from("email_notifications")
          .update({ status: "sent", sent_at: new Date().toISOString() })
          .eq("id", emailLog.id);
      }

      return new Response(JSON.stringify({ success: true, emailId: emailResponse.id }), {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    } else {
      // No Resend key - just log the email
      console.log("Email would be sent (RESEND_API_KEY not configured):", { to, subject });
      
      if (emailLog) {
        await supabase
          .from("email_notifications")
          .update({ status: "pending", error_message: "RESEND_API_KEY not configured" })
          .eq("id", emailLog.id);
      }

      return new Response(
        JSON.stringify({ success: true, message: "Email logged (sending disabled)" }),
        { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }
  } catch (error: any) {
    console.error("Error in send-email function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
};

serve(handler);
