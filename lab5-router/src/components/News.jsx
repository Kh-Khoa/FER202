import React from 'react';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

export default function News() {
  const newLists = [
    { id: 1, title: 'Woman bakes expletive-laden pies to ‘get a rise’ out of her grandmother in annual tradition', description: '“What started as a means to get a rise out of my Grammy has snowballed into a weird family tradition,” wrote Jess Lydon.', images: 'images/event-1.jpg' },
    { id: 2, title: 'Martha Stewart shows off her 30 pies after canceled Thanksgiving dinner plans', description: 'Queen of Thanksgiving Martha Stewart may not be hosting a turkey dinner this year but fret not, she will still be celebrating with literally 30 pies.', images: 'images/event-2.jpg' },
    { id: 3, title: 'Burger King is testing a new breakfast sandwich', description: 'This is a win for the flatbread fans.', images: 'images/event-3.jpg' },
    { id: 4, title: 'Popeyes permanently adds chicken wings to its menu', description: 'And you can get ’em in five different flavors.', images: 'images/event-4.jpg' },
    { id: 5, title: 'Top salmon with a sizzling mix of aromatics and spices', description: 'Tadka is a ubiquitous South Asian technique that adds a dramatic last-minute coat of flavor.', images: 'images/event-5.jpg' },
    { id: 6, title: '80 Christmas dinner ideas for the ultimate holiday feast', description: 'Build the perfect Christmas menu with these delicious recipes.', images: 'images/event-6.jpg' },
    { id: 7, title: 'How to make the easiest prime rib roast for the holidays', description: 'Use these tips and tricks to make a juicy and amazingly delicious prime rib roast.', images: 'images/event-7.jpg' },
    { id: 8, title: 'Turn leftover turkey into a flavorful Waldorf salad', description: 'This light, bright turkey salad is the best post-Thanksgiving lunch.', images: 'images/event-8.jpg' },
  ];

  return (
    <div className="news-container my-4">
      <h2 className="news-page-title mb-4">Latest Culinary News</h2>
      <Row xs={1} md={2} lg={3} xl={4} className="g-4">
        {newLists.map((news) => {
          // Add leading slash if not present
          const imgPath = news.images.startsWith('/') ? news.images : '/' + news.images;
          return (
            <Col key={news.id}>
              <Card className="news-card h-100 shadow-sm border-0">
                <div className="news-card-img-wrapper">
                  <Card.Img 
                    variant="top" 
                    src={imgPath} 
                    alt={news.title}
                    className="news-card-img"
                  />
                </div>
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="news-card-title">{news.title}</Card.Title>
                  <Card.Text className="news-card-desc text-muted flex-grow-1">
                    {news.description}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>
    </div>
  );
}
