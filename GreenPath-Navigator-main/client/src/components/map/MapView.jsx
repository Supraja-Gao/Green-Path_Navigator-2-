import  {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  LayersControl,
  LayerGroup,
  Polyline,
  Tooltip,
  useMap,
}
from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import * as geocoder from "leaflet-control-geocoder";
import { useEffect, useRef } from "react";
import MarkersData from "../../../data/map/marker.ts";
import "leaflet-control-geocoder/dist/Control.Geocoder.css";
import "leaflet-control-geocoder/dist/Control.Geocoder.js";
import { Button } from "../ui/button.tsx";

const SearchControl = () => {
  const map = useMap();

  useEffect(() => {
    const geocodeControl = geocoder
      .geocoder({
        defaultMarkGeocode: false,
      })
      .on("markgeocode", function (e) {
        const latlng = e.geocode.center;
        L.marker(latlng).addTo(map).bindPopup(e.geocode.name).openPopup();
        map.setView(latlng, 18);
      })
      .addTo(map);

    return () => {
      map.removeControl(geocodeControl);
    };
  }, [map]);

  return null;
};

const MapView = () => {
  const mapRef = useRef(null);

  // Define comprehensive green paths connecting sustainability markers
  const greenPaths = {
    "Main Eco-Walk": [
      [12.3363, 76.6175], // Green Path marker
      [12.3368, 76.6172], // Recycling Bin
      [12.3369, 76.6180], // Shaded Area
      [12.3372, 76.6192], // VVCE Polytechnic Parking
      [12.3378, 76.6195], // VVCE Placement Cell
      [12.3372, 76.6192], // Back to parking
      [12.3369, 76.6180], // Shaded Area
      [12.3368, 76.6172], // Recycling Bin
      [12.3363, 76.6175], // Green Path (complete loop)
    ],
    "Campus Sustainability Tour": [
      [12.3360, 76.6182], // VVCE Main Building
      [12.3363, 76.6175], // Green Path
      [12.3368, 76.6172], // Recycling Bin
      [12.3372, 76.6192], // Polytechnic Parking
      [12.3378, 76.6195], // Placement Cell
      [12.3372, 76.6192], // MBA Parking
      [12.3369, 76.6180], // Shaded Area
      [12.3364, 76.6183], // Water Tank
      [12.3360, 76.6182], // Back to start
    ],
    "Bike-Friendly Route": [
      [12.3363, 76.6175], // Green Path
      [12.3368, 76.6172], // Recycling Bin
      [12.3375, 76.6178], // Open area for biking
      [12.3380, 76.6185], // Sports Complex area
      [12.3378, 76.6195], // Placement Cell
      [12.3372, 76.6192], // Parking areas
      [12.3364, 76.6188], // Through campus
      [12.3360, 76.6182], // Main building
      [12.3363, 76.6175], // Back to Green Path
    ],
    "Shaded Walkway": [
      [12.3369, 76.6180], // Shaded Area
      [12.3370, 76.6183], // Additional shaded path
      [12.3372, 76.6186], // More shade coverage
      [12.3374, 76.6189], // Connecting to buildings
      [12.3372, 76.6192], // Parking area
      [12.3369, 76.6189], // Return path
      [12.3367, 76.6185], // Through green spaces
      [12.3369, 76.6180], // Back to Shaded Area
    ]
  };

  const pathDescriptions = {
    "Main Eco-Walk": "A 1.2km loop connecting all major sustainability points. Perfect for a leisurely walk while learning about campus eco-initiatives.",
    "Campus Sustainability Tour": "1.5km educational route showcasing VVCE's environmental efforts. Visit recycling stations, green spaces, and eco-friendly infrastructure.",
    "Bike-Friendly Route": "2.0km smooth pathway ideal for cycling. Connects green spaces with minimal vehicle interaction for safe biking.",
    "Shaded Walkway": "800m covered route providing relief from sun. Ideal for hot days while still enjoying outdoor movement."
  };

  const calculatePathLength = (path) => {
    // Simple approximation - in real app, use proper distance calculation
    return (path.length * 0.08).toFixed(1); // approx 80m between points
  };

  useEffect(() => {
    if (mapRef.current) {
      const layerGroup = new L.LayerGroup();

        MarkersData.forEach((marker, index) => {
          console.log(`Setting up marker ${index}:`, marker);
          if (!marker.position) {
            console.error(`Marker ${index} has no position:`, marker);
          }
          console.log(`Marker position: ${marker.position}`);
           console.log(`Setting up marker ${index}:`, marker);
           if (!marker.position) {
             console.error(`Marker ${index} has no position:`, marker);
           }
           console.log(`Marker position: ${marker.position}`);
          console.log(`Setting up marker ${index}:`, marker);
          if (!marker.position) {
            console.error(`Marker ${index} has no position:`, marker);
          }
          console.log(`Marker position: ${marker.position}`);
          console.log(`Setting up marker ${index}:`, marker);
          console.log(`Setting up marker ${index}:`, marker);
          if (!marker.position) {
            console.error(`Marker ${index} has no position:`, marker);
          }
          console.log(`Marker position: ${marker.position}`);
          console.log(`Setting up marker ${index}:`, marker);
          if (!marker.position) {
            console.error(`Marker ${index} has no position:`, marker);
          }
          console.log(`Marker position: ${marker.position}`);
          const leafletMarker = new L.Marker(marker.position, {
          icon: L.icon({
            iconUrl: "/map/location.svg",
            iconSize: [32, 32],
            iconAnchor: [16, 32],
            popupAnchor: [0, -32],
          }),
        }).bindPopup(`
            <h3>${marker.name}</h3>
            <p>${marker.description}</p>`);
        layerGroup.addLayer(leafletMarker);
      });

      layerGroup.addTo(mapRef.current);

      return () => {
        layerGroup.clearLayers();
      };
    }
  }, []);

  return (
    <div className="relative w-full h-[500px]">
      <MapContainer
        center={[12.3365759, 76.61707]}
        zoom={18}
        className="w-full h-full"
        ref={mapRef}
      >
        <SearchControl />
        <LayersControl position="topright">
          <LayersControl.BaseLayer name="Esri World Imagery">
            <TileLayer
              url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
              attribution="Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community"
            />
          </LayersControl.BaseLayer>

          <LayersControl.BaseLayer name="Alidade Satellite">
            <TileLayer
              url="https://tiles.stadiamaps.com/tiles/alidade_satellite/{z}/{x}/{y}{r}.{ext}"
              minZoom={0}
              maxZoom={20}
              attribution='&copy; CNES, Distribution Airbus DS, © Airbus DS, © PlanetObserver (Contains Copernicus Data) | &copy; <a href="https://www.stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              ext="jpg"
            />
          </LayersControl.BaseLayer>

          <LayersControl.BaseLayer checked name="OpenStreetMap">
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            />
          </LayersControl.BaseLayer>

          <LayersControl.BaseLayer name="Google Satellite">
            <TileLayer
              url="http://www.google.cn/maps/vt?lyrs=s&x={x}&y={y}&z={z}"
              attribution='&copy; <a href="https://www.google.com/permissions/geoguidelines/">Google</a>'
            />
          </LayersControl.BaseLayer>

          {[
            "Sports Facilities",
            "Hostels",
            "Buildings",
            "Institutes",
            "Colleges",
            "Facilities",
            "Parking",
            "Recycling",
            "Green Spaces",
            "Shaded Areas",
          ].map((category) => (
            <LayersControl.Overlay name={category} key={category}>
              <LayerGroup>
                {MarkersData.filter(
                  (marker) => marker.category === category
                ).map((marker, index) => (
                  <Marker
                    key={index}
                    position={marker.position}
                    icon={L.divIcon({
                      html: `
                <div style={{ position: 'relative' }}>
                  <img src="/map/location.svg" style={{ width: '26px', height: '26px' }} />
                  <div style={{ position: 'absolute', top: '-6px', left: '3px', width: '20px', height: '20px', backgroundColor: 'rgba(35, 157, 250, 1)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '14px', color: 'white', borderRadius: '50%' }}>
                    ${marker.icon}
                  </div>
                </div>
              `,
                      className: "custom-icon",
                      iconSize: [32, 32],
                    })}
                  >
                    <Popup onOpen={() => console.log('Popup opened for:', marker.name)}>
                      <h3>{marker.name}</h3>
                      <p>{marker.description}</p>
                      {[
                        "Parking",
                        "Recycling",
                        "Green Spaces",
                        "Shaded Areas",
                      ].includes(category) && (
                        <div>
                          <img
                            src={marker.image}
                            alt={marker.name}
                            style={{
                              width: "100%",
                              height: "auto",
                              margin: "4px",
                            }}
                          />
                          <Button
                            onClick={() =>
                              window.open(marker.readMoreLink, "_blank")
                            }
                          >
                            Read More & Claim points
                          </Button>
                        </div>
                      )}
                    </Popup>
                  </Marker>
                ))}
              </LayerGroup>
            </LayersControl.Overlay>
          ))}

          {/* Enhanced Green Paths Network */}
          <LayersControl.Overlay name="Green Paths Network" checked>
            <LayerGroup>
              {Object.entries(greenPaths).map(
                ([pathName, pathCoordinates], index) => (
                  <Polyline
                    key={index}
                    positions={pathCoordinates}
                    color={index === 0 ? "#2E7D32" :
                           index === 1 ? "#43A047" :
                           index === 2 ? "#66BB6A" : "#81C784"}
                    weight={6}
                    opacity={0.8}
                    dashArray={index === 2 ? "10, 10" : null} // Dashed for bike route
                    eventHandlers={{
                      mouseover: (e) => {
                        e.target.setStyle({
                          weight: 10,
                          opacity: 1,
                          color: index === 0 ? "#1B5E20" :
                                 index === 1 ? "#2E7D32" :
                                 index === 2 ? "#43A047" : "#66BB6A"
                        });
                      },
                      mouseout: (e) => {
                        e.target.setStyle({
                          weight: 6,
                          opacity: 0.8,
                          color: index === 0 ? "#2E7D32" :
                                 index === 1 ? "#43A047" :
                                 index === 2 ? "#66BB6A" : "#81C784"
                        });
                      },
                      click: (e) => {
                        const popup = L.popup()
                          .setLatLng(e.latlng)
                          .setContent(`
                            <div style="padding: 8px;">
                              <h3 style="margin: 0 0 8px 0; color: #2E7D32;">${pathName}</h3>
                              <p style="margin: 0 0 8px 0; font-size: 14px;">${pathDescriptions[pathName]}</p>
                              <p style="margin: 0; font-size: 12px; color: #666;">
                                📏 Length: ${calculatePathLength(pathCoordinates)} km |
                                🚶 Estimated: ${(calculatePathLength(pathCoordinates) * 12).toFixed(0)} min walk |
                                🚴 Estimated: ${(calculatePathLength(pathCoordinates) * 4).toFixed(0)} min bike
                              </p>
                            </div>
                          `)
                          .openOn(e.target._map);
                      },
                    }}
                  >
                    <Tooltip
                      direction="top"
                      offset={[0, -10]}
                      opacity={1}
                      permanent={false}
                    >
                      <div style="font-weight: bold; color: #2E7D32;">
                        {pathName}
                      </div>
                      <div style="font-size: 11px;">
                        {calculatePathLength(pathCoordinates)} km
                      </div>
                    </Tooltip>
                  </Polyline>
                )
              )}
            </LayerGroup>
          </LayersControl.Overlay>

          {/* Path Connection Markers */}
          <LayersControl.Overlay name="Path Connection Points">
            <LayerGroup>
              {Object.entries(greenPaths).map(([pathName, pathCoordinates], pathIndex) =>
                pathCoordinates.map((position, pointIndex) => (
                  <Marker
                    key={`${pathIndex}-${pointIndex}`}
                    position={position}
                    icon={L.divIcon({
                      html: `
                        <div style="
                          width: 12px;
                          height: 12px;
                          background-color: rgba(46, 125, 50, 0.7);
                          border: 2px solid white;
                          border-radius: 50%;
                          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
                        "></div>
                      `,
                      className: "path-point-marker",
                      iconSize: [12, 12],
                    })}
                  >
                    <Tooltip direction="top" offset={[0, -6]} opacity={0.9}>
                      {pathName} - Point {pointIndex + 1}
                    </Tooltip>
                  </Marker>
                ))
              )}
            </LayerGroup>
          </LayersControl.Overlay>
        </LayersControl>
      </MapContainer>
    </div>
  );
};

export default MapView;
