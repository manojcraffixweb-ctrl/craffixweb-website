import { Helmet } from "react-helmet-async";
import ProductsHero from "../../components/Products/ProductsHero/ProductsHero";
import FeaturedProducts from "../../components/Products/FeaturedProducts/FeaturedProducts";
import ProductComparison from "../../components/Products/ProductComparison/ProductComparison";
import Industries from "../../components/Products/Industries/Industries";
import ProductRoadmap from "../../components/Products/ProductRoadmap/ProductRoadmap";
import ProductFAQ from "../../components/Products/ProductFAQ/ProductFAQ";
import CTA from "../../components/CTA/CTA";

function Products() {
  return (
    <>
      <Helmet>
        <title>Products | CraffixWeb Technologies</title>
        <meta
          name="description"
          content="Explore CraffixWeb software products including CrewDesk, Craffix AI, and Custom Business Software built for modern organizations."
        />
      </Helmet>

      <div className="products-page">
        <ProductsHero />
        <FeaturedProducts />
        <ProductComparison />
        <Industries />
        <ProductRoadmap />
        <ProductFAQ />
        <CTA />
      </div>
    </>
  );
}

export default Products;
