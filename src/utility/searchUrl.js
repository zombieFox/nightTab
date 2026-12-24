// build the address for a search
// - %s in the url is replaced with the search term
// - with a query name, the term is set as that parameter and the rest of the url is kept
// - otherwise the term is added to the end of the url
export const searchUrl = ({
  url = '',
  queryName = '',
  term = ''
} = {}) => {

  const encodedTerm = encodeURIComponent(term);

  url = url.trim();

  queryName = queryName.trim();

  if (url === '') { return false; }

  if (!/^[a-z][a-z0-9+.-]*:/i.test(url)) { url = 'https://' + url; }

  let address;

  try {

    if (url.includes('%s')) {

      address = new URL(url.replaceAll('%s', () => encodedTerm));

    } else if (queryName !== '' && !url.endsWith('=')) {

      address = new URL(url);

      address.searchParams.set(queryName, term);

    } else {

      address = new URL(url + encodedTerm);

    }

  } catch (_error) {

    return false;

  }

  return ['http:', 'https:'].includes(address.protocol) ? address.href : false;

};
