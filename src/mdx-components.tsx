import type { MDXComponents } from 'mdx/types'
import Image from 'next/image'

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    img: (props) => <Image sizes="100vw" style={{ width: '100%', height: 'auto' }} {...props} />,
    h2: (props) => <h2 className="mt-10 text-2xl font-semibold" {...props} />,
    ...components,
  }
}