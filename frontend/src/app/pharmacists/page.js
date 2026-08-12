"use client";

import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import styles from "../../styles/Pharmacists.module.css";

// Fix Leaflet marker icons in Next.js
const pharmacyIcon = new L.Icon({
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Component to move map when user's location changes
function MapUpdater({ location }) {
  const map = useMap();

  useEffect(() => {
    if (location) {
      map.setView([location.lat, location.lng], 14);
    }
  }, [location, map]);

  return null;
}

export default function Pharmacists() {
  const [userLocation, setUserLocation] = useState(null);
  const [pharmacists, setPharmacists] = useState([]);
  const [selectedPharmacist, setSelectedPharmacist] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getUserLocation();
  }, []);

  const getUserLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const location = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };

        setUserLocation(location);

        await fetchNearbyPharmacies(location);
      },
      (error) => {
        console.error(error);
        setError(
          "Location access was denied. Please allow location access and refresh the page."
        );
        setLoading(false);
      }
    );
  };

  const fetchNearbyPharmacies = async (location) => {
    try {
      const response = await fetch(
        "http://localhost:5000/nearby-pharmacies",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(location),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch pharmacy data");
      }

      const data = await response.json();

      console.log("Pharmacy data:", data);

      // Backend directly returns an array
      setPharmacists(data);
    } catch (error) {
      console.error(error);
      setError("Unable to fetch nearby pharmacies.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Find a Pharmacist</h2>

      {loading && (
        <p>Getting your location and nearby pharmacies...</p>
      )}

      {error && (
        <p style={{ color: "red", margin: "10px" }}>
          {error}
        </p>
      )}

      {userLocation && (
        <MapContainer
          center={[userLocation.lat, userLocation.lng]}
          zoom={14}
          className={styles.mapContainer}
        >
          {/* OpenStreetMap */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <MapUpdater location={userLocation} />

          {/* User location */}
          <Marker
            position={[userLocation.lat, userLocation.lng]}
          >
            <Popup>
              <strong>Your Location</strong>
            </Popup>
          </Marker>

          {/* Nearby pharmacies */}
          {pharmacists.map((pharmacist, index) => (
            <Marker
              key={index}
              position={[
                pharmacist.latitude,
                pharmacist.longitude,
              ]}
              icon={pharmacyIcon}
              eventHandlers={{
                click: () => {
                  setSelectedPharmacist(pharmacist);
                },
              }}
            >
              <Popup>
                <strong>{pharmacist.name}</strong>
                <br />

                Address:{" "}
                {pharmacist.address || "Not available"}

                <br />

                Phone:{" "}
                {pharmacist.phone || "Not available"}
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      )}

      <div className={styles.sidebar}>
        <h3>
          Nearby Pharmacies
        </h3>

        {selectedPharmacist && (
          <div className={styles.pharmacistItem}>
            <h4>{selectedPharmacist.name}</h4>

            <p>
              Address:{" "}
              {selectedPharmacist.address ||
                "Not available"}
            </p>

            <p>
              Phone:{" "}
              {selectedPharmacist.phone ||
                "Not available"}
            </p>
          </div>
        )}

        <div className={styles.pharmacistList}>
          {pharmacists.map((pharmacist, index) => (
            <div
              key={index}
              className={styles.pharmacistItem}
              onClick={() =>
                setSelectedPharmacist(pharmacist)
              }
              style={{ cursor: "pointer" }}
            >
              <h4>{pharmacist.name}</h4>

              <p>
                {pharmacist.address ||
                  "Address not available"}
              </p>

              <p>
                📞{" "}
                {pharmacist.phone ||
                  "Not available"}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}