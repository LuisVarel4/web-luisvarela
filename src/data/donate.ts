/** Payment details shown at /donate/ and /es/donate/. Everything here is public. */
export const donate = {
  /** Bre-B key, linked to Nequi. If it changes, replace the QR image too: it contains the key. */
  breb: '@NEQUILUI80316',
  /** The QR code from the Nequi app, redrawn with the same data and without the frame. */
  brebQr: '/donate/bre-b.png',
  /** Wompi payment link, for cards from any country. Its QR image contains the link. */
  wompi: 'https://checkout.wompi.co/l/VPOS_zoOfsv',
  wompiQr: '/donate/wompi.png',
};
