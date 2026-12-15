import { Resend } from 'resend';

export const prerender = false;

export const POST = async ({ request, locals }) => {
  try {
    // Secrets: Cloudflare runtime env in production, import.meta.env in `astro dev`
    const env = locals.runtime?.env ?? {};
    const apiKey = env.RESEND_API_KEY ?? import.meta.env.RESEND_API_KEY;
    const toEmail = env.MY_EMAIL_ADDRESS ?? import.meta.env.MY_EMAIL_ADDRESS;
    const data = await request.json();
    const { slug } = data;

    if (!slug) {
        return new Response(JSON.stringify({ error: 'Missing slug' }), { status: 400 });
    }

    const resend = new Resend(apiKey);

    // Send the email
    await resend.emails.send({
      from: 'ClosersPress <notifications@alerts.riseandrank.com>', 
      to: toEmail,
      subject: `Someone visited ${slug} on ClosersPress.com`,
      html: `<p>Someone visited ${slug} on ClosersPress.com</p>`
    });

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: 'Failed to send' }), { status: 500 });
  }
}