interface Env {
  RESEND_API_KEY: string;
  CONTACT_TO: string;
  CONTACT_FROM: string;
}

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  let data: Record<string, string>;

  try {
    data = await request.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  // Honeypot — bots fill this, humans don't
  if (data._hp) {
    return Response.json({ ok: true }); // silent reject
  }

  const { name, plz, tel, problem, text } = data;

  if (!name?.trim() || !tel?.trim()) {
    return Response.json({ ok: false }, { status: 400 });
  }

  const html = `
    <p><strong>Name:</strong> ${escape(name)}</p>
    <p><strong>Telefon:</strong> <a href="tel:${escape(tel)}">${escape(tel)}</a></p>
    ${plz ? `<p><strong>PLZ:</strong> ${escape(plz)}</p>` : ''}
    ${problem ? `<p><strong>Problem:</strong> ${escape(problem)}</p>` : ''}
    ${text ? `<p><strong>Beschreibung:</strong><br>${escape(text).replace(/\n/g, '<br>')}</p>` : ''}
  `;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: env.CONTACT_FROM,
      to: env.CONTACT_TO,
      subject: `Rückruf-Anfrage von ${name}${problem ? ` · ${problem}` : ''}`,
      html,
    }),
  });

  if (!res.ok) {
    console.error('Resend error:', await res.text());
    return Response.json({ ok: false }, { status: 500 });
  }

  return Response.json({ ok: true });
};
