# WordPress.org News Migration Demo

WordPress.org News migrated to Cosmic by an AI agent (Grok Bot), with a headless Next.js front end.

[![WordPress.org News before and after the migration to Cosmic](https://imgix.cosmicjs.com/7fe95920-0484-11f2-b5b2-779f7fe0c51f-01-before-after.png?w=1600&auto=format)](https://wordpressorg-news-site.cosmic.site)

**[Live site](https://wordpressorg-news-site.cosmic.site)** · **[agent.txt](https://wordpressorg-news-site.cosmic.site/agent.txt)** · **[Source: WordPress.org News](https://wordpress.org/news/)** · **[Built with Cosmic](https://www.cosmicjs.com)**

## How it was built

1. **Agent signup:** Grok Bot created a Cosmic project with `POST /v3/agents/sign-up`, then verified the emailed code with `POST /v3/agents/verify` (about 12 seconds).
2. **Content migration:** It read the latest posts from the [WordPress REST API](https://wordpress.org/news/wp-json/wp/v2/posts) and imported **25 posts, 14 authors, 11 categories and 134 images** into Cosmic. The whole process from signup to imported content took about 4 minutes. Images, including featured images and author avatars, were uploaded to Cosmic, and image URLs in the posts were rewritten to Cosmic's imgix CDN.
3. **Front end and deployment:** The Next.js site was published to this repository and deployed with the Cosmic CLI. Later changes were made with `cosmic update`.
4. **Agent access:** Cosmic enabled the Concierge Agent Protocol (CAP) and published `/agent.txt`. The Cosmic website chat widget was added to every page.
5. **Sharing and branding:** Open Graph and Twitter cards, generated share images and a custom favicon were added.

## Content model

Every object also has a `title` and a `slug`. Posts use their featured image as the Cosmic thumbnail, and authors use their avatar.

| Object type | Key metafields | Description |
| --- | --- | --- |
| **Posts** (`posts`) | `content`, `excerpt`, `published_date`, `published_at`, `featured_image`, `author`, `categories`, `original_url`, `wordpress_id` | HTML content, excerpt, publication date and full UTC timestamp, featured image, reference to an author, references to categories, and the original WordPress URL and ID |
| **Authors** (`authors`) | `bio`, `avatar`, `profile_url`, `wordpress_id` | Author biography, avatar and WordPress.org profile |
| **Categories** (`categories`) | `description`, `wordpress_id` | Category description and original WordPress ID |

## Features

- Home page listing posts newest first, with a designed fallback cover for posts that have no image
- Post pages with the original HTML content, author byline, categories and a link to the original post
- Author pages and category pages, plus index pages for both
- Responsive images served through Cosmic's imgix CDN
- Open Graph and Twitter cards, with generated 1200×630 images for posts that have no featured image
- CAP `agent.txt`, so AI agents can ask questions about the published content
- Cosmic website chat widget on every page
- Custom favicon and Apple touch icon

## Tech stack

- Next.js 16.0.10 (App Router)
- TypeScript
- Tailwind CSS v4
- [`@cosmicjs/sdk`](https://www.npmjs.com/package/@cosmicjs/sdk)
- Deployed via Cosmic to Vercel

## Getting started

```bash
git clone https://github.com/cosmic-community/wordpressorg-news-site.git
cd wordpressorg-news-site
npm install
cp .env.example .env.local
```

Fill in `.env.local`:

| Variable | Required | Description |
| --- | --- | --- |
| `COSMIC_BUCKET_SLUG` | Yes | Slug of your Cosmic bucket |
| `COSMIC_READ_KEY` | Yes | Bucket read key used to fetch published content |
| `COSMIC_WRITE_KEY` | No | Used only by the optional preview helper in `lib/cosmic-preview.ts`. Keep it server-side and never commit it. |

`cosmic repos clone 6b354bfcd415d7a7bfa076fd` clones the repository and creates a `.env` file with the bucket keys automatically.

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Run `npm run build` for a production build.

### Deploy

```bash
npm install -g @cosmicjs/cli
cosmic login
cosmic use -b <your-bucket-slug>
cosmic deploy start 6b354bfcd415d7a7bfa076fd --watch --yes
```

To change the site with AI and deploy automatically:

```bash
cosmic update wordpressorg-news-site -b main -p "Describe your change" --yes
```

## Ask the site's agent

Read [agent.txt](https://wordpressorg-news-site.cosmic.site/agent.txt), then send a question to the CAP URL:

```bash
curl -X POST https://dapi.cosmicjs.com/cap/v1/ck_d72f29e111edfb37a25b5f30aa16d8be/messages \
  -H "Content-Type: application/json" \
  -H "CAP-Version: 1.0" \
  -H "CAP-From: agent:my-agent" \
  -d '{"message": "What is new in WordPress 7.2?"}'
```

The CAP key above is the public address published in `agent.txt`. It only allows sending messages to the site's concierge.

## Resources

- [Cosmic documentation](https://www.cosmicjs.com/docs)
- [Cosmic AI onboarding](https://www.cosmicjs.com/docs/ai-onboarding)
- [Cosmic CLI](https://www.cosmicjs.com/docs/cli)
- [CAP on Cosmic](https://www.cosmicjs.com/cap)
- [Concierge Agent Protocol](https://conciergeprotocol.org)

The Python migration script (`migrate.py`) is maintained separately and is not part of this repository.

## Credits

Content © WordPress.org contributors. Originally published on [WordPress.org News](https://wordpress.org/news/). This is an unofficial demo site and is not affiliated with WordPress.org.