"use client";
import { IoClose } from "react-icons/io5";
import dynamic from "next/dynamic";
import { useMap, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useContext,useState,useEffect,useRef } from "react";
import { SnitchContext } from "@/app/ContextApi/Context";
const MapContainer = dynamic(
()=>import("react-leaflet").then(m=>m.MapContainer),
{ssr:false}
);
const TileLayer = dynamic(
()=>import("react-leaflet").then(m=>m.TileLayer),
{ssr:false}
);

// 🔥 Map auto move component
function ChangeView({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, 15);
    }
  }, [center]);
  return null;
}

export default function LocationInformation({ setLocInfo }) {

  const { getAddresses, setAddresses } = useContext(SnitchContext);

  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [position, setPosition] = useState([20.5937, 78.9629]); // default India

  const mapRef = useRef(null);
  const debounceRef = useRef(null);

  // 🔥 Auto detect location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const lat = pos.coords.latitude;
          const lng = pos.coords.longitude;

          setPosition([lat, lng]);

          const address = await getAddressFromLatLng(lat, lng);

          setAddresses({
            lat,
            lng,
            address
          });
        },
        (err) => {
          console.log("Location error:", err);
        }
      );
    }
  }, []);

  // 🔥 Close control
  useEffect(() => {
    if (!getAddresses) {
      setLocInfo(false)
    } else {
      setLocInfo(true)
    }
  }, [getAddresses]);

  // 🔥 Reverse Geocoding
  const getAddressFromLatLng = async (lat, lng) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`,
        { headers: { "Accept-Language": "en" } }
      );
      const data = await res.json();
      return data.display_name;
    } catch {
      return "Address not found";
    }
  };

  // 🔥 Search with debounce
  const handleSearch = (value) => {
    setQuery(value);

    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(async () => {
      if (value.length < 3) {
        setResults([]);
        return;
      }

      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${value}`,
          { headers: { "Accept-Language": "en" } }
        );
        const data = await res.json();
        setResults(data);
      } catch (err) {
        console.log(err);
      }
    }, 500);
  };

  // 🔥 Map move event
  function LocationPicker() {
    useMapEvents({
      moveend: async (e) => {
        const map = e.target;
        const center = map.getCenter();

        const address = await getAddressFromLatLng(center.lat, center.lng);

        setAddresses({
          lat: center.lat,
          lng: center.lng,
          address,
        });
      }
    });
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-[99999]">

      <div className="w-[500px] bg-white rounded-xl shadow-lg overflow-hidden">

        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="font-semibold text-lg">Location Information</h2>
          <IoClose
            className="cursor-pointer text-xl"
            onClick={() => setLocInfo(false)}
          />
        </div>

        {/* 🔥 Search */}
        <div className="p-3 relative">
          <input
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search a new address"
            className="w-full border rounded-lg p-2 text-sm outline-none"
          />

          {results.length > 0 && (
            <div className="absolute w-full bg-white border mt-1 rounded shadow max-h-[150px] overflow-y-auto z-50">
              {results.map((item, i) => (
                <p
                  key={i}
                  onClick={() => {
                    const lat = parseFloat(item.lat);
                    const lng = parseFloat(item.lon);

                    setPosition([lat, lng]);

                    setAddresses({
                      lat,
                      lng,
                      address: item.display_name,
                    });

                    setQuery(item.display_name);
                    setResults([]);
                  }}
                  className="p-2 text-sm cursor-pointer hover:bg-gray-100"
                >
                  {item.display_name}
                </p>
              ))}
            </div>
          )}
        </div>

        {/* 🔥 Map */}
        <div className="relative">
          <div className="w-full h-[300px]">
            <MapContainer
              center={position}
              zoom={15}
              whenCreated={(mapInstance) => (mapRef.current = mapInstance)}
              className="h-full w-full"
            >
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              
              <ChangeView center={position} />
              <LocationPicker />
            </MapContainer>
          </div>

          {/* Pin */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full text-2xl">
            📍
          </div>

          {/* Tooltip */}
          <div className="absolute top-5 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-3 py-1 rounded">
            Order will be delivered here
          </div>
        </div>

        {/* 🔥 Address */}
        <div className="p-4 bg-gray-50">
          <p className="font-semibold">Selected Address</p>

          <p className="text-sm text-gray-600 mt-1">
            {getAddresses?.address || "Detecting location..."}
          </p>

          <button
            onClick={() => setLocInfo(false)}
            className="w-full mt-4 bg-[#139707] text-white py-3 cursor-pointer rounded-lg "
          >
            Confirm & Continue
          </button>
        </div>

      </div>
    </div>
  );
}