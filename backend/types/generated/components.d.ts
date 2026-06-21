import type { Schema, Struct } from '@strapi/strapi';

export interface MediaBlocksGalleryGrid extends Struct.ComponentSchema {
  collectionName: 'components_media_blocks_gallery_grids';
  info: {
    displayName: 'gallery-grid';
  };
  attributes: {
    columns: Schema.Attribute.Integer & Schema.Attribute.Required;
    images: Schema.Attribute.Media<'images', true>;
  };
}

export interface MediaBlocksRichQuote extends Struct.ComponentSchema {
  collectionName: 'components_media_blocks_rich_quotes';
  info: {
    displayName: 'rich-quote';
  };
  attributes: {
    author: Schema.Attribute.String;
    quoteText: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface MediaBlocksVideoEmbed extends Struct.ComponentSchema {
  collectionName: 'components_media_blocks_video_embeds';
  info: {
    displayName: 'video-embed';
  };
  attributes: {
    caption: Schema.Attribute.String;
    embedId: Schema.Attribute.String & Schema.Attribute.Required;
    platform: Schema.Attribute.Enumeration<['Youtube', 'Vimeo']> &
      Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'media-blocks.gallery-grid': MediaBlocksGalleryGrid;
      'media-blocks.rich-quote': MediaBlocksRichQuote;
      'media-blocks.video-embed': MediaBlocksVideoEmbed;
    }
  }
}
