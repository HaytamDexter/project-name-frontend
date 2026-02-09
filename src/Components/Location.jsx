import React, { useEffect } from 'react';
import useAuthContext from './Context/AuthContext';
import '../Styles/location.css'
function Location({ currentlocation,collie }) {
    const { getlocations, locations } = useAuthContext();

    useEffect(() => {
        getlocations();
    }, []);
    const filteredLocations = locations.filter(location =>
        location.id === currentlocation.id /*||
        location.id === currentlocation.id - 1 ||
        location.id === currentlocation.id + 1 ||
        location.id === currentlocation.id - 2 ||
        location.id === currentlocation.id + 2*/
    );
    const getClass = (location, currentlocation) => {
        let baseClasses = 'location-item';

        // Add additional classes based on the location
        if (currentlocation && location.id === currentlocation.id) {
            baseClasses += ' current-location';
        } else {
            baseClasses += ' default-style';
        }

        return baseClasses;
    };

    return (
        <div className='contentloc'>
            {filteredLocations.map((location) => (
                <div key={location.id} className={getClass(location, currentlocation)}>
                    <p>
                        <span>{location.name}</span>
                        <br />
                        
                        {location.status}
                        <br />

                        {location.id===currentlocation.id?collie.location_arrival_date:null}
                    </p>
                </div>
            ))}
        </div>
    );
}

export default Location;
