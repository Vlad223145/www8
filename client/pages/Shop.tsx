import Navigation from '../components/Navigation';
import Newsletter from '../components/Newsletter';
import Footer from '../components/Footer';

export default function Shop() {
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
      image: "https://api.builder.io/api/v1/image/assets/TEMP/cacaf9b01a349909514e5da9abfa5bbe27753081?width=1633"
    },
    {
      name: "The One®",
      description: "Ground coffee, medium roast",
      price: "$14.99",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/a95cd525d61b733c2f2ee0d7e1d342b1a118407c?width=1633"
    },
    {
      name: "Arkan",
      description: "Ground coffee, light roast",
      price: "$19.99",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/df6040172890a6e85aa4631e81260c6e7af8170a?width=1633"
    },
    {
      name: "Nairo",
      description: "Ground coffee, medium roast",
      price: "$19.99",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/724a97d947df52f9f9e0e6751f93e6609194ef90?width=1633"
    },
    {
      name: "Krishna",
      description: "Ground coffee, medium roast",
      price: "$19.99",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/ce0e2ca5a5d5161522fdf9d893aa36a7754c6541?width=1633"
    },
    {
      name: "Kozmo Plus",
      description: "Ground coffee, double medium roast",
      price: "$34.99",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/8d781fae94f3b64f2db1bb068c9e292cfc82b38b?width=1633"
    },
    {
      name: "Lunar Plus",
      description: "Ground coffee, double light roast",
      price: "$34.99",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/cacaf9b01a349909514e5da9abfa5bbe27753081?width=1633"
    },
    {
      name: "The One® Plus",
      description: "Ground coffee, double medium roast",
      price: "$49.99",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/a95cd525d61b733c2f2ee0d7e1d342b1a118407c?width=1633"
    },
    {
      name: "Arkan Plus",
      description: "Ground coffee, double light roast",
      price: "$34.99",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/df6040172890a6e85aa4631e81260c6e7af8170a?width=1633"
    },
    {
      name: "Nairo Plus",
      description: "Ground coffee, double medium roast",
      price: "$34.99",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/724a97d947df52f9f9e0e6751f93e6609194ef90?width=1633"
    },
    {
      name: "Krishna Plus",
      description: "Ground coffee, double medium roast",
      price: "$34.99",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/ce0e2ca5a5d5161522fdf9d893aa36a7754c6541?width=1633"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <main className="max-w-[2560px] mx-auto p-4 pt-32 space-y-4">
        {/* Hero Header */}
        <section className="bg-koffee-purple rounded-3xl py-28 px-28 text-center">
          <div className="pt-10">
            <h1 className="text-white font-archivo text-[175px] font-semibold leading-[190px] tracking-[-7px] mb-2">
              SHOP
            </h1>
            <p className="text-white font-inter text-[34px] font-bold leading-[40px] tracking-[-1.02px]">
              Goodness to your doorstep.
            </p>
          </div>
        </section>

        {/* Products Section */}
        <section className="bg-koffee-gray rounded-3xl p-4">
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
                  <div className="flex-1">
                    <h3 className="text-koffee-dark-blue font-inter text-base font-bold leading-6 mb-1">
                      {product.name}
                    </h3>
                    <p className="text-koffee-text-gray text-sm font-normal leading-6">
                      {product.description}
                    </p>
                  </div>
                  <div className="bg-koffee-gray rounded-full px-3 py-3 flex items-center ml-4">
                    <span className="text-koffee-dark-blue text-sm font-semibold leading-6">
                      {product.price}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <Newsletter />
        <Footer />
      </main>
    </div>
  );
}
