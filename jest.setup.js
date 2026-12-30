// no real api calls in tests. every request returns an empty list
global.fetch = jest.fn(async () => ({
    ok: true,
    status: 200,
    json: async () => [],
}));
