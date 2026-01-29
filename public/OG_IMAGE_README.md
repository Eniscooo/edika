# Open Graph Image Setup

## Required Image

Create an Open Graph image for social media sharing:

- **File name**: `og-image.png`
- **Recommended size**: 1200x630 pixels
- **Format**: PNG or JPG
- **Location**: Place in the `public/` directory

## Current Configuration

The OG image URL is configured in `src/components/SEO.tsx`:
- Default: `https://edike.africa/og-image.png`
- This will be served from your public directory at `/og-image.png`

## Design Guidelines

- Include your logo and brand colors
- Keep text minimal and readable
- Ensure important information is in the center (safe zone)
- Use high contrast for readability
- Include your tagline: "Pay School Fees Instantly, Repay Comfortably"

## Testing

After adding the image, test it using:
- [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)
- [Twitter Card Validator](https://cards-dev.twitter.com/validator)
- [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/)



