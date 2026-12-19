// Local-network workaround, loaded with `node --require` (see package.json scripts).
// Some ISP/router DNS servers refuse to resolve Neon's database hostnames. When the
// normal lookup fails, retry once through public resolvers. It never changes a lookup
// that already succeeds, so it is harmless on Vercel and on networks without the problem.
const dns = require("node:dns");

const resolver = new dns.Resolver();
resolver.setServers(["8.8.8.8", "1.1.1.1"]);
const original = dns.lookup;
dns.lookup = function (hostname, options, callback) {
  if (typeof options === "function") { callback = options; options = {}; }
  if (typeof options === "number") options = { family: options };
  original.call(dns, hostname, options, (err, address, family) => {
    if (!err) return callback(null, address, family);
    const wantAll = options && options.all;
    resolver.resolve4(hostname, (e4, a4) => {
      const tryV6 = () => resolver.resolve6(hostname, (e6, a6) => {
        if (e6 || !a6?.length) return callback(err);
        wantAll ? callback(null, a6.map((a) => ({ address: a, family: 6 }))) : callback(null, a6[0], 6);
      });
      if (e4 || !a4?.length) return tryV6();
      wantAll ? callback(null, a4.map((a) => ({ address: a, family: 4 }))) : callback(null, a4[0], 4);
    });
  });
};
