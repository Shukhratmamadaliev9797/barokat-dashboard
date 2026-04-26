import type {
  BookVariantSearchQuery,
  BookVariantSearchResult,
} from '@frontend-nx2/interfaces';
import { baseApi } from '../base-api.js';
import { BOOK_VARIANT_PATH } from '../path.js';

function buildSearchQuery(query: BookVariantSearchQuery): string {
  const params = new URLSearchParams();
  if (query.q !== undefined) params.set('q', query.q);
  if (query.limit !== undefined) params.set('limit', String(query.limit));
  if (query.itemType) params.set('itemType', query.itemType);
  const qs = params.toString();
  return qs ? `?${qs}` : '';
}

export const bookVariantApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    searchBookVariants: builder.query<
      BookVariantSearchResult[],
      BookVariantSearchQuery
    >({
      query: (query) => ({
        url: `${BOOK_VARIANT_PATH.SEARCH}${buildSearchQuery(query)}`,
        method: 'GET',
      }),
      providesTags: ['BookVariant'],
    }),
    getBookVariant: builder.query<BookVariantSearchResult, number>({
      query: (id) => ({ url: BOOK_VARIANT_PATH.DETAIL(id), method: 'GET' }),
      providesTags: ['BookVariant'],
    }),
  }),
});

export const {
  useSearchBookVariantsQuery,
  useLazySearchBookVariantsQuery,
  useGetBookVariantQuery,
} = bookVariantApi;
