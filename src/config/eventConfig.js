/**
 * ============================================================================
 * CENTRALIZED EVENT & INVITATION CONFIGURATION
 * ============================================================================
 * Keep couple names, roles, date, time, venue, WhatsApp placeholder,
 * and background audio easy to edit in this single file.
 */

export const EVENT_CONFIG = {
  couple: {
    brideName: 'HUMERA',
    brideRole: 'Bride',
    groomName: 'MOHAMED TAJAMMUL',
    groomRole: 'Groom',
    monogram: 'H & MT',
  },

  islamicHeader: {
    arabicBismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    transliteration: 'Bismillah-ir-Rahman-ir-Raheem',
    openingLine: 'With the blessings of Almighty Allah,',
    invitationLead: 'We joyfully invite you to celebrate the engagement ceremony of',
    closingLine1: 'Your presence and duas will make this special occasion even more memorable.',
    closingLine2:
      'May Allah bless this beautiful occasion with happiness, love, barakah and countless blessings.',
    ameen: 'AMEEN.',
  },

  envelope: {
    subtitle: 'YOU ARE CORDIALLY INVITED',
    buttonLabel: 'OPEN YOUR INVITATION',
  },

  event: {
    title: 'ENGAGEMENT CEREMONY',
    displayDate: 'Saturday, 19 December 2026',
    shortDate: '19 December 2026',
    displayTime: '11:00 AM – 4:00 PM',
    timezone: 'Asia/Kolkata',
    timezoneLabel: 'Asia/Kolkata (IST)',
    venueName: 'AARNA HALL',
    venueCity: 'Chennai',
    fullAddress:
      '438, Thiruvottiyur High Rd, Korukkupet, Old Washermanpet, Chennai, Tamil Nadu 600021, India.',
    // ISO-8601 timestamp with explicit +05:30 offset for Asia/Kolkata (IST)
    targetIso: '2026-12-19T11:00:00+05:30',
  },

  countdown: {
    label: 'Counting Down To The Blessed Ceremony',
    targetIso: '2026-12-19T11:00:00+05:30',
    timezone: 'Asia/Kolkata',
    completedMessage: 'ALHAMDULILLAH! THE SPECIAL DAY HAS ARRIVED.',
  },

  rsvp: {
    heading: 'WE WOULD BE DELIGHTED BY YOUR PRESENCE',
    subheading: 'Kindly confirm your attendance and share your duas with our families.',
    // Replace with digits-only international WhatsApp number (e.g. '9198XXXXXXXX') when ready
    whatsappNumber: 'YOUR_WHATSAPP_NUMBER_HERE',
  },

  audio: {
    src: '/audio/ambient-nasheed.wav',
    title: 'Serene Royal Nasheed',
    defaultVolume: 0.4,
  },

  footer: {
    line1: 'Your presence and duas are the greatest gifts.',
    line2: 'With love and duas, we look forward to celebrating with you.',
  },
};

export function isWhatsAppConfigured(number) {
  if (!number) return false;
  const cleaned = String(number).replace(/\D/g, '');
  return cleaned.length >= 10 && !String(number).includes('YOUR_');
}
/**
 * ============================================================================
 * CENTRALIZED EVENT CONFIGURATION
 * ============================================================================
 * Edit couple names, date, time, venue, address, or audio path here.
 */

export const EVENT_CONFIG = {
  couple: {
    brideName: 'HUMERA',
    brideLabel: 'Bride',
    groomName: 'MOHAMED TAJAMMUL',
    groomLabel: 'Groom',
    monogram: 'H & MT',
  },

  islamicWording: {
    arabicBismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    transliteration: 'Bismillah-ir-Rahman-ir-Raheem',
    line1: 'With the blessings of Almighty Allah,',
    line2: 'We joyfully invite you to celebrate the engagement ceremony of',
    closing1: 'Your presence and duas will make this special occasion even more memorable.',
    closing2:
      'May Allah bless this beautiful occasion with happiness, love, barakah and countless blessings.',
    ameen: 'Ameen.',
  },

  envelope: {
    subtitle: "You're Cordially Invited",
    buttonLabel: 'OPEN YOUR INVITATION',
  },

  event: {
    title: 'Engagement Ceremony',
    displayDate: 'Saturday, 19 December 2026',
    shortDate: '19 December 2026',
    displayTime: '11:00 AM – 4:00 PM',
    timezone: 'Asia/Kolkata',
    venueName: 'AARNA HALL',
    venueCity: 'Chennai',
    fullAddress:
      '438, Thiruvottiyur High Rd, Korukkupet, Old Washermanpet, Chennai, Tamil Nadu 600021, India.',
    // Explicit +05:30 IST offset for Asia/Kolkata
    startIso: '2026-12-19T11:00:00+05:30',
    endIso: '2026-12-19T16:00:00+05:30',
  },

  countdown: {
    targetIso: '2026-12-19T11:00:00+05:30',
    endIso: '2026-12-19T16:00:00+05:30',
    timezone: 'Asia/Kolkata',
    duringEventMessage: 'The Celebration Has Begun!',
    afterEventMessage: 'Thank you for celebrating with us!',
  },

  audio: {
    src: '/audio/ambient-nasheed.wav',
    title: 'Serene Islamic Ambience',
    defaultVolume: 0.4,
  },

  footer: {
    message:
      'We look forward to celebrating this beautiful occasion with you. Your duas and presence mean a lot to us.',
  },
};

