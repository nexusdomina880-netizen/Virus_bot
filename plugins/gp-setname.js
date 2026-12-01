// Plugin per cambiare il nome del gruppo - Virus Bot Moderazione
export const command = ['setname', 'nomegruppo', 'setsubject'];

export async function run(sock, m, args) {
    const remoteJid = m.key.remoteJid;

    // Controlla se il messaggio arriva da un gruppo
    if (!remoteJid.endsWith('@g.us')) {
        await sock.sendMessage(remoteJid, { text: '⚠️ Questo comando può essere usato solo nei gruppi!' }, { quoted: m });
        return;
    }

    const nuovoNome = args.join(' ');

    if (!nuovoNome) {
        await sock.sendMessage(remoteJid, { text: '⚠️ Inserisci il nuovo nome per il gruppo. Esempio: `.setname Virus Bot Ufficiale`' }, { quoted: m });
        return;
    }

    try {
        // Esegue l'aggiornamento del nome del gruppo
        await sock.groupUpdateSubject(remoteJid, nuovoNome);
        await sock.sendMessage(remoteJid, { text: `✅ Il nome del gruppo è stato cambiato con successo in:\n*${nuovoNome}*` }, { quoted: m });
    } catch (error) {
        console.error(error);
        await sock.sendMessage(remoteJid, { text: '❌ Non sono riuscito a cambiare il nome. Assicurati che il bot sia amministratore del gruppo.' }, { quoted: m });
    }
}
