import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-brand-light-bg flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        {/* Logo */}
        <div className="mb-8">
          <span className="text-2xl font-heading font-black text-brand-navy">
            DOOR<span className="text-brand-orange">2</span>FIX MOBILE
          </span>
        </div>

        {/* 404 Display */}
        <div className="text-8xl font-heading font-black text-brand-orange mb-4">
          404
        </div>

        <h1 className="text-2xl font-heading font-bold text-brand-navy mb-3">
          Page Not Found
        </h1>
        <p className="text-gray-500 mb-8">
          The page you are looking for doesn&apos;t exist or has been moved. Let us help you get back on track!
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="bg-brand-orange text-white px-6 py-3 rounded-lg font-semibold hover:bg-brand-orange-light transition-colors"
          >
            Go Home
          </Link>
          <a
            href="https://wa.me/917436020661"
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-brand-navy text-brand-navy px-6 py-3 rounded-lg font-semibold hover:bg-brand-navy hover:text-white transition-colors"
          >
            WhatsApp Us
          </a>
        </div>

        {/* Contact info */}
        <p className="mt-8 text-sm text-gray-400">
          Need help? Call us:{" "}
          <a href="tel:7436020661" className="text-brand-orange font-semibold hover:underline">
            7436020661
          </a>
        </p>
      </div>
    </div>
  );
}
