// ============================================================
// WishWave.pk — Constants & Data
// Quotes database, music tracks, relationship info sab yahan hai
// ============================================================

import type { RelationshipInfo, MusicTrackInfo, RelationshipType } from './types'

// ============================================================
// RELATIONSHIP INFO + QUOTES DATABASE
// Free version: 5 fixed quotes per relationship
// ============================================================
export const RELATIONSHIPS: RelationshipInfo[] = [
  {
    type: 'girlfriend',
    label: 'Girlfriend',
    emoji: '💕',
    quotes: [
      "You are my today and all of my tomorrows.",
      "In a sea of people, my eyes will always search for you.",
      "Every day with you is a new adventure I never want to end.",
      "You make ordinary moments feel extraordinary.",
      "Happy Birthday to the girl who stole my heart completely.",
    ],
    stockPhotos: [
      '/stock-photos/girlfriend/1.jpg',
      '/stock-photos/girlfriend/2.jpg',
      '/stock-photos/girlfriend/3.jpg',
      '/stock-photos/girlfriend/4.jpg',
      '/stock-photos/girlfriend/5.jpg',
    ]
  },
  {
    type: 'boyfriend',
    label: 'Boyfriend',
    emoji: '💙',
    quotes: [
      "You are my safe place, my home, my everything.",
      "Being with you feels like the best decision I ever made.",
      "My life changed the moment you walked into it.",
      "You are the adventure I've always wanted.",
      "Happy Birthday to the man who makes my heart full.",
    ],
    stockPhotos: [
      '/stock-photos/boyfriend/1.jpg',
      '/stock-photos/boyfriend/2.jpg',
      '/stock-photos/boyfriend/3.jpg',
      '/stock-photos/boyfriend/4.jpg',
      '/stock-photos/boyfriend/5.jpg',
    ]
  },
  {
    type: 'mother',
    label: 'Mother',
    emoji: '🤱',
    quotes: [
      "A mother's love is the fuel that enables a normal human being to do the impossible.",
      "You are my first teacher, my forever hero.",
      "Home is wherever you are, Ammi.",
      "Thank you for your endless prayers and unconditional love.",
      "Happy Birthday to the woman who means everything to me.",
    ],
    stockPhotos: [
      '/stock-photos/mother/1.jpg',
      '/stock-photos/mother/2.jpg',
      '/stock-photos/mother/3.jpg',
      '/stock-photos/mother/4.jpg',
      '/stock-photos/mother/5.jpg',
    ]
  },
  {
    type: 'father',
    label: 'Father',
    emoji: '👨',
    quotes: [
      "A father is someone you look up to no matter how tall you grow.",
      "Abu, your sacrifices made my dreams possible.",
      "The older I get, the more I understand your wisdom.",
      "You are my first hero and my lifelong role model.",
      "Happy Birthday to the man who built our world with his hands.",
    ],
    stockPhotos: [
      '/stock-photos/father/1.jpg',
      '/stock-photos/father/2.jpg',
      '/stock-photos/father/3.jpg',
      '/stock-photos/father/4.jpg',
      '/stock-photos/father/5.jpg',
    ]
  },
  {
    type: 'sister',
    label: 'Sister',
    emoji: '👭',
    quotes: [
      "A sister is a little bit of childhood that can never be lost.",
      "You are not just my sister — you are my best friend.",
      "You know all my secrets and love me anyway.",
      "No matter where life takes us, we'll always have each other.",
      "Happy Birthday to my partner in chaos and my heart.",
    ],
    stockPhotos: [
      '/stock-photos/sister/1.jpg',
      '/stock-photos/sister/2.jpg',
      '/stock-photos/sister/3.jpg',
      '/stock-photos/sister/4.jpg',
      '/stock-photos/sister/5.jpg',
    ]
  },
  {
    type: 'brother',
    label: 'Brother',
    emoji: '👬',
    quotes: [
      "Brothers are what best friends can never be.",
      "You annoyed me, protected me, and made me who I am.",
      "No matter what, I know you've always got my back.",
      "You are the partner in crime I never asked for but always needed.",
      "Happy Birthday to my brother — my rival and my hero.",
    ],
    stockPhotos: [
      '/stock-photos/brother/1.jpg',
      '/stock-photos/brother/2.jpg',
      '/stock-photos/brother/3.jpg',
      '/stock-photos/brother/4.jpg',
      '/stock-photos/brother/5.jpg',
    ]
  },
  {
    type: 'husband',
    label: 'Husband',
    emoji: '💍',
    quotes: [
      "In you, I found my home, my love, and my forever.",
      "You are the answer to every prayer I've ever whispered.",
      "My heart is yours — today, tomorrow, and always.",
      "You are not just my husband, you are my best friend.",
      "Happy Birthday to the man who completes my world.",
    ],
    stockPhotos: [
      '/stock-photos/husband/1.jpg',
      '/stock-photos/husband/2.jpg',
      '/stock-photos/husband/3.jpg',
      '/stock-photos/husband/4.jpg',
      '/stock-photos/husband/5.jpg',
    ]
  },
  {
    type: 'wife',
    label: 'Wife',
    emoji: '👸',
    quotes: [
      "You are the calm in the middle of my storm.",
      "Marrying you was the best decision of my entire life.",
      "You make this house a home just by being in it.",
      "You are not just my wife — you are my whole world.",
      "Happy Birthday to the woman who made my life complete.",
    ],
    stockPhotos: [
      '/stock-photos/wife/1.jpg',
      '/stock-photos/wife/2.jpg',
      '/stock-photos/wife/3.jpg',
      '/stock-photos/wife/4.jpg',
      '/stock-photos/wife/5.jpg',
    ]
  },
  {
    type: 'best-friend',
    label: 'Best Friend',
    emoji: '🤝',
    quotes: [
      "Good friends are like stars — you don't always see them but they're always there.",
      "You know all my stories and still choose to stay.",
      "You are the family I chose for myself.",
      "Here's to the one who knows all my secrets and uses none.",
      "Happy Birthday to my person — my ride or die.",
    ],
    stockPhotos: [
      '/stock-photos/best-friend/1.jpg',
      '/stock-photos/best-friend/2.jpg',
      '/stock-photos/best-friend/3.jpg',
      '/stock-photos/best-friend/4.jpg',
      '/stock-photos/best-friend/5.jpg',
    ]
  },
]

// Helper: relationship type se info lo
export function getRelationshipInfo(type: RelationshipType): RelationshipInfo {
  return RELATIONSHIPS.find(r => r.type === type) || RELATIONSHIPS[0]
}

// ============================================================
// MUSIC TRACKS
// ============================================================
export const MUSIC_TRACKS: MusicTrackInfo[] = [
  {
    id: 'soft-birthday',
    name: 'Soft Birthday',
    mood: 'Peaceful · Warm · Sweet',
    emoji: '🌸',
    file: '/music/soft-birthday.mp3',
  },
  {
    id: 'emotional-piano',
    name: 'Emotional Piano',
    mood: 'Deep · Heartfelt · Tears',
    emoji: '🎹',
    file: '/music/emotional-piano.mp3',
  },
  {
    id: 'party-vibes',
    name: 'Party Vibes',
    mood: 'Fun · Upbeat · Celebratory',
    emoji: '🎉',
    file: '/music/party-vibes.mp3',
  },
  {
    id: 'romantic-instrumental',
    name: 'Romantic Instrumental',
    mood: 'Love · Intimate · Magical',
    emoji: '🌹',
    file: '/music/romantic-instrumental.mp3',
  },
]

// ============================================================
// AI POEM TEMPLATES (jab Claude aur Gemini dono fail ho jayein)
// ============================================================
export const POEM_TEMPLATES: Record<string, string> = {
  girlfriend: `Happy Birthday to the one who lights my world,
Your smile, your laugh, your love unfurled.
In every moment, big or small,
You are the greatest gift of all.

The way you make me feel each day,
No words could ever truly say.
My heart is full because of you,
I love you more than skies of blue.

Through every storm and sunny day,
I'm grateful you chose here to stay.
My partner, love, my everything,
You make my heart forever sing.

So on this day that's yours alone,
I want you always to have known:
This love I have for you is true,
Happy Birthday — I love you.`,

  mother: `Happy Birthday to the one I call Ammi,
Your love has been my world, my home.
Your prayers have carried me through every storm,
And in your arms, I've never been alone.

You taught me how to rise when I would fall,
Your sacrifice made all my dreams come true.
No gift could ever match your giving heart,
No words enough to say how much I love you.

The years have passed but still you shine so bright,
A lantern in the darkness of my days.
Your gentle strength has shaped the life I live,
I walk this world forever changed by your ways.

So on your birthday, Ammi, I just pray,
That God gives you all the joy you've given me.
You are the greatest blessing of my life —
Happy Birthday to the best there'll ever be.`,

  'best-friend': `Happy Birthday to my favorite human,
The one who knows me, truly, through and through.
We've laughed until our stomachs hurt from laughter,
And I am better for having found a friend like you.

You've heard my stories ten thousand times repeated,
And still you listen, patient, warm, and kind.
You've talked me off the edge of every ledge,
And always helped me clear my clouded mind.

No distance, time, or change could ever break us,
What we have built no ordinary thing.
You are the family that I chose for myself,
The joy you bring my heart continues to sing.

So here's to you on this, your special day,
To all the memories and the years ahead.
You are the friend the lucky ones dream of —
Happy Birthday, my favorite person. Enough said.`,
}

// Fallback: koi bhi relationship ke liye generic poem
export const GENERIC_POEM_TEMPLATE = (name: string) => `Happy Birthday, dear ${name},
On this day that belongs to you.
May every wish your heart desires,
Come true in all you say and do.

The years we've shared have meant the world,
The memories we've made are gold.
You fill each moment with your light,
A story worth forever told.

May this birthday bring you laughter,
And peace that fills you through and through.
May love surround you on this day,
And every single day that's new.

So here's to you, to all you are,
The brightest star in my whole sky.
Happy Birthday — you deserve the world,
And I'm so glad our paths crossed by.`

// ============================================================
// APP CONFIG
// ============================================================
export const APP_CONFIG = {
  name: 'WishWave.pk',
  tagline: 'Birthday surprises jo dil choo jayein',
  url: process.env.NEXT_PUBLIC_APP_URL || 'https://wishwave.pk',
  wishExpireDays: 30,
  maxFreeWishesPerDay: 1,
  maxPhotosPerWish: 5,              // Free: 5 photos max
  maxGroupMessages: 20,
  maxPhotoSizeKB: 500,
  prices: {
    customPhotos: 50,               // PKR
    noWatermark: 50,                // PKR
    premium: 100,                   // PKR (sab features)
  }
}

// WhatsApp share message template
export function getWhatsAppMessage(
  recipientName: string,
  senderName: string,
  wishUrl: string,
  securityCode: string
): string {
  return `🎂 *${recipientName} ki birthday surprise!*\n\n${senderName} ne tumhare liye ek special wish banai hai 💜\n\n🔗 Link: ${wishUrl}\n🔐 Security Code: ${securityCode}\n\n_Made with WishWave.pk_`
}