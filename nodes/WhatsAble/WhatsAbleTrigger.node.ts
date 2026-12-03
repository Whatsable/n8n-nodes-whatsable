import {
    INodeType,
    INodeTypeDescription,
    IWebhookFunctions,
    IWebhookResponseData,
} from 'n8n-workflow';

export class WhatsAbleTrigger implements INodeType {
    description: INodeTypeDescription = {
        displayName: 'Incoming/outgoing WhatsApp message Trigger',
        name: 'whatsAbleTrigger',
        icon: 'file:whatsable.svg',
        group: ['trigger'],
        version: 1,
        subtitle: 'Incoming/outgoing WhatsApp message',
        description: 'Starts a workflow when your Whatsable WhatsApp number receives a message, and also when you send one after you tick Outgoing messages on its webhook in Whatsable (Settings → Webhooks)',
        defaults: {
            name: 'WhatsAble Trigger',
        },
        inputs: [],
        outputs: ['main'],
        credentials: [
            {
                name: 'whatsAbleTriggerApi',
                required: true,
                displayOptions: {
                    show: {
                        credentialType: ['whatsableTrigger'],
                    },
                },
            },
            {
                name: 'whatsAbleNotifierApi',
                required: true,
                displayOptions: {
                    show: {
                        credentialType: ['notifier'],
                    },
                },
            },
            {
                name: 'whatsAbleNotifyerApi',
                required: true,
                displayOptions: {
                    show: {
                        credentialType: ['notifyer'],
                    },
                },
            },
            {
                name: 'whatsAbleNotifyerSystemAllApi',
                required: true,
                displayOptions: {
                    show: {
                        credentialType: ['notifyerSystemAll'],
                    },
                },
            },
        ],
        webhooks: [
            {
                name: 'default',
                httpMethod: '={{$parameter["httpMethod"]}}',
                responseMode: '={{$parameter["responseMode"]}}',
                path: 'whatsable-webhook',
                isFullPath: false,
            },
        ],
        properties: [
            {
                displayName: 'Voice notes are transcribed in Whatsable (Pro and Agency), but the transcript is not in this trigger\'s data. Read it from the Whatsable API v1: see https://docs.whatsable.app/features/webhooks#audio-messages-and-transcripts',
                name: 'audioTranscriptionNotice',
                type: 'notice',
                default: '',
            },
            {
                displayName: 'Credential Type',
                name: 'credentialType',
                type: 'options',
                options: [
                    {
                        name: 'Notifyer System Incoming Message',
                        value: 'notifyer',
                        description: 'For a Whatsable API key (the default). Incoming messages; outgoing ones too after you tick Outgoing messages on this webhook in Whatsable.',
                    },
                    {
                        name: 'WhatsAble Incoming Message (Old WhatsAble Product)',
                        value: 'whatsableTrigger',
                        description: 'Only for an API key of the old WhatsAble product',
                    },
                    {
                        name: 'Notifier Incoming Message (Old Notifier Product)',
                        value: 'notifier',
                        description: 'Only for an API key of the old Notifier product',
                    },
                    {
                        name: 'Notifyer System Incoming Message (No Team-Reply Pause, Incoming Only)',
                        value: 'notifyerSystemAll',
                        description: 'Incoming messages only, never paused when your team replies. Outgoing messages cannot be turned on for this choice.',
                    }
                ],
                default: 'notifyer',
                description: 'Keep Notifyer System Incoming Message for a Whatsable API key. To also receive the messages you send, tick Outgoing messages on this trigger\'s webhook in Whatsable under Settings → Webhooks.',
            },
            {
                displayName: 'HTTP Method',
                name: 'httpMethod',
                type: 'options',
                options: [
                    {
                        name: 'POST',
                        value: 'POST',
                    },
                ],
                default: 'POST',
                description: 'The HTTP method to listen to',
            },
            {
                displayName: 'Respond',
                name: 'responseMode',
                type: 'options',
                options: [
                    {
                        name: 'Immediately',
                        value: 'onReceived',
                        description: 'As soon as the request is received',
                    },
                    {
                        name: 'When Last Node Finishes',
                        value: 'lastNode',
                        description: 'After the last node in the workflow finishes executing',
                    },
                ],
                default: 'onReceived',
                description: 'When to respond to the webhook',
            },
        ],
    };

    async webhook(this: IWebhookFunctions): Promise<IWebhookResponseData> {
        const webhookData = this.getRequestObject().body;

        return {
            workflowData: [this.helpers.returnJsonArray(webhookData)],
        };
    }
}
