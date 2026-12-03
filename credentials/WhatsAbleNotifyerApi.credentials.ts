import {
    ICredentialType,
    INodeProperties,
    ICredentialTestRequest,
    IAuthenticateGeneric,
} from 'n8n-workflow';
import { BASE_DOMAIN } from '../shared/constants';

export class WhatsAbleNotifyerApi implements ICredentialType {
    name = 'whatsAbleNotifyerApi';
    displayName = 'WhatsAble Notifyer System Trigger API';
    documentationUrl = 'https://docs.whatsable.app/integration/n8n';
    
    // Properties shown in the credentials dialog
    properties: INodeProperties[] = [
        {
            displayName: 'API Key',
            name: 'apiKey',
            type: 'string',
			typeOptions: { password: true },
            default: '',
            required: true,
            description: 'API Key for WhatsAble',
        },
        {
            displayName: 'Webhook URL',
            name: 'productionWebhookUrl',
            type: 'string',
            default: '',
            required: true,
            description: 'Paste the Production URL from your WhatsAble Trigger node (its Webhook URLs section). Saving this credential registers the URL in Whatsable, where it appears under Settings → Webhooks.',
        }
    ];

    authenticate: IAuthenticateGeneric = {
        type: 'generic',
        properties: {
            headers: {
                Authorization: '={{$credentials.apiKey}}',
            },
        },
    };

    // This method is called when the "Test" button is clicked
    test: ICredentialTestRequest = {
        request: {
            baseURL: `${BASE_DOMAIN}/api:dBShrB6H`,
            url: '/n8n',
            method: 'POST',
            body: {
                hookUrl: '={{$credentials.productionWebhookUrl}}'
            },
            headers: {
                'Content-Type': 'application/json'
            }
        },
        rules: [
            {
                type: 'responseSuccessBody',
                properties: {
                    key: 'success',
                    value: false,
                    message: 'Invalid API key',
                },
            },
        ],
    };
}