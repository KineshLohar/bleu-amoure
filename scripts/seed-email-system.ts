import 'dotenv/config';

import { randomUUID } from 'crypto';

import { getDb } from '../app/lib/db/client.server';

import {
  emailSettings,
  emailTemplates,
} from '../app/lib/db/schema';

async function main() {
  const db =
    getDb({
      env: {
        DATABASE_URL:
          process.env.DATABASE_URL!,
      },
    } as any);

  const existing =
    await db
      .select()
      .from(emailTemplates)
      .limit(1);

  if (existing.length > 0) {
    console.log(
      'Email templates already seeded',
    );

    return;
  }

  const welcomeTemplateId =
    randomUUID();

  const newsletterTemplateId =
    randomUUID();

  const collectionTemplateId =
    randomUUID();

  await db
    .insert(emailTemplates)
    .values([
      {
        id:
          welcomeTemplateId,

        name:
          'Welcome',

        slug:
          'welcome',

        subject:
          'Welcome to Bleu Amoure',

        previewText:
          'A world of timeless elegance awaits.',

        isSystem:
          true,

        schema: {
          fields: [
            {
              name:
                'headline',
              label:
                'Headline',
              type:
                'text',
              required:
                true,
            },
            {
              name:
                'description',
              label:
                'Description',
              type:
                'textarea',
              required:
                true,
            },
          ],
        },

        html: `
          <h1>{{headline}}</h1>
          <p>{{description}}</p>
        `,
      },

      {
        id:
          newsletterTemplateId,

        name:
          'Newsletter',

        slug:
          'newsletter',

        subject:
          '{{subject}}',

        previewText:
          '{{previewText}}',

        isSystem:
          false,

        schema: {
          fields: [
            {
              name:
                'headline',
              label:
                'Headline',
              type:
                'text',
              required:
                true,
            },
            {
              name:
                'description',
              label:
                'Description',
              type:
                'textarea',
              required:
                true,
            },
            {
              name:
                'ctaLabel',
              label:
                'CTA Label',
              type:
                'text',
              required:
                true,
            },
            {
              name:
                'ctaUrl',
              label:
                'CTA URL',
              type:
                'url',
              required:
                true,
            },
          ],
        },

        html: `
          <h1>{{headline}}</h1>

          <p>{{description}}</p>

          <a href="{{ctaUrl}}">
            {{ctaLabel}}
          </a>
        `,
      },

      {
        id:
          collectionTemplateId,

        name:
          'Collection Launch',

        slug:
          'collection-launch',

        subject:
          '{{headline}}',

        previewText:
          '{{description}}',

        isSystem:
          false,

        schema: {
          fields: [
            {
              name:
                'headline',
              label:
                'Headline',
              type:
                'text',
              required:
                true,
            },
            {
              name:
                'heroImage',
              label:
                'Hero Image',
              type:
                'image',
              required:
                true,
            },
            {
              name:
                'description',
              label:
                'Description',
              type:
                'textarea',
              required:
                true,
            },
            {
              name:
                'ctaLabel',
              label:
                'CTA Label',
              type:
                'text',
              required:
                true,
            },
            {
              name:
                'ctaUrl',
              label:
                'CTA URL',
              type:
                'url',
              required:
                true,
            },
          ],
        },

        html: `
          <img
            src="{{heroImage}}"
            alt=""
          />

          <h1>
            {{headline}}
          </h1>

          <p>
            {{description}}
          </p>

          <a href="{{ctaUrl}}">
            {{ctaLabel}}
          </a>
        `,
      },
    ]);

  await db
    .insert(emailSettings)
    .values({
      id:
        randomUUID(),

      defaultFromName:
        'Bleu Amoure',

      defaultFromEmail:
        'hello@bleuamoure.com',

      defaultReplyTo:
        'hello@bleuamoure.com',

      welcomeTemplateId,

      defaultCampaignTemplateId:
        newsletterTemplateId,
    });

  console.log(
    'Email system seeded',
  );
}

void main().catch(
  (error) => {
    console.error(error);
    process.exit(1);
  },
);