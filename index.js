const Discord = require('discord.js');

client = new Discord.Client({
        fetchAllMembers: true,
        partials: ['MESSAGE', 'REACTION']
    }),
    config = require('./config.json'),
    fs = require('fs')
var servercount = client.guilds.size;

client.login(config.token)
client.commands = new Discord.Collection()
console.log("Bot en ligne et connecter a l api discord")


fs.readdir('./commands', (err, files) => {
    if (err) throw err
    files.forEach(file => {
        if (!file.endsWith('.js')) return
        const command = require(`./commands/${file}`)
        client.commands.set(command.name, command)
    })
})

client.on("message", message => {
    if (message.author.bot) return;
    if (message.content.startsWith(config.prefix)) {
        switch (message.content) {
            case config.prefix + "ping":
                message.channel.send("Pong ! Calcul en cours...").then(msg => {
                    msg.edit(`**Latence** : ${msg.createdTimestamp - message.createdTimestamp}`)
                })
            default:
                return;
        }
    }
})

client.on('message', message => {

    if (message.type !== 'DEFAULT' || message.author.bot) return

    const args = message.content.trim().split(/ +/g)
    const commandName = args.shift().toLowerCase()
    if (!commandName.startsWith(config.prefix)) return
    const command = client.commands.get(commandName.slice(config.prefix.length))
    if (!command) return
    if (command.guildOnly && !message.guild) return message.channel.send('Cette commande ne peut être utilisée que dans un serveur.');
    command.run(message, args, client)

})


client.on('ready', () => {
    const statuses = [
        () => `${client.guilds.cache.size} serveurs`,
        () => `${client.guilds.cache.reduce((acc, guild) => acc + guild.memberCount, 0)} utilisateurs`
    ]
    let i = 0
    setInterval(() => {
        client.user.setActivity(statuses[i](), { type: 'PLAYING' })
        i = ++i % statuses.length
    }, 1e4)
})




/////////////////////////////////// LOGS /////////////////////////////////////

//messagedelete
//RoleUpdate
//RoleCreate
//RoleDelete
//inviteCreate
//inviteDelete 

client.on('messageDelete', message => {
        if (!message.partial) {
            const channel = client.channels.cache.get('870411888733876284');
            if (channel) {
                const embed = new Discord.MessageEmbed()
                    .setTitle('Message supprimé')
                    .setColor('RANDOM')
                    .addField('Auteur', `${message.author.tag} (${message.author.id})`)
                    .addField('Channel', `${message.channel.name} (${message.channel.id})`)
                    .setDescription(message.content)
                    .setTimestamp();
                channel.send(embed);
            }
        }
    })
    /* client.on('message', async message => {
                var permroleid = [
                    '432621309910843432', //direction
                ]
                var perm = permroleid.some(id => message.member.roles.cache.has(id))

                function chanlogs() {
                    const sltcv = new MessageEmbed()
                        .setTitle('🟥 Commandes logs 🟥')
                        .setDescription(`La personne ${message.author}(\`${message.author.id}\`) a utilisé une commande :\n\nCommande : \`${message.content.replace(`${prefix}`, '')}\`\n\nLien (si msg pas delete) : ${message.url}.`)
                .setThumbnail(message.author.displayAvatarURL({
                    dynamic: true,
                    size: 4096
                }))
                .setFooter(message.author.tag)
                .setTimestamp()
            client.channels.cache.get('870411888733876284').send(sltcv) //870411888733876284
        }}) */