import { useState } from "react";

const useUserLocation = () => {
  const [location, setLocation] = useState(null);
  const [locationError, setLocationError] = useState(false);

  const requestLocation = () => {
    return new Promise((resolve, reject) => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const locationData = {
              coords: {
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
              }
            };
            setLocation({
              lat: position.coords.latitude,
              lng: position.coords.longitude,
            });
            setLocationError(false);
            resolve(locationData);
          },
          (error) => {
            setLocationError(true);
            alert('Il tuo browser non permette la geolocalizzazione');
            reject(error);
          }
        );
      } else {
        setLocationError(true);
        alert('Geolocalizzazione non supportata dal tuo browser.');
        reject(new Error('Geolocalizzazione non supportata'));
      }
    });
  };

  return { location, locationError, requestLocation };
};

export default useUserLocation;