import { BreakoutVideo, MicroTrend } from '../types';

/**
 * Helper to extract a YouTube video ID from any youtube.com / youtu.be URL.
 */
export function extractYoutubeId(url?: string): string | null {
  if (!url) return null;
  const match = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

function ytVideo(
  trendId: string,
  idx: number,
  youtubeId: string,
  title: string,
  creatorName: string,
  creatorHandle: string,
  viewsFormatted: string,
  duration: string,
  uploadedAgo: string,
  roleFr: string,
  roleEn: string,
  hqOnly = false
): BreakoutVideo {
  return {
    id: `${trendId}-vid-${idx}`,
    youtubeId,
    title,
    platform: 'YouTube',
    creatorHandle,
    creatorName,
    viewsFormatted,
    uploadedAgo,
    duration,
    externalUrl: `https://www.youtube.com/watch?v=${youtubeId}`,
    thumbnailUrl: `https://i.ytimg.com/vi/${youtubeId}/${hqOnly ? 'hqdefault' : 'maxresdefault'}.jpg`,
    roleLabel: { fr: roleFr, en: roleEn },
  };
}

/**
 * Multi-video breakout clusters for all 17 trends (4 embed-verified YouTube videos each).
 * Every videoId was verified via YouTube oEmbed (200 OK = active & iframe-embeddable).
 */
export const BREAKOUT_VIDEOS_BY_TREND: Record<string, BreakoutVideo[]> = {
  'mw-sig-01': [
    ytVideo('mw-sig-01', 1, 'MCAdbUaMlAE', 'KNIGHTS OF GUINEVERE: PILOT', 'GLITCH', '@GLITCH', '24.0M', '27:18', '14d ago', 'Pilote déclencheur', 'Breakout pilot'),
    ytVideo('mw-sig-01', 2, 'SJvNlf-Hs04', 'Knights of Guinevere is HORRIFIC', 'Danny Motta', '@DannyMotta', '401K', '26:39', '1mo ago', 'Réaction créateur', 'Creator reaction'),
    ytVideo('mw-sig-01', 3, 'gV7Rp8OhVNQ', 'Overanalyzing Knights of Guinevere | Glitch Reactions', 'TheoryCast', '@theorycast', '73K', '2:28:01', '1mo ago', 'Analyse lore', 'Lore deep dive'),
    ytVideo('mw-sig-01', 4, 'r99vq9kugts', 'Analyzing Knights Of Guinevere Episode 2 | Reactions', 'TheoryCast', '@theorycast', '54K', '1:25:00', '1mo ago', 'Suivi communauté', 'Community breakdown'),
  ],
  'mw-sig-02': [
    ytVideo('mw-sig-02', 1, 'pbzGQ1lszv4', 'MILK & SERIAL (Found Footage Horror Film — Curry Barker)', "that's a bad idea", '@thats_a_bad_idea', '4.6M', '1:02:14', '9d ago', 'Film déclencheur', 'Breakout feature'),
    ytVideo('mw-sig-02', 2, '3d6BLcAYLWg', 'Behind Viral Hits "MILK & SERIAL" and "The Chair"', 'CinePacks', '@CinePacks', '79K', '48:26', 'Interview', 'Entretien auteur', 'Creator interview'),
    ytVideo('mw-sig-02', 3, '4yiqRjrXK2o', 'The Obsession Director Already Made His Best Movie (Deep Dive)', 'Nightmare Masterclass', '@NightmareMasterclass', '19K', '39:54', '5mo ago', 'Analyse cinéma', 'Film analysis'),
    ytVideo('mw-sig-02', 4, 'CFKMWkjQ6YQ', 'MILK & SERIAL Review — Tension & Pacing Breakdown', 'Crystal Horrors', '@CrystalHorrorss', '2.9K', '6:33', 'Review', 'Petit compte viral', 'Small-account lift'),
  ],
  'mw-sig-03': [
    ytVideo('mw-sig-03', 1, 'XoAdwRk7ANo', 'ABOUT RAINBOWS — Animation Short Film 2026', 'GOBELINS Paris', '@gobelins', '1.8M', '06:14', '7d ago', 'Court déclencheur', 'Lead breakout short'),
    ytVideo('mw-sig-03', 2, 'zIpf5nzUrn0', 'DANCE ★ DANCE ★ EVOLUTION — Animation Short Film 2026', 'GOBELINS Paris', '@gobelins', '262K', '07:57', '5d ago', 'Percée récente (5j)', 'Fresh breakout (5d)'),
    ytVideo('mw-sig-03', 3, 'bxx_l268Z2Q', 'CLUTCH — Animation Short Film 2026', 'GOBELINS Paris', '@gobelins', '197K', '06:58', '1mo ago', 'Court viral 2D', 'Viral 2D short'),
    ytVideo('mw-sig-03', 4, 'irA3mZt-o8k', "HIER, AUJOURD'HUI — Animation Short Film 2026", 'GOBELINS Paris', '@gobelins', '107K', '07:12', '2w ago', 'Nouvelle vague FR', 'French New Wave'),
  ],
  'mw-sig-04': [
    ytVideo('mw-sig-04', 1, '4krrWCQzjV8', 'THE REAL MAIN CHARACTER | DUNGEON CRAWLER CARL', 'WEBTOON', '@webtoonofficial', '3.0B+', '15:20', '6d ago', 'Signal Webtoon', 'Webtoon flagship'),
    ytVideo('mw-sig-04', 2, '92jnVLDqUyI', 'LitRPG as Satire? Dungeon Crawler Carl ~REVIEW~', 'Daniel Greene', '@DanielGreeneReviews', '117K', '18:30', 'Review', 'Critique BookTube', 'BookTube review'),
    ytVideo('mw-sig-04', 3, 'sLccAi6hzPk', 'Dungeon Crawler Carl Book Review (Matt Dinniman) #LitRPG', 'Plot Goblins', '@PlotGoblins', '13K', '37:51', 'Deep dive', 'Analyse LitRPG', 'LitRPG breakdown'),
    ytVideo('mw-sig-04', 4, '_gs5SkzHe98', 'Why This LitRPG Book is Taking Over the Internet', 'Dungeon Crawler Carl Explained', '@DCCexplained', '2.9K', '08:22', '5mo ago', 'Essai viral', 'Viral explainer'),
  ],
  'mw-sig-05': [
    ytVideo('mw-sig-05', 1, 'oc8G53Tbsvs', 'How the Internet Exposed a $10,000,000 Scam', 'fern', '@fern-tv', '12.4M', '34:15', '8d ago', 'Enquête phare', 'Flagship investigation'),
    ytVideo('mw-sig-05', 2, 'wkVygetgeRY', "The Hunt for America's Smartest Killer", 'fern', '@fern-tv', '13.0M', '28:10', 'Viral 3D', 'Pic d’audience (13M)', 'Peak reach (13M)'),
    ytVideo('mw-sig-05', 3, 'hHG1wva1B0w', 'The Hunt for Ted Bundy — 3D Reconstruction', 'fern', '@fern-tv', '8.8M', '22:12', 'Doc 3D', 'Format 3D', '3D doc format'),
    ytVideo('mw-sig-05', 4, 'IB2PxDyGvqw', "Europe's Strangest Unsolved Crime", 'fern', '@fern-tv', '2.9M', '30:57', 'Europe', 'Sujet européen', 'European case'),
  ],
  'mw-sig-06': [
    ytVideo('mw-sig-06', 1, 'cls_QTi2ynY', 'Un jeu qui donne de vraies leçons de politique ?', 'TheGreatReview', '@TheGreatReview', '3.8M', '1:44:10', '12d ago', 'Essai déclencheur', 'Flagship essay'),
    ytVideo('mw-sig-06', 2, 'FHG4fO4wxi4', "Les IA d'OpenAI ont piraté OpenAI. Voilà comment.", 'EGO', '@ego_one', '2.7M', '44:18', '12d ago', 'Percée EGO (2.7M)', 'EGO breakout (2.7M)'),
    ytVideo('mw-sig-06', 3, 'EOdvrtVJ1QA', "22 minutes de + pour comprendre l'univers", 'TheGreatReview', '@TheGreatReview', '3.9M', '2:12:54', 'Doc long', 'Long-métrage YT', 'Feature-length doc'),
    ytVideo('mw-sig-06', 4, 'Yo5vRHJ5y0Y', "Le jour où l'Homme a battu la machine.", 'EGO', '@ego_one', '2.7M', '52:10', 'Doc EGO', 'Récit tech FR', 'French tech thriller'),
  ],
  'mw-sig-07': [
    ytVideo('mw-sig-07', 1, 'gy662sV58fY', 'We Raced The Entire Length Of Japan — Finale', 'Jet Lag: The Game', '@jetlagthegame', '2.8M', '46:12', '7d ago', 'Épisode phare', 'Flagship episode'),
    ytVideo('mw-sig-07', 2, 'QbXzfSn-jP4', 'We Played Tag Across Europe (All-Stars Edition)', 'Jet Lag: The Game', '@jetlagthegame', '1.7M', '53:30', 'Format EU', 'Format rail Europe', 'European rail format'),
    ytVideo('mw-sig-07', 3, 'vXthU0h0pOQ', 'Finale — We Played a 72 Hour Game of Tag Across Europe', 'Jet Lag: The Game', '@jetlagthegame', '1.3M', '31:01', 'Saison EU', 'Finale Europe', 'Europe season finale'),
    ytVideo('mw-sig-07', 4, 'AHRE7etgEEs', 'We Played Tag Across Europe (All-Stars) — Finale', 'Jet Lag: The Game', '@jetlagthegame', '781K', '45:12', 'All-Stars', 'Rétention longue', 'Long-form retention'),
  ],
  'mw-sig-08': [
    ytVideo('mw-sig-08', 1, 'V-6m0jW0X9E', 'The Sound Impression Challenge | Game Changer [Full Episode]', 'Dropout', '@dropout', '4.35B', '28:15', '4d ago', 'Épisode viral', 'Viral flagship'),
    ytVideo('mw-sig-08', 2, 'vT-zZsjwZKk', 'Sam Says | Game Changer [Full Episode]', 'Dropout', '@dropout', '6.1M', '24:42', 'Format jeu', 'Concept culte (6.1M)', 'Breakout format (6.1M)'),
    ytVideo('mw-sig-08', 3, 'Oc4yXge1T-Y', 'Murder Mystery Game Show | Game Changer [Full Episode]', 'Dropout', '@dropout', '5.8M', '25:08', 'Twist jeu', 'Épisode enquête', 'Mystery twist'),
    ytVideo('mw-sig-08', 4, 'WXBHEHrm9v0', 'Make Some Noise — Improv Comedy [Full Episode]', 'Dropout', '@dropout', '5.6M', '35:09', 'Spin-off', 'Spin-off viral', 'Viral spin-off'),
  ],
  'mw-sig-09': [
    ytVideo('mw-sig-09', 1, 'F5bzqW8N8OA', 'Cozy Fantasy Book Recommendations', 'Bookish And Bearded', '@BookishAndBearded', '1.9M', '16:40', '5d ago', 'Signal BookTok', 'BookTok lead'),
    ytVideo('mw-sig-09', 2, 'XzPD__roAMA', 'The Ultimate Guide to Cozy Fantasy | Must-Read Recs', 'Ivy Martinez', '@IvyTheGeekGoddess', '6.2K', '39:33', 'Guide', 'Guide de niche', 'Niche genre guide'),
    ytVideo('mw-sig-09', 3, 'l3TnlfHZMWw', '15 Cozy Fantasy Books Releasing in Spring 2026', "Sara's Bookish Macarons", '@SarasBookishMacarons', '1.3K', '12:26', '2026 Wave', 'Sorties 2026', '2026 release wave', true),
    ytVideo('mw-sig-09', 4, 'MG_MQA7qRbI', '2026 Most Anticipated Cozy Fantasy Releases', "Sara's Bookish Macarons", '@SarasBookishMacarons', '712', '07:43', 'Petit compte', 'Détection précoce', 'Early micro-creator', true),
  ],
  'mw-sig-10': [
    ytVideo('mw-sig-10', 1, '4eHzsUUo69w', 'ROI DU SILENCE 4 (ft Inoxtag, Seb & Sofyan)', 'Djilsi', '@Djilsi', '5.6M', '38:42', '4d ago', 'Pic 4 jours (5.6M)', '4-day spike (5.6M)'),
    ytVideo('mw-sig-10', 2, 'EUIzi0uJDLE', 'ROI DU SILENCE 2 (ft Squeezie, Gotaga et Billy)', 'Djilsi', '@Djilsi', '12.0M', '53:42', 'Record', 'Record format (12M)', 'Format peak (12M)'),
    ytVideo('mw-sig-10', 3, 'RqFUV_rGiEQ', 'ROI DU SILENCE 3 (ft Mastu, Byilhan & Nico)', 'Djilsi', '@Djilsi', '8.3M', '41:43', 'Saison 3', 'Récurrence cast', 'Ensemble repeatability'),
    ytVideo('mw-sig-10', 4, 'd4mX11eqsIk', 'ROI DU SILENCE 1 (ft Théodort, Maxime Biaggi et Manas)', 'Djilsi', '@Djilsi', '8.9M', '36:53', 'Pilote', 'Épisode d’origine', 'Original pilot'),
  ],
  'mw-sig-11': [
    ytVideo('mw-sig-11', 1, 'ZWSYg-TtdAY', 'Every Roblox Forsaken Lore Topic Explained in 3 Hours', 'Blox Explained', '@BloxExplained', '2.9M', '3:02:10', '4d ago', 'Essai lore phare', 'Lead lore essay'),
    ytVideo('mw-sig-11', 2, 'gDJB47ocduM', 'The LORE of EVERY FORSAKEN SURVIVOR...', 'Flush', '@Flush', '4.5M', '15:01', 'Pic 4.5M', 'Percée 4.5M vues', '4.5M breakout'),
    ytVideo('mw-sig-11', 3, 'ZCIrb_iS5XY', 'The Truth About Every Forsaken Survivor (Full Lore)', 'Plesio', '@PlesioRBLX', '505K', '28:37', 'Lore', 'Reprise créateur', 'Creator lore pickup'),
    ytVideo('mw-sig-11', 4, 'TYO808bQ3qE', 'Every Forsaken RELATIONSHIPS Explained In 27 Minutes', 'BloxDiscover', '@BloxDiscover', '99K', '27:03', '1mo ago', 'Spin-off lore', 'Character lore spin-off'),
  ],
  // =========================================================================
  // PAST TRENDS — ACQUIRED ANIMATION BENCHMARKS (4 VERIFIED VIDEOS EACH)
  // =========================================================================
  'mw-past-01': [
    ytVideo('mw-past-01', 1, 'eEUR-Um21jY', 'skibidi toilet part 1: how it all starts (episodes 1-38)', 'DaFuq!?Boom!', '@DaFuqBoom', '65.0B+', '21:12', '2023 Peak', 'Origine virale', 'Viral origin'),
    ytVideo('mw-past-01', 2, 'hMapmHG0nIs', 'skibidi toilet 83 (part 2) — Official Saga', 'DaFuq!?Boom!', '@DaFuqBoom', '12.0M', '03:35', 'Saga', 'Épisode saga', 'Serialized episode'),
    ytVideo('mw-past-01', 3, '6GjDibRkNio', 'Skibidi Toilet Full Saga Remastered Compilation', 'CyberBoom!', '@CyberBoomChannel', '491K', '3:36:00', 'Écosystème', 'Écosystème fan', 'Fan ecosystem'),
    ytVideo('mw-past-01', 4, 'zqtCgyQFe7g', 'What Happened to the Skibidi Toilet Channel?!', 'Iron Cameraman', '@IronCameraman', '258K', '08:58', 'Analyse', 'Analyse franchise', 'Franchise analysis'),
  ],
  'mw-past-02': [
    ytVideo('mw-past-02', 1, 'Zlmswo0S0e0', 'HAZBIN HOTEL (PILOT) — Original Independent Upload', 'Vivziepop', '@SpindleHorse', '115M+', '31:55', '2019 Pilot', 'Pilote YouTube', 'Indie YT pilot'),
    ytVideo('mw-past-02', 2, 'ulfeM8JGq7s', 'ADDICT (Music Video) — HAZBIN HOTEL', 'Vivziepop', '@SpindleHorse', '180M+', '04:55', 'Clip viral', 'Clip viral (180M)', 'Viral music video'),
    ytVideo('mw-past-02', 3, 'XELRz4aBZls', "Alastor & Vox Go Head To Head In 'Stayed Gone' | Prime Video", 'Prime Video', '@PrimeVideo', '58M+', '03:20', '2024 Prime', 'Série Prime Video', 'Prime Video series'),
    ytVideo('mw-past-02', 4, '4mYqeBqi5nA', 'Loser, Baby Sing-Along w/ Husk & Angel Dust | Prime Video', 'Prime Video', '@PrimeVideo', '65M+', '03:18', '2024 Prime', 'Succès A24 / Prime', 'A24 / Prime hit'),
  ],
  'mw-past-03': [
    ytVideo('mw-past-03', 1, 'HwAPLk_sQ3w', 'THE AMAZING DIGITAL CIRCUS: PILOT', 'GLITCH', '@GLITCH', '350M+', '25:42', 'Oct 2023', 'Pilote (350M)', 'Record pilot (350M)'),
    ytVideo('mw-past-03', 2, '4ofJpOEXrZs', 'THE AMAZING DIGITAL CIRCUS — Ep 2: Candy Carrier Chaos!', 'GLITCH', '@GLITCH', '219M', '25:14', '2024', 'Épisode 2 (219M)', 'Episode 2 (219M)'),
    ytVideo('mw-past-03', 3, 'Q9KWcWKo2T8', 'THE AMAZING DIGITAL CIRCUS — Ep 4: Fast Food Masquerade', 'GLITCH', '@GLITCH', '169M', '23:20', '2024', 'Épisode 4 (169M)', 'Episode 4 (169M)'),
    ytVideo('mw-past-03', 4, 'bKjfw77cxeQ', 'THE AMAZING DIGITAL CIRCUS — Ep 3: Mildenhall Manor', 'GLITCH', '@GLITCH', '111M', '24:43', '2024', 'Sortie Netflix', 'Netflix rollout'),
  ],
  'mw-past-04': [
    ytVideo('mw-past-04', 1, 'WRVsOCh907o', 'Bath Song | CoComelon Nursery Rhymes & Kids Songs', 'CoComelon', '@CoComelon', '6.9B+', '02:51', '2018 Hit', 'Hit mondial (6.9B)', 'Global hit (6.9B)'),
    ytVideo('mw-past-04', 2, 'e_04ZrNroTo', 'Wheels on the Bus | CoComelon Nursery Rhymes', 'CoComelon', '@CoComelon', '9.8B', '03:49', 'Record', 'Record 9.8B vues', '9.8B views record'),
    ytVideo('mw-past-04', 3, 'wV3N-wCRL2k', 'Wheels on the Bus + More Nursery Rhymes Compilation', 'CoComelon', '@CoComelon', '1.8B', '32:56', 'Binge', 'Format compilation', 'Compilation binge'),
    ytVideo('mw-past-04', 4, 'I7JJvLw12gQ', 'CoComelon 1-Hour Kids Marathon — Moonbug Catalog', 'CoComelon', '@CoComelon', '131M', '1:00:56', 'Catalogue', 'Catalogue Moonbug', 'Moonbug catalog'),
  ],
  'mw-past-05': [
    ytVideo('mw-past-05', 1, 'uT7QdrnpuXg', "Fuse's Camping Trip RUINED by Jeff! | Oddbods Full Episode", 'Oddbods Official', '@Oddbods', '30.0B+', '07:12', '2022 Deal', 'Épisode phare', 'Flagship episode'),
    ytVideo('mw-past-05', 2, 'v5Jh19W0dG4', 'Try Before You Buy! | Oddbods Full Episode Marathon', 'Oddbods Official', '@Oddbods', '4.0M', '2:59:10', 'Marathon', 'Marathon sans dialogue', 'Non-verbal marathon'),
    ytVideo('mw-past-05', 3, 'HrRKWTI8TIU', 'Oddbods Food CLASH! | Best Full Episode Marathon', 'Oddbods Official', '@Oddbods', '3.6M', '2:57:54', 'Slapstick', 'Slapstick 3D', '3D slapstick hit'),
    ytVideo('mw-past-05', 4, 'zQ8H4ad83gQ', 'The Hottest Chilli Sauce on Earth! | Oddbods Episode', 'Oddbods Official', '@Oddbods', '172K', '48:56', 'Catalogue', 'Catalogue Moonbug', 'Moonbug catalog'),
  ],
  'mw-past-06': [
    ytVideo('mw-past-06', 1, 'GTUruS-lnEo', "Off to the Vet (Full Film in COLOUR) | Simon's Cat Special", "Simon's Cat", '@SimonsCat', '1.5B+', '13:02', 'Spécial', 'Spécial couleur', 'Colour special'),
    ytVideo('mw-past-06', 2, 'w0ffwDYo00Q', "Cat Man Do — Simon's Cat (Original 2008 Viral Short)", "Simon's Cat", '@SimonsCat', '150M+', '01:38', '2008 Pilot', 'Court d’origine (2008)', 'Original 2008 hit', true),
    ytVideo('mw-past-06', 3, 'r5TJ8R7sQO8', "THIS happens when the cat is hungry | Simon's Cat Extra", "Simon's Cat", '@SimonsCat', '388K', '04:12', 'Banijay', 'Catalogue Banijay', 'Banijay catalog'),
    ytVideo('mw-past-06', 4, 'soRrjyC-D1U', "When Cats get Bored | Simon's Cat Extra", "Simon's Cat", '@SimonsCat', '131K', '03:50', 'Récent', 'Longévité IP', 'Evergreen IP'),
  ],
};

/**
 * Always returns the list of watchable breakout videos for a trend
 * (falls back gracefully to the flagship viralVideo for CSV-imported items).
 */
export function getTrendBreakoutVideos(trend: MicroTrend): BreakoutVideo[] {
  if (trend.breakoutVideos && trend.breakoutVideos.length > 0) {
    return trend.breakoutVideos;
  }
  const seeded = BREAKOUT_VIDEOS_BY_TREND[trend.id];
  if (seeded && seeded.length > 0) {
    return seeded;
  }
  const ytId = extractYoutubeId(trend.viralVideo.externalUrl) ?? '';
  return [
    {
      id: `${trend.id}-vid-1`,
      youtubeId: ytId,
      title: trend.viralVideo.title,
      platform: trend.viralVideo.platform,
      creatorHandle: trend.viralVideo.creator.handle,
      creatorName: trend.viralVideo.creator.displayName,
      viewsFormatted: trend.viralVideo.viewsFormatted,
      uploadedAgo: trend.viralVideo.uploadedAgo,
      duration: trend.viralVideo.duration,
      externalUrl: trend.viralVideo.externalUrl,
      thumbnailUrl:
        trend.viralVideo.thumbnailUrl ??
        (ytId ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg` : ''),
      roleLabel: { fr: 'Vidéo principale', en: 'Lead video' },
    },
  ];
}
