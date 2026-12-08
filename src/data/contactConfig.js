export const contactConfig = {
  businessName: 'VEYORA Properties',
  tagline: 'A better place to belong.',

  phoneDisplay: '+234 913 279 8151',
  phoneE164: '+2349132798151',
  whatsappNumber: '2349132798151',
  whatsappDefaultMessage: 'Hello VEYORA Properties, I am interested in ',

  email: 'alameenahmed588@gmail.com',
  emailDisplay: 'alameenahmed588@gmail.com',

  address: 'Lagos, Nigeria — viewings by appointment',
  officeHours: 'Mon – Sat: 9:00 – 18:00 · Sun: Closed',

  instagram: '',
  linkedin: '',

  formMode: 'connected',
  formEndpoint: 'https://formspree.io/f/mayvlkqw',

  mapEnabled: false,
  mapProvider: '',
  mapEmbedUrl: ''
}

export const isContactConfigured = () => {
  return Boolean(contactConfig.phoneE164 || contactConfig.email || contactConfig.whatsappNumber)
}
