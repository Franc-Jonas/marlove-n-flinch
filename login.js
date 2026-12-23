(function () {
  var form = document.getElementById('login');
  var err = document.getElementById('err');
  function bytes(b64) {
    return Uint8Array.from(atob(b64), function (c) { return c.charCodeAt(0); });
  }
  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    err.style.display = 'none';
    try {
      var text = document.getElementById('u').value + '\n' + document.getElementById('p').value;
      var base = await crypto.subtle.importKey('raw', new TextEncoder().encode(text), 'PBKDF2', false, ['deriveKey']);
      var key = await crypto.subtle.deriveKey(
        { name: 'PBKDF2', salt: bytes(VAULT.salt), iterations: VAULT.iterations, hash: 'SHA-256' },
        base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
      var plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(VAULT.iv) }, key, bytes(VAULT.data));
      document.getElementById('main').innerHTML = new TextDecoder().decode(plain);
      document.getElementById('side').style.display = 'none';
      document.getElementById('main').style.width = '100%';
    } catch (x) {
      err.style.display = 'block';
    }
  });
})();
