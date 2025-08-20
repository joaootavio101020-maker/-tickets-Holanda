import 'dotenv/config';

export const config = {
  token: process.env.DISCORD_TOKEN,
  clientId: process.env.CLIENT_ID,
  guildId: process.env.GUILD_ID || null,
  staffRoleId: process.env.STAFF_ROLE_ID,
  ticketCategoryId: process.env.TICKET_CATEGORY_ID || null,
  logChannelId: process.env.LOG_CHANNEL_ID || null,
  buttons: {
    open: 'ticket_open',
    close: 'ticket_close',
    transcript: 'ticket_transcript',
    lock: 'ticket_lock',
    unlock: 'ticket_unlock'
  },
  cooldownMs: 20000
};