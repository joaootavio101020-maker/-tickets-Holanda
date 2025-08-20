import { Client, GatewayIntentBits, Partials, Events } from 'discord.js';
import chalk from 'chalk';
import { config } from './config.js';
import { runSetup } from './commands/setup.js';
import { runClose } from './commands/close.js';
import { runAdd } from './commands/add.js';
import { runRemove } from './commands/remove.js';
import { runReopen } from './commands/reopen.js';
import { handleOpen, handleClose, handleLock } from './handlers/ticketManager.js';

if (!config.token) throw new Error('DISCORD_TOKEN não definido');

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent, GatewayIntentBits.GuildMembers],
  partials: [Partials.Channel, Partials.Message]
});

client.once(Events.ClientReady, (c) => {
  console.log(chalk.green(`✓ Logado como ${c.user.tag}`));
});

client.on(Events.InteractionCreate, async (interaction) => {
  try {
    if (interaction.isChatInputCommand()) {
      const { commandName } = interaction;
      if (commandName === 'setup') return runSetup(interaction);
      if (commandName === 'close') return runClose(interaction);
      if (commandName === 'add') return runAdd(interaction);
      if (commandName === 'remove') return runRemove(interaction);
      if (commandName === 'reopen') return runReopen(interaction);
    }
    if (interaction.isButton()) {
      if (interaction.customId === config.buttons.open) return handleOpen(interaction);
      if (interaction.customId === config.buttons.close) return handleClose(interaction, interaction.channel);
      if ([config.buttons.lock, config.buttons.unlock].includes(interaction.customId)) return handleLock(interaction);
    }
  } catch (e) {
    console.error(e);
  }
});

client.login(config.token);