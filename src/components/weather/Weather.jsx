import React, { useEffect, useState } from 'react'
import Search from '../search/Search'

const Weather = () => {
    const [search, setSearch] = useState('');
    const [loading,setLoading] = useState(true);
    const [weatherData, setWeatherData] = useState(null);

    const getWeatherData = async (param)=>{
      try {
        setLoading(true);
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${param}&appid=bec800d9c09d7189e108a90720fd7c1e`);
        const data = await response.json();

        if(data){
          setWeatherData(data);
          setLoading(false);
        }
        
      } catch (err) {
        setLoading(false);
        console.log(err);
      }
    }

    const handleSearch = async ()=>{
      getWeatherData(search);
    }

    function getCurrentDate() {
      return new Date().toLocaleDateString("en-us",{
        weekday:"long",
        month:"long",
        day:"numeric",
        year:"numeric",
      })
    }

    useEffect(()=>{
      getWeatherData("bangalore");
    },[]);
  return (
    <div className='flex flex-col h-120 w-[60%] mx-[20%] mt-16 rounded-2xl shadow-black shadow-lg border p-8 bg-blue-400'>
      <Search search={search} setSearch={setSearch} handleSearch={handleSearch}/>
      {loading?(<div>Loading....</div>) :(
        <div className='px-12 text-center'>
          <div className='my-4'>
            <h2 className='font-bold'>{weatherData?.name}, <span>{weatherData?.sys?.country}</span></h2>
          </div>
          <div className='mb-4'>
            <span className='italic'>{getCurrentDate()}</span>
          </div>
          <div className='font-bold text-4xl mb-4'>
            {weatherData?.main?.temp}
          </div>
          <p className='text-lg'>
            {weatherData && weatherData.weather && weatherData.weather[0]? weatherData.weather[0].description:""}
          </p>
          
          <div className='flex justify-between items-center my-8'>
            <div className='text-center font-bold'>
                <p>{weatherData?.wind?.speed}</p>
                <p>Wind Speed</p>
            </div>

            <div className='text-center font-bold'>
                <p>{weatherData?.main?.humidity}%</p>
                <p>Humidity</p>
            </div>
          </div>

        </div>
      )}

    </div>
  )
}

export default Weather
