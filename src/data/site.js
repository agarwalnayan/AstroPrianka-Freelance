// Edit contact details, navigation and social links here.
export const contact={name:'ॐ AstroPrianka',phone:'+91 62913 45552',tel:'tel:+916291345552',wa:'https://wa.me/916291345552'};
export const nav=[{label:'Home',to:'/'},{label:'About',to:'/about'},{label:'Services',to:'/services'},{label:'Contact',to:'/contact'}];
// Replace '' with real profile URLs. Empty entries render as "coming soon".
export const socials=[{name:'Instagram',url:''},{name:'Facebook',url:'https://www.facebook.com/share/18oMWv7A5M/'},{name:'YouTube',url:''}];
export const messages={
general:'Hello Prianka, I visited your website and would like to know more about your consultations.',
astrology:'Hello Prianka, I am interested in your Astrology Consultation. Could you please share more details?',
tarot:'Hello Prianka, I am interested in a Tarot Card Reading.',
numerology:'Hello Prianka, I would like to know more about Numerology consultations.',
healing:'Hello Prianka, I am interested in Energy Healing. Could you please share more details?'};
export const waLink=(k='general')=>`${contact.wa}?text=${encodeURIComponent(messages[k]||messages.general)}`;
// Images: drop real files in /public and set the paths. null shows a labelled placeholder.
export const images={profile:'/prianka-profile.jpg',heroPortrait:'/prianka-portrait.jpg',banner:null};