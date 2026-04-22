import { useEffect, useState } from "react";

const useLocation = () => {
  const [position, setPosition] = useState({
    latitude: 0,
    longitude: 0,
  });
  const [locationModalOpen, setLocationModalOpen] = useState(false);

  const fetchLocation = () => {
    if (!navigator.geolocation) {
      console.error("Geolocation is not supported by this browser.");
      setLocationModalOpen(true);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords: { latitude, longitude } }) => {
        setPosition({ latitude, longitude });
      },
      (error) => {
        console.error("Error fetching location:", error.message);
        setLocationModalOpen(true);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  useEffect(() => {
    fetchLocation();
  }, []);

  return { position, locationModalOpen, setLocationModalOpen, setPosition };
};

export default useLocation;
