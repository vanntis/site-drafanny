// Adaptador do Cloudflare (OpenNext). O site não usa revalidação, então as
// páginas prontas no build são servidas direto dos arquivos estáticos.
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
