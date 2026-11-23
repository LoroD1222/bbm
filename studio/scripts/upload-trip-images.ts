import {createReadStream} from 'node:fs'
import {getCliClient} from 'sanity/cli'

const client = getCliClient({apiVersion: '2026-08-10'})
const imageDirectory = '/private/tmp/bbm-pdf-extract'

type ImageSource = {
  file: string
  alt: string
}

type TripImages = {
  slug: string
  cover: ImageSource
  gallery: ImageSource[]
}

const source = (page: number, alt: string): ImageSource => ({
  file: `${imageDirectory}/page-${String(page).padStart(2, '0')}.jpg`,
  alt,
})

const assignments: TripImages[] = [
  {
    slug: '7-days-kilimanjaro-national-park-trek',
    cover: source(2, 'Trekker walking beneath Mount Kilimanjaro'),
    gallery: [
      source(42, 'Hikers resting with Mount Kilimanjaro in the distance'),
      source(43, 'Tents at a Kilimanjaro mountain camp'),
      source(45, 'Climbers at a high-altitude Kilimanjaro camp at sunrise'),
      source(51, 'Hikers crossing Kilimanjaro’s alpine terrain'),
    ],
  },
  {
    slug: '3-days-northern-circuit-safari',
    cover: source(8, 'Elephant herd drinking beneath an acacia tree in Tarangire'),
    gallery: [
      source(18, 'Zebra beside flamingos on the Ngorongoro Crater floor'),
      source(19, 'Flamingos and birds on Lake Manyara'),
      source(22, 'Elephants and zebras beside water in northern Tanzania'),
    ],
  },
  {
    slug: '4-days-northern-circuit-safari',
    cover: source(16, 'Wildebeest and zebra herds on the Serengeti plains'),
    gallery: [
      source(34, 'Cheetah family on the Serengeti savannah'),
      source(17, 'Zebra herd in the Serengeti'),
      source(18, 'Zebra and flamingos in the Ngorongoro Conservation Area'),
      source(19, 'Flamingos and waterbirds at Lake Manyara'),
    ],
  },
]

async function uploadImage(image: ImageSource) {
  return client.assets.upload('image', createReadStream(image.file), {
    filename: image.file.split('/').at(-1),
  })
}

async function attachImages() {
  for (const assignment of assignments) {
    const trip = await client.fetch<{_id: string} | null>(
      '*[_type == "trip" && slug.current == $slug][0]{_id}',
      {slug: assignment.slug},
    )

    if (!trip) throw new Error(`Trip not found: ${assignment.slug}`)

    const coverAsset = await uploadImage(assignment.cover)
    const galleryAssets = await Promise.all(assignment.gallery.map(uploadImage))

    await client
      .patch(trip._id)
      .set({
        coverImage: {
          _type: 'tripImage',
          asset: {_type: 'reference', _ref: coverAsset._id},
          alt: assignment.cover.alt,
        },
        gallery: galleryAssets.map((asset, index) => ({
          _type: 'tripImage',
          _key: `pdf-image-${index + 1}`,
          asset: {_type: 'reference', _ref: asset._id},
          alt: assignment.gallery[index].alt,
        })),
      })
      .commit()
  }

  console.log(`Uploaded and attached PDF images to ${assignments.length} trip documents.`)
}

attachImages().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
