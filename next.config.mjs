import createMDX from '@next/mdx'

const withMDX = createMDX({
  // remarkPlugins: [],
  // rehypePlugins: [],
})

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
}

export default withMDX(nextConfig)
