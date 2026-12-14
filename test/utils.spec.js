import { getPathname } from '../src/utils.js'

// namespaceFromPath: the namespace is built from the page's path
describe('getPathname', () => {
  const at = (path) => {
    window.history.replaceState(null, '', path)
    return getPathname()
  }

  afterAll(() => {
    window.history.replaceState(null, '', '/')
  })

  it('is root for the start page', () => {
    expect(at('/')).toBe('root')
  })

  it('joins the path segments', () => {
    expect(at('/docs/getting-started/')).toBe('root_docs_getting-started')
  })

  // location.pathname keeps them percent-encoded (`/%C3%BCber`)
  it('takes a non-ASCII letter or a space as the page shows it', () => {
    expect(at('/über/my page')).toBe('root_über_my page')
  })

  it('decodes an encoded percent sign once', () => {
    expect(at('/50%25off')).toBe('root_50%off')
  })

  it('keeps an encoded slash, question mark or hash encoded', () => {
    expect(at('/a%2Fb/c%3Fd/e%23f')).toBe('root_a%2Fb_c%3Fd_e%23f')
  })

  it('keeps a malformed escape as written', () => {
    expect(at('/100%/x%E0%A4%A')).toBe('root_100%_x%E0%A4%A')
  })
})
