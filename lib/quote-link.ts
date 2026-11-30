// Internal rental-inquiry links. Pages with an embedded survey link to it
// in-page (#get-quote); everything else sends visitors to /get-quote, with the
// originating path in "from" so the survey can record where the inquiry started.

export const QUOTE_ANCHOR = 'get-quote'
export const QUOTE_PAGE = '/get-quote'

export function quoteHref(fromPath: string): string {
  return `${QUOTE_PAGE}?from=${encodeURIComponent(fromPath)}`
}
