const crypto = require('crypto');

function anotherInsecurePassword() {
  // GOOD: the random suffix is cryptographically secure
  const bytes = crypto.randomBytes(7); // 56 bits total
  const high = bytes.readUIntBE(0, 6); // 48 bits
  const low = bytes[6] & 0x1f; // keep 5 bits to make 53 bits total
  var suffix = (high * 32 + low) / 0x20000000000000; // divide by 2^53
  var password = "sssAAAA" + suffix;
  return password;
}