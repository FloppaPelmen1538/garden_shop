import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const apiUrl = (
  import.meta.env.VITE_API_URL || 'http://localhost:3333'
).replace(/\/+$/, '');

export function imageUrl(path) {
  return path ? new URL(path, apiUrl + '/').href : undefined;
}

const notFound = { status: 404, data: 'The requested item was not found.' };

async function sendForm(fetchWithBQ, url, fields) {
  const result = await fetchWithBQ({
    url,
    method: 'POST',
    body: new URLSearchParams(fields),
  });
  if (result.error || result.data?.status === 'OK') return result;
  return {
    error: {
      status: 'CUSTOM_ERROR',
      error: 'The server did not accept the request.',
    },
  };
}

export const shopApi = createApi({
  reducerPath: 'shopApi',
  baseQuery: fetchBaseQuery({ baseUrl: apiUrl }),
  endpoints: (builder) => ({
    getCategories: builder.query({
      query: () => '/categories/all',
    }),
    getCategory: builder.query({
      async queryFn(id, _api, _options, fetchWithBQ) {
        const result = await fetchWithBQ(
          '/categories/' + encodeURIComponent(id),
        );
        if (result.error || result.data?.status !== 'ERR') return result;

        // The API returns the same response for missing and empty categories.
        const categories = await fetchWithBQ('/categories/all');
        if (categories.error) return categories;
        const category = categories.data.find((item) => String(item.id) === id);
        return category
          ? { data: { category, data: [] } }
          : { error: notFound };
      },
    }),
    getProducts: builder.query({
      query: () => '/products/all',
    }),
    getProduct: builder.query({
      async queryFn(id, _api, _options, fetchWithBQ) {
        const result = await fetchWithBQ('/products/' + encodeURIComponent(id));
        if (result.error) return result;
        const product = result.data[0];
        return product ? { data: product } : { error: notFound };
      },
    }),
    sendDiscountRequest: builder.mutation({
      queryFn: (fields, _api, _options, fetchWithBQ) =>
        sendForm(fetchWithBQ, '/sale/send', fields),
    }),
    sendOrder: builder.mutation({
      queryFn: ({ items, ...fields }, _api, _options, fetchWithBQ) =>
        sendForm(fetchWithBQ, '/order/send', {
          ...fields,
          items: JSON.stringify(items),
        }),
    }),
  }),
});

export const {
  useGetCategoriesQuery,
  useGetCategoryQuery,
  useGetProductsQuery,
  useGetProductQuery,
  useSendDiscountRequestMutation,
  useSendOrderMutation,
} = shopApi;
