import brevo  from '@getbrevo/brevo'


const mailerB = new brevo.TransactionalEmailsApi()
mailerB.setApiKey(brevo.TransactionalEmailsApiApiKeys.apiKey, process.env.BREVO_KEY as string)

export default mailerB