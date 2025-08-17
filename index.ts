import cron from 'node-cron';
import 'dotenv/config'
import axios from 'axios';

// Function to get public IP
async function getPublicIp(): Promise<string> {
    try {
        const response = await axios.get('https://api.ipify.org?format=json');
        return response.data.ip;
    } catch (error) {
        console.error('Error fetching public IP:', error.message);
        return 'Unable to determine public IP';
    }
}

// Function to send message to Discord
async function sendDiscordMessage(message) {

    if (!process.env.WEBHOOK_URL) {
        console.error('Discord webhook URL is not defined');
        return;
    }

    try {
        await axios.post(process.env.WEBHOOK_URL, {
            content: message
        });
        console.log('Message sent to Discord successfully');
    } catch (error) {
        console.error('Error sending message to Discord:', error.message);
    }
}

// Schedule the job to run daily at midnight
cron.schedule('0 0 * * *', async () => {
    console.log('Running scheduled task...');

    const ip = await getPublicIp();
    const message = `Server Public IP: ${ip}\nTimestamp: ${new Date().toISOString()}`;

    await sendDiscordMessage(message);
});

if (!process.env.WEBHOOK_URL) {
    console.error('Discord webhook URL is not defined');
    process.exit(1);
}

sendDiscordMessage('Cron job scheduled to run daily at 12 AM UTC');
console.log('Cron job scheduled to run daily at 12 AM UTC');