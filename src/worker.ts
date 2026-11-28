interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

const CANONICAL_HOST = 'bukjerobuyan.my.id';

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const host = url.hostname;

    // www & shop -> apex (301) supaya tidak ada konten duplikat di mata Google.
    if (host !== CANONICAL_HOST && host.endsWith(`.${CANONICAL_HOST}`)) {
      url.hostname = CANONICAL_HOST;
      return Response.redirect(url.toString(), 301);
    }

    return env.ASSETS.fetch(request);
  },
};
