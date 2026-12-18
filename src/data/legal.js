import { CONTACT } from './content'

// Published notices for the information and enquiry features on this site.
export const LEGAL = {
  privacy: {
    title: 'Website Privacy Notice',
    sections: [
      { title: 'Enquiry drafts', blocks: [{ t: 'p', x: `aameego is a brand of ${CONTACT.company}. The enquiry form holds your entries in the current page to create an email draft. The form does not send your entries to aameego or save them to a website database.` }] },
      { title: 'When you send an enquiry', blocks: [{ t: 'p', x: 'If you send an email, Kar Pragati Technologies Private Limited receives the information you choose to include, along with the sender address. The team uses it to respond to your enquiry. Please do not send identity documents, payment details or passwords in a general enquiry.' }] },
      { title: 'Hosting, fonts and external links', blocks: [{ t: 'p', x: 'The hosting provider may process technical request data, such as an IP address, when serving this site. The site loads fonts from Google Fonts, which receives the browser’s request. External sites and your email provider have their own privacy practices.' }] },
      { title: 'Privacy questions', blocks: [{ t: 'p', x: `For questions about information you’ve shared with the team, contact ${CONTACT.marketing} or call ${CONTACT.phone}.` }] },
    ],
  },
  website: {
    title: 'Website & Rental Information',
    sections: [
      { title: 'What you can do on this website', blocks: [{ t: 'p', x: 'This site describes aameego’s fleet and rider services and lets you prepare an enquiry. The role previews use sample data; they do not grant access to fleet accounts or live records. This site does not accept bookings or payments. Sending an enquiry does not reserve a vehicle or confirm an arrangement.' }] },
      { title: 'Before renting', blocks: [{ t: 'p', x: 'Ask the aameego team to confirm vehicle availability, eligibility, battery compatibility, local swap options and insurance for the specific vehicle. Vehicle and station images are examples, not a guarantee of the model, station or provider available to you.' }] },
      { title: 'Existing rentals', blocks: [{ t: 'p', x: `For an existing rental, refer to your rental documents and contact the team at ${CONTACT.marketing} or ${CONTACT.phone} for help. This page does not change an existing agreement or limit any statutory rights.` }] },
    ],
  },
}
