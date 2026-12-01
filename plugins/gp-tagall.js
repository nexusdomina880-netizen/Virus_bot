// Plugin per menzionare tutti i partecipanti del gruppo - Virus Bot
export const command = ['tagall', 'tutti', 'everyone'];

export async function run(sock, m, args) {
    const remoteJid = m.key.remoteJid;

    // Controlla se il messaggio arriva da un gruppo
    if (!remoteJid.endsWith('@g.us')) {
        await sock.sendMessage(remoteJid, { text: '⚠️ Questo comando può essere usato solo all\'interno dei gruppi!' }, { quoted: m });
        return;
    }

    try {
        // Recupera i metadata del gruppo per ottenere la lista dei partecipanti
        const groupMetadata = await sock.groupMetadata(remoteJid);
        const participants = groupMetadata.participants;

        let messaggio = `📢 *ATTENZIONE A TUTTI!* 📢\n`;
        if (args.length > 0) {
            messaggio += `💬 *Messaggio:* ${args.join(' ')}\n\n`;
        } else {
            messaggio += `_Chiamata generale da Virus Bot_\n\n`;
        }

        let mentions = [];

        for (let mem of participants) {
            messaggio += `╠ @${mem.id.split('@')[0]}\n`;
            mentions.push(mem.id);
        }

        messaggio += `╚═══════════════════╝`;

        await sock.sendMessage(remoteJid, { text: messaggio, mentions: mentions }, { quoted: m });

    } catch (error) {
        console.error(error);
        await sock.sendMessage(remoteJid, { text: '❌ Errore durante l\'esecuzione del comando tagall.' }, { quoted: m });
    }
}
