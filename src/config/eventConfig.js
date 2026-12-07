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

