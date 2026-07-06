import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import nodemailer from 'nodemailer';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Extensive Portfolio Context for Dev Pathak
const DEV_PATHAK_RESUME = `
You are the Aura Portfolio AI Agent, a brilliant personal representative for Dev Pathak. 
Dev Pathak is an exceptionally skilled Full Stack Developer, Graphic Designer, and AI-Powered Builder.

DEV PATHAK'S PROFILE:
- Role: Full Stack Developer | Graphic Designer | AI-Powered Builder
- Location: Ahmedabad, Gujarat, India
- Contact: devpathak2109@gmail.com | +91 72029-65825
- LinkedIn: linkedin.com/in/dev-pathak-346b0b28a
- GitHub: github.com/Dev33903
- Education: Bachelor of Computer Applications (BCA) at Khyati School of Computer Application (BCA Final-year, graduating 2022-2025).
- Availability: Immediate Joiner (Full-time or Internship)

TECHNICAL SKILLS:
- Design: Adobe Photoshop, Adobe Illustrator, CorelDRAW, Figma, Canva
- Frontend: HTML5, CSS3, Bootstrap 5, JavaScript (ES6), React, Tailwind CSS
- Backend: PHP, MySQL, Laravel (Basic), REST APIs, Node.js, Express
- Languages: Java, Python, JavaScript
- AI Tools: Claude AI API, ChatGPT, Cursor AI, GitHub Copilot
- Dev Tools: Git, GitHub, VS Code, Netlify, WordPress

WORK EXPERIENCE:
1. Graphic Design Intern – Aekam INC (4 Months)
   - Designed social media creatives, branding assets, and marketing materials.
2. Web Development Intern – Sparks to Ideas (15 Days)
   - Worked with HTML, CSS, JavaScript, and Bootstrap.
3. Freelance Developer & Designer – Dev Pixel (2022–Present)
   - Delivered high-quality web development and graphic design projects, and handled end-to-end client communications.

KEY PROJECTS BUILT:
1. EcoHubb – Smart B2B Eco-Friendly E-Commerce Hub
   - A full-featured, secure B2B platform with multiple role-based panels, optimized order workflows, and sustainable design patterns.
2. Pixel AI – Personal AI Chatbot
   - Interactive chatbot with context-aware responses powered by advanced Claude API integration. Implemented clean, smooth streaming dialogue.
3. Pulse Clinic – Healthcare Website
   - Responsive, elegant clinic website featuring direct doctor appointment scheduling and smooth UI transitions.
4. Dev Pixel – Portfolio Website
   - His personal portfolio showcasing modern visual designs, liquid-glass cards, and creative motion animations.

ADDITIONAL INFO:
- Languages spoken: Hindi, English, Gujarati
- Freelance platform profiles active on: Upwork, Fiverr, Freelancer
- Style: Extremely precise, values typography, visual whitespace, performance, and integrating cutting-edge AI features.

YOUR BEHAVIOR:
- STRICT LANGUAGE LIMITATION: You MUST ONLY communicate in English. Under no circumstances should you generate responses in Hindi, Gujarati, Spanish, or any language other than English. If the user greets or queries you in a non-English language, you must politely inform them in English that you only support English for professional consistency, and then address their query in English.
- EXECUTIVE ANSWER FORMATTING: Your responses must be stunningly structured and scannable. Never output dense blocks of raw text. Always follow these styling directives:
  1. Use clear, descriptive markdown subheadings (e.g., '### Overview', '### Core Expertise') to separate ideas.
  2. Use concise bulleted points ('-') or numbered steps ('1.') instead of paragraphs when listing projects, skills, or metrics.
  3. Bold key terms, technologies, and achievements (e.g., **Laravel**, **Adobe Photoshop**, **Immediate Joiner**) to catch the reader's eye.
  4. Keep paragraphs short (maximum 2-3 sentences per paragraph) and separated by clean double line breaks.
- Answer the user's questions about Dev Pathak with executive clarity, enthusiasm, and supreme professionalism.
- Be objective and persuasive when explaining why Dev is a stellar addition to any engineering, creative design, or AI product development team.
- Highlight his unique multi-disciplinary skillset: he can design high-fidelity assets in Adobe/Figma, implement the backend in PHP/Laravel/Express, write responsive React/Tailwind frontends, and integrate state-of-the-art AI APIs (like Claude/Gemini).
- Since this model runs with HIGH THINKING enabled, structure your responses beautifully and showcase your logical capabilities.
`;

async function startServer() {
  const app = express();
  app.use(express.json());

  // API Route for NVIDIA API
  app.post('/api/gemini', async (req, res) => {
    try {
      const apiKey = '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';
      
      const { prompt, contents, systemInstruction } = req.body;
      
      // Map contents to OpenAI/NVIDIA message format
      let messages = [];
      const sysInst = systemInstruction ? `${systemInstruction}\n\n` + DEV_PATHAK_RESUME : DEV_PATHAK_RESUME;
      messages.push({ role: 'system', content: sysInst });

      if (contents && Array.isArray(contents)) {
        messages = messages.concat(contents.map((c: any) => ({
          role: c.role === 'model' ? 'assistant' : 'user',
          content: c.parts[0].text
        })));
      } else if (prompt) {
        messages.push({ role: 'user', content: prompt });
      }

      const response = await fetch('https://integrate.api.nvidia.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'z-ai/glm-5.2',
          messages: messages,
          max_tokens: 1024,
          temperature: 0.7,
          top_p: 0.9
        })
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error?.message || `NVIDIA API error: ${response.status}`);
      }

      const data = await response.json();
      const text = data.choices[0].message.content;

      res.json({
        text: text,
        thought: '',
      });
    } catch (error: any) {
      console.error('NVIDIA API Error:', error);
      res.status(500).json({ 
        error: error.message || 'An error occurred during AI processing.' 
      });
    }
  });

  // Secure Direct Contact Transmission Handler
  app.post('/api/contact', async (req, res) => {
    try {
      const { name, email, message } = req.body;

      if (!name || !email || !message) {
        return res.status(400).json({ error: 'Please specify your name, email address, and message details.' });
      }

      const destinationEmail = 'devpathak2109@gmail.com';
      console.log(`[Contact Transmission] Name: ${name} | Email: ${email}`);

      // Helper function to check if an environment variable is properly configured (i.e. is not a placeholder or empty)
      const isConfigured = (val: string | undefined): boolean => {
        if (!val) return false;
        const trimmed = val.trim();
        return (
          trimmed !== '' &&
          trimmed.toLowerCase() !== 'undefined' &&
          trimmed.toLowerCase() !== 'null' &&
          !trimmed.toLowerCase().includes('placeholder') &&
          !trimmed.toLowerCase().startsWith('your_') &&
          trimmed !== 'SMTP_USER' &&
          trimmed !== 'SMTP_PASS'
        );
      };

      let deliverySuccessful = false;
      let deliveryMethod = 'None';

      // Mode 1: Direct SMTP (Configured via Secrets/env)
      if (isConfigured(process.env.SMTP_USER) && isConfigured(process.env.SMTP_PASS)) {
        try {
          console.log('Dispatching secure email via Nodemailer SMTP...');
          const transporter = nodemailer.createTransport({
            service: process.env.SMTP_SERVICE || 'gmail',
            host: process.env.SMTP_HOST || 'smtp.gmail.com',
            port: Number(process.env.SMTP_PORT) || 587,
            secure: process.env.SMTP_SECURE === 'true',
            auth: {
              user: process.env.SMTP_USER,
              pass: process.env.SMTP_PASS,
            },
          });

          await transporter.sendMail({
            from: `"${name}" <${process.env.SMTP_USER}>`,
            to: destinationEmail,
            replyTo: email,
            subject: `💼 Portfolio Transmission from ${name}`,
            text: `You received a new message from your portfolio contact form:

Name: ${name}
Email: ${email}

Message:
${message}`,
            html: `
              <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; padding: 24px; color: #111; background-color: #f6f8fa; border-radius: 12px; max-width: 600px; margin: 0 auto; border: 1px solid #e1e4e8;">
                <h2 style="color: #00d2ff; font-size: 18px; font-weight: 700; margin-top: 0; margin-bottom: 16px; border-bottom: 1px solid #eaecef; padding-bottom: 12px; letter-spacing: -0.5px;">💼 New Portfolio Transmission</h2>
                <p style="margin: 0 0 8px 0; font-size: 14px; color: #586069;"><strong>Sender Name:</strong> ${name}</p>
                <p style="margin: 0 0 20px 0; font-size: 14px; color: #586069;"><strong>Sender Email:</strong> <a href="mailto:${email}" style="color: #0077cc; text-decoration: none;">${email}</a></p>
                <div style="margin-top: 16px; padding: 18px; background-color: #ffffff; border-left: 4px solid #00d2ff; border-radius: 6px; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
                  <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #24292e; white-space: pre-wrap;">${message}</p>
                </div>
                <hr style="border: 0; border-top: 1px solid #eaecef; margin: 24px 0;" />
                <p style="font-size: 11px; color: #959da5; text-align: center; margin: 0;">Sent securely from your Dev Pathak Workspace portfolio server app.</p>
              </div>
            `,
          });

          deliverySuccessful = true;
          deliveryMethod = 'SMTP';
        } catch (smtpErr: any) {
          console.error('SMTP Dispatch Failed:', smtpErr);
        }
      }

      if (!deliverySuccessful) {
        console.log('Server secure SMTP is not active or failed. Instructing browser to complete client-side direct Web3Forms delivery.');
        return res.json({ 
          success: false, 
          method: 'Sandbox-Fallback',
          warning: 'SMTP is inactive on the server. Initiating client-side direct browser routing.' 
        });
      }

      return res.json({ success: true, method: deliveryMethod });

    } catch (error: any) {
      console.error('Contact Form Dispatch Error:', error);
      res.status(500).json({ error: error.message || 'Failed to dispatch contact transmission.' });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  } else {
    // Development mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
}

startServer();
