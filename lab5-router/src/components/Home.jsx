import React from 'react';
import Carousel from 'react-bootstrap/Carousel';

export default function Home() {
  const slides = [
    { id: 1, src: '/images/slide1.jpg', alt: 'First slide' },
    { id: 2, src: '/images/slide2.jpg', alt: 'Second slide' },
    { id: 3, src: '/images/slide3.jpg', alt: 'Third slide' }
  ];

  const menuItems = [
    { id: 1, src: '/images/menu-01.jpg', alt: 'Menu 1' },
    { id: 2, src: '/images/menu-02.jpg', alt: 'Menu 2' },
    { id: 3, src: '/images/menu-03.jpg', alt: 'Menu 3' },
    { id: 4, src: '/images/menu-04.jpg', alt: 'Menu 4' },
    { id: 5, src: '/images/menu-05.jpg', alt: 'Menu 5' },
    { id: 6, src: '/images/menu-06.jpg', alt: 'Menu 6' }
  ];

  return (
    <div className="home-container">
      {/* Slide Carousel Section */}
      <div className="carousel-wrapper mb-4">
        <Carousel interval={3000} fade>
          {slides.map(slide => (
            <Carousel.Item key={slide.id}>
              <img
                className="d-block w-100 carousel-img"
                src={slide.src}
                alt={slide.alt}
              />
            </Carousel.Item>
          ))}
        </Carousel>
      </div>

      {/* Circular Menu Items Section */}
      <div className="menu-circles-container d-flex justify-content-center align-items-center gap-4 flex-wrap my-4">
        {menuItems.map(item => (
          <div key={item.id} className="menu-circle-item">
            <img
              src={item.src}
              alt={item.alt}
              className="rounded-circle menu-thumb"
            />
          </div>
        ))}
      </div>

      {/* Home Greeting Title */}
      <div className="home-title-wrapper mt-3 text-start">
        <h1 className="home-title">This is Home Page</h1>
      </div>
    </div>
  );
}
