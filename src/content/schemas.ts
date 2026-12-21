import { z } from 'zod';
export const schemas = {
  pages: {
    home: z.object({
      "hero": z.object({
        "headline": z.string(),
        "subheadline": z.string(),
        "ctaPrimary": z.string(),
        "ctaSecondary": z.string()
      }),
      "contactBar": z.object({
        "text": z.string(),
        "phone": z.string()
      }),
      "services": z.object({
        "heading": z.string(),
        "subheading": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "title": z.string(),
          "description": z.string()
        }))
      }),
      "whyUs": z.object({
        "heading": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "title": z.string(),
          "description": z.string()
        }))
      }),
      "contact": z.object({
        "heading": z.string(),
        "subheading": z.string(),
        "phone": z.string(),
        "submitLabel": z.string()
      })
    }),
    about: z.object({
      "hero": z.object({
        "headline": z.string(),
        "subheadline": z.string()
      }),
      "story": z.object({
        "heading": z.string(),
        "paragraphs": z.array(z.object({
          "id": z.string(),
          "text": z.string()
        }))
      }),
      "values": z.object({
        "heading": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "title": z.string(),
          "description": z.string()
        }))
      }),
      "credentials": z.object({
        "heading": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "label": z.string(),
          "detail": z.string()
        }))
      }),
      "cta": z.object({
        "heading": z.string(),
        "subheading": z.string(),
        "buttonLabel": z.string(),
        "phone": z.string()
      })
    }),
    contact: z.object({
      "hero": z.object({
        "headline": z.string(),
        "subheadline": z.string()
      }),
      "details": z.object({
        "heading": z.string(),
        "phone": z.string(),
        "address": z.string(),
        "hours": z.string(),
        "responsePromise": z.string()
      }),
      "form": z.object({
        "heading": z.string(),
        "subheading": z.string(),
        "submitLabel": z.string(),
        "successMessage": z.string(),
        "messagePlaceholder": z.string()
      })
    }),
    services: z.object({
      "hero": z.object({
        "headline": z.string(),
        "subheadline": z.string()
      }),
      "intro": z.object({
        "heading": z.string(),
        "body": z.array(z.object({
          "id": z.string(),
          "text": z.string()
        })),
        "points": z.array(z.object({
          "id": z.string(),
          "label": z.string(),
          "description": z.string()
        }))
      }),
      "services": z.array(z.object({
        "id": z.string(),
        "title": z.string(),
        "slug": z.string(),
        "description": z.string(),
        "bullets": z.array(z.string())
      })),
      "cta": z.object({
        "heading": z.string(),
        "body": z.string(),
        "buttonLabel": z.string()
      })
    })
  }
};
export type Schemas = typeof schemas;