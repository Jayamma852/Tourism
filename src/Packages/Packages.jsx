import React from 'react';
import './Packages.css';

const Packages = () => {
  const places = [
    { id: 1, name: 'Eiffel Tower, Paris', image: 'https://t4.ftcdn.net/jpg/04/06/66/89/360_F_406668973_3X2cGom7KOgKaLfH7Fyjw7nnUegRlunf.jpg', link: '/paris' },
    { id: 2, name: 'Grand Canyon, USA', image: 'https://static.india.com/wp-content/uploads/2018/08/15-travel-grand-canyon-usa-3.jpg?impolicy=Medium_Resize&w=1200&h=800', link: '/grandcanyon' },
    
    { id: 3, name: 'Santorini, Greece', image: 'https://plus.unsplash.com/premium_photo-1661964149725-fbf14eabd38c?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2FudG9yaW5pfGVufDB8fDB8fHww', link: '/santorini' },
    { id: 4, name: 'Dudhsagar falls, Goa', image: 'https://static.toiimg.com/photo/100130047.cms', link: '/paris' },
    { id: 5, name: 'Cherry blossom, Korea', image: 'https://static.wixstatic.com/media/11062b_1da96932432c4ec493a0305044b6c388~mv2.jpeg/v1/fill/w_980,h_600,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/11062b_1da96932432c4ec493a0305044b6c388~mv2.jpeg', link: '/grandcanyon' },
    
    { id: 6, name: 'Lal Bagh, Bengaluru', image: 'https://www.holidify.com/images/cmsuploads/compressed/shutterstock_154851008_20200123162547_20200123162603.png', link: '/santorini' },
    
    
  ];

  return (
    <div className="image-gallery">
      {places.map((place) => (
        <div key={place.id} className="image-card">
          <img src={place.image} alt={place.name} className="place-image" />
          <h3 className="place-name">{place.name}</h3>
          <a href={place.link} className="read-more-btn">
            Read More
          </a>
        </div>
      ))}
    </div>
  );
};

export default Packages;
