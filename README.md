# Christmas Tree Slack!
(A combo of advent [day 4](https://advent.hackclub.com/app/mission/4) and [7](https://advent.hackclub.com/app/mission/7))

This is similar to the decorate my tree website from earlier, but instead of leaving messages on the website, you enter them in the slack! Just open [the channel](https://hackclub.enterprise.slack.com/archives/C0CVBPVQGCD) and run:
```
/tree :emoji: message
```

Then your message will appear on [the website](https://dylanmccune.github.io/tree-slack/).

## How it works

When you send the command, the bot takes what you said and parses the emoji and message. Then, it looks up the emoji's image using the Slack API and sends those along with your name to Firebase. Finally, the website adds your message to the tree.

Hosted on [nest](https://nest.hackclub.com/), of course.