import React, { useState, useEffect } from 'react';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import { useNavigate } from 'react-router-dom';
import { Carousel } from 'primereact/carousel';
import { Skeleton } from 'primereact/skeleton';

export default function HomePage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [carouselItems, setCarouselItems] = useState([]);

  // Simulate loading data
  useEffect(() => {
    setTimeout(() => {
      setCarouselItems([
        { title: 'New Inventory Features', image: '/images/img-1.jpg' },
        { title: 'Product Launch', image: '/images/img-2.jpg' },
        { title: 'Customer Stories', image: '/images/img-3.jpg' },
        { title: 'Customer Stories', image: '/images/img-4.jpg' }
      ]);
      setLoading(false);
    }, 1500);
  }, []);

  const carouselTemplate = (item) => (
    <div className="text-center p-2">
      <img src={item.image} alt={item.title} style={{ width: '100%', borderRadius: '10px' }} />
      <h5 className="mt-2">{item.title}</h5>
    </div>
  );

  return (
    <div className="p-4">
      {/* Top right login/register */}
      <div className="flex justify-content-end gap-2 mb-3">
        <Button label="Login" icon="pi pi-sign-in" onClick={() => navigate('/login')} />
        <Button label="Register" icon="pi pi-user-plus" className="p-button-secondary" onClick={() => navigate('account/register')} />
      </div>

      <h1 className="text-4xl font-bold mb-3">🏢 Welcome to Our Company</h1>
      <p className="text-lg mb-4">Check out our latest activities and products.</p>

      {/* Carousel or Skeleton */}
      {loading ? (
        <div className="mb-5">
          <Skeleton width="100%" height="300px" borderRadius="10px" className="mb-2" />
        </div>
      ) : (
        <Carousel
          value={carouselItems}
          itemTemplate={carouselTemplate}
          numVisible={1}
          numScroll={1}
          circular
          autoplayInterval={4000}
          className="mb-5"
        />
      )}

      {/* Activities Section */}
      <div className="grid">
        {[0, 1].map((_, index) => (
          <div key={index} className="col-12 md:col-6">
            {loading ? (
              <Card className="mb-3 shadow-2">
                <Skeleton width="80%" height="20px" className="mb-2" />
                <Skeleton width="100%" height="60px" />
              </Card>
            ) : (
              <Card title={index === 0 ? '🛠️ Development Updates' : '📦 New Products'} className="mb-3 shadow-2">
                <p>
                  {index === 0
                    ? 'Our team just launched version 2.0 of the inventory system.'
                    : '5 new product categories have been added this month.'}
                </p>
              </Card>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
