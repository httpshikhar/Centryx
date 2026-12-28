export interface EmailContent {
  subject: string;
  html: string;
  text: string;
}

export interface LeadDetails {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
}

export interface OfficeDetails {
  label: string;
  lines: readonly string[];
}

export interface EmailContactDetails {
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  offices: readonly OfficeDetails[];
}

export interface LeadEmailInput {
  lead: LeadDetails;
  siteUrl: string;
}

export interface ClientEmailInput extends LeadEmailInput {
  contact: EmailContactDetails;
}

interface LayoutInput {
  subject: string;
  preheader: string;
  eyebrow: string;
  heading: string;
  contentHtml: string;
  footerHtml: string;
  siteUrl: string;
}

interface DetailRow {
  label: string;
  valueHtml: string;
}

const palette = {
  page: "#08090d",
  panel: "#0d1017",
  raised: "#121722",
  border: "#1c2230",
  divider: "#232b3b",
  foreground: "#f1ede4",
  body: "#c9c5bd",
  muted: "#8f97a6",
  cobalt: "#0b7cff",
  cobaltDeep: "#0055c8",
  ember: "#ff6a3d",
  white: "#ffffff",
} as const;

const fontStack =
  "'Satoshi', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function formatService(service: string): string {
  return service === "not-sure" ? "Not sure yet" : service;
}

function normalizeSubject(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim().slice(0, 160);
}

function normalizeSiteUrl(value: string): string {
  return value.trim().replace(/\/+$/, "");
}

function firstNameOf(name: string): string {
  const [first] = name.trim().split(/\s+/);

  return first || "there";
}

function renderMessageHtml(message: string): string {
  return escapeHtml(message).replaceAll("\r\n", "\n").replaceAll("\n", "<br />");
}

function renderDetailCard(rows: readonly DetailRow[]): string {
  const rowsHtml = rows
    .map((row, index) => {
      const divider =
        index < rows.length - 1 ? `border-bottom:1px solid ${palette.divider};` : "";

      return [
        `<tr>`,
        `<td style="padding:14px 18px;${divider}">`,
        `<div style="font-size:11px;line-height:1.4;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:${palette.muted};">${escapeHtml(row.label)}</div>`,
        `<div style="margin-top:4px;font-size:15px;line-height:1.65;color:${palette.foreground};">${row.valueHtml}</div>`,
        `</td>`,
        `</tr>`,
      ].join("");
    })
    .join("");

  return [
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:22px;background-color:${palette.raised};border:1px solid ${palette.divider};border-radius:12px;">`,
    rowsHtml,
    `</table>`,
  ].join("");
}

function renderButton(label: string, href: string): string {
  return [
    `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:26px;">`,
    `<tr>`,
    `<td style="background-color:${palette.cobaltDeep};border-radius:10px;">`,
    `<a href="${escapeHtml(href)}" style="display:inline-block;padding:13px 24px;font-size:15px;line-height:1.2;font-weight:700;color:${palette.white};text-decoration:none;">${escapeHtml(label)} &rarr;</a>`,
    `</td>`,
    `</tr>`,
    `</table>`,
  ].join("");
}

function renderLayout(input: LayoutInput): string {
  const siteUrl = normalizeSiteUrl(input.siteUrl);
  const safeSiteUrl = escapeHtml(siteUrl);
  const logoUrl = `${safeSiteUrl}/images/logo-bckp.png`;
  const year = new Date().getFullYear();

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="color-scheme" content="dark" />
    <meta name="supported-color-schemes" content="dark" />
    <title>${escapeHtml(input.subject)}</title>
  </head>
  <body style="margin:0;padding:0;background-color:${palette.page};color:${palette.foreground};font-family:${fontStack};-webkit-font-smoothing:antialiased;">
    <div style="display:none;max-height:0;max-width:0;overflow:hidden;opacity:0;mso-hide:all;">${escapeHtml(input.preheader)}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${palette.page};">
      <tr>
        <td align="center" style="padding:32px 16px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background-color:${palette.panel};border:1px solid ${palette.border};border-radius:16px;">
            <tr>
              <td style="padding:0;font-size:0;line-height:0;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td width="72%" height="4" style="height:4px;background-color:${palette.cobalt};font-size:0;line-height:0;">&nbsp;</td>
                    <td width="28%" height="4" style="height:4px;background-color:${palette.ember};font-size:0;line-height:0;">&nbsp;</td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:28px 36px 0 36px;">
                <a href="${safeSiteUrl}" style="text-decoration:none;">
                  <img src="${logoUrl}" width="148" height="36" alt="Centryx" style="display:block;width:148px;height:36px;border:0;outline:none;text-decoration:none;" />
                </a>
              </td>
            </tr>
            <tr>
              <td style="padding:30px 36px 0 36px;">
                <p style="margin:0;font-size:11px;line-height:1.4;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:${palette.cobalt};">&#9632;&nbsp; ${escapeHtml(input.eyebrow)}</p>
                <h1 style="margin:14px 0 0 0;font-size:28px;line-height:1.2;font-weight:700;letter-spacing:-0.02em;color:${palette.foreground};">${escapeHtml(input.heading)}</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:18px 36px 0 36px;font-size:16px;line-height:1.65;color:${palette.body};">
                ${input.contentHtml}
              </td>
            </tr>
            <tr>
              <td style="padding:28px 36px 28px 36px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td style="border-top:1px solid ${palette.divider};padding-top:18px;font-size:13px;line-height:1.65;color:${palette.muted};">
                      ${input.footerHtml}
                      <br />
                      &copy; ${year} Centryx. All rights reserved.
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function buildLeadNotificationEmail(input: LeadEmailInput): EmailContent {
  const { lead } = input;
  const siteUrl = normalizeSiteUrl(input.siteUrl);
  const firstName = firstNameOf(lead.name);
  const serviceLabel = formatService(lead.service);
  const subject = normalizeSubject(`New project enquiry from ${lead.name} (${serviceLabel})`);
  const replyHref = `mailto:${lead.email}?subject=${encodeURIComponent("Re: your enquiry to Centryx")}`;
  const muted = palette.muted;
  const cobalt = palette.cobalt;

  const rows: DetailRow[] = [
    { label: "Name", valueHtml: escapeHtml(lead.name) },
    {
      label: "Email",
      valueHtml: `<a href="mailto:${escapeHtml(lead.email)}" style="color:${cobalt};text-decoration:none;">${escapeHtml(lead.email)}</a>`,
    },
    {
      label: "Company",
      valueHtml: lead.company
        ? escapeHtml(lead.company)
        : `<span style="color:${muted};">Not provided</span>`,
    },
    { label: "Service", valueHtml: escapeHtml(serviceLabel) },
    { label: "Message", valueHtml: renderMessageHtml(lead.message) },
  ];

  const contentHtml = [
    `<p style="margin:0;">A new enquiry just came in through the Centryx website.</p>`,
    renderDetailCard(rows),
    renderButton(`Reply to ${firstName}`, replyHref),
    `<p style="margin:16px 0 0 0;font-size:14px;line-height:1.65;color:${muted};">Replying directly to this email will go to ${escapeHtml(lead.email)}.</p>`,
  ].join("");

  const footerHtml = [
    `You are receiving this notification because a visitor submitted the contact form on your website.`,
    `<a href="${escapeHtml(siteUrl)}" style="color:${muted};text-decoration:underline;">${escapeHtml(siteUrl.replace(/^https?:\/\//, ""))}</a>`,
  ].join(" ");

  const html = renderLayout({
    subject,
    preheader: `New project enquiry from ${lead.name} — ${serviceLabel}`,
    eyebrow: "New enquiry",
    heading: "You have a new lead.",
    contentHtml,
    footerHtml,
    siteUrl,
  });

  const text = [
    "New project enquiry from the Centryx website",
    "",
    `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    `Company: ${lead.company || "Not provided"}`,
    `Service: ${serviceLabel}`,
    "",
    "Message:",
    lead.message,
    "",
    `Reply directly to this email or write to ${lead.email}.`,
  ].join("\n");

  return { subject, html, text };
}

export function buildClientThankYouEmail(input: ClientEmailInput): EmailContent {
  const { lead, contact } = input;
  const siteUrl = normalizeSiteUrl(input.siteUrl);
  const firstName = firstNameOf(lead.name);
  const serviceLabel = formatService(lead.service);
  const subject = normalizeSubject("Thank you for contacting Centryx");
  const muted = palette.muted;
  const cobalt = palette.cobalt;

  const rows: DetailRow[] = [{ label: "Service", valueHtml: escapeHtml(serviceLabel) }];

  if (lead.company) {
    rows.push({ label: "Company", valueHtml: escapeHtml(lead.company) });
  }

  rows.push({ label: "Message", valueHtml: renderMessageHtml(lead.message) });

  const contentHtml = [
    `<p style="margin:0 0 14px 0;">Hi ${escapeHtml(firstName)},</p>`,
    `<p style="margin:0 0 14px 0;">Thank you for getting in touch with Centryx. We&rsquo;ve received your enquiry and a member of our team will be in touch soon.</p>`,
    `<p style="margin:0;">Here&rsquo;s a copy of what you sent us:</p>`,
    renderDetailCard(rows),
    renderButton("Visit our website", siteUrl),
    `<p style="margin:22px 0 0 0;font-size:14px;line-height:1.65;color:${muted};">Need to add something? Reply to this email, call <a href="${escapeHtml(contact.phoneHref)}" style="color:${cobalt};text-decoration:none;">${escapeHtml(contact.phoneDisplay)}</a> or write to <a href="mailto:${escapeHtml(contact.email)}" style="color:${cobalt};text-decoration:none;">${escapeHtml(contact.email)}</a>.</p>`,
  ].join("");

  const officeLabels = contact.offices.map((office) => escapeHtml(office.label)).join(" &middot; ");

  const footerHtml = [
    `You are receiving this email because you contacted us through our website.`,
    `<br />Centryx &middot; ${officeLabels}`,
  ].join(" ");

  const html = renderLayout({
    subject,
    preheader: "We've received your enquiry and will be in touch soon.",
    eyebrow: "Message received",
    heading: "Thank you for reaching out.",
    contentHtml,
    footerHtml,
    siteUrl,
  });

  const text = [
    `Hi ${firstName},`,
    "",
    "Thank you for getting in touch with Centryx. We've received your enquiry and a member of our team will be in touch soon.",
    "",
    "Here's a copy of what you sent us:",
    "",
    `Service: ${serviceLabel}`,
    ...(lead.company ? [`Company: ${lead.company}`] : []),
    "Message:",
    lead.message,
    "",
    `If you'd like to add anything, reply to this email, call ${contact.phoneDisplay} or email ${contact.email}.`,
    "",
    "Centryx",
    siteUrl,
  ].join("\n");

  return { subject, html, text };
}
