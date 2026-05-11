"use client";
import { useEffect, useMemo, useCallback, useRef } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import { coverageCities } from "@/data/content";
import type { CoverageCity } from "@/types/content";

// ============================================================
// 🎯 Props
// ============================================================
interface MapContentProps {
  filteredCities: CoverageCity[];
  hoveredCity: string | null;
  onHover: (id: string | null) => void;
  showIran: boolean;
  showRoutes: boolean;
}

// ============================================================
// 📍 Custom Icons
// ============================================================
const createIranIcon = (isHovered: boolean) =>
  new L.DivIcon({
    className: "custom-marker-icon",
    html: `
      <div style="
        width: ${isHovered ? 36 : 28}px;
        height: ${isHovered ? 36 : 28}px;
        background: linear-gradient(135deg, #f59e0b, #d97706);
        border: 3px solid #fef3c7;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 ${isHovered ? 4 : 2}px ${isHovered ? 12 : 6}px rgba(245,158,11,0.4);
        transition: all 0.3s;
        font-size: ${isHovered ? 15 : 11}px;
      ">
        <span style="color: white; font-weight: bold;">🚛</span>
      </div>
      ${
        isHovered
          ? `<div style="
              position: absolute;
              top: -30px;
              left: 50%;
              transform: translateX(-50%);
              background: #1e3a5f;
              color: white;
              padding: 3px 10px;
              border-radius: 6px;
              font-size: 11px;
              font-weight: bold;
              white-space: nowrap;
              box-shadow: 0 2px 8px rgba(0,0,0,0.2);
            ">مبدأ</div>`
          : ""
      }
    `,
    iconSize: [isHovered ? 36 : 28, isHovered ? 36 : 28],
    iconAnchor: [isHovered ? 18 : 14, isHovered ? 18 : 14],
  });

const createIraqIcon = (isHovered: boolean, cityName: string) =>
  new L.DivIcon({
    className: "custom-marker-icon",
    html: `
      <div style="
        position: relative;
        width: ${isHovered ? 40 : 30}px;
        height: ${isHovered ? 40 : 30}px;
        background: linear-gradient(135deg, ${isHovered ? "#f59e0b" : "#1d4ed8"}, ${isHovered ? "#d97706" : "#1e3a8a"});
        border: 3px solid ${isHovered ? "#fef3c7" : "#bfdbfe"};
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 ${isHovered ? 6 : 3}px ${isHovered ? 16 : 8}px rgba(29,78,216,${isHovered ? 0.6 : 0.3});
        transition: all 0.3s;
        animation: ${isHovered ? "pingSoft 1.5s infinite" : "none"};
      ">
        <span style="color: white; font-weight: bold; font-size: ${isHovered ? 16 : 13}px;">📍</span>
        ${
          isHovered
            ? `<div style="
                position: absolute;
                top: -28px;
                left: 50%;
                transform: translateX(-50%);
                background: #1e3a5f;
                color: white;
                padding: 4px 12px;
                border-radius: 8px;
                font-size: 12px;
                font-weight: bold;
                white-space: nowrap;
                direction: rtl;
                box-shadow: 0 3px 10px rgba(0,0,0,0.3);
              ">${cityName}</div>`
            : ""
        }
      </div>
    `,
    iconSize: [isHovered ? 40 : 30, isHovered ? 40 : 30],
    iconAnchor: [isHovered ? 20 : 15, isHovered ? 20 : 15],
  });

// ============================================================
// 🗺️ Map Updater (Fly to hovered city)
// ============================================================
const MapUpdater: React.FC<{ hoveredCity: string | null }> = ({
  hoveredCity,
}) => {
  const map = useMap();
  useEffect(() => {
    if (hoveredCity) {
      const city = coverageCities.find((c) => c.id === hoveredCity);
      if (city) {
        map.flyTo([city.lat, city.lng], map.getZoom() < 7 ? 7 : map.getZoom(), {
          duration: 1,
        });
      }
    } else {
      map.flyTo([33.5, 46.5], 5.5, { duration: 0.8 });
    }
  }, [hoveredCity, map]);
  return null;
};

// ============================================================
// 🗺️ Main Map Component
// ============================================================
const MapContent: React.FC<MapContentProps> = ({
  filteredCities,
  hoveredCity,
  onHover,
  showIran,
  showRoutes,
}) => {
  const markerRefs = useRef<Map<string, L.Marker>>(new Map());

  // مختصات مرزهای عبوری
  const borderCrossings = useMemo(
    () => [
      { name: "بازرگان", lat: 39.52, lng: 44.47 },
      { name: "مهران", lat: 33.12, lng: 46.17 },
      { name: "خرمشهر", lat: 30.44, lng: 48.18 },
      { name: "شلمچه", lat: 30.50, lng: 48.06 },
    ],
    []
  );

  // ایرانی‌ها import
  const iranCitiesData = useMemo(
    () => [
      { name: "تهران", id: "tehran", lat: 35.6892, lng: 51.3890 },
      { name: "تبریز", id: "tabriz", lat: 38.08, lng: 46.2919 },
      { name: "مشهد", id: "mashhad", lat: 36.2605, lng: 59.6168 },
      { name: "اصفهان", id: "isfahan", lat: 32.6546, lng: 51.668 },
      { name: "شیراز", id: "shiraz", lat: 29.5926, lng: 52.5836 },
      { name: "اهواز", id: "ahvaz", lat: 31.3183, lng: 48.6706 },
    ],
    []
  );

  // ساخت مسیرها
  const routes = useMemo(() => {
    if (!showRoutes) return [];
    const targets =
      filteredCities.length > 0 ? filteredCities : coverageCities;
    const lines: Array<{
      coords: Array<[number, number]>;
      color: string;
      dash: string;
    }> = [];

    iranCitiesData.forEach((iranCity) => {
      targets.forEach((iraqCity) => {
        const midLat = (iranCity.lat + iraqCity.lat) / 2 + 1.2;
        const midLng = (iranCity.lng + iraqCity.lng) / 2;
        // خطوط مختلف با رنگ‌های متفاوت بر اساس استان
        const colors = [
          "rgba(245, 158, 11, 0.5)",
          "rgba(59, 130, 246, 0.4)",
          "rgba(16, 185, 129, 0.4)",
          "rgba(236, 72, 153, 0.3)",
        ];
        const colorIdx = lines.length % colors.length;
        lines.push({
          coords: [
            [iranCity.lat, iranCity.lng],
            [midLat, midLng],
            [iraqCity.lat, iraqCity.lng],
          ],
          color: colors[colorIdx],
          dash: colorIdx === 0 ? "8, 6" : "4, 6",
        });
      });
    });
    return lines;
  }, [filteredCities, showRoutes, iranCitiesData]);

  return (
    <MapContainer
      center={[33.5, 46.5]}
      zoom={5.5}
      minZoom={4}
      maxZoom={10}
      zoomControl={true}
      scrollWheelZoom={true}
      className="w-full h-[500px] lg:h-[600px]"
    >
      <MapUpdater hoveredCity={hoveredCity} />

      {/* Tile Layer - کارتو زیبا */}
      <TileLayer
        attribution='&copy; <a href="https://carto.com/">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
      />

      {/* ===== شهرهای ایران (مبدا) ===== */}
      {showIran &&
        iranCitiesData.map((city) => (
          <Marker
            key={city.id}
            position={[city.lat, city.lng]}
            icon={createIranIcon(false)}
            eventHandlers={{
              mouseover: () => {},
            }}
          >
            <Popup>
              <div className="text-right font-vazir min-w-[120px]">
                <p className="font-bold text-amber-700 text-base mb-1">
                  🚛 {city.name}
                </p>
                <p className="text-xs text-gray-500">مبدأ حمل و نقل</p>
              </div>
            </Popup>
          </Marker>
        ))}

      {/* ===== شهرهای عراق (مقصد) ===== */}
      {filteredCities.map((city) => (
        <Marker
          key={city.id}
          position={[city.lat, city.lng]}
          icon={createIraqIcon(hoveredCity === city.id, city.name)}
          ref={(ref) => {
            if (ref) markerRefs.current.set(city.id, ref);
          }}
          eventHandlers={{
            mouseover: () => onHover(city.id),
            mouseout: () => onHover(null),
            click: () => onHover(city.id === hoveredCity ? null : city.id),
          }}
        >
          <Popup>
            <div className="text-right font-vazir min-w-[150px]">
              <p className="font-bold text-blue-800 text-base mb-1">
                📍 {city.name}
              </p>
              {city.province && (
                <p className="text-xs text-gray-500">
                  استان {city.province}
                </p>
              )}
              <div className="mt-2 pt-2 border-t border-gray-100">
                <span className="inline-block bg-green-100 text-green-700 text-xs px-2.5 py-1 rounded-full font-bold">
                  ✓ تحت پوشش
                </span>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}

      {/* ===== مرزهای عبوری ===== */}
      {showIran &&
        borderCrossings.map((bc) => (
          <Marker
            key={bc.name}
            position={[bc.lat, bc.lng]}
            icon={
              new L.DivIcon({
                className: "custom-marker-icon",
                html: `
                  <div style="
                    width: 20px;
                    height: 20px;
                    background: #fbbf24;
                    border: 2px solid #fff;
                    border-radius: 4px;
                    transform: rotate(45deg);
                    box-shadow: 0 2px 8px rgba(0,0,0,0.2);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                  ">
                    <span style="transform: rotate(-45deg); font-size: 8px;">🛂</span>
                  </div>
                `,
                iconSize: [20, 20],
                iconAnchor: [10, 10],
              })
            }
          >
            <Popup>
              <div className="text-right font-vazir">
                <p className="font-bold text-amber-700 text-sm">
                  🛂 مرز {bc.name}
                </p>
              </div>
            </Popup>
          </Marker>
        ))}

      {/* ===== مسیرهای حمل ===== */}
      {routes.map((route, idx) => (
        <Polyline
          key={`route-${idx}`}
          positions={route.coords}
          pathOptions={{
            color: route.color,
            weight: idx % 3 === 0 ? 2 : 1.2,
            opacity: idx % 3 === 0 ? 0.7 : 0.3,
            dashArray: route.dash,
            lineCap: "round",
            lineJoin: "round",
          }}
        />
      ))}
    </MapContainer>
  );
};

export default MapContent;