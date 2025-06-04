import React, { useState, useEffect, useCallback, useRef } from "react";
import { useLocation } from "react-router-dom";
import { GoogleMap, LoadScript, MarkerF, StandaloneSearchBox, Polygon,} from "@react-google-maps/api";

const apiKey = process.env.REACT_APP_GOOGLE_MAPS_API_KEY;

// Define libraries as a static constant outside the component
const libraries = ["places"];

const containerStyle = {
  width: "100%",
  height: "500px",
};

const center = {
  lat: 0,
  lng: 0,
};

const MapPolyComponent = ({ id, value, onChange }) => {
  const [currentPosition, setCurrentPosition] = useState(center);
  const [searchBox, setSearchBox] = useState(null);
  const [map, setMap] = useState(null);
  const [path, setPath] = useState(value || []);
  const location = useLocation();
  const polygonRef = useRef(null);
  const listenersRef = useRef([]);

  const onLoad = (ref) => setSearchBox(ref);

  const onPlacesChanged = () => {
    const places = searchBox.getPlaces();
    if (places.length > 0) {
      const place = places[0];
      const location = place.geometry.location;
      setCurrentPosition({
        lat: location.lat(),
        lng: location.lng(),
      });
      map.panTo(location);
    }
  };

  const handleMapClick = useCallback(
    (event) => {
      setPath((currentPath) => {
        const newPath = [
          ...currentPath,
          { lat: event.latLng.lat(), lng: event.latLng.lng() },
        ];
        if (onChange) {
          onChange({ id, value: newPath }); // Notify parent component
        }
        return newPath;
      });
    },
    [onChange, id]
  );

  const onEdit = useCallback(() => {
    if (polygonRef.current) {
      const nextPath = polygonRef.current
        .getPath()
        .getArray()
        .map((latLng) => ({
          lat: latLng.lat(),
          lng: latLng.lng(),
        }));
      setPath(nextPath);
      console.log("Polygon updated (edit or drag):", nextPath);
      if (onChange) {
        onChange({ id, value: nextPath }); // Notify parent component
      }
    }
  }, [onChange, id]);

  const onLoadMap = useCallback(
    (polygon) => {
      polygonRef.current = polygon;
      const path = polygon.getPath();
      listenersRef.current.push(
        path.addListener("set_at", onEdit),
        path.addListener("insert_at", onEdit),
        path.addListener("remove_at", onEdit)
      );
    },
    [onEdit]
  );

  const onUnmount = useCallback(() => {
    listenersRef.current.forEach((listener) => listener.remove());
    listenersRef.current = [];
    polygonRef.current = null;
  }, []);

  useEffect(() => {
    if (value) {
      setPath(value);
      console.log("Polygon path initialized from parent:", value);
    } else {
      setPath([]); // Reset path if value is undefined or null
    }
  }, [value]);

  useEffect(() => {
    if (
      location.pathname.startsWith('/CreateProject/') ||
      location.pathname.startsWith('/Settings/SectionSetting/') ||
      location.pathname.startsWith('/Settings/ProjectSetting/') 
    ) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setCurrentPosition({
            lat: latitude,
            lng: longitude,
          });
        },
        (error) => {
          console.error("Geolocation error:", error);
        }
      );
    }
  }, [location.pathname]);

  return (
    <LoadScript
      googleMapsApiKey={apiKey}
      libraries={libraries} // Pass static libraries constant here
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" }}>
        <StandaloneSearchBox onLoad={onLoad} onPlacesChanged={onPlacesChanged}>
          <input
            type="text"
            placeholder="Search for a location"
            style={{
              width: "700px",
              padding: "8px 12px",
              border: "1px solid rgba(0, 0, 0, 0.10)",
              borderRadius: "6px",
            }}
          />
        </StandaloneSearchBox>
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={currentPosition}
          zoom={10}
          onClick={handleMapClick} // Click to add points
          onLoad={(mapInstance) => setMap(mapInstance)} // Store Google Maps instance
        >
          <MarkerF position={currentPosition} />
          <Polygon path={path} options={{ fillColor: "lightblue", strokeColor: "blue", }} editable draggable 
            onMouseUp={onEdit} 
            onDragEnd={onEdit}
            onLoad={onLoadMap}
            onUnmount={onUnmount}
          />
        </GoogleMap>
      </div>
    </LoadScript>
  );
};

export default MapPolyComponent;