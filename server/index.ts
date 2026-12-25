import { App } from "@slack/bolt"
import { config } from "dotenv"

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {

    const emoji = await app.client.emoji.list();
    app.logger.info(emoji.emoji?.["tree"]);
    // app.logger.info(emoji);
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`hi <@${event.user}>!`)
        }
    })
    app.command('/tree', async ({ command, ack, respond }) => {

        await ack();

        // app.logger.info(command)
        let tree_emoji = command["text"].split(" ")[0];
        if (tree_emoji[0] != ":") {
            await respond({
                text: "Message must start with an emoji",
                response_type: "in_channel"
            });
            return;
        }
        tree_emoji = tree_emoji.replaceAll(":", "")
        app.logger.info(emoji.emoji?.[tree_emoji]);

        await respond({

            text: "test",
            response_type: "in_channel"
        });
    });
    await app.start(process.env.PORT || 3000)

    app.logger.info("running!")
})()