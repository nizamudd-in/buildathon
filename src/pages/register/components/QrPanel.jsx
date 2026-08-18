import { event } from "../../../data/event";

/**
 * The QR image itself must stay completely unmodified — no blur, filters,
 * opacity, transforms, or overlays on the <img> — so it always scans
 * cleanly. The white card behind it is just a light-background frame for
 * contrast against the page; it never touches the image's own pixels.
 */
export default function QrPanel({ qrRef }) {
  return (
    <div className="qr-panel" ref={qrRef}>
      <p className="qr-panel__label text-technical">
        SCAN TO PAY ₹{event.registrationFee}
      </p>
      <div className="qr-panel__card">
        <img
          className="qr-panel__image"
          src="/images/payment/builtathon-upi-qr.jpeg"
          alt={`UPI QR code to pay ₹${event.registrationFee} to ${event.paymentUpiId}`}
        />
      </div>
      <p className="qr-panel__hint">Pay using any UPI app</p>
    </div>
  );
}
