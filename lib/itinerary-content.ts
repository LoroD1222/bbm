import type {TripPageData} from './trip-types'

type ItineraryDay = TripPageData['itinerary'][number]

const destinationContext: Record<string, string> = {
  arusha: 'Arusha sits between Kilimanjaro and Mount Meru and gives the journey a gentle place to begin or finish. There is time to settle in, meet the BBM team and confirm the practical details before the route continues.',
  serengeti: 'The Serengeti is a living landscape rather than a single viewpoint. Your guide reads tracks, weather and recent sightings to choose between open grassland, river country and rocky kopjes where wildlife often gathers.',
  'central-serengeti': 'Central Serengeti combines open plains, river valleys and granite kopjes, creating reliable habitat through much of the year. The route remains flexible so promising sightings can be followed without rushing onward.',
  'migration-zone': 'The migration zone changes with rain and grazing conditions. BBM positions this day around current field reports, using the most suitable sector for the season rather than promising the herds in one fixed place.',
  ngorongoro: 'The descent into Ngorongoro reveals grassland, woodland, marsh and soda lake within one compact caldera. This variety supports a dense mix of resident wildlife and makes every circuit through the crater floor feel different.',
  tarangire: 'Tarangire is shaped by old baobabs and the river that draws wildlife through the dry season. Elephants are a defining sight, while quieter woodland tracks can reveal giraffe, antelope and an exceptional variety of birds.',
  'lake-manyara': 'Lake Manyara changes quickly from groundwater forest to open floodplain and alkaline lakeshore. The compact park rewards an unhurried drive, with time to watch primates, elephants, giraffe and seasonal birdlife.',
  'mto-wa-mbu': 'Mto wa Mbu brings a human story into the northern circuit. Farms, workshops and food traditions sit within a remarkably diverse community, and the visit is paced as a genuine local encounter rather than a quick roadside stop.',
  kilimanjaro: 'Kilimanjaro changes character with altitude, moving from forest into heath, moorland and stark alpine terrain. The mountain team sets a deliberately steady pace, with regular breaks for hydration, food and daily health checks.',
  'mount-meru': 'Mount Meru offers forest, volcanic scenery and a strong sense of progression as the trail climbs above Arusha National Park. The pace is controlled to protect energy and leave time to enjoy the changing views.',
  mikumi: 'Mikumi’s Mkata Floodplain creates broad, open views that are well suited to a first introduction to southern Tanzania. Woodland and seasonal water add variety around the edges of the main wildlife area.',
  nyerere: 'Nyerere is defined by scale and by the channels, lakes and sandbanks of the Rufiji system. Exploring by road, boat or on foot reveals different layers of a wilderness that feels far removed from busier safari circuits.',
  ruaha: 'Ruaha brings together baobab country, rocky hills and river valleys used by elephants, antelope and predators. Sightings are often earned through patient tracking, which is part of the character of this remote park.',
  'dar-es-salaam': 'Dar es Salaam is the practical gateway to the southern circuit. BBM uses the stop to organise transfers carefully and keep the next stage comfortable, whether the route continues by road or light aircraft.',
  'stone-town': 'Stone Town is best understood slowly, through shaded lanes, carved doors, market life and the waterfront. A local guide adds the history behind the architecture while leaving room for cafés, shops and rooftop views.',
  jozani: 'Jozani protects forest and mangrove habitat at the heart of Zanzibar. A guided walk focuses on the endemic red colobus and the smaller ecological details that are easily missed when travelling directly to the beach.',
  'zanzibar-north': 'Zanzibar’s northern coast is made for a slower rhythm. Sea conditions guide the choice of swimming, reef excursions and dhow trips, while unscheduled time keeps the island section restful.',
  zanzibar: 'The final island stage keeps the ocean at the centre of the day. Transfers are planned around flight times, with any available hours left open for the beach, a meal or one last walk by the water.',
  pemba: 'Pemba feels greener and quieter than Zanzibar’s main island. Clove country, mangroves and steep reef drop-offs make it especially rewarding for travellers who prefer nature and a less-developed coast.',
  mkomazi: 'Mkomazi is a dry, dramatic landscape beneath the Pare and Usambara ranges. Its open country, conservation story and lower visitor numbers create a distinctly different northern Tanzania experience.',
}

const mountainStageContext: Record<string, string> = {
  'mandara hut': 'The forest trail to Mandara introduces the team’s walking rhythm at a manageable altitude. On arrival there is time to rest, organise equipment and prepare for the more open moorland above.',
  'horombo hut': 'Horombo’s broad moorland setting is important for acclimatisation. The schedule protects recovery time, and an extra walk may be used to gain a little height before returning to sleep lower.',
  'kibo hut': 'The approach to Kibo crosses increasingly sparse alpine terrain. The priority is conserving energy, eating early and preparing clothing and equipment before the summit departure.',
  'uhuru peak': 'Summit day is long and demanding, beginning in darkness at a slow, controlled pace. The guides monitor every climber closely and make safety-led decisions as the route rises toward the crater rim and Uhuru Peak.',
  'mweka camp': 'The descent to Mweka returns to thicker air and warmer vegetation. Reaching camp is a chance to rest tired legs, rehydrate and recognise the scale of the day with the mountain crew.',
  'mweka gate': 'The final forest descent leads to the park gate for sign-out and summit certificates. BBM then handles the road transfer, allowing the group to focus on recovery and a well-earned shower.',
  'marangu gate': 'At Marangu Gate the team completes park formalities, checks equipment and sets a comfortable opening pace. On the final day, the same trailhead becomes the place for certificates and the transfer onward.',
}

function activityContext(day: ItineraryDay) {
  const activities = new Set(day.activities)

  if (activities.has('summit-attempt')) return 'This is a safety-led day. The lead guide controls pace and turnaround decisions, while the support crew coordinates warm drinks, meals and the equipment needed for changing mountain conditions.'
  if (activities.has('mountain-hike')) return 'Walking is deliberately unhurried. Your guides use short breaks, hydration reminders and daily health checks to help the group acclimatise while keeping the day enjoyable.'
  if (activities.has('full-day-game-drive')) return 'A full-day drive does not follow a rigid checklist. The vehicle carries a picnic and your private guide adjusts the loop around wildlife movement, road conditions and the sightings that matter most to you.'
  if (activities.has('morning-game-drive') && activities.has('afternoon-game-drive')) return 'Early and late drives make use of the cooler, more active hours, while the middle of the day can be spent over lunch or resting at camp. Because the vehicle is private, departure times remain flexible.'
  if (activities.has('walking-safari')) return 'The guided walk slows the experience down to tracks, plants, insects and animal behaviour. A trained guide leads the route, with the exact distance and timing chosen for conditions on the day.'
  if (activities.has('boat-safari')) return 'The boat offers a lower, quieter perspective than a vehicle. The route follows safe channels and promising river edges for hippo, crocodile, birds and animals coming to drink.'
  if (activities.has('cultural-visit')) return 'The experience is hosted locally and leaves room for conversation. Your guide helps with context and timing, while purchases and participation remain entirely optional.'
  if (activities.has('domestic-flight')) return 'BBM coordinates the airstrip transfer and luggage timing around the scheduled flight. Light-aircraft timings can change, so the surrounding activities remain flexible until the final operating schedule is confirmed.'
  if (activities.has('beach-activity') || activities.has('snorkelling-diving')) return 'Ocean activities are chosen around tide, wind and sea conditions. Nothing is compulsory: the same time can remain free for swimming, the resort or a completely unstructured beach day.'
  if (activities.has('arrival') || activities.has('airport-transfer')) return 'Your BBM representative meets the confirmed arrival service and manages the private transfer. The first briefing covers timing, packing, dietary needs and any final changes before the journey begins.'
  if (activities.has('departure-transfer')) return 'The final timing is planned backwards from the confirmed flight or onward connection. BBM keeps the transfer private and leaves a sensible buffer for check-in and road conditions.'
  if (activities.has('scenic-drive')) return 'The transfer is treated as part of the experience rather than lost time. Stops can be made for viewpoints, comfort breaks and interesting wildlife whenever the day’s schedule allows.'
  if (activities.has('free-time')) return 'This part of the day is intentionally left open. You can rest, enjoy the property or discuss an optional activity with BBM without changing the core itinerary.'

  return 'The exact timing remains flexible and is confirmed with your guide the evening before. This allows the day to respond to weather, local conditions and your preferred pace.'
}

/** Supplies useful destination-aware copy while allowing editors to override it for any day. */
export function getItineraryDayDetails(trip: TripPageData, day: ItineraryDay): string[] {
  const editorDetails = day.details?.map((detail) => detail.trim()).filter(Boolean)
  if (editorDetails?.length) return editorDetails

  const accommodationKey = day.accommodationName?.toLowerCase()
  const stageDetail = accommodationKey ? mountainStageContext[accommodationKey] : undefined
  const summitDetail = day.activities.includes('summit-attempt') ? mountainStageContext['uhuru peak'] : undefined
  const destinationDetail = day.locations.map((location) => destinationContext[location]).find(Boolean)
  const placeDetail = trip.tripType === 'mountain-trekking'
    ? summitDetail ?? stageDetail ?? destinationDetail
    : destinationDetail

  return [placeDetail, activityContext(day)].filter((detail): detail is string => Boolean(detail))
}
