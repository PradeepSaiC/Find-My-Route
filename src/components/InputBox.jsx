import React, { useEffect, useState } from 'react'
import ShowRoutes from './ShowRoutes';
const InputBox = () => {

    const [loadingLocation , setLoadingLocation] = useState(false);
    const [isMobileDevice , setIsMobileDevice] = useState(false);

    const [source , setSource] = useState(null);
    const [destination, setDestination] = useState(null);
  useEffect(() => {

    if (typeof google === 'undefined') return;

    const inputElement = document.getElementById('source');
    const destElement = document.getElementById('destination');
    const options = {
        fields: ["formatted_address", "geometry", "name"],
        strictBounds: false,
    };
    const autocomplete = new google.maps.places.Autocomplete(inputElement, options);
    const autocomplete2 = new google.maps.places.Autocomplete(destElement,options)
    if(autocomplete === undefined){
      return;
    }
    autocomplete.addListener('place_changed', () => {
        const place = autocomplete.getPlace();
        if (!place.geometry || !place.geometry.location) return;  
        setSource(inputElement.value);
    });
    autocomplete2.addListener("place_changed",()=>{
        const place = autocomplete2.getPlace();
        if(!place.geometry || !place.geometry.location) return;
        setDestination(destElement.value)
    })

    const mobileCheck = (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i).test(
      navigator.userAgent
    );

    setIsMobileDevice(mobileCheck);
    if(isMobileDevice){
    fetchCurrentLocation(inputElement)
    }

  }, []);

  const fetchCurrentLocation = (inputField) => {
    if(!navigator.geolocation){
        console.error("Geolocation not supported by this browser");
        return;
    }
    setLoadingLocation(true);

    navigator.geolocation.getCurrentPosition((position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        reverseGeocode(lat,lng,inputField);
    },
    (error) => {
        console.error("Error getting location "+ error.message);
        setLoadingLocation(false)
    },
    {enableHighAccuracy:true,timeout:15000}
)
  }

  const reverseGeocode = (lat,lng,inputField) => {
    const geocoder = new google.maps.Geocoder();
    const latlng = {lat: parseFloat(lat),lng: parseFloat(lng)};

    geocoder.geocode({location:latlng},(results,status) => {
        setLoadingLocation(false);
        if(status === "OK" && results[0]){
            inputField.value = results[0].formatted_address;

        }else{
            console.log("Geolocation failed due to status: "+status)
        }
    })
  }
  return (

    <div>
<div className="mt-[60px] w-full bg-slate-50 dark:bg-slate-950 border-b border-slate-200/80 dark:border-slate-800/60 transition-colors duration-200">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
    
    <div className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-lg overflow-hidden transition-colors duration-200">
      <div className="p-5 sm:p-6 lg:p-7">
        
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-4 lg:gap-0 relative w-full">
          
          <div className="flex-1 min-w-0 lg:pr-4">
            <label htmlFor="source" className="block text-[11px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-2">
              Enter Origin / Current Location
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
                <svg className="w-4 h-4 text-slate-400 dark:text-slate-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25s-7.5-4.108-7.5-11.25a7.5 7.5 0 1 1 15 0Z"/>
                </svg>
              </span>
              <input type="text" id="source" name="source" placeholder={loadingLocation? "Fetching your current location...." :"Enter your depature location"} className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-950 text-sm font-medium tracking-wide border border-slate-200 dark:border-slate-800 rounded focus:outline-none focus:ring-1 focus:ring-slate-400 dark:focus:ring-slate-500 focus:border-slate-400 dark:focus:border-slate-500 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600 transition-all" />
            </div>
          </div>

          <div className="flex justify-center items-center z-10 -my-1 lg:my-0 lg:pt-5">
            <button type="button" aria-label="Swap locations" className="p-2.5 rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-400 dark:text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-slate-400 dark:focus:ring-slate-500 shadow-sm transition-all transform lg:rotate-90">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 7.5 7.5 3m0 0L12 7.5M7.5 3v13.5m13.5 0L16.5 21m0 0L12 16.5m4.5 4.5V7.5" />
              </svg>
            </button>
          </div>

          <div className="flex-1 min-w-0 lg:pl-4">
            <label htmlFor="destination" className="block text-[11px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-2">
              Enter Destination
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
                <svg className="w-4 h-4 text-slate-400 dark:text-slate-500" fill="none" stroke="currentColor"  strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498 4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 0 0-1.006 0L3.622 5.61c-.38.19-.622.58-.622 1.006v12.113c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0Z" />
                </svg>
              </span>
              <input type="text" id="destination" name="destination" placeholder="Enter destination location" className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-950 text-sm font-medium tracking-wide border border-slate-200 dark:border-slate-800 rounded focus:outline-none focus:ring-1 focus:ring-slate-400 dark:focus:ring-slate-500 focus:border-slate-400 dark:focus:border-slate-500 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600 transition-all" />
            </div>
          </div>

        </div>
        
      </div>
    </div>

  </div>
</div>
   <div>
    {source && destination && <ShowRoutes source={source} destination={destination}/>}
   </div>
    </div>



  )
}

export default InputBox
