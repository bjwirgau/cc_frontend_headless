import { HttpLink } from "@apollo/client";
import * as https from 'https';
import {
  registerApolloClient,
  ApolloClient,
  InMemoryCache,
} from "@apollo/client-integration-nextjs";

const MAGENTO_GRAPHQL_URL = "https://magento.test/graphql";

export const { getClient, query, PreloadQuery } = registerApolloClient(() => {
  return new ApolloClient({
    cache: new InMemoryCache(),
    link: new HttpLink({
      // this needs to be an absolute url, as relative urls cannot be used in SSR
      uri: MAGENTO_GRAPHQL_URL,
      fetchOptions: {
        // you can pass additional options that should be passed to `fetch` here,
        // e.g. Next.js-related `fetch` options regarding caching and revalidation
        // see https://nextjs.org/docs/app/api-reference/functions/fetch#fetchurl-options
        fetchOptions: {
          agent: new https.Agent({ rejectUnauthorized: false })
        }
      },
    }),
  });
});