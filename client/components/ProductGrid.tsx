export default function ProductGrid() {
  const products = [
    {
      name: "Kozmo",
      description: "Ground coffee, medium roast",
      price: "$19.99",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/8d781fae94f3b64f2db1bb068c9e292cfc82b38b?width=1633"
    },
    {
      name: "Lunar",
      description: "Ground coffee, light roast",
      price: "$24.99",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/ab568001d8aa81bd3a0d11f72e7d0204c626968f?width=1633"
    },
    {
      name: "The One",
      description: "Ground coffee, medium roast",
      price: "$14.99",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/a95cd525d61b733c2f2ee0d7e1d342b1a118407c?width=1633"
    },
    {
      name: "Artem",
      description: "Ground coffee, light roast",
      price: "$19.99",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/df6040172890a6e85aa4631e81260c6e7af8170a?width=1633"
    },
    {
      name: "Naiss",
      description: "Ground coffee, medium roast",
      price: "$19.99",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/724a97d947df52f9f9e0e6751f93e6609194ef90?width=1633"
    },
    {
      name: "Krishna",
      description: "Ground coffee, medium roast",
      price: "$19.99",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/3cd981d3c93585ba1c34c889496d593e1141c7ce?width=1635"
    }
  ];

  return (
    <section className="bg-koffee-gray rounded-3xl p-4">
      {/* Header Section */}
      <div className="text-center py-20 px-4">
        <div className="flex justify-center mb-5">
          <div className="w-[60px] h-[60px] bg-koffee-green rounded-full border border-koffee-dark-blue flex items-center justify-center relative">
            <svg width="60" height="61" viewBox="0 0 60 61" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g clipPath="url(#clip0_1_4231)">
                <path d="M0.382004 30.4999C0.382004 14.1469 13.639 0.889893 29.992 0.889893C46.346 0.889893 59.603 14.1469 59.603 30.4999C59.603 46.8529 46.346 60.1099 29.992 60.1099C13.639 60.1099 0.382004 46.8529 0.382004 30.4999Z" fill="#93F3AA" stroke="#1D1A40" strokeWidth="0.779221" strokeLinejoin="round"/>
                <path d="M21.195 24.645C21.195 18.214 22.403 13 23.893 13C25.382 13 26.59 18.214 26.59 24.645C26.59 31.076 25.382 36.29 23.893 36.29C22.403 36.29 21.195 31.076 21.195 24.645Z" fill="#1D1A40" stroke="#1D1A40" strokeWidth="0.48" strokeLinejoin="round"/>
                <path d="M33.949 24.645C33.949 18.214 35.157 13 36.647 13C38.136 13 39.344 18.214 39.344 24.645C39.344 31.076 38.136 36.29 36.647 36.29C35.157 36.29 33.949 31.076 33.949 24.645Z" fill="#1D1A40" stroke="#1D1A40" strokeWidth="0.48" strokeLinejoin="round"/>
                <path d="M49.601 38.79C46.433 45.661 38.849 50.5 29.996 50.5C21.143 50.5 13.559 45.661 10.391 38.79M49.601 38.79C50.27 39.176 51.034 39.177 51.543 38.847M49.601 38.79C48.932 38.404 48.55 37.743 48.581 37.137M10.391 38.79C9.722 39.176 8.959 39.177 8.449 38.847M10.391 38.79C11.06 38.403 11.443 37.743 11.412 37.137" stroke="#1D1A40" strokeWidth="0.779221" strokeLinejoin="round"/>
              </g>
              <defs>
                <clipPath id="clip0_1_4231">
                  <rect width="60" height="60" fill="white" transform="translate(0 0.5)"/>
                </clipPath>
              </defs>
            </svg>
          </div>
        </div>
        
        <h2 className="text-koffee-dark-blue font-inter text-[56px] font-bold leading-[60px] tracking-[-2.24px] max-w-[545px] mx-auto">
          Roasted goodness to your doorstep!
        </h2>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
        {products.map((product, index) => (
          <div key={index} className="bg-white rounded-2xl overflow-hidden">
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex justify-between items-center">
              <div>
                <p className="text-koffee-text-gray text-sm font-normal leading-6">
                  {product.description}
                </p>
              </div>
              <div className="bg-koffee-gray rounded-full px-3 py-3 flex items-center">
                <span className="text-koffee-dark-blue text-sm font-semibold leading-6">
                  {product.price}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
