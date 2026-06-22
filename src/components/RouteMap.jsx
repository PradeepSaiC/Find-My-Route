

const RouteMap = ({route}) => {
  

  return (
    <div  className='w-full '>
      {route?.fare ? <h1>Fare: {route?.fare?.text}</h1>: ''}
     <h1>Instructions: </h1>
      {
        route?.legs[0]?.steps.map((step,stepIdx) => {
        
          
          return <div key={stepIdx} className='p-2'>
         <div className='bg-gray-200 dark:bg-slate-900  p-4 mb-1'>

   
            <h2 className='font-bold'>
              {stepIdx + 1}. {step?.instructions}
              </h2>
              <h2>
                Travel Mode: {step?.travel_mode}
              </h2>
              <h2>
                Distance: {step?.distance?.text}
              </h2>
              <h2>
                Duration: {step?.duration?.text}
              </h2>
              {
                step?.transit && ( <div>
                  <h1>Bus Details:</h1>
                  <h2 className='font-bold'>Bus Number: {step?.transit?.line?.short_name}</h2>
                  {/* <h2>Bus Name: {step.transit.line.name}</h2> */}
                  <h2>Head Sign: {step?.transit?.headsign}</h2>
                  <h2>Departure Time: {step?.transit?.departure_time?.text}</h2>
                  <h2>Reach {step?.transit?.arrival_stop?.name} By: {step?.transit?.arrival_time?.text}</h2>
                  <h2>Stops: {step?.transit?.num_stops}</h2>
                </div> )
              }
                  </div>
          </div>
        })
      }
    </div>
  )
}

export default RouteMap