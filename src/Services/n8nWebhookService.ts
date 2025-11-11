import axios from 'axios';

export interface N8nWebhookPayload {
  message: string;
  email_to: string;
  subject: string;
  cuerpo: string;
  whatsapp_to: string;
  discord_message: string;
  analisis?: string;
}

export const sendAnalysisToN8n = async (payload: N8nWebhookPayload) => {
  try {
    const response = await axios.post(
      'https://marcelocamacho.app.n8n.cloud/webhook/multi/send',
      payload
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};
