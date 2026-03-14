import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { customerName, customerEmail, serviceName, date, time, stylistName } = body;

    // Only send if RESEND_API_KEY is configured
    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json({ message: 'Email service not configured. Booking saved successfully.' }, { status: 200 });
    }

    const { data, error } = await resend.emails.send({
      from: 'BARBR <onboarding@resend.dev>',
      to: [customerEmail],
      subject: 'Booking Confirmed — BARBR',
      html: `
        <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0A0A0A; color: #fff; padding: 40px;">
          <div style="text-align: center; border-bottom: 1px solid #222; padding-bottom: 24px; margin-bottom: 32px;">
            <h1 style="font-size: 28px; letter-spacing: 8px; color: #C89B3C; margin: 0;">BARBR</h1>
          </div>
          
          <h2 style="font-size: 22px; margin-bottom: 8px;">Booking Confirmed</h2>
          <p style="color: #888; margin-bottom: 32px;">Hello ${customerName}, your appointment has been successfully booked.</p>
          
          <div style="background: #111; border: 1px solid #222; border-radius: 12px; padding: 24px; margin-bottom: 32px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; color: #888; font-size: 14px;">Service</td>
                <td style="padding: 8px 0; text-align: right; color: #fff; font-weight: bold;">${serviceName}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #888; font-size: 14px;">Stylist</td>
                <td style="padding: 8px 0; text-align: right; color: #fff;">${stylistName}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #888; font-size: 14px;">Date</td>
                <td style="padding: 8px 0; text-align: right; color: #fff;">${date}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #888; font-size: 14px;">Time</td>
                <td style="padding: 8px 0; text-align: right; color: #C89B3C; font-weight: bold;">${time}</td>
              </tr>
            </table>
          </div>
          
          <p style="color: #666; font-size: 12px; text-align: center; border-top: 1px solid #222; padding-top: 24px;">
            Need to reschedule? Contact us at concierge@barbr.com
          </p>
        </div>
      `
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ message: 'Confirmation email sent', data });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
  }
}
