require('dotenv').config();

const path = require('path');
const express = require('express');
const {
  Client,
  GatewayIntentBits,
  Events,
  ActivityType,
  Collection,
} = require('discord.js');

const PORT = Number(process.env.PORT || 3000);
const DISCORD_TOKEN = process.env.DISCORD_TOKEN;
const CLIENT_ID = process.env.DISCORD_CLIENT_ID;
const GUILD_ID = process.env.DISCORD_GUILD_ID;

if (!DISCORD_TOKEN) {
  throw new Error('Missing DISCORD_TOKEN in environment variables.');
}

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.commands = new Collection();
const botStats = {
  startTime: new Date(),
  messagesSeen: 0,
  commandsRan: 0,
  lastCommand: 'none',
};

const commandHandlers = {
  ping: async (message) => {
    botStats.commandsRan += 1;
    botStats.lastCommand = 'ping';
    await message.reply('Pong! 🏓');
  },
  help: async (message) => {
    botStats.commandsRan += 1;
    botStats.lastCommand = 'help';
    await message.reply([
      'Available commands:',
      '`!ping` - check bot latency',
      '`!help` - show this message',
      '`!stats` - show runtime stats',
    ].join('\n'));
  },
  stats: async (message) => {
    botStats.commandsRan += 1;
    botStats.lastCommand = 'stats';
    const uptimeSeconds = Math.floor((Date.now() - botStats.startTime.getTime()) / 1000);
    await message.reply([
      `Uptime: ${uptimeSeconds}s`,
      `Messages seen: ${botStats.messagesSeen}`,
      `Commands run: ${botStats.commandsRan}`,
      `Last command: ${botStats.lastCommand}`,
    ].join('\n'));
  },
};

client.on(Events.ClientReady, (readyClient) => {
  console.log(`✅ Discord bot logged in as ${readyClient.user.tag}`);
  readyClient.user.setActivity('Dashboard online', { type: ActivityType.Watching });
});

client.on(Events.MessageCreate, async (message) => {
  if (message.author.bot) {
    return;
  }

  botStats.messagesSeen += 1;

  if (!message.content.startsWith('!')) {
    return;
  }

  const [rawCommand] = message.content.slice(1).trim().split(/\s+/);
  const command = rawCommand.toLowerCase();

  const handler = commandHandlers[command];
  if (!handler) {
    return;
  }

  try {
    await handler(message);
  } catch (error) {
    console.error(`Command error (${command}):`, error);
    await message.reply('Something went wrong while running that command.');
  }
});

const app = express();
app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/api/status', (req, res) => {
  const guild = GUILD_ID ? client.guilds.cache.get(GUILD_ID) : null;

  res.json({
    online: client.isReady(),
    startedAt: botStats.startTime.toISOString(),
    uptimeSeconds: Math.floor((Date.now() - botStats.startTime.getTime()) / 1000),
    messagesSeen: botStats.messagesSeen,
    commandsRan: botStats.commandsRan,
    lastCommand: botStats.lastCommand,
    connectedGuilds: client.guilds.cache.size,
    preferredGuild: guild
      ? {
          id: guild.id,
          name: guild.name,
          memberCount: guild.memberCount,
        }
      : null,
    clientId: CLIENT_ID || null,
  });
});

app.listen(PORT, () => {
  console.log(`🌐 Dashboard running on http://localhost:${PORT}`);
});

client.login(DISCORD_TOKEN).catch((error) => {
  console.error('Failed to log in to Discord:', error);
  process.exit(1);
});
