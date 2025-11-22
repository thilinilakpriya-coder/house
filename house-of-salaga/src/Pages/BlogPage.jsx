import React from "react";
import "./BlogPage.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function BlogPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-text-light dark:text-text-dark min-h-screen">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden group/design-root">
        <div className="layout-container flex h-full grow flex-col">
          
          <Navbar />

          {/* ========= MAIN CONTENT ========= */}
          <main className="flex-1">
            <div className="mx-auto flex max-w-7xl flex-col px-4 py-10 sm:px-6 lg:px-8 lg:py-16">

              {/* Page Heading */}
              <div className="page-heading">
                <h1 className="page-title">
                  Fashion Blogs & Customer Reviews
                </h1>
                <p className="page-subtitle">
                  Discover style guides, behind-the-scenes stories, and hear from our valued
                  customers.
                </p>
              </div>

              {/* Blog Grid */}
              <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {/* Blog Card 1 */}
                <a href="#" className="blog-card group block">
                  <div className="blog-image-wrapper">
                    <img
                      src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&h=400&fit=crop"
                      alt="Summer Fashion Trends"
                      className="blog-image"
                    />
                  </div>
                  <div className="blog-content">
                    <h3 className="blog-title">Summer Fashion Trends 2024</h3>
                    <p className="blog-excerpt">
                      Discover the hottest fashion trends this summer with our curated collection of styles and must-haves.
                    </p>
                    <a href="#" className="blog-read-more">Read More</a>
                  </div>
                </a>

                {/* Blog Card 2 */}
                <a href="#" className="blog-card group block">
                  <div className="blog-image-wrapper">
                    <img
                      src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=400&fit=crop"
                      alt="Sustainable Fashion"
                      className="blog-image"
                    />
                  </div>
                  <div className="blog-content">
                    <h3 className="blog-title">Sustainable Fashion Guide</h3>
                    <p className="blog-excerpt">
                      Learn how to build an eco-friendly wardrobe without compromising on style and comfort.
                    </p>
                    <a href="#" className="blog-read-more">Read More</a>
                  </div>
                </a>

                {/* Blog Card 3 */}
                <a href="#" className="blog-card group block">
                  <div className="blog-image-wrapper">
                    <img
                      src="https://source.unsplash.com/400x400/?fashion,style"
                      alt="Styling Tips"
                      className="blog-image"
                    />
                  </div>
                  <div className="blog-content">
                    <h3 className="blog-title">5 Styling Tips for Every Season</h3>
                    <p className="blog-excerpt">
                      Master the art of seasonal styling with our expert tips and outfit combinations.
                    </p>
                    <a href="#" className="blog-read-more">Read More</a>
                  </div>
                </a>
              </div>

              {/* Customer Review Section */}
              <div className="mt-20 sm:mt-24 lg:mt-32">
                <div className="reviews-header">
                  <div>
                    <h2 className="reviews-title">Customer Reviews</h2>
                    <p className="reviews-subtitle">
                      Real feedback from our amazing customers.
                    </p>
                  </div>

                  <button className="btn-primary">
                    <span>Write a Review</span>
                  </button>
                </div>

                {/* Reviews Feed */}
                <div className="mt-10 flow-root">
                  <div>

                    {/* Review Card 1 */}
                    <div className="review-card">
                      <div className="reviewer-avatar">SJ</div>
                      <div className="flex-1">
                        <div className="review-header">
                          <div className="reviewer-info">
                            <h4 className="reviewer-name">Sarah Johnson</h4>
                            <p className="verified-badge">Verified Purchase</p>
                          </div>
                          <div className="star-rating">★★★★★</div>
                        </div>
                        <p className="review-text">
                          Amazing quality and fast shipping! The dress fit perfectly and arrived in beautiful condition. Highly recommend House of Salaga!
                        </p>
                      </div>
                    </div>

                    {/* Review Card 2 */}
                    <div className="review-card">
                      <div className="reviewer-avatar">MC</div>
                      <div className="flex-1">
                        <div className="review-header">
                          <div className="reviewer-info">
                            <h4 className="reviewer-name">Michael Chen</h4>
                            <p className="verified-badge">Verified Purchase</p>
                          </div>
                          <div className="star-rating">★★★★★</div>
                        </div>
                        <p className="review-text">
                          Excellent customer service and beautiful collection. The pieces are versatile and timeless. Will definitely order again!
                        </p>
                      </div>
                    </div>

                    {/* Review Card 3 */}
                    <div className="review-card">
                      <div className="reviewer-avatar">EW</div>
                      <div className="flex-1">
                        <div className="review-header">
                          <div className="reviewer-info">
                            <h4 className="reviewer-name">Emma Williams</h4>
                            <p className="verified-badge">Verified Purchase</p>
                          </div>
                          <div className="star-rating">★★★★☆</div>
                        </div>
                        <p className="review-text">
                          Great styles and quality! My only suggestion would be to expand the size range. Otherwise, very happy with my purchase.
                        </p>
                      </div>
                    </div>

                  </div>
                </div>
              </div>

            </div>
          </main>

        </div>
      </div>
       <Footer />
    </div>
  );
}
