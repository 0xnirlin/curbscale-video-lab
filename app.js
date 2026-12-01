/* ==========================================================================
   CurbScale Content Lab — 27 Dual-Verified Short-Form Reels Controller
   5 Tracks: Raw Boomer (3) · ScreenRec V4 (5) · Famous Lawns (5) · Core Viral (4) · 10 IG Viral (10)
   ========================================================================== */

const VIDEOS = [
  // =========================================================================
  // TRACK E — Raw Unpolished Boomer-Native Reels (FEATURED TOP)
  // =========================================================================
  {
    id: 'track-e-1',
    track: 'track-e',
    trackLabel: 'Track E · Raw Boomer 1',
    shortCode: 'RAW1',
    badge: 'Phone Filming Laptop',
    audioBadge: '58yo Neighbor VO · Zero Music',
    audience: 'homeowner',
    audienceLabel: 'Homeowner',
    hook: 'My lawn guy quoted 9,307 sq ft... free site showed my grass is 5,103',
    highlight: '5,103',
    whyViral: 'Handheld iPhone filming a real laptop on an oak kitchen table — zero music, zero motion graphics, 100% organic Facebook/Reels trust for 45–68yo homeowners.',
    proofChip: '9,307 -> 5,103 sq ft (-45%) · $50–$56 vs $66–$83',
    duration: '22.5s',
    resolution: '1080×1920',
    size: '19.3 MB',
    src: 'media/raw1_boomer_monitor_phone_filmed.mp4',
    poster: 'posters/raw1_boomer_monitor_phone_filmed.jpg',
    qaSrc: 'qa/raw1_boomer_monitor_phone_filmed_qa_strip.jpg',
    qaTitle: 'RAW1 — Phone Filming Laptop QA Strip',
    qaDesc: 'Handheld kitchen-table laptop capture showing live 9,307 -> 5,103 sq ft cutout math and dead-center native white sticker.',
    zoomSrc: 'qa/raw1_boomer_monitor_phone_filmed_detail_zoom.png',
    zoomLabel: 'Detail Zoom',
    zoomTitle: 'RAW1 — Phone Filming Laptop Detail Zoom',
    zoomDesc: 'Full-resolution verification of laptop bezel realism, live CurbScale numbers, and zero warning toasts.',
    caption: `Lawn guy quoted my yard at 9,307 sq ft like the roof and driveway need mowing too\n\nPulled it up on curbscale.com/measure before writing a check, traced the fence line and cut out the house, driveway, and back patio. Actual grass came out to 5,103 sq ft (45% was concrete and roof). Brought the quote down to $50-$56 instead of $66-$83\n\nFree to check your own address, no signup needed`
  },
  {
    id: 'track-e-2',
    track: 'track-e',
    trackLabel: 'Track E · Raw Boomer 2',
    shortCode: 'RAW2',
    badge: '58yo Veteran Pickup',
    audioBadge: 'Omni Flash 1.2 Native · Zero Music',
    audience: 'contractor',
    audienceLabel: 'Contractor',
    hook: '22 years mowing lawns... stopped driving out for free quotes',
    highlight: '22 years mowing lawns...',
    whyViral: 'Unfiltered 58-year-old lawn veteran speaking straight from an old pickup cab with clipboard & Stanley thermos — instant blue-collar credibility, zero ad sheen.',
    proofChip: 'Omni Flash 1.2 Native Speech · Solo $49/mo flat · 30s cab quote',
    duration: '22.0s',
    resolution: '1080×1920',
    size: '22.8 MB',
    src: 'media/raw2_boomer_truck_rant_omni.mp4',
    poster: 'posters/raw2_boomer_truck_rant_omni.jpg',
    qaSrc: 'qa/raw2_boomer_truck_rant_omni_qa_strip.jpg',
    qaTitle: 'RAW2 — 58yo Veteran Pickup QA Strip',
    qaDesc: 'Omni Flash 1.2 native-speech pickup cab segments bridged with zero-toast live CurbScale takeoff and Solo $49/mo proof.',
    zoomSrc: 'qa/raw2_boomer_truck_rant_omni_detail_zoom.png',
    zoomLabel: 'Detail Zoom',
    zoomTitle: 'RAW2 — 58yo Veteran Pickup Detail Zoom',
    zoomDesc: 'Close-up verification of natural skin/cab authenticity, live cutout math, and dead-center Boomer sticker legibility.',
    caption: `22 years cutting grass and I used to waste half my week driving out to measure yards for folks who never texted back.\n\nNow I pull the property up from the truck on CurbScale, cut out the roof and driveway, and text the price in 30 seconds.\n\nSolo is $49/mo flat (Growth $99/mo) with a 14-day no-card free trial at curbscale.com/measure`
  },
  {
    id: 'track-e-3',
    track: 'track-e',
    trackLabel: 'Track E · Raw Boomer 3',
    shortCode: 'RAW3',
    badge: '61yo Kitchen Warning',
    audioBadge: 'Omni Flash 1.2 Native · Zero Music',
    audience: 'homeowner',
    audienceLabel: 'Homeowner',
    hook: 'Check your yard before paying a landscaper this spring',
    highlight: 'Check your yard',
    whyViral: '61-year-old neighbor with a morning coffee mug warning folks how he dodged a $1,500 16-yard mulch bid when his beds only held 5.5 cu yds ($523 installed).',
    proofChip: '16 yds ($1,500+) vs 5.5 cu yds ($523) · 542 sq ft beds',
    duration: '22.9s',
    resolution: '1080×1920',
    size: '22.9 MB',
    src: 'media/raw3_boomer_kitchen_coffee_tip.mp4',
    poster: 'posters/raw3_boomer_kitchen_coffee_tip.jpg',
    qaSrc: 'qa/raw3_boomer_kitchen_coffee_tip_qa_strip.jpg',
    qaTitle: 'RAW3 — 61yo Kitchen Coffee Warning QA Strip',
    qaDesc: 'Omni Flash 1.2 kitchen-table neighbor warning + live 3-bed Commercial Layers mulch takeoff (542 sq ft = 5.5 cu yds @ 3").',
    zoomSrc: 'qa/raw3_boomer_kitchen_coffee_tip_detail_zoom.png',
    zoomLabel: 'Detail Zoom',
    zoomTitle: 'RAW3 — 61yo Kitchen Warning Detail Zoom',
    zoomDesc: 'Full-resolution verification of natural kitchen realism, live 5.5 cu yds ($523) takeoff, and zero music compliance.',
    caption: `Almost signed a spring mulch quote for 16 yards, over $1,500. Pulled my house up free on CurbScale and traced the three front beds myself. 542 sq ft total. That comes out to 5.5 cubic yards at 3 inches, around $523 installed. Worth checking your own yard free before you hand over a deposit: curbscale.com/measure`
  },

  // =========================================================================
  // TRACK A — 5-Hook Center-Slapped Full-Bleed ScreenRec (V4)
  // =========================================================================
  {
    id: 'track-a-1',
    track: 'track-a',
    trackLabel: 'Track A · ScreenRec V4',
    shortCode: 'A1',
    badge: 'Hook 1',
    audience: 'homeowner',
    audienceLabel: 'Homeowner',
    metaPill: 'V4 · Center-Slapped',
    hook: 'Got quoted for 9,307 sq ft of lawn. Actual grass was 5,103.',
    highlight: '5,103',
    angle: 'Homeowner overcharge — gross property lot quote vs actual mowable grass after cutouts.',
    proofChip: '9,307 -> 5,103 sq ft (-45%)',
    duration: '24.5s',
    resolution: '1080×1920',
    size: '5.8 MB',
    src: 'media/01_hook_homeowner_overcharge.mp4',
    poster: 'posters/01_hook_homeowner_overcharge.jpg',
    qaSrc: 'qa/all_5_hooks_comparison.jpg',
    qaTitle: 'Track A V4 — All 5 Center-Slapped Hooks',
    qaDesc: 'Side-by-side verification of dead-center Boomer-readable white stickers and zero dark bottom pills across Hooks 1–5.',
    caption: `Pulled up this house on CurbScale to see what a rough lot quote actually bills you for. Full boundary came out to 9,307 sq ft, and cutting out the roof and driveway dropped real grass to 5,103 sq ft.\n\nCheck your own yard free at curbscale.com/measure.`
  },
  {
    id: 'track-a-2',
    track: 'track-a',
    trackLabel: 'Track A · ScreenRec V4',
    shortCode: 'A2',
    badge: 'Hook 2',
    audience: 'homeowner',
    audienceLabel: 'Homeowner',
    metaPill: 'V4 · Center-Slapped',
    hook: '45% of this lawn quote was the roof and driveway.',
    highlight: '45%',
    angle: 'Homeowner hidden trap — billable share quietly eaten by non-turf structures.',
    proofChip: '4,203 sq ft non-grass removed',
    duration: '24.5s',
    resolution: '1080×1920',
    size: '5.9 MB',
    src: 'media/02_hook_homeowner_roof_driveway.mp4',
    poster: 'posters/02_hook_homeowner_roof_driveway.jpg',
    qaSrc: 'qa/all_5_hooks_comparison.jpg',
    qaTitle: 'Track A V4 — All 5 Center-Slapped Hooks',
    qaDesc: 'Side-by-side verification of dead-center Boomer-readable white stickers and zero dark bottom pills across Hooks 1–5.',
    caption: `Half the lawn quotes homeowners get just trace the whole lot and call it grass. Subtracting the house, driveway, and patio here dropped billable area by 45%.`
  },
  {
    id: 'track-a-3',
    track: 'track-a',
    trackLabel: 'Track A · ScreenRec V4',
    shortCode: 'A3',
    badge: 'Hook 3',
    audience: 'contractor',
    audienceLabel: 'Contractor',
    metaPill: 'V4 · Center-Slapped',
    hook: 'Quoting clients in 30 seconds without ever visiting their house',
    highlight: '30 seconds',
    angle: 'Provider no-drive speed — remote aerial quoting from desk or truck cab.',
    proofChip: '$50–$56/wk ballpark in <30s',
    duration: '24.5s',
    resolution: '1080×1920',
    size: '5.8 MB',
    src: 'media/03_hook_contractor_30sec_quote.mp4',
    poster: 'posters/03_hook_contractor_30sec_quote.jpg',
    qaSrc: 'qa/master_contact_sheet.jpg',
    qaTitle: 'Track A V4 — 16-Frame Master Contact Sheet',
    qaDesc: 'Full 24.5s takeoff progression with center-slapped native white sticker and zero dark beat pills.',
    caption: `Typed the address, sharpened the aerial view, traced the lawn, and subtracted the roof and driveway. Had a $50-$56 weekly ballpark in under a minute from a desk.\n\n14-day trial at curbscale.com/measure, no card.`
  },
  {
    id: 'track-a-4',
    track: 'track-a',
    trackLabel: 'Track A · ScreenRec V4',
    shortCode: 'A4',
    badge: 'Hook 4',
    audience: 'contractor',
    audienceLabel: 'Contractor',
    metaPill: 'V4 · Center-Slapped',
    hook: 'Stopped driving 10 hrs/week for free estimates that ghost me',
    highlight: '10 hrs/week',
    angle: 'Provider windshield time — eliminating unpaid drives for tire-kickers.',
    proofChip: 'Pre-qualify remotely before rolling a truck',
    duration: '24.5s',
    resolution: '1080×1920',
    size: '5.8 MB',
    src: 'media/04_hook_contractor_windshield_time.mp4',
    poster: 'posters/04_hook_contractor_windshield_time.jpg',
    qaSrc: 'qa/avatar_pip_zoom_qa.jpg',
    qaTitle: 'Track A V4 — Omni Flash 1.2 PiP Zoom QA',
    qaDesc: 'High-zoom inspection of the silent square webcam PiP overlay and edge polish.',
    caption: `Driving across town just to wheel a yard for a homeowner who ghosts your text kills a whole Tuesday. Pull net mowable square footage from aerial view first and only roll a truck once they like the ballpark.`
  },
  {
    id: 'track-a-5',
    track: 'track-a',
    trackLabel: 'Track A · ScreenRec V4',
    shortCode: 'A5',
    badge: 'Hook 5',
    audience: 'contractor',
    audienceLabel: 'Contractor',
    metaPill: 'V4 · Center-Slapped',
    hook: 'Measuring lawns, driveways & snow lots flat-rate instead of paying per address',
    highlight: 'flat-rate',
    angle: 'Provider per-address fee fatigue across multi-trade exterior bids.',
    proofChip: 'Solo $49/mo · $0/search · -0.53% benchmark',
    duration: '24.5s',
    resolution: '1080×1920',
    size: '5.8 MB',
    src: 'media/05_hook_contractor_flat_rate.mp4',
    poster: 'posters/05_hook_contractor_flat_rate.jpg',
    qaSrc: 'qa/master_contact_sheet.jpg',
    qaTitle: 'Track A V4 — 16-Frame Master Contact Sheet',
    qaDesc: 'Full 24.5s V4 master recording timeline audit.',
    caption: `Paying per property report gets ugly once spring quote requests stack up. CurbScale is flat-rate from $49/mo on Solo ($19/mo Hibernate off-season) across lawns, driveways, snow lots, and PDF plans. Benchmarked at -0.53% on the White House South Lawn.\n\nFree 14-day trial at curbscale.com/measure.`
  },

  // =========================================================================
  // TRACK B — 5 Famous Lawns · 5 Distinct Audios & Visual Formats
  // =========================================================================
  {
    id: 'track-b-1',
    track: 'track-b',
    trackLabel: 'Track B · Famous Lawn 1',
    shortCode: 'FL1',
    badge: 'Odometer Reveal',
    audioBadge: 'Liam VO · Pulse Bed',
    audience: 'homeowner',
    audienceLabel: 'Homeowner',
    hook: 'How much to mow the entire White House South Lawn?',
    highlight: 'White House South Lawn?',
    whyViral: 'Full 8.48-acre fence-to-fence trace subtracting fountain, circular drive, and tennis court -> rolling $2,600–$3,309/wk odometer.',
    proofChip: '369,294 sq ft (8.48 ac) · $2,600–$3,309/wk · 3 cutouts',
    duration: '21.9s',
    resolution: '1080×1920',
    size: '19.2 MB',
    src: 'media/fl1_white_house_south_lawn.mp4',
    poster: 'posters/fl1_white_house_south_lawn.jpg',
    qaSrc: 'qa/fl1_white_house_south_lawn_qa_strip.jpg',
    qaTitle: 'FL1 — White House South Lawn QA Strip',
    qaDesc: 'Full 403,817 gross -> 369,294 net sq ft live CurbScale trace, 3 cutouts, and weekly odometer timeline.',
    zoomSrc: 'qa/fl1_white_house_south_lawn_polygon_zoom.png',
    zoomLabel: 'Polygon Zoom',
    zoomTitle: 'FL1 — White House South Lawn Polygon Zoom',
    zoomDesc: 'Full-resolution edge accuracy check on the South Executive Ave perimeter and 3 cutouts.',
    caption: `Measured the full White House South Lawn right from the browser on curbscale.com/measure.\n\nGross area inside the South Executive Ave fence came in at 403,817 sq ft. Subtracted the South Lawn fountain (-6,716 sq ft), the paved circular drive (-21,562 sq ft), and the tennis court (-6,245 sq ft).\n\nNet mowable grass: 369,294 sq ft (8.48 acres). At $8 per 1,000 sq ft weekly, CurbScale quotes $2,600 to $3,309 per cut, plus 30 bags of fertilizer on the commercial takeoff.\n\nTry any address free at curbscale.com/measure. Which famous lawn should we measure next?\n\n#lawncare #landscaping #curbscale #whitehouse #lawnmowing #commercialmowing`
  },
  {
    id: 'track-b-2',
    track: 'track-b',
    trackLabel: 'Track B · Famous Lawn 2',
    shortCode: 'FL2',
    badge: 'Broadcast Telemetry',
    audioBadge: 'Roger VO · Broadcast',
    audience: 'homeowner',
    audienceLabel: 'Homeowner',
    hook: 'Measuring Lambeau Field end zone to end zone live from the browser',
    highlight: 'Lambeau Field',
    whyViral: 'Sports-broadcast HUD + 0.42% geodesic accuracy vs NFL regulation triggers instant NFL fan tags and stadium nominations.',
    proofChip: '57,842 sq ft (+0.42% vs reg) · $407–$518/cut',
    duration: '21.9s',
    resolution: '1080×1920',
    size: '9.4 MB',
    src: 'media/fl2_lambeau_field_nfl.mp4',
    poster: 'posters/fl2_lambeau_field_nfl.jpg',
    qaSrc: 'qa/fl2_lambeau_field_nfl_qa_strip.jpg',
    qaTitle: 'FL2 — Lambeau Field NFL QA Strip',
    qaDesc: 'Live 1265 Lombardi Ave trace, NFL broadcast telemetry HUD, and $407–$518 weekly commercial quote.',
    zoomSrc: 'qa/fl2_lambeau_field_nfl_polygon_zoom.png',
    zoomLabel: 'Polygon Zoom',
    zoomTitle: 'FL2 — Lambeau Field Polygon Zoom',
    zoomDesc: '1:1 full-resolution check of all four end-zone corner pins (57,842 vs 57,600 sq ft regulation).',
    caption: `Measured Lambeau Field live from 1265 Lombardi Ave in Green Bay on curbscale.com/measure.\n\nAll four corners end zone to end zone came back at 57,842 sq ft (1.33 acres), within 0.42% of the 57,600 sq ft regulation field. At standard $8 per 1k sq ft commercial rates, a weekly mow quotes out at $407 to $518 a cut and takes 232 lbs of fertilizer.\n\nTag an NFL fan. Which stadium should we measure next?\n\n#lambeaufield #greenbaypackers #lawncare #landscaping #nfl #curbscale`
  },
  {
    id: 'track-b-3',
    track: 'track-b',
    trackLabel: 'Track B · Famous Lawn 3',
    shortCode: 'FL3',
    badge: '6-Cutout ASMR',
    audioBadge: 'Zero-VO ASMR · Lo-Fi',
    audience: 'homeowner',
    audienceLabel: 'Homeowner',
    hook: 'Measuring Central Park’s Great Lawn minus all 6 baseball infields',
    highlight: '6 baseball infields',
    whyViral: 'Zero-VO tactile click ASMR + lo-fi groove punching out all 6 dirt baseball diamonds cleanly creates hypnotic loop-rewatch value.',
    proofChip: '503,360 sq ft (11.56 ac) · 6 dirt cutouts · $2,215–$2,819/wk',
    duration: '20.0s',
    resolution: '1080×1920',
    size: '21.1 MB',
    src: 'media/fl3_central_park_great_lawn.mp4',
    poster: 'posters/fl3_central_park_great_lawn.jpg',
    qaSrc: 'qa/fl3_central_park_great_lawn_qa_strip.jpg',
    qaTitle: 'FL3 — Central Park Great Lawn QA Strip',
    qaDesc: '555,446 gross oval minus 6 dirt infields (-52,086 sq ft) = 503,360 sq ft net grass.',
    zoomSrc: 'qa/fl3_central_park_great_lawn_polygon_zoom.png',
    zoomLabel: 'Polygon Zoom',
    zoomTitle: 'FL3 — Central Park Great Lawn Polygon Zoom',
    zoomDesc: 'Full-resolution edge inspection of all 6 baseball dirt infield cutouts inside the Great Lawn oval.',
    caption: `Measured Central Park's Great Lawn live on CurbScale.\n\nThe full oval came in at 555,446 sq ft. Cut out all 6 baseball dirt infields (-52,086 sq ft) and you're left with 503,360 sq ft of actual grass, or 11.56 acres.\n\nAt $5 per 1,000 sq ft for a commercial NYC crew, one weekly cut lands between $2,215 and $2,819.\n\nDrop the next NYC landmark you want measured below.\n\n#centralpark #nyc #lawncare #landscaping #curbscale`
  },
  {
    id: 'track-b-4',
    track: 'track-b',
    trackLabel: 'Track B · Famous Lawn 4',
    shortCode: 'FL4',
    badge: 'Paper Receipt Print',
    audioBadge: 'Jessica VO · Editorial',
    audience: 'homeowner',
    audienceLabel: 'Homeowner',
    hook: 'What it costs to mow America’s largest private home: Biltmore Estate',
    highlight: 'Biltmore Estate',
    whyViral: 'Crisp female editorial narration + thermal-paper invoice printing out $22,976/yr stops mansion-curiosity scrollers cold.',
    proofChip: '89,734 sq ft (2.06 ac) · $632–$804/cut · $22,976/yr',
    duration: '21.9s',
    resolution: '1080×1920',
    size: '9.8 MB',
    src: 'media/fl4_biltmore_estate_mansion.mp4',
    poster: 'posters/fl4_biltmore_estate_mansion.jpg',
    qaSrc: 'qa/fl4_biltmore_estate_mansion_qa_strip.jpg',
    qaTitle: 'FL4 — Biltmore Estate Mansion QA Strip',
    qaDesc: 'Front esplanade trace (94,553 gross - 4,818 fountain = 89,734 net sq ft) + printed paper receipt reveal.',
    zoomSrc: 'qa/fl4_biltmore_estate_mansion_polygon_zoom.png',
    zoomLabel: 'Polygon Zoom',
    zoomTitle: 'FL4 — Biltmore Estate Polygon Zoom',
    zoomDesc: 'Full-resolution alignment check on the front esplanade turf and central reflecting fountain cutout.',
    caption: `Pulled up Biltmore House in Asheville on curbscale.com/measure to see what mowing the front esplanade lawn actually costs.\n\nGross lawn came to 94,553 sq ft. Cutting out the central reflecting fountain took off 4,818 sq ft, leaving 89,734 net sq ft (2.06 acres, roughly 35 passes on a 60-inch deck).\n\nAt standard commercial mowing rates that quotes $632 to $804 a visit, or about $22,976 over a 32-cut Asheville season.\n\nDrop the next famous house or estate you want measured below`
  },
  {
    id: 'track-b-5',
    track: 'track-b',
    trackLabel: 'Track B · Famous Lawn 5',
    shortCode: 'FL5',
    badge: 'Interactive Trivia Quiz',
    audioBadge: 'Adam VO · Quiz Stings',
    audience: 'homeowner',
    audienceLabel: 'Homeowner',
    hook: 'Guess how much it costs to mow Dodger Stadium (A, B, or C)',
    highlight: 'Dodger Stadium',
    whyViral: '3-option A/B/C countdown quiz forces viewers to lock in a guess before 3 dirt cutouts reveal 88,826 net sq ft -> massive comment replies.',
    proofChip: '88,826 sq ft (2.04 ac) · 3 dirt cutouts · $625–$796/wk',
    duration: '21.8s',
    resolution: '1080×1920',
    size: '11.6 MB',
    src: 'media/fl5_dodger_stadium_mlb.mp4',
    poster: 'posters/fl5_dodger_stadium_mlb.jpg',
    qaSrc: 'qa/fl5_dodger_stadium_mlb_qa_strip.jpg',
    qaTitle: 'FL5 — Dodger Stadium MLB QA Strip',
    qaDesc: '100,759 gross inside warning track minus 11,933 dirt cutouts = 88,826 sq ft + A/B/C trivia reveal.',
    zoomSrc: 'qa/fl5_dodger_stadium_mlb_polygon_zoom.png',
    zoomLabel: 'Polygon Zoom',
    zoomTitle: 'FL5 — Dodger Stadium Polygon Zoom',
    zoomDesc: 'Full-resolution polygon audit on warning track perimeter, infield arc, basepaths, and mound cutouts.',
    caption: `Most people guess way higher on Dodger Stadium until you pull out the infield dirt.\n\nTraced 1000 Vin Scully Ave live on CurbScale: 100,759 sq ft inside the warning track, minus 11,933 sq ft for the infield arc, basepaths, home plate, and pitcher's mound. That leaves 88,826 sq ft (2.04 acres) of actual mowable grass, which quotes at $625 to $796 a week on standard $8/1k sq ft commercial rates.\n\nDid you guess right? Drop A, B, or C below, or test your own yard free at curbscale.com/measure`
  },

  // =========================================================================
  // TRACK C — 4 Core High-Ceiling Viral Engines (Polished & Re-Verified)
  // =========================================================================
  {
    id: 'track-c-1',
    track: 'track-c',
    trackLabel: 'Track C · Core Viral 1',
    shortCode: 'VF2',
    badge: 'iMessage Drama',
    audience: 'homeowner',
    audienceLabel: 'Homeowner',
    metaPill: 'Zero-VO · iOS SFX',
    hook: 'He quoted me for 9,307 sq ft of grass. So I checked his math.',
    highlight: 'checked his math.',
    whyViral: 'Native iOS Messages bypasses ad-blindness in <0.5s, cuts to live cutout proof, and lands on the silent "Read" ghosting punchline.',
    proofChip: '45% Cutout Receipt · 9,307 -> 5,103 sq ft',
    duration: '19.7s',
    resolution: '1080×1920',
    size: '4.2 MB',
    src: 'media/vf2_imessage_exposed.mp4',
    poster: 'posters/vf2_imessage_exposed.jpg',
    qaSrc: 'qa/vf2_qa_strip.jpg',
    qaTitle: 'VF2 — iMessage Overcharge Drama QA Strip',
    qaDesc: 'Pixel-accurate iOS thread, live CurbScale roof+driveway subtraction, attachment drop, typing bubble, and Read receipt.',
    caption: `Guy quoted 9,300 sq ft for a yard with 5,103 sq ft of actual grass. Almost half the bill was my roof, driveway, and back patio.\n\nChecked it myself in 20 seconds on curbscale.com/measure before paying $165 a week. Free to run your own address`
  },
  {
    id: 'track-c-2',
    track: 'track-c',
    trackLabel: 'Track C · Core Viral 2',
    shortCode: 'VF3',
    badge: '6 AM Truck UGC',
    audience: 'contractor',
    audienceLabel: 'Contractor',
    metaPill: 'Omni Flash 1.2 Voice',
    hook: 'Stopped doing free in-person estimates and doubled my close rate',
    highlight: 'doubled my close rate',
    whyViral: 'Raw 6 AM pickup cab confession with zero music triggers instant blue-collar peer trust and a polarizing "fight me" comment war.',
    proofChip: 'Omni Flash 1.2 Native Voice · $99/mo flat',
    duration: '24.5s',
    resolution: '1080×1920',
    size: '17.3 MB',
    src: 'media/vf3_truck_cab_ugc.mp4',
    poster: 'posters/vf3_truck_cab_ugc.jpg',
    qaSrc: 'qa/vf3_qa_strip.jpg',
    qaTitle: 'VF3 — Raw 6 AM Truck-Cab UGC QA Strip',
    qaDesc: 'Omni Flash 1.2 lip-synced truck cab opening & closing shots bridged with zero-toast live takeoff B-roll.',
    caption: `Spent three summers burning gas and two hours a day driving to free estimates where half the people ghosted anyway. Now I measure the yard from the cab on CurbScale and text the range before the next guy checks his voicemail.\n\nSolo starts at $49/mo and Growth is $99/mo flat with a 14-day no-card trial at curbscale.com/measure.`
  },
  {
    id: 'track-c-3',
    track: 'track-c',
    trackLabel: 'Track C · Core Viral 3',
    shortCode: 'VF4',
    badge: '6-Layer ASMR Loop',
    audience: 'contractor',
    audienceLabel: 'Contractor',
    metaPill: 'Zero-VO · Dry Foley',
    hook: 'Turning a blurry satellite photo into a full commercial bid in 18 seconds',
    highlight: 'full commercial bid',
    whyViral: 'Vision HD blur-to-sharp SNAP + dry tactile click foley painting all 6 color-coded trade layers into a seamless rewatch loop.',
    proofChip: '$8,731 6-Layer ASMR · Lawn/Cut/Drive/Mulch/Walk/Curb',
    duration: '18.5s',
    resolution: '1080×1920',
    size: '3.7 MB',
    src: 'media/vf4_commercial_asmr.mp4',
    poster: 'posters/vf4_commercial_asmr.jpg',
    qaSrc: 'qa/vf4_qa_strip.jpg',
    qaTitle: 'VF4 — 6-Layer Commercial ASMR QA Strip',
    qaDesc: 'Vision HD sharpen snap through all 6 CurbScale layers (17,388 gross -> 10,646 net + mulch cu yds + curbing linear ft + $8,731 bid).',
    caption: `Turn sound on for the clicks. One aerial pass on CurbScale with Commercial Layers turned on gives you net grass, driveway sq ft, mulch beds in cubic yards, sidewalks, and curbing in linear feet without switching tabs. Free to test on any property at curbscale.com/measure.`
  },
  {
    id: 'track-c-4',
    track: 'track-c',
    trackLabel: 'Track C · Core Viral 4',
    shortCode: 'VF5',
    badge: '50/50 Speed Race',
    audience: 'contractor',
    audienceLabel: 'Contractor',
    metaPill: 'Split-Screen Race',
    hook: 'Old Way vs CurbScale: measuring one job',
    highlight: 'Old Way vs CurbScale',
    whyViral: 'Dual-anchor 50/50 split-screen race locks eyes onto both timers as CurbScale finishes at 0:18 ($0/search) while Old Way burns 47:00.',
    proofChip: '0:18 vs 47:00 Race · PDF Beta (-0.11%)',
    duration: '22.0s',
    resolution: '1080×1920',
    size: '23.4 MB',
    src: 'media/vf5_speed_cost_race.mp4',
    poster: 'posters/vf5_speed_cost_race.jpg',
    qaSrc: 'qa/vf5_qa_strip.jpg',
    qaTitle: 'VF5 — 50/50 Speed & Cost Race QA Strip',
    qaDesc: 'Split-screen stopwatch showdown comparing driving/wheeling/metered lookups against CurbScale Auto-measure + Blueprint PDF Beta.',
    caption: `Spending 45 minutes driving to measure one property or paying per-address lookup fees eats your margin before the mower even comes off the trailer. CurbScale measures yards and calibrated PDF plans in seconds for a flat $49 or $99 a month with a 14-day no-card trial at curbscale.com/measure.`
  },

  // =========================================================================
  // TRACK D — 10-Agent Instagram Viral Swarm (VF6–VF15)
  // =========================================================================
  {
    id: 'track-d-6',
    track: 'track-d',
    trackLabel: 'Track D · IG Viral VF6',
    shortCode: 'VF6',
    badge: 'Arrowhead Stadium',
    igLever: 'DM Sends',
    igLeverClass: 'badge-lever-dm',
    audience: 'homeowner',
    audienceLabel: 'Homeowner',
    hook: 'How much to mow Arrowhead Stadium end zone to end zone?',
    highlight: 'Arrowhead Stadium',
    whyViral: 'Instant NFL benchmark proof (+0.73% vs 57,600 sq ft regulation) built around "Send this to your lawn guy" DM shares.',
    proofChip: '58,021 sq ft (+0.73% reg) · $408–$520/cut',
    duration: '19.9s',
    resolution: '1080×1920',
    size: '5.1 MB',
    src: 'media/vf6_football_field_mow.mp4',
    poster: 'posters/vf6_football_field_mow.jpg',
    qaSrc: 'qa/vf6_football_field_mow_qa_strip.jpg',
    qaTitle: 'VF6 — Arrowhead Stadium Mow QA Strip',
    qaDesc: 'Live Arrowhead Stadium trace showing 58,021 sq ft (+0.73% variance) and $408–$520 weekly commercial quote.',
    zoomSrc: 'qa/vf6_football_field_mow_detail_zoom.png',
    zoomLabel: 'Detail Zoom',
    zoomTitle: 'VF6 — Arrowhead Stadium Detail Zoom',
    zoomDesc: 'Full-resolution telemetry panel and end-zone corner pin alignment verification.',
    caption: `Traced Arrowhead Stadium end zone to end zone on CurbScale. Came out to 58,021 sq ft, within 0.73% of regulation 57,600. Standard $8 per 1k weekly rates put it at $408 to $520 a cut. Send this to your lawn guy.`
  },
  {
    id: 'track-d-7',
    track: 'track-d',
    trackLabel: 'Track D · IG Viral VF7',
    shortCode: 'VF7',
    badge: 'HOA $3,800 Audit',
    igLever: 'DM Sends',
    igLeverClass: 'badge-lever-dm',
    audience: 'homeowner',
    audienceLabel: 'Homeowner',
    hook: 'Our HOA pays $3,800/mo for mowing. 58% of the bill wasn’t grass.',
    highlight: '58% of the bill',
    whyViral: 'Silent text-over-video HOA expose triggers instant neighborhood group-chat forwards as pond, 3 roofs, and parking lot vanish.',
    proofChip: '142,324 -> 59,747 sq ft (-58%) · ~$1,912 vs $3,800/mo',
    duration: '18.0s',
    resolution: '1080×1920',
    size: '2.7 MB',
    src: 'media/vf7_hoa_overcharge_audit.mp4',
    poster: 'posters/vf7_hoa_overcharge_audit.jpg',
    qaSrc: 'qa/vf7_hoa_overcharge_audit_qa_strip.jpg',
    qaTitle: 'VF7 — HOA Overcharge Audit QA Strip',
    qaDesc: 'Naperville townhome complex trace subtracting pond, 3 roofs, and asphalt lot (-82,577 sq ft / -58%).',
    zoomSrc: 'qa/vf7_hoa_overcharge_audit_detail_zoom.png',
    zoomLabel: 'Detail Zoom',
    zoomTitle: 'VF7 — HOA Overcharge Detail Zoom',
    zoomDesc: '1:1 full-resolution check of the 5 HOA cutout polygons and live Quick Quote panel.',
    caption: `Half of HOA lawn bids get priced off the full parcel map instead of real grass. Cut out the retention pond, 3 townhome roofs, and asphalt parking lot on CurbScale and 58% of this 142,324 sq ft parcel disappeared. That leaves 59,747 sq ft of actual turf, around $1,912/mo at standard weekly rates instead of $3,800. Send this to your neighborhood chat or check yours free at curbscale.com/measure`
  },
  {
    id: 'track-d-8',
    track: 'track-d',
    trackLabel: 'Track D · IG Viral VF8',
    shortCode: 'VF8',
    badge: 'DIY Weed & Feed',
    igLever: 'Saves',
    igLeverClass: 'badge-lever-save',
    audience: 'homeowner',
    audienceLabel: 'Homeowner',
    hook: 'Stop buying twice as much Weed & Feed off your gross lot size',
    highlight: 'Weed & Feed',
    whyViral: 'Practical Saturday lawn-dad utility cheat code showing exact 21 lbs (1 bag) + 5 gal spray takeoff drives massive Instagram Saves.',
    proofChip: '8,967 -> 5,008 sq ft · 21 lbs (1×50lb bag) · 5 gal mix',
    duration: '22.8s',
    resolution: '1080×1920',
    size: '6.1 MB',
    src: 'media/vf8_diy_fertilizer_cheatcode.mp4',
    poster: 'posters/vf8_diy_fertilizer_cheatcode.jpg',
    qaSrc: 'qa/vf8_diy_fertilizer_cheatcode_qa_strip.jpg',
    qaTitle: 'VF8 — DIY Fertilizer Cheat Code QA Strip',
    qaDesc: 'Live cutout pass dropping 8,967 sq ft lot to 5,008 net turf -> exact 21 lbs fertilizer & 5 gal tank mix.',
    zoomSrc: 'qa/vf8_diy_fertilizer_cheatcode_detail_zoom.png',
    zoomLabel: 'Detail Zoom',
    zoomTitle: 'VF8 — DIY Fertilizer Detail Zoom',
    zoomDesc: 'Full-resolution verification of the Commercial Takeoff granular fertilizer and tank-mix calculation.',
    caption: `Home Depot bag labels go by gross lot size, so you end up overpaying and burning your turf. Traced this 8,967 sq ft lot on CurbScale, cut out the house and driveway, and the real grass came out to 5,008 sq ft. That takes 21 lbs (one 50 lb bag) and 5 gal of tank mix. Check yours free at curbscale.com/measure before Saturday.`
  },
  {
    id: 'track-d-9',
    track: 'track-d',
    trackLabel: 'Track D · IG Viral VF9',
    shortCode: 'VF9',
    badge: 'Husband Acre Humble',
    igLever: 'DM Sends',
    igLeverClass: 'badge-lever-dm',
    audience: 'homeowner',
    audienceLabel: 'Homeowner',
    hook: 'My husband tells everyone he mows half an acre. Actual grass: 0.12.',
    highlight: '0.12.',
    whyViral: 'Relatable spouse comedy + live sq-ft-to-acres toggle exposing 0.50 ac bragging as 0.12 ac sparks explosive wife-to-husband DM sends.',
    proofChip: '0.50 ac claimed -> 0.12 ac real (5,103 sq ft)',
    duration: '16.5s',
    resolution: '1080×1920',
    size: '13.7 MB',
    src: 'media/vf9_husband_acre_humble.mp4',
    poster: 'posters/vf9_husband_acre_humble.jpg',
    qaSrc: 'qa/vf9_husband_acre_humble_qa_strip.jpg',
    qaTitle: 'VF9 — Husband Acre Humble QA Strip',
    qaDesc: 'Omni Flash 1.2 comedy hook + live CurbScale ac unit toggle revealing 0.12 acres + silent cricket sting.',
    zoomSrc: 'qa/vf9_husband_acre_humble_detail_zoom.png',
    zoomLabel: 'Detail Zoom',
    zoomTitle: 'VF9 — Husband Acre Humble Detail Zoom',
    zoomDesc: 'Full-resolution check of the live "ac" unit toggle showing 0.12 acres net mowable grass.',
    caption: `Every guy with a push mower adds at least a quarter acre when talking to his neighbors. Traced our actual grass on curbscale.com/measure after cutting out the house and driveway and it came out to 0.12 acres (5,103 sq ft). Send this to your husband before Saturday`
  },
  {
    id: 'track-d-10',
    track: 'track-d',
    trackLabel: 'Track D · IG Viral VF10',
    shortCode: 'VF10',
    badge: 'Fence Quote Shock',
    igLever: 'Saves',
    igLeverClass: 'badge-lever-save',
    audience: 'homeowner',
    audienceLabel: 'Homeowner',
    hook: 'Quoted $9,400 for a backyard fence — actual math came to $6,757',
    highlight: '$6,757',
    whyViral: 'Live Fence Line tool auto-computes 178 linear ft, 24 posts, 23 sections, and 48 bags of concrete — instant Bookmark before signing a deposit.',
    proofChip: '178 linear ft · 24 posts · 48 bags · $6,757 vs $9,400',
    duration: '21.1s',
    resolution: '1080×1920',
    size: '2.4 MB',
    src: 'media/vf10_fence_quote_shock.mp4',
    poster: 'posters/vf10_fence_quote_shock.jpg',
    qaSrc: 'qa/vf10_fence_quote_shock_qa_strip.jpg',
    qaTitle: 'VF10 — Fence Quote Shock QA Strip',
    qaDesc: 'Olathe, KS 3-sided backyard Fence Line takeoff (69 + 55 + 53 = 178 linear ft, $6,757 BOM).',
    zoomSrc: 'qa/vf10_fence_quote_shock_detail_zoom.png',
    zoomLabel: 'Detail Zoom',
    zoomTitle: 'VF10 — Fence Quote Detail Zoom',
    zoomDesc: 'Full-resolution inspection of the 178 linear ft edge labels and live posts/sections/concrete BOM.',
    caption: `Pulled up the backyard on CurbScale and tapped post to post with the Fence Line tool along three sides. Came out to 178 linear feet, 24 posts, 23 sections, and 48 bags of concrete. At $38 a foot installed that's $6,757, not $9,400. Save this before you sign a fence deposit, free to measure at curbscale.com/measure.`
  },
  {
    id: 'track-d-11',
    track: 'track-d',
    trackLabel: 'Track D · IG Viral VF11',
    shortCode: 'VF11',
    badge: 'Mulch Yardage Trap',
    igLever: 'Saves',
    igLeverClass: 'badge-lever-save',
    audience: 'homeowner',
    audienceLabel: 'Homeowner',
    hook: 'Paid for 16 yards of mulch when my beds only held 5.5 cu yds',
    highlight: '5.5 cu yds',
    whyViral: 'Commercial Layers Mulch tool converts sq ft straight to cubic yards @ 3" depth live — massive spring Saves from homeowners & landscapers.',
    proofChip: '542 sq ft -> 5.5 cu yds @ 3" · $523 takeoff',
    duration: '22.9s',
    resolution: '1080×1920',
    size: '6.4 MB',
    src: 'media/vf11_mulch_yardage_trap.mp4',
    poster: 'posters/vf11_mulch_yardage_trap.jpg',
    qaSrc: 'qa/vf11_mulch_yardage_trap_qa_strip.jpg',
    qaTitle: 'VF11 — Mulch Yardage Trap QA Strip',
    qaDesc: '3 live foundation mulch beds traced (542 sq ft) converting to 5.5 cu yds @ 3" ($523 installed takeoff).',
    zoomSrc: 'qa/vf11_mulch_yardage_trap_detail_zoom.png',
    zoomLabel: 'Detail Zoom',
    zoomTitle: 'VF11 — Mulch Yardage Detail Zoom',
    zoomDesc: 'Full-resolution verification of Mulch / Beds layer polygons and live cubic-yard conversion.',
    caption: `Got burned once paying for 16 yards of bark mulch when our front beds only held 5.5. Toggle Commercial Layers on CurbScale, trace the flower beds, and 542 sq ft converts straight to 5.5 cu yds at 3 inches ($523 installed takeoff). Save this before ordering spring mulch. curbscale.com/measure`
  },
  {
    id: 'track-d-12',
    track: 'track-d',
    trackLabel: 'Track D · IG Viral VF12',
    shortCode: 'VF12',
    badge: 'Driveway Snow Quote',
    igLever: 'Comment War',
    igLeverClass: 'badge-lever-comment',
    audience: 'contractor',
    audienceLabel: 'Contractor',
    hook: 'How snow guys price your driveway in 10 seconds before it snows',
    highlight: '10 seconds',
    whyViral: 'Live Snow preset ($208–$265/push + 8 lbs ice melt) + "What are snow guys charging?" ignites regional pricing debates in comments.',
    proofChip: '4,218 sq ft drive + 769 walk · $208–$265/push · $19/mo Hibernate',
    duration: '25.1s',
    resolution: '1080×1920',
    size: '7.9 MB',
    src: 'media/vf12_driveway_snow_quote.mp4',
    poster: 'posters/vf12_driveway_snow_quote.jpg',
    qaSrc: 'qa/vf12_driveway_snow_quote_qa_strip.jpg',
    qaTitle: 'VF12 — Driveway Snow Quote QA Strip',
    qaDesc: 'Westminster, CO driveway (4,218 sq ft) + sidewalk (769 sq ft) live Snow Quick Quote & ice melt BOM.',
    zoomSrc: 'qa/vf12_driveway_snow_quote_detail_zoom.png',
    zoomLabel: 'Detail Zoom',
    zoomTitle: 'VF12 — Driveway Snow Detail Zoom',
    zoomDesc: 'Full-resolution check of Driveway/Snow + Sidewalks polygons and live $208–$265/push estimate.',
    caption: `What are snow guys charging per push on a 4,218 sq ft driveway this winter? Outlined this Westminster driveway and 769 sq ft front walk on CurbScale in 10 seconds. Quick Quote Snow puts it at $208 to $265 per push plus 8 lbs of walkway ice melt (one 50 lb bag). Solo starts at $49/mo, Growth is $99/mo, and off-season Hibernate drops to $19/mo with a 14-day no-card trial at curbscale.com/measure`
  },
  {
    id: 'track-d-13',
    track: 'track-d',
    trackLabel: 'Track D · IG Viral VF13',
    shortCode: 'VF13',
    badge: 'POV Free-Quote Ghost',
    igLever: 'DM Sends',
    igLeverClass: 'badge-lever-dm',
    audience: 'contractor',
    audienceLabel: 'Contractor',
    hook: 'POV: You drove 45 mins in traffic for a free quote that ghosted you',
    highlight: '45 mins in traffic',
    whyViral: 'Punchy 16.5s truck-cab pain-point loop ("Send this to your crew lead") contrasting 45-min windshield burn against a 30s remote text quote.',
    proofChip: '5,103 sq ft -> $50–$56/wk sent from cab · $49/$99 flat',
    duration: '16.5s',
    resolution: '1080×1920',
    size: '10.0 MB',
    src: 'media/vf13_pov_free_quote_ghost.mp4',
    poster: 'posters/vf13_pov_free_quote_ghost.jpg',
    qaSrc: 'qa/vf13_pov_free_quote_ghost_qa_strip.jpg',
    qaTitle: 'VF13 — POV Free-Quote Ghost QA Strip',
    qaDesc: '16.5s tight truck-cab POV -> zero-toast live 5,103 sq ft quote -> "Quote Sent" punchline.',
    zoomSrc: 'qa/vf13_pov_free_quote_ghost_detail_zoom.png',
    zoomLabel: 'Detail Zoom',
    zoomTitle: 'VF13 — POV Free-Quote Ghost Detail Zoom',
    zoomDesc: 'Full-resolution verification of the live net grass takeoff and $50–$56/wk cab quote card.',
    caption: `Used to burn 45 mins in rush hour traffic just to hand someone a free quote they never texted back on. Now I measure the yard from the truck on CurbScale and send the price before the ice melts.\n\nSolo is $49/mo, Growth is $99/mo, $0 per search, 14-day free trial with no card at curbscale.com/measure\n\nSend this to your crew lead`
  },
  {
    id: 'track-d-14',
    track: 'track-d',
    trackLabel: 'Track D · IG Viral VF14',
    shortCode: 'VF14',
    badge: 'Blueprint PDF Beta',
    igLever: 'Saves',
    igLeverClass: 'badge-lever-save',
    audience: 'contractor',
    audienceLabel: 'Contractor',
    hook: 'Bidding a commercial landscape job before the building even exists',
    highlight: 'before the building',
    whyViral: 'High-ticket commercial estimators immediately bookmark browser 2-point PDF scale calibration (-0.11%) turning site plan A-101 into a $1,478 bid.',
    proofChip: '-0.11% PDF Scale · 8,077 turf + 2,395 parking · $1,478 bid',
    duration: '23.1s',
    resolution: '1080×1920',
    size: '2.5 MB',
    src: 'media/vf14_blueprint_before_built.mp4',
    poster: 'posters/vf14_blueprint_before_built.jpg',
    qaSrc: 'qa/vf14_blueprint_before_built_qa_strip.jpg',
    qaTitle: 'VF14 — Blueprint Before Built QA Strip',
    qaDesc: 'Oak Ridge Office Park Site Plan A-101 2-point 100 ft scale calibration -> multi-surface $1,478 PDF bid.',
    zoomSrc: 'qa/vf14_blueprint_before_built_detail_zoom.png',
    zoomLabel: 'Detail Zoom',
    zoomTitle: 'VF14 — Blueprint PDF Detail Zoom',
    zoomDesc: 'Full-resolution inspection of Blueprint / PDF Beta calibrated scale bar and live multi-trade takeoff.',
    caption: `Satellite maps cannot help you bid a commercial site that is still dirt. Load the architect PDF in CurbScale Blueprint Beta, run a 2-point 100 ft scale check (-0.11% verified benchmark), and trace every surface live.\n\nThis Oak Ridge Office Park plan came out to 8,077 sq ft net turf, 2,395 sq ft parking, 4.0 cu yds mulch, and a $1,478 PDF bid. Solo is $49/mo and Growth is $99/mo flat with a 14-day no-card trial at curbscale.com/measure`
  },
  {
    id: 'track-d-15',
    track: 'track-d',
    trackLabel: 'Track D · IG Viral VF15',
    shortCode: 'VF15',
    badge: '$1,009/mo Bill Shock',
    igLever: 'Saves',
    igLeverClass: 'badge-lever-save',
    audience: 'contractor',
    audienceLabel: 'Contractor',
    hook: 'Why 500 spring leads hit $1,009/mo on metered quoting software',
    highlight: '$1,009/mo',
    whyViral: 'Pixel-accurate iOS Apple Mail itemized invoice ($500+$380+$85+$44=$1,009) vs live CurbScale $99/mo flat ($10,920/yr saved) converts active buyers.',
    proofChip: '$1,009/mo vs $99/mo flat · $10,920/yr saved · $0/search',
    duration: '23.8s',
    resolution: '1080×1920',
    size: '6.5 MB',
    src: 'media/vf15_metered_bill_switch.mp4',
    poster: 'posters/vf15_metered_bill_switch.jpg',
    qaSrc: 'qa/vf15_metered_bill_switch_qa_strip.jpg',
    qaTitle: 'VF15 — Metered Bill Switch QA Strip',
    qaDesc: 'iOS 18 Apple Mail $1,009 itemized invoice -> live CurbScale 7,083 sq ft proof -> $10,920/yr savings card.',
    zoomSrc: 'qa/vf15_metered_bill_switch_detail_zoom.png',
    zoomLabel: 'Detail Zoom',
    zoomTitle: 'VF15 — Metered Bill Shock Detail Zoom',
    zoomDesc: '2160×1920 side-by-side audit of the itemized $1,009.00 bill and live CurbScale $99/mo Growth receipt.',
    caption: `A busy spring week should grow your profit, not blow up your software bill.\n\nRunning 500 leads with geopricing and 3 seats on metered quoting software hits $1,009/mo ($500 base + $380 overages + $85 geopricing + $44 seats). Even your own office re-checks burn the cap.\n\nCurbScale Growth stays $99/mo flat for 5,000 quotes, 25 seats, and $0 per search. That puts $10,920/yr back in your pocket. Solo starts at $49/mo with a 14-day free trial, no card needed at curbscale.com`
  }
];

/* ---------- Helpers ---------- */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatHookWithHighlight(hook, highlight) {
  const safeHook = escapeHtml(hook);
  if (!highlight) return safeHook;
  const safeHi = escapeHtml(highlight);
  return safeHook.replace(safeHi, `<span class="hook-hi">${safeHi}</span>`);
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2200);
}

async function copyText(text, btnEl) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    if (btnEl) {
      const prev = btnEl.dataset.origLabel || btnEl.textContent;
      btnEl.dataset.origLabel = prev;
      btnEl.classList.add('is-copied');
      btnEl.textContent = 'Copied ✓';
      clearTimeout(btnEl._copyTimer);
      btnEl._copyTimer = setTimeout(() => {
        btnEl.classList.remove('is-copied');
        btnEl.textContent = prev;
      }, 1800);
    }
    showToast('Caption copied to clipboard');
  } catch (err) {
    showToast('Copy failed — please select text manually');
  }
}

/* ---------- Pause Other Videos Automatically ---------- */
function pauseAllCardVideos(exceptVideo) {
  document.querySelectorAll('.video-card video').forEach((v) => {
    if (v !== exceptVideo && !v.paused) {
      v.pause();
    }
  });
}

/* ---------- Render Video Cards ---------- */
function buildCard(v, globalIndex) {
  const card = document.createElement('article');
  card.className = 'video-card';
  card.dataset.track = v.track;
  card.dataset.audience = v.audience;
  card.dataset.videoId = v.id;

  const audienceClass = v.audience === 'homeowner' ? 'badge-homeowner' : 'badge-contractor';
  const primaryBadgeClass = v.track === 'track-a' ? 'badge-pine' : 'badge-format';

  let extraBadgeHtml = '';
  if (v.audioBadge) {
    extraBadgeHtml = `<span class="badge badge-audio">${escapeHtml(v.audioBadge)}</span>`;
  } else if (v.igLever) {
    extraBadgeHtml = `<span class="badge ${escapeHtml(v.igLeverClass || 'badge-skeleton')}">${escapeHtml(v.igLever)}</span>`;
  } else if (v.metaPill) {
    extraBadgeHtml = `<span class="badge badge-skeleton">${escapeHtml(v.metaPill)}</span>`;
  }

  const middleDetailHtml = v.track === 'track-a'
    ? `<p class="card-angle">${escapeHtml(v.angle)}</p>
       <div class="proof-chip-row"><span class="proof-chip">${escapeHtml(v.proofChip)}</span></div>`
    : `<div class="proof-chip-row"><span class="proof-chip">${escapeHtml(v.proofChip)}</span></div>
       <div class="why-box"><strong>Why It Hits:</strong> ${escapeHtml(v.whyViral)}</div>`;

  let qaRowHtml = '';
  if (v.track === 'track-e' || v.track === 'track-b' || v.track === 'track-d') {
    qaRowHtml = `
      <div class="card-qa-row">
        <button type="button" class="btn btn-subtle btn-sm" data-open-qa="${v.id}">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>
          <span>QA Strip</span>
        </button>
        <button type="button" class="btn btn-subtle btn-sm" data-open-zoom="${v.id}">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
          <span>${escapeHtml(v.zoomLabel || 'Detail Zoom')}</span>
        </button>
      </div>`;
  } else if (v.track === 'track-c') {
    qaRowHtml = `
      <div class="card-qa-row single">
        <button type="button" class="btn btn-subtle btn-sm" data-open-qa="${v.id}">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>
          <span>Inspect 12-Frame QA Strip</span>
        </button>
      </div>`;
  }

  card.innerHTML = `
    <div class="card-top-row">
      <div class="card-badges">
        <span class="badge ${primaryBadgeClass}">${escapeHtml(v.badge)}</span>
        <span class="badge ${audienceClass}">${escapeHtml(v.audienceLabel)}</span>
        ${extraBadgeHtml}
      </div>
      <button type="button" class="btn-theater-card" data-open-theater="${globalIndex}" title="Open in Theater Mode" aria-label="Open ${escapeHtml(v.badge)} in Theater Mode">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>
      </button>
    </div>

    <div class="phone-bezel">
      <video controls playsinline preload="metadata" poster="${escapeHtml(v.poster)}">
        <source src="${escapeHtml(v.src)}" type="video/mp4" />
      </video>
      <span class="duration-overlay">${escapeHtml(v.duration)}</span>
    </div>

    <div class="card-body">
      <h3 class="card-hook">${formatHookWithHighlight(v.hook, v.highlight)}</h3>
      ${middleDetailHtml}
      <div class="card-specs">
        <span>${escapeHtml(v.shortCode)}</span>
        <span>·</span>
        <span>${escapeHtml(v.duration)}</span>
        <span>·</span>
        <span>${escapeHtml(v.resolution)}</span>
        <span>·</span>
        <span>${escapeHtml(v.size)}</span>
      </div>
    </div>

    <details class="caption-details">
      <summary>
        <span>Post Caption</span>
        <svg class="chev" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
      </summary>
      <div class="caption-content">${escapeHtml(v.caption)}</div>
    </details>

    <div class="card-actions">
      <button type="button" class="btn btn-primary btn-sm btn-copy" data-copy-id="${v.id}">Copy Caption</button>
      <a class="btn btn-outline btn-sm" href="${escapeHtml(v.src)}" download="${escapeHtml(v.src.split('/').pop())}">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        <span>MP4</span>
      </a>
    </div>
    ${qaRowHtml}
  `;

  const videoEl = card.querySelector('video');
  const bezelEl = card.querySelector('.phone-bezel');
  videoEl.addEventListener('play', () => {
    pauseAllCardVideos(videoEl);
    bezelEl.classList.add('is-playing');
  });
  videoEl.addEventListener('pause', () => {
    bezelEl.classList.remove('is-playing');
  });
  videoEl.addEventListener('ended', () => {
    bezelEl.classList.remove('is-playing');
  });

  return card;
}

function renderAllCards() {
  const grids = {
    'track-e': document.getElementById('trackEGrid'),
    'track-a': document.getElementById('trackAGrid'),
    'track-b': document.getElementById('trackBGrid'),
    'track-c': document.getElementById('trackCGrid'),
    'track-d': document.getElementById('trackDGrid')
  };
  Object.values(grids).forEach((g) => { if (g) g.innerHTML = ''; });

  VIDEOS.forEach((v, idx) => {
    const target = grids[v.track];
    if (target) target.appendChild(buildCard(v, idx));
  });

  // Populate exact pill counts dynamically
  const counts = {
    all: VIDEOS.length,
    'track-e': VIDEOS.filter((v) => v.track === 'track-e').length,
    'track-a': VIDEOS.filter((v) => v.track === 'track-a').length,
    'track-b': VIDEOS.filter((v) => v.track === 'track-b').length,
    'track-c': VIDEOS.filter((v) => v.track === 'track-c').length,
    'track-d': VIDEOS.filter((v) => v.track === 'track-d').length,
    homeowner: VIDEOS.filter((v) => v.audience === 'homeowner').length,
    contractor: VIDEOS.filter((v) => v.audience === 'contractor').length
  };
  Object.entries(counts).forEach(([k, val]) => {
    const el = document.querySelector(`[data-count="${k}"]`);
    if (el) el.textContent = String(val);
  });
}

/* ---------- Filtering ---------- */
let activeFilter = 'all';

function applyFilter(filterKey) {
  activeFilter = filterKey;
  document.querySelectorAll('#filterPills .filter-pill').forEach((btn) => {
    const match = btn.dataset.filter === filterKey;
    btn.classList.toggle('is-active', match);
    btn.setAttribute('aria-selected', match ? 'true' : 'false');
  });

  let visibleCount = 0;
  const visibleByTrack = { 'track-e': 0, 'track-a': 0, 'track-b': 0, 'track-c': 0, 'track-d': 0 };

  document.querySelectorAll('.video-card').forEach((card) => {
    const track = card.dataset.track;
    const audience = card.dataset.audience;
    let show = true;
    if (filterKey.startsWith('track-')) show = track === filterKey;
    else if (filterKey === 'homeowner') show = audience === 'homeowner';
    else if (filterKey === 'contractor') show = audience === 'contractor';

    card.classList.toggle('is-hidden', !show);
    if (show) {
      visibleCount++;
      visibleByTrack[track] = (visibleByTrack[track] || 0) + 1;
    }
  });

  Object.entries(visibleByTrack).forEach(([track, count]) => {
    const sec = document.getElementById(`section-${track}`);
    if (sec) sec.classList.toggle('is-hidden', count === 0);
  });

  document.getElementById('showingLabel').textContent = `Showing ${visibleCount} of ${VIDEOS.length} videos`;
}

/* ---------- Theater Mode ---------- */
const theaterModal = document.getElementById('theaterModal');
const theaterVideo = document.getElementById('theaterVideo');
const theaterIndexEl = document.getElementById('theaterIndex');
const theaterTrackBadge = document.getElementById('theaterTrackBadge');
const theaterTags = document.getElementById('theaterTags');
const theaterTitle = document.getElementById('theaterTitle');
const theaterSub = document.getElementById('theaterSub');
const theaterProof = document.getElementById('theaterProof');
const theaterCaptionText = document.getElementById('theaterCaptionText');
const theaterCopyBtn = document.getElementById('theaterCopyBtn');
const theaterDownloadBtn = document.getElementById('theaterDownloadBtn');
const theaterQaBtn = document.getElementById('theaterQaBtn');
const theaterZoomBtn = document.getElementById('theaterZoomBtn');
const theaterZoomLabel = document.getElementById('theaterZoomLabel');
const theaterStrip = document.getElementById('theaterStrip');
const theaterMuteBtn = document.getElementById('theaterMuteBtn');
const theaterAutoBtn = document.getElementById('theaterAutoBtn');
const muteIconOff = document.getElementById('muteIconOff');
const muteIconOn = document.getElementById('muteIconOn');
const muteLabel = document.getElementById('muteLabel');

let theaterPlaylist = VIDEOS.map((_, i) => i);
let theaterPos = 0;
let theaterAutoNext = true;

function updateMuteUi() {
  const muted = theaterVideo.muted;
  muteIconOff.hidden = muted;
  muteIconOn.hidden = !muted;
  muteLabel.textContent = muted ? 'Muted' : 'Sound On';
}

function renderTheaterStrip() {
  theaterStrip.innerHTML = '';
  theaterPlaylist.forEach((videoIdx, pos) => {
    const v = VIDEOS[videoIdx];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'strip-pill' + (pos === theaterPos ? ' is-active' : '');
    btn.textContent = `${v.shortCode} · ${v.badge}`;
    btn.addEventListener('click', () => loadTheaterItem(pos, true));
    theaterStrip.appendChild(btn);
    if (pos === theaterPos) {
      requestAnimationFrame(() => btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' }));
    }
  });
}

function loadTheaterItem(pos, autoPlay = true) {
  if (!theaterPlaylist.length) return;
  theaterPos = (pos + theaterPlaylist.length) % theaterPlaylist.length;
  const v = VIDEOS[theaterPlaylist[theaterPos]];

  theaterIndexEl.textContent = `${theaterPos + 1} / ${theaterPlaylist.length}`;
  theaterTrackBadge.textContent = v.trackLabel;

  const extraTag = v.audioBadge
    ? `<span class="theater-tag">${escapeHtml(v.audioBadge)}</span>`
    : (v.igLever ? `<span class="theater-tag">${escapeHtml(v.igLever)}</span>` : '');

  theaterTags.innerHTML = `
    <span class="theater-tag emerald">${escapeHtml(v.badge)}</span>
    <span class="theater-tag">${escapeHtml(v.audienceLabel)}</span>
    ${extraTag}
    <span class="theater-tag mono">${escapeHtml(v.duration)} · ${escapeHtml(v.size)}</span>
  `;
  theaterTitle.textContent = v.hook;
  theaterSub.textContent = v.track === 'track-a' ? v.angle : `Why It Hits: ${v.whyViral}`;
  theaterProof.textContent = v.proofChip;
  theaterCaptionText.textContent = v.caption;
  theaterCopyBtn.textContent = 'Copy Caption';
  theaterCopyBtn.classList.remove('is-copied');
  theaterDownloadBtn.href = v.src;
  theaterDownloadBtn.download = v.src.split('/').pop();

  if (v.zoomSrc) {
    theaterZoomBtn.hidden = false;
    theaterZoomLabel.textContent = v.zoomLabel || 'Detail Zoom';
  } else {
    theaterZoomBtn.hidden = true;
  }

  theaterVideo.poster = v.poster;
  theaterVideo.src = v.src;
  theaterVideo.load();
  if (autoPlay) {
    theaterVideo.play().catch(() => {});
  }

  renderTheaterStrip();
}

function openTheater(playlistIndices, startPos = 0) {
  pauseAllCardVideos(null);
  theaterPlaylist = playlistIndices;
  theaterModal.classList.add('is-open');
  theaterModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  updateMuteUi();
  loadTheaterItem(startPos, true);
}

function closeTheater() {
  theaterVideo.pause();
  theaterModal.classList.remove('is-open');
  theaterModal.setAttribute('aria-hidden', 'true');
  if (!qaModal.classList.contains('is-open')) {
    document.body.classList.remove('modal-open');
  }
}

theaterVideo.addEventListener('ended', () => {
  if (theaterAutoNext && theaterModal.classList.contains('is-open')) {
    loadTheaterItem(theaterPos + 1, true);
  }
});

theaterVideo.addEventListener('volumechange', updateMuteUi);

theaterMuteBtn.addEventListener('click', () => {
  theaterVideo.muted = !theaterVideo.muted;
  updateMuteUi();
});

theaterAutoBtn.addEventListener('click', () => {
  theaterAutoNext = !theaterAutoNext;
  theaterAutoBtn.classList.toggle('is-on', theaterAutoNext);
  theaterAutoBtn.setAttribute('aria-pressed', String(theaterAutoNext));
  theaterAutoBtn.querySelector('span').textContent = theaterAutoNext ? 'Auto-Next' : 'Auto-Next Off';
});

document.getElementById('theaterPrev').addEventListener('click', () => loadTheaterItem(theaterPos - 1, true));
document.getElementById('theaterNext').addEventListener('click', () => loadTheaterItem(theaterPos + 1, true));
document.getElementById('theaterPrevMobile').addEventListener('click', () => loadTheaterItem(theaterPos - 1, true));
document.getElementById('theaterNextMobile').addEventListener('click', () => loadTheaterItem(theaterPos + 1, true));
document.getElementById('closeTheaterBtn').addEventListener('click', closeTheater);

theaterCopyBtn.addEventListener('click', () => {
  const v = VIDEOS[theaterPlaylist[theaterPos]];
  if (v) copyText(v.caption, theaterCopyBtn);
});

theaterQaBtn.addEventListener('click', () => {
  const v = VIDEOS[theaterPlaylist[theaterPos]];
  if (v) openQaModal(v.qaSrc, v.qaTitle, v.qaDesc);
});

theaterZoomBtn.addEventListener('click', () => {
  const v = VIDEOS[theaterPlaylist[theaterPos]];
  if (v && v.zoomSrc) openQaModal(v.zoomSrc, v.zoomTitle || v.zoomLabel, v.zoomDesc);
});

theaterModal.addEventListener('click', (e) => {
  if (e.target === theaterModal) closeTheater();
});

// Touch swipe support inside Theater Mode
let touchStartX = 0;
let touchStartY = 0;
const theaterStage = document.getElementById('theaterStage');
theaterStage.addEventListener('touchstart', (e) => {
  if (e.touches.length !== 1) return;
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
}, { passive: true });

theaterStage.addEventListener('touchend', (e) => {
  if (!e.changedTouches.length) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;
  if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.3) {
    if (dx < 0) loadTheaterItem(theaterPos + 1, true);
    else loadTheaterItem(theaterPos - 1, true);
  }
}, { passive: true });

/* ---------- QA Fullscreen Image Lightbox ---------- */
const qaModal = document.getElementById('qaModal');
const qaModalImg = document.getElementById('qaModalImg');
const qaModalTitle = document.getElementById('qaModalTitle');
const qaModalDesc = document.getElementById('qaModalDesc');
const qaModalDownload = document.getElementById('qaModalDownload');

function openQaModal(src, title, desc) {
  qaModalImg.src = src;
  qaModalImg.alt = title;
  qaModalTitle.textContent = title;
  qaModalDesc.textContent = desc || '';
  qaModalDownload.href = src;
  qaModalDownload.download = src.split('/').pop();
  qaModal.classList.add('is-open');
  qaModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function closeQaModal() {
  qaModal.classList.remove('is-open');
  qaModal.setAttribute('aria-hidden', 'true');
  if (!theaterModal.classList.contains('is-open')) {
    document.body.classList.remove('modal-open');
  }
}

document.getElementById('closeQaModal').addEventListener('click', closeQaModal);
qaModal.addEventListener('click', (e) => {
  if (e.target === qaModal) closeQaModal();
});

/* ---------- Global Event Wiring ---------- */
document.addEventListener('click', (e) => {
  const copyBtn = e.target.closest('[data-copy-id]');
  if (copyBtn) {
    const v = VIDEOS.find((item) => item.id === copyBtn.dataset.copyId);
    if (v) copyText(v.caption, copyBtn);
    return;
  }

  const theaterBtn = e.target.closest('[data-open-theater]');
  if (theaterBtn) {
    const idx = Number(theaterBtn.dataset.openTheater);
    openTheater(VIDEOS.map((_, i) => i), idx);
    return;
  }

  const qaCardBtn = e.target.closest('[data-qa-src]');
  if (qaCardBtn) {
    openQaModal(qaCardBtn.dataset.qaSrc, qaCardBtn.dataset.qaTitle, qaCardBtn.dataset.qaDesc);
    return;
  }

  const qaVideoBtn = e.target.closest('[data-open-qa]');
  if (qaVideoBtn) {
    const v = VIDEOS.find((item) => item.id === qaVideoBtn.dataset.openQa);
    if (v) openQaModal(v.qaSrc, v.qaTitle, v.qaDesc);
    return;
  }

  const zoomBtn = e.target.closest('[data-open-zoom]');
  if (zoomBtn) {
    const v = VIDEOS.find((item) => item.id === zoomBtn.dataset.openZoom);
    if (v && v.zoomSrc) openQaModal(v.zoomSrc, v.zoomTitle || v.zoomLabel, v.zoomDesc);
    return;
  }
});

document.getElementById('filterPills').addEventListener('click', (e) => {
  const pill = e.target.closest('.filter-pill');
  if (!pill) return;
  applyFilter(pill.dataset.filter);
});

const allIndices = () => VIDEOS.map((_, i) => i);
const trackIndices = (t) => VIDEOS.map((v, i) => (v.track === t ? i : -1)).filter((i) => i >= 0);

document.getElementById('openTheaterTop').addEventListener('click', () => openTheater(allIndices(), 0));
document.getElementById('openTheaterHero').addEventListener('click', () => openTheater(allIndices(), 0));
document.getElementById('playTrackEBtn').addEventListener('click', () => openTheater(trackIndices('track-e'), 0));
document.getElementById('playTrackABtn').addEventListener('click', () => openTheater(trackIndices('track-a'), 0));
document.getElementById('playTrackBBtn').addEventListener('click', () => openTheater(trackIndices('track-b'), 0));
document.getElementById('playTrackCBtn').addEventListener('click', () => openTheater(trackIndices('track-c'), 0));
document.getElementById('playTrackDBtn').addEventListener('click', () => openTheater(trackIndices('track-d'), 0));

document.addEventListener('keydown', (e) => {
  if (qaModal.classList.contains('is-open')) {
    if (e.key === 'Escape') closeQaModal();
    return;
  }
  if (theaterModal.classList.contains('is-open')) {
    if (e.key === 'Escape') closeTheater();
    else if (e.key === 'ArrowRight') loadTheaterItem(theaterPos + 1, true);
    else if (e.key === 'ArrowLeft') loadTheaterItem(theaterPos - 1, true);
    else if (e.key === 'm' || e.key === 'M') {
      theaterVideo.muted = !theaterVideo.muted;
      updateMuteUi();
    } else if (e.key === ' ' && document.activeElement.tagName !== 'BUTTON') {
      e.preventDefault();
      if (theaterVideo.paused) theaterVideo.play().catch(() => {});
      else theaterVideo.pause();
    }
  }
});

/* ---------- Boot ---------- */
renderAllCards();
applyFilter('all');
