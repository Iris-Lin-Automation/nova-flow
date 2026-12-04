export default {
  async fetch() {
    return new Response("This preview link has been retired.", {
      status: 410,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  },
};
