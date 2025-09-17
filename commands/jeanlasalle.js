const Discord = require('discord.js')

module.exports = {
    run: message => {
        message.channel.send(new Discord.MessageEmbed()
            .setTitle('<a:755436259240837207:918939279814696980> Jean Lassalle<a:755436259391963236:918939279172993024>')
            .setColor('PURPLE')

            .addFields({ name: '\u200B', value: '\u200B' }, { name: '\u200B', value: '\u200B', inline: true }, { name: '<:891346248127381566:918246526755668048> | <:891346248127381566:918246526755668048> |<:891346248127381566:918246526755668048> | <:891346248127381566:918246526755668048> | <:891346248127381566:918246526755668048>', value: '\u200B', inline: true }, { name: '\u200B', value: '\u200B', inline: true },)
            .addFields({ name: '\u200B', value: '\u200B' }, { name: 'Nom, Prénom', value: 'Jean Lassalle', inline: true }, { name: 'Date de naissance', value: '3 mai 1955', inline: true }, { name: 'Lieu de naissance', value: 'Lourdios-Ichère (France)', inline: true },)
            .addField('\u200B', '\u200B')
            .addFields({ name: '\u200B', value: '\u200B' }, { name: 'Nationalité', value: 'Française', inline: true }, { name: 'Conjointe', value: 'Pascale Lassalle', inline: true }, { name: 'Profession', value: '	Technicien agricole, Conseiller général des Pyrénées-Atlantiques', inline: true },)
            .addField('\u200B', '\u200B')
            .addField('BIO', 'Jean Lassalle, né le 3 mai 1955 à Lourdios-Ichère (Basses-Pyrénées, aujourd\'hui Pyrénées-Atlantiques), est un homme politique français.Il est maire de Lourdios-Ichère de 1977 à 2017 et député depuis 2002. Remarqué pour ses interventions à l\'Assemblée nationale, il acquiert une notoriété nationale avec sa grève de la faim pour éviter le départ de la vallée d\'Aspe de l\’usine Toyal. Candidat à l\'élection présidentielle de 2017, il finit en septième position sur onze candidats.')
            .addField('Site web', 'https://www.nosdeputes.fr/jean-lassalle')
            .setImage('https://c.tenor.com/Ve-xXupJYkQAAAAC/jean-lassalle-tondeuse.gif')
            .setFooter('dev by ère té ix', 'http://mykomet.fr/img/e8nZC.gif')
            .setTimestamp())
    },
    name: 'j'
}