import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	Icon,
	INodeProperties,
} from 'n8n-workflow';

export class ExaApi implements ICredentialType {
	name = 'exaApi';
	displayName = 'Exa API';
	icon: Icon = { light: 'file:exa.svg', dark: 'file:exa.dark.svg' };
	documentationUrl = 'https://exa.ai/docs/reference/getting-started';
	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: {
				password: true,
			},
			default: '',
			required: true,
			description: 'Your Exa API key. Get one at https://dashboard.exa.ai/api-keys',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'x-api-key': '={{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.exa.ai',
			method: 'POST',
			url: '/search',
			body: {
				query: 'n8n credential verification',
				type: 'instant',
				numResults: 1,
			},
		},
	};
}
