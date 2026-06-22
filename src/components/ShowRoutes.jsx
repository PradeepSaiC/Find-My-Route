import React, { useEffect, useState } from "react";
import { setOptions, importLibrary } from "@googlemaps/js-api-loader";
import RouteMap from "./RouteMap";
// Initialize the configuration exactly once outside the React lifecycle
setOptions({
  apiKey: import.meta.env.VITE_MAPS_API_KEY,
  version: "weekly",
});

const ShowRoutes = ({ source, destination }) => {
  const [isOpenIdx, setIsOpenIdx] = useState(null);
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const handleToggle = (idx) => {
     setIsOpenIdx(isOpenIdx === idx ? null : idx ) 
  }
  useEffect(() => {
    // Prevent execution if props are missing
    if (!source || !destination) return;

    const getTransportRoutes = async () => {
      setLoading(true);
      setError(null);

      try {
        // Dynamically import the routes library
        const { DirectionsService } = await importLibrary("routes");
        const directionsService = new DirectionsService();

        directionsService.route(
          {
            origin: source, // Pass raw text; SDK handles encoding
            destination: destination,
            travelMode: window.google.maps.TravelMode.TRANSIT,
            provideRouteAlternatives: true,
          },
          (result, status) => {
            setLoading(false);
            if (status === "OK") {
              console.log("Routes data fetched successfully:", result);
              setRoutes(result.routes);

          
            } else {
              setError(`Directions request failed: ${status}`);
              console.error("Directions request failed due to: " + status);
            }
          },
        );
      } catch (err) {
        setLoading(false);
        setError("Error loading Google Maps software.");
        console.error("Error loading Google Maps libraries:", err);
      }
    };

    getTransportRoutes();
  }, [source, destination]);

  if (loading) {
    return (
      <div className="p-4 text-center text-sm text-slate-500">
        Getting available options
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 text-center text-sm text-red-500 font-medium">
        {error}
      </div>
    );
  }

  if (routes.length === 0) {
    return (
      <div className="p-4 text-center text-sm text-slate-500">
        No transit routes available for this track.
      </div>
    );
  }

  return (
    <div className="p-2 md:p-4 lg:p-6  dark:bg-slate-800 dark:text-white">
      <div>
        <h3>Available routes: {routes?.length}</h3>
      </div>
      {routes.map((route, idx) => {
    

        return (
          <div className="border-b ">

          <div
            key={idx}
            className="text-sm "
          >
<button onClick={()=>{
  handleToggle(idx);
}} className="w-full text-left flex gap-2 justify-between p-2">
     <div className="flex-1 overflow-x-scroll">
              <div className=" w-full text-nowrap">
                {route?.legs[0]?.steps.map((step, idx) => {
                  if (step?.travel_mode === "WALKING") {
                    return (
                      <span key={idx}>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          style={{ display: "inline-block" }}
                        >
                          <circle cx="12" cy="4" r="2" />
                          <path d="M10.5 8l-2 5 2.5 2-1 6h2l1-5 2 2 2 3h2l-3-5-2-2 .8-3 2.2 1.8H21V11h-3l-2.8-2.3c-.7-.5-1.6-.7-2.7-.7z" />
                        </svg>{" "}
                        {">"}
                      </span>
                    );
                  }
                  if (step?.travel_mode === "TRANSIT") {
                    return (
                      <span key={idx}>
                        {" "}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          style={{ display: "inline-block" }}
                        >
                          <path d="M4 16c0 .88.39 1.67 1 2.22V20a1 1 0 0 0 2 0v-1h10v1a1 1 0 0 0 2 0v-1.78c.61-.55 1-1.34 1-2.22V6c0-3.5-3.58-4-8-4S4 2.5 4 6v10zm2-9h12v5H6V7zm2 8a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm8 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z" />
                        </svg>{" "}
                        ({step?.transit?.line?.short_name || ""}) {">"}
                      </span>
                    );
                  }
                })}
                <p>
                  {route?.legs[0]?.departure_time?.text} -{" "}
                  {route?.legs[0]?.arrival_time?.text}
                </p>
              </div>
            </div>
            <div className="flex flex-col-reverse  ">
              <div className="flex items-end ">
                <h2>{route?.legs[0]?.distance?.text}</h2>
                <div>
                  <svg
                    className={`arrow-icon open mb-0.5 ml-1`}
                    viewBox="0 0 24 24"
                    width="12"
                    height="12"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
              </div>

              <div className="flex flex-col">
                <h2 className="font-bold">{route?.legs[0]?.duration?.text}</h2>
              </div>
            </div>
</button>
         
          </div>
          {
            isOpenIdx === idx && (
          <div className="p-4">
              <RouteMap route={route}/>
              
           <button onClick={()=>{
            const url = `https://www.google.com/maps/dir/?api=1
&origin=${encodeURIComponent(source)}
&destination=${encodeURIComponent(destination)}
&travelmode=transit`;

window.open(url, "_blank");
           }} class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded cursor-pointer">
  Open in Maps
</button>
          </div>
            )
          }
      
          </div>
        );
      })}
    </div>
  );
};

export default ShowRoutes;
