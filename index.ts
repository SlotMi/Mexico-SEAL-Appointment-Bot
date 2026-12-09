import 'dotenv/config';
import { config, getDestinationRoute } from './config';

/**
 * SEAL Mexico Unified AutoBot
 * Supported Destinations: Ireland, United Kingdom
 */

async function main(): Promise<void> {
  const targetDest = process.env.TARGET_DESTINATION || config.defaultDestination;
  const route = getDestinationRoute(targetDest);
  const portalUrl = process.env.PORTAL_URL || route.loginUrl;
  const availableDestinations = Object.values(config.routes)
    .map((r) => r.destination)
    .join(', ');

  console.log(`====================================================`);
  console.log(`🚀 Starting Bot: ${config.botName} (${route.destination})`);
  console.log(`🌍 Available Destinations: ${availableDestinations}`);
  console.log(`🌐 Target Portal: ${portalUrl}`);
  console.log(`📍 Supported Centers (${route.centers.length}): ${route.centers.join(', ')}`);
  console.log(`📋 Target Categories (${route.visaCategories.length}): ${route.visaCategories.slice(0, 3).join(', ')}...`);
  console.log(`💬 Support Telegram: @${config.alerts.telegram.supportUser}`);
  console.log(`📱 Support WhatsApp: ${config.alerts.whatsapp.supportNumber}`);
  console.log(`====================================================`);

  // Automation Lifecycle:
  // 1. Initialize Playwright browser context with session persistence
  // 2. Perform authentication at loginUrl (supporting MFA / OTP input)
  // 3. Navigate to appointment booking schedule for selected destination
  // 4. Poll for available appointment slots within interval range
  // 5. Send real-time notifications via Telegram and WhatsApp on slot availability
  // 6. Lock and confirm booking upon human approval
}

main().catch((err: Error) => {
  console.error(`[FATAL ERROR] Bot failed to start:`, err.message);
  process.exit(1);
});
