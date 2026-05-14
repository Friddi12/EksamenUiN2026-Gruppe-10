import {createClient} from '@sanity/client'

const client = createClient({
  projectId: 'kvipv6n6',
  dataset: 'production',
  apiVersion: '2024-06-01',
  useCdn: true,
  token: "skoFiE5n7YSvxGeLR0lbuPXahZwBOGlg7H50TFOLyq6loNP9d4VUf5yfah2RCZtPXn7SjyO8RoIaYcTLqUZLuDZhtt6Mw2W32qLJK5cuzD1nVEJRogaWumhBSYRB2w5bGQMI2OMEZGJTEy8jpCORCn1w65lXuF3pwGZuYHQgfwM0KcRmrKS3"
})

export default client