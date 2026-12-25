// Some local networks run a DNS resolver that cannot resolve Neon endpoint
// hostnames (e.g. ep-xxxx.c-10.us-east-2.aws.neon.tech) even though the public
// DNS record exists. When NEON_DNS_SERVERS is set (e.g. "1.1.1.1,8.8.8.8"),
// Node falls back to those DNS servers for any lookup the system resolver fails.
// This is a local-development aid only; Vercel and normal networks don't need it.
import dns from 'node:dns';

let patched = false;

export function enableDnsFallback(servers) {
  if (patched || !servers || !servers.length) return;
  patched = true;
  try {
    dns.setServers(servers);
  } catch (error) {
    console.warn(`[dns] Ignoring NEON_DNS_SERVERS: ${error.message}`);
    patched = false;
    return;
  }

  const originalLookup = dns.lookup;
  dns.lookup = function lookupWithFallback(hostname, options, callback) {
    let opts = options;
    let cb = callback;
    if (typeof opts === 'function') {
      cb = opts;
      opts = {};
    }
    if (typeof opts === 'number') opts = { family: opts };
    opts = opts || {};

    originalLookup.call(dns, hostname, opts, (err, address, family) => {
      if (!err) return cb(null, address, family);
      // System resolver failed → ask the configured DNS servers through c-ares.
      const finish = (addresses) => {
        if (!addresses || !addresses.length) return cb(err, address, family);
        if (opts.all) return cb(null, addresses.map((a) => ({ address: a, family: 4 })));
        return cb(null, addresses[0], 4);
      };
      try {
        dns.resolve4(hostname, (err2, addresses) => {
          if (err2 || !addresses || !addresses.length) return cb(err, address, family);
          return finish(addresses);
        });
      } catch {
        return cb(err, address, family);
      }
    });
  };
}
