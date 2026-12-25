import { initializeApp, cert } from 'firebase-admin/app';
import { getDatabase } from 'firebase-admin/database';

// Import your service account key file
import serviceAccount from '../serviceAccountKey.json' with { type: 'json' };

// Initialize the SDK with your database's URL
initializeApp({
    credential: cert({
        projectId: serviceAccount.project_id,
        clientEmail: serviceAccount.client_email,
        privateKey: serviceAccount.private_key,
    }),
    databaseURL: 'https://advent10-5b613-default-rtdb.firebaseio.com'
});

const db = getDatabase();

async function run() {
    const ref = db.ref('messages');

    // Write data to your Realtime Database
    await ref.push({
        emoji: "christmasparrot",
        emoji_url: "https://emoji.slack-edge.com/T09V59WQY1E/christmasparrot/11bcffbb10a78907.gif",
        message: "merry christmas!"
    });

    // Read data
    const snapshot = await ref.once('value');
    console.log('Retrieved data:', snapshot.val());
}

run().catch(console.error);
