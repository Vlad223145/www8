import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import CardSections from '../components/CardSections';
import ProductGrid from '../components/ProductGrid';
import Newsletter from '../components/Newsletter';
import Footer from '../components/Footer';

export default function Index() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <main className="max-w-[2560px] mx-auto p-4 pt-32 space-y-4">
        <Hero />
        <CardSections />
        <ProductGrid />
        <Newsletter />
        <Footer />
      </main>
    </div>
  );
}
