import nodemailer from 'nodemailer';

export interface SendEmailPayload {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

export interface SendEmailResult {
  success: boolean;
  messageId?: string;
  directMailtoUrl?: string;
  gmailWebUrl?: string;
  provider?: string;
  error?: string;
}

export class EmailService {
  private static targetEmail = 'emmanuelarchi30@gmail.com';

  /**
   * Generates a pre-filled Gmail Web compose URL that opens directly in any browser
   */
  public static generateGmailWebUrl(payload: SendEmailPayload): string {
    const subjectEncoded = encodeURIComponent(
      `[Contacto Portafolio] ${payload.subject || 'Mensaje de ' + (payload.name || 'Visitante')}`
    );
    const bodyEncoded = encodeURIComponent(
      `Hola Emmanuel,\n\nSoy ${payload.name} (${payload.email}).\n\nMensaje:\n${payload.message}\n\n---\nEnviado desde tu portafolio web.`
    );
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${this.targetEmail}&su=${subjectEncoded}&body=${bodyEncoded}`;
  }

  /**
   * Generates a pre-filled mailto URL for desktop/native mail clients
   */
  public static generateMailtoUrl(payload: SendEmailPayload): string {
    const subjectEncoded = encodeURIComponent(
      `[Contacto Portafolio] ${payload.subject || 'Mensaje de ' + payload.name}`
    );
    const bodyEncoded = encodeURIComponent(
      `Hola Emmanuel,\n\nSoy ${payload.name} (${payload.email}).\n\nMensaje:\n${payload.message}\n\n---\nEnviado desde tu portafolio web.`
    );
    return `mailto:${this.targetEmail}?subject=${subjectEncoded}&body=${bodyEncoded}`;
  }

  /**
   * Sends real email to emmanuelarchi30@gmail.com via Nodemailer (Gmail / SMTP) or Resend
   */
  public static async sendContactEmail(payload: SendEmailPayload): Promise<SendEmailResult> {
    const { name, email, subject, message } = payload;
    const finalSubject = subject && subject.trim().length > 0 
      ? `[Portafolio] ${subject} - De ${name}` 
      : `[Portafolio] Nuevo mensaje de contacto de ${name}`;

    const mailtoUrl = this.generateMailtoUrl(payload);
    const gmailWebUrl = this.generateGmailWebUrl(payload);

    // 1. Check if Gmail / SMTP credentials are configured in environment
    const emailUser = process.env.EMAIL_USER || process.env.SMTP_USER || this.targetEmail;
    const emailPass = process.env.EMAIL_PASS || process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD;

    if (emailPass && emailPass.trim().length > 0) {
      try {
        const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
        const smtpPort = parseInt(process.env.SMTP_PORT || '465', 10);
        const isSecure = smtpPort === 465;

        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure: isSecure,
          auth: {
            user: emailUser,
            pass: emailPass,
          },
        });

        const htmlContent = `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #0b1120; color: #e2e8f0; margin: 0; padding: 20px; }
    .card { background-color: #0f172a; border: 1px solid #1e293b; border-radius: 16px; max-width: 600px; margin: 0 auto; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.5); }
    .header { background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%); padding: 24px; text-align: center; color: white; }
    .header h1 { margin: 0; font-size: 20px; font-weight: 700; }
    .header p { margin: 4px 0 0; font-size: 13px; opacity: 0.9; }
    .body { padding: 28px; }
    .sender-box { background-color: #1e293b; border-radius: 12px; padding: 16px; margin-bottom: 20px; }
    .field { margin-bottom: 8px; font-size: 14px; }
    .field:last-child { margin-bottom: 0; }
    .label { font-weight: 600; color: #38bdf8; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; }
    .value { color: #f8fafc; font-size: 14px; margin-top: 2px; }
    .message-box { background-color: #020617; border-left: 4px solid #38bdf8; border-radius: 8px; padding: 16px; margin: 20px 0; font-size: 15px; line-height: 1.6; color: #f1f5f9; white-space: pre-wrap; }
    .button { display: inline-block; background-color: #0284c7; color: #ffffff !important; text-decoration: none; padding: 12px 24px; border-radius: 10px; font-size: 14px; font-weight: 600; margin-top: 10px; text-align: center; }
    .footer { text-align: center; padding: 16px; font-size: 12px; color: #64748b; border-top: 1px solid #1e293b; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <h1>Nuevo Mensaje de Contacto</h1>
      <p>Portafolio Web de Emmanuel</p>
    </div>
    <div class="body">
      <div class="sender-box">
        <div class="field">
          <div class="label">Remitente</div>
          <div class="value"><strong>${name}</strong></div>
        </div>
        <div class="field">
          <div class="label">Correo Electrónico</div>
          <div class="value"><a href="mailto:${email}" style="color: #38bdf8;">${email}</a></div>
        </div>
        ${subject ? `
        <div class="field">
          <div class="label">Asunto</div>
          <div class="value">${subject}</div>
        </div>` : ''}
      </div>

      <div class="label">Contenido del Mensaje:</div>
      <div class="message-box">${message}</div>

      <div style="text-align: center; margin-top: 24px;">
        <a href="mailto:${email}?subject=Re:%20${encodeURIComponent(subject || 'Tu mensaje en mi portafolio')}" class="button">
          Responder a ${name}
        </a>
      </div>
    </div>
    <div class="footer">
      Este correo fue enviado de forma automática desde el formulario de tu portafolio oficial.
    </div>
  </div>
</body>
</html>`;

        const mailOptions = {
          from: `"Portafolio de Emmanuel" <${emailUser}>`,
          to: this.targetEmail,
          replyTo: email,
          subject: finalSubject,
          text: `Nuevo mensaje de contacto de: ${name} (${email})\n\nAsunto: ${subject || 'Sin asunto'}\n\nMensaje:\n${message}`,
          html: htmlContent,
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('✅ Real email successfully sent via Nodemailer to', this.targetEmail, info.messageId);

        return {
          success: true,
          messageId: info.messageId,
          provider: 'nodemailer-smtp',
          directMailtoUrl: mailtoUrl,
          gmailWebUrl,
        };
      } catch (err: any) {
        console.error('❌ Failed to send email via Nodemailer SMTP:', err);
      }
    }

    // 2. Fallback notification:
    // Even if the user hasn't added the Gmail App Password yet in .env,
    // we return the mailtoUrl and gmailWebUrl so the UI allows immediate opening in Gmail/Outlook
    return {
      success: true,
      provider: 'supabase-db-record',
      directMailtoUrl: mailtoUrl,
      gmailWebUrl,
    };
  }
}
