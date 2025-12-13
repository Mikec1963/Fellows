// Email helper - calls our serverless function
// Never exposes the SendGrid API key to the frontend

const EMAIL_FUNCTION_URL = '/.netlify/functions/send-email';

export const sendEmail = async ({ to, subject, text, html }) => {
  try {
    const response = await fetch(EMAIL_FUNCTION_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ to, subject, text, html })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to send email');
    }

    return await response.json();

  } catch (error) {
    console.error('Email error:', error);
    throw error;
  }
};

// =============================================
// EMAIL TEMPLATES
// =============================================

const emailHeader = `
<div style="background: #1a3a4a; padding: 24px; text-align: center;">
  <h1 style="color: #d4a84b; margin: 0; font-family: Arial, sans-serif;">AV Fellows Program</h1>
</div>
`;

const emailFooter = `
<div style="background: #f1f5f9; padding: 16px; text-align: center; font-size: 12px; color: #64748b; font-family: Arial, sans-serif;">
  <p style="margin: 0;">Alumni Ventures | fellows@av.vc</p>
  <p style="margin: 8px 0 0 0;">You're receiving this because you're part of the AV Fellows Program.</p>
</div>
`;

const wrapInTemplate = (content) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; background: #f1f5f9; font-family: Arial, sans-serif;">
  <div style="max-width: 600px; margin: 0 auto; background: white;">
    ${emailHeader}
    <div style="padding: 24px;">
      ${content}
    </div>
    ${emailFooter}
  </div>
</body>
</html>
`;

// =============================================
// NOTIFICATION FUNCTIONS
// =============================================

export const notifyProjectAssigned = async (fellow, project) => {
  const html = wrapInTemplate(`
    <h2 style="color: #1a3a4a; margin: 0 0 16px 0;">New Project Assignment</h2>
    <p style="color: #334155;">Hi ${fellow.name},</p>
    <p style="color: #334155;">You've been assigned a new project:</p>
    <div style="background: #f8fafc; border-left: 4px solid #d4a84b; padding: 16px; margin: 16px 0;">
      <h3 style="margin: 0 0 8px 0; color: #1a3a4a;">${project.title}</h3>
      <p style="margin: 0 0 8px 0; color: #64748b;">${project.project_type} • ${project.effort_level}</p>
      <p style="margin: 0; color: #334155;">${project.description?.substring(0, 200)}...</p>
    </div>
    <p style="color: #334155;"><strong>Due Date:</strong> ${project.due_date}</p>
    <p style="color: #334155;"><strong>Estimated Hours:</strong> ${project.estimated_hours}</p>
    <a href="https://your-site.netlify.app" style="display: inline-block; background: #d4a84b; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin-top: 16px;">View Project</a>
  `);

  return sendEmail({
    to: fellow.email,
    subject: `New Assignment: ${project.title}`,
    html
  });
};

export const notifyProjectSubmitted = async (submitter, project) => {
  const html = wrapInTemplate(`
    <h2 style="color: #1a3a4a; margin: 0 0 16px 0;">Project Submitted</h2>
    <p style="color: #334155;">Hi ${submitter.name},</p>
    <p style="color: #334155;">Your project request has been submitted successfully:</p>
    <div style="background: #f8fafc; border-left: 4px solid #10b981; padding: 16px; margin: 16px 0;">
      <h3 style="margin: 0 0 8px 0; color: #1a3a4a;">${project.title}</h3>
      <p style="margin: 0; color: #64748b;">${project.project_type} • ${project.effort_level}</p>
    </div>
    <p style="color: #334155;">The Captains will review and assign a Fellow soon. You'll be notified when work begins.</p>
    <a href="https://your-site.netlify.app" style="display: inline-block; background: #1a3a4a; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin-top: 16px;">View Status</a>
  `);

  return sendEmail({
    to: submitter.email,
    subject: `Project Submitted: ${project.title}`,
    html
  });
};

export const notifyFeedbackReceived = async (fellow, project, feedback) => {
  const avgScore = ((feedback.quality_score + feedback.timeliness_score + feedback.communication_score) / 3).toFixed(1);
  
  const html = wrapInTemplate(`
    <h2 style="color: #1a3a4a; margin: 0 0 16px 0;">Feedback Received</h2>
    <p style="color: #334155;">Hi ${fellow.name},</p>
    <p style="color: #334155;">You've received feedback for your work on <strong>${project.title}</strong>:</p>
    <div style="background: #f0fdf4; border: 1px solid #bbf7d0; padding: 16px; margin: 16px 0; border-radius: 8px;">
      <div style="display: flex; justify-content: space-between; margin-bottom: 12px;">
        <span style="color: #334155;">Quality</span>
        <strong style="color: #1a3a4a;">${feedback.quality_score}/5</strong>
      </div>
      <div style="display: flex; justify-content: space-between; margin-bottom: 12px;">
        <span style="color: #334155;">Timeliness</span>
        <strong style="color: #1a3a4a;">${feedback.timeliness_score}/5</strong>
      </div>
      <div style="display: flex; justify-content: space-between;">
        <span style="color: #334155;">Communication</span>
        <strong style="color: #1a3a4a;">${feedback.communication_score}/5</strong>
      </div>
    </div>
    ${feedback.comments ? `<p style="color: #334155; font-style: italic;">"${feedback.comments}"</p>` : ''}
    <a href="https://your-site.netlify.app" style="display: inline-block; background: #d4a84b; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin-top: 16px;">View Full Feedback</a>
  `);

  return sendEmail({
    to: fellow.email,
    subject: `Feedback: ${project.title} (${avgScore}/5)`,
    html
  });
};

export const sendBulkAnnouncement = async (recipients, subject, message) => {
  const html = wrapInTemplate(`
    <h2 style="color: #1a3a4a; margin: 0 0 16px 0;">${subject}</h2>
    <div style="color: #334155; line-height: 1.6;">
      ${message.replace(/\n/g, '<br>')}
    </div>
  `);

  // Send to all recipients
  const emails = recipients.map(r => r.email);
  
  return sendEmail({
    to: emails,
    subject: `[AV Fellows] ${subject}`,
    html
  });
};
