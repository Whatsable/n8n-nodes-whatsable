<p align="center">
  <img src="https://d1pnnwteuly8z3.cloudfront.net/images/acc1c175-2e05-4bab-805e-64536550fa04/393f0ca5-e904-41f3-8eee-b2dab6bd4e0d.png" alt="WhatsAble Logo" width="160"/>
</p>

[![MIT License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE.md)

# n8n-nodes-whatsable

The [n8n](https://n8n.io/) community node for [Whatsable](https://whatsable.app), verified by n8n.
Whatsable runs your business's WhatsApp number on the official WhatsApp Business Platform: a shared
team inbox, an AI agent, templates, broadcasts and an API. This node lets an n8n workflow send and
schedule WhatsApp messages, update contacts, and start when a message arrives.

Full guide: [docs.whatsable.app/integration/n8n](https://docs.whatsable.app/integration/n8n)

## Table of Contents

- [What the package contains](#what-the-package-contains)
- [Installation](#installation)
- [Set up the action node](#set-up-the-action-node)
- [Set up the trigger](#set-up-the-trigger)
- [Outgoing messages](#outgoing-messages)
- [Voice-note transcripts](#voice-note-transcripts)
- [Legacy options](#legacy-options)
- [Support](#support)
- [Running Locally](#running-locally)
- [Contributing](#contributing)
- [License](#license)

---

## What the package contains

### WhatsAble for WhatsApp (action node)

Credential: **WhatsAble API**. The node can also be used as a tool by an n8n AI agent.

- **Send WhatsApp Message**
  - **Send Message Template**: send an approved template (needed to start a conversation, or more
    than 24 hours after the person last wrote). Fill its variables, and optionally add a note and
    labels to the contact.
  - **Send Non Template Message**: text, image, video, document or audio, inside the 24-hour window
    after the person last wrote to you.
  - **Update Contact**: create or update a contact, add a note, add or remove labels.
- **Schedule WhatsApp Message**: a template or a non-template message, sent after a delay (minutes,
  hours or days) or at a specific date and time in a time zone you choose. Two optional conditions,
  checked when the message is due to send:
  - **Recipient Reply Status : Send Only If**: for example, only if the recipient did not reply after
    your last message, or never replied at all.
  - **Label Status : Include or Exclude** with **Label Names or IDs**: only if the contact has any of
    the labels, or none of them.

  If a condition fails at send time, the message is not sent.
- **Manage Contact**: **Update Contact**, the same as above.

### WhatsAble Trigger (trigger node)

Starts a workflow when your Whatsable number receives a WhatsApp message. Its output is the webhook
data Whatsable sends: the message, the contact, labels, notes and recent conversation.

---

## Installation

- **n8n Cloud**: open the Nodes panel, search for **WhatsAble**, and install the verified node (an
  instance owner does this once).
- **Self-hosted**: Settings → Community Nodes → Install, and enter `n8n-nodes-whatsable`. See n8n's
  [community nodes installation guide](https://docs.n8n.io/integrations/community-nodes/installation/).

---

## Set up the action node

1. In Whatsable, create an API key at
   [console.whatsable.app/settings/api-keys](https://console.whatsable.app/settings/api-keys).
2. In n8n, add the **WhatsAble for WhatsApp** node and create a **WhatsAble API** credential with
   that key.
3. Choose the operation, then the **Product Operation** (template, non-template or update contact),
   and fill in the fields.

Phone numbers go in international format, with the country code.

---

## Set up the trigger

1. Add the **WhatsAble Trigger** node.
2. Keep the default **Credential Type**, **Notifyer System Incoming Message**. It is the right
   choice for a Whatsable API key.
3. Open **Webhook URLs** at the top of the node and copy the **Production URL**.
4. Create the credential: enter your Whatsable API key and paste the Production URL into
   **Webhook URL**. Saving the credential registers the URL in Whatsable, where it appears under
   Settings → Webhooks.
5. Activate the workflow. Production URLs only receive data while the workflow is active.

By default, Whatsable pauses this webhook for a chat for 24 hours after someone on your team replies
in that chat, so your automation does not talk over a person. You can change or turn off the pause
on the webhook in Settings → Webhooks.

---

## Outgoing messages

The trigger receives incoming messages. To also receive the messages you send, open Settings →
Webhooks in Whatsable and tick **Outgoing messages** on this trigger's webhook. Outgoing data
carries `incoming_message: false`, plus `send_by` and `was_message_by_human`.

The **Notifyer System Incoming Message (No Team-Reply Pause, Incoming Only)** Credential Type
registers a webhook that is never paused and always incoming only. Outgoing messages cannot be
turned on for it. Keep the default unless you need that.

---

## Voice-note transcripts

Whatsable transcribes voice notes on the Pro and Agency plans, but the transcript is not in the
trigger's data. Read it from the Whatsable API v1 (`Message.media.transcript`). See
[Audio messages and transcripts](https://docs.whatsable.app/features/webhooks#audio-messages-and-transcripts).

---

## Legacy options

Some options belong to older products and do not work with a Whatsable API key:

- Trigger Credential Types **WhatsAble Incoming Message (Old WhatsAble Product)** and
  **Notifier Incoming Message (Old Notifier Product)**.
- The **Send WhatsApp Message to a Group** operation (old WhatsAble product keys only).

They stay in the node so existing workflows keep working.

---

## Support

- Guide: [docs.whatsable.app/integration/n8n](https://docs.whatsable.app/integration/n8n)
- Email: team@whatsable.app
- Bugs and feature requests: [open an issue](https://github.com/Whatsable/n8n-nodes-whatsable/issues)

---

## Running Locally

To run and test this node on your local machine:

1. **Clone the repository**
   ```bash
   git clone https://github.com/Whatsable/n8n-nodes-whatsable.git
   cd n8n-nodes-whatsable
   ```
2. **Install dependencies**
   ```bash
   pnpm install
   ```
3. **Build the project**
   ```bash
   pnpm build
   ```
4. **Run lint and tests**
   ```bash
   pnpm lint
   pnpm test
   ```
   > **Note:** Please run both before submitting a pull request.
5. **Link the node to your local n8n instance**
   - See [n8n's community node development guide](https://docs.n8n.io/integrations/community-nodes/create/) to link your node for local testing.
   - Typically, you can run:
     ```bash
     pnpm link --global
     cd ~/.n8n/custom
     pnpm link --global n8n-nodes-whatsable
     ```
   - Restart your n8n instance to load the custom node.
6. **Test your node**
   - Open n8n in your browser (usually at `http://localhost:5678`)
   - Create a workflow and add the node to test it

> **Note:** Make sure you have [Node.js](https://nodejs.org/) and [pnpm](https://pnpm.io/) installed on your machine.

---

## Contributing

We welcome contributions from the community! To contribute:

1. **Fork the repository**: [https://github.com/Whatsable/n8n-nodes-whatsable](https://github.com/Whatsable/n8n-nodes-whatsable)
2. **Create a new branch** for your feature or bugfix:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Make your changes** and ensure code quality:
   - Follow the existing code style
   - Add or update documentation as needed
   - Run lint and tests before submitting
4. **Commit your changes**
   ```bash
   git commit -m "Add your message here"
   ```
5. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```
6. **Open a Pull Request**
   - Go to the GitHub page for your fork
   - Click "Compare & pull request"
   - Describe your changes and submit the PR

### Reporting Issues
- If you find a bug or have a feature request, please [open an issue](https://github.com/Whatsable/n8n-nodes-whatsable/issues) with details and steps to reproduce.

### Code of Conduct
- Please be respectful and follow our [Code of Conduct](CODE_OF_CONDUCT.md) when participating in this project.

---

## License

[MIT](LICENSE.md)
