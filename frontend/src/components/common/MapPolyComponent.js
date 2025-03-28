import React, { useState, useEffect, useCallback, useRef } from "react";
import { useLocation } from "react-router-dom";
import {
  GoogleMap,
  LoadScript,
  Marker,
  StandaloneSearchBox,
  Polygon,
} from "@react-google-maps/api";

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
          onChange({ id, value: newPath });
        }
        return newPath;
      });
    },
    [onChange, id]
  );

  useEffect(() => {
    if (
      location.pathname === "/CreateProject/" ||
      location.pathname === "/CreateSection/"
    ) {
      navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords;
        setCurrentPosition({
          lat: latitude,
          lng: longitude,
        });
      });
    }
  }, [location.pathname]);

  const polygonRef = useRef(null);
  const listenersRef = useRef([]);

  const onEdit = useCallback(() => {
    if (polygonRef.current) {
      const nextPath = polygonRef.current
        .getPath()
        .getArray()
        .map((latLng) => {
          return { lat: latLng.lat(), lng: latLng.lng() };
        });
      setPath(nextPath);
      if (onChange) {
        onChange({ id, value: nextPath }); // onChange 호출
      }
    }
  }, [onChange, id, setPath]); // id를 종속성 배열에 추가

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
    listenersRef.current.forEach((lis) => lis.remove());
    polygonRef.current = null;
  }, []);

  return (
    <LoadScript
      googleMapsApiKey="AIzaSyCuEJhyv5N1zWh-PQW8RLecdim8rbd_2i4"
      libraries={["places"]}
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
          onClick={handleMapClick}
          onLoad={(mapInstance) => setMap(mapInstance)}
        >
          <Marker position={currentPosition} />
          <Polygon
            path={path}
            options={{
              fillColor: "lightblue",
              strokeColor: "blue",
            }}
            editable
            draggable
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