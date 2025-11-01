const AboutMainTab = () => {
  return (
    <div role="tabpanel" aria-labelledby="about-tab">
      <div className="space-y-8">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold pixel-font text-cyan-400">
            About Pakku
          </h2>
          <div className="space-y-3">
            <p className="leading-relaxed text-white/80">
              Pakku is a comprehensive platform to discover and purchase
              authentic Japanese products worldwide. Unlike simple proxy buying
              services, Pakku offers intelligent multi-search capabilities,
              real-time price comparison across major Japanese stores, and
              integrated B2B solutions for business buyers. Whether you&apos;re
              shopping for personal use, planning cross-border resale, or
              sourcing products at scale, Pakku connects you directly to
              Japan&apos;s best products with transparency and ease.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold pixel-font text-cyan-400">
            Search Methods
          </h2>
          <div className="space-y-3">
            <h3 className="text-xl font-bold mt-6 mb-3 pixel-font text-white">
              Word Search
            </h3>
            <p className="leading-relaxed text-white/80">
              Enter keywords in any language to find products across Japanese
              stores. Our intelligent search understands product names, brands,
              and categories to deliver the most relevant results from multiple
              marketplaces simultaneously.
            </p>

            <h3 className="text-xl font-bold mt-6 mb-3 pixel-font text-white">
              Photo Search
            </h3>
            <p className="leading-relaxed text-white/80">
              Upload any product image and let our AI vision technology identify
              and find similar or identical items available in Japan. Perfect
              for finding specific products when you know what they look like
              but not their exact names.
            </p>

            <h3 className="text-xl font-bold mt-6 mb-3 pixel-font text-white">
              Category Search
            </h3>
            <p className="leading-relaxed text-white/80">
              Browse organized product categories from electronics to fashion,
              anime collectibles to traditional crafts. Each category is curated
              to showcase the best of what Japanese stores have to offer.
            </p>

            <h3 className="text-xl font-bold mt-6 mb-3 pixel-font text-white">
              URL Search
            </h3>
            <p className="leading-relaxed text-white/80">
              Paste any product URL from Japanese stores and Pakku will fetch
              the item details, compare prices across platforms, and add it to
              your cart. Works with major Japanese e-commerce sites.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold pixel-font text-cyan-400">
            Key Features
          </h2>
          <div className="space-y-3">
            <h3 className="text-xl font-bold mt-6 mb-3 pixel-font text-white">
              Cart & Checkout
            </h3>
            <p className="leading-relaxed text-white/80">
              Streamlined purchasing experience with secure international
              payment processing. Add products from multiple Japanese stores to
              a single cart and checkout with confidence using major credit
              cards or PayPal.
            </p>

            <h3 className="text-xl font-bold mt-6 mb-3 pixel-font text-white">
              eBay Integration
            </h3>
            <p className="leading-relaxed text-white/80">
              Designed for resellers, this feature allows you to list Japanese
              products directly to eBay with simplified workflows. Manage
              inventory, set margins, and automate listings with built-in tools
              for cross-border commerce.
            </p>

            <h3 className="text-xl font-bold mt-6 mb-3 pixel-font text-white">
              Bulk Purchase
            </h3>
            <p className="leading-relaxed text-white/80">
              Exclusive box-level purchasing for verified business buyers.
              Access wholesale pricing, volume discounts, and business-friendly
              terms when ordering products by the case or pallet for
              distribution or retail.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutMainTab;
