const formatDuration = (seconds) => {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return `${hrs}h ${mins}m ${secs}s`;
};

const updateDashboard = async () => {
  const response = await fetch('/api/status');
  const data = await response.json();

  const status = document.getElementById('onlineStatus');
  status.textContent = data.online ? 'Online' : 'Offline';
  status.className = data.online ? 'online' : 'offline';

  document.getElementById('uptime').textContent = formatDuration(data.uptimeSeconds);
  document.getElementById('messagesSeen').textContent = data.messagesSeen;
  document.getElementById('commandsRan').textContent = data.commandsRan;
  document.getElementById('lastCommand').textContent = data.lastCommand;
  document.getElementById('guilds').textContent = data.connectedGuilds;

  const guildName = document.getElementById('guildName');
  if (data.preferredGuild) {
    guildName.textContent = `${data.preferredGuild.name} (${data.preferredGuild.memberCount} members)`;
  } else {
    guildName.textContent = 'No guild selected (set DISCORD_GUILD_ID to show one).';
  }
};

updateDashboard();
setInterval(updateDashboard, 5000);
