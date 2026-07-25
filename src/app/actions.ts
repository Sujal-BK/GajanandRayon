"use server";

interface InquiryData {
  name: string;
  company?: string;
  email?: string;
  phone: string;
  product: string;
  message: string;
}

export async function sendSlackNotification(data: InquiryData) {
  const webhookUrl = process.env.SLACK_WEBHOOK_URL;

  if (!webhookUrl) {
    console.error("Missing SLACK_WEBHOOK_URL environment variable.");
    return { 
      success: false, 
      error: "Slack Webhook URL is not configured on the server. Please check your .env.local file." 
    };
  }

  // Construct a formatted Slack message using Block Kit for professional display
  const payload = {
    blocks: [
      {
        type: "header",
        text: {
          type: "plain_text",
          text: "🧵 New Gajanand Rayon Website Inquiry",
          emoji: true
        }
      },
      {
        type: "section",
        fields: [
          {
            type: "mrkdwn",
            text: `*Name:*\n${data.name}`
          },
          {
            type: "mrkdwn",
            text: `*Company:*\n${data.company || "Not Provided"}`
          },
          {
            type: "mrkdwn",
            text: `*Phone Number:*\n${data.phone}`
          },
          {
            type: "mrkdwn",
            text: `*Email Address:*\n${data.email || "Not Provided"}`
          },
          {
            type: "mrkdwn",
            text: `*Product Interest:*\n${data.product.toUpperCase()}`
          }
        ]
      },
      {
        type: "section",
        text: {
          type: "mrkdwn",
          text: `*Message / Specifications:*\n\`\`\`${data.message}\`\`\``
        }
      },
      {
        type: "divider"
      }
    ]
  };

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Slack API returned status ${response.status}: ${text}`);
    }

    return { success: true };
  } catch (error: any) {
    console.error("Error sending Slack notification:", error);
    return { 
      success: false, 
      error: error.message || "Failed to send Slack notification." 
    };
  }
}
